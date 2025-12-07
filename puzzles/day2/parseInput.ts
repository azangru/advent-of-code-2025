export const parseInput = (input: string) => {
  input = input.trim();
  const intervals = input.split(',').map(parseInterval);
  return intervals;
};

const parseInterval = (ivl: string) => {
  const [startStr, endStr] = ivl.split('-');
  const start = Number(startStr);
  const end = Number(endStr);

  return { start, end } as const;
};