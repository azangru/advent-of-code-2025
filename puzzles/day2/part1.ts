import { parseInput } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const intervals = parseInput(input);

  let total = 0;

  for (const interval of intervals) {
    const { start, end } = interval;

    for (let i = start; i <= end; i++) {
      if (checkNumber(i)) {
        total += i;
      }
    }
  }

  return total;
};

const checkNumber = (num: number) => {
  const numString = String(num);
  const numStringLength = numString.length;
  if (numStringLength % 2 !== 0) {
    return false;
  }
  const middle = numStringLength / 2;
  const left = numString.slice(0, middle);
  const right = numString.slice(middle);
  return left === right;
}