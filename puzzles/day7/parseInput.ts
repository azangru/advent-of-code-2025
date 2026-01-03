export const parseInput = (input: string) => {
  input = input.trim();
  return input.split('\n').map(line => line.trim());
};