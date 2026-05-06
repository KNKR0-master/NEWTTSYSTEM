# TT Home Project Scope

## Objective

This document is the consolidated foundation for the TT Home system.

It combines:

- Business domains and modules
- Phase 1 MVP scope
- System architecture mapped to Clean Architecture

The purpose is to define one clear product and technical baseline for phased execution, from stabilization and benchmarking through final layout and later agent-driven capabilities.

## Project Phases

### Phase 1

Finish the current stabilization and benchmark pass.

This phase ends only when:

- the current operational backbone is working end to end
- decorative or dead actions are removed or wired
- the relevant Kentro and STTSISTEMAS behaviors are matched where they improve TT Home
- the main entry and execution screens are reliable enough to review as a real product baseline

### Phase 2

Define the final layout before external API integrations.

This phase covers:

- final screen architecture
- final navigation and entry-point decisions
- layout decisions for future external integrations such as Google Calendar, Gmail, Trello, and related tools

### Phase 3

Define and execute the final layout.

This phase covers:

- implementing the approved layout
- applying the final visual and interaction system to the operational backbone

### Phase 4

Integrate agents and exclusive features.

This phase covers:

- agent-driven workflows
- orchestration and automation layers
- exclusive analytical or recommendation features that should only arrive after the operational core and layout are stable

## Product Position

TT Home does not need a generic ERP clone.

TT Home needs a custom operations platform that combines:

- Commercial pipeline control
- Structured quoting
- Financial follow-up immediately after quote approval
- Order and production coordination
- Schedule and field execution
- Fixed and variable expense control
- Premium after-sales visibility
- Account-level reporting and result visibility
- Team goals and performance tracking

This is best understood as a hybrid of CRM + order/project operations + light ERP.

## Core Business Flow

The main business flow for phase 1 is:

`Lead -> Qualification -> Quote -> Approval -> Financial Definition / Signal / Installments -> Order -> Production / Delivery Coordination -> Installation -> Final Settlement -> After-sales`

Finance is not only an end-stage activity. It begins right after the quote, because approved commercial terms need to become visible financial commitments before operational execution continues.

In parallel, the system must also manage fixed operating expenses such as rent, electricity, phone, internet, and similar recurring costs.

## Business Domains and Modules

### 1. Commercial Domain

#### Leads / CRM

Purpose:
Capture and organize new opportunities from WhatsApp, Instagram, referrals, and other sources.

Main capabilities:

- Lead registration
- Source tracking
- Interest classification
- Pipeline status
- Follow-up ownership
- Commercial notes

#### Clients

Purpose:
Maintain a stable customer record once a lead advances.

Main capabilities:

- Client profile
- Contact data
- Preferences and style notes
- Service history
- Multiple addresses

#### Quotes

Purpose:
Build, send, negotiate, and approve structured proposals.

Main capabilities:

- Quote header and items
- Materials, labor, freight, and installation pricing
- Validity and status tracking
- Payment terms definition
- Conversion into financial records and order flow

### 2. Financial Domain

Finance has two tracks from the start:

- Order-linked finance
- General operating finance

#### Accounts Receivable

Purpose:
Track customer financial commitments from signal to final payment.

Main capabilities:

- Register signal / entry payment
- Create installments
- Track due dates
- Track payment status and method

#### Accounts Payable

Purpose:
Track outgoing obligations tied both to operations and to business overhead.

Main capabilities:

- Register supplier or service payments
- Register fixed operating expenses
- Classify expenses by category
- Track due dates and payment status

Typical fixed expenses:

- Rent
- Electricity
- Phone/internet
- Administrative expenses
- Third-party services

### 3. Order Fulfillment Domain

#### Orders

Purpose:
Represent the approved and financially defined commitment that moves into execution.

Main capabilities:

- Create order from approved quote
- Link client and installation address
- Maintain execution statuses
- Track delivery expectation and owners

#### Production Orders

Purpose:
Track internal execution of custom work.

Main capabilities:

- Stage control
- Internal deadlines
- Priority
- Technical observations

#### Operational Checklists

Purpose:
Reduce mistakes in measurement, fabrication, review, packing, and installation.

