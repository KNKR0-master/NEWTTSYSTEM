import { useEffect, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatDate } from "../../lib/format";
import type { ProductionOrderDto } from "../../lib/types";

export function ProductionWorkspace() {
  const [items, setItems] = useState<ProductionOrderDto[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [message, setMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [ownerDraft, setOwnerDraft] = useState("Workshop Team");
  const [noteDraft, setNoteDraft] = useState("");

  useEffect(() => {
    void refreshItems();
  }, []);

  async function refreshItems() {
    try {
      const nextItems = await fetchJson<ProductionOrderDto[]>("/production-orders");
      setItems(nextItems);
      if (nextItems[0]) {
        setSelectedId((current) => current || nextItems[0].id);
        setOwnerDraft((current) => current || nextItems[0].responsibleName);
      }
    } catch {
      setItems([]);
    }
  }

  async function advanceStatus(targetStatus: string, successMessage: string) {
    if (!selectedId) {
      return;
    }

    await runAction(async () => {
      await post(`/production-orders/${selectedId}/advance-status`, { targetStatus });
      await refreshItems();
      setMessage(successMessage);
    });
  }

  async function assignOwner() {
    if (!selectedId) {
      return;
    }

    await runAction(async () => {
      await post(`/production-orders/${selectedId}/assign-owner`, { responsibleName: ownerDraft });
      await refreshItems();
      setMessage("Production owner updated.");
    });
  }

  async function addTechnicalNote() {
    if (!selectedId || !noteDraft.trim()) {
      return;
    }

    await runAction(async () => {
      await post(`/production-orders/${selectedId}/technical-notes`, { note: noteDraft });
      await refreshItems();
      setNoteDraft("");
      setMessage("Technical note added.");
    });
  }

  async function createProductionTask() {
    if (!selected) {
      return;
    }

    await runAction(async () => {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Resolve production follow-up: ${selected.productionCode}`,
          linkedEntityType: "ProductionOrder",
          linkedEntityId: selected.id,
          linkedEntityLabel: selected.productionCode,
          responsibleName: selected.responsibleName,
          priority: selected.status === "Blocked" ? "High" : "Medium",
          urgency: selected.status === "Blocked" ? "Critical" : "Urgent",
          dueDate: selected.dueDate
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      setMessage("Production follow-up task created.");
    });
  }

  async function runAction(action: () => Promise<void>) {
    setIsBusy(true);
    setMessage("");

    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update production.");
    } finally {
      setIsBusy(false);
    }
  }

  const selected = items.find((item) => item.id === selectedId) ?? items[0] ?? null;
  const grouped = items.reduce<Record<string, ProductionOrderDto[]>>((accumulator, item) => {
    const key = item.status.replace(/([A-Z])/g, " $1").trim();
    accumulator[key] ??= [];
    accumulator[key].push(item);
    return accumulator;
  }, {});

  useEffect(() => {
    if (selected) {
      setOwnerDraft(selected.responsibleName);
    }
  }, [selected?.id]);

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Production workspace</p>
          <h3>{selected?.productionCode ?? "No production order yet"}</h3>

          {selected ? (
            <div className="stack compact">
              <div className="summary-grid">
                <div>
                  <span>Order</span>
                  <strong>{selected.orderNumber}</strong>
                </div>
                <div>
                  <span>Client</span>
                  <strong>{selected.clientName}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>{selected.status}</strong>
                </div>
              </div>

              <div className="line-item">
                <span>Product type</span>
                <strong>{selected.productType}</strong>
              </div>
              <div className="line-item">
                <span>Due date</span>
                <strong>{formatDate(selected.dueDate)}</strong>
              </div>

              <div className="hero-actions wrap">
                {selected.status === "Planned" && (
                  <>
                    <button type="button" className="primary-button" disabled={isBusy} onClick={() => advanceStatus("InProgress", "Production started.")}>
                      Start work
                    </button>
                    <button type="button" className="secondary-button" disabled={isBusy} onClick={() => advanceStatus("WaitingMaterial", "Production marked as waiting material.")}>
                      Waiting material
                    </button>
                  </>
                )}

                {selected.status === "InProgress" && (
                  <>
                    <button type="button" className="secondary-button" disabled={isBusy} onClick={() => advanceStatus("WaitingMaterial", "Production moved to waiting material.")}>
                      Waiting material
                    </button>
                    <button type="button" className="primary-button" disabled={isBusy} onClick={() => advanceStatus("Review", "Production sent to review.")}>
                      Send to review
                    </button>
                  </>
                )}

                {selected.status === "WaitingMaterial" && (
                  <button type="button" className="primary-button" disabled={isBusy} onClick={() => advanceStatus("InProgress", "Production resumed.")}>
                    Resume work
                  </button>
                )}

                {selected.status === "Review" && (
                  <button type="button" className="primary-button" disabled={isBusy} onClick={() => advanceStatus("Done", "Production marked as done.")}>
                    Mark done
                  </button>
                )}

                {selected.status !== "Done" && selected.status !== "Blocked" && (
                  <button type="button" className="secondary-button" disabled={isBusy} onClick={() => advanceStatus("Blocked", "Production blocked.")}>
                    Block
                  </button>
                )}

                {selected.status === "Blocked" && (
                  <button type="button" className="primary-button" disabled={isBusy} onClick={() => advanceStatus("InProgress", "Production unblocked and resumed.")}>
                    Unblock
                  </button>
                )}

                <button type="button" className="secondary-button" disabled={isBusy} onClick={createProductionTask}>
                  Create task
                </button>
              </div>
            </div>
          ) : (
            <div className="card">
              <strong>No production order yet</strong>
              <span>Create one from the Orders screen to start operational execution.</span>
            </div>
          )}
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Execution details</p>
          <h3>Owner and technical notes</h3>

          {selected ? (
            <div className="stack compact">
              <div className="form-grid single-column">
                <label>
                  Responsible
                  <input value={ownerDraft} onChange={(event) => setOwnerDraft(event.target.value)} />
                </label>
              </div>
              <button type="button" className="secondary-button" disabled={isBusy} onClick={assignOwner}>
                Update owner
              </button>

              <div className="form-grid single-column">
                <label>
                  Technical note
                  <input value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} />
                </label>
              </div>
              <button type="button" className="secondary-button" disabled={isBusy || !noteDraft.trim()} onClick={addTechnicalNote}>
                Add technical note
              </button>

              <div className="table-like">
                {selected.technicalNotes.length ? (
                  selected.technicalNotes.map((note) => (
                    <div key={note} className="table-row">
                      <div>
                        <strong>Note</strong>
                        <span>{note}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="card">
                    <strong>No technical notes yet</strong>
                    <span>Use notes to capture production blockers, measurements, or finish details.</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="card">
              <strong>Production details will appear here</strong>
              <span>Select a production order from the board.</span>
            </div>
          )}
        </article>
      </section>

      <section className="board">
        {Object.entries(grouped).map(([title, groupItems]) => (
          <article key={title} className="board-column">
            <header className="board-column-header">
              <h3>{title}</h3>
              <span>{groupItems.length}</span>
            </header>
            <div className="stack compact">
              {groupItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === selectedId ? "card card-button card-selected" : "card card-button"}
                  onClick={() => setSelectedId(item.id)}
                >
                  <strong>{item.productionCode}</strong>
                  <span>{item.productType}</span>
                  <small>{item.clientName}</small>
                </button>
              ))}
            </div>
          </article>
        ))}
        {!Object.keys(grouped).length && (
          <article className="board-column">
            <header className="board-column-header">
              <h3>No production orders</h3>
              <span>0</span>
            </header>
            <div className="card">
              <strong>Waiting for order handoff</strong>
              <span>Orders ready for execution can open production from the order workspace.</span>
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
