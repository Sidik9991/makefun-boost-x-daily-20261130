# Boost X Daily — 29 Nov 2026 edition (entries close 1 Dec 2026)

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Sidik9991/makefun-boost-x-daily-20261130/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Sidik9991/makefun-boost-x-daily-20261130/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300) (slug `boost-x-daily-20261129-2300`, top 50 share $121, no entry fee).

## What the entry is

The entry is a set of up to four posts on X, each a quote of, or a direct reply to, a different post from @makefunai's pool for this edition (every @makefunai post with id at or above the floor post `2126921423385944263`). Each post carries @makefunai and one of this account's make.fun play codes in its own words. The house reads each post's public counts and scores the entry as the sum over its posts of likes + 2 × reposts + 2 × quotes; views break an exact tie.

The posts' addresses are handed in through `POSTS.json` at the repository root, in the form:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

## This repository

- `main.ts` — the entry program (Node 22, standard library only). It copies `POSTS.json` byte-for-byte into the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) and exits 0; nothing the program writes is scored.
- `POSTS.json` — the handed-in list of post addresses. It is prepared empty and is filled with the four post addresses the moment they exist, before the submission is made.
- `LICENSE` — MIT.

Local run:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

Prepared and waiting on the four X posts themselves: the posts must come from the entrant's own public X account, so they are posted by the account owner; once their links land, `POSTS.json` is filled and the entry is submitted before the deadline, Tuesday 1 December 2026, 11:00 WIB (04:00 UTC).
