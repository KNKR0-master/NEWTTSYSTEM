# TT Home Business Domains and Modules

## Purpose

This document translates the current TT Home business model into product domains and software modules. It is the functional foundation for the future system.

The goal is not to build a generic ERP. The goal is to build a business system that supports TT Home's real operation, with special attention to premium service, custom work, production flow, and after-sales care.

## Business Identity

TT Home operates in a made-to-order environment with strong service and coordination requirements. The system must support:

- Custom products and services
- Lead capture from social and messaging channels
- Quote-driven sales
- Order-specific production and purchasing
- Scheduled field work such as visits, measurement, and installation
- Financial follow-up on each order
- Premium after-sales experience
- Account-level reporting and results visibility
- Team goals and performance follow-up
- Strategic AI analysis over business performance and risk

This is closer to a hybrid of CRM + project/order management + light ERP than to a standard retail system.

## Core Business Flow

The main operational flow is:

`Lead -> Qualification -> Quote -> Approval -> Financial Definition / Signal / Installments -> Order -> Purchasing -> Production -> Installation -> Final Settlement -> After-sales`

This flow should be visible in the system and reflected in statuses, alerts, dashboards, and automations.

## Domain Map

### 1. Commercial Domain

This domain manages demand generation and conversion.

#### Module: Leads / CRM

Purpose:
Capture and organize all new opportunities from WhatsApp, Instagram, referrals, and other channels.

Main responsibilities:

- Register inbound contacts
- Track source and interest
- Maintain pipeline stages
- Assign follow-up responsibility
- Preserve commercial notes and preferences

Key records:

- Lead
- Lead source
- Lead status
- Contact history

#### Module: Clients

Purpose:
Convert qualified leads into a long-term customer record.

Main responsibilities:

- Maintain customer profile
- Store contact and billing identity
- Keep preference and service history
- Support repeat sales and premium relationship management

Key records:

- Client
- Client profile
- Preferences
- Notes

#### Module: Quotes

Purpose:
Prepare, negotiate, send, and approve customized proposals.

Main responsibilities:

- Build quote header and line items
- Calculate materials, labor, freight, and installation
- Track validity and negotiation status
- Convert approved quotes into orders

Key records:

- Quote
- Quote item
- Payment terms
- Quote status

### 2. Order Fulfillment Domain

This domain manages delivery of what was sold.

#### Module: Orders

Purpose:
Represent the approved commercial commitment and coordinate execution.

Main responsibilities:

- Create an order from an approved quote
- Define delivery expectation
- Link client and installation address
- Route work to purchasing and production

Key records:

- Order
- Order status
- Delivery forecast
- Commercial and operational owners

#### Module: Production Orders

Purpose:
Control the internal execution of custom work.

Main responsibilities:

- Break orders into production tasks
- Track stage, priority, deadlines, and responsibility
- Record technical observations and product-specific requirements

Key records:

- Production order
- Production stage
- Internal deadline
- Technical notes

#### Module: Operational Checklists

Purpose:
Reduce execution mistakes in measurement, fabrication, review, packing, and installation.

Main responsibilities:

- Generate checklist items by product or workflow
- Track completion by user and date
- Ensure operational readiness before next step

Key records:

- Checklist template
- Checklist item
- Completion record

### 3. Supply Domain

This domain manages external dependencies and procurement.

#### Module: Suppliers

Purpose:
Keep an organized supplier base and evaluate reliability.

Main responsibilities:

- Maintain supplier contacts and categories
- Track expected lead times
- Support purchasing decisions

Key records:

- Supplier
- Supplier category
- Average lead time
- Notes

#### Module: Purchasing

Purpose:
Control ordered materials and cost commitments linked to customer orders.

Main responsibilities:

- Register purchases
- Link purchases to orders when needed
- Monitor promised delivery dates
- Track receipt status

Key records:

- Purchase
- Purchase status
- Supplier linkage
- Receipt date

### 4. Service Operations Domain

This domain manages field events and customer-facing execution.

#### Module: Schedule / Agenda

Purpose:
Coordinate visits, measurements, installations, and returns.

Main responsibilities:

- Schedule events with responsible team members
- Link events to clients, orders, and addresses
- Track execution status and rescheduling

Key records:

- Agenda event
- Event type
- Assignee
- Event status

### 5. Financial Domain

This domain controls business cash flow related to sales and suppliers.

The financial domain for TT Home has two distinct responsibilities:

- Order-linked finance
- General operating finance

Order-linked finance starts immediately after the quote is approved, because the business may depend on signal payment, installment definition, and payment visibility before execution moves forward.

General operating finance covers fixed and recurring business obligations that exist independently from any one customer order.

#### Module: Accounts Receivable

Purpose:
Track customer payments from signal to final settlement.

Main responsibilities:

- Generate receivable installments
- Track due dates, payment status, and method
- Support collection reminders

Key records:

- Receivable
- Installment
- Payment status
- Payment date

