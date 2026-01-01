
/**

Input consists of strings that look like this:

123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   + 

Each problem is delimited from the other by a column of spaces

 */

type Problem = {
  numbers: number[];
  operator: string;
}

export const parseInput = (input: string) => {
  const lines = input.split('\n').filter(line => {
    // filter out any possible blank lines
    return /\S/.test(line);
  });

  const lineLength = lines[0].length; // all lines are of the same length
  const problems: Problem[] = [];

  // create a pointer that stores the index of the start of a problem
  // (will be the same for every line)
  let startPointer = 0;

  // letting i reach lineLength to make the endIndex for parseProblem always exclusive
  for (let i = 0; i <= lineLength; i++) {
    if (isProblemEnd({
      lines,
      index: i,
      lineLength
    })) {
      const problem = parseProblem({ lines, startIndex: startPointer, endIndex: i});
      problems.push(problem);
      startPointer = i + 1;
    }
  }

  return problems;
};

const isProblemEnd = ({
  lines,
  index,
  lineLength
}: {
  lines: string[];
  index: number;
  lineLength: number;
}) => {
  if (index === lineLength) {
    return true;
  }

  for (const line of lines) {
    if (line[index] !== ' ') {
      return false;
    }
  }

  return true;
};

const parseProblem = ({
  lines,
  startIndex,
  endIndex
}: {
  lines: string[];
  startIndex: number; // inclusive
  endIndex: number; // exclusive
}): Problem => {
  const parts: string[] = [];
  
  for (const line of lines) {
    const part = line.slice(startIndex, endIndex);
    parts.push(part);
  }

  const operator = parts.pop().trim();
  const numbers = parts.map(numString => parseInt(numString.trim(), 10));

  if (numbers.some(number => isNaN(number)) || !['+', '*'].includes(operator)) {
    throw new Error('Parsing error!');
  }

  return {
    numbers,
    operator
  };
}