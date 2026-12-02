---
# tmp-artist-kjpc
title: Fix false chat stale-response after submitting a message
status: in-progress
type: bug
priority: critical
tags:
    - ready-for-agent
    - bug
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:22:23Z
parent: tmp-artist-mg0r
blocked_by:
    - tmp-artist-ry4b
---

Own src/features/artist-chat/artist-chat.tsx (same chat agent as carousel task), coordinate src/routes/index.tsx or listing only through parent if diagnosis demands cross-owner edit. Using diagnostic evidence, fix spurious invalidation after a new utterance such as "also techno" while still discarding responses after genuine later manual edits/newer requests. Re-run the exact minimal reproduction/red-capable feedback loop; if no reproduction, report uncertainty instead of claiming proven fix. Do not blanket-disable stale guard or fabricate success. No new tests.

Mitigation implemented: chat captures live route intent + revision before send and discards only later edit revisions; route syncs manual edits before nav. Parent further flushes pending search-query debounce on input blur / assistant-open, cancels stale timers on external URL changes, so pre-send drafts cannot become post-send edits in ordinary focus flow. Exact user screenshot was NOT reproduced red-to-green (no browser/timing trace); keep open pending user verification, preserve legitimate post-send stale guard.