#### Module: Accounts Payable

Purpose:
Track outgoing obligations tied to purchases and operational costs.

Main responsibilities:

- Register payable items
- Monitor due dates and payment completion
- Classify spending categories

Payables should support both:

- Variable costs linked to orders or suppliers
- Fixed costs such as rent, electricity, phone, internet, payroll-related services, and other recurring operating expenses

Key records:

- Payable
- Due date
- Category
- Payment status

### 6. Relationship Quality Domain

This domain protects TT Home's premium positioning after delivery.

#### Module: After-sales

Purpose:
Close the loop after installation and create loyalty.

Main responsibilities:

- Schedule post-installation contact
- Track satisfaction and adjustments
- Register warranty-related actions

Key records:

- After-sales contact
- Satisfaction score
- Adjustment need
- Warranty date

### 7. Intelligence Domain

This domain gives management visibility into the business.

#### Module: Dashboards and Reports

Purpose:
Turn operational data into decision support.

Main responsibilities:

- Show pipeline performance
- Monitor production bottlenecks
- Surface financial commitments and delays
- Compare supplier performance

Key outputs:

- Commercial dashboard
- Production dashboard
- Financial dashboard
- Supplier dashboard

### 8. Automation Domain

This domain handles repetitive actions that should not depend on manual follow-up.

#### Module: Workflow Automations

Purpose:
Automate operational handoffs and reminders.

Main responsibilities:

- Create leads from external channels
- Generate orders and production records after quote approval
- Trigger reminders for collections, deadlines, and after-sales

Examples:

- New message -> new lead
- Quote approved -> order + production order + receivables
- Due date approaching -> payment reminder
- Installed order -> after-sales follow-up task

### 9. Integration Domain

This domain connects TT Home to external operational and financial platforms.

#### Module: Supplier Integrations

Purpose:
Reduce manual re-entry and improve visibility with strategic suppliers.

Main responsibilities:

- Exchange supplier catalog, order, lead-time, or delivery information when supported
- Support future synchronization of purchase and fulfillment data
- Isolate supplier-specific API rules from the core business model

Key outputs:

- Supplier integration adapter
- External supplier reference data
- Integration logs

#### Module: Banking Integrations

Purpose:
Connect receivable and payable workflows with banking operations when appropriate.

Main responsibilities:

- Support future payment reconciliation and collection flows
- Connect financial events to bank-supported operations
- Keep bank-specific rules outside the core domain model

Key outputs:

- Bank integration adapter
- Reconciliation events
- Payment confirmation import flows

### 10. People and Performance Domain

This domain supports internal goal tracking and operational accountability.

#### Module: Goals and Results

Purpose:
Track targets, accountability, and performance by person, team, or business area.

Main responsibilities:

- Define sales or operational goals
- Compare targets against actual results
- Surface performance by owner, area, or period

Key records:

- Goal
- Goal owner
- Performance result
- Review period

### 11. Strategic Intelligence Domain

This domain expands reporting into decision support and AI-assisted analysis.

#### Module: AI Strategic Analysis

Purpose:
Use business data to identify risks, opportunities, anomalies, and recommended actions.

Main responsibilities:

- Detect commercial slowdown or pipeline risk
- Highlight financial pressure points
- Surface supplier and production bottlenecks
- Recommend follow-up or management attention areas

Key outputs:

- AI insight
- Risk alert
- Opportunity suggestion
- Critical summary

## Cross-Cutting Capabilities

These are not business domains, but they are required everywhere.

### Users and Roles

The system should support at least:

- Commercial
- Production
- Finance
- Management
- Installer / field operations

### Notifications

Used for:

- Deadlines
- Delayed tasks
- Payment reminders
- Approval-driven workflow actions

### Audit and History

Important for:

- Status changes
- Financial actions
- Operational accountability
- Customer service history

### Documents and Attachments

Used for:

- Quote PDF
- Reference images
- Technical notes
- Proof of purchase
- Installation evidence

## Domain Priorities

### Tier 1: Essential for initial system value

- Leads / CRM
- Clients
- Quotes
- Accounts Receivable
- Accounts Payable
- Orders
- Production Orders
- Schedule

### Tier 2: Needed soon after initial launch

- Suppliers
- Purchasing
- Operational Checklists
- After-sales
- Dashboards
- Account-level reports
- Goals and results visibility

### Tier 3: Expansion and optimization

- Supplier integrations
- Banking integrations
- AI strategic analysis
- Advanced supplier scoring
- Mobile installation experience
- Digital signatures
- Fiscal integrations
- Inventory if later required

## Product Framing

The future platform should be treated as a custom operations system for TT Home, not as a generic off-the-shelf ERP clone.

The competitive differentiators that the software must preserve are:

- Personalized service
- High-touch commercial follow-up
- Reliable handoff from sale to delivery
- Visibility over custom production
- Premium after-sales experience
- Clear financial and operational visibility by account
- Management clarity over goals, results, and strategic decisions