Phase 1 position:

- Data model ready
- Can start simple
- Rich checklist automation can be phase 2

### 4. Supply Domain

#### Suppliers

Purpose:
Maintain supplier base and delivery expectations.

Main capabilities:

- Supplier records
- Categories
- Lead time notes

#### Purchasing

Purpose:
Track bought materials and costs connected to orders when needed.

Phase 1 position:

- Minimal if required
- Can expand in phase 2

### 5. Service Operations Domain

#### Schedule / Agenda

Purpose:
Coordinate visits, measurements, installations, and returns.

Main capabilities:

- Event registration
- Event type and status
- Link to client, order, and address
- Responsible user assignment

### 6. Relationship Quality Domain

#### After-sales

Purpose:
Support TT Home's premium service and loyalty after installation.

Main capabilities:

- Post-installation contact
- Satisfaction follow-up
- Adjustment and warranty tracking

### 7. Intelligence Domain

#### Dashboards and Reports

Purpose:
Give management fast visibility over sales, operations, and finance.

Main capabilities:

- Commercial pipeline overview
- Order and production status overview
- Receivables and payables overview
- Delay and deadline visibility
- Results by account, owner, or period where applicable

### 8. Automation Domain

#### Workflow Automations

Purpose:
Automate repetitive handoffs and reminders later without changing the core data model.

Examples:

- Approved quote -> receivables + order
- Due soon -> reminder queue
- Installed order -> after-sales follow-up task

### 9. Integration Domain

Purpose:
Prepare the system to connect with supplier and banking platforms without polluting the core business logic.

Main capabilities:

- Supplier integration adapters
- Banking and reconciliation adapters
- Integration event logs

### 10. People and Performance Domain

Purpose:
Track goals, accountability, and results by user, team, or area.

Main capabilities:

- Goal definition
- Period result tracking
- Performance comparison against targets

### 11. Strategic Intelligence Domain

Purpose:
Layer strategic analysis on top of the operational system after the core is stable.

Main capabilities:

- AI-driven risk and opportunity detection
- Critical summaries for management
- Recommendation workflows for commercial, finance, and operations

## Phase 1 MVP Scope

### Phase 1 Goal

Build one trusted operational backbone for TT Home.

The first release must eliminate scattered information, establish financial clarity early in the flow, and support execution from lead to delivery.

### In Scope for Phase 1

- Leads / CRM
- Clients and addresses
- Quotes and quote items
- Accounts receivable
- Accounts payable
- Orders
- Production orders
- Agenda
- Simple dashboards

### Phase 1 Success Criteria

Phase 1 succeeds if TT Home can:

- Track every lead in one place
- Build structured quotes
- Turn approved quotes into financial commitments
- Create orders without retyping
- Track operational status through delivery
- Manage receivables, supplier obligations, and fixed expenses
- Schedule visits, measurements, and installations
- View the main business signals from a dashboard

### Limited Scope in Phase 1

- Suppliers as a basic register if needed
- Purchasing in a minimal form if required operationally
- Operational checklists in a simple form
- After-sales only in a basic manual form if time allows
- Reports focused on core operational and financial visibility, not deep account-performance analytics

### Out of Scope for Phase 1

- Inventory management
- Fiscal invoicing integration
- Advanced BI
- Supplier API integrations
- Banking integrations and reconciliation automation
- HR goals and performance management
- Mobile installer app
- Customer portal
- AI and chatbot workflows
- AI strategic critical analysis
- Full external channel automation
- Digital signature flow
- Advanced commissions engine

### Recommended Phase 1 Workflows

#### Workflow 1: Lead to Client

- Register lead
- Qualify lead
- Advance pipeline stage
- Convert to client when appropriate

#### Workflow 2: Quote to Finance to Order

- Create quote
- Add quote items
- Send and negotiate
- Approve quote
- Define signal and installment terms
- Create receivables
- Generate order with financial context already defined

#### Workflow 3: Order to Delivery

- Create production order
- Track operational stages
- Schedule visits, measurements, or installation
- Mark installation and completion states

#### Workflow 4: Financial Control

