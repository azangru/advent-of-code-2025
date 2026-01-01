import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
import { solvePart2 } from './part2.ts';

const sampleInput = `
3-5
10-14
16-20
12-18

1
5
8
11
17
32
`;


test('solvePart1', () => {
  assert.strictEqual(solvePart1(sampleInput), 3);
});

test('solvePart2', () => {
  assert.strictEqual(solvePart2(sampleInput), 14);
});