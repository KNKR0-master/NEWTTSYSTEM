# TT Home Product Definition

## Objective

This document translates the project scope into a build-ready product definition.

It focuses on:

- Core entities
- Entity relationships
- Business statuses
- Operational rules

This is the bridge between strategy and implementation.

## Phase Placement

The current product model is the operational backbone to be stabilized in `Phase 1`, visually finalized in `Phase 2` and `Phase 3`, and extended with agents or exclusive AI behavior only in `Phase 4`.

## Product Model

TT Home's phase 1 system is an operations platform centered on one structured business flow:

`Lead -> Client -> Quote -> Financial Definition -> Order -> Production / Agenda -> Installation -> Final Settlement`

The system must also handle fixed operating finance in parallel with order-linked finance.

## Phase 1 Core Domains

- CRM
- Clients
- Quotes
- Finance
- Orders
- Production
- Agenda
- Reporting

## Strategic Extension Domains

These are important directions already identified for the platform, but they should be layered on top of the phase 1 backbone instead of being forced into the first release.

- Integrations
- People and Performance
- Strategic AI Intelligence

Phase placement:

- `Integrations`: designed during Phase 2 and implemented only after the final layout work is settled
- `People and Performance`: can be expanded after the operational backbone is stable
- `Strategic AI Intelligence`: deferred to Phase 4 together with agent-driven capabilities

## Core Entities

### 1. Lead

Purpose:
Represents a new sales opportunity before it becomes a formal customer relationship.

Main fields:

- `id`
- `name`
- `phone`
- `email`
- `source`
- `interestCategory`
- `city`
- `neighborhood`
- `urgency`
- `status`
- `ownerUserId`
- `notes`
- `createdAt`

Relationships:

- A lead may convert into one client
- A lead may originate zero or many quotes before conversion is complete

Core rules:

- Every lead must have a status
- Source should always be captured
- A converted lead should remain historically visible

### 2. Client

Purpose:
Represents a customer record after qualification or conversion.

Main fields:

- `id`
- `name`
- `phone`
- `email`
- `document`
- `profileType`
- `stylePreferences`
- `serviceNotes`
- `createdAt`

Relationships:

- A client may have many addresses
- A client may have many quotes
- A client may have many orders
- A client may have many agenda events

Core rules:

- Orders and receivables should always resolve to a valid client
- Client preferences should be preserved for repeat business and premium service

### 3. ClientAddress

Purpose:
Stores installation and relationship addresses for a client.

Main fields:

- `id`
- `clientId`
- `type`
- `street`
- `number`
- `complement`
- `neighborhood`
- `city`
- `postalCode`
- `reference`
- `isPrimary`

Relationships:

- Belongs to one client
- May be used by many orders and agenda events

Core rules:

- A client may have multiple addresses
- One address should be marked primary when applicable

### 4. Quote

Purpose:
Represents the commercial proposal presented to the client.

Main fields:

- `id`
- `quoteNumber`
- `clientId`
- `leadId`
- `projectName`
- `installationAddressId`
- `sellerName`
- `referenceSource`
- `architectOrPartnerName`
- `probability`
- `expectedClosingPeriod`
- `quoteDate`
- `validUntil`
- `subtotal`
- `discount`
- `freightAmount`
- `installationAmount`
- `totalAmount`
- `introductionText`
- `observationText`
- `paymentTermsText`
- `deliveryTermText`
- `validityText`
- `footerText`
- `hideTotalInPrint`
- `status`
- `sentAt`
- `approvedAt`
- `lostReason`
- `notes`

Relationships:

- Belongs to one client or one lead in earlier stages
- Has many quote items
- May generate one order
- May generate many receivables after approval

Core rules:

- Quote header and quote items must stay separate
- Quote pricing should follow `subtotal - discount + freight + installation`
- Financial definition starts after approval
- A quote should not generate more than one active operational order
- Quote revision should preserve historical context when an old quote is replaced or reopened

### 5. QuoteItem

Purpose:
Stores structured items inside a quote.

Main fields:

- `id`
- `quoteId`
- `category`
- `description`
- `environment`
- `width`
- `height`
- `measurement`
- `material`
- `finish`
- `quantity`
- `unitPrice`
- `totalPrice`
- `technicalNotes`

Relationships:

- Belongs to one quote

Core rules:

- Totals must reconcile with the parent quote
- Item structure should support custom products and services
- A quote must contain at least one item before it can be sent

### 6. PaymentTerm

Purpose:
Represents the financial definition attached to an approved quote.

Main fields:

- `id`
- `quoteId`
- `entryAmount`
- `installmentCount`
- `intervalType`
- `firstDueDate`
- `notes`
- `isConfirmed`

Relationships:

- Belongs to one approved quote
- Generates many receivables

Core rules:

- Payment terms must be defined before the order enters normal execution
- Total installments should match the approved commercial total unless explicitly adjusted

### 7. Receivable

Purpose:
Represents an amount expected from a client.

Main fields:

