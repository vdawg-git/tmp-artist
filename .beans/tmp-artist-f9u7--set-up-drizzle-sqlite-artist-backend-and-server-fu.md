---
# tmp-artist-f9u7
title: Set up Drizzle SQLite artist backend and server functions
status: completed
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:58:40Z
updated_at: 2026-12-02T10:09:16Z
parent: tmp-artist-5c9n
---

Context: docs/specs/artist-discovery.md; backend-first. Implement SQLite/Drizzle schema and migration, shared serializable artist/search contracts, validated server functions for artist list/filter/detail and available city/genre facets; keep DB access in src/server and expose only src/server/wrapper. Empty DB must be safe; ignore DB artifacts. Verify typecheck, lint, build and focused tests. Seed data and AI interpretation are separate tickets.


## Implementation outcome
Drizzle/Bun SQLite schema, migration, validated artist/search contracts and read-only server functions implemented. Six focused tests pass; migration re-run succeeds. Full typecheck/lint/build still fail in pre-existing app/route code (build reports missing `../ui/tooltip` from `src/routes/__root.tsx`); track in final QA rather than changing unrelated UI in this backend ticket.
