---
layout: ../../layouts/Project.astro
title: dobby-log
line: A work diary your coding agent writes for you, plus a dashboard and weekly growth suggestions.
repo: https://github.com/Jiayue1030/dobby-log
demo: /demos/dobby-log/dobby-viewer.html
---

## The problem

Coding agents do a lot of work in a day, and by Friday nobody remembers what was done, why, or what is still open.

## What it does

After each real piece of work, the agent runs one shell command and appends a short entry: **what** changed, **why**, and what comes **next**. A dashboard is built from those entries, and a weekly digest points out loops and open threads.

```sh
sh scripts/dlog "Fix login redirect" --status done \
  --what "guard added" --why "callers unified" --next "watch errors" --agent me --rebuild
```

## Try it

The demo above runs on made-up data. To run it yourself:

```sh
git clone https://github.com/Jiayue1030/dobby-log && cd dobby-log
sh scripts/dlog init --demo
open dashboard/dobby-viewer.html
```

## Why I built this

<!-- TODO: two or three sentences in your own words. -->
