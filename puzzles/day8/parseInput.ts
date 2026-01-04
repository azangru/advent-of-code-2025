export const parseInput = (input: string) => {
  input = input.trim();
  return input.split('\n')
    .map(line => line.trim())
    .map(line => {
      const [xString, yString, zString] = line.split(',');

      return {
        x: parseInt(xString, 10),
        y: parseInt(yString, 10),
        z: parseInt(zString, 10)
      }
    });
};