---
# tmp-artist-xfvg
title: Build shadcn design tokens, shared cards and artist detail
status: completed
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:39:04Z
updated_at: 2026-12-02T11:05:03Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-e915
---

Context: docs/specs/artist-discovery.md. Own src/styles.css, src/components/artist/* and any newly installed missing shadcn Base UI primitives; do not touch src/routes/index.tsx or URL codec. Create a warm off-white/dark-ink/vivid-accent editorial light theme with concise design token documentation; one reusable ArtistCard shows local image, name, genre badges, city, lineup, short description and accessible open action. ArtistDetail takes an Artist and an open/close interface: desktop Dialog, mobile full-height Sheet with return to originating surface; no booking fiction. Prefer existing shadcn Card/Badge/Button/Sheet and install missing Dialog via bunx shadcn if needed, matching components.json style base-luma; do not overwrite installed primitives. A tiny design-system reference is welcome in docs, not a second dashboard. No new tests. Validate typecheck/lint/build and keyboard/focus behavior manually. Official component index https://ui.shadcn.com/docs/components and Dialog https://ui.shadcn.com/docs/components/base/dialog.


Delivered warm design tokens and German root metadata; shared ArtistCard and responsive ArtistDetail (desktop Base UI Dialog, mobile Sheet), docs/design-system.md. Typecheck/build and focused lint pass, no new tests. Full lint still sees unrelated errors in existing UI primitives; final QA to revisit.
