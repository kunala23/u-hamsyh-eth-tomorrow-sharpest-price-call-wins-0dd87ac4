# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/kunala23/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/kunala23/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the [make.fun](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) competition **ETH Tomorrow: Sharpest Price Call Wins**.

`main.ts` (Node 22+) writes a single deterministic price call to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> ETH drops tomorrow: a daily close below $1,400 triggers cascading stop-loss selling toward $1,350. The call is dead if ETH trades above $1,464.

The call commits to one direction (down), names one checkable catalyst (a daily close below $1,400), and gives one exact invalidation level ($1,464).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT
