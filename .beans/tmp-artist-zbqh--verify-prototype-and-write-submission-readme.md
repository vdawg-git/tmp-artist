---
# tmp-artist-zbqh
title: Verify prototype and write submission README
status: in-progress
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:39:04Z
updated_at: 2026-12-02T11:24:00Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-k34k
    - tmp-artist-hy0v
---

Context: docs/specs/artist-discovery.md. After UI integration, run typecheck, lint, build and manually inspect desktop/mobile listing, deep-link reload, filters, cards/details, chat pending/success/zero/clarification/error, stale-response behavior and keyboard focus. Do not write new tests (user explicitly chose prototype speed). Replace starter README copy with Bun setup/seed, server-only AI model+key config, design decisions and omissions, Unsplash attribution, known limitations and unresolved overview-page interpretation; do not include credentials. Ensure source and downloaded public images are tracked in deliverable and commit only with user permission. Overview-page meaning remains blocked by human ticket tmp-artist-hy0v; report honestly.


QA split into disjoint file ownership: one agent handles README and HTTP/browser smoke; one agent fixes manual-change provenance in src/features/artist-chat/artist-chat.tsx. Parent independently reviews integration, typecheck/build/lint and reports external lint baseline. No new tests.


QA status: README replaced with German submission guide; Bun preview HTTP 200 on home, Hamburg/Indie deep link, Bremen zero-match and local image; 12 local image assets tracked. Manual-change provenance fixed so only edits since last successful AI update are sent; synchronous in-flight ref closes double-submit race. Parent reran typecheck/build, scoped source lint (0 errors, 2 benign search-code warnings), targeted Prettier and beans check: pass. Full repo lint still fails with 83 errors/85 warnings in untouched UI/demo primitives; no broad churn performed. No new tests. Still outstanding: visual browser desktop/mobile check (no browser available here), live OpenAI smoke, full repo lint remediation outside this prototype scope, and human overview-page interpretation (tmp-artist-hy0v). Ticket remains in-progress rather than asserting unverified checks passed.
