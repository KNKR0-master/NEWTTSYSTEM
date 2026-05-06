# TT Home Benchmark Product Direction

Date: 2026-04-29

## Phase Position

This document belongs to `Phase 1`.

It exists to close the benchmarking and stabilization cycle before final layout definition and before any external API integrations.

## Objective

Use current reference tools to improve TT Home before expanding features further.

Reference systems reviewed:

- `Kentro`
- `STTSISTEMAS`

This document does not propose copying those systems literally.

It defines:

- what is operationally useful
- what should be ignored
- what must change in TT Home now
- what should be implemented before new modules continue

## Phase 1 Benchmark Boundary

Must be matched in Phase 1:

- relevant queue visibility from STTSISTEMAS
- relevant CRM, contact, dashboard, and task behavior from Kentro
- data-entry and action patterns that improve operational clarity

Explicitly deferred beyond Phase 1:

- Google Calendar, Gmail, Trello, and other external API integrations
- internal chat replacement
- agent-driven or AI-exclusive behavior

## Current Product Rule

TT Home should not keep decorative buttons.

Any visible action must be one of:

- operational and working
- intentionally disabled with a clear reason
- hidden until implemented

## Reference 1: Kentro

## What Kentro is useful for

Kentro is strong as a UX reference for:

- dashboard framing
- CRM board structure
- contacts table and detail editing
- task visibility
- tag usage
- filter/search placement
- action density without opening every record

## What Kentro should influence in TT Home

### 1. Dashboard

Keep:

- top filters
- KPI row
- action-oriented management view

Do not copy:

- support metrics like TMA, chats per agent, abandonment, support-channel charts

TT Home dashboard should instead show:

- leads by stage
- quotes awaiting action
- quotes overdue
- receivables due soon / overdue
- payables due soon / overdue
- orders by status
- production blocked / in progress
- installations this week
- urgent tasks

### 2. Leads / CRM

Keep:

- kanban pipeline
- strong lead cards
- owner visibility
- product tags
- due and overdue visibility
- fast actions on the card

TT Home lead cards should show:

- client/lead name
- channel/source
- product tags
- owner
- last interaction / age
- next due action
- urgency signal
- price

### 3. Contacts / Clients

Keep:

- table view for searching
- structured contact form
- tabbed detail organization
- tags and notes

TT Home client detail should evolve into:

- `General`
- `Addresses`
- `Tags`
- `Quotes`
- `Orders`
- `Finance`
- `Agenda`
- `Notes / History`

### 4. Tasks

Kentro makes clear that tasks need dedicated visibility.

TT Home should add a real task module linked to:

- lead follow-up
- quote follow-up
- finance pendencies
- production blockers
- installation actions

Required task fields:

- title
- linked entity
- responsible user
- priority
- urgency
- due date
- status

### 5. Internal Chat

Do not build now.

Reason:

- you already use Kentro for internal/user chat
- chat is not core to the current operational backbone
- rebuilding it now would delay more important stabilization work

## Reference 2: STTSISTEMAS

## What STTSISTEMAS is useful for

STT is strong as an operational-state reference.

It exposes the post-quote execution flow very clearly through queues.

From the screenshots, the most important visible stages are:

- `Orçamentos em aberto`
- `Pedidos fechados - aguardando aprovação do financeiro`
- `Pedidos aprovados pelo financeiro - aguardando O.S`
- `Pedidos aguardando compras`
- `Pedidos - aguardando entrega`
- `Pedidos na expedição - aguardando agendamento`
- `Pedidos agendados - aguardando entrega`
- `Pedidos entregues`

This is valuable because it shows:

- quote and order are not the same thing
- finance approval is an explicit gate
- operational work is broken into concrete queues
- post-finance execution needs visibility by bottleneck

## What STT should influence in TT Home

### 1. Quote and approval flow

TT Home should separate clearly:

- open quotes
- approved quotes waiting for finance definition
- financially released orders

Current TT Home flow is conceptually correct, but the screens should expose the queues more clearly.

### 2. Finance gate

STT reinforces that finance is not just a detail inside the quote.

It is a gate.

TT Home should show explicit states like:

- `Awaiting Financial Definition`
- `Awaiting Financial Approval`
- `Financially Released`

Even if the backend keeps simpler technical statuses, the UI should expose the gate clearly.

### 3. Order execution queues

STT’s biggest strength is queue visibility.

TT Home should eventually show operational queues such as:

- `Awaiting O.S. / execution release`
- `Awaiting Purchases`
- `Awaiting Supplier Delivery`
- `Ready for Scheduling`
- `Scheduled`
- `Delivered / Installed`

These do not need to copy STT names exactly.

They do need to preserve the logic of visible bottlenecks.

### 4. Quote registration form

The STT quote registration screenshot shows a useful principle:

- the quote screen is not only commercial price entry
- it already carries customer, location, architect/reference, validity, conditions, delivery estimate, and notes

TT Home quote structure should keep this idea and evolve it cleanly:

- customer
- address
- architect / partner / account source
- quote conditions
- payment conditions
- delivery estimate
- validity
- observations
- internal notes

## What should not be copied from STT

- legacy visual structure
- crowded icon columns with weak meaning
- duplicated or noisy action clusters
- dense, old-style forms without grouping
- status logic that depends on obscure symbols instead of readable labels

We should copy the queue logic, not the legacy interface.

## Direct Product Implications for TT Home

## 1. Dashboard must stop being fake

No decorative dashboard buttons.

No mock KPIs.

Immediate action:

- replace the current dashboard with API-backed operational metrics
- every visible button should navigate to a real filtered screen

## 2. Leads must be rebuilt with benchmark guidance

Immediate target:

- convert current simple board into a proper CRM pipeline

Required improvements:

- real create action
- real card actions
- owner
- tags
- age
- next step / due state
- filtered views

## 3. Clients must move from a summary panel to a searchable base

Immediate target:

- contacts-style list + proper detail editor

Required improvements:

- search
- filters
- create client
- edit client
- addresses
- tags
- notes
- relationship history

## 4. Quotes need queue visibility, not only workspace depth

Current quote workspace is stronger than the list around it.

Required improvements:

- quote list with queue sections
- open quotes
- awaiting approval
- awaiting finance
- ready to convert

This is where STT adds the most value.

## 5. Tasks should be brought forward

Tasks are not optional decoration.

They are required to connect CRM and operations.

Phase-1 task module should support:

- quote follow-up
- finance follow-up
- production blocker
- installation follow-up

## Stabilization Order Before New Expansion

### Step 1

Remove or hide non-working buttons everywhere.

### Step 2

Replace mock dashboard with real data and real navigation.

### Step 3

Rebuild `Leads` using Kentro CRM board principles.

### Step 4

Rebuild `Clients` using Kentro contacts principles.

### Step 5

Restructure `Quotes` list and approval flow using STT queue logic.

### Step 6

Introduce a real `Tasks` module connecting CRM, finance, production, and installation.

## Build Rule Going Forward

No new module should be added unless:

- its visible actions are real
- its data source is clear
- its place in the full operational flow is explicit

That is the line between a working operations platform and a misleading prototype.
