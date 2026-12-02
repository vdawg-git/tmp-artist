---
# tmp-artist-jkgm
title: Stop leaking __all__ in city and lineup selects; remove demo badge
status: completed
type: bug
priority: high
tags:
    - ready-for-agent
    - bug
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:22:23Z
parent: tmp-artist-mg0r
---

Own src/features/artist-listing/artist-listing.tsx. Base UI v1.9 Select.Value renders raw value unless configured. Replace __all__ sentinel with actual null selection and explicit user label via Select.Value placeholder or items. Alle Städte/Alle Besetzungen must display, remain keyboard/selectable, and clear URL criteria; preserve direct-link unknown city as visible option. Remove "Fiktive Beispiel-Acts" hero badge without dropping genuine sample-data disclosure elsewhere. User screenshot shows raw __all__ in both selects. No new tests.
