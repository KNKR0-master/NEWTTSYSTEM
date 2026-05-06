# TT Home Data Model

## Objective

This document turns the product definition into a practical phase 1 data model.

It focuses on:

- Main tables / entities
- Primary keys and foreign keys
- Important fields
- Relationship and implementation notes

## Modeling Principles

- Use UUIDs for internal primary keys
- Keep business-facing numbers separate from internal IDs
- Treat statuses as controlled fields
- Separate headers from line items
- Preserve history rather than overwriting important business events
- Support fixed finance and order-linked finance with the same financial core where possible

## Phase 1 Core Tables

### users

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `full_name` | varchar | Required |
| `email` | varchar | Unique, required |
| `role` | varchar | Controlled values |
| `is_active` | boolean | Default true |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### leads

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `lead_code` | varchar | Optional user-facing code |
| `name` | varchar | Required |
| `phone` | varchar | Required for practical use |
| `email` | varchar | Optional |
| `source` | varchar | Controlled list |
| `interest_category` | varchar | Controlled list |
| `city` | varchar | Optional |
| `neighborhood` | varchar | Optional |
| `urgency` | varchar | Controlled list |
| `status` | varchar | Controlled list |
| `owner_user_id` | uuid | FK -> users.id |
| `notes` | text | Optional |
| `converted_client_id` | uuid | FK -> clients.id, nullable |
| `lost_reason` | varchar | Nullable |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

Indexes:

- `status`
- `source`
- `owner_user_id`
- `created_at`

Frontend note:

- This supports kanban grouping by `status`.

### clients

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `client_code` | varchar | Optional user-facing code |
| `name` | varchar | Required |
| `phone` | varchar | Required |
| `email` | varchar | Optional |
| `document_number` | varchar | CPF/CNPJ or equivalent |
| `profile_type` | varchar | Client Final, Architect, Partner |
| `style_preferences` | text | Optional |
| `service_notes` | text | Optional |
| `origin_lead_id` | uuid | FK -> leads.id, nullable |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### client_addresses

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `client_id` | uuid | FK -> clients.id |
| `address_type` | varchar | Residential, Worksite, Commercial |
| `street` | varchar | Required |
| `number` | varchar | Optional |
| `complement` | varchar | Optional |
| `neighborhood` | varchar | Optional |
| `city` | varchar | Required |
| `postal_code` | varchar | Optional |
| `reference_note` | varchar | Optional |
| `is_primary` | boolean | Default false |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

Rule note:

- Keep only one primary address per client.

### quotes

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `quote_number` | varchar | Unique, user-facing |
| `client_id` | uuid | FK -> clients.id, nullable early |
| `lead_id` | uuid | FK -> leads.id, nullable |
| `project_name` | varchar | Optional but recommended |
| `installation_address_id` | uuid | FK -> client_addresses.id, nullable |
| `seller_name` | varchar | Required in practical use |
| `reference_source` | varchar | Optional |
| `architect_or_partner_name` | varchar | Optional |
| `probability` | varchar | Low, Medium, High |
| `expected_closing_period` | varchar | Immediate, WithinMonth, NextMonth, Future |
| `quote_date` | date | Required |
| `valid_until` | date | Required |
| `subtotal_amount` | decimal(14,2) | Required |
| `discount_amount` | decimal(14,2) | Default 0 |
| `freight_amount` | decimal(14,2) | Default 0 |
| `installation_amount` | decimal(14,2) | Default 0 |
| `total_amount` | decimal(14,2) | Required |
| `introduction_text` | text | Optional |
| `observation_text` | text | Optional |
| `payment_terms_text` | text | Optional summary |
| `delivery_term_text` | text | Optional |
| `validity_text` | text | Optional |
| `footer_text` | text | Optional |
| `hide_total_in_print` | boolean | Default false |
| `replaces_quote_id` | uuid | FK -> quotes.id, nullable |
| `status` | varchar | Controlled list |
| `sent_at` | timestamp | Nullable |
| `approved_at` | timestamp | Nullable |
| `rejected_at` | timestamp | Nullable |
| `expired_at` | timestamp | Nullable |
| `lost_reason` | varchar | Nullable |
| `notes` | text | Optional |
| `created_by_user_id` | uuid | FK -> users.id |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### quote_items

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `quote_id` | uuid | FK -> quotes.id |
| `line_number` | integer | UI ordering |
| `category` | varchar | Controlled list |
| `description` | text | Required |
| `environment_name` | varchar | Optional |
| `width_meters` | decimal(10,2) | Nullable |
| `height_meters` | decimal(10,2) | Nullable |
| `measurement_total` | decimal(10,2) | Nullable |
| `material_name` | varchar | Nullable |
| `finish_name` | varchar | Nullable |
| `quantity` | decimal(10,2) | Required |
| `unit_price` | decimal(14,2) | Required |
| `total_price` | decimal(14,2) | Required |
| `technical_notes` | text | Optional |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### payment_terms

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `quote_id` | uuid | FK -> quotes.id |
| `entry_amount` | decimal(14,2) | Default 0 |
| `installment_count` | integer | Required |
| `interval_type` | varchar | Weekly, Monthly, Custom |
| `first_due_date` | date | Required |
| `is_confirmed` | boolean | Required |
| `notes` | text | Optional |
| `confirmed_by_user_id` | uuid | FK -> users.id, nullable |
| `confirmed_at` | timestamp | Nullable |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

