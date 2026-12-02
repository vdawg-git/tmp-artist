---
# tmp-artist-m380
title: Restore v0 card rhythm, transparent chips and compact carousel treatment
status: completed
type: feature
priority: high
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:17:15Z
parent: tmp-artist-mg0r
---

Own src/components/artist/artist-card.tsx, optionally docs/design-system.md. Follow /tmp/v0-artists/components/artist-discovery/artist-card.tsx and corresponding app/globals.css card proportions: image aspect ~1.5, editorial name and small summary, genre row then compact facts. Remove Symbolfoto overlays on all cards; maintain truthful accessible image alt. Genre badges no filled background, with restrained border. Compact variant truly smaller type/padding, no city (city comes from search filter), may retain lineup; no card/arrow/image hover animation in carousel. Preserve single focusable button and existing artist.cities contract. No new tests.
