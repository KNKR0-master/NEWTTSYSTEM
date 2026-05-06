# TT Home Navigation Flows and User Journeys

## Objective

This document defines how users move through the product before implementation starts.

It focuses on:

- global navigation flow
- role-oriented journeys
- page-to-page transitions
- key decision points

The goal is to make the product feel intentional in use, not only correct in data structure.

## Phase Framing

### Phase 1

Validate the current operational journeys:

- leads to quotes
- quotes to finance
- finance to orders
- orders to production
- production to agenda and installation
- tasks as cross-team follow-up

### Phase 2

Refine the final navigation and layout model before external integrations.

Cross-tool entry points such as Google Calendar, Gmail, Trello, and related integrations should be planned here, not finalized earlier.

### Phase 3

Implement the approved navigation and layout behavior.

### Phase 4

Agent-driven journeys and AI-exclusive paths belong here, not in the current navigation baseline.

## Navigation Principles

- The product should follow work, not organizational charts
- The current status should guide the next page and next action
- Detail pages should function as workspaces with nearby related actions
- Users should reach the next relevant record in one or two clicks whenever possible

## Primary Navigation

Recommended main navigation:

- Dashboard
- Leads
- Clients
- Quotes
- Finance
- Orders
- Production
- Agenda
- Reports
- Goals
- AI Insights
- Settings

Phase 1 emphasis:

- Dashboard
- Leads
- Clients
- Quotes
- Finance
- Orders
- Production
- Agenda
- Reports

Future emphasis:

- Goals
- AI Insights

## Global Navigation Behavior

### Search

Global search should eventually open records directly for:

- leads
- clients
- quotes
- orders
- production orders

### Quick Create

Top-bar quick actions should prioritize:

- New lead
- New client
- New quote
- New payable
- New agenda event

### Contextual Navigation

Detail workspaces should always expose related navigation, such as:

- lead -> related quotes
- client -> quotes, orders, agenda, finance summary
- quote -> client, receivables, order
- order -> quote, client, receivables, payables, production, agenda
- production -> related order
- agenda event -> related client and order

## Role-Based User Journeys

## 1. Commercial User Journey

Primary goal:
Capture an opportunity and move it to an approved, financially defined quote.

Typical journey:

1. Open `Dashboard` or `Leads`
2. Create a new lead from inbound contact
3. Move the lead through `In Contact` and `Visit Scheduled`
4. Open `Lead Detail` and create a quote
5. Build the proposal in `Quote Editor`
6. Send the quote and move it to `Awaiting Response`
7. Open `Quote Approval Workspace` when the client replies
8. Mark the quote approved
9. Define payment terms and generate receivables
10. Hand off to order creation

Navigation notes:

- commercial users should be able to jump from a lead directly into quote creation
- the quote approval workspace should feel like the commercial-to-finance handoff point

## 2. Finance User Journey

Primary goal:
Transform approved commercial terms into controlled receivables and manage outgoing obligations.

Typical journey:

1. Open `Finance` or `Dashboard`
2. Review quotes awaiting financial definition
3. Open `Quote Approval Workspace`
4. Confirm payment terms
5. Generate receivables
6. Move to `Receivables List` to monitor due items
7. Register incoming payments in `Receivable Detail`
8. Create and manage supplier or fixed payables
9. Review overdue payables and receivables from dashboard shortcuts

Navigation notes:

- finance should have a fast path from quote approval into receivable generation
- fixed expenses should be reachable in one click from finance navigation

## 3. Operations User Journey

Primary goal:
Move confirmed orders through execution and installation with minimal confusion.

Typical journey:

1. Open `Orders Board`
2. Review orders by execution status
3. Open `Order Detail Workspace`
4. Create or review production orders
5. Move to `Production Board` to track fabrication
6. Return to `Order Detail` when production is done
7. Create installation event in `Agenda`
8. Mark installation complete
9. Close the order when operational work is complete

Navigation notes:

- the order detail workspace is the operational center of gravity
- operations should not need to browse finance screens to understand whether finance is blocking execution; a clear banner or status is enough

## 4. Management User Journey

Primary goal:
See what needs attention quickly and drill into the right module.

Typical journey:

1. Open `Executive Dashboard`
2. Review overdue receivables, delayed orders, and near-deadline installations
3. Click into the relevant filtered list
4. Open the critical record detail
5. Review `Reports` for the management summary

Navigation notes:

- dashboard cards should behave like launching points into filtered operational views

## Workflow Journeys

## Journey A: Lead to Quote

1. `Leads Board`
2. `Lead Detail`
3. `Schedule Visit` or `Create Quote`
4. `Quote Editor`
5. `Quotes List`

Decision points:

- Is the lead qualified enough for a quote?
- Does the lead need measurement first?

## Journey B: Quote to Finance to Order

1. `Quotes List`
2. `Quote Detail / Approval Workspace`
3. `Define Payment Terms`
4. `Generate Receivables`
5. `Create Order`
6. `Order Detail Workspace`

Decision points:

- Was the quote approved?
- Are payment terms confirmed?
- Is the installation address selected?

## Journey C: Order to Production to Installation

1. `Orders Board`
2. `Order Detail Workspace`
3. `Create Production Order`
4. `Production Board`
5. `Production Detail`
6. Back to `Order Detail Workspace`
7. `Agenda Calendar` or `Agenda List`
8. `Agenda Event Detail`

Decision points:

- Is the order waiting for material?
- Is production complete?
- Is installation scheduled?

## Journey D: Finance Daily Control

1. `Executive Dashboard`
2. `Receivables List`
3. `Receivable Detail`
4. `Payables List`
5. `Fixed Expense Register`

Decision points:

- Which receivables are overdue or due soon?
- Which payables are fixed vs order-linked?

## Key Page-to-Page Links

- `Lead Detail` -> `Quote Editor`
- `Lead Detail` -> `Agenda Event Creation`
- `Client Detail` -> `Quote Editor`
- `Quote Detail` -> `Receivables List` or preview drawer
- `Quote Detail` -> `Order Detail Workspace`
- `Order Detail` -> `Production Detail`
- `Order Detail` -> `Agenda Event Detail`
- `Agenda Event Detail` -> `Order Detail`
- `Production Detail` -> `Order Detail`

## Empty-State Guidance

Important empty states should guide the next best action:

- no leads -> create lead
- no quotes for client -> create quote
- no payment terms after approval -> define payment terms
- no receivables -> generate receivables
- no production order -> create production order
- no agenda event for installation-ready order -> schedule installation

## Frontend Flow Priorities

The most important UX flows to get right first are:

1. Lead -> Quote
2. Quote -> Finance -> Order
3. Order -> Production -> Installation
4. Receivable payment registration
5. Payable and fixed-expense registration

## Final UX Direction Before Implementation

The product should feel like a connected operations environment, not a set of isolated admin pages.

That means:

- boards should lead into workspaces
- workspaces should expose the next action clearly
- finance and operations should stay connected through status visibility
- management should be able to drill from summary into action with very little friction
