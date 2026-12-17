---
layout: ../../layouts/Project.astro
title: compass
line: "An information-gathering agent that finds rooms to rent — custom expectations in, ranked listings with rail commute times out."
repo: https://github.com/jiayuezyn/compass
demo: /demos/compass/one-shot.html
---

## The problem

"Room near Bukit Bintang MRT, own bathroom, RM800 max" means opening 8 listing sites, hand-checking commute times, and guessing which posts are scams. An LLM improvising those checks gives a different answer to the same room every time.

## What it does

One HTTP call takes free-text expectations plus a location anchor and returns ranked, commute-checked, scam-checked listings — every card links to the real listing. The driving agent handles logins and bot walls with its own browser; Compass owns the deterministic part.

## Design notes

- **Agent-driven, not agent-trapped** — installable skill, decomposed endpoints for when the agent fetches pages itself.
- **Site scrapers off by default** — generic web search first; mudah is never scraped (ToS); search-backend failover (SearXNG → DDG → Bing).
- **No fabricated listings** — thin results are reported thin; the real-listing gate rejects aggregate pages on both gather paths.
- **9-scenario system test** runs the owner's real requirements through the live pipeline; report committed with screenshots.
