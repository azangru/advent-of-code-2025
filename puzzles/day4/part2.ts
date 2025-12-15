import { parseInput } from './parseInput.ts';

export const solvePart2 = (input: string) => {
  const grid = parseInput(input);

  let result = 0;

  let shouldContinue = true;

  while (shouldContinue) {
    const coordsList = getCoordsForRemoval(grid);
    if (coordsList.length > 0) {
      result += coordsList.length;
      updateGrid(grid, coordsList);
    } else {
      shouldContinue = false;
    }
  }

  return result;
};


const getCoordsForRemoval = (grid: string[][]) => {
  const coordsList: number[][] = [];

  for (let i = 0; i < grid.length; i++) {
    const row = grid[i];
    for (let j = 0; j < row.length; j++) {
      if (grid[i][j] === '@') {
        const neiborsCount = getNeiborsCount(grid, i, j);
        if (neiborsCount < 4) {
          coordsList.push([i, j])
        }
      }  
    }
  }

  return coordsList;
};

const updateGrid = (grid: string[][], coordsList: number[][]) => {
  for (const [i, j] of coordsList) {
    grid[i][j] = '.'
  }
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