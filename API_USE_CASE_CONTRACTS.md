# TT Home API and Use-Case Contracts

## Objective

This document defines the first phase contract between frontend and backend.

It focuses on:

- main use cases
- recommended API endpoints
- request/response direction
- contract notes for workflow behavior

The goal is not to freeze every payload detail yet. The goal is to make the implementation boundaries clear before coding begins.

## Contract Principles

- APIs should reflect business actions, not only CRUD
- Use cases should be explicit in the application layer
- Lists and detail views should have dedicated read models
- Status changes should happen through action endpoints
- Sensitive transitions should return clear validation errors

## Cross-Cutting Conventions

### API Direction

- Base style: REST-style HTTP API
- Backend: ASP.NET Core Web API
- Payloads: JSON
- Auth: authenticated user context on every protected endpoint

### Response Direction

Recommended response shape:

```json
{
  "data": {},
  "meta": {},
  "errors": []
}
```

For validation failures:

```json
{
  "data": null,
  "meta": {},
  "errors": [
    {
      "code": "invalid_status_transition",
      "message": "Order cannot move from Awaiting Financial Confirmation to Ready for Installation."
    }
  ]
}
```

### Query Conventions

Common list query parameters:

- `page`
- `pageSize`
- `search`
- `status`
- `ownerUserId`
- `dateFrom`
- `dateTo`
- `sortBy`
- `sortDirection`

## Identity and Access

### Use Cases

- `AuthenticateUser`
- `GetCurrentUser`
- `ListUsers`
- `CreateUser`
- `UpdateUserRole`
- `DeactivateUser`

### Endpoints

- `GET /me`
- `GET /users`
- `POST /users`
- `PATCH /users/{id}`
- `POST /users/{id}/deactivate`

## Leads

### Use Cases

- `CreateLead`
- `UpdateLead`
- `ChangeLeadStatus`
- `ConvertLeadToClient`
- `MarkLeadLost`
- `ListLeads`
- `GetLeadDetail`

### Endpoints

- `GET /leads`
- `POST /leads`
- `GET /leads/{id}`
- `PATCH /leads/{id}`
- `POST /leads/{id}/change-status`
- `POST /leads/{id}/convert-to-client`
- `POST /leads/{id}/mark-lost`

### Contract Notes

- `change-status` should validate allowed transitions
- `mark-lost` should require a reason
- `convert-to-client` should return the new or linked `clientId`

Example action payload:

```json
{
  "toStatus": "Visit Scheduled",
  "reason": null
}
```

## Clients

### Use Cases

- `CreateClient`
- `UpdateClient`
- `ListClients`
- `GetClientDetail`
- `AddClientAddress`
- `UpdateClientAddress`
- `SetPrimaryClientAddress`

### Endpoints

- `GET /clients`
- `POST /clients`
- `GET /clients/{id}`
- `PATCH /clients/{id}`
- `POST /clients/{id}/addresses`
- `PATCH /client-addresses/{id}`
- `POST /client-addresses/{id}/set-primary`

### Contract Notes

- `GET /clients/{id}` should return client summary plus related quotes, orders, finance summary, and addresses

## Quotes

### Use Cases

- `CreateQuote`
- `UpdateQuote`
- `UpdateQuoteHeader`
- `UpdateQuotePricing`
- `UpdateQuoteCommercialText`
- `AddQuoteItem`
- `UpdateQuoteItem`
- `RemoveQuoteItem`
- `SendQuote`
- `MoveQuoteToNegotiation`
- `ApproveQuote`
- `RejectQuote`
- `ExpireQuote`
- `ReopenQuoteAsDraft`
- `GetQuoteDetail`
- `ListQuotes`

### Endpoints

- `GET /quotes`
- `POST /quotes`
- `GET /quotes/{id}`
- `PATCH /quotes/{id}`
- `PATCH /quotes/{id}/header`
- `PATCH /quotes/{id}/pricing`
- `PATCH /quotes/{id}/commercial-text`
- `POST /quotes/{id}/items`
- `PATCH /quote-items/{id}`
- `DELETE /quote-items/{id}`
- `POST /quotes/{id}/send`
- `POST /quotes/{id}/negotiation`
- `POST /quotes/{id}/approve`
- `POST /quotes/{id}/reject`
- `POST /quotes/{id}/expire`
- `POST /quotes/{id}/reopen`

### Contract Notes

- `GET /quotes/{id}` should support the approval workspace with item breakdown, status timeline, payment-term snapshot, receivable preview, and order linkage
- `GET /quotes/{id}` should also expose header fields such as seller, project, installation address, probability, and commercial text blocks
- `PATCH /quotes/{id}/pricing` should validate `subtotal - discount + freight + installation = total`
- `send` must fail if the quote has no items
- `approve` changes quote state only; it does not need to create the order automatically
- `reject` should accept a reason when applicable

## Payment Terms and Receivables

### Use Cases

- `DefinePaymentTerms`
- `ConfirmPaymentTerms`
- `GenerateReceivablesFromPaymentTerms`
- `ListReceivables`
- `GetReceivableDetail`
- `RegisterReceivablePayment`
- `CancelReceivable`

