# TT Home System Architecture Mapped to Clean Architecture

## Objective

This document maps the agreed TT Home product scope to a Clean Architecture style, aligned with the Microsoft guidance for modern web applications.

The intent is to avoid starting from zero technically while still building a custom business system.

## Architectural Decision

The recommended starting point is:

- A modular monolith
- Clean Architecture boundaries
- Web application first
- API-backed backend
- Relational database as system of record

This is a better fit than microservices for phase 1 because:

- The business process is still being shaped
- The team needs speed and low complexity
- The modules are strongly connected
- Reporting and workflow consistency matter more than service isolation

## Architectural Layers

### 1. Presentation Layer

This is the user-facing application.

Responsibilities:

- Render screens and dashboards
- Validate user input at the edge
- Handle authentication flow
- Call backend application endpoints

Examples for TT Home:

- Leads board
- Client forms
- Quote editor
- Order tracking screens
- Agenda calendar/list
- Finance screens
- Dashboard views

Possible implementation:

- React or Next.js frontend

### 2. API Layer

This exposes use cases to the frontend and external integrations.

Responsibilities:

- Receive requests
- Authorize actions
- Call application services / use cases
- Return DTOs

Examples:

- `POST /leads`
- `POST /quotes`
- `POST /quotes/{id}/approve`
- `POST /orders`
- `GET /dashboard/summary`

Possible implementation:

- ASP.NET Core Web API

### 3. Application Layer

This contains business use cases and orchestration logic.

Responsibilities:

- Execute workflows
- Coordinate domain entities
- Apply transaction boundaries
- Publish domain/integration events

Examples of application use cases:

- CreateLead
- ConvertLeadToClient
- CreateQuote
- ApproveQuote
- DefineQuotePaymentTerms
- CreateReceivablesFromApprovedQuote
- CreateOrderFromQuote
- CreateProductionOrder
- RegisterReceivable
- RegisterPayable
- ScheduleAgendaEvent

This is where rules such as the following belong:

- When a quote is approved, create an order
- When a quote is approved, receivables may need to be generated before operational execution continues
- Approved orders may create production records
- Only certain statuses can transition to others
- Receivables must be linked to valid orders or clients
- Payables may be linked either to an order/supplier flow or to fixed operating expense categories

### 4. Domain Layer

This is the business heart of the system.

Responsibilities:

- Define entities
- Enforce invariants
- Express domain concepts and rules

Likely domain entities:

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

Likely domain value objects:

- Money
- Address
- PhoneNumber
- DateRange
- Status values where appropriate

Likely domain services:

- QuotePricingService
- OrderLifecyclePolicy
- PaymentScheduleService

### 5. Infrastructure Layer

This layer implements technical dependencies.

Responsibilities:

- Database persistence
- File/document storage
- Authentication integration
- Messaging and notification adapters
- External integration clients

Examples for TT Home:

- Entity Framework Core repositories
- PostgreSQL database
- PDF generation adapter for quote documents
- WhatsApp/Instagram integration adapters in later phases
- Email/notification services

## Modular Monolith Structure

Even in one deployable application, the codebase should be separated by business module.

Recommended module boundaries:

- CRM
- Clients
- Quotes
- Orders
- Production
- Agenda
- Finance
- Suppliers
- Purchasing
- Reporting

Each module should contain:

- Domain entities and rules
- Application use cases
- API endpoints
- Persistence mappings

This keeps the system organized and makes later extraction easier if a module ever needs to become independent.

## Example Mapping of TT Home Modules

### CRM Module

Domain:

- Lead
- LeadStatus

Application:

- CreateLead
- UpdateLeadStatus
- ConvertLeadToClient

Infrastructure:

- Lead repository
- Lead query handlers

Presentation:

- Lead board and lead detail screens

### Quotes Module

Domain:

- Quote
- QuoteItem
- QuoteStatus

Application:

- CreateQuote
- AddQuoteItem
- SendQuote
- ApproveQuote

Infrastructure:

- Quote repository
- Quote PDF generator

Presentation:

- Quote editor
- Quote list

### Orders Module

Domain:

