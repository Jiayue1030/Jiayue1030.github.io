---
layout: ../../layouts/Project.astro
title: compass
line: "An information-gathering agent that finds rooms to rent — custom expectations in, ranked listings with rail commute times out."
repo: https://github.com/Jiayue1030/compass
---

## The problem

Finding a room near a specific MRT station with requirements like "own bathroom, metered electric, walking distance" means opening 8 listing sites, cross-checking commute times by hand, and guessing which posts are scams. An LLM asked to "find me a room" improvises the same checks differently every time — the answers don't compare.

## What it does

One HTTP call takes free-text requirements plus a location anchor and returns ranked, commute-checked, scam-checked listings — every card carries a real link. The agent that drives it handles logins and bot walls with its own browser; Compass handles the part that must be deterministic: parsing (Manglish OK), matching, rail-commute math (Overpass + OSRM + transfer graph), and scam heuristics.

## Design notes

- **Agent-driven, not agent-trapped** — installable skill (`agent-skill/compass/SKILL.md`) so any coding agent drives it; decomposed endpoints when the agent fetches pages itself.
- **Site scrapers off by default** — generic web search is the default path; personal use, terms respected (mudah is never scraped: ToS).
- **No fabricated listings** — thin results are reported thin; every card has a real `sourceUrl`.
- **Search-backend failover** — SearXNG → DuckDuckGo → Bing with per-backend cooldown; a bot-wall on one engine doesn't starve the gather.
- **Evidence over vibes** — 9-scenario system test suite (`tests/system-test/`) runs the owner's real requirements through the live pipeline; report HTML with screenshots committed.
