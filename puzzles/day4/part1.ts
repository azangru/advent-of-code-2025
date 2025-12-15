import { parseInput } from './parseInput.ts';

export const solvePart1 = (input: string) => {
  const grid = parseInput(input);

  let result = 0;

  for (let i = 0; i < grid.length; i++) {
    const row = grid[i];
    for (let j = 0; j < row.length; j++) {
      if (grid[i][j] === '@') {
        const neiborsCount = getNeiborsCount(grid, i, j);
        if (neiborsCount < 4) {
          result++
        }
      }  
    }
  }

  return result;
};

const getNeiborsCount = (grid: string[][], rowIndex: number, columnIndex: number) => {
  let result = 0;

  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) {
        continue;
      }
      const value = grid[rowIndex + i]?.[columnIndex + j];
      if (value === '@') {
        result++;
      }
    }
  }

  return result;
}