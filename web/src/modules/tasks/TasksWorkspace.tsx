import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatDate, formatRelativeDays } from "../../lib/format";
import type { TaskItemDto } from "../../lib/types";

type TaskDraft = {
  title: string;
  linkedEntityType: string;
  linkedEntityLabel: string;
  responsibleName: string;
  priority: string;
  urgency: string;
  dueDate: string;
};

const initialDraft: TaskDraft = {
  title: "",
  linkedEntityType: "General",
  linkedEntityLabel: "",
  responsibleName: "Operations",
  priority: "Medium",
  urgency: "Normal",
  dueDate: new Date().toISOString().slice(0, 10)
};

export function TasksWorkspace() {
  const [tasks, setTasks] = useState<TaskItemDto[]>([]);
  const [draft, setDraft] = useState<TaskDraft>(initialDraft);
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    void refreshTasks();
  }, []);

  async function refreshTasks() {
    try {
      const items = await fetchJson<TaskItemDto[]>("/tasks");
      setTasks(items);
    } catch {
      setTasks([]);
    }
  }

  async function createTask() {
    if (!draft.title.trim()) {
      setMessage("Task title is required.");
      return;
    }

    setIsCreating(true);
    setMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: draft.title,
          linkedEntityType: draft.linkedEntityType,
          linkedEntityId: null,
          linkedEntityLabel: draft.linkedEntityLabel || null,
          responsibleName: draft.responsibleName,
          priority: draft.priority,
          urgency: draft.urgency,
          dueDate: draft.dueDate
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      await refreshTasks();
      setDraft(initialDraft);
      setMessage("Task created.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not create task.");
    } finally {
      setIsCreating(false);
    }
  }

  async function advanceStatus(task: TaskItemDto, targetStatus: "Todo" | "InProgress" | "Completed") {
    setBusyId(task.id);
    setMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${task.id}/advance-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetStatus })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      await refreshTasks();
      setMessage(`${task.title} updated to ${targetStatus}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update task.");
    } finally {
      setBusyId(null);
    }
  }

  const grouped = useMemo(
    () =>
      ({
        Todo: tasks.filter((task) => task.status === "Todo"),
        InProgress: tasks.filter((task) => task.status === "InProgress"),
        Completed: tasks.filter((task) => task.status === "Completed")
      }) as const,
    [tasks]
  );

  const urgentOpenTasks = tasks.filter((task) => task.status !== "Completed" && ["Urgent", "Critical"].includes(task.urgency)).length;

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Task visibility</p>
          <h3>Cross-team operational follow-up</h3>
          <div className="summary-grid">
            <div>
              <span>Open tasks</span>
              <strong>{grouped.Todo.length + grouped.InProgress.length}</strong>
            </div>
            <div>
              <span>Urgent open tasks</span>
              <strong>{urgentOpenTasks}</strong>
            </div>
            <div>
              <span>Completed tasks</span>
              <strong>{grouped.Completed.length}</strong>
            </div>
          </div>
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Create task</p>
          <h3>Manual follow-up</h3>
          <div className="form-grid">
            <label>
              Title
              <input value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} />
            </label>
            <label>
              Linked entity type
              <select value={draft.linkedEntityType} onChange={(event) => setDraft((current) => ({ ...current, linkedEntityType: event.target.value }))}>
                <option value="General">General</option>
                <option value="Lead">Lead</option>
                <option value="Quote">Quote</option>
                <option value="Receivable">Receivable</option>
                <option value="Order">Order</option>
                <option value="ProductionOrder">ProductionOrder</option>
                <option value="AgendaEvent">AgendaEvent</option>
              </select>
            </label>
            <label>
              Linked entity label
              <input value={draft.linkedEntityLabel} onChange={(event) => setDraft((current) => ({ ...current, linkedEntityLabel: event.target.value }))} />
            </label>
            <label>
              Responsible
              <input value={draft.responsibleName} onChange={(event) => setDraft((current) => ({ ...current, responsibleName: event.target.value }))} />
            </label>
            <label>
              Priority
              <select value={draft.priority} onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>
            <label>
              Urgency
              <select value={draft.urgency} onChange={(event) => setDraft((current) => ({ ...current, urgency: event.target.value }))}>
                <option value="Normal">Normal</option>
                <option value="Urgent">Urgent</option>
                <option value="Critical">Critical</option>
              </select>
            </label>
            <label>
              Due date
              <input type="date" value={draft.dueDate} onChange={(event) => setDraft((current) => ({ ...current, dueDate: event.target.value }))} />
            </label>
          </div>
          <button type="button" className="primary-button" disabled={isCreating} onClick={createTask}>
            {isCreating ? "Creating..." : "Create task"}
          </button>
        </article>
      </section>

      <section className="board">
        {Object.entries(grouped).map(([status, items]) => (
          <article key={status} className="board-column">
            <header className="board-column-header">
              <h3>{status}</h3>
              <span>{items.length}</span>
            </header>
            <div className="stack compact">
              {items.length === 0 && (
                <div className="card">
                  <strong>No tasks</strong>
                  <span>This queue is empty.</span>
                </div>
              )}

              {items.map((task) => (
                <div key={task.id} className="card">
                  <strong>{task.title}</strong>
                  <span>{task.linkedEntityType}{task.linkedEntityLabel ? ` - ${task.linkedEntityLabel}` : ""}</span>
                  <small>
                    {task.responsibleName} - {task.priority} priority - {task.urgency} urgency
                  </small>
                  <small>
                    Due {formatDate(task.dueDate)} - {formatRelativeDays(task.dueDate)}
                  </small>
                  <div className="hero-actions wrap">
                    {task.status === "Todo" && (
                      <button type="button" className="secondary-button compact-button" disabled={busyId === task.id} onClick={() => advanceStatus(task, "InProgress")}>
                        Start
                      </button>
                    )}
                    {task.status !== "Completed" && (
                      <button type="button" className="primary-button compact-button" disabled={busyId === task.id} onClick={() => advanceStatus(task, "Completed")}>
                        Complete
                      </button>
                    )}
                    {task.status === "Completed" && (
                      <button type="button" className="secondary-button compact-button" disabled={busyId === task.id} onClick={() => advanceStatus(task, "Todo")}>
                        Reopen
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
      {message && <p className="info-message">{message}</p>}
    </div>
  );
}
