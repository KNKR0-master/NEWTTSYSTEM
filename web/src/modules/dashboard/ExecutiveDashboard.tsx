import { useEffect, useState } from "react";
import { fetchJson } from "../../lib/api";
import { formatCurrency, formatDateTime } from "../../lib/format";
import type { AgendaEventDto, LeadDto, OrderDto, PayableDto, ProductionOrderDto, QuoteDto, ReceivableDto, TaskItemDto } from "../../lib/types";

type ExecutiveDashboardProps = {
  onNavigate: (screen: "Leads" | "Quotes" | "Finance" | "Orders" | "Production" | "Agenda" | "Tasks") => void;
};

type DashboardState = {
  leads: LeadDto[];
  quotes: QuoteDto[];
  receivables: ReceivableDto[];
  payables: PayableDto[];
  orders: OrderDto[];
  productionOrders: ProductionOrderDto[];
  agendaEvents: AgendaEventDto[];
  tasks: TaskItemDto[];
};

const initialState: DashboardState = {
  leads: [],
  quotes: [],
  receivables: [],
  payables: [],
  orders: [],
  productionOrders: [],
  agendaEvents: [],
  tasks: []
};

export function ExecutiveDashboard({ onNavigate }: ExecutiveDashboardProps) {
  const [state, setState] = useState<DashboardState>(initialState);

  useEffect(() => {
    void Promise.all([
      fetchJson<LeadDto[]>("/leads"),
      fetchJson<QuoteDto[]>("/quotes"),
      fetchJson<ReceivableDto[]>("/receivables"),
      fetchJson<PayableDto[]>("/payables"),
      fetchJson<OrderDto[]>("/orders"),
      fetchJson<ProductionOrderDto[]>("/production-orders"),
      fetchJson<AgendaEventDto[]>("/agenda-events"),
      fetchJson<TaskItemDto[]>("/tasks")
    ])
      .then(([leads, quotes, receivables, payables, orders, productionOrders, agendaEvents, tasks]) =>
        setState({ leads, quotes, receivables, payables, orders, productionOrders, agendaEvents, tasks }))
      .catch(() => setState(initialState));
  }, []);

  const overdueReceivables = state.receivables.filter((item) => item.status === "Overdue");
  const openReceivablesAmount = state.receivables
    .filter((item) => item.status !== "Paid")
    .reduce((total, item) => total + (item.amount - item.paidAmount), 0);
  const openPayablesAmount = state.payables
    .filter((item) => item.status !== "Paid")
    .reduce((total, item) => total + item.amount, 0);
  const quotesAwaitingReply = state.quotes.filter((item) => item.status === "AwaitingResponse").length;
  const activeOrders = state.orders.filter((item) => !["Completed", "Canceled"].includes(item.status)).length;
  const blockedProduction = state.productionOrders.filter((item) => item.status === "Blocked").length;
  const urgentTasks = state.tasks.filter((item) => item.status !== "Completed" && ["Urgent", "Critical"].includes(item.urgency)).length;
  const nextInstallation = state.agendaEvents
    .filter((item) => item.status !== "Done")
    .sort((left, right) => new Date(left.scheduledFor).getTime() - new Date(right.scheduledFor).getTime())[0];

  return (
    <div className="stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Daily control</p>
          <h3>Commercial, finance, and operations in one live control surface.</h3>
        </div>
        <div className="hero-actions wrap">
          <button type="button" className="primary-button" onClick={() => onNavigate("Quotes")}>
            Open quote queue
          </button>
          <button type="button" className="secondary-button" onClick={() => onNavigate("Finance")}>
            Open finance queue
          </button>
          <button type="button" className="secondary-button" onClick={() => onNavigate("Orders")}>
            Open operations
          </button>
        </div>
      </section>

      <section className="grid-cards">
        <article className="metric-card">
          <span>Active leads</span>
          <strong>{state.leads.length}</strong>
        </article>
        <article className="metric-card tone-warning">
          <span>Quotes awaiting reply</span>
          <strong>{quotesAwaitingReply}</strong>
        </article>
        <article className="metric-card tone-accent">
          <span>Open receivables</span>
          <strong>{formatCurrency(openReceivablesAmount)}</strong>
        </article>
        <article className={blockedProduction ? "metric-card tone-danger" : "metric-card"}>
          <span>Blocked production</span>
          <strong>{blockedProduction}</strong>
        </article>
        <article className={urgentTasks ? "metric-card tone-warning" : "metric-card"}>
          <span>Urgent tasks</span>
          <strong>{urgentTasks}</strong>
        </article>
      </section>

      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Operational focus</p>
          <h3>What needs attention now</h3>
          <div className="stack compact">
            <div className="line-item">
              <span>Active orders</span>
              <strong>{activeOrders}</strong>
            </div>
            <div className="line-item">
              <span>Overdue receivables</span>
              <strong>{overdueReceivables.length}</strong>
            </div>
            <div className="line-item">
              <span>Open payables</span>
              <strong>{formatCurrency(openPayablesAmount)}</strong>
            </div>
            <div className="line-item">
              <span>Next installation</span>
              <strong>{nextInstallation ? formatDateTime(nextInstallation.scheduledFor) : "Not scheduled"}</strong>
            </div>
          </div>
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Queues</p>
          <h3>Direct navigation</h3>
          <div className="table-like">
            <button type="button" className="card card-button" onClick={() => onNavigate("Leads")}>
              <strong>Leads</strong>
              <span>{state.leads.length} records in pipeline</span>
            </button>
            <button type="button" className="card card-button" onClick={() => onNavigate("Production")}>
              <strong>Production</strong>
              <span>{state.productionOrders.length} production orders</span>
            </button>
            <button type="button" className="card card-button" onClick={() => onNavigate("Agenda")}>
              <strong>Agenda</strong>
              <span>{state.agendaEvents.length} installation events</span>
            </button>
            <button type="button" className="card card-button" onClick={() => onNavigate("Tasks")}>
              <strong>Tasks</strong>
              <span>{state.tasks.length} follow-up items</span>
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}
