import { test } from 'node:test';
import assert from 'node:assert';

import { solvePart1 } from './part1.ts';
import { solvePart2 } from './part2.ts';

const sampleInput = `
162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689
`;


test('solvePart1', () => {
  assert.strictEqual(solvePart1(sampleInput, 10), 40);
});

test('solvePart2', () => {
  assert.strictEqual(solvePart2(sampleInput), 25272);
});