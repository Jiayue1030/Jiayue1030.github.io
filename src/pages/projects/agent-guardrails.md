---
layout: ../../layouts/Project.astro
title: agent-guardrails
line: "Skills and a diff gate that stop coding agents writing spaghetti."
repo: https://github.com/jiayuezyn/agent-guardrails
demo: /demos/guardrails/diff-gate-demo.html
---

## The problem

A plan says 3 files, the diff shows 9. New `utils/` next to an existing helper that does 80% of it. `console.log` left in a payment flow. The agent apologises and does it again tomorrow.

## What it does

Five skills enforce the gates: **dev-gate** (PLAN → APPROVE → EXECUTE → TEST → INFORM → COMMIT, with a scope-locked file list and `search-before-create` proof), **plan-first-sop** (use-case + data-flow tables before code), **guardrails-template** (concept → owning module table for your repo), **kiss-review** (non-technical-user flow walk), **convince-me** (verify-first stress-test). `diff-gate.sh` fails any commit carrying debug leftovers, secret-shaped strings or out-of-scope files.

## Design notes

- The gate runs on the staged diff only: added lines, not context.
- The scenario fixture repo (in CI) plants a `console.log`, a fake apiKey, a `TODO` and an out-of-scope file — the gate must catch all four or CI fails.
- Guardrails after the spaghetti is 10× the work: run `guardrails-template` first.
