import { parseInput } from './parseInput.ts';

export const solvePart2 = (input: string) => {
  const instructions = parseInput(input);

  let position = 50;
  let zerosCount = 0;

  for (const instruction of instructions) {
    let [direction, distance] = instruction;
    // distance = distance % 100;

    if (direction === 'L') {
      distance = distance * -1;
    }

    if (position + distance < 0) {
      if (position > 0) {
        zerosCount += 1;
      }
      let remainder = Math.abs(distance) - position;
      if (remainder >= 100) {
        const moreCounts = Math.floor(remainder / 100);
        zerosCount += moreCounts;
        remainder = remainder % 100;
      }
      position = 100 - remainder;
    } else if (position + distance === 100) {
      zerosCount += 1;
      position = 0;
      continue;
    } else if (position + distance > 100) {
      zerosCount += 1;
      let remainder = distance - (100 - position);
      if (remainder >= 100) {
        const moreCounts = Math.floor(remainder / 100);
        zerosCount += moreCounts;
        remainder = remainder % 100;
      }
      position = remainder;
    } else {
      position = position + distance;
    }
    
    if (position === 0) {
      zerosCount++;
    }
  }

  return zerosCount;
};