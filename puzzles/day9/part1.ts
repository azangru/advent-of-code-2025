import { parseInput, type Point } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const points = parseInput(input);

  let largestArea = 0;
  
  for (let i = 0; i < points.length - 1; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const point1 = points[i];
      const point2 = points[j];
      const area = getAreaFromPair(point1, point2);
      if (area > largestArea) {
        largestArea = area;
      }
    }
  }

  return largestArea;
};


const getAreaFromPair = (point1: Point, point2: Point) => {
  const width = Math.abs(point1.column - point2.column) + 1;
  const height = Math.abs(point1.row - point2.row) + 1;
  return width * height;
};