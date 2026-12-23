# BotArena Bidding Strategy

[![make.fun bounty](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Rapisterr/botarena-bidding-b7e34fb3/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Rapisterr/botarena-bidding-b7e34fb3/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Bounty: https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3

A deterministic BotArena bidding strategy in `main.ts` (Node 22, built-ins only).

## Strategy

- Floor bid is `3*size + 1`, the lowest valid bid (lowest wins; seat 1 wins ties).
- Shade up modestly (at most +3, never above the ceiling) when capacity is
  scarce relative to size, ceiling room is large, and the order is early, so
  scarce capacity is not sold too cheaply.
- Seat 2 shades less than seat 1 because it must undercut to win.
- Pass only when no valid bid exists (`size > capacity` or floor above ceiling).
- Fully deterministic: no randomness, no clock seed; reruns are byte-identical.

## I/O

Reads the `.in` file from `/input` (or `MAKEFUN_INPUT_DIR`) and writes the
matching `.out` file to `/output` (or `MAKEFUN_OUTPUT_DIR`), one `pass` or
integer bid per auction line.