Rule note:

- One active payment-term record per quote in phase 1.
- Payment terms plus receivable generation form the finance gate before order creation.

### receivables

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `client_id` | uuid | FK -> clients.id |
| `quote_id` | uuid | FK -> quotes.id, nullable |
| `order_id` | uuid | FK -> orders.id, nullable |
| `payment_term_id` | uuid | FK -> payment_terms.id, nullable |
| `installment_number` | integer | Nullable |
| `description` | varchar | Required |
| `amount` | decimal(14,2) | Required |
| `paid_amount` | decimal(14,2) | Default 0 |
| `due_date` | date | Required |
| `paid_at` | timestamp | Nullable |
| `payment_method` | varchar | Nullable |
| `status` | varchar | Controlled list |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### expense_categories

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `name` | varchar | Unique |
| `category_type` | varchar | Fixed, Variable |
| `is_active` | boolean | Default true |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

Seed suggestions:

- Supplier Material
- Freight / Logistics
- Outsourced Installation
- Rent
- Electricity
- Phone / Internet
- Administrative
- Third-Party Service

### suppliers

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `name` | varchar | Required |
| `contact_name` | varchar | Optional |
| `phone` | varchar | Optional |
| `email` | varchar | Optional |
| `main_category` | varchar | Optional |
| `average_lead_time_days` | integer | Nullable |
| `notes` | text | Optional |
| `is_active` | boolean | Default true |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### payables

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `supplier_id` | uuid | FK -> suppliers.id, nullable |
| `order_id` | uuid | FK -> orders.id, nullable |
| `expense_category_id` | uuid | FK -> expense_categories.id |
| `description` | varchar | Required |
| `amount` | decimal(14,2) | Required |
| `due_date` | date | Required |
| `paid_at` | timestamp | Nullable |
| `payment_method` | varchar | Nullable |
| `status` | varchar | Controlled list |
| `is_fixed_expense` | boolean | Required |
| `created_by_user_id` | uuid | FK -> users.id |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

Rule note:

- Fixed expenses should not require an `order_id`.

### orders

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `order_number` | varchar | Unique, user-facing |
| `quote_id` | uuid | FK -> quotes.id |
| `client_id` | uuid | FK -> clients.id |
| `installation_address_id` | uuid | FK -> client_addresses.id |
| `approved_at` | timestamp | Required |
| `expected_delivery_date` | date | Nullable |
| `status` | varchar | Controlled list |
| `commercial_owner_user_id` | uuid | FK -> users.id, nullable |
| `operations_owner_user_id` | uuid | FK -> users.id, nullable |
| `priority` | varchar | Controlled list |
| `total_amount` | decimal(14,2) | Required |
| `notes` | text | Optional |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

Rule note:

- One active order per quote in phase 1.

### production_orders

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `order_id` | uuid | FK -> orders.id |
| `production_code` | varchar | Optional user-facing number |
| `product_type` | varchar | Controlled list |
| `description` | text | Optional |
| `current_stage` | varchar | Controlled list |
| `status` | varchar | Controlled list |
| `started_at` | timestamp | Nullable |
| `internal_due_date` | date | Nullable |
| `completed_at` | timestamp | Nullable |
| `owner_user_id` | uuid | FK -> users.id, nullable |
| `technical_notes` | text | Optional |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

### agenda_events

| Field | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `client_id` | uuid | FK -> clients.id |
| `order_id` | uuid | FK -> orders.id, nullable |
| `address_id` | uuid | FK -> client_addresses.id |
| `event_type` | varchar | Controlled list |
| `start_at` | timestamp | Required |
| `end_at` | timestamp | Nullable |
| `owner_user_id` | uuid | FK -> users.id, nullable |
| `status` | varchar | Controlled list |
| `notes` | text | Optional |
| `created_at` | timestamp | Required |
| `updated_at` | timestamp | Required |

## Supporting Tables

### documents

Suggested fields:

- `id`
- `entity_type`
- `entity_id`
- `file_name`
- `storage_path`
- `mime_type`
- `uploaded_by_user_id`
- `created_at`

### status_history

Suggested fields:

- `id`
- `entity_type`
- `entity_id`
- `from_status`
- `to_status`
- `changed_by_user_id`
- `change_reason`
- `changed_at`

### notes

Suggested fields:

- `id`
- `entity_type`
- `entity_id`
- `body`
- `created_by_user_id`
- `created_at`

## Relationship Summary

- `users 1 -> many leads`
- `leads 1 -> 0..1 clients`
- `clients 1 -> many client_addresses`
- `clients 1 -> many quotes`
- `leads 1 -> many quotes`
- `quotes 1 -> many quote_items`
- `quotes 1 -> 0..1 payment_terms`
- `payment_terms 1 -> many receivables`
- `clients 1 -> many receivables`
- `expense_categories 1 -> many payables`
- `suppliers 1 -> many payables`
- `quotes 1 -> 0..1 orders`
- `orders 1 -> many production_orders`
- `orders 1 -> many agenda_events`
- `orders 1 -> many receivables`
- `orders 1 -> many payables`

## Frontend Notes

- Controlled fields should power dropdowns, badges, filters, and board columns.
- `quote_items`, `receivables`, and related order data should support nested editing patterns.
- `status_history` and `notes` will help detail pages behave like operational workspaces.
