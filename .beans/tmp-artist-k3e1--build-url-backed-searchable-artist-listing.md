---
# tmp-artist-k3e1
title: Build URL-backed searchable artist listing
status: completed
type: feature
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:39:04Z
updated_at: 2026-12-02T11:18:51Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-j8t4
    - tmp-artist-xfvg
---

Context: docs/specs/artist-discovery.md. Own src/routes/index.tsx and listing-only feature components. Compose URL codec from tmp-artist-j8t4, shared ArtistCard/Detail from tmp-artist-xfvg, searchArtists/getAvailableArtistFacets wrappers. German responsive grid; live text search covers name/genre/city/description via backend, genre multiselect OR, city/lineup filters, clear-all/reset, result count and meaningful empty state. Desktop controls above grid and AI-open action; mobile text search + AI action stay visible, other controls live in shadcn Sheet with active chips. URL is sole search state: pasting/reloading a link restores filters/results. No global store and no new tests. Verify typecheck/lint/build and manual desktop/mobile URL/keyboard smoke.


Integration seam: import ArtistChat from src/features/artist-chat/artist-chat.tsx (concurrent agent owns it), pass {criteria, manualChanges, open, onOpenChange, onApplyCriteria, onOpenArtist}. Keep component mounted even when closed. Own manualChanges in route local state, recording only manual filter edits, never AI updates; cap to 20 for request contract. Shared ArtistDetail stays at route level so card clicks from list and chat return to origin. Existing server searchArtists({data:criteria}) returns Artist[] (not a paginated object). Do not silently drop unsupported city values from pasted URLs into all-artist results.


Built src/routes/index.tsx and src/features/artist-listing/artist-listing.tsx; URL loader, responsive German filters/grid, AI integration, shared card/detail, manual change recording. Typecheck/build/scoped lint/Prettier and Bun-runtime SSR smoke pass; visual browser review and final QA pending. Use bun --bun run dev (plain bun run dev lacks bun:sqlite in this environment).
