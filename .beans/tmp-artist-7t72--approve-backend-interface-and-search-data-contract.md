---
# tmp-artist-7t72
title: Approve backend interface and search data contracts
status: completed
type: task
priority: normal
tags:
    - ready-for-human
    - enhancement
created_at: 2026-12-02T09:39:20Z
updated_at: 2026-12-02T10:21:28Z
parent: tmp-artist-5c9n
---

Human decision before implementation: review a proposed server boundary, request/response types, search-parameter contract, catalogue shape, validation and error semantics. Agree on the interface first; then agents build the catalogue/search contract and backend interpreter against it. Context: docs/specs/artist-discovery.md. Done when the agreed interface is documented here or linked in the spec and the backend implementation tickets can proceed without guessing.


## Approved backend contract — 2026-12-02
The user approved a stateless TanStack AI/OpenAI interpreter that proposes only the visible URL-backed SearchCriteria; database-owned artist search returns cards and counts. Use the DB facets for allowed city/genre values, constrained structured output plus server validation, clarification for underspecified requests, and a distinct catalogue-unavailable-city result. Fresh searches replace criteria; contextual follow-ups refine current URL state, with previous AI state and bounded manual-change provenance. For an unavailable city (e.g. Indie aus Dresden) reject the ENTIRE proposal: preserve all current URL filters, even supported genre clauses. No geographic reality claims beyond curated catalogue cities; no secret, hidden ID, or invented artist.
