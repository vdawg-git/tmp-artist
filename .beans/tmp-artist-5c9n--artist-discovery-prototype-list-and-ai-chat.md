---
# tmp-artist-5c9n
title: 'Artist discovery prototype: list and AI chat'
status: todo
type: epic
priority: normal
tags:
    - needs-triage
    - enhancement
created_at: 2026-12-02T09:38:34Z
updated_at: 2026-12-02T10:57:12Z
---

Implementation map for docs/specs/artist-discovery.md. Child tickets carry bounded build work; the overview-page interpretation remains a human decision. Do not claim the brief is fully satisfied until that question is resolved.


## Frontend delivery plan — 2026-12-02
Use the seeded SQLite catalogue and validated AI interpreter; URL search parameters remain authoritative. Parallel foundations: (A) URL criteria codec and server-backed search seam (tmp-artist-j8t4) and (B) warm editorial shadcn/Base UI tokens, reusable ArtistCard, responsive artist detail, local image display (tmp-artist-xfvg). Then build responsive listing in tmp-artist-k3e1, then AI sidebar/fullscreen chat in tmp-artist-k34k, then manual desktop/mobile smoke, docs and handoff in tmp-artist-zbqh. Use existing Card, Badge, Button, Input, Select, Checkbox, Sheet, Skeleton, Message, Bubble, MessageScroller; install missing Base UI Dialog/Empty/Textarea only if needed via bunx shadcn, with care not to overwrite existing primitives. Official reference: https://ui.shadcn.com/docs/components and https://ui.shadcn.com/docs/components/base/message-scroller. No new automated tests in this fast prototype phase; run typecheck/lint/build and manual interaction checks. Agent file ownership: URL codec in src/features/artist-search; design/card/detail in src/components/artist and src/styles.css; listing owns src/routes/index.tsx; chat in src/features/artist-chat, integrated by listing agent or final integrator. Existing Q20 overview-page meaning remains unresolved; do not add a dashboard by guess. Hard guarantee on arbitrary unsupported locations requires explicit city selection or independent place resolution.
