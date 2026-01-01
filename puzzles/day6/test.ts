import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
import { solvePart2 } from './part2.ts';

const sampleInput = `
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  
`;


test('solvePart1', () => {
  assert.strictEqual(solvePart1(sampleInput), 4277556);
});

test('solvePart2', () => {
  assert.strictEqual(solvePart2(sampleInput), 3263827);
});