import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
import { solvePart2 } from './part2.ts';

const sampleInput = `
987654321111111
811111111111119
234234234234278
818181911112111
`;


test('solvePart1', () => {
  // console.log(solvePart1(sampleInput));
  assert.strictEqual(solvePart1(sampleInput), 357);
});

test('solvePart2', () => {
  console.log(solvePart2(sampleInput));
  assert.strictEqual(solvePart2(sampleInput), 3121910778619);
});