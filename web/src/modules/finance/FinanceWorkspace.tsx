import { useEffect, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatCurrency, formatDate } from "../../lib/format";
import type { PayableDto, ReceivableDto } from "../../lib/types";

type PayableDraft = {
  description: string;
  category: string;
  amount: string;
  dueDate: string;
  isFixedExpense: boolean;
};

const initialPayableDraft: PayableDraft = {
  description: "",
  category: "Operations",
  amount: "",
  dueDate: new Date().toISOString().slice(0, 10),
  isFixedExpense: true
};

export function FinanceWorkspace() {
  const [receivables, setReceivables] = useState<ReceivableDto[]>([]);
  const [payables, setPayables] = useState<PayableDto[]>([]);
  const [message, setMessage] = useState("");
  const [loadingReceivableId, setLoadingReceivableId] = useState<string | null>(null);
  const [isCreatingPayable, setIsCreatingPayable] = useState(false);
  const [payableDraft, setPayableDraft] = useState<PayableDraft>(initialPayableDraft);

  useEffect(() => {
    void refreshFinance();
  }, []);

  async function refreshFinance() {
    try {
      const [nextReceivables, nextPayables] = await Promise.all([
        fetchJson<ReceivableDto[]>("/receivables"),
        fetchJson<PayableDto[]>("/payables")
      ]);

      setReceivables(nextReceivables);
      setPayables(nextPayables);
    } catch {
      setReceivables([]);
      setPayables([]);
    }
  }

  async function registerReceivablePayment(receivable: ReceivableDto) {
    setLoadingReceivableId(receivable.id);
    setMessage("");
    const outstandingAmount = receivable.amount - receivable.paidAmount;

    try {
      const response = await fetch(`${API_BASE_URL}/receivables/${receivable.id}/register-payment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paidAmount: outstandingAmount })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      await refreshFinance();
      setMessage(`${receivable.description} marked as paid.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not register payment.");
    } finally {
      setLoadingReceivableId(null);
    }
  }

  async function createPayable() {
    if (!payableDraft.description.trim() || !payableDraft.amount) {
      setMessage("Description and amount are required.");
      return;
    }

    setIsCreatingPayable(true);
    setMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/payables`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: payableDraft.description,
          category: payableDraft.category,
          amount: Number(payableDraft.amount),
          dueDate: payableDraft.dueDate,
          isFixedExpense: payableDraft.isFixedExpense
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      await refreshFinance();
      setPayableDraft(initialPayableDraft);
      setMessage("Payable created.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not create payable.");
    } finally {
      setIsCreatingPayable(false);
    }
  }

  async function createReceivableTask(receivable: ReceivableDto) {
    setLoadingReceivableId(receivable.id);
    setMessage("");

    const isOverdue = new Date(receivable.dueDate) < new Date();

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Follow up receivable: ${receivable.description}`,
          linkedEntityType: "Receivable",
          linkedEntityId: receivable.id,
          linkedEntityLabel: receivable.description,
          responsibleName: "Finance",
          priority: isOverdue ? "High" : "Medium",
          urgency: isOverdue ? "Critical" : "Urgent",
          dueDate: new Date().toISOString().slice(0, 10)
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      setMessage(`Task created for ${receivable.description}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not create finance task.");
    } finally {
      setLoadingReceivableId(null);
    }
  }

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Receivables</p>
          <h3>Collection visibility</h3>
          <div className="table-like">
            {receivables.map((item) => {
              const outstandingAmount = item.amount - item.paidAmount;

              return (
                <div key={item.id} className="table-row">
                  <div>
                    <strong>{item.description}</strong>
                    <span>{formatDate(item.dueDate)}</span>
                  </div>
                  <div>
                    <strong>{formatCurrency(item.amount)}</strong>
                    <span>
                      {item.status}
                      {item.paidAmount > 0 ? ` - paid ${formatCurrency(item.paidAmount)}` : ""}
                    </span>
                  </div>
                  <div className="row-action">
                    <div className="hero-actions wrap">
                      <button
                        type="button"
                        className="secondary-button compact-button"
                        disabled={item.status === "Paid" || loadingReceivableId === item.id || outstandingAmount <= 0}
                        onClick={() => registerReceivablePayment(item)}
                      >
                        {item.status === "Paid"
                          ? "Paid"
                          : loadingReceivableId === item.id
                            ? "Saving..."
                            : "Register payment"}
                      </button>
                      <button
                        type="button"
                        className="secondary-button compact-button"
                        disabled={loadingReceivableId === item.id}
                        onClick={() => createReceivableTask(item)}
                      >
                        Create task
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Payables</p>
          <h3>Fixed and supplier costs</h3>
          <div className="table-like">
            {payables.map((item) => (
              <div key={item.id} className="table-row">
                <div>
                  <strong>{item.description}</strong>
                  <span>{item.isFixedExpense ? `${item.category} - Fixed` : item.category}</span>
                </div>
                <div>
                  <strong>{formatCurrency(item.amount)}</strong>
                  <span>{formatDate(item.dueDate)}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="toolbar">
        <div className="filter-pills">
          <span className="pill warning">Due soon</span>
          <span className="pill danger">Overdue</span>
          <span className="pill">Fixed expenses</span>
        </div>
        <span className="pill">{payables.length} payables</span>
      </section>

      <section className="panel accent-panel">
        <p className="eyebrow">New payable</p>
        <h3>Register supplier or fixed expense</h3>
        <div className="form-grid">
          <label>
            Description
            <input value={payableDraft.description} onChange={(event) => setPayableDraft((current) => ({ ...current, description: event.target.value }))} />
          </label>
          <label>
            Category
            <input value={payableDraft.category} onChange={(event) => setPayableDraft((current) => ({ ...current, category: event.target.value }))} />
          </label>
          <label>
            Amount
            <input value={payableDraft.amount} onChange={(event) => setPayableDraft((current) => ({ ...current, amount: event.target.value }))} />
          </label>
          <label>
            Due date
            <input type="date" value={payableDraft.dueDate} onChange={(event) => setPayableDraft((current) => ({ ...current, dueDate: event.target.value }))} />
          </label>
          <label>
            Fixed expense
            <select
              value={payableDraft.isFixedExpense ? "yes" : "no"}
              onChange={(event) => setPayableDraft((current) => ({ ...current, isFixedExpense: event.target.value === "yes" }))}
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </label>
        </div>
        <button type="button" className="primary-button" disabled={isCreatingPayable} onClick={createPayable}>
          {isCreatingPayable ? "Saving..." : "Create payable"}
        </button>
      </section>
      {message && <p className="info-message">{message}</p>}
    </div>
  );
}
