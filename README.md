# news-image-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/zzzjm1121/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/zzzjm1121/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper front page summing up Friday 4 December 2026's world news, generated for the make.fun competition `news-image-20261204`.

## The image

Masthead: **THE WORLD — FRIDAY 4 DECEMBER 2026**.

Lead story — **Russia strikes Kyiv for third day**: missiles hit the capital for a third consecutive day; four killed.

Six further stories:

1. **Nvidia chief grilled in Senate** — Jensen Huang admits top chips were smuggled; reveals affair.
2. **India passes women's reservation bills** — Rajya Sabha votes 177 to 65.
3. **UAE quits Sudan peace group** — Abu Dhabi walks out of the Quad.
4. **UN appeals for $2.8bn to fight hunger** — famine threat grows in Horn of Africa.
5. **Trump calls Nobel Prize 'political'** — after Nobel chair ousted in Norway.
6. **Strongest El Niño on record** — set to peak this winter, UN warns.

Also: Nepal declares 3,915 flood missing dead · Gukesh draws Game 7 in chess title match · Quake shakes Turkey.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) writes the front page in `front-page.jpg` to `$MAKEFUN_OUTPUT_DIR/entry.png`, byte for byte, and verifies the copy (JPEG magic, 1 MiB cap, 1024×1024 cap). No network, no randomness: repeated runs produce identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ty5ypcs7&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
