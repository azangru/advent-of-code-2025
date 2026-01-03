import { parseInput } from './parseInput.ts';


/**
 * Solution adapted from Peter Norvig's solution.
 * The idea is: if a beam has n paths when it reaches a splitter,
 * then this beam stops existing (we subtract n);
 * whereas two new paths open (i.e. n * 2).
 */

export const solvePart2 = (input: string) => {
  const lines = parseInput(input);
  const indexStart = lines[0].indexOf('S');

  const beamsMap = new Map<number, number>();
  beamsMap.set(indexStart, 1);

  for (const line of lines) {
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '^') {
        const storedValue = beamsMap.get(i);

        updateCounts(beamsMap, i, -1 * storedValue);
        updateCounts(beamsMap, i - 1, storedValue);
        updateCounts(beamsMap, i + 1, storedValue);
      }
    }
  }

  return [...beamsMap.values()].reduce((acc, val) => acc + val, 0);
};

const updateCounts = (map: Map<number, number>, key: number, value: number) => {
  const storedValue = map.get(key) ?? 0;
  if (storedValue + value < 0) {
    throw new Error('something wrong');
  }
  map.set(key, storedValue + value);
};