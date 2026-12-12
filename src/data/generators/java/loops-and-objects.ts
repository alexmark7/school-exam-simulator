/**
 * Template families for loops, arrays, ArrayLists and dispatch (notes 19, 20,
 * 23, 25 and 30). Every build simulates the code in TypeScript to compute the
 * answer, then emits the same code as bare Java statements; the checker wraps
 * those statements in a `main` with `java.util.*` imported and compares the
 * printed output with the keyed option.
 */
import { revisedTemplate, template } from '../template';
import type { QuestionGenerator } from '../../../domain/types';

/** Join option lines the way `println` prints them. */
const lines = (...parts: Array<string | number>): string => parts.join('\n');

/** Inclusive integer range, stepping by `step`. */
const range = (from: number, to: number, step = 1): number[] => {
  const values: number[] = [];
  if (step > 0) {
    for (let value = from; value <= to; value += step) values.push(value);
  } else {
    for (let value = from; value >= to; value += step) values.push(value);
  }
  return values;
};

/** One row of the star grids: `* * *`. */
const starRow = (count: number): string => Array<string>(count).fill('*').join(' ');

/** Java's `ArrayList` toString shape: `[A, B, C]`. */
const showList = (items: string[]): string => `[${items.join(', ')}]`;

/** Java's `println` for doubles: `45` prints as `45.0`. */
const javaDouble = (value: number): string => (Number.isInteger(value) ? `${value}.0` : String(value));

const withAt = (items: string[], index: number, value: string): string[] =>
  items.map((item, position) => (position === index ? value : item));

/** Java's `add(index, value)`: insert and shift the rest right. */
const insertAt = (items: string[], index: number, value: string): string[] => {
  const copy = [...items];
  copy.splice(index, 0, value);
  return copy;
};

const withoutAt = (items: string[], index: number): string[] =>
  items.filter((_, position) => position !== index);

/** First three distinct candidates, keeping order. */
const distinct = (...candidates: string[]): string[] => [...new Set(candidates)].slice(0, 3);

const ordinal = (index: number): string => ['first', 'second', 'third', 'fourth', 'fifth'][index];

const ORDINAL_DA = ['første', 'andet', 'tredje', 'fjerde', 'femte'];