- Order
- OrderStatus
- ProductionOrder

Application:

- CreateOrderFromApprovedQuote
- UpdateOrderStatus
- CreateProductionOrder

Infrastructure:

- Order repository
- Production repository

Presentation:

- Order tracking screens
- Production views

### Finance Module

Domain:

- Receivable
- Payable
- PaymentTerm
- ExpenseCategory

Application:

- DefinePaymentTermsFromQuote
- CreateReceivablesFromApprovedQuote
- CreateReceivableInstallments
- MarkReceivablePaid
- RegisterPayable
- MarkPayablePaid

Infrastructure:

- Finance repository
- Reminder queue integration in later phases

Presentation:

- Receivables and payables screens
- Fixed expenses register
- Financial summary dashboard

## Recommended Solution Structure

One practical .NET solution structure could be:

- `src/Web`
- `src/Application`
- `src/Domain`
- `src/Infrastructure`
- `tests/UnitTests`
- `tests/IntegrationTests`

If we want stronger module separation, we can evolve to:

- `src/Modules/CRM`
- `src/Modules/Clients`
- `src/Modules/Quotes`
- `src/Modules/Orders`
- `src/Modules/Agenda`
- `src/Modules/Finance`
- `src/SharedKernel`
- `src/Web`

The second option is cleaner for long-term growth if we know from the start that the business system will keep expanding.

## Data and Persistence

Recommended direction:

- PostgreSQL as primary relational database
- Entity Framework Core for ORM and migrations
- Separate tables by module, with explicit foreign keys where the business flow requires them

Important modeling principles:

- Separate quote header from quote items
- Separate client from client addresses
- Keep financial entries explicit, not inferred only from status
- Treat status transitions as business rules, not just editable text

## Integration Strategy

Integrations should be adapters, not core logic.

Planned future integrations:

- WhatsApp
- Instagram
- PDF generation
- Email or messaging notifications
- Potential BI/export tools

Clean Architecture rule:

- The domain and application layers must not depend directly on vendor SDKs
- External systems should be wrapped behind interfaces

## Security and Roles

Phase 1 should include authentication and basic authorization.

Minimum roles:

- Admin
- Commercial
- Operations
- Finance
- Management

Authorization examples:

- Finance can settle receivables/payables
- Commercial can create leads and quotes
- Operations can update production and agenda statuses

## Event and Automation Readiness

Even if full automation is later, the architecture should be ready for it now.

Recommended internal events:

- LeadCreated
- QuoteApproved
- OrderCreated
- OrderInstalled
- ReceivableDueSoon

These events can initially be used inside the application and later drive automation adapters, notifications, and AI workflows.

## Testing Strategy

Recommended test layers:

- Unit tests for domain rules
- Application tests for use-case flows
- Integration tests for persistence and endpoint behavior

Priority scenarios to test:

- Quote approval creates valid financial records and then a valid order
- Invalid status transitions are blocked
- Receivable totals match order/payment terms
- Fixed operating expenses can be registered without a customer order
- Address and client relationships remain consistent

## Recommended Technical Starting Stack

Aligned with the Microsoft direction, a strong starting stack is:

- Frontend: Next.js or React
- Backend: ASP.NET Core Web API
- Architecture: Clean Architecture
- ORM: Entity Framework Core
- Database: PostgreSQL
- Auth: ASP.NET Identity or external provider if needed
- Hosting: web app + managed database

## What Clean Architecture Does for Us

Benefits for TT Home:

- Keeps business rules independent from UI and integrations
- Makes future automation and AI safer to add
- Helps the project grow without turning into one tangled codebase
- Allows us to start with a monolith and evolve later if necessary

## What Clean Architecture Does Not Give Us

It does not automatically provide:

- Business modules already implemented
- Ready-made CRM/finance/order screens
- Industry-specific workflows
- Premium customer-experience logic

Those still need to be designed around TT Home's real operation.

## Final Recommendation

Use Clean Architecture as the technical skeleton and TT Home's business domains as the product skeleton.

That combination lets us avoid starting from zero technically while still building a system that is genuinely tailored to the business.