- `id`
- `clientId`
- `quoteId`
- `orderId`
- `installmentNumber`
- `description`
- `amount`
- `dueDate`
- `paidAt`
- `paymentMethod`
- `status`

Relationships:

- Belongs to one client
- May link to one quote
- May later link to one order

Core rules:

- Receivables may be generated from approved quotes
- Receivables must support partial and overdue states
- A paid receivable should preserve payment history

### 8. Payable

Purpose:
Represents an outgoing financial obligation.

Main fields:

- `id`
- `supplierId`
- `orderId`
- `expenseCategoryId`
- `description`
- `amount`
- `dueDate`
- `paidAt`
- `paymentMethod`
- `status`
- `isFixedExpense`

Relationships:

- May belong to one supplier
- May link to one order
- Must belong to one expense category

Core rules:

- Payables may be order-linked or fixed operating expenses
- Fixed expenses must not require an order
- Categories should be standardized for reporting

### 9. ExpenseCategory

Purpose:
Standardizes payable classification.

Main fields:

- `id`
- `name`
- `type`
- `isActive`

Recommended phase 1 categories:

- Supplier Material
- Freight / Logistics
- Outsourced Installation
- Rent
- Electricity
- Phone / Internet
- Administrative
- Third-Party Service

### 10. Supplier

Purpose:
Represents a vendor or service provider.

Main fields:

- `id`
- `name`
- `contactName`
- `phone`
- `email`
- `mainCategory`
- `averageLeadTimeDays`
- `notes`
- `isActive`

Relationships:

- A supplier may have many payables
- A supplier may later have many purchases

Core rules:

- Supplier structure should be lightweight in phase 1

### 11. Order

Purpose:
Represents the approved commercial commitment now in execution.

Main fields:

- `id`
- `orderNumber`
- `quoteId`
- `clientId`
- `installationAddressId`
- `approvedAt`
- `expectedDeliveryDate`
- `status`
- `commercialOwnerUserId`
- `operationsOwnerUserId`
- `priority`
- `totalAmount`
- `notes`

Relationships:

- Belongs to one quote
- Belongs to one client
- May have many receivables
- May have many payables
- May have many agenda events
- May have many production orders

Core rules:

- An order is created from an approved quote
- The order should inherit the approved financial context
- The order should remain traceable to its quote

### 12. ProductionOrder

Purpose:
Tracks internal production execution.

Main fields:

- `id`
- `orderId`
- `productType`
- `description`
- `currentStage`
- `status`
- `startedAt`
- `internalDueDate`
- `completedAt`
- `ownerUserId`
- `technicalNotes`

Relationships:

- Belongs to one order
- May later have many checklist items

Core rules:

- Production status should stay separate from order status
- Production records must support custom product flows

### 13. AgendaEvent

Purpose:
Stores scheduled field and customer-facing activities.

Main fields:

- `id`
- `clientId`
- `orderId`
- `addressId`
- `eventType`
- `startAt`
- `endAt`
- `ownerUserId`
- `status`
- `notes`

Relationships:

- Belongs to one client
- May link to one order
- Uses one address

Core rules:

- Visits, measurements, installations, and returns should use one unified scheduling model

### 14. User

Purpose:
Represents a system user.

Main fields:

- `id`
- `name`
- `email`
- `role`
- `isActive`

Phase 1 roles:

- Admin
- Commercial
- Operations
- Finance
- Management

## Future Extension Entities

These are not required for phase 1 delivery, but your latest business updates show they belong in the long-term product model.

### 15. SupplierIntegrationAccount

Purpose:
Represents configuration and linkage between TT Home and an external supplier platform.

Main fields:

- `id`
- `supplierId`
- `providerName`
- `externalAccountId`
- `status`
- `lastSyncAt`

### 16. BankIntegrationAccount

Purpose:
Represents configuration and linkage between TT Home and a bank or payment institution.

Main fields:

- `id`
- `providerName`
- `externalAccountId`
- `status`
- `lastSyncAt`

### 17. Goal

Purpose:
Represents a target assigned to a user, team, or business area.

Main fields:

- `id`
- `title`
- `ownerUserId`
- `goalType`
- `targetValue`
- `periodStart`
- `periodEnd`
- `status`

### 18. PerformanceResult

Purpose:
Represents measured performance linked to a goal, owner, or business slice.

Main fields:

- `id`
- `goalId`
- `ownerUserId`
- `periodLabel`
- `actualValue`
- `variance`
- `status`

### 19. AIInsight

Purpose:
Represents an AI-generated strategic analysis or alert based on business data.

Main fields:

- `id`
- `category`
- `severity`
- `title`
- `summary`
- `recommendedAction`
- `sourcePeriod`
- `status`

## Entity Relationship Summary

Phase 1 core relationships:

