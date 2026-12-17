---
layout: ../../layouts/Project.astro
title: vertebra
line: "The backbone for modular backends: events, actions, audit and channels, built for AI agents to drive safely."
repo: https://github.com/jiayuezyn/vertebra
demo: /demos/vertebra/playground.html
---

## The problem

Teams "build, build, build" and only later discover five places change the same row. Then an AI agent joins the team and finds every one of those five paths.

## What it does

Five packages: **core** (modules declare states/transitions, events carry IDs only, emitted transactionally via outbox), **actions** (one registry: permission → dry-run → approval → run → audit), **rules** (when/if/do worker with idempotency keys, atomic claim, per-step checkpoints, waiting-as-state), **audit** (append-only, PII-masked), **channels** (alert-never-block subscribers).

## Design notes

- **IDs-only is structural**: the event payload has no field for names, emails or money — free text in `fields` cannot reach it (tested).
- **Agents are callers, not a side door**: `toolsFor()` generates the agent's tool list filtered by the bound user's permissions.
- **Tests caught 4 real design bugs during the build** — the framework refused its own mistakes first.
