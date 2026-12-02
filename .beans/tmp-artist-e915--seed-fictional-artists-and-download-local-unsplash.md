---
# tmp-artist-e915
title: Seed fictional artists and download local Unsplash images
status: completed
type: task
priority: normal
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T09:58:40Z
updated_at: 2026-12-02T10:20:32Z
parent: tmp-artist-5c9n
blocked_by:
    - tmp-artist-f9u7
---

Context: docs/specs/artist-discovery.md. After backend schema is in place, create artists.json with 10–15 fictional artists (varied array genres/cities/lineups), stable IDs, short and full descriptions, image-source URLs/attribution. Write a Bun seed script that downloads Unsplash images into public/ when absent, does not re-download existing files, and idempotently seeds SQLite via Drizzle. Keep pictured real people from being presented as the fictional artists; use performance/atmosphere imagery. Test double-run and partial preexisting assets; document how to run it. Do not edit frontend/chat.


## Implementation outcome
`artists.json` now contains 12 fictional artists with Unsplash provenance; the seed command validates records, fetches missing local JPEGs, applies migration, transactionally upserts, and is repeatable offline. The seed tests pass and all 12 local files are present. Current worktree also contains concurrent project refactors; verify their changes independently in final QA. At verification time `bun run test` ran four seed tests; the earlier six backend tests were not in the current test inventory.
