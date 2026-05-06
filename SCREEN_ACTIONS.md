# TT Home Screen Actions

## Objective

This document defines the main phase 1 screens in an operational way:

- screen goal
- key data shown
- main user actions
- status-aware behavior
- frontend interaction notes

## Global UI Rules

- Every detail page should show the current status prominently
- Every workspace page should expose the next recommended action
- Related records should be reachable without leaving the current context when possible
- Filters must support daily operational use
- Risk states such as overdue, blocked, and delayed should be visible without opening the record

## Dashboard

### Executive Dashboard

Goal:
Provide a management control room for daily priorities.

Key data:

- lead counts by status
- quote counts by status
- receivables due soon and overdue
- payables due soon and overdue
- orders by status
- upcoming or delayed installations

Main actions:

- `Create Lead`
- `Create Quote`
- `Open Overdue Receivables`
- `Open Overdue Payables`
- `Open Delayed Orders`
- `Open Today's Agenda`

Frontend note:

- Prefer compact KPI cards plus action-oriented lists over heavy chart dependence.

## Leads

### Leads Board

Goal:
Let commercial users manage the pipeline visually.

Key data:

- lead card header
- contact summary
- source
- interest
- owner
- age of lead

Main actions:

- `Create Lead`
- `Open Lead`
- `Move Status`
- `Convert to Client`
- `Create Quote`
- `Schedule Visit`

Status-aware behavior:

- cards can move only to valid columns
- `Lost` requires reason
- `Won` should show linked client or approved quote context

### Lead Detail

Goal:
Give one place for all context needed to move the lead forward.

Key data:

- lead summary
- communication notes
- related quotes
- timeline
- owner and source

Main actions:

- `Edit Lead`
- `Advance Status`
- `Convert to Client`
- `Create Quote`
- `Schedule Visit`
- `Mark Lost`

## Clients

### Clients List

Goal:
Search and manage the customer base efficiently.

Key data:

- name
- phone
- city
- profile type
- latest quote
- latest order

Main actions:

- `Create Client`
- `Open Client`

### Client Detail

Goal:
Show the relationship history and operational context of one client.

Key data:

- profile
- preferences
- addresses
- quotes
- orders
- finance summary
- agenda summary

Main actions:

- `Edit Client`
- `Add Address`
- `Create Quote`
- `Open Order`
- `Schedule Event`

## Quotes

### Quotes List

Goal:
Track all proposals and highlight which ones need action.

Key data:

- quote number
- client
- date
- valid until
- total
- status
- seller
- probability
- finance queue state

Main actions:

- `Create Quote`
- `Open Quote`
- `Duplicate Quote`
- `Filter Awaiting Response`

### Quote Editor

Goal:
Create and revise the commercial proposal accurately.

Key data:

- quote header
- item grid
- totals
- commercial text blocks
- notes
- revision context

Main actions:

- `Add Item`
- `Edit Item`
- `Remove Item`
- `Save Draft`
- `Mark as Sent`

Status-aware behavior:

- only `Draft` or reopened quotes should be editable in full

Frontend note:

- This screen should behave like a builder workspace.
- It should be split into sections such as `General`, `Commercial Context`, `Items`, `Pricing`, and `Commercial Text`.

### Quote Detail / Approval Workspace

Goal:
Handle the handoff from commercial approval into finance and operations.

Key data:

- quote summary
- item breakdown
- status timeline
- client summary
- payment-term area
- receivable preview
- order creation readiness
- finance gate state
- order linkage

Main actions:

- `Approve Quote`
- `Reject Quote`
- `Reopen as Draft`
- `Define Payment Terms`
- `Confirm Payment Terms`
- `Generate Receivables`
- `Create Order`

Status-aware behavior:

- `Create Order` should stay disabled until approval and finance confirmation are complete
- if payment terms are pending, show a strong warning state

## Finance

### Receivables List

Goal:
Manage expected incoming payments with collection visibility.

Key data:

- client
- related quote or order
- installment
- due date
- amount
- paid amount
- status

Main actions:

