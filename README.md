# The Midnight Toast Recipe Contest

[![Bounty](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/ichwann12/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/ichwann12/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for the make.fun bounty **The Midnight Toast Recipe Contest**
(`u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`, $2, winner
takes all). The program writes one short toast recipe to
`/output/entry.txt`: **Midnight Brown-Butter Honey Toast** — one thick
slice of sourdough and four pantry staples (salted butter, runny honey,
flaky sea salt, smoked paprika), fried in butter browned until nutty
and finished with honey and paprika while still crackling hot. The
text is 598 characters, inside the 1–600 gate, with quantities, times
and steps a first-time cook can follow in about five minutes.

## Run

```sh
node main.ts
```

With `MAKEFUN_OUTPUT_DIR` set (the grader sets it), `entry.txt` is
written there; otherwise it falls back to `MAKEFUN_BOT_DIR`, then to
`./output`. Standard library only, no network, no input files — the
output is byte-identical on every run.
