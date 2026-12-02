---
# tmp-artist-4urq
title: Implement server-side OpenAI search interpreter
status: completed
type: feature
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:39:04Z
updated_at: 2026-12-02T10:38:10Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-e915
    - tmp-artist-ov1f
---

Context: docs/specs/artist-discovery.md. Implement TanStack AI/OpenAI calls behind src/server/wrapper/ createServerFn; provider and secrets stay in src/server/. Read OPENAI_API_KEY and OPENAI_MODEL from server env. Obtain allowed city and genre values from the seeded DB; constrain model tool arguments or structured output to that vocabulary AND validate the final output server-side. Return visible criteria or a clarifying question with a short explanation, using current/previous URL state and bounded manual-change provenance for contextual refinements. Catalogue filtering, counts and cards remain app-owned. Done when fresh vs follow-up requests, manual edits, malformed output, clarification, absent key/model and provider failure are covered by mocked tests; no secrets or unvalidated model values cross into URL updates.


## Approved implementation choice — 2026-12-02
Use non-streaming TanStack AI chat({ outputSchema }) with OpenAI adapter, dynamic DB-facet-constrained cities/genres and independent server revalidation. Build a thin POST createServerFn under src/server/wrapper and server-only implementation under src/server; no provider import or key outside server. Config: OPENAI_API_KEY and OPENAI_MODEL. The model proposes criteria only; app runs existing artist search and supplies count/cards. Unknown catalogue city is a distinct, atomic no-update result. Never claim an arbitrary city is unreal. AI failures yield safe retryable error and preserve URL; concurrent request staleness is guarded in client integration ticket.


## Implementation outcome
`src/server/ai-search.ts` uses TanStack AI/OpenAI structured output with DB-derived facet constraints; `src/server/wrapper/ai-search.ts` exposes validated POST. `.env.example` documents server-only key/model. Focused AI tests (17), typecheck, targeted lint and build pass. No live OpenAI smoke call yet. Verification ticket tmp-artist-ul15 should adversarially check model omission of requestedCity and strict output-schema behavior before calling this production-safe.