export const generators: QuestionGenerator[] = [
  // ---------------------------------------------------------------- loop-trace
  template('loop-trace', 'java.19-for-loop', '`for` vs `while`', 'java', (rng) => {
    const variant = rng.int(5);

    if (variant === 4) {
      const start = 2 + rng.int(4);
      const steps = 2 + rng.int(3);
      const values = range(0, steps).map((step) => start * 2 ** step);
      const limit = values[steps - 1] + 1;
      return {
        prompt: {
          en: 'This while loop grows a batch until it reaches its target. What does it print?',
          da: 'Denne while-løkke fordobler et antal, indtil det når målet. Hvad udskriver den?',
        },
        explanation: {
          en: `Each iteration doubles the batch before printing. Once the value is at least ${limit}, the next condition check stops the loop.`,
          da: `I hver gennemgang fordobles antallet før udskriften. Når værdien er mindst ${limit}, stopper løkken ved næste betingelsestjek.`,
        },
        answer: lines(...values.slice(1)),
        distractors: [
          lines(...values.slice(0, -1)),
          lines(...values),
          lines(...values.slice(1), values[steps] * 2),
        ],
        code: `int batch = ${start};\nwhile (batch < ${limit}) {\n    batch *= 2;\n    System.out.println(batch);\n}`,
      };
    }

    if (variant === 0) {
      // Count up, one value per line (section: `for` vs `while`).
      const start = 2 + rng.int(3);
      const end = start + 3 + rng.int(3);
      const answer = lines(...range(start, end));
      const code = `for (int i = ${start}; i <= ${end}; i++) {\n    System.out.println(i);\n}`;
      return {
        prompt: {
          en: 'What does this for loop print?',
          da: 'Hvad udskriver denne for-løkke?',
        },
        explanation: {
          en: `The loop starts at i = ${start} and runs while i <= ${end}, so it prints every number from ${start} to ${end}, including both ends.`,
          da: `Løkken starter ved i = ${start} og kører, mens i <= ${end}, så den udskriver alle tal fra ${start} til ${end}, inklusive begge ender.`,
        },
        answer,
        distractors: [
          lines(...range(start, end - 1)),
          lines(...range(start, end + 1)),
          lines(...range(1, end)),
          lines(...range(start + 1, end)),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 1) {
      // Count down, one value per line.
      const start = 4 + rng.int(3);
      const count = start >= 5 && rng.int(2) === 1 ? 4 : 3;
      const end = start - count;
      const answer = lines(...range(start, end, -1));
      const code = `for (int i = ${start}; i >= ${end}; i--) {\n    System.out.println(i);\n}`;
      return {
        prompt: {
          en: 'This loop counts down. What does it print?',
          da: 'Denne løkke tæller nedad. Hvad udskriver den?',
        },
        explanation: {
          en: `i starts at ${start} and i-- lowers it by 1 each round. The condition i >= ${end} keeps the loop going until ${end} has been printed.`,
          da: `i starter på ${start} og i-- mindsker i med 1 hver runde. Betingelsen i >= ${end} holder løkken kørende, til ${end} er udskrevet.`,
        },
        answer,
        distractors: [
          lines(...range(start, end + 1, -1)),
          lines(...range(start, end - 1, -1)),
          lines(...range(end, start)),
          ...(end > 1 ? [lines(...range(start, 1, -1))] : []),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 2) {
      // Count with a step larger than 1.
      const start = 1 + rng.int(3);
      const step = 2 + rng.int(2);
      const steps = 3 + rng.int(2);
      const end = start + step * steps;
      const answer = lines(...range(start, end, step));
      const code = `for (int i = ${start}; i <= ${end}; i += ${step}) {\n    System.out.println(i);\n}`;
      return {
        prompt: {
          en: `This loop counts in steps of ${step}. What does it print?`,
          da: `Denne løkke tæller ${step} ad gangen. Hvad udskriver den?`,
        },
        explanation: {
          en: `i starts at ${start} and i += ${step} adds ${step} every round, so the loop prints ${range(start, end, step).join(', ')}.`,
          da: `i starter på ${start} og i += ${step} lægger ${step} til hver runde, så løkken udskriver ${range(start, end, step).join(', ')}.`,
        },
        answer,
        distractors: [
          lines(...range(start, end - step, step)),
          lines(...range(start, end + step, step)),
          lines(...range(start + step, end, step)),
          lines(...range(start, start + steps + 1)),
        ],
        code,
        language: 'java',
      };
    }

    // break stops the loop early.
    const limit = 7 + rng.int(4);
    const breakAt = 3 + rng.int(3);
    const answer = lines(...range(1, breakAt - 1));
    const code = `for (int i = 1; i <= ${limit}; i++) {\n    if (i == ${breakAt}) {\n        break;\n    }\n    System.out.println(i);\n}`;
    return {
      prompt: {
        en: 'The loop stops early. What has it printed when it stops?',
        da: 'Løkken stopper tidligt. Hvad har den udskrevet, når den stopper?',
      },
      explanation: {
        en: `When i reaches ${breakAt}, break leaves the loop before the println, so only 1 to ${breakAt - 1} are printed. The loop never reaches ${limit}.`,
        da: `Når i når ${breakAt}, forlader break løkken, før println udføres, så kun 1 til ${breakAt - 1} udskrives. Løkken når aldrig ${limit}.`,
      },
      answer,
      distractors: [
        lines(...range(1, breakAt)),
        lines(...range(1, limit)),
        lines(...range(1, limit - 1)),
      ],
      code,
      language: 'java',
    };
  }),

  // -------------------------------------------------------------- nested-count
  ...revisedTemplate('nested-count', 'java.20-nested-loops', 'Nested `for` Loops', 'java', (rng, revised) => {
    const variant = rng.int(6);

    if (variant <= 1) {
      // Star grid with two for loops.
      const rows = rng.pick([2, 3, 4]);
      const cols = rng.pick([2, 3, 4].filter((value) => value !== rows));
      const row = starRow(cols);
      const answer = lines(...Array<string>(rows).fill(row));
      const code = `for (int row = 1; row <= ${rows}; row++) {\n    for (int col = 1; col <= ${cols}; col++) {\n        if (col > 1) {\n            System.out.print(" ");\n        }\n        System.out.print("*");\n    }\n    System.out.println();\n}`;
      return {
        prompt: {
          en: 'What does this nested loop print?',
          da: 'Hvad udskriver denne indlejrede løkke?',
        },
        explanation: {
          en: `The outer loop controls the rows and runs ${rows} times. For every row the inner loop prints ${cols} stars separated by spaces, so the grid has ${rows} rows of ${cols} stars.`,
          da: `Den ydre løkke styrer rækkerne og kører ${rows} gange. For hver række udskriver den indre løkke ${cols} stjerner adskilt med mellemrum, så gitteret har ${rows} rækker med ${cols} stjerner.`,
        },
        answer,
        distractors: [
          lines(...Array<string>(cols).fill(starRow(rows))),
          starRow(cols),
          lines(...Array<string>(rows).fill('*')),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 2) {
      // Star grid with two while loops; the inner counter must be reset.
      const rows = rng.pick([2, 3, 4]);
      const cols = rng.pick([2, 3, 4].filter((value) => value !== rows));
      const row = starRow(cols);
      const answer = lines(...Array<string>(rows).fill(row));
      const code = `int row = 1;\nwhile (row <= ${rows}) {\n    int col = 1;\n    while (col <= ${cols}) {\n        if (col > 1) {\n            System.out.print(" ");\n        }\n        System.out.print("*");\n        col++;\n    }\n    System.out.println();\n    row++;\n}`;
      return {
        prompt: {
          en: 'What does this nested while loop print?',
          da: 'Hvad udskriver denne indlejrede while-løkke?',
        },
        explanation: {
          en: `col is reset to 1 for every row, so the inner loop prints ${cols} stars each time and the grid gets ${rows} rows. ${revised ? 'Without the reset, only the first row would contain stars; the later rows would be blank.' : 'Without the reset only the first row would be printed.'}`,
          da: `col nulstilles til 1 for hver række, så den indre løkke udskriver ${cols} stjerner hver gang, og gitteret får ${rows} rækker. ${revised ? 'Uden nulstillingen ville kun den første række indeholde stjerner. De øvrige rækker ville være tomme.' : 'Uden nulstillingen ville kun den første række blive udskrevet.'}`,
        },
        answer,
        distractors: [starRow(cols), lines(...Array<string>(cols).fill(starRow(rows))), lines(...Array<string>(rows).fill('*'))],
        code,
        language: 'java',
      };
    }

    if (variant === 3) {
      // Small products table, space separated.
      const rows = 2 + rng.int(3);
      const cols = 3 + rng.int(2);
      const table = (rowCount: number, colCount: number, value: (i: number, j: number) => number) => {
        const out: string[] = [];
        for (let i = 1; i <= rowCount; i += 1) {
          const cells: string[] = [];
          for (let j = 1; j <= colCount; j += 1) cells.push(String(value(i, j)));
          out.push(cells.join(' '));
        }
        return out;
      };
      const answer = lines(...table(rows, cols, (i, j) => i * j));
      const code = `for (int i = 1; i <= ${rows}; i++) {\n    for (int j = 1; j <= ${cols}; j++) {\n        if (j > 1) {\n            System.out.print(" ");\n        }\n        System.out.print(i * j);\n    }\n    System.out.println();\n}`;
      return {
        prompt: {
          en: 'The nested loop prints a small table. What does it look like?',
          da: 'Den indlejrede løkke udskriver en lille tabel. Hvordan ser den ud?',
        },
        explanation: {
          en: `For each row value i, the inner loop prints i * j for j = 1 to ${cols}, so the first row reads ${table(1, cols, (i, j) => i * j)[0]} and the last reads ${table(rows, cols, (i, j) => i * j)[rows - 1]}.`,
          da: `For hver værdi af i udskriver den indre løkke i * j for j = 1 til ${cols}, så første række lyder ${table(1, cols, (i, j) => i * j)[0]} og sidste række ${table(rows, cols, (i, j) => i * j)[rows - 1]}.`,
        },
        answer,
        distractors: [
          lines(...table(rows, cols, (i, j) => i + j)),
          lines(...table(rows, cols - 1, (i, j) => i * j)),
          lines(...table(rows - 1, cols, (i, j) => i * j)),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 4) {
      // for outer, while inner, printing every pair.
      const rows = 2 + rng.int(2);
      const cols = 2 + rng.int(2);
      const pair = (i: number, j: number) => `i: ${i}, j: ${j}`;
      const answer = lines(...range(1, rows).flatMap((i) => range(1, cols).map((j) => pair(i, j))));
      const transposed = lines(...range(1, cols).flatMap((j) => range(1, rows).map((i) => pair(i, j))));
      const swapped = lines(
        ...range(1, rows).flatMap((i) => range(1, cols).map((j) => `j: ${j}, i: ${i}`)),
      );
      const code = `for (int i = 1; i <= ${rows}; i++) {\n    int j = 1;\n    while (j <= ${cols}) {\n        System.out.println("i: " + i + ", j: " + j);\n        j++;\n    }\n}`;
      return {
        prompt: {
          en: 'This loop mixes a for loop and a while loop. What does it print?',
          da: 'Denne løkke blander en for-løkke og en while-løkke. Hvad udskriver den?',
        },
        explanation: {
          en: `The for loop runs ${rows} times; each time, the while loop counts j from 1 to ${cols} and prints one line per pair.`,
          da: `For-løkken kører ${rows} gange; hver gang tæller while-løkken j fra 1 til ${cols} og udskriver én linje pr. par.`,
        },
        answer,
        distractors: [transposed, swapped, lines(...range(1, cols).map((j) => pair(1, j)))],
        code,
        language: 'java',
      };
    }

    if (variant === 5) {
      // break in the inner loop: each outer round counts the same few values.
      const rows = rng.pick([2, 3, 4]);
      let breakAt = 1 + rng.int(3);
      if (rows === 2 && breakAt === 2) breakAt = 3;
      const cols = breakAt + 1 + rng.int(2);
      const answer = String(rows * breakAt);
      const code = `int count = 0;\nfor (int row = 1; row <= ${rows}; row++) {\n    for (int col = 1; col <= ${cols}; col++) {\n        if (col > ${breakAt}) {\n            break;\n        }\n        count++;\n    }\n}\nSystem.out.println(count);`;
      return {
        prompt: {
          en: 'The inner loop stops early with break. What does the code print?',
          da: 'Den indre løkke stopper tidligt med break. Hvad udskriver koden?',
        },
        explanation: {
          en: `break only leaves the inner loop, so each of the ${rows} outer rounds counts ${breakAt} ${breakAt === 1 ? 'value' : 'values'}: ${rows} × ${breakAt} = ${rows * breakAt}.`,
          da: `break afslutter kun den indre løkke, så hver af de ${rows} ydre runder tæller ${breakAt} ${breakAt === 1 ? 'værdi' : 'værdier'}: ${rows} × ${breakAt} = ${rows * breakAt}.`,
        },
        answer,
        distractors: [String(rows * cols), String(breakAt), String(rows + breakAt)],
        code,
        language: 'java',
      };
    }

    // Plain iteration count: the inner body runs rows × cols times.
    const rows = rng.pick([2, 3, 4]);
    const cols = rows === 2 ? rng.pick([3, 4]) : rng.pick([2, 3, 4]);
    const answer = String(rows * cols);
    const code = `int count = 0;\nfor (int i = 1; i <= ${rows}; i++) {\n    for (int j = 1; j <= ${cols}; j++) {\n        count++;\n    }\n}\nSystem.out.println(count);`;
    return {
      prompt: {
        en: 'How many times does the inner loop body run? The code counts it.',
        da: 'Hvor mange gange kører den indre løkkes krop? Koden tæller det.',
      },
      explanation: {
        en: `The inner loop runs ${cols} times for each of the ${rows} outer iterations, so the body runs ${rows} × ${cols} = ${rows * cols} times.`,
        da: `Den indre løkke kører ${cols} gange for hver af de ${rows} ydre iterationer, så kroppen kører ${rows} × ${cols} = ${rows * cols} gange.`,
      },
      answer,
      distractors: [String(rows + cols), String(cols), String(rows * (cols + 1))],
      code,
      language: 'java',
    };
  }),

  // --------------------------------------------------------------- array-index
  template('array-index', 'java.23-arrays', 'Array Indexes', 'java', (rng) => {
    const variant = rng.int(7);

    if (variant === 0) {
      // Read one element.
      const values = rng.pick([
        [10, 20, 30, 40, 50],
        [15, 25, 35, 45, 55],
        [20, 40, 60, 80, 100],
      ]).slice();
      rng.shuffle(values);
      const index = rng.int(5);
      const answer = String(values[index]);
      const code = `int[] numbers = {${values.join(', ')}};\nint number = numbers[${index}];\nSystem.out.println(number);`;
      return {
        prompt: {
          en: 'What does this code print?',
          da: 'Hvad udskriver denne kode?',
        },
        explanation: {
          en: `Indexes start at 0, so numbers[${index}] is the ${ordinal(index)} element: ${values[index]}.`,
          da: `Indekser starter på 0, så numbers[${index}] er det ${ORDINAL_DA[index]} element: ${values[index]}.`,
        },
        answer,
        distractors: distinct(
          ...[
            index > 0 ? String(values[index - 1]) : '',
            index < 4 ? String(values[index + 1]) : '',
            index !== 0 ? String(values[0]) : '',
            index !== 4 ? String(values[4]) : '',
            '5',
          ].filter(Boolean),
        ),
        code,
        language: 'java',
      };
    }

    if (variant === 1) {
      // Replace an element and print the whole array.
      const values = rng.pick([
        [10, 20, 30, 40, 50],
        [15, 25, 35, 45, 55],
      ]).slice();
      rng.shuffle(values);
      const index = 1 + rng.int(3);
      const replacement = rng.pick([100, 99, 42, 7].filter((value) => !values.includes(value)));
      const cells = values.map(String);
      const updated = withAt(cells, index, String(replacement));
      const answer = `[${updated.join(', ')}]`;
      const code = `int[] numbers = {${values.join(', ')}};\nnumbers[${index}] = ${replacement};\nSystem.out.println(Arrays.toString(numbers));`;
      return {
        prompt: {
          en: 'The array is changed and then printed. What does it print?',
          da: 'Arrayet ændres og udskrives derefter. Hvad udskriver det?',
        },
        explanation: {
          en: `The assignment replaces the element at index ${index} with ${replacement}; Arrays.toString then shows the whole array.`,
          da: `Tildelingen erstatter elementet på indeks ${index} med ${replacement}; derefter viser Arrays.toString hele arrayet.`,
        },
        answer,
        distractors: [
          `[${withAt(cells, index + 1, String(replacement)).join(', ')}]`,
          `[${[...values, replacement].join(', ')}]`,
          `[${cells.join(', ')}]`,
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 2) {
      // The last element via length - 1.
      const values = rng.pick([
        [10, 20, 30, 40, 50],
        [15, 25, 35, 45, 55],
        [20, 40, 60, 80, 100],
      ]).slice();
      rng.shuffle(values);
      const answer = String(values[4]);
      const code = `int[] numbers = {${values.join(', ')}};\nSystem.out.println(numbers[numbers.length - 1]);`;
      return {
        prompt: {
          en: 'What does this code print?',
          da: 'Hvad udskriver denne kode?',
        },
        explanation: {
          en: `The last valid index is numbers.length - 1, so the expression reads the final element of the array: ${values[4]}.`,
          da: `Det sidste gyldige indeks er numbers.length - 1, så udtrykket læser arrayets sidste element: ${values[4]}.`,
        },
        answer,
        distractors: [String(values[0]), String(values[3]), 'ArrayIndexOutOfBoundsException'],
        code,
        language: 'java',
      };
    }

    if (variant === 3) {
      // Default values in a fresh array.
      const size = 3 + rng.int(2);
      const assigned = rng.shuffle([5, 12, 30, 48]).slice(0, 2);
      const answer = '0';
      const code = `int[] numbers = new int[${size}];\nnumbers[0] = ${assigned[0]};\nnumbers[1] = ${assigned[1]};\nSystem.out.println(numbers[${size - 1}]);`;
      return {
        prompt: {
          en: 'What does this code print?',
          da: 'Hvad udskriver denne kode?',
        },
        explanation: {
          en: `new int[${size}] fills every element with the default value 0. Only indexes 0 and 1 are assigned, so numbers[${size - 1}] is still 0.`,
          da: `new int[${size}] fylder hvert element med standardværdien 0. Kun indeks 0 og 1 får værdier, så numbers[${size - 1}] er stadig 0.`,
        },
        answer,
        distractors: [String(assigned[1]), 'null', 'ArrayIndexOutOfBoundsException'],
        code,
        language: 'java',
      };
    }

    if (variant === 4) {
      // For-each sum of prices.
      const prices = rng.shuffle([19.5, 25.5, 12.75, 7.25, 30.5, 4.5]).slice(0, 3);
      const total = prices.reduce((sum, price) => sum + price, 0);
      const answer = javaDouble(total);
      const code = `double[] prices = {${prices.join(', ')}};\ndouble total = 0;\n\nfor (double price : prices) {\n    total += price;\n}\n\nSystem.out.println(total);`;
      return {
        prompt: {
          en: 'The loop adds up all the prices. What does it print?',
          da: 'Løkken lægger alle priserne sammen. Hvad udskriver koden?',
        },
        explanation: {
          en: `The for-each loop visits every element and adds it to total, so the program prints the sum ${total}.`,
          da: `For-each-løkken besøger hvert element og lægger det til total, så programmet udskriver summen ${total}.`,
        },
        answer,
        distractors: [
          javaDouble(total - prices[0]),
          javaDouble(total - prices[1]),
          javaDouble(total - prices[2]),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 5) {
      // Read one cell of a 2D array.
      const grid: number[][] = [];
      const pool = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      for (let row = 0; row < 3; row += 1) grid.push(pool.slice(row * 3, row * 3 + 3));
      const r = rng.int(3);
      const c = rng.int(3);
      const answer = String(grid[r][c]);
      const code = `int[][] numbers = {\n    {${grid[0].join(', ')}},\n    {${grid[1].join(', ')}},\n    {${grid[2].join(', ')}}\n};\nSystem.out.println(numbers[${r}][${c}]);`;
      const isAnswer = (row: number, col: number) => row === r && col === c;
      const picked: Array<[number, number]> = [];
      const consider = (row: number, col: number) => {
        if (
          row >= 0 && row < 3 && col >= 0 && col < 3 &&
          !isAnswer(row, col) &&
          !picked.some(([pr, pc]) => pr === row && pc === col)
        ) {
          picked.push([row, col]);
        }
      };
      consider(c, r); // the transposed cell, a classic mix-up
      consider(r === 0 ? 1 : r - 1, c);
      consider(r === 2 ? 1 : r + 1, c);
      consider(r, c === 0 ? 1 : c - 1);
      consider(r, c === 2 ? 1 : c + 1);
      for (let row = 0; row < 3 && picked.length < 3; row += 1) {
        for (let col = 0; col < 3 && picked.length < 3; col += 1) consider(row, col);
      }
      return {
        prompt: {
          en: 'What does this code print?',
          da: 'Hvad udskriver denne kode?',
        },
        explanation: {
          en: `The first index picks the row and the second the column, so numbers[${r}][${c}] is the value ${grid[r][c]}.`,
          da: `Det første indeks vælger rækken og det andet kolonnen, så numbers[${r}][${c}] er værdien ${grid[r][c]}.`,
        },
        answer,
        distractors: picked.map(([row, col]) => String(grid[row][col])),
        code,
        language: 'java',
      };
    }

    // Rows and columns of a fresh 2D array.
    const rows = 2 + rng.int(3);
    const cols = rows + 1 + rng.int(2);
    const answer = `${rows} ${cols}`;
    const code = `int[][] matrix = new int[${rows}][${cols}];\nSystem.out.println(matrix.length + " " + matrix[0].length);`;
    return {
      prompt: {
        en: 'What does this code print?',
        da: 'Hvad udskriver denne kode?',
      },
      explanation: {
        en: `matrix.length is the number of rows (${rows}) and matrix[0].length is the number of columns in the first row (${cols}).`,
        da: `matrix.length er antal rækker (${rows}), og matrix[0].length er antal kolonner i første række (${cols}).`,
      },
      answer,
      distractors: [`${cols} ${rows}`, String(rows * cols), String(rows)],
      code,
      language: 'java',
    };
  }),

  // ------------------------------------------------------------- arraylist-ops
  template('arraylist-ops', 'java.25-arraylists', 'Common ArrayList Methods', 'java', (rng) => {
    const variant = rng.int(6);

    if (variant === 0) {
      // add(index, value) inserts and shifts.
      const fruits = rng.shuffle(['Apple', 'Banana', 'Cherry', 'Orange', 'Kiwi', 'Mango', 'Pear', 'Plum']);
      const [first, second, third, inserted] = fruits;
      const index = 1 + rng.int(2);
      const answer = showList(insertAt([first, second, third], index, inserted));
      const code = `ArrayList<String> fruits = new ArrayList<>();\nfruits.add("${first}");\nfruits.add("${second}");\nfruits.add("${third}");\nfruits.add(${index}, "${inserted}");\nSystem.out.println(fruits);`;
      return {
        prompt: {
          en: 'The list is built and printed. What does the code print?',
          da: 'Listen bygges og udskrives. Hvad udskriver koden?',
        },
        explanation: {
          en: `add(${index}, "${inserted}") inserts before the element that had index ${index} and shifts the rest to the right, so "${inserted}" ends up at index ${index}.`,
          da: `add(${index}, "${inserted}") indsætter foran elementet, som havde indeks ${index}, og flytter resten mod højre, så "${inserted}" ender på indeks ${index}.`,
        },
        answer,
        distractors: [
          showList([first, second, third, inserted]),
          showList(withAt([first, second, third], index, inserted)),
          showList([first, second, third]),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 1) {
      // remove(index) on an Integer list: the int is an index, not a value.
      const values = rng.shuffle([10, 20, 30, 40, 50]).slice(0, 3);
      const cells = values.map(String);
      const removeAt = rng.int(2);
      const answer = showList(withoutAt(cells, removeAt));
      const code = `ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(${values[0]});\nnumbers.add(${values[1]});\nnumbers.add(${values[2]});\nnumbers.remove(${removeAt});\nSystem.out.println(numbers);`;
      return {
        prompt: {
          en: 'The list contains whole numbers. What does it print after remove()?',
          da: 'Listen indeholder hele tal. Hvad udskriver den efter remove()?',
        },
        explanation: {
          en: `With ArrayList<Integer>, an int passed to remove() is treated as an index, so remove(${removeAt}) removes the element at index ${removeAt} (${values[removeAt]}).`,
          da: `Ved ArrayList<Integer> tolkes en int, der gives til remove(), som et indeks, så remove(${removeAt}) fjerner elementet på indeks ${removeAt} (${values[removeAt]}).`,
        },
        answer,
        distractors: [
          showList(cells),
          ...[0, 1, 2].filter((position) => position !== removeAt).map((position) => showList(withoutAt(cells, position))),
        ].slice(0, 3),
        code,
        language: 'java',
      };
    }

    if (variant === 2) {
      // set(index, value) replaces without changing the size.
      const colors = rng.shuffle(['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Pink', 'Black', 'White']);
      const [first, second, third, replacement] = colors;
      const index = rng.int(3);
      const answer = showList(withAt([first, second, third], index, replacement));
      const code = `ArrayList<String> colors = new ArrayList<>();\ncolors.add("${first}");\ncolors.add("${second}");\ncolors.add("${third}");\ncolors.set(${index}, "${replacement}");\nSystem.out.println(colors);`;
      return {
        prompt: {
          en: 'What does the code print after set()?',
          da: 'Hvad udskriver koden efter set()?',
        },
        explanation: {
          en: `set(${index}, "${replacement}") replaces the element at index ${index}; set() never changes the size, so the list still has 3 elements.`,
          da: `set(${index}, "${replacement}") erstatter elementet på indeks ${index}; set() ændrer aldrig størrelsen, så listen har stadig 3 elementer.`,
        },
        answer,
        distractors: [
          showList([first, second, third, replacement]),
          showList(withAt([first, second, third], (index + 1) % 3, replacement)),
          showList([first, second, third]),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 3) {
      // get(index) with the 0-based trap.
      const names = rng.shuffle(['Alice', 'Bob', 'Charlie', 'Diana', 'Erik', 'Freja']).slice(0, 4);
      const index = 1 + rng.int(2);
      const answer = names[index];
      const code = `ArrayList<String> names = new ArrayList<>();\nnames.add("${names[0]}");\nnames.add("${names[1]}");\nnames.add("${names[2]}");\nnames.add("${names[3]}");\nSystem.out.println(names.get(${index}));`;
      return {
        prompt: {
          en: 'What does this code print?',
          da: 'Hvad udskriver denne kode?',
        },
        explanation: {
          en: `Indexes start at 0, so get(${index}) returns the ${ordinal(index)} element: ${names[index]}.`,
          da: `Indekser starter på 0, så get(${index}) returnerer det ${ORDINAL_DA[index]} element: ${names[index]}.`,
        },
        answer,
        distractors: distinct(
          names[index - 1],
          names[index + 1],
          names[0],
          names[3],
        ),
        code,
        language: 'java',
      };
    }

    if (variant === 4) {
      // indexOf returns the first match even when duplicates exist.
      const colors = rng.shuffle(['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Pink']).slice(0, 2);
      const [target, filler] = colors;
      const firstAt = rng.int(2); // 0 or 1
      const list =
        firstAt === 0 ? [target, filler, target, filler] : [filler, target, filler, target];
      const lastAt = firstAt === 0 ? 2 : 3;
      const answer = String(firstAt);
      const code = `ArrayList<String> colors = new ArrayList<>();\n${list.map((color) => `colors.add("${color}");`).join('\n')}\nSystem.out.println(colors.indexOf("${target}"));`;
      return {
        prompt: {
          en: 'The list contains a duplicate. What does indexOf print?',
          da: 'Listen indeholder et dublet-element. Hvad udskriver indexOf?',
        },
        explanation: {
          en: `indexOf("${target}") returns the index of the first match, ${firstAt}. The copy at index ${lastAt} is ignored.`,
          da: `indexOf("${target}") returnerer indekset på den første forekomst, ${firstAt}. Kopien på indeks ${lastAt} ignoreres.`,
        },
        answer,
        distractors: [String(lastAt), String(firstAt + 1), '-1'],
        code,
        language: 'java',
      };
    }

    // Changing the for-each variable does not change the list.
    const values = rng.shuffle([1, 2, 3, 4, 5]).slice(0, 3);
    const cells = values.map(String);
    const answer = showList(cells);
    const doubled = cells.map((value) => String(Number(value) * 2));
    const code = `ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(${values[0]});\nnumbers.add(${values[1]});\nnumbers.add(${values[2]});\n\nfor (int number : numbers) {\n    number *= 2;\n}\n\nSystem.out.println(numbers);`;
    return {
      prompt: {
        en: 'The loop tries to double every number. What does the list print?',
        da: 'Løkken forsøger at fordoble hvert tal. Hvad udskriver listen?',
      },
      explanation: {
        en: 'The for-each variable holds a copy of the element. Doubling it does not touch the list, which still prints its original values.',
        da: 'For-each-variablen holder en kopi af elementet. At fordoble kopien ændrer ikke listen, som stadig udskriver sine oprindelige værdier.',
      },
      answer,
      distractors: [
        showList(doubled),
        showList([doubled[0], cells[1], cells[2]]),
        showList([cells[0], cells[1], doubled[2]]),
      ],
      code,
      language: 'java',
    };
  }),

  // ------------------------------------------------------------------ dispatch
  template('dispatch', 'java.30-inheritance', 'Polymorphism', 'java', (rng) => {
    const variant = rng.int(7);

    if (variant === 0) {
      // Overridden makeSound, inherited eat.
      const answer = lines('Woof', 'Meow', 'Animal is eating', 'Animal is eating');
      const code = `class Animal {\n    void makeSound() {\n        System.out.println("Animal makes a sound");\n    }\n\n    void eat() {\n        System.out.println("Animal is eating");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Woof");\n    }\n}\n\nclass Cat extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Meow");\n    }\n}\n\nDog dog = new Dog();\nCat cat = new Cat();\n\ndog.makeSound();\ncat.makeSound();\ndog.eat();\ncat.eat();`;
      return {
        prompt: {
          en: 'What does this code print?',
          da: 'Hvad udskriver denne kode?',
        },
        explanation: {
          en: 'Dog and Cat override makeSound(), but eat() is only defined in Animal and is inherited unchanged, so both animals print Animal is eating.',
          da: 'Dog og Cat overskriver makeSound(), men eat() findes kun i Animal og nedarves uændret, så begge dyr udskriver Animal is eating.',
        },
        answer,
        distractors: [
          lines('Woof', 'Meow', 'Dog is eating', 'Cat is eating'),
          lines('Animal makes a sound', 'Animal makes a sound', 'Animal is eating', 'Animal is eating'),
          lines('Meow', 'Woof', 'Animal is eating', 'Animal is eating'),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 1) {
      // super.method() runs the superclass part first.
      const food = rng.pick(['Dog is eating dog food', 'Dog eats from its bowl']);
      const answer = lines('Animal is eating', food);
      const code = `class Animal {\n    void eat() {\n        System.out.println("Animal is eating");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void eat() {\n        super.eat();\n        System.out.println("${food}");\n    }\n}\n\nnew Dog().eat();`;
      return {
        prompt: {
          en: 'Dog.eat() overrides eat() and calls super.eat() first. What does the code print?',
          da: 'Dog.eat() overskriver eat() og kalder super.eat() først. Hvad udskriver koden?',
        },
        explanation: {
          en: 'super.eat() runs the Animal version first, then the rest of the Dog body prints its own line.',
          da: 'super.eat() kører først Animal-versionen, derefter udskriver resten af Dog-kroppen sin egen linje.',
        },
        answer,
        distractors: [food, lines(food, 'Animal is eating'), 'Animal is eating'],
        code,
        language: 'java',
      };
    }

    if (variant === 2) {
      // Implicit super() runs the superclass constructor first.
      const [superMessage, subMessage] = rng.pick([
        ['Animal constructor', 'Dog constructor'],
        ['Animal created', 'Dog created'],
      ]);
      const answer = lines(superMessage, subMessage);
      const code = `class Animal {\n    Animal() {\n        System.out.println("${superMessage}");\n    }\n}\n\nclass Dog extends Animal {\n    Dog() {\n        System.out.println("${subMessage}");\n    }\n}\n\nDog dog = new Dog();`;
      return {
        prompt: {
          en: 'A new Dog is created. What does the program print?',
          da: 'Der oprettes en ny Dog. Hvad udskriver programmet?',
        },
        explanation: {
          en: 'Dog() has no explicit super() call, so Java inserts one. The superclass constructor runs first, then the rest of the Dog constructor.',
          da: 'Dog() har intet eksplicit super()-kald, så Java indsætter et. Konstruktøren i superklassen kører først, derefter resten af Dog-konstruktøren.',
        },
        answer,
        distractors: [lines(subMessage, superMessage), subMessage, superMessage],
        code,
        language: 'java',
      };
    }

    if (variant === 3) {
      // Field hiding: this.name and super.name differ.
      const answer = lines('Dog', 'Animal');
      const code = `class Animal {\n    String name = "Animal";\n}\n\nclass Dog extends Animal {\n    String name = "Dog";\n\n    void show() {\n        System.out.println(this.name);\n        System.out.println(super.name);\n    }\n}\n\nnew Dog().show();`;
      return {
        prompt: {
          en: 'What does show() print?',
          da: 'Hvad udskriver show()?',
        },
        explanation: {
          en: 'this.name reads the field declared in Dog, while super.name reads the hidden field declared in Animal.',
          da: 'this.name læser feltet, der er erklæret i Dog, mens super.name læser det skjulte felt, der er erklæret i Animal.',
        },
        answer,
        distractors: [lines('Animal', 'Dog'), lines('Dog', 'Dog'), lines('Animal', 'Animal')],
        code,
        language: 'java',
      };
    }

    if (variant === 4) {
      // instanceof selects a branch by the actual object type.
      const kind = rng.pick(['Dog', 'Cat', 'Animal']);
      const branchFor: Record<string, string> = { Dog: 'Woof', Cat: 'Meow', Animal: 'Unknown animal' };
      const answer = branchFor[kind];
      const code = `class Animal {\n}\n\nclass Dog extends Animal {\n}\n\nclass Cat extends Animal {\n}\n\nAnimal animal = new ${kind}();\n\nif (animal instanceof Dog) {\n    System.out.println("Woof");\n} else if (animal instanceof Cat) {\n    System.out.println("Meow");\n} else {\n    System.out.println("Unknown animal");\n}`;
      return {
        prompt: {
          en: 'What does this instanceof check print?',
          da: 'Hvad udskriver denne instanceof-test?',
        },
        explanation: {
          en: `instanceof looks at the actual object type, and that is ${kind === 'Animal' ? 'an' : 'a'} ${kind}, so the ${kind === 'Animal' ? 'else' : kind}-branch runs and prints ${answer}.`,
          da: `instanceof ser på objektets faktiske type, og det er en ${kind}, så ${kind === 'Animal' ? 'else-grenen' : `${kind}-grenen`} kører og udskriver ${answer}.`,
        },
        answer,
        distractors: [
          branchFor[kind === 'Dog' ? 'Cat' : 'Dog'],
          branchFor[kind === 'Animal' ? 'Cat' : 'Animal'],
          lines(branchFor.Dog, branchFor.Cat),
        ],
        code,
        language: 'java',
      };
    }

    if (variant === 5) {
      // Polymorphism through a collection.
      const pattern = rng.pick(['DCD', 'DC', 'CDC']);
      const soundFor: Record<string, string> = { D: 'Woof', C: 'Meow' };
      const animals = pattern.split('');
      const answer = lines(...animals.map((kind) => soundFor[kind]));
      const code = `class Animal {\n    void makeSound() {\n        System.out.println("Animal makes a sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Woof");\n    }\n}\n\nclass Cat extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Meow");\n    }\n}\n\nArrayList<Animal> animals = new ArrayList<>();\n${animals.map((kind) => `animals.add(new ${kind === 'D' ? 'Dog' : 'Cat'}());`).join('\n')}\n\nfor (Animal animal : animals) {\n    animal.makeSound();\n}`;
      return {
        prompt: {
          en: 'Each animal in the list makes its own sound. What is printed?',
          da: 'Hvert dyr i listen laver sin egen lyd. Hvad udskrives?',
        },
        explanation: {
          en: 'The overridden makeSound() is chosen by the actual object type at runtime, so the list prints one sound per element in list order.',
          da: 'Den overskrevne makeSound() vælges efter objektets faktiske type ved kørsel, så listen udskriver én lyd pr. element i liste-rækkefølge.',
        },
        answer,
        distractors: [
          lines(...Array<string>(animals.length).fill('Animal makes a sound')),
          lines(...animals.map((kind) => (kind === 'D' ? 'Meow' : 'Woof'))),
          lines(...animals.map(() => soundFor[pattern[0]])),
        ],
        code,
        language: 'java',
      };
    }

    // Reassignment through the same variable.
    const answer = lines('Woof', 'Meow');
    const code = `class Animal {\n    void makeSound() {\n        System.out.println("Animal makes a sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Woof");\n    }\n}\n\nclass Cat extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Meow");\n    }\n}\n\nAnimal animal = new Dog();\n\nanimal.makeSound();\n\nanimal = new Cat();\n\nanimal.makeSound();`;
    return {
      prompt: {
        en: 'The variable gets a new object. What does the code print?',
        da: 'Variablen får tildelt et nyt objekt. Hvad udskriver koden?',
      },
      explanation: {
        en: 'The reference type stays Animal, but after animal = new Cat() the actual object is a Cat, so the second call prints the Cat implementation.',
        da: 'Referencetypen er stadig Animal, men efter animal = new Cat() er det faktiske objekt en Cat, så det andet kald udskriver Cat-implementeringen.',
      },
      answer,
      distractors: [
        lines('Woof', 'Woof'),
        lines('Animal makes a sound', 'Animal makes a sound'),
        lines('Woof', 'Animal makes a sound'),
      ],
      code,
      language: 'java',
    };
  }),
];
