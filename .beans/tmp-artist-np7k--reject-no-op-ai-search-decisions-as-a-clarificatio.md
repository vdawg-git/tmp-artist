---
# tmp-artist-np7k
title: Reject no-op AI search decisions as a clarification
status: completed
type: bug
priority: high
tags:
    - ready-for-agent
    - bug
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:17:14Z
parent: tmp-artist-mg0r
blocked_by:
    - tmp-artist-2iju
---

Own src/server/ai-search.ts post-validation decision logic. A model may still emit update identical to current visible criteria for gibberish; do not render success/count for no-op as if search changed. Convert only validated no-change proposals into a short German clarification with helpful event-description invitation, preserving truthful requestedCity and unavailable-city paths, unchanged URL and existing error semantics. Do not alter contracts/server wrapper. No new tests, but run existing checks.
