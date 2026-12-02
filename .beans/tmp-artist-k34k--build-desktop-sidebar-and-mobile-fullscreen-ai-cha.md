---
# tmp-artist-k34k
title: Build desktop sidebar and mobile fullscreen AI chat
status: completed
type: feature
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:39:04Z
updated_at: 2026-12-02T11:10:53Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-xfvg
    - tmp-artist-4urq
    - tmp-artist-ul15
    - tmp-artist-j8t4
---

Context: docs/specs/artist-discovery.md and src/server/wrapper/ai-search.ts. Use local state in src/features/artist-chat/ for transcript/open state; integrate with the route-owned URL/search API without inventing a second search engine. Desktop chat is a right column while results remain usable; mobile is a fullscreen shadcn Sheet with bottom-anchored composer and “Alle Ergebnisse ansehen”. Reuse existing shadcn Message/Bubble/MessageScroller/Skeleton and shared ArtistCard for up to 3 actual catalogue matches; examples, pending, applied-criteria explanation, success marker, zero state, clarification, safe retryable error. On successful decision update URL immediately, fetch same app catalogue results, retain card snapshot per turn; manual edits append quiet chat events. Protect against stale AI/search responses after newer requests or manual edits; current URL wins. On unavailable-city or failure leave ALL filters untouched. No new tests. Verify typecheck/lint/build and manual desktop/mobile keyboard/retry flows.


Independent feature-component seam: export ArtistChat from src/features/artist-chat/artist-chat.tsx. Props: {criteria: SearchCriteria; manualChanges: AiSearchRequest["manualChanges"]; open: boolean; onOpenChange(open: boolean): void; onApplyCriteria(criteria: SearchCriteria): void | Promise<void>; onOpenArtist(artist: Artist): void}. Own only src/features/artist-chat/*; listing agent wires this component in src/routes/index.tsx. Keep the ArtistChat component itself mounted even when closed so local transcript persists. Server searchArtists({data: criteria}) returns Artist[]: count is .length, preview is .slice(0,3). Preserve atomic unavailable-city behavior and reject stale responses. Use the existing shadcn Message/Bubble/MessageScroller/Sheet/Button/Textarea primitives as appropriate and inspect local exports.


Implemented src/features/artist-chat/artist-chat.tsx with local transcript, desktop sidebar, mobile fullscreen Sheet, shadcn Message/Bubble/MessageScroller, shared cards, server-only AI call through validated wrapper, URL callback, result snapshots, manual-change markers and stale guards. Typecheck/build/scoped lint/Prettier pass; live OpenAI and browser flows not yet exercised; listing integration and manual QA remain.
