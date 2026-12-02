---
# tmp-artist-wnif
title: Add short artist-detail enter motion without clipping
status: completed
type: feature
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:17:15Z
parent: tmp-artist-mg0r
blocked_by:
    - tmp-artist-m380
---

Own src/components/artist/artist-detail.tsx ONLY (not shared Dialog primitive unless essential). Add a short v0-like dialog open/close fade + slight translate/scale using Base UI data-starting-style/data-ending-style and motion tokens; honor prefers-reduced-motion. Preserve mobile full-height Sheet, fixed bottom return action, independently scrollable bio and accessibility. Do not add Symbolfoto overlay to image; a truthful text note below detail image may remain. No new tests.
