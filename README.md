# First to pass: balanced brackets checker


Entry for the make.fun competition
`u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc`.

For each line of the input file, report whether its brackets are balanced
and properly nested: write `true` or `false`, one verdict per line, in
input order.

## How it works

`main.ts` (plain JavaScript, run by Node.js 22 as `node /bot/main.ts`)
reads the single file in `/input` (`<id>.in`) and writes `/output/<id>.out`.

- The file is scanned as raw bytes. A line ends at an LF byte and nowhere
  else, so empty lines (including a trailing one) each get a verdict, and
  characters such as vertical tab, form feed, U+0085, U+2028 and U+2029
  stay part of their line instead of splitting it.
- Only the six bracket bytes `( ) [ ] { }` count, wherever they stand —
  inside quotes, after a backslash, in comments or tags. Every other byte
  (other scripts, emoji, BOM, NUL, angle brackets, look-alike brackets) is
  ignored.
- An explicit stack holds the closer expected for each open bracket,
  innermost last. A closer that does not match the innermost opener, a
  closer with nothing open, or an opener left open at end of line makes
  the line `false`; an empty or bracket-free line is `true`. The explicit
  stack means deep nesting (the brief allows 10,800 open at once) needs
  no recursion.
- Once a line is known to be unbalanced, the scan skips straight to its
  LF, so long lines stay cheap. The whole file is handled in one pass,
  which covers the largest bounds (12,000,000 bytes, 500,000 lines,
  1,000,000-byte lines) well inside the time limits.

## Local check

The program honours `INPUT_DIR` / `OUTPUT_DIR` overrides (unset in the
grader, where they default to `/input` and `/output`), so the public
examples can be run locally:

```sh
mkdir -p /tmp/in /tmp/out
cp examples/input/ex1-brief.in /tmp/in/
INPUT_DIR=/tmp/in OUTPUT_DIR=/tmp/out node main.ts
diff /tmp/out/ex1-brief.out examples/reference/ex1-brief.out
```

## Licence

MIT — see [LICENSE](LICENSE).

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/KiraIkaros/balanced-brackets/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/KiraIkaros/balanced-brackets/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
