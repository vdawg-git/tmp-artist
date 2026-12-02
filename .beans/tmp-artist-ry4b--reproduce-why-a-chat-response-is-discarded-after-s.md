---
# tmp-artist-ry4b
title: Reproduce why a chat response is discarded after send
status: completed
type: bug
priority: critical
tags:
    - ready-for-agent
    - bug
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:11:25Z
parent: tmp-artist-mg0r
---

Read-only diagnostic first: screenshot /tmp/pi-clipboard-e5f76b2d-518c-441f-9463-01209c4f6dc2.png: user sent "also techno" after prior manual edits; response becomes outdated despite no apparent later user edit. Trace src/routes/index.tsx navigation and manual history, listing debounce, chat activeRequest before/after/manual guards. Find tight reproducible command or in-browser event trace if possible; separate proven from inferred. Do not hide warnings or weaken stale-response protection; preserve legitimate user edit wins. No new tests per prior instruction.

Read-only diagnostic completed (agent 31493b1b-e79a-4be): verified stale marker is emitted when active guard sees a changed criteria/manual-history signature; query commits are delayed 350 ms and route navigation can settle asynchronously. Screenshot timing does not prove which earlier edit settled after "also techno". No reliable red-capable browser/CLI repro without timing control and live app; cause remains a ranked inference, not confirmed. Preserve true-stale cancellation. Next implementation must report fix as mitigation unless exact repro is captured, and invite manual verification.
