import { parseInput } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const lines = parseInput(input);
  const indexStart = lines[0].indexOf('S');

  let indexes: number[] = [indexStart];
  let indexesAfter: Set<number> = new Set();
  let splitCount = 0;

  for (const line of lines) {
    for (const index of indexes) {
      if (line[index] === '^') {
        // the beam is split
        splitCount++;
        indexesAfter.add(index - 1);
        indexesAfter.add(index + 1);
      } else {
        indexesAfter.add(index);
      }
    }

    indexes = [...indexesAfter];
    indexesAfter = new Set();
  }

  return splitCount;
};