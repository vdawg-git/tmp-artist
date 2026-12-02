---
# tmp-artist-j8t4
title: Connect URL search criteria to artist backend
status: completed
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:39:04Z
updated_at: 2026-12-02T11:02:45Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-7t72
    - tmp-artist-e915
---

Context: docs/specs/artist-discovery.md; backend contract src/contracts/artist.ts and server functions in src/server/wrapper/artists.ts. Build a pure frontend-safe URL parse/serialize/normalize codec in src/features/artist-search/ for query, genres[], city, lineup. It must handle invalid/deep-link params, stable round trips and empty criteria; keep URL authoritative and share the same SearchCriteria for listing and AI chat. Do not query DB or touch src/routes/index.tsx; listing agent owns route. No new tests per user instruction. Validate via typecheck/lint/build and manual URL examples. Use local TanStack Router Intent search-params skill, not guessed Router APIs. Source: https://tanstack.com/router/latest/docs/framework/react/guide/search-params.


Implemented client-safe URL parse/normalize/serialize in src/features/artist-search/search-parameters.ts; agent reports typecheck/build pass and scoped lint pass. No tests added. Manual URL round-trip checked; full lint currently intersects unrelated concurrent changes and will be rechecked in final QA.
