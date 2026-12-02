# Boost X Daily — 2026-12-02

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/Cm11w/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/Cm11w/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for make.fun's Boost X Daily bounty (edition 20261202-0600): four quote posts by
@Xeeno_0, each answering a different @makefunai post, each carrying the play code
`makefun-lime-heron-begonia`, with each quoted post liked by the same account.

The posts are named in `POSTS.json`. `main.ts` copies `POSTS.json` to the output directory
and exits 0; the house reads the posts' reposts, quotes and likes from X (2 points per
repost and per quote, 1 per like).

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
