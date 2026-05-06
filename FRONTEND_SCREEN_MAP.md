# TT Home Frontend Screen Map

## Objective

This document defines the first frontend structure in parallel with the product model.

It focuses on:

- Main navigation
- Core screens
- Screen purpose
- Primary actions
- Key data views

The goal is to keep the frontend aligned with the operational flow from the beginning.

## Phase Use

### Phase 1

Working, benchmark-backed screens for:

- Dashboard
- Leads
- Clients
- Quotes
- Finance
- Orders
- Production
- Agenda
- Tasks

### Phase 2

Define the final layout and screen architecture before external API integrations.

This includes:

- final navigation structure
- final shell and panel behavior
- layout decisions for future integration entry points such as Google Calendar, Gmail, Trello, and related tools

### Phase 3

Implement the approved final layout across the operational backbone.

## Frontend Principles

- Build around workflows, not around isolated tables
- Make statuses visible at a glance
- Reduce context switching between commercial, finance, and operations
- Treat detail pages as operational workspaces
- Design for desktop-first daily use, but keep responsive behavior for tablet and mobile consultation

## Navigation Model

Recommended primary navigation:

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

Recommended finance sub-navigation:

- Receivables
- Payables
- Fixed Expenses

## Global Layout

Recommended shell:

- Left sidebar for main modules
- Top bar for search, quick actions, and user context
- Main content area with page-specific filters and actions
- Right-side contextual panel in detail screens when needed

Global UI elements needed early:

- Status badge component
- Currency and date formatting
- Quick search
- Filter bar
- Empty-state patterns
- Confirmation modal
- Drawer or side panel for quick edits

## Screen List by Module

### 1. Dashboard

#### Screen: Executive Dashboard

Purpose:
Give management one fast operational snapshot.

Main widgets:

- Leads by status
- Quotes by status
- Receivables due soon
- Payables due soon
- Orders by status
- Near-deadline installations

Primary actions:

- Open delayed orders
- Open overdue finance
- Create lead
- Create quote

Frontend note:

- This should feel like a control room, not a generic chart page

### 2. Leads

#### Screen: Leads Board

Purpose:
Manage opportunities through the commercial pipeline.

View style:

- Kanban by lead status

Main elements:

- Lead cards
- Filters by source, interest, city, owner
- Quick create button

Primary actions:

- Create lead
- Move lead stage
- Open lead detail
- Convert to client

#### Screen: Lead Detail

Purpose:
Show all commercial information for one opportunity.

Main sections:

- Lead summary
- Contact data
- Notes and observations
- Related quotes
- Activity timeline

Primary actions:

- Edit lead
- Advance status
- Convert to client
- Create quote
- Schedule visit

### 3. Clients

#### Screen: Clients List

Purpose:
Search and manage the client base.

View style:

- Table with filters and quick search

Main columns:

- Name
- Contact
- Profile type
- City
- Last order or quote

Primary actions:

- Create client
- Open client detail

#### Screen: Client Detail

Purpose:
Show the customer relationship in one place.

Main sections:

- Profile and preferences
- Addresses
- Quotes
- Orders
- Agenda
- Finance summary

Primary actions:

- Edit client
- Add address
- Create quote
- Open order

### 4. Quotes

#### Screen: Quotes List

Purpose:
Track commercial proposals and pending decisions.

View style:

- Table with status filters and date range filters

Main columns:

- Quote number
- Client
- Date
- Total
- Status
- Valid until

Primary actions:

- Create quote
- Open detail
- Duplicate quote

#### Screen: Quote Editor

Purpose:
Create and edit structured quotes.

Main sections:

- Quote header
- Quote items grid
- Pricing summary
- Payment terms preview
- Notes

Primary actions:

- Add item
- Edit totals
- Save draft
- Mark as sent

Frontend note:

- This screen is one of the product cores and should feel precise and calm, more like a project builder than a simple form

#### Screen: Quote Detail / Approval Workspace

Purpose:
Handle sending, negotiation, approval, and financial definition handoff.

Main sections:

- Quote summary
- Item breakdown
- Client context
- Status timeline
- Payment terms setup
- Generated receivables preview

Primary actions:

- Mark approved
- Mark rejected
- Define payment terms
- Generate receivables
- Create order

### 5. Finance

#### Screen: Receivables List

Purpose:
Track client payments and collection risk.

View style:

- Table with aging and due-date filters

Main columns:

- Client
- Related quote or order
- Installment
- Due date
- Amount
- Status

Primary actions:

- Register payment
- Open receivable detail
- Filter overdue items

#### Screen: Payables List

Purpose:
Track outgoing obligations tied to suppliers or operations.

Main columns:

