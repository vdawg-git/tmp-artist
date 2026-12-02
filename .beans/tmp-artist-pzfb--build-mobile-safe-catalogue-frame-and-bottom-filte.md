---
# tmp-artist-pzfb
title: Build mobile-safe catalogue frame and bottom filter sheet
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
    - tmp-artist-bwbg
---

Own src/features/artist-listing/artist-listing.tsx and src/routes/index.tsx route UI only. Match screenshot /tmp/pi-clipboard-44235bdb-d65b-4325-b316-3d38ffb64fb0.png: brand header, hero eyebrow/example count, serif title, aligned search+assistant, compact filter count, active chips, consistent mobile gutters. Replace mobile right-side filters with existing Sheet side=bottom: fixed header/footer, independently scrollable body, result count and safe-area. Animate desktop chat reveal with CSS. Route owns onShowAllMatches (close chat, reveal/scroll/focus result heading) and onReturnToCatalog (close detail/chat, reveal list) callbacks; coordinate props. Preserve URL loader/criteria and current backend edits. No new tests.

Integration refinement: route onShowAllMatches receives SearchCriteria from selected chat turn, navigates URL to that snapshot, then closes chat/focuses results; keep manual change provenance coherent.
