---
layout: ../../layouts/Project.astro
title: team-nudge
line: "Clear asks and autonomy levels for getting work done through a team — from chat evidence, never sent automatically."
repo: https://github.com/jiayuezyn/team-nudge
demo: /demos/team-nudge/relationship-graph.html
---

## The problem

A lead without the title spends more time deciding *who* should take a task and *how to ask* than doing the work. The evidence is already in the chats — unread.

## What it does

Ingest WhatsApp/Slack/CSV + SOPs/JDs → profile each person (every claim cites a dated message) → relationship graph → assignment table with backups → drafts of the asks. You decide and send.

## Design notes

- **Pushback classified three ways**: valid (reason cited — act on it), noise (sarcasm — friction), validation loops (process gap — fix the template).
- **Overload flags carry the JD gap**: "escalate within 24h, hand off patch work" quoted against 52% after-hours behaviour.
- **`--mask` removes every name** — including quoted lowercase ones ("grace's corrected names" → "P3's corrected names"), a bug the scenario corpus itself caught.
