# TT Home Status Transition Matrix

## Objective

This document defines the allowed phase 1 status movements across the core workflows.

It is meant to guide:

- Backend validation
- Frontend action availability
- Audit history
- Notifications and automation triggers

## General Rules

- Status changes should happen through explicit actions, not free text editing
- Invalid jumps should be blocked by the application layer
- Important transitions should create history records
- Some transitions should request confirmation in the UI
- Derived statuses such as overdue may be computed by the system and refreshed automatically

## Lead Status Matrix

Allowed statuses:

- `New`
- `In Contact`
- `Visit Scheduled`
- `Measurement Done`
- `Quote Sent`
- `Negotiation`
- `Won`
- `Lost`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `New` | `In Contact` | Start contact | First outreach or first response |
| `In Contact` | `Visit Scheduled` | Schedule visit | Usually creates agenda event |
| `Visit Scheduled` | `Measurement Done` | Mark measurement complete | Often after agenda completion |
| `Measurement Done` | `Quote Sent` | Send quote | Usually linked to at least one quote |
| `Quote Sent` | `Negotiation` | Start negotiation | Used when discussion continues |
| `Negotiation` | `Won` | Mark opportunity won | Usually when quote is approved |
| `Negotiation` | `Lost` | Mark opportunity lost | Requires loss reason |
| `Quote Sent` | `Lost` | Mark opportunity lost | For direct refusals |
| `In Contact` | `Lost` | Mark opportunity lost | If contact ends early |

## Quote Status Matrix

Allowed statuses:

- `Draft`
- `Sent`
- `Awaiting Response`
- `Negotiation`
- `Approved`
- `Rejected`
- `Expired`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Draft` | `Sent` | Send quote | Sets `sent_at` |
| `Sent` | `Awaiting Response` | Await client reply | Optional explicit state |
| `Sent` | `Negotiation` | Start negotiation | Used when pricing or conditions are under discussion |
| `Awaiting Response` | `Negotiation` | Start negotiation | Client replied and revision is under discussion |
| `Negotiation` | `Awaiting Response` | Send revised quote | Quote returns to customer decision state |
| `Awaiting Response` | `Approved` | Approve quote | Opens finance handoff |
| `Negotiation` | `Approved` | Approve quote | Commercial agreement reached |
| `Awaiting Response` | `Rejected` | Reject quote | Requires reason when relevant |
| `Negotiation` | `Rejected` | Reject quote | Commercial discussion closed without sale |
| `Sent` | `Rejected` | Reject quote | Direct refusal |
| `Sent` | `Expired` | Expire quote | Usually date-driven or manual |
| `Awaiting Response` | `Expired` | Expire quote | Usually date-driven or manual |
| `Negotiation` | `Expired` | Expire quote | Negotiation stalled beyond validity |
| `Rejected` | `Draft` | Reopen as draft | If the team revises |
| `Expired` | `Draft` | Renew quote | Reopen or create revision |

## Payment-Term Confirmation State

Allowed states:

- `Pending`
- `Confirmed`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Pending` | `Confirmed` | Confirm payment terms | Allows receivable generation and operational continuity |

## Receivable Status Matrix

Allowed statuses:

- `Open`
- `Partially Paid`
- `Paid`
- `Overdue`
- `Canceled`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Open` | `Partially Paid` | Register partial payment | Keep remaining balance |
| `Open` | `Paid` | Register full payment | Sets `paid_at` |
| `Open` | `Overdue` | Due date passes unpaid | Usually system-driven |
| `Open` | `Canceled` | Cancel receivable | Restricted action |
| `Partially Paid` | `Paid` | Register remaining payment | Sets final `paid_at` |
| `Partially Paid` | `Overdue` | Due date passes with balance | Usually system-driven |
| `Overdue` | `Paid` | Register full payment | Preserves overdue history |
| `Overdue` | `Partially Paid` | Register partial payment | Optional if balance remains |

## Payable Status Matrix

Allowed statuses:

- `Open`
- `Paid`
- `Overdue`
- `Canceled`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Open` | `Paid` | Register payment | Sets `paid_at` |
| `Open` | `Overdue` | Due date passes unpaid | Usually system-driven |
| `Open` | `Canceled` | Cancel payable | Restricted action |
| `Overdue` | `Paid` | Register payment | Preserves overdue history |

## Order Status Matrix

Allowed statuses:

- `Awaiting Financial Confirmation`
- `Ready for Execution`
- `Awaiting Material`
- `In Production`
- `Ready for Installation`
- `Installation Scheduled`
- `Installed`
- `Completed`
- `Canceled`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Awaiting Financial Confirmation` | `Ready for Execution` | Confirm finance setup | Payment terms and receivables are valid |
| `Ready for Execution` | `Awaiting Material` | Mark waiting material | Supply is the blocker |
| `Ready for Execution` | `In Production` | Start production | Used when work begins immediately |
| `Awaiting Material` | `In Production` | Material available / start production | Main operational handoff |
| `In Production` | `Ready for Installation` | Finish production | Product ready operationally |
| `Ready for Installation` | `Installation Scheduled` | Schedule installation | Usually tied to agenda event |
| `Installation Scheduled` | `Installed` | Mark installation complete | Usually after agenda completion |
| `Installed` | `Completed` | Close order | After final operational checks |
| `Any active status` | `Canceled` | Cancel order | Restricted action with reason |

## Production Order Status Matrix

Allowed statuses:

- `Planned`
- `In Progress`
- `Waiting Material`
- `Review`
- `Done`
- `Blocked`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Planned` | `In Progress` | Start work | Normal entry into production |
| `Planned` | `Waiting Material` | Missing material | Supply blocker |
| `In Progress` | `Waiting Material` | Material issue detected | Mid-process blocker |
| `Waiting Material` | `In Progress` | Material available | Resume work |
| `In Progress` | `Review` | Send to review | Final quality pass |
| `Review` | `Done` | Approve completion | Ready for order progress |
| `Any active status` | `Blocked` | Block production | Technical or supplier issue |
| `Blocked` | `In Progress` | Unblock production | Resume work |

## Agenda Event Status Matrix

Allowed statuses:

- `Scheduled`
- `Done`
- `Rescheduled`
- `Canceled`

| From | To | Trigger / Action | Notes |
| --- | --- | --- | --- |
| `Scheduled` | `Done` | Mark event done | Main completion action |
| `Scheduled` | `Rescheduled` | Reschedule event | Requires new date/time |
| `Rescheduled` | `Scheduled` | Confirm rescheduled slot | Returns to normal active state |
| `Scheduled` | `Canceled` | Cancel event | Requires reason when relevant |
| `Rescheduled` | `Canceled` | Cancel event | Final cancellation |

## Cross-Entity Effects

- Sending the first quote often moves the lead to `Quote Sent`
- Approving a quote may move the lead to `Won`
- `Quote -> Approved` should unlock payment-term confirmation, receivable generation, and order readiness
- `Order -> Installation Scheduled` should usually have at least one installation event
- `ProductionOrder -> Done` may enable `Order -> Ready for Installation`

## Frontend Validation Priorities

- Only show valid actions for the current status
- Use confirmation modals for destructive or sensitive transitions
- Show the next recommended action on detail pages
- Make blocked, overdue, and canceled states visually distinct
