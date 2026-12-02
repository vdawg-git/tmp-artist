---
# tmp-artist-epps
title: Give desktop assistant a wider column
status: completed
type: feature
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:22:23Z
parent: tmp-artist-mg0r
blocked_by:
    - tmp-artist-jkgm
---

Own src/routes/index.tsx. Current md:w-[min(35%,390px)] gives chat cards too little space. Widen desktop assistant to a bounded ~50%/520px with responsive catalogue min-width and smooth transition; keep mobile fullscreen Sheet, URL search, result focus and snapshot show-all behavior. No tests added.
