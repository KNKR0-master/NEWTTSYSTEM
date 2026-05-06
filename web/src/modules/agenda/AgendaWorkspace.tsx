import { useEffect, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatDateTime } from "../../lib/format";
import type { AgendaEventDto, TaskItemDto } from "../../lib/types";

function toLocalDateTimeInput(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60_000);
  return localDate.toISOString().slice(0, 16);
}

export function AgendaWorkspace() {
  const [events, setEvents] = useState<AgendaEventDto[]>([]);
  const [tasks, setTasks] = useState<TaskItemDto[]>([]);
  const [draftDates, setDraftDates] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    void refreshEvents();
  }, []);

  async function refreshEvents() {
    try {
      const [items, taskItems] = await Promise.all([fetchJson<AgendaEventDto[]>("/agenda-events"), fetchJson<TaskItemDto[]>("/tasks")]);
      setEvents(items);
      setTasks(taskItems);
      setDraftDates((current) => {
        const next = { ...current };
        for (const item of items) {
          next[item.id] ??= toLocalDateTimeInput(item.scheduledFor);
        }
        return next;
      });
    } catch {
      setEvents([]);
    }
  }

  async function completeEvent(event: AgendaEventDto) {
    await runAction(event.id, async () => {
      await post(`/agenda-events/${event.id}/complete`);
      await refreshEvents();
      setMessage(`${event.title} marked as done.`);
    });
  }

  async function rescheduleEvent(event: AgendaEventDto) {
    const scheduledFor = draftDates[event.id];
    if (!scheduledFor) {
      return;
    }

    await runAction(event.id, async () => {
      await post(`/agenda-events/${event.id}/reschedule`, { scheduledFor: new Date(scheduledFor).toISOString(), notes: event.notes });
      await refreshEvents();
      setMessage(`${event.title} rescheduled.`);
    });
  }

  async function createInstallationTask(event: AgendaEventDto) {
    await runAction(event.id, async () => {
      await post("/tasks", {
        title: `Confirm installation: ${event.orderNumber}`,
        linkedEntityType: "AgendaEvent",
        linkedEntityId: event.id,
        linkedEntityLabel: event.title,
        responsibleName: "Operations",
        priority: "High",
        urgency: "Urgent",
        dueDate: event.scheduledFor.slice(0, 10)
      });
      await refreshEvents();
      setMessage(`Task created for ${event.title}.`);
    });
  }

  async function runAction(id: string, action: () => Promise<void>) {
    setBusyId(id);
    setMessage("");

    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update agenda.");
    } finally {
      setBusyId(null);
    }
  }

  const grouped = events.reduce<Record<string, AgendaEventDto[]>>((accumulator, event) => {
    const key = event.status.replace(/([A-Z])/g, " $1").trim();
    accumulator[key] ??= [];
    accumulator[key].push(event);
    return accumulator;
  }, {});

  function tasksForEvent(eventId: string) {
    return tasks.filter((task) => task.linkedEntityId === eventId);
  }

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Agenda queue</p>
          <h3>Installation coordination</h3>
          <div className="table-like">
            {events.map((event) => (
              <div key={event.id} className="table-row">
                <div>
                  <strong>{event.title}</strong>
                  <span>{event.clientName} - {event.orderNumber}</span>
                </div>
                <div>
                  <strong>{formatDateTime(event.scheduledFor)}</strong>
                  <span>{event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Action station</p>
          <h3>Reschedule or complete</h3>
          <div className="stack compact">
            {events.length ? (
              events.map((event) => (
                <div key={event.id} className="card">
                  <strong>{event.title}</strong>
                  <span>{event.clientName} - {formatDateTime(event.scheduledFor)}</span>
                  <small>{tasksForEvent(event.id).length} related task(s)</small>
                  <div className="form-grid single-column">
                    <label>
                      New schedule
                      <input
                        type="datetime-local"
                        value={draftDates[event.id] ?? toLocalDateTimeInput(event.scheduledFor)}
                        onChange={(nextEvent) => setDraftDates((current) => ({ ...current, [event.id]: nextEvent.target.value }))}
                      />
                    </label>
                  </div>
                  <div className="hero-actions wrap">
                    <button
                      type="button"
                      className="secondary-button"
                      disabled={busyId === event.id}
                      onClick={() => createInstallationTask(event)}
                    >
                      Create task
                    </button>
                    <button
                      type="button"
                      className="secondary-button"
                      disabled={busyId === event.id || event.status === "Done"}
                      onClick={() => rescheduleEvent(event)}
                    >
                      {busyId === event.id ? "Saving..." : "Reschedule"}
                    </button>
                    <button
                      type="button"
                      className="primary-button"
                      disabled={busyId === event.id || event.status === "Done"}
                      onClick={() => completeEvent(event)}
                    >
                      Mark done
                    </button>
                  </div>
                  {tasksForEvent(event.id).length > 0 && (
                    <div className="stack compact">
                      {tasksForEvent(event.id).map((task) => (
                        <div key={task.id} className="line-item">
                          <span>{task.title}</span>
                          <strong>{task.status}</strong>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="card">
                <strong>No agenda events yet</strong>
                <span>Schedule installation from the order workspace when an order becomes ready.</span>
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
              {items.map((event) => (
                <div key={event.id} className="card">
                  <strong>{event.orderNumber}</strong>
                  <span>{event.clientName}</span>
                  <small>{formatDateTime(event.scheduledFor)}</small>
                </div>
              ))}
            </div>
          </article>
        ))}
        {!Object.keys(grouped).length && (
          <article className="board-column">
            <header className="board-column-header">
              <h3>No events</h3>
              <span>0</span>
            </header>
            <div className="card">
              <strong>Waiting for operational scheduling</strong>
              <span>Orders ready for installation will create agenda events here.</span>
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
