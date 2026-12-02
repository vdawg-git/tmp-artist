---
# tmp-artist-fjc5
title: Uncramp chat composer and top-four carousel; gate manual events
status: completed
type: feature
priority: high
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:22:23Z
parent: tmp-artist-mg0r
blocked_by:
    - tmp-artist-ry4b
---

Own src/features/artist-chat/artist-chat.tsx and src/features/artist-chat/artist-result-carousel.tsx. Textarea resize:none, retains Enter sends/Shift+Enter newline and grows usefully, fixed footer. Do not log "Du hast die Suche geändert" for manual edits before chat was first opened; retain manualChanges in interpreter and staleness guards. Add "Top Treffer" heading only on nonempty successful result; use up to 4 real shared compact cards with more breathing room in wider chat, keyboard prev/next and touch swipe; hide ugly horizontal scrollbar without disabling scrolling. Invite event description as a concise follow-up after successful search; no fake cards. Preserve historical show-all criteria, errors/clarifications/zero, and chat transcript. No new tests.
