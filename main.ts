// main.ts — a Rubik's Cube solver entry for rubiks-cube-solver-01.
//
// One program answers all ten instances in a set. For each cube it first takes
// the two-phase solver's first solution of at most 22 moves (a guaranteed
// answer: every cube has a solution of at most 20 moves), then it keeps
// searching, within a fixed node budget, for a shorter one, and writes the
// shortest it found. The search counts nodes, never the wall clock, so the run
// is deterministic: the same set always gives the same bytes.
//
//   node /bot/main.ts          (Node 22; reads /input, writes /output)
//   MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR stand in for the mounts locally.
//
// Scoring, for reference: a solved cube earns 200 points plus
// 800 x min(1, par / moves)^2, where par is the scramble's length less two
// (14 to 16); 1,000 points at or under par. The house baseline takes its first
// solution of at most 22 moves, so searching longer for shorter ones is what
// beats it.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cubie.mjs';
import { initTables, solve } from './solver.mjs';

// Search nodes spent improving each cube past its first solution. The whole set
// of ten runs in about twenty seconds locally at this budget, well inside the
// sixty-second wall; the budget, not the clock, decides how far the search
// goes, so the time stays bounded whatever the cubes are.
const NODES_PER_CUBE = 40000000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(I).sort()) {
  let moves = [];
  try {
    const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
    if (cube !== null) {
      // A guaranteed answer first.
      const first = solve(cube, { maxLength: MAX_LENGTH, first: true });
      if (first.moves !== null) moves = first.moves;
      // Then a longer look for a shorter one, inside the node budget.
      const better = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE, first: false });
      if (better.moves !== null && better.moves.length < moves.length) moves = better.moves;
      // Never write an answer that does not solve the cube: fall back to the
      // first solution, which the search itself produced.
      if (moves.length > 0 && !cube.clone().apply(moves).isSolved()) {
        moves = first.moves !== null ? first.moves : [];
      }
    }
  } catch {
    // One bad instance must not cost the other nine their answers.
    moves = [];
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
