import { parseInput } from './parseInput-2.ts';

export const solvePart2 = (input: string) => {
  const problems = parseInput(input);

  let result = 0;

  for (const problem of problems) {
    if (problem.operator === '+') {
      result += addAll(problem.numbers);
    } else if (problem.operator === '*') {
      result += multiplyAll(problem.numbers);
    } else {
      throw new Error('Invalid operator');
    }
  }

  return result;
};

const addAll = (numbers: number[]) => {
  return numbers.reduce((acc, number) => acc + number, 0);
};

const multiplyAll = (numbers: number[]) => {
  return numbers.reduce((acc, number) => acc * number, 1);
};