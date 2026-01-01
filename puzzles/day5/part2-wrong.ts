/** This didn't work
 *  The correct result for my input is 360341832208407
 *  while this solution returns 360341832208417
 *  (i.e. the difference from the correct result is just 10)
*/

import { parseInput } from './parseInput.ts';

type Range = {
  start: number;
  end: number;
};

export const solvePart2 = (input: string) => {
  const { ranges } = parseInput(input);
  const mergedRanges = mergeRanges(ranges);
  
  let result = 0;

  for (const range of mergedRanges) {
    result = result + range.end - range.start + 1
  }

  return result;
};

const mergeRanges = (ranges: Range[]) => {
  const merged: Range[] = [...ranges];

  let shouldContinue = true;

  whileLoop:
  while (shouldContinue) {
    for (let i = 0; i < merged.length; i++) {
      for (let j = i + 1; j < merged.length; j++) {
        const range1 = merged[i];
        const range2 = merged[j];
        if (areIntersectingRanges(range1, range2)) {
          const mergedRange = getMergedRange(range1, range2);
          merged.splice(j, 1); // first remove the range at higher index
          merged.splice(i, 1); // then remove the range at higher index
          merged.push(mergedRange);
          continue whileLoop;
        }
      }
    }
    shouldContinue = false;
  }

  return merged;
};

const areIntersectingRanges = (range1: Range, range2: Range) => {
  return range1.start >= range2.start && range1.start < range2.end ||
    range1.end > range2.start && range1.end <= range2.end ||
    range2.start >= range1.start && range2.start < range1.end ||
    range2.end > range1.start && range2.end <= range1.end;
};

const getMergedRange = (range1: Range, range2: Range): Range => {
  return {
    start: Math.min(range1.start, range2.start),
    end: Math.max(range1.end, range2.end)
  };
};