---
# tmp-artist-ul15
title: Verify AI interpreter decisions and failure boundaries
status: completed
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T10:21:45Z
updated_at: 2026-12-02T10:47:32Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-4urq
---

After the TanStack AI server interpreter is implemented, run mocked provider tests and a request/response contract review: fresh replacement vs follow-up refinement with manual edits, unknown DB city atomic no-update, unsupported genres, clarification, empty facets, absent env/model, malformed structured output, provider failure, bounded input, no secrets exposed. Verify updated src/server/wrapper endpoint through feasible server-function tests, lint, typecheck, build (report unrelated baseline failures separately). No frontend implementation in this ticket.


## Verification outcome
After hardening, `bun run test`: 24 pass, 0 fail; `bunx tsc --noEmit`: pass; `bun run build`: pass; `bun run lint`: pass with 272 non-fatal warnings. Structured output is schema-constrained to fresh DB facets, then revalidated. An unlisted requestedCity produces an atomic no-update even alongside supported criteria; model-generated counts/cards/explanations cannot be returned. Explanations are derived after canonicalization/deduplication of actual criteria. No live OpenAI smoke call was made. Known limit: a model can omit an unknown city from requestedCity; no free-text classifier can prove it detected every place name. An explicit city selector or independent location resolution is required for a hard guarantee. Chat UI and URL stale-response guard remain in tmp-artist-k34k.
