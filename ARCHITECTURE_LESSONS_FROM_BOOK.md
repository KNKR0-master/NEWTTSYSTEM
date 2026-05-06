# Architecture Lessons From Microsoft Book

Source reviewed in parallel:

- `Architecting Modern Web Applications with ASP.NET Core and Azure`
- Microsoft Learn mirror and chapter pages aligned to the same book

## Main Conclusion

The book is valuable for the **technical architecture skeleton**, but it does **not** provide ready-made TT Home business workflows such as:

- quote to finance to order
- receivables and payables rules
- production and installation operational flow

It helps us avoid starting from zero in **software structure**, not in **business modeling**.

## What We Should Reuse

### 1. Modular monolith first

The book supports a single deployable application with strong internal separation. This matches TT Home well because:

- the modules are strongly connected
- the business is still being shaped
- we need speed more than distribution complexity

### 2. Clear separation of concerns

The book reinforces the same direction we already chose:

- `Domain` for core business rules
- `Application` for workflows and use cases
- `Infrastructure` for persistence and integrations
- `Web/UI` for API and frontend concerns

### 3. Infrastructure kept at the edges

Supplier APIs, bank integrations, PDF generation, notifications, and other external dependencies should stay outside the business core.

This is especially important for TT Home because future integrations must not distort the quote, finance, and order model.

### 4. Testability as an architectural requirement

The book strongly supports testable design. For our project, the highest-value tests are around:

- quote approval
- payment-term confirmation
- receivable generation
- order creation from quote
- status transitions

### 5. Hybrid app mindset

The guidance supports choosing the UI shape based on workflow needs. For TT Home, that means:

- API-backed backend
- workflow-first frontend
- operational workspaces rather than generic admin pages

## What We Should Not Expect From The Book

The book does not give:

- ready quote workflow templates
- finance/business process templates
- ERP modules out of the box
- domain-specific statuses for TT Home

Those still need to come from our own product model.

## Practical Merge With Our Current Project

Use the book as the **technical skeleton**:

- modular monolith
- Clean Architecture boundaries
- infrastructure isolation
- strong testing discipline

Use our TT Home documents as the **business skeleton**:

- domains and modules
- data model
- status matrix
- screen actions
- quote to finance to order workflow

## Final Direction

Best fit for TT Home:

- keep the current modular monolith direction
- continue building real workflow slices
- avoid over-engineering microservices or full CQRS too early
- introduce read-optimized views later for dashboards and reporting
