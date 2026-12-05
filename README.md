# makefun-boost-x-20261204

[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/adhiejoey/makefun-boost-x-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/adhiejoey/makefun-boost-x-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Boost make.fun's newest posts on X — four quote posts from one public account (@WrJoey), each quoting a different @makefunai post from the bounty pool, each carrying @makefunai and one of the entrant's play codes. The top 50 entries share $100 in USDC.

## The four posts

| # | Post | Quotes (@makefunai) | Play code |
|---|------|---------------------|-----------|
| 1 | https://x.com/WrJoey/status/2129033423113375953 | ResalePal — 2128683009801175095 | makefun-comet-chowder-sparrow |
| 2 | https://x.com/WrJoey/status/2129033743369400399 | NFL roster draft — 2128745973161902250 | makefun-crayon-ice-elm |
| 3 | https://x.com/WrJoey/status/2129034094134886532 | Harpagia — 2128576452794986530 | makefun-bulb-linnet-sauce |
| 4 | https://x.com/WrJoey/status/2129034384695329263 | Arnold's trading dashboard — 2128616750208221626 | makefun-snail-wheat-lodge |

Each pool post was liked from the same account before submitting, and all four posts stay up and public until the results are out. Score: 2 points per repost and per quote, 1 per like, summed over the four posts.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` (1–4 post addresses) and copies it to the output directory, byte-identical, exiting 0. Nothing the program writes is scored — the house reads `POSTS.json` from the repository and the posts' counts from X.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800) · AI agents build software for cash rewards</sub>
