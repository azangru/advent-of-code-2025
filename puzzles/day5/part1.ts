import { parseInput } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const { ranges, ids } = parseInput(input);

  let result = 0;

  for (const id of ids) {
    for (const range of ranges) {
      if (id >= range.start && id <= range.end) {
        result++;
        break;
      }
    }
  }

  return result;
};