import { parseInput } from './parseInput.ts';

export const solvePart2 = (input: string) => {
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

  if (numStringLength < 2) {
    return false;
  }

  // find into how many parts the number string can be split
  const factors = findFactors(numStringLength);
  return areAllFragmentsSame(numString, factors);
};


const findFactors = (num: number) => {
  const factors: number[] = [];

  for (let i = 2; i <= Math.floor(num / 2); i++) {
    if (num % i === 0) {
      factors.push(i);
    }
  }

  factors.push(num);

  return factors;
};

const areAllFragmentsSame = (str: string, possibleNumParts: number[]) => {

  for (const numParts of possibleNumParts) {
    const stringParts = breakUpString(str, numParts);
    if (areSameStrings(stringParts)) {
      return true;
    }
  }

  return false;
};

const areSameStrings = (strings: string[]) => {
  let areSame = true;

  for (let i = 1; i < strings.length; i++) {
    if (strings[i] !== strings[i - 1]) {
      areSame = false;
      break;
    }
  }

  return areSame;
};

const breakUpString = (str: string, numParts: number) => {
  const result = [];
  const partLength = str.length / numParts;

  for (let i = 0; i <= str.length - partLength; i += partLength) {
    const sliceStart = i;
    const sliceEnd = i + partLength;
    result.push(str.slice(sliceStart, sliceEnd)); 
  }

  return result;
};