# Quote Implementation Slice

Date: 2026-04-30

## Purpose

This document defines the next coding order after the quote functional pack.

The goal is to move from the current quote workflow shell into a real TT Home quote module without destabilizing the working backbone.

## Recommended Order

### Slice 1: Quote Header and Pricing Foundation

Implement first:

- expanded quote header fields
- explicit pricing fields
- recalculated totals
- backend validation for quote completeness

Main targets:

- `Quote` entity
- quote DTOs
- quote workspace read model
- quote create/update endpoints
- quote editor form

### Slice 2: Quote Item Technical Structure

Implement next:

- environment
- width / height / measurement
- material
- finish
- technical notes

Main target:

- make quote items reflect TT Home custom-sale reality instead of generic line items

### Slice 3: Quote Status and Revision Logic

Implement next:

- `Negotiation`
- `Rejected` with reason
- `Expired`
- reopen / revision behavior

Main target:

- align quote lifecycle with the real commercial process

### Slice 4: Finance Gate Deepening

Implement next:

- interval type
- payment notes
- payment condition summary
- stronger receivable generation validation

Main target:

- make finance release a defined business gate, not only a button sequence

### Slice 5: Order Conversion Enrichment

Implement last in this quote pass:

- copy richer quote context into order creation
- preserve quote-to-order history more clearly
- expose order release context in the quote workspace

## Immediate Next Coding Task

The immediate next coding task should be `Slice 1: Quote Header and Pricing Foundation`.

That is the highest-value gap because:

- it gives the quote real TT Home business shape
- it improves both commercial entry and finance handoff
- it prepares every later quote slice on a stable model
