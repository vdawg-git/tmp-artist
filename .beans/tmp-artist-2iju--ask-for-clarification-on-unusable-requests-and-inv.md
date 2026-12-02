---
# tmp-artist-2iju
title: Ask for clarification on unusable requests and invite event context
status: completed
type: feature
priority: high
tags:
    - ready-for-agent
    - enhancement
created_at: 2026-12-02T13:10:05Z
updated_at: 2026-12-02T13:17:14Z
parent: tmp-artist-mg0r
---

Own src/server/ai-search.ts system prompt only. Current prompt permits no-op updates for utterances like "yolo swah". Instruct model to choose kind=clarification when message lacks a usable musical, city, lineup, event or descriptive search constraint; question should ask for specifics or invite an event description for better search. Keep new/follow-up distinction, catalogue facets, atomic unsupported-city, server-only key, schema, and safe explanations. Do not claim guarantee from prompt alone. No new tests.
