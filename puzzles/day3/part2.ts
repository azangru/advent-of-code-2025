import { parseInput } from './parseInput.ts';

export const solvePart2 = (input: string) => {
  const lines = parseInput(input);

  const largestCombos = lines.map(findLargestCombo);

  return largestCombos.reduce((acc, num) => acc + num);
};

const findLargestCombo = (numbers: number[]) => {
  const numDigits = 12;
  const indexes: number[] = [];

  for (let i = 0; i < numbers.length; i++) {
    const lastIndex = indexes.at(-1);

    if (typeof lastIndex === 'number' && i <= lastIndex || indexes.length === numDigits ) {
      continue;
    }

    const offsetLeft = i;
    const offsetRight = numbers.length - (numDigits - indexes.length - 1);
    const largestNumberIndex = findLargestNumberIndex({
      numbers,
      startFrom: offsetLeft,
      upTo: offsetRight
    });
    indexes.push(largestNumberIndex);
  }

  let result = 0;

  for (let i = 0; i < indexes.length; i++) {
    const index = indexes[i];
    const exp = indexes.length - i - 1;
    const multiplier = Math.pow(10, exp);
    const number = numbers[index] * multiplier;
    result += number;
  }

  return result;
};

const findLargestNumberIndex = ({
  numbers,
  startFrom,
  upTo
}: {
  numbers: number[];
  startFrom: number;
  upTo: number;
}) => {
  let tmpIndex = startFrom;

  for (let i = startFrom + 1; i < upTo; i++) {
    const number = numbers[i];
    const currentLargestNumber = numbers[tmpIndex];
    if (number > currentLargestNumber) {
      tmpIndex = i;
    }
  }

  return tmpIndex;
}