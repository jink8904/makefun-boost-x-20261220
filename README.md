# makefun-boost-x-20261220

One day's entry for the make.fun Boost X bounty: quote posts on X
that lift recent @makefunai posts into more timelines. The chosen
links are kept in `POSTS.json`, and `main.ts` gives that list a
quick sanity check before the entry goes in.

[![make.fun · boost-x-daily-20261220-2000](https://make.fun/badge/boost-x-daily-20261220-2000.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261220-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261220-2000/jink8904/makefun-boost-x-20261220/rank.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261220-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261220-2000/jink8904/makefun-boost-x-20261220/reward.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261220-2000)

## Usage

Node 22.18 or newer is all you need; there is nothing to install
and the script never reaches out to the network.

```sh
node main.ts
```

It opens `POSTS.json`, confirms the file names between one and
four post URLs with no blanks and no repeats, prints them in a
numbered list with a total, and finishes with status 0 when the
entry is clean. If something is off, it says what and exits
non-zero, so a broken list never slips through quietly.
