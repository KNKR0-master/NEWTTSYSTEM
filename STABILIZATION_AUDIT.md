# TT Home Stabilization Audit

Date: 2026-04-29

## Objective

This audit now serves as the operational closure path for `Phase 1`.

It tracks what is already stabilized, what is still seeded but honest, and what still needs to be tightened before the benchmark/stabilization phase can be declared complete.

## Current Reality

### Backend state

- The backend API is live and answering real requests.
- Main workflow endpoints now exist for:
  - leads
  - clients
  - quotes
  - receivables
  - payables
  - orders
  - production orders
  - agenda events
  - tasks
- Data persistence is still `in-memory`, so records remain temporary until persistent storage replaces the in-memory repositories.

### Frontend state

- The app shell and navigation are working.
- The main operational slices are wired.
- The dashboard is API-backed, not mock-backed.
- The product now has a real task module and inline task creation in finance, production, agenda, and orders.
- The remaining phase-1 work is no longer about removing obviously fake actions; it is about tightening layouts, entry density, and benchmark parity.

## Screen Matrix

| Screen | Data source | Action state | Current note |
| --- | --- | --- | --- |
| `Dashboard` | API + seeded/workflow data | Strong | Live KPI and queue navigation |
| `Leads` | API + seeded data | Strong | Create, filter, inspect, and advance are wired |
| `Clients` | API + seeded data | Strong | Create, inspect, and edit are wired |
| `Quotes` | API + seeded/workflow data | Strong | Queue-based quote-to-finance-to-order flow is wired |
| `Finance` | API + seeded/workflow data | Strong | Receivable payment, payable creation, and finance-task creation are wired |
| `Orders` | API + workflow-generated data | Strong | Order actions are wired and now expose related tasks inline |
| `Production` | API + workflow-generated data | Strong | Status changes, owner updates, notes, and production-task creation are wired |
| `Agenda` | API + workflow-generated data | Strong | Reschedule, complete, and installation-task creation are wired |
| `Tasks` | API + seeded/workflow data | Strong | Create, review, start, complete, and reopen are wired |

## Dead Action Audit

No previously flagged decorative actions remain in the main product surface.

Removed or wired during stabilization:

- topbar placeholder actions
- dashboard placeholder actions
- `Create lead`
- `Create payable`
- client-side decorative actions that had no workflow behind them

This does not mean the product is finished. It means the visible actions now correspond to real behavior.

## Data Honesty Audit

### Honest but still temporary

The product still uses in-memory repositories, so current records reset when the process is restarted.

This affects:

- leads
- clients
- quotes
- finance
- orders
- production
- agenda
- tasks

### Mature behavior vs persistent storage

Behaviorally, the strongest slices are now:

- quotes
- finance
- orders
- production
- agenda
- tasks

The main remaining maturity gap is persistence and final layout quality, not basic action wiring.

## Remaining Phase 1 Stabilization Items

1. Tighten inline task visibility in the execution screens so users do not need to switch context unnecessarily.
2. Complete the first deeper form and layout pass using Kentro and STTSISTEMAS as references.
3. Review the whole product against the original goals and benchmark notes to confirm parity where it matters.
4. Prepare the move from in-memory repositories to persistent storage without destabilizing the benchmarked workflows.

## Phase 1 Closure Path

Phase 1 should close only after:

1. benchmark-backed layout and data-entry tightening is complete
2. the current operational screens are reviewable as a coherent product
3. remaining seeded behavior is clearly understood as a persistence limitation, not a workflow limitation

After that, the project can move into final layout definition in `Phase 2`.
