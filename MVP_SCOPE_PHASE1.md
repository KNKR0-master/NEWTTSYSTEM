# TT Home Phase 1 Scope

## Objective

Phase 1 should create one reliable operational backbone for TT Home and close the benchmark/stabilization cycle before layout-definition work starts.

This phase is not finished when the code merely runs. It is finished when the current product behaves like a credible operational system and the relevant Kentro/STTSISTEMAS references have been absorbed where they improve TT Home.

## Phase 1 Success Criteria

Phase 1 is successful if TT Home can:

- Capture and track every lead in one place
- Create and manage quotes with structured items
- Define the financial conditions of the sale immediately after quote approval
- Convert approved quotes into orders without retyping data
- Track order execution status from approval to installation
- Manage core receivables, supplier payables, and fixed operating expenses
- Schedule visits, measurements, and installations
- View a management dashboard with the most important operational signals
- Remove decorative or dead buttons from the main product surface
- Match the relevant Kentro and STTSISTEMAS workflow and screen behaviors for phase-1 modules
- Stabilize data-entry patterns and queue visibility across dashboard, leads, clients, quotes, finance, orders, production, agenda, and tasks

## Phase 1 Done Boundary

Phase 1 ends only when all of the following are true:

- the current benchmark and stabilization work is complete
- the main entry and execution workflows are wired and reviewable
- the product has no intentional-looking actions that do nothing
- benchmark-backed queue behavior and form patterns are in place for the relevant modules

Phase 1 does not include:

- final layout definition across the whole product
- external API integrations such as Google Calendar, Gmail, or Trello
- agent-driven workflows and exclusive AI features

## In-Scope Modules

### 1. Leads / CRM

Why it is in scope:

- Lead loss is expensive and common in messaging-driven sales
- It is the first step of the business flow

Phase 1 capabilities:

- Manual lead creation
- Lead status pipeline
- Source tracking
- Interest categorization
- Owner assignment
- Notes and follow-up visibility

### 2. Clients

Why it is in scope:

- Quotes, orders, agenda, and finance need a stable customer record

Phase 1 capabilities:

- Client registration
- Contact details
- Basic preferences and notes
- Multiple addresses

### 3. Quotes

Why it is in scope:

- Quotes are the central commercial artifact
- Approval must become the handoff point into operations

Phase 1 capabilities:

- Quote header + line items
- Structured pricing fields
- Status tracking
- Validity and payment terms
- Convert approved quote into order

### 4. Orders

Why it is in scope:

- TT Home needs visibility after the commercial and financial handoff, not only before sale

Phase 1 capabilities:

- Order created from approved quote
- Link to client and installation address
- Core order statuses
- Delivery forecast
- Responsible users
- Operational notes

### 5. Production Orders

Why it is in scope:

- The business includes customized fabrication and execution steps

Phase 1 capabilities:

- Create production order from sales order
- Track current stage
- Internal deadlines
- Priority
- Technical notes

### 6. Schedule / Agenda

Why it is in scope:

- Visits, measurement, and installation are operationally critical

Phase 1 capabilities:

- Create agenda event
- Link event to client and optionally order
- Event type and status
- Responsible team member

### 7. Accounts Receivable

Why it is in scope:

- Cash flow control starts immediately after quote approval

Phase 1 capabilities:

- Register installments
- Register signal / entry payment
- Due date tracking
- Payment status
- Payment date and method

Phase 1 workflow position:

- Quote approved
- Financial conditions confirmed
- Receivables created
- Order follows the operational flow with financial visibility

### 8. Accounts Payable

Why it is in scope:

- Supplier obligations and fixed business costs affect delivery reliability, margin, and cash flow

Phase 1 capabilities:

- Register payable items
- Due date tracking
- Payment status
- Category classification

Phase 1 payable categories should support at least:

- Supplier/material cost
- Freight/logistics
- Installation or outsourced labor
- Rent
- Electricity
- Phone/internet
- Administrative or recurring expenses

### 9. Simple Dashboards

Why it is in scope:

- Management needs fast visibility without reading every record manually

Phase 1 capabilities:

- Leads by status
- Quotes by status
- Expected receivables generated from approved quotes
- Orders by status
- Overdue receivables
- Upcoming payables
- Near-deadline orders

## Limited Scope in Phase 1

These items may exist in a basic form, but should not be overbuilt yet.

### Suppliers

- Basic supplier register only if needed by payables or purchases
- No advanced ranking in phase 1

### Purchasing

- Minimal version only if directly required by current operations
- Full purchasing workflow can be phase 2 if finance can operate without it initially

### Operational Checklists

- Keep the data model ready
- Start with simple status control before building a rich checklist engine

### After-sales

- Basic manual record only if there is time
- Full follow-up workflow belongs to a later phase unless it is operationally urgent

## Explicitly Out of Scope for Phase 1

These should wait to protect delivery speed and focus:

- Inventory management
- Fiscal invoicing integration
- Deep BI and analytics
- Advanced supplier scoring
- Mobile-first installer app
- Customer portal
- Chatbot and AI orchestration
- Full external channel automation
- Digital signature flow
- Complex commissions engine

## Recommended Phase 1 Workflows

### Workflow 1: Lead to Client

- Register lead
- Qualify lead
- Advance status
- Convert to client when ready

### Workflow 2: Quote to Finance to Order

- Create quote
- Add quote items
- Send and track quote status
- Approve quote
- Define signal, installments, and payment terms
- Generate receivables
- Generate order from approved quote with financial conditions attached

### Workflow 3: Order to Delivery

- Create production order
- Track order and production status
- Schedule measurement or installation events
- Mark order as installed or completed

### Workflow 4: Financial Tracking

- Create receivables from approved quotes and confirmed payment terms
- Register payables linked to orders, suppliers, or fixed operating costs
- Track open, paid, overdue states

## Key Data Entities for Phase 1

- Lead
- Client
- ClientAddress
- Quote
- QuoteItem
- Order
- ProductionOrder
- AgendaEvent
- AccountsReceivable
- AccountsPayable
- User

## Phase 1 Roles

At minimum, the MVP should support:

- Commercial user
- Production/operations user
- Finance user
- Manager/admin user

## Recommended Phase 1 Automations

Only lightweight automations should be included in phase 1 if they do not delay the core release.

Recommended:

- Approved quote -> create receivables
- Approved quote -> create order
- Approved quote -> optionally create production order
- Due tomorrow -> mark receivable for reminder queue

Avoid in phase 1:

- Full WhatsApp/Instagram ingestion
- Complex message sending logic
- AI-generated quote assistance

## Delivery Strategy

Phase 1 should be built as a modular operational system with a narrow first release.

Suggested release order:

1. Users and security foundation
2. Leads, clients, and addresses
3. Quotes and quote items
4. Receivables and payables
5. Orders and production orders
6. Agenda
7. Dashboards and lightweight automations

## Final Position on MVP

Phase 1 is not "everything the company may someday need."

Phase 1 is the minimum system that gives TT Home one trusted operational flow from lead to quote to finance to execution, while also controlling fixed operating expenses and leaving space for later automation, AI, and premium service enhancements.
