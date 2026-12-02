---
# tmp-artist-nm3n
title: Show up to four real artist cards in accessible chat carousel
status: completed
type: feature
priority: high
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T12:40:15Z
updated_at: 2026-12-02T12:47:39Z
parent: tmp-artist-sufu
blocked_by:
    - tmp-artist-0lru
---

Own src/features/artist-chat/artist-chat.tsx plus optional feature-local artist-result-carousel.tsx. Each successful snapshotted AI turn displays horizontal scroll-snap carousel of <=4 compact shared ArtistCards sourced from real result snapshot, with keyboard accessible navigation and touch swipe. Count is full result length; only if >4 render "Alle X Treffer ansehen" button calling onShowAllMatches callback in route (route owner). Preserve zero/retry/clarification cases. No new tests.

Integration refinement: historical turn show-all passes its saved entry.criteria via onShowAllMatches(criteria), not the later/current URL; count and previews remain snapshotted. Route applies those criteria before revealing list.