- Track receivables from approved quotes
- Register supplier-related payables
- Register fixed operating expenses
- Monitor open, paid, and overdue items

### Recommended Phase 1 Release Order

1. Users and security foundation
2. Leads, clients, and addresses
3. Quotes and quote items
4. Receivables and payables
5. Orders and production orders
6. Agenda
7. Dashboards and lightweight automations

## First User Roles

User roles mean the first set of people who will use the system and what each one is allowed to do.

This matters because the system should not show everything to everyone in the same way, and some actions should be restricted.

Recommended starting roles:

- Admin
- Commercial
- Operations
- Finance
- Management

Role intent:

- `Admin`: manage users, settings, master data, and full access
- `Commercial`: leads, clients, quotes, and customer follow-up
- `Operations`: orders, production progress, and agenda execution
- `Finance`: receivables, payables, payment confirmation, and expense control
- `Management`: dashboards, approvals if needed, and broad visibility

These are "first user roles" because they are the initial permission model for phase 1. They do not need to be perfect forever; they just need to reflect how TT Home works today.

## System Architecture Mapped to Clean Architecture

### Architectural Decision

Recommended starting point:

- Modular monolith
- Clean Architecture boundaries
- Web application first
- API-backed backend
- Relational database as system of record

This is the best fit for phase 1 because the modules are tightly connected and the business is still being shaped.

### Layers

#### Presentation Layer

Purpose:
Render screens, forms, boards, dashboards, and user interactions.

Examples:

- Lead board
- Quote editor
- Finance screens
- Order tracking
- Agenda views

#### API Layer

Purpose:
Expose use cases and return structured responses to the frontend or future integrations.

Examples:

- `POST /leads`
- `POST /quotes`
- `POST /quotes/{id}/approve`
- `POST /quotes/{id}/receivables`
- `POST /orders`
- `GET /dashboard/summary`

#### Application Layer

Purpose:
Execute workflows and coordinate domain rules.

Key use cases:

- CreateLead
- ConvertLeadToClient
- CreateQuote
- ApproveQuote
- DefineQuotePaymentTerms
- CreateReceivablesFromApprovedQuote
- CreateOrderFromQuote
- CreateProductionOrder
- RegisterPayable
- ScheduleAgendaEvent

Important rules in this layer:

- Approved quotes produce financial commitments
- Orders inherit approved financial context
- Status transitions must be controlled
- Payables may be order-linked or fixed operating expenses

#### Domain Layer

Purpose:
Represent TT Home's core business concepts and invariants.

Likely entities:

- Lead
- Client
- ClientAddress
- Quote
- QuoteItem
- Order
- ProductionOrder
- AgendaEvent
- Receivable
- Payable
- Supplier

Likely value objects:

- Money
- Address
- PhoneNumber
- DateRange

#### Infrastructure Layer

Purpose:
Implement technical dependencies.

Examples:

- PostgreSQL persistence
- Entity Framework Core mappings
- PDF generation
- Notifications
- Future integration adapters

### Recommended Module Boundaries

- CRM
- Clients
- Quotes
- Finance
- Orders
- Production
- Agenda
- Suppliers
- Purchasing
- Reporting

### Recommended Technical Starting Stack

- Frontend: React or Next.js
- Backend: ASP.NET Core Web API
- Architecture: Clean Architecture
- ORM: Entity Framework Core
- Database: PostgreSQL
- Auth: ASP.NET Identity or equivalent

### Integration Architecture Direction

Future external integrations should follow adapter boundaries:

- Supplier APIs connect through integration services
- Banking APIs connect through finance integration services
- Core business entities remain independent from vendor-specific models

### Testing Priorities

- Quote approval creates valid receivables
- Quote approval creates a valid order
- Invalid status transitions are blocked
- Fixed operating expenses can be registered without a customer order
- Financial totals remain consistent

## Final Direction Before AI

The system foundation should be finalized in this order:

1. Confirm business modules
2. Confirm phase 1 scope
3. Confirm roles and workflows
4. Confirm architecture and stack
5. Only then define AI use cases

This keeps AI in the right place: as an enhancement layer over a clear business system, not as a substitute for business structure.
