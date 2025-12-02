import { parseInput } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const instructions = parseInput(input);

  let position = 50;
  let zerosCount = 0;

  for (const instruction of instructions) {
    let [direction, distance] = instruction;
    distance = distance % 100;

    if (direction === 'L') {
      distance = distance * -1;
    }

    if (position + distance < 0) {
      const remainder = Math.abs(distance) - position;
      position = 100 - remainder;
    } else if (position + distance > 99) {
      position = (position + distance) - 100;
    } else {
      position = position + distance;
    }

    if (position === 0) {
      zerosCount++;
    }
  }

  return zerosCount;
};