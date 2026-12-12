import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.20-nested-loops';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s05']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Nested `for` Loops
    b.output({
      slug: 'print-before-inner-loop',
      section: 'Nested `for` Loops',
      code: 'for (int row = 1; row <= 2; row++) {\n    System.out.print("Row " + row + ": ");\n    for (int col = 1; col <= 3; col++) {\n        System.out.print(col);\n    }\n    System.out.println();\n}',
      options: [
        'Row 1: 123\nRow 2: 123',
        'Row 1: 123',
        '123\n123',
        'Row 1: Row 2: 123123',
      ],
      answer: 0,
      explanation: {
        en: 'The label is printed once per outer iteration, before the inner loop, so each row starts with "Row" and its number. The inner loop then adds the three column digits and println ends the row.',
        da: 'Labelen udskrives én gang pr. ydre iteration, før den indre løkke, så hver række begynder med "Row" og dens nummer. Den indre løkke tilføjer derefter de tre kolonnetal, og println afslutter rækken.',
      },
    }),
    b.output({
      slug: 'star-grid-three-by-five',
      section: 'Nested `for` Loops',
      code: 'for (int row = 1; row <= 3; row++) {\n    for (int col = 1; col <= 5; col++) {\n        System.out.print("#");\n    }\n    System.out.println();\n}',
      options: ['#####\n#####\n#####', '###\n###\n###\n###\n###', '#####', '###############'],
      answer: 0,
      explanation: {
        en: 'The outer loop repeats three times, so there are three rows. For each row the inner loop prints five # characters, and the println after the inner loop ends the row.',
        da: 'Den ydre løkke gentages tre gange, så der er tre rækker. For hver række udskriver den indre løkke fem #-tegn, og println efter den indre løkke afslutter rækken.',
      },
    }),
    retire(b.matrix({
      slug: 'for-loop-roles',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Is each statement about nested for loops true or false?',
        da: 'Er hvert udsagn om indlejrede for-løkker sandt eller falsk?',
      },
      rows: [
        [{ en: 'The outer loop controls the rows.', da: 'Den ydre løkke styrer rækkerne.' }, 0],
        [
          {
            en: 'The inner loop runs completely for every iteration of the outer loop.',
            da: 'Den indre løkke kører helt igennem for hver iteration af den ydre løkke.',
          },
          0,
        ],
        [
          {
            en: 'The inner loop starts again from its initial value for each new outer iteration.',
            da: 'Den indre løkke starter forfra ved sin startværdi for hver ny iteration af den ydre løkke.',
          },
          0,
        ],
        [{ en: 'The inner loop runs only once in total.', da: 'Den indre løkke kører kun én gang i alt.' }, 1],
        [{ en: 'Both loops must count to the same value.', da: 'Begge løkker skal tælle til den samme værdi.' }, 1],
      ],
      explanation: {
        en: 'The outer loop repeats the rows, and for each row the inner loop runs its full count from the start. The two bounds are independent, so they need not be equal.',
        da: 'Den ydre løkke gentager rækkerne, og for hver række kører den indre løkke hele sit antal fra starten. De to grænser er uafhængige, så de behøver ikke være ens.',
      },
    })),
    b.matrix({
      slug: 'for-loop-roles-grid',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'A grid program uses two for loops: the outer loop counts the rows and the inner loop counts the columns. The inner loop is written inside the outer loop, and neither loop contains a break or a continue. Is each statement about this program true or false?',
        da: 'Et gridprogram bruger to for-løkker: den ydre løkke tæller rækkerne, og den indre løkke tæller kolonnerne. Den indre løkke er skrevet inde i den ydre, og ingen af løkkerne indeholder break eller continue. Er hvert udsagn om programmet sandt eller falsk?',
      },
      rows: [
        [{ en: 'The outer loop controls the rows.', da: 'Den ydre løkke styrer rækkerne.' }, 0],
        [
          {
            en: 'The inner loop runs through all columns for every iteration of the outer loop.',
            da: 'Den indre løkke gennemløber alle kolonner for hver iteration af den ydre løkke.',
          },
          0,
        ],
        [
          {
            en: 'The inner loop starts again from its initial value for each new outer iteration.',
            da: 'Den indre løkke starter forfra ved sin startværdi for hver ny iteration af den ydre løkke.',
          },
          0,
        ],
        [{ en: 'The inner loop runs only once in total.', da: 'Den indre løkke kører kun én gang i alt.' }, 1],
        [{ en: 'Both loops must count to the same value.', da: 'Begge løkker skal tælle til den samme værdi.' }, 1],
      ],
      explanation: {
        en: 'The outer loop repeats the rows, and for each row the inner loop runs through all its columns from the start. The two bounds are independent, so they need not be equal.',
        da: 'Den ydre løkke gentager rækkerne, og for hver række gennemløber den indre løkke alle kolonnerne fra starten. De to grænser er uafhængige, så de behøver ikke være ens.',
      },
    }),
    b.match({
      slug: 'grid-line-roles',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Each line below is wrong in a grid program. Match it to the fix it needs.',
        da: 'Hver linje nedenfor er forkert i et grid-program. Match den med den rettelse, den har brug for.',
      },
      pairs: [
        [
          { code: 'for (int col = 1; col <= 3; col++)  // 4 by 4 grid' },
          { en: 'Change the bound to col <= 4', da: 'Ændr grænsen til col <= 4' },
        ],
        [
          { code: 'System.out.println("*");  // inside the inner loop' },
          { en: 'Use print so the stars stay on one row', da: 'Brug print, så stjernerne bliver på samme række' },
        ],
        [
          { code: 'System.out.println();  // inside the inner loop' },
          { en: 'Move it after the inner loop to end the row once', da: 'Flyt den efter den indre løkke, så rækken afsluttes én gang' },
        ],
        [
          { code: 'for (int row = 1; row <= 4; row--)  // four rows' },
          { en: 'Count upward with row++', da: 'Tæl opad med row++' },
        ],
      ],
      explanation: {
        en: 'A 4 by 4 grid needs both bounds at 4, print inside the inner loop, and one println after the inner loop per row. Counting row downward moves away from the stop condition.',
        da: 'Et 4 gange 4-grid kræver begge grænser på 4, print inde i den indre løkke og én println efter den indre løkke pr. række. At tælle row nedad fjerner sig fra stopbetingelsen.',
      },
    }),
    retire(b.categorise({
      slug: 'nested-or-single-task',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Sort each task by whether it needs a nested loop or one loop is enough.',
        da: 'Sortér hver opgave efter, om den kræver en indlejret løkke, eller om én løkke er nok.',
      },
      categories: [
        { en: 'Needs a nested loop', da: 'Kræver en indlejret løkke' },
        { en: 'One loop is enough', da: 'Én løkke er nok' },
      ],
      items: [
        [{ en: 'Print a 5 by 5 grid of stars', da: 'Udskriv et 5 gange 5-grid af stjerner' }, 0],
        [{ en: 'Print the numbers 1 to 10 on one line', da: 'Udskriv tallene 1 til 10 på én linje' }, 1],
        [{ en: 'Print a multiplication table from 1 to 10', da: 'Udskriv en multiplikationstabel fra 1 til 10' }, 0],
        [{ en: 'Sum all the numbers in an array', da: 'Læg alle tallene i et array sammen' }, 1],
        [
          { en: 'Print every seat in a cinema with rows and seats per row', da: 'Udskriv hvert sæde i en biograf med rækker og sæder pr. række' },
          0,
        ],
        [{ en: 'Print the even numbers from 2 to 20', da: 'Udskriv de lige tal fra 2 til 20' }, 1],
      ],
      explanation: {
        en: 'A task needs two loops when every item of one series must be combined with every item of another, as in a grid or a table. Walking through a single series only needs one loop.',
        da: 'En opgave kræver to løkker, når hvert element i én serie skal kombineres med hvert element i en anden, som i et grid eller en tabel. Gennemløb af én serie kræver kun én løkke.',
      },
    })),
    b.categorise({
      slug: 'nested-or-single-task-fit',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Sort each task by whether nested loops fit it best, or one loop is enough.',
        da: 'Sortér hver opgave efter, om indlejrede løkker passer bedst, eller om én løkke er nok.',
      },
      categories: [
        { en: 'Fits well with nested loops', da: 'Passer godt til indlejrede løkker' },
        { en: 'One loop is enough', da: 'Én løkke er nok' },
      ],
      items: [
        [{ en: 'Print a 5 by 5 grid of stars', da: 'Udskriv et 5 gange 5-grid af stjerner' }, 0],
        [{ en: 'Print the numbers 1 to 10 on one line', da: 'Udskriv tallene 1 til 10 på én linje' }, 1],
        [{ en: 'Print a multiplication table from 1 to 10', da: 'Udskriv en multiplikationstabel fra 1 til 10' }, 0],
        [{ en: 'Sum all the numbers in an array', da: 'Læg alle tallene i et array sammen' }, 1],
        [
          { en: 'Print every seat in a cinema with rows and seats per row', da: 'Udskriv hvert sæde i en biograf med rækker og sæder pr. række' },
          0,
        ],
        [{ en: 'Print the even numbers from 2 to 20', da: 'Udskriv de lige tal fra 2 til 20' }, 1],
      ],
      explanation: {
        en: 'A task fits two nested loops best when every item of one series must be combined with every item of another, as in a grid or a table. A single counter can flatten such a task with division and remainder, but two counters express it directly. Walking through a single series only needs one loop.',
        da: 'En opgave passer bedst med to indlejrede løkker, når hvert element i én serie skal kombineres med hvert element i en anden, som i et grid eller en tabel. Én tæller kan fladtrykke sådan en opgave med division og rest, men to tællere udtrykker den direkte. Gennemløb af én serie kræver kun én løkke.',
      },
    }),
    b.output({
      slug: 'triangle-rows',
      section: 'Nested `for` Loops',
      code: 'for (int row = 1; row <= 3; row++) {\n    for (int col = row; col <= 3; col++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      options: ['***\n**\n*', '*\n**\n***', '***\n***\n***', '**\n**\n**'],
      answer: 0,
      explanation: {
        en: 'The inner loop starts at col = row, so row 1 prints three stars, row 2 prints two and row 3 prints one. The stopping value stays 3, but the starting point moves with the row.',
        da: 'Den indre løkke starter ved col = row, så række 1 udskriver tre stjerner, række 2 udskriver to og række 3 udskriver én. Stopværdien er stadig 3, men startpunktet flytter sig med rækken.',
      },
    }),
    b.single({
      slug: 'inner-loop-inside-outer',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'A learner wants a 4 by 4 grid but wrote the two for loops one after the other instead of nesting them. What does the code print?',
        da: 'En elev vil have et 4 gange 4-grid, men skrev de to for-løkker efter hinanden i stedet for at indlejre dem. Hvad udskriver koden?',
      },
      code: 'for (int row = 1; row <= 4; row++) {\n    System.out.print("*");\n}\nfor (int col = 1; col <= 4; col++) {\n    System.out.print("*");\n}',
      options: [
        { en: '********', da: '********' },
        { en: '****\n****\n****\n****', da: '****\n****\n****\n****' },
        { en: '****', da: '****' },
        { en: '****\n****', da: '****\n****' },
      ],
      answer: 0,
      explanation: {
        en: 'The loops are sequential, not nested, so each runs four times one after the other and all eight stars land on a single line. Put the column loop inside the row loop and call println() after each column loop, so that every row ends on its own line.',
        da: 'Løkkerne er sekventielle, ikke indlejrede, så hver kører fire gange efter hinanden, og alle otte stjerner havner på én linje. Læg kolonneløkken inde i rækkeløkken, og kald `println()` efter hver kolonneløkke, så hver række afsluttes på sin egen linje.',
      },
    }),
    b.bug({
      slug: 'grid-too-narrow',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'The code should print a 4 by 4 grid of stars, but each row has only three stars. Mark the line with the bug.',
        da: 'Koden skal udskrive et 4 gange 4-grid af stjerner, men hver række har kun tre stjerner. Markér linjen med fejlen.',
      },
      code: 'for (int row = 1; row <= 4; row++) {\n    for (int col = 1; col <= 3; col++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      line: 2,
      explanation: {
        en: 'The inner loop stops at col 3, so only three stars are printed per row. The condition on line 2 must be col <= 4 to fill the 4 by 4 grid.',
        da: 'Den indre løkke stopper ved col 3, så der udskrives kun tre stjerner pr. række. Betingelsen på linje 2 skal være col <= 4 for at fylde 4 gange 4-gridet.',
      },
    }),
    { ...b.typed({
      slug: 'inner-header-six-columns',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Write the header of the inner for loop so that each of the three rows contains exactly six stars. Use col as the counter, start at 1 and count upward.',
        da: 'Skriv hovedet på den indre for-løkke, så hver af de tre rækker indeholder præcis seks stjerner. Brug col som tæller, start ved 1 og tæl opad.',
      },
      code: 'for (int row = 1; row <= 3; row++) {\n    {{answer}} {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      expected: 'for (int col = 1; col <= 6; col++)',
      alternatives: [
        'for (int col = 1; col < 7; col++)',
        'for (int col = 1; col <= 6; ++col)',
        'for (int col = 1; col <= 6; col += 1)',
        'for (int col = 1; col <= 6; col = col + 1)',
      ],
      codeCheck:
        'public class Main {\n    static void draw() {\n        for (int row = 1; row <= 3; row++) {\n            {{answer}} {\n                System.out.print("*");\n            }\n            System.out.println();\n        }\n    }\n\n    public static void main(String[] args) {\n        java.io.PrintStream original = System.out;\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(buffer));\n        draw();\n        System.setOut(original);\n        String out = buffer.toString().replace("\\r", "");\n        if (!out.equals("******\\n******\\n******\\n")) throw new AssertionError("grid was:\\n" + out);\n    }\n}',
      explanation: {
        en: 'The inner header must print six stars per row, so col runs from 1 to 6 inclusive. A bound such as col <= 5 gives five stars, and col < 7 is the same count written differently.',
        da: 'Det indre hoved skal udskrive seks stjerner pr. række, så col går fra 1 til og med 6. En grænse som col <= 5 giver fem stjerner, og col < 7 er samme antal skrevet på en anden måde.',
      },
    }), retired: true },
    b.tokens({
      slug: 'inner-header-six-columns-block',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Complete the inner loop header so each of the three rows contains six stars.',
        da: 'Fuldfør hovedet på den indre løkke, så hver af de tre rækker indeholder seks stjerner.',
      },
      code: 'for (int row = 1; row <= 3; row++) {\n    for ({{header}}) {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      tokens: ['int col = 1; col <= 6; col++', 'int col = 1; col < 6; col++', 'int col = 0; col <= 6; col++', 'int col = 1; col <= row; col++'],
      answers: { header: 0 },
      explanation: {
        en: 'The inner loop runs for `col` values 1 through 6 and prints one star each time. The outer loop then starts a new line and repeats.',
        da: 'Den indre løkke kører med `col` fra 1 til og med 6 og udskriver én stjerne hver gang. Den ydre løkke starter derefter en ny linje og gentager forløbet.',
      },
    }),

    // Nested `while` Loops
    b.output({
      slug: 'while-row-number-repeated',
      section: 'Nested `while` Loops',
      code: 'int row = 1;\nwhile (row <= 3) {\n    int col = 1;\n    while (col <= 3) {\n        System.out.print(row);\n        col++;\n    }\n    System.out.println();\n    row++;\n}',
      options: ['111\n222\n333', '123\n123\n123', '123', '111222333'],
      answer: 0,
      explanation: {
        en: 'The inner loop prints the current value of row three times, because the code prints row and not col. col is declared inside the outer loop, so it starts at 1 for every row and every row gets three digits.',
        da: 'Den indre løkke udskriver den aktuelle værdi af row tre gange, fordi koden udskriver row og ikke col. col deklareres inde i den ydre løkke, så den starter ved 1 for hver række, og hver række får tre cifre.',
      },
    }),
    b.bug({
      slug: 'inner-counter-not-reset',
      section: 'Nested `while` Loops',
      prompt: {
        en: 'The code should print three rows of three stars, but it prints one row of three stars followed by two empty lines. Mark the line with the bug.',
        da: 'Koden skal udskrive tre rækker med tre stjerner, men den udskriver én række med tre stjerner efterfulgt af to tomme linjer. Markér linjen med fejlen.',
      },
      code: 'int row = 1;\nint col = 1;\nwhile (row <= 3) {\n    while (col <= 3) {\n        System.out.print("*");\n        col++;\n    }\n    System.out.println();\n    row++;\n}',
      line: 2,
      explanation: {
        en: 'col is declared and initialised only once, so after the first outer iteration it stays at 4 and the inner loop never runs again. The declaration int col = 1; belongs inside the outer loop so it restarts on every row.',
        da: 'col deklareres og initialiseres kun én gang, så efter den første ydre iteration står den stadig på 4, og den indre løkke kører aldrig igen. Deklarationen int col = 1; hører inde i den ydre løkke, så den starter forfra på hver række.',
      },
    }),
    b.single({
      slug: 'while-to-for-equivalent',
      section: 'Nested `while` Loops',
      prompt: {
        en: 'Which for-loop version produces exactly the same output as this while version?',
        da: 'Hvilken for-løkkeversion giver præcis samme udskrift som denne while-version?',
      },
      code: 'int row = 1;\nwhile (row <= 2) {\n    int col = 1;\n    while (col <= 4) {\n        System.out.print(col);\n        col++;\n    }\n    System.out.println();\n    row++;\n}',
      options: [
        {
          en: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        System.out.print(col);\n    }\n    System.out.println();\n}',
          da: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        System.out.print(col);\n    }\n    System.out.println();\n}',
        },
        {
          en: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        System.out.print(row);\n    }\n    System.out.println();\n}',
          da: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        System.out.print(row);\n    }\n    System.out.println();\n}',
        },
        {
          en: 'for (int row = 1; row <= 4; row++) {\n    for (int col = 1; col <= 2; col++) {\n        System.out.print(col);\n    }\n    System.out.println();\n}',
          da: 'for (int row = 1; row <= 4; row++) {\n    for (int col = 1; col <= 2; col++) {\n        System.out.print(col);\n    }\n    System.out.println();\n}',
        },
        {
          en: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        System.out.print(col);\n    }\n}',
          da: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        System.out.print(col);\n    }\n}',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The while version prints 1234 twice, once per outer iteration. The equivalent for version has the same start, bound and step for both counters; printing row instead of col, or swapping the bounds, changes the output.',
        da: 'While-versionen udskriver 1234 to gange, én gang pr. ydre iteration. Den ækvivalente for-version har samme start, grænse og stigning for begge tællere; at udskrive row i stedet for col eller bytte om på grænserne ændrer udskriften.',
      },
    }),
    retire(b.matrix({
      slug: 'while-reset-and-nesting',
      section: 'Nested `while` Loops',
      prompt: {
        en: 'Is each statement about nested while loops true or false?',
        da: 'Er hvert udsagn om indlejrede while-løkker sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The inner counter must be reset to its start value for every outer iteration.',
            da: 'Den indre tæller skal nulstilles til sin startværdi for hver ydre iteration.',
          },
          0,
        ],
        [
          {
            en: 'Declaring the inner counter before the outer loop works just as well.',
            da: 'At deklarere den indre tæller før den ydre løkke fungerer lige så godt.',
          },
          1,
        ],
        [
          {
            en: 'The outer counter is reset automatically after each inner loop.',
            da: 'Den ydre tæller nulstilles automatisk efter hver indre løkke.',
          },
          1,
        ],
        [
          {
            en: 'If the inner loop never stops, the outer loop never reaches its next iteration.',
            da: 'Hvis den indre løkke aldrig stopper, kommer den ydre løkke aldrig videre til sin næste iteration.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'A while loop does not reset anything by itself, so the inner counter must be assigned inside the outer loop. If it is declared outside, it keeps its final value and the inner loop runs only during the first row.',
        da: 'En while-løkke nulstiller ikke noget af sig selv, så den indre tæller skal tildeles inde i den ydre løkke. Deklareres den udenfor, beholder den sin sidste værdi, og den indre løkke kører kun i den første række.',
      },
    })),
    b.matrix({
      slug: 'while-reset-and-nesting-declared-outside',
      section: 'Nested `while` Loops',
      prompt: {
        en: 'A grid program uses two nested while loops, and the outer loop counts the rows. Is each statement about the counters true or false?',
        da: 'Et gridprogram bruger to indlejrede while-løkker, og den ydre løkke tæller rækkerne. Er hvert udsagn om tællerne sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The inner counter must be reset to its start value for every outer iteration.',
            da: 'Den indre tæller skal nulstilles til sin startværdi for hver ydre iteration.',
          },
          0,
        ],
        [
          {
            en: 'Declaring the inner counter before the outer loop, without resetting it inside, works just as well.',
            da: 'At deklarere den indre tæller før den ydre løkke, uden at sætte den til 1 indeni, fungerer lige så godt.',
          },
          1,
        ],
        [
          {
            en: 'The outer counter is reset automatically after each inner loop.',
            da: 'Den ydre tæller nulstilles automatisk efter hver indre løkke.',
          },
          1,
        ],
        [
          {
            en: 'If the inner loop never stops, the outer loop never reaches its next iteration.',
            da: 'Hvis den indre løkke aldrig stopper, kommer den ydre løkke aldrig videre til sin næste iteration.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'A while loop does not reset anything by itself, so the inner counter must be assigned inside the outer loop. If it is declared outside and never reset, it keeps its final value and the inner loop runs only during the first row. Declaring it outside and assigning 1 to it again before each inner loop would work as well.',
        da: 'En while-løkke nulstiller ikke noget af sig selv, så den indre tæller skal tildeles inde i den ydre løkke. Deklareres den udenfor og sættes aldrig til 1 igen, beholder den sin sidste værdi, og den indre løkke kører kun i den første række. Deklareres den udenfor og sættes til 1 igen før hver indre løkke, virker det også.',
      },
    }),

    b.matrix({
      slug: 'loop-run-counts',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'An outer for loop runs 2 times, and its inner loop runs 4 times for every outer iteration. Is each statement true or false?',
        da: 'En ydre for-løkke kører 2 gange, og dens indre løkke kører 4 gange for hver iteration af den ydre løkke. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The inner loop body runs 8 times in total.', da: 'Den indre løkkes indhold udføres 8 gange i alt.' }, 0],
        [{ en: 'The inner loop body runs 6 times in total.', da: 'Den indre løkkes indhold udføres 6 gange i alt.' }, 1],
        [{ en: 'The inner loop runs 4 times for each outer iteration.', da: 'Den indre løkke kører 4 gange for hver ydre iteration.' }, 0],
        [{ en: 'The outer loop body runs 8 times in total.', da: 'Den ydre løkkes indhold udføres 8 gange i alt.' }, 1],
        [{ en: 'The total count is the product 2 × 4.', da: 'Det samlede antal er produktet 2 × 4.' }, 0],
      ],
      explanation: {
        en: 'The outer loop runs twice and the inner loop runs four times per row, so the inner body executes 2 × 4 = 8 times. The outer body runs only once per outer iteration, so twice in total.',
        da: 'Den ydre løkke kører to gange, og den indre løkke kører fire gange pr. række, så den indre løkkes indhold udføres 2 × 4 = 8 gange. Den ydre løkkes indhold kører kun én gang pr. ydre iteration, altså to gange i alt.',
      },
    }),
    b.bug({
      slug: 'println-inside-inner-loop',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'The code should print three rows of three stars, but it prints each star on its own line. Mark the line with the bug.',
        da: 'Koden skal udskrive tre rækker med tre stjerner, men den udskriver hver stjerne på sin egen linje. Markér linjen med fejlen.',
      },
      code: 'for (int row = 1; row <= 3; row++) {\n    for (int col = 1; col <= 3; col++) {\n        System.out.println("*");\n    }\n    System.out.println();\n}',
      line: 3,
      explanation: {
        en: 'println ends the line after every star, so no row can contain three stars. The inner loop needs System.out.print("*"); and the println after the inner loop ends each row.',
        da: 'println afslutter linjen efter hver stjerne, så ingen række kan indeholde tre stjerner. Den indre løkke skal bruge System.out.print("*");, og println efter den indre løkke afslutter hver række.',
      },
    }),
    b.output({
      slug: 'total-of-products',
      section: 'Nested `for` Loops',
      code: 'int total = 0;\nfor (int row = 1; row <= 3; row++) {\n    for (int col = 1; col <= 2; col++) {\n        total = total + row * col;\n    }\n}\nSystem.out.println(total);',
      options: ['18', '12', '9', '6'],
      answer: 0,
      explanation: {
        en: 'The inner body adds row × col for (1,1), (1,2), (2,1), (2,2), (3,1) and (3,2): 1 + 2 + 2 + 4 + 3 + 6 = 18. total is declared before the loops, so it accumulates across all rows.',
        da: 'Den indre løkkes indhold lægger row × col sammen for (1,1), (1,2), (2,1), (2,2), (3,1) og (3,2): 1 + 2 + 2 + 4 + 3 + 6 = 18. total er deklareret før løkkerne, så den akkumulerer på tværs af alle rækker.',
      },
    }),
    { ...b.typed({
      slug: 'inner-header-row-bound',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Write the inner for-loop header so row 1 prints one star, row 2 prints two, and row 3 prints three. Use col as the counter, start at 1 and count upward.',
        da: 'Skriv hovedet på den indre for-løkke, så række 1 udskriver én stjerne, række 2 udskriver to og række 3 udskriver tre. Brug col som tæller, start ved 1 og tæl opad.',
      },
      code: 'for (int row = 1; row <= 3; row++) {\n    {{answer}} {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      expected: 'for (int col = 1; col <= row; col++)',
      alternatives: [
        'for (int col = 1; col <= row; ++col)',
        'for (int col = 1; col < row + 1; col++)',
        'for (int col = 1; col <= row; col += 1)',
      ],
      codeCheck:
        'public class Main {\n    static void draw() {\n        for (int row = 1; row <= 3; row++) {\n            {{answer}} {\n                System.out.print("*");\n            }\n            System.out.println();\n        }\n    }\n\n    public static void main(String[] args) {\n        java.io.PrintStream original = System.out;\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(buffer));\n        draw();\n        System.setOut(original);\n        String out = buffer.toString().replace("\\r", "");\n        if (!out.equals("*\\n**\\n***\\n")) throw new AssertionError("triangle was:\\n" + out);\n    }\n}',
      explanation: {
        en: 'The inner loop must use the outer counter in its condition, so col runs from 1 up to and including row. A fixed bound such as col <= 3 would print a rectangle instead of a triangle.',
        da: 'Den indre løkke skal bruge den ydre tæller i sin betingelse, så col går fra 1 til og med row. En fast grænse som col <= 3 ville udskrive et rektangel i stedet for en trekant.',
      },
    }), retired: true },
    b.tokens({
      slug: 'inner-header-row-bound-block',
      section: 'Nested `for` Loops',
      prompt: {
        en: 'Complete the inner loop header so the three rows contain one, two, and three stars respectively.',
        da: 'Fuldfør hovedet på den indre løkke, så de tre rækker indeholder henholdsvis én, to og tre stjerner.',
      },
      code: 'for (int row = 1; row <= 3; row++) {\n    for ({{header}}) {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      tokens: ['int col = 1; col <= row; col++', 'int col = 1; col < row; col++', 'int col = 0; col <= row; col++', 'int col = 1; col <= 3; col++'],
      answers: { header: 0 },
      explanation: {
        en: 'Starting at 1 and continuing through `row` prints exactly `row` stars on each line. A fixed limit of 3 would print three stars on every line.',
        da: 'Løkken starter ved 1 og fortsætter til og med `row`, så der udskrives præcis `row` stjerner på hver linje. En fast grænse på 3 ville give tre stjerner på alle linjer.',
      },
    }),

    b.typed({
      slug: 'reset-inner-counter',
      section: 'Nested `while` Loops',
      prompt: {
        en: 'Write the declaration that starts the inner counter at 1 at the start of every outer iteration. Use col as the name.',
        da: 'Skriv deklarationen, der starter den indre tæller ved 1 i starten af hver ydre iteration. Brug col som navn.',
      },
      code: 'int row = 1;\nwhile (row <= 3) {\n{{answer}}\n    while (col <= 3) {\n        System.out.print("*");\n        col++;\n    }\n    System.out.println();\n    row++;\n}',
      expected: 'int col = 1;',
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        java.io.PrintStream original = System.out;\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(buffer));\n        int row = 1;\n        while (row <= 3) {\n            {{answer}}\n            while (col <= 3) {\n                System.out.print("*");\n                col++;\n            }\n            System.out.println();\n            row++;\n        }\n        System.setOut(original);\n        String out = buffer.toString().replace("\\r", "");\n        if (!out.equals("***\\n***\\n***\\n")) throw new AssertionError("grid was:\\n" + out);\n    }\n}',
      explanation: {
        en: 'The inner counter is declared inside the outer loop, so each new row starts again at 1. Declared once before the loop, col would stay at 4 and only the first row would get stars.',
        da: 'Den indre tæller deklareres inde i den ydre løkke, så hver ny række starter forfra ved 1. Deklareres den én gang før løkken, bliver col stående på 4, og kun den første række får stjerner.',
      },
    }),

    b.output({
      slug: 'while-descending-inner',
      section: 'Nested `while` Loops',
      code: 'int row = 1;\nwhile (row <= 3) {\n    int col = 3;\n    while (col >= 1) {\n        System.out.print(col);\n        col--;\n    }\n    System.out.println();\n    row++;\n}',
      options: ['321\n321\n321', '123\n123\n123', '321', '333\n222\n111'],
      answer: 0,
      explanation: {
        en: 'The inner counter starts at 3 and decreases to 1, so each row prints 321. Resetting col = 3 inside the outer loop makes every row identical even though the counter counts down.',
        da: 'Den indre tæller starter ved 3 og falder til 1, så hver række udskriver 321. Nulstillingen col = 3 inde i den ydre løkke gør hver række ens, selv om tælleren tæller nedad.',
      },
    }),
    b.bug({
      slug: 'reset-inside-inner-body',
      section: 'Nested `while` Loops',
      prompt: {
        en: 'The reset of the inner counter is in the wrong place: the program never stops. Mark the line with the bug.',
        da: 'Nulstillingen af den indre tæller står det forkerte sted: programmet stopper aldrig. Markér linjen med fejlen.',
      },
      code: 'int row = 1;\nwhile (row <= 3) {\n    int col = 1;\n    while (col <= 3) {\n        col = 1;\n        System.out.print("*");\n        col++;\n    }\n    System.out.println();\n    row++;\n}',
      line: 5,
      explanation: {
        en: 'Line 5 sets col back to 1 at the start of every inner iteration, so col++ can never carry the loop past 3. The reset belongs before the inner loop, not inside its body.',
        da: 'Linje 5 sætter col tilbage til 1 i starten af hver indre iteration, så col++ aldrig kan føre løkken forbi 3. Nulstillingen hører til før den indre løkke, ikke inde i dens indhold.',
      },
    }),

    // Multiplication Table
    b.single({
      slug: 'table-cell-value',
      section: 'Multiplication Table',
      prompt: {
        en: 'A multiplication table prints i * j in every cell. Which number ends up in row i = 4, column j = 3?',
        da: 'En multiplikationstabel udskriver i * j i hver celle. Hvilket tal står i række i = 4, kolonne j = 3?',
      },
      code: 'for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (j > 1) System.out.print("\\t");\n        System.out.print(i * j);\n    }\n    System.out.println();\n}',
      options: [
        { en: '12', da: '12' },
        { en: '7', da: '7' },
        { en: '9', da: '9' },
        { en: '15', da: '15' },
      ],
      answer: 0,
      explanation: {
        en: 'Every cell prints i * j, so row 4, column 3 holds 4 × 3 = 12. 7 comes from adding the counters, and 15 would be row 5, column 3.',
        da: 'Hver celle udskriver i * j, så række 4, kolonne 3 indeholder 4 × 3 = 12. 7 kommer fra at lægge tællerne sammen, og 15 ville være række 5, kolonne 3.',
      },
    }),
    b.output({
      slug: 'multiplication-table-three',
      section: 'Multiplication Table',
      code: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j > 1) System.out.print("\\t");\n        System.out.print(i * j);\n    }\n    System.out.println();\n}',
      options: [
        '1\t2\t3\n2\t4\t6\n3\t6\t9',
        '2\t3\t4\n3\t4\t5\n4\t5\t6',
        '1\t2\t3\n2\t4\t6\n3\t6\t9\n4\t8\t12',
        '1\t2\t3',
      ],
      answer: 0,
      explanation: {
        en: 'Row i multiplies i by each j from 1 to 3, so the rows are 1 2 3, 2 4 6 and 3 6 9. The tab is printed before every number except the first in the row, which keeps the columns aligned.',
        da: 'Række i ganger i med hvert j fra 1 til 3, så rækkerne er 1 2 3, 2 4 6 og 3 6 9. Tabulatoren udskrives før hvert tal undtagen det første i rækken, hvilket holder kolonnerne på linje.',
      },
    }),
    b.single({
      slug: 'table-size-change',
      section: 'Multiplication Table',
      prompt: {
        en: 'The code prints a 5 by 5 table. Which change makes it print a 6 by 6 table?',
        da: 'Koden udskriver en 5 gange 5-tabel. Hvilken ændring gør, at den udskriver en 6 gange 6-tabel?',
      },
      code: 'for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (j > 1) System.out.print("\\t");\n        System.out.print(i * j);\n    }\n    System.out.println();\n}',
      options: [
        {
          en: 'Change both loop conditions to i <= 6 and j <= 6.',
          da: 'Ændr begge løkkebetingelser til i <= 6 og j <= 6.',
        },
        {
          en: 'Change only the outer condition to i <= 6.',
          da: 'Ændr kun den ydre betingelse til i <= 6.',
        },
        {
          en: 'Change only the inner condition to j <= 6.',
          da: 'Ændr kun den indre betingelse til j <= 6.',
        },
        {
          en: 'Change i * j to i + j.',
          da: 'Ændr i * j til i + j.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The outer bound sets the number of rows and the inner bound sets the columns, so both must become 6. Changing only one gives a 6 by 5 or 5 by 6 table, and i + j would change the values, not the size.',
        da: 'Den ydre grænse bestemmer antallet af rækker, og den indre grænse bestemmer kolonnerne, så begge skal være 6. Ændres kun den ene, får man en 6 gange 5- eller 5 gange 6-tabel, og i + j ville ændre værdierne, ikke størrelsen.',
      },
    }),
    { ...b.typed({
      slug: 'typed-tab-before-column',
      section: 'Multiplication Table',
      prompt: {
        en: 'Write the statement that prints a tab before every number in a row except the first. The inner counter is j.',
        da: 'Skriv sætningen, der udskriver en tabulator før hvert tal i en række undtagen det første. Den indre tæller er j.',
      },
      code: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        {{answer}}\n        System.out.print(i * j);\n    }\n    System.out.println();\n}',
      expected: 'if (j > 1) System.out.print("\\t");',
      alternatives: [
        'if (j > 1) { System.out.print("\\t"); }',
        'if (j >= 2) System.out.print("\\t");',
        'if (j != 1) System.out.print("\\t");',
        "if (j > 1) System.out.print('\\t');",
      ],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        java.io.PrintStream original = System.out;\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(buffer));\n        for (int i = 1; i <= 3; i++) {\n            for (int j = 1; j <= 3; j++) {\n                {{answer}}\n                System.out.print(i * j);\n            }\n            System.out.println();\n        }\n        System.setOut(original);\n        String out = buffer.toString().replace("\\r", "");\n        if (!out.equals("1\\t2\\t3\\n2\\t4\\t6\\n3\\t6\\t9\\n")) throw new AssertionError("table was:\\n" + out);\n    }\n}',
      explanation: {
        en: 'The first column (j equal to 1) needs no tab, so the tab is printed only when j > 1. With j > 0 or no check, every row begins with a tab and the alignment is wrong.',
        da: 'Den første kolonne (j lig med 1) skal ikke have en tabulator, så tabulatoren udskrives kun, når j > 1. Med j > 0 eller uden et tjek begynder hver række med en tabulator, og justeringen bliver forkert.',
      },
    }), retired: true },
    b.tokens({
      slug: 'typed-tab-before-column-condition',
      section: 'Multiplication Table',
      prompt: {
        en: 'Complete the condition so the code prints a tab before each number except the first number in each row.',
        da: 'Fuldfør betingelsen, så koden udskriver en tabulator før hvert tal undtagen det første tal i hver række.',
      },
      code: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if ({{condition}}) {\n            System.out.print("\\t");\n        }\n        System.out.print(i * j);\n    }\n    System.out.println();\n}',
      tokens: ['j > 1', 'j > 0', 'j == 1', 'i > 1'],
      answers: { condition: 0 },
      explanation: {
        en: '`j` starts at 1 in each row. `j > 1` skips the tab at the start of the row and prints it before the second and third numbers.',
        da: '`j` starter ved 1 i hver række. `j > 1` springer tabulatoren over i starten af rækken og udskriver den før andet og tredje tal.',
      },
    }),

    // Mixing Loop Types
    b.tokens({
      slug: 'mixed-header-tokens',
      section: 'Mixing Loop Types',
      prompt: {
        en: 'Complete the code so the outer loop runs three times. For each value of `i`, print one line for each `j` from 1 through 3.',
        da: 'Udfyld koden, så den ydre løkke kører tre gange. Udskriv for hver værdi af `i` én linje for hver værdi af `j` fra 1 til og med 3.',
      },
      code: 'for (int i = 1; i <= {{bound}}; i++) {\n    int j = {{start}};\n    while (j {{compare}} 3) {\n        System.out.println("i: " + i + ", j: " + j);\n        j++;\n    }\n}',
      tokens: ['3', '1', '<=', '<', '0', '4'],
      answers: { bound: 0, start: 1, compare: 2 },
      explanation: {
        en: 'The counter j starts at 1 and the while loop repeats while j <= 3. The outer loop also runs three times, so the inner body executes nine times in total.',
        da: 'Tælleren j starter ved 1, og while-løkken gentages, mens j <= 3. Den ydre løkke kører også tre gange, så den indre løkkes indhold udføres ni gange i alt.',
      },
    }),
    b.output({
      slug: 'for-outer-while-inner',
      section: 'Mixing Loop Types',
      code: 'for (int i = 1; i <= 2; i++) {\n    int j = 1;\n    while (j <= 2) {\n        System.out.println("i: " + i + ", j: " + j);\n        j++;\n    }\n}',
      options: [
        'i: 1, j: 1\ni: 1, j: 2\ni: 2, j: 1\ni: 2, j: 2',
        'i: 1, j: 1\ni: 2, j: 2',
        'i: 1, j: 1\ni: 1, j: 2',
        'i: 1, j: 1\ni: 1, j: 2\ni: 2, j: 1',
      ],
      answer: 0,
      explanation: {
        en: 'For i = 1 the while loop prints j = 1 and j = 2. j is then reset inside the for loop, so the next row prints the same two j values with i now equal to 2.',
        da: 'For i = 1 udskriver while-løkken j = 1 og j = 2. Derefter nulstilles j inde i for-løkken, så næste række udskriver de samme to j-værdier, nu med i lig med 2.',
      },
    }),
    b.annotate({
      slug: 'mixed-loop-parts',
      section: 'Mixing Loop Types',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'for (int i = 1; i <= 3; i++) {\n    int j = 1;\n    while (j <= 3) {\n        System.out.println("i: " + i + ", j: " + j);\n        j++;\n    }\n}',
      targets: [
        { text: 'for (int i = 1; i <= 3; i++)', label: 'outer loop' },
        { text: 'int j = 1;', label: 'inner counter reset' },
        { text: 'while (j <= 3)', label: 'inner loop' },
        { text: 'j++', label: 'inner counter step' },
      ],
      annotations: [
        { en: 'Runs three times and controls the rows', da: 'Kører tre gange og styrer rækkerne' },
        { en: 'Sets the inner counter back to 1 for every row', da: 'Sætter den indre tæller tilbage til 1 for hver række' },
        { en: 'Runs three times for every value of i', da: 'Kører tre gange for hver værdi af i' },
        { en: 'Moves the inner counter towards its stopping condition', da: 'Flytter den indre tæller mod dens stopbetingelse' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'The for loop is the outer loop and repeats the rows. Inside it, j is reset to 1, the while loop prints one line per j value, and j++ moves the inner loop towards its end.',
        da: 'For-løkken er den ydre løkke og gentager rækkerne. Inde i den nulstilles j til 1, while-løkken udskriver én linje pr. j-værdi, og j++ flytter den indre løkke mod dens afslutning.',
      },
    }),
    b.output({
      slug: 'while-outer-for-inner',
      section: 'Mixing Loop Types',
      code: 'int row = 1;\nwhile (row <= 2) {\n    for (int col = 1; col <= 2; col++) {\n        System.out.print(row * col);\n    }\n    System.out.println();\n    row++;\n}',
      options: ['12\n24', '12\n12', '11\n22', '12'],
      answer: 0,
      explanation: {
        en: 'Row 1 prints 1 × 1 and 1 × 2, so 12. After row++ the while loop runs again with row = 2, and the inner for loop prints 2 and 4 on the second line.',
        da: 'Række 1 udskriver 1 × 1 og 1 × 2, altså 12. Efter row++ kører while-løkken igen med row = 2, og den indre for-løkke udskriver 2 og 4 på den anden linje.',
      },
    }),
    b.output({
      slug: 'inner-loop-never-runs',
      section: 'Mixing Loop Types',
      code: 'for (int i = 1; i <= 3; i++) {\n    int j = 5;\n    while (j <= 3) {\n        System.out.print("*");\n        j++;\n    }\n    System.out.println("Row " + i);\n}',
      options: ['Row 1\nRow 2\nRow 3', '*Row 1\n*Row 2\n*Row 3', 'Row 1', 'Row 1\nRow 2\nRow 3\nRow 4'],
      answer: 0,
      explanation: {
        en: 'The inner while condition j <= 3 is false immediately because j starts at 5, so the inner body never runs. The outer loop still completes and prints one Row line per iteration.',
        da: 'Den indre while-betingelse j <= 3 er falsk med det samme, fordi j starter ved 5, så den indre løkkes indhold aldrig kører. Den ydre løkke fuldføres stadig og udskriver én Row-linje pr. iteration.',
      },
    }),
    b.matrix({
      slug: 'mixed-nesting-validity',
      section: 'Mixing Loop Types',
      prompt: {
        en: 'Is each nesting of loop types valid Java?',
        da: 'Er hver indlejring af løkketyper gyldig Java?',
      },
      rows: [
        [{ en: 'A while loop can be nested inside a for loop.', da: 'En while-løkke kan indlejres i en for-løkke.' }, 0],
        [{ en: 'A for loop can be nested inside a while loop.', da: 'En for-løkke kan indlejres i en while-løkke.' }, 0],
        [{ en: 'A for loop can be nested inside another for loop.', da: 'En for-løkke kan indlejres i en anden for-løkke.' }, 0],
        [{ en: 'A while loop can be nested inside another while loop.', da: 'En while-løkke kan indlejres i en anden while-løkke.' }, 0],
        [{ en: 'Only a for loop may contain another loop.', da: 'Kun en for-løkke må indeholde en anden løkke.' }, 1],
      ],
      explanation: {
        en: 'Any loop type can be nested inside any other loop type. The inner loop is just a statement inside the outer loop body, so mixing while and for is normal.',
        da: 'Enhver løkketype kan indlejres i enhver anden løkketype. Den indre løkke er blot en sætning inde i den ydre løkkes indhold, så blanding af while og for er helt normalt.',
      },
    }),
    // Loop Control
    b.output({
      slug: 'break-only-inner',
      section: 'Loop Control',
      code: 'for (int row = 1; row <= 3; row++) {\n    for (int col = 1; col <= 5; col++) {\n        if (col == 3) {\n            break;\n        }\n        System.out.print(col);\n    }\n    System.out.print("|");\n}',
      options: ['12|12|12|', '12|', '12345|12345|12345|', '12|12|12'],
      answer: 0,
      explanation: {
        en: 'The break ends only the inner loop, so each row prints 1 and 2 before the |. The outer loop is not affected and continues with its next row.',
        da: 'break afslutter kun den indre løkke, så hver række udskriver 1 og 2 før |. Den ydre løkke påvirkes ikke og fortsætter med sin næste række.',
      },
    }),
    b.output({
      slug: 'continue-only-inner',
      section: 'Loop Control',
      code: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        if (col == 2) {\n            continue;\n        }\n        System.out.print(col);\n    }\n    System.out.print("-");\n}',
      options: ['134-134-', '1-1-', '1234-1234-', '134-'],
      answer: 0,
      explanation: {
        en: 'continue skips only the rest of the current inner iteration, so col 2 is not printed but the inner loop carries on with 3 and 4. The outer loop then runs the same sequence a second time.',
        da: 'continue springer kun resten af den aktuelle indre iteration over, så col 2 udskrives ikke, men den indre løkke fortsætter med 3 og 4. Derefter kører den ydre løkke samme sekvens en gang mere.',
      },
    }),
    retire(b.multi({
      slug: 'break-continue-rules',
      section: 'Loop Control',
      prompt: {
        en: 'Which statements about break and continue in nested loops are true? Select all that apply.',
        da: 'Hvilke udsagn om break og continue i indlejrede løkker er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'A break without a label exits only the innermost loop.', da: 'Et break uden label forlader kun den inderste løkke.' },
        {
          en: 'A continue without a label skips the rest of the current iteration of the innermost loop.',
          da: 'Et continue uden label springer resten af den aktuelle iteration i den inderste løkke over.',
        },
        {
          en: 'After a break in the inner loop, the outer loop continues with its next iteration.',
          da: 'Efter et break i den indre løkke fortsætter den ydre løkke med sin næste iteration.',
        },
        { en: 'A break in the inner loop exits both loops at once.', da: 'Et break i den indre løkke forlader begge løkker på én gang.' },
        { en: 'A continue in the inner loop stops the outer loop.', da: 'Et continue i den indre løkke stopper den ydre løkke.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'An unlabelled break or continue affects only the innermost loop. The inner loop ends or skips one iteration, and the outer loop then continues normally.',
        da: 'Et break eller continue uden label påvirker kun den inderste løkke. Den indre løkke slutter eller springer én iteration over, og den ydre løkke fortsætter derefter normalt.',
      },
    })),
    b.multi({
      slug: 'break-continue-rules-inner-scope',
      section: 'Loop Control',
      prompt: {
        en: 'The code has a for loop with another loop inside it. Which statements about break and continue are true? Select all that apply.',
        da: 'Koden har en for-løkke med en anden løkke indeni. Hvilke udsagn om break og continue er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'A break without a label exits only the innermost loop or switch statement.', da: 'Et break uden label forlader kun den inderste løkke eller switch-sætning.' },
        {
          en: 'A continue without a label skips the rest of the current iteration of the innermost loop.',
          da: 'Et continue uden label springer resten af den aktuelle iteration i den inderste løkke over.',
        },
        {
          en: 'After a break in the inner loop, execution continues after the inner loop, still inside the current iteration of the outer loop.',
          da: 'Efter et break i den indre løkke fortsætter koden efter den indre løkke, stadig inde i den aktuelle iteration af den ydre løkke.',
        },
        { en: 'A break in the inner loop exits both loops at once.', da: 'Et break i den indre løkke forlader begge løkker på én gang.' },
        { en: 'A continue in the inner loop stops the outer loop.', da: 'Et continue i den indre løkke stopper den ydre løkke.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'An unlabeled `break` exits the nearest enclosing loop or `switch` statement. Here it exits the inner loop and runs any code after it in the current outer iteration. An unlabeled `continue` skips the rest of the nearest loop’s current iteration.',
        da: 'Et `break` uden label forlader den nærmeste omgivende løkke eller `switch`-sætning. Her forlader det den indre løkke, og koden efter den kører stadig i den aktuelle ydre iteration. Et `continue` uden label springer resten af den nærmeste løkkes aktuelle iteration over.',
      },
    }),
    b.single({
      slug: 'total-inner-executions',
      section: 'Loop Control',
      prompt: {
        en: 'An outer loop runs 12 times, and its inner loop runs 12 times for every outer iteration. How many times is the body of the inner loop executed in total?',
        da: 'En ydre løkke kører 12 gange, og dens indre løkke kører 12 gange for hver iteration af den ydre løkke. Hvor mange gange udføres den indre løkkes indhold i alt?',
      },
      options: [
        { en: '144', da: '144' },
        { en: '24', da: '24' },
        { en: '12', da: '12' },
        { en: '132', da: '132' },
      ],
      answer: 0,
      explanation: {
        en: 'The inner body runs once for every combination of outer and inner iteration, so the total is 12 × 12 = 144. Adding the two counts (24) ignores that the inner loop restarts for every outer iteration, and 132 is 11 × 12, an off-by-one answer.',
        da: 'Den indre løkkes indhold kører én gang for hver kombination af ydre og indre iteration, så det samlede antal er 12 × 12 = 144. At lægge de to tal sammen (24) overser, at den indre løkke starter forfra for hver ydre iteration, og 132 er 11 × 12, et off-by-one-svar.',
      },
    }),
    b.single({
      slug: 'missing-inner-increment',
      section: 'Loop Control',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: 'int row = 1;\nwhile (row <= 3) {\n    int col = 1;\n    while (col <= 3) {\n        System.out.print("*");\n    }\n    System.out.println();\n    row++;\n}',
      options: [
        {
          en: 'It prints stars forever and never reaches the second row.',
          da: 'Den udskriver stjerner i det uendelige og når aldrig den anden række.',
        },
        { en: 'It prints three rows of three stars.', da: 'Den udskriver tre rækker med tre stjerner.' },
        { en: 'It prints one row of three stars and then stops.', da: 'Den udskriver én række med tre stjerner og stopper derefter.' },
        { en: 'It does not compile because the inner loop has no increment.', da: 'Koden kan ikke kompileres, fordi den indre løkke ikke har nogen opdatering af tælleren.' },
      ],
      answer: 0,
      explanation: {
        en: 'col is never incremented, so col <= 3 stays true and the inner loop never ends. The outer loop therefore never reaches its println or row++.',
        da: 'col øges aldrig, så col <= 3 forbliver sand, og den indre løkke slutter aldrig. Den ydre løkke når derfor hverken sin println eller row++.',
      },
    }),
    b.output({
      slug: 'break-in-while-inner',
      section: 'Loop Control',
      code: 'for (int row = 1; row <= 3; row++) {\n    int col = 1;\n    while (col <= 4) {\n        if (col == 2) {\n            break;\n        }\n        System.out.print(row + "" + col + " ");\n        col++;\n    }\n    System.out.print("|");\n}',
      options: ['11 |21 |31 |', '11 |', '11 12 13 14 |21 22 23 24 |31 32 33 34 |', '11 |21 |31'],
      answer: 0,
      explanation: {
        en: 'The while loop prints only col 1 before break ends it, so every row contributes one pair. Because break touches only the inner loop, all three rows run and each adds a |.',
        da: 'While-løkken udskriver kun col 1, før break afslutter den, så hver række bidrager med ét par. Fordi break kun påvirker den indre løkke, kører alle tre rækker og tilføjer hver en |.',
      },
    }),
    b.single({
      slug: 'unreachable-stop-value',
      section: 'Loop Control',
      prompt: {
        en: 'Which loop in the code never reaches its stopping condition?',
        da: 'Hvilken løkke i koden når aldrig sin stopbetingelse?',
      },
      code: '// A\nfor (int col = 1; col <= 4; col++) { }\n\n// B\nint a = 1;\nwhile (a != 10) { a += 2; }\n\n// C\nint b = 1;\nwhile (b <= 4) { b++; }\n\n// D\nfor (int c = 4; c >= 1; c--) { }',
      options: [
        { en: 'B, because a is always odd and never becomes 10.', da: 'B, fordi a altid er ulige og aldrig bliver 10.' },
        { en: 'A, because <= skips the last value.', da: 'A, fordi <= springer den sidste værdi over.' },
        { en: 'C, because the counter is increased after the check.', da: 'C, fordi tælleren øges efter tjekket.' },
        { en: 'D, because a for loop cannot count downward.', da: 'D, fordi en for-løkke ikke kan tælle nedad.' },
      ],
      answer: 0,
      explanation: {
        en: 'B starts at 1 and adds 2, so it takes the values 1, 3, 5, … and jumps past 10; != 10 never becomes false. A and C use a reachable bound, and D counts down to a reachable value.',
        da: 'B starter ved 1 og lægger 2 til, så den antager værdierne 1, 3, 5, … og springer forbi 10; != 10 bliver aldrig falsk. A og C bruger en grænse, der kan nås, og D tæller ned til en værdi, der kan nås.',
      },
    }),
    b.single({
      slug: 'nested-cost-growth',
      section: 'Loop Control',
      prompt: {
        en: 'Both loops run n times, and every iteration of the inner loop costs the same, and that cost dominates the run time. The program takes 2 seconds for n = 10. Roughly how does the run time grow when n doubles to 20?',
        da: 'Begge løkker kører n gange, og hver gentagelse i den indre løkke koster det samme, og denne pris dominerer køretiden. Programmet tager 2 sekunder for n = 10. Hvordan vokser køretiden cirka, når n fordobles til 20?',
      },
      options: [
        { en: 'To about 4 times as long, because the work is n × n.', da: 'Til cirka 4 gange så lang tid, fordi arbejdet er n × n.' },
        { en: 'To about 2 times as long, because each loop doubles.', da: 'Til cirka 2 gange så lang tid, fordi hver løkke fordobles.' },
        { en: 'It stays the same, because the inner loop is unchanged.', da: 'Den er uændret, fordi den indre løkke ikke ændres.' },
        { en: 'To about 8 times as long, because there are two loops.', da: 'Til cirka 8 gange så lang tid, fordi der er to løkker.' },
      ],
      answer: 0,
      explanation: {
        en: 'The inner body runs n × n times, so doubling n multiplies the work by 2 × 2 = 4. The inner loop is not unchanged: it now runs 20 times per row instead of 10. Since each inner iteration costs the same and dominates the run time, the run time grows by about that factor too.',
        da: 'Den indre løkkes indhold kører n × n gange, så en fordobling af n ganger arbejdet med 2 × 2 = 4. Den indre løkke er ikke uændret: den kører nu 20 gange pr. række i stedet for 10. Da hver indre gentagelse koster det samme og dominerer køretiden, vokser køretiden også omtrent med den faktor.',
      },
    }),
    b.single({
      slug: 'labelled-break-exits-outer',
      section: 'Loop Control',
      prompt: {
        en: 'What is printed?',
        da: 'Hvad bliver udskrevet?',
      },
      code: 'outer:\nfor (int row = 1; row <= 3; row++) {\n    for (int col = 1; col <= 3; col++) {\n        if (row == 2 && col == 2) {\n            break outer;\n        }\n        System.out.print(row + "" + col + " ");\n    }\n}\nSystem.out.print("done");',
      options: [
        { en: '11 12 13 21 done', da: '11 12 13 21 done' },
        { en: '11 12 13 21 23 31 32 33 done', da: '11 12 13 21 23 31 32 33 done' },
        { en: '11 12 13 21 done 31', da: '11 12 13 21 done 31' },
        { en: '11 12 13 done', da: '11 12 13 done' },
      ],
      answer: 0,
      explanation: {
        en: 'A labelled break leaves the loop with that label, so the whole outer loop ends when row 2, col 2 is reached. An unlabelled break would only end the inner loop and continue with row 3.',
        da: 'Et break med label forlader løkken med det label, så hele den ydre løkke slutter, da row 2, col 2 nås. Et break uden label ville kun afslutte den indre løkke og fortsætte med row 3.',
      },
    }),
    b.bug({
      slug: 'outer-counter-reset',
      section: 'Loop Control',
      prompt: {
        en: 'The code should print three rows of three stars, but it prints rows forever. Mark the line with the bug.',
        da: 'Koden skal udskrive tre rækker med tre stjerner, men den udskriver rækker i det uendelige. Markér linjen med fejlen.',
      },
      code: 'int row = 1;\nwhile (row <= 3) {\n    int col = 1;\n    while (col <= 3) {\n        System.out.print("*");\n        col++;\n    }\n    System.out.println();\n    row = 1;\n}',
      line: 9,
      explanation: {
        en: 'Line 9 sets row back to 1 at the end of every outer iteration, so row <= 3 never becomes false. It must be row++ to move the outer loop towards its stopping condition.',
        da: 'Linje 9 sætter row tilbage til 1 i slutningen af hver ydre iteration, så row <= 3 aldrig bliver falsk. Der skal stå row++ for at flytte den ydre løkke mod dens stopbetingelse.',
      },
    }),
  ],
};
