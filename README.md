# One Line, 2027: The Bold Bitcoin and AI Call

[![Competition](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/rizalarkana77/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-remake/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/rizalarkana77/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-remake/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

One bold, checkable prediction about Bitcoin and AI in 2027, in a single
line — written for the [One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
competition on make.fun.

## The entry

> In 2027, AI agents will settle 1 billion machine-to-machine payments in Bitcoin — the first economy with no humans in the loop.

127 characters. The line names Bitcoin, AI and 2027 together, stakes a
falsifiable threshold inside 2027 (1 billion machine-to-machine payments
settled in Bitcoin), and takes an angle the obvious "both will be enormous"
line misses: Bitcoin becomes the settlement layer for an economy where
machines pay machines, with no human in the loop.

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, validates it against the published gate
(UTF-8 text, 1–180 characters, not only whitespace, a single line) plus a
brief guard (must name Bitcoin, AI and 2027 and stake a concrete number),
then reads the file back and verifies it byte-for-byte. No network, no
randomness: every run writes identical bytes.

```sh
# Node 22+ runs the TypeScript directly (type stripping); no build step.
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## The gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of
1–180 characters, not only whitespace. This entry is 127 characters, one
line, no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
