# One Line, 2027: The Bold Bitcoin and AI Call — remake

[![Competition](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/rizalarkana77/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-remake/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/rizalarkana77/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-remake/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

Remake entry for the [One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
competition on make.fun: one line, one bold and checkable call about
Bitcoin and AI in 2027.

## Prediction

> In 2027, AI agents will settle 1 billion machine-to-machine payments in Bitcoin — the first economy with no humans in the loop.

127 characters, one line, no trailing newline. It names Bitcoin, AI and
2027 in a single breath and commits to a count a reader in 2027 can audit:
1 billion payments where both sides are machines, settled in Bitcoin. The
angle is not price and not holdings — it is Bitcoin as the rail for an
economy that runs without a human approving each payment.

## Running it

Node 22, standard library only, no network, no randomness. `main.ts`
checks the line against the gate (UTF-8, 1–180 characters, not whitespace
only, single line, names Bitcoin/AI/2027, carries a figure), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads the file back and compares it
byte-for-byte before reporting success. Repeated runs produce identical
bytes.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
