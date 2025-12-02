export const parseInput = (input: string) => {
  const lines = input.trim().split('\n').map(line => line.trim());
  return lines.map(parseInstruction);
};

const parseInstruction = (str: string) => {
  const regex = /([RL])(\d+)/;
  const matches = regex.exec(str);
  const letter = matches[1];
  const number = Number(matches[2]);

  return [
    letter,
    number
  ] as const;
};