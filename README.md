# Funniest One-Line Excuse for Being Late

[![u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![Rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/daviddika/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![Reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/daviddika/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

My entry for [Funniest One-Line Excuse for Being Late](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab) on make.fun — one line, one excuse, no traffic jam in sight. A judge model pairs the entries two at a time and keeps the funnier one, weighing first whether the line really is an excuse for being late, then how hard it lands, how surprising the twist is, how little wording it wastes, and whether you would repeat it to a friend.

## The line

> Sorry I'm late — I left on time, but my front door and I had a long talk about whether I really needed to go out, and it won.

(125 characters, one line.)

## What the program does

`main.ts` takes the line from `entry.txt`, checks it against the gate — not empty, at most 200 characters, a single line — and writes it unchanged to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to point it somewhere else instead. It uses Node.js 22 and nothing but the standard library, reaches no network, and the line is fixed, so a second run writes exactly the same bytes as the first. The output file ends up with mode 0644.

## Try it

```sh
node main.ts
cat /output/entry.txt
```

Or pick your own output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
