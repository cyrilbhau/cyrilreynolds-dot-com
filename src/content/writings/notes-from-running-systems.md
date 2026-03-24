---
title: Notes From Running Real Systems
summary: Practical lessons from deploying software where reliability matters.
publishedAt: 2026-02-17
tags:
  - engineering
  - operations
  - reliability
readingTime: 7 min read
---

Shipping features is exciting. Keeping them dependable is where trust is won.

A few habits have had outsized leverage in my work:

- Write the runbook before the outage.
- Keep routing architecture simple enough to explain on a whiteboard.
- Favor deterministic deployment paths over clever shortcuts.

Reliability is mostly about reducing surprise.
