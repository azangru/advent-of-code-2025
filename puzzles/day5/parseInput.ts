export const parseInput = (input: string) => {
  input = input.trim();

  const [rangesBlock, idsBlock] = input.split('\n\n');

  const ranges = parseRanges(rangesBlock);
  const ids = parseIds(idsBlock);

  return {
    ranges,
    ids
  };
};

const parseRanges = (input: string) => {
  const lines = input.split('\n');
  return lines.map((line) => {
    const [startStr, endStr] = line.trim().split('-');
    return {
      start: Number(startStr),
      end: Number(endStr)
    };
  });
};

const parseIds = (input: string) => {
  return input.split('\n').map(line => Number(line.trim()));
}