- Description
- Supplier
- Category
- Due date
- Amount
- Status

Primary actions:

- Create payable
- Register payment
- Open detail

#### Screen: Fixed Expense Register

Purpose:
Give finance a fast way to record recurring overhead.

Main form fields:

- Category
- Description
- Amount
- Due date
- Recurrence note

Primary actions:

- Create fixed expense
- Mark as paid

Frontend note:

- This should be extremely fast to use because these entries are routine and repetitive

### 6. Orders

#### Screen: Orders Board

Purpose:
Give operations a status-first view of active jobs.

View style:

- Kanban or grouped columns by order status

Main elements:

- Order card
- Client name
- Delivery forecast
- Financial flag
- Production flag

Primary actions:

- Open order
- Move status when valid
- Schedule installation

#### Screen: Order Detail Workspace

Purpose:
Central workspace for execution of one order.

Main sections:

- Order summary
- Quote origin
- Client and address
- Receivables summary
- Related payables
- Production orders
- Agenda events
- Notes and timeline

Primary actions:

- Update status
- Create production order
- Create agenda event
- Add payable

Frontend note:

- This should feel like a mission-control page for the job

### 7. Production

#### Screen: Production Board

Purpose:
Track internal execution flow across all production orders.

View style:

- Board grouped by production status or stage

Main elements:

- Production card
- Order reference
- Product type
- Internal due date
- Responsible user

Primary actions:

- Update stage
- Mark blocked
- Open detail

#### Screen: Production Detail

Purpose:
Track one production order in detail.

Main sections:

- Production summary
- Technical notes
- Current stage
- Related order
- Future checklist area

Primary actions:

- Update status
- Add technical note

### 8. Agenda

#### Screen: Agenda Calendar

Purpose:
Coordinate customer-facing field activity.

View style:

- Calendar with day and week modes

Main elements:

- Event cards by type
- Filters by responsible user and event type

Primary actions:

- Create event
- Reschedule
- Open detail

#### Screen: Agenda List

Purpose:
Provide an operational list view for upcoming work.

Main columns:

- Date and time
- Client
- Event type
- Responsible user
- Status

Primary actions:

- Mark done
- Reschedule
- Open related order

### 9. Reports

#### Screen: Management Summary

Purpose:
Offer a lighter reporting area beyond the main dashboard.

Phase 1 sections:

- Commercial summary
- Financial summary
- Operational delays

#### Screen: Account Results

Purpose:
Show results and visibility by account, owner, client group, or period.

Phase position:

- Not required for the first operational release
- Should be planned as the next reporting expansion

### 10. Goals

#### Screen: Goals and Results

Purpose:
Track targets and performance by user, team, or business area.

Main sections:

- Active goals
- Progress against target
- At-risk goals
- Period performance

Phase position:

- Future module after the core phase 1 system is stable

### 11. AI Insights

#### Screen: Strategic Insights Center

Purpose:
Show AI-generated risk alerts, summaries, and recommended actions for management.

Main sections:

- Critical alerts
- Opportunity insights
- Financial attention points
- Commercial pipeline risks
- Production bottlenecks

Phase position:

- Future module after structured operational data is reliable

Frontend note:

- This should feel like an executive review room, not a chat window

### 12. Settings

#### Screen: Users and Roles

Purpose:
Manage who can access what.

#### Screen: Lists and Statuses

Purpose:
Manage controlled lists if the product later allows admin configuration.

Phase 1 note:

- Even if this screen is not fully built in phase 1, the system should already use controlled values internally

## Frontend Priority Order

Recommended UI delivery order:

1. App shell and navigation
2. Leads board and detail
3. Clients list and detail
4. Quotes list, editor, and detail
5. Receivables and payables
6. Orders board and detail
7. Production board and detail
8. Agenda calendar and list
9. Dashboard

Future UI expansion order:

10. Account results reporting
11. Goals and results
12. AI insights center

## Shared Components Needed Early

- Status badge
- Money summary card
- Timeline panel
- Related-record tabs
- Empty state card
- Search and filters bar
- Quick-create drawer
- Confirm transition modal

## Frontend Data Views by Workflow

### Commercial Flow

- Leads board
- Lead detail
- Quotes list
- Quote editor
- Quote approval workspace

### Financial Flow

- Receivables list
- Payables list
- Fixed expense register

### Operational Flow

- Orders board
- Order detail workspace
- Production board
- Production detail
- Agenda calendar

## Final UX Direction for Phase 1

The frontend should not look like a generic admin scaffold.

For TT Home, the most important screens should communicate:

- clarity
- control
- premium service discipline
- operational confidence

That means the UI should be highly status-driven, fast to scan, and calm under daily operational use.
