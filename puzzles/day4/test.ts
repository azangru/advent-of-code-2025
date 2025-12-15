import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
import { solvePart2 } from './part2.ts';

const sampleInput = `
..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
`;


test('solvePart1', () => {
  assert.strictEqual(solvePart1(sampleInput), 13);
});

test('solvePart2', () => {
  assert.strictEqual(solvePart2(sampleInput), 43);
});