---
# tmp-artist-ov1f
title: Specify and validate AI search decision contract
status: completed
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T10:21:28Z
updated_at: 2026-12-02T10:29:34Z
parent: tmp-artist-4urq
---

Create client-safe request/decision wire schemas and pure normalization/finalization helpers for a stateless artist-search interpreter, rooted in existing src/contracts/artist.ts. Three results: complete visible SearchCriteria update, clarification, unavailable catalogue city; no partial apply. Validate bounded utterance, current/previous URL criteria and manual-change provenance; revalidate model output against DB facet vocabulary on server. Unsupported city paired with any other criteria preserves all current filters. Handle empty facets. No TanStack AI provider work or UI. Add focused tests for invalid city/genre, follow-up context, atomic unavailable city, malformed output. See docs/specs/artist-discovery.md and approved human ticket tmp-artist-7t72.


## Implemented
`src/contracts/ai-search.ts` defines bounded request/decision wire schemas; `src/server/ai-search-decision.ts` finalizes decisions against DB facet vocabulary with atomic unavailable-city semantics; nine focused tests pass and targeted typecheck succeeds. Provider call and endpoint remain in tmp-artist-4urq.
