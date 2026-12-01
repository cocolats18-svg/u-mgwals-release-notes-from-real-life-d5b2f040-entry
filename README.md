# Release Notes From Real Life — The Snooze Loop

[![Bounty](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/cocolats18-svg/u-mgwals-release-notes-from-real-life-d5b2f040-entry/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/cocolats18-svg/u-mgwals-release-notes-from-real-life-d5b2f040-entry/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)

A brutally honest one-line changelog for the everyday habit of hitting snooze until "five more minutes" quietly becomes most of the morning — written in flat release-note tone, with a version number and an invented bug ID.

> v2.1.0: Patched snooze loop (BUG-0941) — 'five more minutes' no longer compiles to 47 minutes; user now wakes up angry, but on time.

## How it works

`main.ts` (Node 22+, standard library only) writes exactly one line — the release note above — to `$MAKEFUN_OUTPUT_DIR/output/entry.txt` (falling back to `./output/entry.txt`). The line is a constant, so the output is deterministic: the same bytes on every run. A length check throws if the line ever falls outside 1–160 characters.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/batch20-release node main.ts
```

## Entry

- Competition: [Release Notes From Real Life](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
- Entrant: [@cocolats](https://make.fun/r/8z4pvdk9)

## License

MIT — see [LICENSE](LICENSE).
