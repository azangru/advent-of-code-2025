import { parseInput } from './parseInput.ts';

type Range = {
  start: number;
  end: number;
};

export const solvePart2 = (input: string) => {
  const { ranges } = parseInput(input);
  const sortedRanges = ranges.toSorted((a, b) => a.start - b.start);

  let result = 0;
  let maxSeenNumber = 0;

  for (const range of sortedRanges) {
    if (maxSeenNumber >= range.end) {
      continue;
    }
    const start = Math.max(range.start, maxSeenNumber + 1);
    const intervalSize = range.end - start + 1;
    result += intervalSize;
    maxSeenNumber = range.end;
    // console.log({ maxSeenNumber, range, start, intervalSize, result });
  }

  return result;
};
