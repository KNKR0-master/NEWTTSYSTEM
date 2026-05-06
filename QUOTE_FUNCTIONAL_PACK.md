# TT Home Quote Functional Pack

Date: 2026-04-30

## Objective

This document defines how the `Quote` module should work in Phase 1 as a real TT Home commercial engine, not only as a workflow placeholder.

It covers:

- quote purpose
- quote actors
- quote header
- quote items
- pricing logic
- quote statuses and queues
- finance handoff
- order conversion rules
- quote screen structure

This is the first business-depth pack for Phase 1.

## Module Purpose

The quote is the main commercial document for TT Home.

It must do four jobs at the same time:

1. register the commercial opportunity in a structured way
2. describe what is being sold with enough technical detail
3. calculate the financial value to be presented to the client
4. become the handoff point into finance and operations after approval

This means the quote is not only a PDF or a total amount. It is the structured origin of:

- receivables
- order creation
- production context
- installation context

## Main Actors

### Commercial

Uses the quote to:

- register the proposal
- define products, services, and presentation text
- negotiate and track the quote
- move the quote to approval

### Finance

Uses the quote to:

- confirm payment conditions
- convert the approved commercial value into receivables
- decide if the quote is financially released

### Operations

Uses the quote after release to:

- inherit the approved commercial scope
- create the order
- start execution without retyping core information

## Quote Lifecycle

The quote lifecycle in Phase 1 should be:

`Draft -> Sent -> Awaiting Response -> Negotiation -> Approved -> Financial Definition -> Receivables Generated -> Order Created`

Closed alternatives:

- `Rejected`
- `Expired`

Important distinction:

- `Approved` is a commercial state
- `Financially Ready` is an operational gate state
- `Converted to Order` is a handoff outcome

For Phase 1, the UI can expose queue states even if the backend keeps a simpler technical status model.

## Quote Header

The quote header should capture commercial context, not only identity.

### Required header fields

- `quoteNumber`
- `quoteDate`
- `validUntil`
- `clientId` or `leadId`
- `clientName`
- `sellerName`

### Strongly recommended phase-1 header fields

- `projectName`
- `installationAddressId`
- `referenceSource`
- `architectOrPartnerName`
- `probability`
- `expectedClosingPeriod`
- `notes`

### Optional presentation/header fields

- `introductionText`
- `observationText`
- `deliveryTermText`
- `validityText`
- `footerText`
- `hideTotalInPrint`
- `replacesQuoteId`

## Header Field Logic

### `clientId` / `leadId`

- A quote may begin linked to a lead.
- A quote should preferably be linked to a client before finance handoff and order conversion.

### `installationAddressId`

- This should represent the address where execution is expected to happen.
- It should later flow into order and installation contexts.

### `probability`

Used for commercial forecasting only.

Recommended values:

- `Low`
- `Medium`
- `High`

### `expectedClosingPeriod`

Used for commercial forecasting only.

Recommended values:

- `Immediate`
- `WithinMonth`
- `NextMonth`
- `Future`

### `replacesQuoteId`

- Used when a quote is a revision of an older quote.
- This does not automatically cancel the previous quote.
- The previous quote should be explicitly marked as replaced, rejected, or expired if applicable.

## Quote Items

Quote items must support TT Home custom-sale reality.

### Core item fields

- `category`
- `description`
- `environmentName`
- `quantity`
- `unitPrice`
- `totalPrice`

### Technical item fields

- `width`
- `height`
- `measurementTotal`
- `materialName`
- `finishName`
- `technicalNotes`

### Recommended category examples

- `Curtains`
- `Blinds`
- `Wallpaper`
- `Furniture`
- `Freight`
- `Installation`
- `OtherService`

### Item rules

- Every quote must have at least one item before it can be sent.
- Item total should always reconcile as `quantity * unitPrice`, unless a future explicit override rule is introduced.
- Services such as freight or installation may appear either:
  - as quote items, or
  - as header-level amounts

Phase 1 rule:

- prefer commercial product/service lines in items
- keep `freightAmount` and `installationAmount` also available at header level for simpler pricing control

## Pricing Logic

Phase 1 quote totals should be calculated in a transparent way.

### Pricing fields

- `itemsSubtotal`
- `discountAmount`
- `freightAmount`
- `installationAmount`
- `finalTotal`

