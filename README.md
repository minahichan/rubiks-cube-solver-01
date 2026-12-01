[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/minahichan/rubiks-cube-solver-01/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/minahichan/rubiks-cube-solver-01/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

# A Rubik's Cube solver

A solver for the 3x3x3 cube, written for the make.fun bounty
"Build the best Rubik's Cube solver, 29 November 2026".

## What it is

Herbert Kociemba's two-phase algorithm, implemented from scratch in this
repository:

- `cubie.mjs` — the cube in cubie form (corner/edge permutations and
  orientations), facelet strings in Kociemba's order, and the eighteen
  face turns.
- `solver.mjs` — the two-phase search: phase 1 brings the cube into the
  subgroup <U, D, R2, F2, L2, B2>, phase 2 solves inside it. Iterative
  deepening with pruning tables, counted in search nodes, never in wall
  time, so a run is deterministic.
- `main.ts` — the driver. For each of the ten instances it takes the
  solver's first solution of at most 22 moves (a guaranteed answer), then
  keeps searching within a fixed node budget of forty million nodes for a
  shorter one, verifies the answer solves the cube, and writes it to
  `/output/<id>/solution.txt`.

## Why it beats the house baseline

The house baseline takes the solver's *first* solution of at most 22 moves
and stops there. This entry spends the time the sixty-second wall allows
searching longer for shorter solutions: on the practice set it finds
16, 20, 19, 21, 19, 20, 20, 19, 20, 20 moves (194 in total) against the
baseline's 218, scoring **666,433** against the baseline's **564,967**.
Two further sets of cubes drawn the same way the competition draws them
scored 715,621 and 726,827 against baselines of 579,678 and 607,351.

## Running it

```
node /bot/main.ts
```

It reads `/input/<id>/cube.txt` and writes `/output/<id>/solution.txt` for
every instance. Locally it runs in about twenty seconds for the ten
instances, well inside the sixty-second wall, and two runs write
byte-identical outputs: the search is budgeted by nodes, never by the clock.
`MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` stand in for the mounts when
run outside the harness.

## Attribution

The algorithm is Herbert Kociemba's two-phase algorithm, and the coordinate
and table construction follows cubejs (MIT); see NOTICE.
