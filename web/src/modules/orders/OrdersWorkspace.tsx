import { useEffect, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatCurrency, formatDate, formatDateTime } from "../../lib/format";
import type { AgendaEventDto, OrderDto, OrderWorkspaceDto, ProductionOrderDto, TaskItemDto } from "../../lib/types";

function defaultScheduleValue() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  date.setHours(9, 0, 0, 0);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16);
}

function defaultProductionDueDate() {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date.toISOString().slice(0, 10);
}

export function OrdersWorkspace() {
  const [orders, setOrders] = useState<OrderDto[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string>("");
  const [workspace, setWorkspace] = useState<OrderWorkspaceDto | null>(null);
  const [tasks, setTasks] = useState<TaskItemDto[]>([]);
  const [message, setMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [scheduleAt, setScheduleAt] = useState(defaultScheduleValue());
  const [productionDraft, setProductionDraft] = useState({
    productType: "Main execution package",
    responsibleName: "Workshop Team",
    dueDate: defaultProductionDueDate()
  });

  useEffect(() => {
    void refreshOrders();
  }, []);

  useEffect(() => {
    if (!selectedOrderId) {
      setWorkspace(null);
      return;
    }

    void refreshWorkspace(selectedOrderId);
  }, [selectedOrderId]);

  async function refreshOrders() {
    try {
      const [items, taskItems] = await Promise.all([fetchJson<OrderDto[]>("/orders"), fetchJson<TaskItemDto[]>("/tasks")]);
      setOrders(items);
      setTasks(taskItems);
      if (items[0]) {
        setSelectedOrderId((current) => current || items[0].id);
      }
    } catch {
      setOrders([]);
    }
  }

  async function refreshWorkspace(orderId: string) {
    try {
      const [nextWorkspace, taskItems] = await Promise.all([
        fetchJson<OrderWorkspaceDto>(`/orders/${orderId}/workspace`),
        fetchJson<TaskItemDto[]>("/tasks")
      ]);
      setWorkspace(nextWorkspace);
      setTasks(taskItems);
    } catch {
      setWorkspace(null);
    }
  }

  async function advanceOrderStatus(targetStatus: string, successMessage: string) {
    if (!selectedOrderId) {
      return;
    }

    await runWorkflowStep(async () => {
      await post(`/orders/${selectedOrderId}/advance-status`, { targetStatus });
      await refreshOrders();
      await refreshWorkspace(selectedOrderId);
      setMessage(successMessage);
    });
  }

  async function createProductionOrder() {
    if (!selectedOrderId) {
      return;
    }

    await runWorkflowStep(async () => {
      await post<ProductionOrderDto>("/production-orders", {
        orderId: selectedOrderId,
        productType: productionDraft.productType,
        responsibleName: productionDraft.responsibleName,
        dueDate: productionDraft.dueDate
      });
      await refreshWorkspace(selectedOrderId);
      setMessage("Production order created.");
    });
  }

  async function scheduleInstallation() {
    if (!selectedOrderId) {
      return;
    }

    await runWorkflowStep(async () => {
      await post<AgendaEventDto>("/agenda-events", {
        orderId: selectedOrderId,
        scheduledFor: new Date(scheduleAt).toISOString(),
        notes: null
      });
      await refreshOrders();
      await refreshWorkspace(selectedOrderId);
      setMessage("Installation scheduled and agenda event created.");
    });
  }

  async function createOrderTask() {
    if (!workspace) {
      return;
    }

    await runWorkflowStep(async () => {
      await post("/tasks", {
        title: `Order follow-up: ${workspace.orderNumber}`,
        linkedEntityType: "Order",
        linkedEntityId: workspace.id,
        linkedEntityLabel: workspace.orderNumber,
        responsibleName: "Operations",
        priority: "High",
        urgency: workspace.status === "ReadyForInstallation" ? "Urgent" : "Normal",
        dueDate: workspace.expectedDeliveryDate
      });
      await refreshWorkspace(workspace.id);
      setMessage("Order task created.");
    });
  }

  async function runWorkflowStep(action: () => Promise<void>) {
    setIsBusy(true);
    setMessage("");

    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unexpected order workflow error.");
    } finally {
      setIsBusy(false);
    }
  }

  const grouped = orders.reduce<Record<string, OrderDto[]>>((accumulator, order) => {
    const key = order.status.replace(/([A-Z])/g, " $1").trim();
    accumulator[key] ??= [];
    accumulator[key].push(order);
    return accumulator;
  }, {});

  const hasCompletedProduction = workspace?.productionOrders.some((item) => item.status === "Done") ?? false;
  const canCreateProduction = workspace && ["ReadyForExecution", "AwaitingMaterial", "InProduction"].includes(workspace.status);
  const relatedTaskIds = new Set<string>([
    selectedOrderId,
    ...(workspace?.productionOrders.map((item) => item.id) ?? []),
    ...(workspace?.agendaEvents.map((item) => item.id) ?? [])
  ]);
  const relatedTasks = tasks.filter((task) => task.linkedEntityId && relatedTaskIds.has(task.linkedEntityId));

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Order workspace</p>
          <h3>{workspace?.orderNumber ?? "No order created yet"}</h3>
          <div className="summary-grid">
            <div>
              <span>Quote</span>
              <strong>{workspace?.quoteNumber ?? "-"}</strong>
            </div>
            <div>
              <span>Client</span>
              <strong>{workspace?.clientName ?? "-"}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>{workspace?.status ?? "-"}</strong>
            </div>
          </div>

          {workspace ? (
            <div className="stack compact">
              <div className="line-item">
                <span>Total</span>
                <strong>{formatCurrency(workspace.totalAmount)}</strong>
              </div>
              <div className="line-item">
                <span>Expected delivery</span>
                <strong>{formatDate(workspace.expectedDeliveryDate)}</strong>
              </div>
              <div className="tag-list">
                {workspace.workspaceFlags.length ? (
                  workspace.workspaceFlags.map((flag) => (
                    <span key={flag} className="pill warning">{flag}</span>
                  ))
                ) : (
                  <span className="pill">No blocking flags</span>
                )}
              </div>

              <div className="hero-actions wrap">
                {workspace.status === "ReadyForExecution" && (
                  <>
                    <button
                      type="button"
                      className="secondary-button"
                      disabled={isBusy}
                      onClick={() => advanceOrderStatus("AwaitingMaterial", "Order marked as awaiting material.")}
                    >
                      Await material
                    </button>
                    <button
                      type="button"
                      className="primary-button"
                      disabled={isBusy}
                      onClick={() => advanceOrderStatus("InProduction", "Production started.")}
                    >
                      Start production
                    </button>
                  </>
                )}

                {workspace.status === "AwaitingMaterial" && (
                  <button
                    type="button"
                    className="primary-button"
                    disabled={isBusy}
                    onClick={() => advanceOrderStatus("InProduction", "Production started after material release.")}
                  >
                    Start production
                  </button>
                )}

                {workspace.status === "InProduction" && (
                  <button
                    type="button"
                    className="primary-button"
                    disabled={isBusy || !hasCompletedProduction}
                    onClick={() => advanceOrderStatus("ReadyForInstallation", "Order is now ready for installation.")}
                  >
                    Ready for installation
                  </button>
                )}

                {workspace.status === "Installed" && (
                  <button
                    type="button"
                    className="primary-button"
                    disabled={isBusy}
                    onClick={() => advanceOrderStatus("Completed", "Order completed.")}
                  >
                    Complete order
                  </button>
                )}

                <button type="button" className="secondary-button" disabled={isBusy} onClick={createOrderTask}>
                  Create task
                </button>
              </div>

              {workspace.status === "InProduction" && !hasCompletedProduction && (
                <div className="card">
                  <strong>Production completion required</strong>
                  <span>Mark at least one production order as done before sending this order to installation.</span>
                </div>
              )}
            </div>
          ) : (
            <div className="card">
              <strong>Create an order from the quote workspace</strong>
              <span>The first created order will appear here.</span>
            </div>
          )}
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Execution handoff</p>
          <h3>Finance, production, and field context</h3>

          <div className="table-like">
            {workspace?.receivables.length ? (
              workspace.receivables.map((item) => (
                <div key={`${item.description}-${item.dueDate}`} className="table-row">
                  <div>
                    <strong>{item.description}</strong>
                    <span>{formatDate(item.dueDate)}</span>
                  </div>
                  <div>
                    <strong>{formatCurrency(item.amount)}</strong>
                    <span>{item.status}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="card">
                <strong>No receivables linked yet</strong>
                <span>The finance slice will appear here as soon as the quote generates receivables.</span>
              </div>
            )}
          </div>

          <div className="stack compact">
            <div className="line-item">
              <span>Production orders</span>
              <strong>{workspace?.productionOrders.length ?? 0}</strong>
            </div>
            {workspace?.productionOrders.map((item) => (
              <div key={item.id} className="line-item">
                <span>{item.productionCode} - {item.productType}</span>
                <strong>{item.status}</strong>
              </div>
            ))}
          </div>

          {canCreateProduction && (
            <div className="stack compact">
              <div className="form-grid">
                <label>
                  Product type
                  <input
                    value={productionDraft.productType}
                    onChange={(event) => setProductionDraft((current) => ({ ...current, productType: event.target.value }))}
                  />
                </label>
                <label>
                  Responsible
                  <input
                    value={productionDraft.responsibleName}
                    onChange={(event) => setProductionDraft((current) => ({ ...current, responsibleName: event.target.value }))}
                  />
                </label>
                <label>
                  Production due date
                  <input
                    type="date"
                    value={productionDraft.dueDate}
                    onChange={(event) => setProductionDraft((current) => ({ ...current, dueDate: event.target.value }))}
                  />
                </label>
              </div>
              <button type="button" className="secondary-button" disabled={isBusy} onClick={createProductionOrder}>
                Create production order
              </button>
            </div>
          )}

          <div className="stack compact">
            <div className="line-item">
              <span>Agenda events</span>
              <strong>{workspace?.agendaEvents.length ?? 0}</strong>
            </div>
            {workspace?.agendaEvents.map((event) => (
              <div key={event.id} className="line-item">
                <span>{event.title}</span>
                <strong>{formatDateTime(event.scheduledFor)}</strong>
              </div>
            ))}
          </div>

          {workspace?.status === "ReadyForInstallation" && (
            <div className="stack compact">
              <div className="form-grid single-column">
                <label>
                  Installation schedule
                  <input type="datetime-local" value={scheduleAt} onChange={(event) => setScheduleAt(event.target.value)} />
                </label>
              </div>
              <button type="button" className="primary-button" disabled={isBusy} onClick={scheduleInstallation}>
                Schedule installation
              </button>
            </div>
          )}

          {workspace?.status === "InstallationScheduled" && (
            <div className="card">
              <strong>Installation is scheduled</strong>
              <span>Complete or reschedule the event in the Agenda screen.</span>
            </div>
          )}

          <div className="stack compact">
            <div className="line-item">
              <span>Related tasks</span>
              <strong>{relatedTasks.length}</strong>
            </div>
            {relatedTasks.length ? (
              relatedTasks.map((task) => (
                <div key={task.id} className="card">
                  <strong>{task.title}</strong>
                  <span>{task.linkedEntityType}{task.linkedEntityLabel ? ` - ${task.linkedEntityLabel}` : ""}</span>
                  <small>{task.status} - {task.responsibleName} - {task.urgency}</small>
                </div>
              ))
            ) : (
              <div className="card">
                <strong>No related tasks yet</strong>
                <span>Use tasks to track order follow-up, blockers, and installation coordination.</span>
              </div>
            )}
          </div>
        </article>
      </section>

      <section className="board">
        {Object.entries(grouped).map(([title, items]) => (
          <article key={title} className="board-column">
            <header className="board-column-header">
              <h3>{title}</h3>
              <span>{items.length}</span>
            </header>
            <div className="stack compact">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === selectedOrderId ? "card card-button card-selected" : "card card-button"}
                  onClick={() => setSelectedOrderId(item.id)}
                >
                  <strong>{item.orderNumber}</strong>
                  <span>{item.status}</span>
                  <small>{formatCurrency(item.totalAmount)}</small>
                </button>
              ))}
            </div>
          </article>
        ))}
        {!Object.keys(grouped).length && (
          <article className="board-column">
            <header className="board-column-header">
              <h3>No orders</h3>
              <span>0</span>
            </header>
            <div className="card">
              <strong>Start in quotes</strong>
              <span>Approve a quote, generate receivables, then create an order.</span>
            </div>
          </article>
        )}
      </section>
      {message && <p className="info-message">{message}</p>}
    </div>
  );
}

async function post<T = void>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
}