- `Lead -> Client`
- `Lead -> Quote`
- `Client -> ClientAddress`
- `Client -> Quote`
- `Quote -> QuoteItem`
- `Quote -> PaymentTerm`
- `PaymentTerm -> Receivable`
- `Quote -> Order`
- `Order -> ProductionOrder`
- `Order -> AgendaEvent`
- `Order -> Receivable`
- `Order -> Payable`
- `Supplier -> Payable`
- `ExpenseCategory -> Payable`

## Status Model

### Lead Status

Allowed values:

- `New`
- `In Contact`
- `Visit Scheduled`
- `Measurement Done`
- `Quote Sent`
- `Negotiation`
- `Won`
- `Lost`

Operational meaning:

- `Won` means the opportunity converted successfully
- `Lost` requires a loss reason

### Quote Status

Allowed values:

- `Draft`
- `Sent`
- `Awaiting Response`
- `Approved`
- `Rejected`
- `Expired`

Operational meaning:

- `Approved` unlocks payment-term definition and receivable generation
- `Rejected` and `Expired` close the commercial path unless reopened

### Receivable Status

Allowed values:

- `Open`
- `Partially Paid`
- `Paid`
- `Overdue`
- `Canceled`

Operational meaning:

- `Overdue` is derived from due date and unpaid balance
- `Partially Paid` must preserve remaining balance in later implementation

### Payable Status

Allowed values:

- `Open`
- `Paid`
- `Overdue`
- `Canceled`

Operational meaning:

- Fixed and variable expenses use the same status model

### Order Status

Allowed values:

- `Awaiting Financial Confirmation`
- `Ready for Execution`
- `Awaiting Material`
- `In Production`
- `Ready for Installation`
- `Installation Scheduled`
- `Installed`
- `Completed`
- `Canceled`

Operational meaning:

- `Awaiting Financial Confirmation` covers the gap between approval and valid financial setup
- `Completed` means operational execution is closed

### Production Order Status

Allowed values:

- `Planned`
- `In Progress`
- `Waiting Material`
- `Review`
- `Done`
- `Blocked`

Operational meaning:

- Production can be blocked without canceling the order

### Agenda Event Status

Allowed values:

- `Scheduled`
- `Done`
- `Rescheduled`
- `Canceled`

### Agenda Event Types

Allowed values:

- `Commercial Visit`
- `Measurement`
- `Installation`
- `Return`
- `After-sales Contact`

### Goal Status

Allowed values:

- `Draft`
- `Active`
- `At Risk`
- `Achieved`
- `Closed`

### AI Insight Status

Allowed values:

- `New`
- `Under Review`
- `Accepted`
- `Dismissed`
- `Archived`

## Recommended Status Transitions

### Lead

- `New -> In Contact`
- `In Contact -> Visit Scheduled`
- `Visit Scheduled -> Measurement Done`
- `Measurement Done -> Quote Sent`
- `Quote Sent -> Negotiation`
- `Negotiation -> Won`
- `Negotiation -> Lost`

### Quote

- `Draft -> Sent`
- `Sent -> Awaiting Response`
- `Awaiting Response -> Approved`
- `Awaiting Response -> Rejected`
- `Sent -> Expired`

### Order

- `Awaiting Financial Confirmation -> Ready for Execution`
- `Ready for Execution -> Awaiting Material`
- `Awaiting Material -> In Production`
- `In Production -> Ready for Installation`
- `Ready for Installation -> Installation Scheduled`
- `Installation Scheduled -> Installed`
- `Installed -> Completed`

## Operational Rules

### Quote Approval Rule

When a quote is approved:

- The quote status becomes `Approved`
- Payment terms must be defined
- Receivables can be generated
- The order can be created with financial context already attached

### Fixed Expense Rule

The finance area must be able to register expenses that do not belong to any order.

Examples:

- Rent
- Electricity
- Phone / Internet
- Administrative service fees

### Integration Boundary Rule

Supplier APIs and bank APIs must connect through adapters and synchronization workflows, not by embedding external payload logic directly into core entities.

### Strategic Intelligence Rule

AI analysis should consume structured business data after the operational model is stable. It should not replace the core workflows or become the source of truth for operational records.

### Order Traceability Rule

Every order must remain traceable to:

- Original quote
- Client
- Installation address
- Related financial records

### Status Discipline Rule

Statuses should be controlled through dropdowns and transitions, not free text.

## Frontend Implications

This product model already implies some UI decisions:

- Statuses must be visible and filterable everywhere
- Quote and order details need split layouts with summary and related records
- Finance needs separate views for receivables and payables, plus a quick path for fixed expenses
- Order and production screens should behave like operational workspaces, not simple forms

## Phase 1 Build Priorities

The best entity implementation order is:

1. User / Role foundation
2. Lead
3. Client and ClientAddress
4. Quote and QuoteItem
5. PaymentTerm and Receivable
6. Payable and ExpenseCategory
7. Order
8. ProductionOrder
9. AgendaEvent
10. Supplier

Future implementation order after phase 1 stabilizes:

11. Goal and PerformanceResult
12. SupplierIntegrationAccount and BankIntegrationAccount
13. AIInsight
