---
# tmp-artist-ag7c
title: Verify screenshot corrections and chat race end to end
status: in-progress
type: task
priority: high
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:40:41Z
parent: tmp-artist-mg0r
blocked_by:
    - tmp-artist-epps
    - tmp-artist-wnif
    - tmp-artist-fjc5
    - tmp-artist-kjpc
    - tmp-artist-np7k
---

Parent integration review: verify Select labels and clearing, no demo/photo overlays, v0 card rhythm, unfilled chips, compact no-city/no-hover, wider chat and top results, Enter/Shift+Enter and textarea no resize icon, no manual events before first chat, clarification for unusable/no-op requests, and legitimate stale guard vs false discard. Run scoped lint/Prettier, typecheck, build, existing tests and Bun SSR smoke; do not add tests or access secrets. Browser visual/live AI checks only if actually available; report unrelated full lint debt and open overview-page decision separately.

Parent verification: 8 pre-existing Bun tests pass, tsc, build, scoped ESLint/Prettier, git diff whitespace, Beans check pass. Bun preview HTTP 200 home, Hamburg and Reykjavik; rendered HTML contains Alle Städte and Alle Besetzungen, neither __all__ nor Fiktive Beispiel-Acts. No browser visual or live OpenAI test available; stale screenshot exact event timing not captured, requires user retry/trace before race bug can be signed off. Full lint historically fails in unrelated UI primitives.

Composer follow-up (user screenshot c7226341): raw textarea measured scrollHeight while desktop chat width animated; initial height oversized until first draft keystroke. Replaced with official shadcn base-luma Textarea using native field-sizing:content; removed JS height effect and initial inline sizing. Bun render confirms min-h-10/max-h-28 override, production CSS contains field-sizing:content; scoped `bun lint --fix` and Prettier, typecheck, eight existing tests, build passed. Visual browser check still pending.
