
/**

Input consists of strings that look like this:

123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   + 

Each problem is delimited from the other by a column of spaces.

However, this time, numbers are read:
1) Right to left, AND
2) One column at a time, top to bottom

E.g. for the rightmost problem:

64 
23 
314
+ 

the numbers will be:
- 4 (the only number in the right column)
- 431 (reading middle column top to bottom)
- 623 (reading left column top to bottom)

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
  const numbers: number[] = [];
  let operator: string = ''
  
  for (let i = endIndex - 1; i >= startIndex; i--) {
    let numString = '';

    for (const line of lines) {
      const char = line[i];
      if (/\d/.test(char)) {
        numString += char;
      } else if (['+', '*'].includes(char)) {
        operator = char;
      }
    }

    if (numString.length) {
      numbers.push(parseInt(numString, 10));
    }
  }

  return {
    numbers,
    operator
  };
}