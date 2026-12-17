---
layout: ../../layouts/Project.astro
title: malaysia-persona-kit
line: "Validate Malaysian synthetic personas before any LLM or pipeline sees them."
repo: https://github.com/jiayuezyn/malaysia-persona-kit
demo: /demos/persona-kit/validator.html
---

## The problem

Generated personas drift: an NRIC whose gender digit contradicts the gender field, a Selangor postcode on a Johor customer, a bank that isn't licensed in Malaysia. Small drifts that quietly poison demo datasets and LLM inputs.

## What it does

`mypersona check data.jsonl` — NRIC format/date/birthplace/gender-parity, postcode↔state, MY phone shapes, BNM bank and name-plausibility checks, targeted verdicts and a distribution report, CI-ready exit codes.

## Design notes

- **Clean-room data**: no bulk datasets embedded — public-knowledge mappings only; provenance + licence notes in `docs/SOURCES.md`.
- **Failure modes as fixtures**: the bad-persona file documents every check.
- **Name checks are warning-only** — never a demographic verdict.