### Calculation rule

`finalTotal = itemsSubtotal - discountAmount + freightAmount + installationAmount`

### Pricing rules

- `discountAmount` defaults to `0`
- `freightAmount` defaults to `0`
- `installationAmount` defaults to `0`
- `finalTotal` must never be negative
- discount cannot exceed the base commercial amount unless explicitly authorized in the future

### Presentation note

`hideTotalInPrint` affects only presentation, never internal totals or finance generation.

## Commercial Text Blocks

The quote must support structured commercial text because TT Home proposals carry execution conditions.

Recommended blocks:

- `introductionText`
- `observationText`
- `paymentConditionText`
- `deliveryTermText`
- `validityText`
- `footerText`

Phase 1 rule:

- these fields can begin as editable free text
- later they may become template-backed

## Quote Statuses

### Business statuses

- `Draft`
- `Sent`
- `AwaitingResponse`
- `Negotiation`
- `Approved`
- `Rejected`
- `Expired`

### Queue states exposed in UI

- `OpenQuotes`
- `AwaitingFinanceApproval`
- `ReadyForOrder`
- `ConvertedToOrder`
- `ClosedQuotes`

### Status rules

- Only `Draft` quotes are fully editable.
- `Sent` and `AwaitingResponse` quotes should allow limited controlled revision through explicit reopen or revise actions.
- `Rejected` should capture a reason when relevant.
- `Expired` may be system-driven by date or manual.
- `Approved` does not create the order automatically.

## Finance Handoff

Finance starts after commercial approval.

### Inputs required for finance handoff

- approved quote
- confirmed client link
- final commercial total
- payment conditions

### Payment-term fields

- `entryAmount`
- `installmentCount`
- `firstDueDate`
- `intervalType`
- `notes`
- `isConfirmed`

### Finance gate rule

An approved quote becomes `ReadyForOrder` only when:

- payment terms are confirmed
- receivables are generated

### Finance constraints

- receivables must reconcile with the approved final total
- a quote without client linkage must not generate receivables
- a quote without confirmed payment terms must not create an order

## Order Conversion Rules

Order conversion must be explicit and safe.

### Conversion prerequisites

- quote is `Approved`
- client is linked
- payment terms are confirmed
- receivables are generated
- quote has at least one commercial item

### Conversion outputs

The order should inherit at least:

- `quoteId`
- `clientId`
- `installationAddressId`
- `projectName`
- `sellerName`
- `finalTotal`
- approved item scope
- delivery expectation

### Conversion constraints

- one quote should not create more than one active operational order
- creating the order should not erase the quote
- the quote must preserve its history and remain queryable after conversion

## Quote Screen Structure

Phase 1 quote UI should be split into two screens:

### 1. Quote Queue / List

Purpose:

- show open quotes
- show quotes waiting on finance
- show quotes ready for order
- show converted and closed quotes

Key visible fields:

- quote number
- client
- quote date
- valid until
- final total
- status
- queue state
- seller

### 2. Quote Builder / Editor

Purpose:

- create and revise the quote itself

Recommended sections:

- `General`
- `Commercial Context`
- `Items`
- `Pricing`
- `Commercial Text`
- `Revision / History`

### 3. Quote Approval / Finance Workspace

Purpose:

- move the quote from commercial approval into finance and then into order release

Recommended sections:

- `Commercial Summary`
- `Pricing Summary`
- `Finance Gate`
- `Receivable Preview`
- `Order Release`

## Validation Rules

Minimum validation for Phase 1:

- no sending without items
- no approval without client or lead context
- no receivable generation without client link
- no order creation without finance release
- no invalid total calculations
- no duplicate active order from the same quote

## Phase 1 Deliverables For Quote Module

To consider the quote module functionally complete for Phase 1, TT Home should have:

1. a real quote builder with header, items, pricing, and notes
2. queue visibility for commercial and finance stages
3. finance handoff with confirmed payment terms and receivable generation
4. explicit order conversion rules
5. enough field depth to reflect real TT Home quoting practice

## Deferred Beyond This Pack

Not required to close the quote module in Phase 1:

- PDF rendering
- digital approval signatures
- template libraries
- product catalog integration
- bank or payment-provider integration
- external CRM synchronization
- AI-generated quote suggestions