### Endpoints

- `PUT /quotes/{id}/payment-terms`
- `POST /quotes/{id}/payment-terms/confirm`
- `POST /quotes/{id}/receivables/generate`
- `GET /receivables`
- `GET /receivables/{id}`
- `POST /receivables/{id}/register-payment`
- `POST /receivables/{id}/cancel`

### Contract Notes

- Payment terms belong to the quote workflow and should stay quote-centered in phase 1
- `generate` should return the created receivables summary
- payment registration should support partial and full settlement

Example payment payload:

```json
{
  "paidAmount": 1500.0,
  "paymentMethod": "PIX",
  "paidAt": "2026-04-28T14:30:00-03:00"
}
```

## Payables and Fixed Expenses

### Use Cases

- `CreatePayable`
- `UpdatePayable`
- `ListPayables`
- `GetPayableDetail`
- `RegisterPayablePayment`
- `CancelPayable`
- `ListExpenseCategories`

### Endpoints

- `GET /payables`
- `POST /payables`
- `GET /payables/{id}`
- `PATCH /payables/{id}`
- `POST /payables/{id}/register-payment`
- `POST /payables/{id}/cancel`
- `GET /expense-categories`

### Contract Notes

- Fixed expenses use the same `payables` contract, with `isFixedExpense = true`
- frontend may still give fixed expenses their own fast-entry screen

## Orders

### Use Cases

- `CreateOrderFromQuote`
- `ListOrders`
- `GetOrderDetail`
- `AdvanceOrderStatus`
- `UpdateOrder`

### Endpoints

- `GET /orders`
- `POST /orders`
- `GET /orders/{id}`
- `PATCH /orders/{id}`
- `POST /orders/{id}/advance-status`

### Contract Notes

- `POST /orders` should accept `quoteId` and create the order from validated quote and finance context
- `GET /orders/{id}` should return the full workspace model: quote summary, client, address, receivables summary, payables summary, production records, and agenda events

Example create-order payload:

```json
{
  "quoteId": "9c8e1c3e-f1d4-4c34-8b4d-c0958fd9e201",
  "installationAddressId": "e62db16e-bf03-46ee-bcbc-c710f8f77446",
  "expectedDeliveryDate": "2026-05-20",
  "commercialOwnerUserId": "7f512e40-d654-4603-b7e5-f8e4ce65742b",
  "operationsOwnerUserId": "5f6c4473-0dd2-43a5-8b80-5b22ca10962a",
  "priority": "Medium"
}
```

## Production

### Use Cases

- `CreateProductionOrder`
- `ListProductionOrders`
- `GetProductionOrderDetail`
- `AdvanceProductionStatus`
- `AssignProductionOwner`
- `AddProductionTechnicalNote`

### Endpoints

- `GET /production-orders`
- `POST /production-orders`
- `GET /production-orders/{id}`
- `PATCH /production-orders/{id}`
- `POST /production-orders/{id}/advance-status`
- `POST /production-orders/{id}/assign-owner`
- `POST /production-orders/{id}/technical-notes`

### Contract Notes

- Production status must remain independent from order status
- `GET /production-orders` should support both board and filtered list behavior

## Agenda

### Use Cases

- `CreateAgendaEvent`
- `UpdateAgendaEvent`
- `ListAgendaEvents`
- `GetAgendaEventDetail`
- `RescheduleAgendaEvent`
- `CompleteAgendaEvent`
- `CancelAgendaEvent`

### Endpoints

- `GET /agenda-events`
- `POST /agenda-events`
- `GET /agenda-events/{id}`
- `PATCH /agenda-events/{id}`
- `POST /agenda-events/{id}/reschedule`
- `POST /agenda-events/{id}/complete`
- `POST /agenda-events/{id}/cancel`

### Contract Notes

- list endpoint should support both calendar range queries and list filtering
- installation completion may later influence order transitions

## Dashboards and Reports

### Use Cases

- `GetExecutiveDashboard`
- `GetManagementSummary`

### Endpoints

- `GET /dashboard/executive`
- `GET /reports/management-summary`

### Contract Notes

- dashboard responses should be purpose-built read models, not stitched together on the frontend

## Suggested Read Models

These are not new tables, but they are useful contract shapes for the frontend.

- `LeadBoardItem`
- `LeadDetailView`
- `ClientDetailView`
- `QuoteListItem`
- `QuoteApprovalWorkspaceView`
- `ReceivableListItem`
- `PayableListItem`
- `OrderBoardItem`
- `OrderWorkspaceView`
- `ProductionBoardItem`
- `AgendaCalendarItem`
- `ExecutiveDashboardView`

## Validation Priorities

- invalid status transitions
- missing loss or cancelation reason when required
- order creation before finance confirmation
- duplicate order creation for one quote
- receivable payment greater than open balance

## Frontend Handshake Priorities

- action endpoints should return updated status and summary data
- detail endpoints should return enough related context to avoid excessive round trips
- list endpoints should always support filtering by status and owner where applicable
