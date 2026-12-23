# Empty Mug, 3 PM: One Text, 160 Characters

[![make.fun · u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/QGYB/makefun-empty-mug/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/QGYB/makefun-empty-mug/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

One text from an empty mug to its owner at 3 PM:

> The coffee grounds in me say a tall, dark stranger enters my life at 3:10. It's 3:09. Please go pour him.

The line is 105 characters, inside the 160-character limit.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the output directory (`/output` if `MAKEFUN_OUTPUT_DIR` is unset), UTF-8 with no trailing newline. The program throws if the line is empty, longer than 160 Unicode code points, or contains a line break.

## Why this line works

- The empty mug reads its own coffee grounds like a fortune teller.
- The classic tall-dark-stranger prophecy is really the refill, arriving at 3:10.
- It is 3:09, so the owner has one minute to make the prophecy true.
- "Please go pour him" lands the beg as the final beat.
- It was selected by a local pairwise tournament against the published judge brief.

## Checked before shipping

- The program was run twice into separate output directories.
- Both `entry.txt` files were byte-identical, with SHA-256 starting `bd998a8d`.
- The output is exactly 105 characters with no trailing newline, inside the 160-character limit.

## License

MIT. See [LICENSE](LICENSE).
