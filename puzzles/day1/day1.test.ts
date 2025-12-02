import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
import { solvePart2 } from './part2.ts';

const sampleInput = `
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`;


test('solvePart1', () => {
  assert.strictEqual(solvePart1(sampleInput), 3);
});

test.only('solvePart2', () => {
  assert.strictEqual(solvePart2(sampleInput), 6);
});