- `Register Payment`
- `Open Receivable`
- `Filter Overdue`
- `Filter Due Soon`

### Receivable Detail

Goal:
Show one receivable with payment context and history.

Key data:

- client
- related quote/order
- due date
- amount
- payment history
- current status

Main actions:

- `Register Partial Payment`
- `Register Full Payment`
- `Cancel Receivable`

### Payables List

Goal:
Manage outgoing obligations across suppliers and fixed expenses.

Key data:

- description
- supplier
- expense category
- due date
- amount
- fixed or variable flag
- status

Main actions:

- `Create Payable`
- `Open Payable`
- `Register Payment`
- `Filter Fixed Expenses`
- `Filter Overdue`

### Payable Detail

Goal:
Show one outgoing obligation and allow settlement.

Key data:

- description
- category
- supplier
- order link
- due date
- amount
- status

Main actions:

- `Register Payment`
- `Cancel Payable`

### Fixed Expense Register

Goal:
Give finance a fast workflow for repetitive overhead entries.

Key data:

- category
- description
- amount
- due date
- recurrence note

Main actions:

- `Create Fixed Expense`
- `Mark as Paid`

## Orders

### Orders Board

Goal:
Let operations track active jobs by execution status.

Key data:

- order number
- client
- expected delivery
- current status
- priority
- financial flag
- production flag

Main actions:

- `Open Order`
- `Advance Order Status`
- `Schedule Installation`
- `Create Production Order`

Status-aware behavior:

- only valid next statuses should be offered
- orders awaiting finance should be visually blocked from execution flow

### Order Detail Workspace

Goal:
Act as the mission-control page for one customer order.

Key data:

- order summary
- origin quote
- client and address
- finance summary
- production summary
- agenda summary
- notes and history

Main actions:

- `Advance Order Status`
- `Create Production Order`
- `Add Payable`
- `Create Agenda Event`
- `Open Receivables`
- `Open Quote Origin`

## Production

### Production Board

Goal:
Track internal work and reveal blockers quickly.

Key data:

- production code
- order number
- product type
- responsible user
- due date
- stage/status

Main actions:

- `Open Production Order`
- `Advance Stage`
- `Mark Blocked`
- `Assign Owner`

### Production Detail

Goal:
Give full execution context for one production record.

Key data:

- summary
- technical notes
- related order
- stage and status
- dates and owner

Main actions:

- `Update Status`
- `Add Technical Note`
- `Mark Done`

## Agenda

### Agenda Calendar

Goal:
Coordinate field activity in a time-based view.

Key data:

- event cards by date/time
- type
- client
- owner
- status

Main actions:

- `Create Event`
- `Open Event`
- `Reschedule`
- `Mark Done`

### Agenda List

Goal:
Support a fast operational queue for upcoming and missed events.

Key data:

- date/time
- client
- type
- owner
- status

Main actions:

- `Open Event`
- `Mark Done`
- `Reschedule`
- `Open Related Order`

### Agenda Event Detail

Goal:
Show the full context for one scheduled activity.

Key data:

- client
- address
- order link
- event timing
- notes
- status

Main actions:

- `Edit Event`
- `Mark Done`
- `Reschedule`
- `Cancel Event`

## Reports

### Management Summary

Goal:
Offer a reporting layer for quick review beyond the homepage dashboard.

Key data:

- commercial summary
- financial summary
- operational delay summary

Main actions:

- `Filter Period`
- `Open Source Module`

## Settings

### Users and Roles

Main actions:

- `Create User`
- `Edit Role`
- `Deactivate User`

### Lists and Statuses

Main actions:

- `View Controlled Values`
- `Adjust Admin Lists`

## Backend Handshake Notes

These UI actions map naturally to explicit backend commands:

- `CreateLead`
- `ConvertLeadToClient`
- `ApproveQuote`
- `ConfirmPaymentTerms`
- `GenerateReceivables`
- `CreateOrderFromQuote`
- `AdvanceOrderStatus`
- `RegisterReceivablePayment`
- `RegisterPayablePayment`
- `RescheduleAgendaEvent`
