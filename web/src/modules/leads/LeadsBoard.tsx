import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatRelativeDays } from "../../lib/format";
import type { LeadDto } from "../../lib/types";

const leadStages = ["New", "InContact", "VisitScheduled", "MeasurementDone", "QuoteSent", "Negotiation", "Won", "Lost"] as const;

type LeadStage = (typeof leadStages)[number];

type CreateLeadState = {
  name: string;
  phone: string;
  source: string;
  interestCategory: string;
  notes: string;
};

const initialLeadState: CreateLeadState = {
  name: "",
  phone: "",
  source: "Instagram",
  interestCategory: "Curtains",
  notes: ""
};

const nextStageMap: Partial<Record<LeadStage, LeadStage>> = {
  New: "InContact",
  InContact: "VisitScheduled",
  VisitScheduled: "MeasurementDone",
  MeasurementDone: "QuoteSent",
  QuoteSent: "Negotiation",
  Negotiation: "Won"
};

export function LeadsBoard() {
  const [leads, setLeads] = useState<LeadDto[]>([]);
  const [message, setMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [sourceFilter, setSourceFilter] = useState<string>("All");
  const [selectedLeadId, setSelectedLeadId] = useState<string>("");
  const [createState, setCreateState] = useState<CreateLeadState>(initialLeadState);

  useEffect(() => {
    void refreshLeads();
  }, []);

  async function refreshLeads() {
    try {
      const items = await fetchJson<LeadDto[]>("/leads");
      setLeads(items);
      if (items[0]) {
        setSelectedLeadId((current) => current || items[0].id);
      }
    } catch {
      setLeads([]);
    }
  }

  async function createLead() {
    await runAction(async () => {
      await post("/leads", createState);
      setCreateState(initialLeadState);
      await refreshLeads();
      setMessage("Lead created.");
    });
  }

  async function advanceLead(lead: LeadDto) {
    const nextStage = nextStageMap[lead.status as LeadStage];
    if (!nextStage) {
      return;
    }

    await runAction(async () => {
      await post(`/leads/${lead.id}/change-status`, { toStatus: nextStage, reason: null });
      await refreshLeads();
      setMessage(`${lead.name} moved to ${formatStatus(nextStage)}.`);
    });
  }

  async function runAction(action: () => Promise<void>) {
    setIsBusy(true);
    setMessage("");

    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update leads.");
    } finally {
      setIsBusy(false);
    }
  }

  const filteredLeads = useMemo(
    () => leads.filter((lead) => sourceFilter === "All" || lead.source === sourceFilter),
    [leads, sourceFilter]
  );

  const grouped = leadStages.reduce<Record<string, LeadDto[]>>((accumulator, stage) => {
    accumulator[stage] = filteredLeads.filter((lead) => lead.status === stage);
    return accumulator;
  }, {});

  const selectedLead = leads.find((lead) => lead.id === selectedLeadId) ?? filteredLeads[0] ?? null;
  const sources = ["All", ...new Set(leads.map((lead) => lead.source))];

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Lead pipeline</p>
          <h3>Create and qualify opportunities</h3>
          <div className="filter-pills">
            {sources.map((source) => (
              <button
                key={source}
                type="button"
                className={source === sourceFilter ? "nav-button active compact-button" : "nav-button compact-button"}
                onClick={() => setSourceFilter(source)}
              >
                {source}
              </button>
            ))}
          </div>

          <div className="form-grid">
            <label>
              Lead name
              <input value={createState.name} onChange={(event) => setCreateState((current) => ({ ...current, name: event.target.value }))} />
            </label>
            <label>
              Phone
              <input value={createState.phone} onChange={(event) => setCreateState((current) => ({ ...current, phone: event.target.value }))} />
            </label>
            <label>
              Source
              <select value={createState.source} onChange={(event) => setCreateState((current) => ({ ...current, source: event.target.value }))}>
                <option value="Instagram">Instagram</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Indication">Indication</option>
                <option value="Walk-in">Walk-in</option>
              </select>
            </label>
            <label>
              Interest
              <select value={createState.interestCategory} onChange={(event) => setCreateState((current) => ({ ...current, interestCategory: event.target.value }))}>
                <option value="Curtains">Curtains</option>
                <option value="Blinds">Blinds</option>
                <option value="Wallpaper">Wallpaper</option>
                <option value="Furniture">Furniture</option>
                <option value="Corporate">Corporate</option>
              </select>
            </label>
          </div>

          <div className="form-grid single-column">
            <label>
              Notes
              <textarea value={createState.notes} onChange={(event) => setCreateState((current) => ({ ...current, notes: event.target.value }))} />
            </label>
          </div>

          <div className="hero-actions wrap">
            <button
              type="button"
              className="primary-button"
              disabled={isBusy || !createState.name.trim() || !createState.phone.trim()}
              onClick={createLead}
            >
              Create lead
            </button>
          </div>
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Lead detail</p>
          <h3>{selectedLead?.name ?? "No lead selected"}</h3>
          {selectedLead ? (
            <div className="stack compact">
              <div className="summary-grid">
                <div>
                  <span>Source</span>
                  <strong>{selectedLead.source}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>{formatStatus(selectedLead.status)}</strong>
                </div>
                <div>
                  <span>Age</span>
                  <strong>{formatRelativeDays(selectedLead.createdAt)}</strong>
                </div>
              </div>
              <div className="line-item">
                <span>Interest</span>
                <strong>{selectedLead.interestCategory}</strong>
              </div>
              <div className="line-item">
                <span>Phone</span>
                <strong>{selectedLead.phone}</strong>
              </div>
              <div className="info-block">
                <span>Notes</span>
                <p>{selectedLead.notes ?? "No notes yet."}</p>
              </div>
              {selectedLead.lostReason && (
                <div className="info-block">
                  <span>Lost reason</span>
                  <p>{selectedLead.lostReason}</p>
                </div>
              )}
              {nextStageMap[selectedLead.status as LeadStage] && (
                <button type="button" className="primary-button" disabled={isBusy} onClick={() => advanceLead(selectedLead)}>
                  Move to {formatStatus(nextStageMap[selectedLead.status as LeadStage] ?? "")}
                </button>
              )}
            </div>
          ) : (
            <div className="card">
              <strong>No lead selected</strong>
              <span>Select a card from the board to inspect and advance it.</span>
            </div>
          )}
        </article>
      </section>

      <section className="board lead-board">
        {leadStages.map((stage) => (
          <article key={stage} className="board-column">
            <header className="board-column-header">
              <h3>{formatStatus(stage)}</h3>
              <span>{grouped[stage].length}</span>
            </header>
            <div className="stack compact">
              {grouped[stage].map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  className={lead.id === selectedLeadId ? "card card-button card-selected lead-card" : "card card-button lead-card"}
                  onClick={() => setSelectedLeadId(lead.id)}
                >
                  <strong>{lead.name}</strong>
                  <span>{lead.source}</span>
                  <div className="tag-list">
                    <span className="pill">{lead.interestCategory}</span>
                    <span className="pill">{formatRelativeDays(lead.createdAt)}</span>
                  </div>
                  <small>{lead.phone}</small>
                </button>
              ))}
              {!grouped[stage].length && (
                <div className="card lead-card-empty">
                  <strong>No leads</strong>
                  <span>{formatStatus(stage)} queue is clear.</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
      {message && <p className="info-message">{message}</p>}
    </div>
  );
}

function formatStatus(value: string) {
  return value.replace(/([A-Z])/g, " $1").trim();
}

async function post<T = void>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
}
