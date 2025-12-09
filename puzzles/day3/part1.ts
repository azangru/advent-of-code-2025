import { parseInput } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const lines = parseInput(input);

  const largestCombos = lines.map(findLargestCombo);

  return largestCombos.reduce((acc, num) => acc + num);
};

const findLargestCombo = (numbers: number[]) => {
  const firstLargestNumberIndex = findLargestNumberIndex(numbers.slice(0, numbers.length - 1));
  const secondLargestNumberIndex = findLargestNumberIndex(numbers, firstLargestNumberIndex + 1);

  const firstNumber = numbers[firstLargestNumberIndex];
  const secondNumber = numbers[secondLargestNumberIndex];

  return firstNumber * 10 + secondNumber;
};

const findLargestNumberIndex = (numbers: number[], startFrom: number = 0) => {
  let tmpIndex = startFrom;

  for (let i = startFrom + 1; i < numbers.length; i++) {
    const number = numbers[i];
    const currentLargestNumber = numbers[tmpIndex];
    if (number > currentLargestNumber) {
      tmpIndex = i;
    }
  }

  return tmpIndex;
}