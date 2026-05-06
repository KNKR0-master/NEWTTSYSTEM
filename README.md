# TT Home Custom System

This repository contains the planning, benchmark direction, and implementation foundation for the TT Home business platform.

## Current Structure

- `backend` contains the Clean Architecture API foundation
- `web` contains the frontend application foundation
- planning and benchmark documents are currently stored at the repository root

## Current Environment

The local environment is now able to build and run the current foundation:

- `.NET SDK`
- `Node.js / npm`

The current limitation is not tooling anymore. The main limitation is product maturity: persistence is still in-memory and the product is still in the stabilization and benchmark phase.

## Intended Stack

- Backend: ASP.NET Core Web API
- Architecture: Clean Architecture
- Frontend: React + TypeScript
- Database: PostgreSQL

## Project Roadmap

### Phase 1

Finish stabilization, benchmarking, and replication of the relevant Kentro and STTSISTEMAS behaviors.

Main goal:
- a working operational backbone with no decorative buttons and benchmark-backed workflows

### Phase 2

Define the final layout before external API integrations.

Main goal:
- lock the final screen architecture, navigation, and layout decisions for future integration entry points such as Google Calendar, Gmail, Trello, and related tools

### Phase 3

Define and execute the final layout.

Main goal:
- implement the approved layout and interaction model across the operational backbone

### Phase 4

Integrate agents and exclusive features.

Main goal:
- add agent-driven workflows, orchestration, and other exclusive capabilities after the core product and layout are stable

## First Implementation Focus

- stabilize the operational backbone
- reach benchmark-backed parity for the relevant Kentro and STTSISTEMAS behaviors
- tighten dashboard, leads, clients, quotes, finance, orders, production, agenda, and tasks
- only after that, move into final layout definition and external integrations
