---
# tmp-artist-mq0p
title: Make artist detail elegant and scroll-safe at short heights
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
    - tmp-artist-rzq4
---

Own src/components/artist/artist-detail.tsx ONLY. Reference stacked editorial title, wide image, symbol-photo note, genre/fact and bio hierarchy while preserving artist.cities. Desktop dialog scrolls within viewport; mobile full-height Sheet with fixed header, min-h-0 overflow-y-auto content, bottom-fixed safe-area "Zurück zum Katalog" (new onReturnToCatalog callback supplied by route owner). Ordinary close/Escape return to origin. Bio fully reachable at <=500px height. No new tests.
