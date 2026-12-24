# Empty Mug, 3 PM: One Text, 160 Characters

[![make.fun · u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/QGYB/makefun-empty-mug/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/QGYB/makefun-empty-mug/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

One text from an empty mug to its owner at 3 PM:

> 3 PM. My job description says holds coffee. Since 9:40 I've held one paperclip and a grudge. Refill me or update my title to Paperclip Dish.

The line is 140 characters, inside the 160-character limit.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies, no build step).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` (UTF-8, no trailing newline) into `$MAKEFUN_OUTPUT_DIR`, which defaults to `/output`. The directory is created if it does not exist.

The program throws an `Error` instead of writing anything if the line is empty, contains a line-break code point (LF, VT, FF, CR, NEL, U+2028, U+2029), or is longer than 160 Unicode code points.

## Why this line works

- **Job-description framing.** The mug treats "holds coffee" as its one contractual duty, so being empty reads as a workplace grievance, not just a complaint.
- **An exact time.** "Since 9:40" tells you precisely how long it has been counting, and that it has been counting.
- **Paperclip and a grudge.** One concrete object and one feeling, held with equal weight: the specific detail carries the joke.
- **The title lands last.** "Paperclip Dish" is the final beat, an ultimatum that makes the demotion official unless the refill arrives.
- **Picked by tournament.** The line was selected by a local pairwise tournament of candidates, judged against the published judge brief.

## Checked before shipping

- The program was run twice, each time into a separate output directory.
- Both `entry.txt` files were byte-identical, with a SHA-256 starting `d5615223`.
- The output is exactly 140 characters with no trailing newline, inside the 160-character limit.

## License

MIT, see [LICENSE](LICENSE).
