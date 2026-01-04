export type Point = {
  row: number;
  column: number;
};

export const parseInput = (input: string) => {
  input = input.trim();
  const lines = input.split('\n').map(line => line.trim());

  return lines.map(parseLine);
};

const parseLine = (line: string): Point => {
  const [columnStr, rowStr] = line.split(',');
  return {
    row: parseInt(rowStr, 10),
    column: parseInt(columnStr, 10)
  };
}