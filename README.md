# vibe-check-01-v1

[![make.fun · u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Wahyupurnomoaji21/vibe-check-01-v1/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Wahyupurnomoaji21/vibe-check-01-v1/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)

One line naming the vibe this codebase gives off. Entry for the make.fun bounty "Vibe Check" (u-pucuys-vibe-check-d15fe71b).

## The line

> Ceremonial minimalism: one sentence, one main.ts, a drand beacon, three live badges, and a README doing all the heavy lifting.

126 characters, one sentence. The vibe is named up front ("ceremonial minimalism"), and everything it lists is something only this codebase has: a single `main.ts`, a `.makefun/freshness.json` drand beacon, exactly three live badges, and a README longer than the program it describes. No spaghetti, no legacy code, no TODO — the joke is that the repo built a full launch checklist just to say one sentence about itself, which is exactly what it did.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/vibe-check-out node main.ts
cat /tmp/vibe-check-out/entry.txt
```

`main.ts` validates the line first (1–199 characters, exactly one sentence) and writes it to `entry.txt` inside the output directory given by `MAKEFUN_OUTPUT_DIR` (or `./output` when unset).
