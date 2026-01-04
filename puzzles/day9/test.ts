import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
// import { solvePart2 } from './part2.ts';

const sampleInput = `
7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3
`;


test('solvePart1', () => {
  assert.strictEqual(solvePart1(sampleInput), 50);
});

// test('solvePart2', () => {
//   assert.strictEqual(solvePart2(sampleInput), 25272);
// });