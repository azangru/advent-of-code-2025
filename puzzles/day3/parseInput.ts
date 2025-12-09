export const parseInput = (input: string) => {
  return input
    .trim()
    .split('\n')
    .map(line => line.trim().split('').map(digit => Number(digit)));
};