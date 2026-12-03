import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'java.15-ternary-operator';
const b = poolBuilder('pro1', noteId, ['pro1.s03']);

export const pool: NotePool = {
  noteId,
  questions: [
    // When to Use It
    b.output({
      slug: 'output-even-number',
      section: 'When to Use It',
      code: 'int number = 10;\nSystem.out.println(number % 2 == 0 ? "Even" : "Odd");',
      options: ['Even', 'Odd', 'true', 'false'],
      answer: 0,
      explanation: {
        en: '10 % 2 == 0 is true, so the ternary gives the value right after the ?, "Even". The value after the : is only used when the condition is false.',
        da: '10 % 2 == 0 er sandt, så ternary-operatoren giver værdien lige efter ?, "Even". Værdien efter : bruges kun, når betingelsen er falsk.',
      },
    }),
    b.output({
      slug: 'output-logged-out',
      section: 'When to Use It',
      code: 'boolean isLoggedIn = false;\nString status = isLoggedIn ? "Logged in" : "Logged out";\nSystem.out.println(status);',
      options: ['Logged out', 'Logged in', 'false', 'true'],
      answer: 0,
      explanation: {
        en: 'isLoggedIn is false, so the ternary gives "Logged out", which is stored in status and printed. A boolean variable can be the condition on its own — it is already true or false.',
        da: 'isLoggedIn er falsk, så ternary-operatoren giver "Logged out", som gemmes i status og udskrives. En boolean-variabel kan stå alene som betingelse — den er allerede sand eller falsk.',
      },
    }),
    b.bug({
      slug: 'bug-swapped-values',
      section: 'When to Use It',
      prompt: {
        en: 'passOrFail should return "Pass" when points is 40 or more, and "Fail" otherwise, but the two results are the wrong way round. Mark the line with the bug.',
        da: 'passOrFail skal returnere "Pass", når points er 40 eller derover, og "Fail" ellers, men de to resultater er byttet om. Markér linjen med fejlen.',
      },
      code: 'static String passOrFail(int points) {\n    return points >= 40 ? "Fail" : "Pass";\n}',
      line: 2,
      explanation: {
        en: 'The value right after the ? is chosen when the condition is true. points >= 40 means a pass, so "Pass" must come first: points >= 40 ? "Pass" : "Fail".',
        da: 'Værdien lige efter ? vælges, når betingelsen er sand. points >= 40 betyder bestået, så "Pass" skal stå først: points >= 40 ? "Pass" : "Fail".',
      },
    }),
    b.bug({
      slug: 'bug-missing-false-value',
      section: 'When to Use It',
      prompt: {
        en: 'label should return "Cold" when temperature is below 10, and "Mild" otherwise, but the method does not compile. Mark the line with the bug.',
        da: 'label skal returnere "Cold", når temperature er under 10, og "Mild" ellers, men metoden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static String label(int temperature) {\n    return temperature < 10 ? "Cold";\n}',
      line: 2,
      explanation: {
        en: 'A ternary always has a value on both sides of the :. The value for the false case cannot be left out, so the line must end with ? "Cold" : "Mild".',
        da: 'En ternary har altid en værdi på begge sider af :. Værdien for det falske tilfælde kan ikke udelades, så linjen skal slutte med ? "Cold" : "Mild".',
      },
    }),
    b.typed({
      slug: 'typed-adult-minor',
      section: 'When to Use It',
      prompt: {
        en: 'Write one return statement that uses the ternary operator: the method must return "Adult" when age is 18 or more, and "Minor" otherwise.',
        da: 'Skriv én return-sætning, der bruger ternary-operatoren: metoden skal returnere "Adult", når age er 18 eller derover, og "Minor" ellers.',
      },
      code: 'static String status(int age) {\n{{answer}}\n}',
      expected: 'return age >= 18 ? "Adult" : "Minor";',
      alternatives: [
        'return (age >= 18) ? "Adult" : "Minor";',
        'return 18 <= age ? "Adult" : "Minor";',
      ],
      codeCheck:
        'public class Main {\n    static String status(int age) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (!"Adult".equals(status(20))) throw new AssertionError("20 should be Adult");\n        if (!"Adult".equals(status(18))) throw new AssertionError("18 should be Adult");\n        if (!"Minor".equals(status(17))) throw new AssertionError("17 should be Minor");\n    }\n}',
      explanation: {
        en: 'The condition age >= 18 is true from 18 upwards, so "Adult" stands right after the ?. The false case, "Minor", stands after the :.',
        da: 'Betingelsen age >= 18 er sand fra 18 og op, så "Adult" står lige efter ?. Det falske tilfælde, "Minor", står efter :.',
      },
    }),
    b.typed({
      slug: 'typed-max-of-two',
      section: 'When to Use It',
      prompt: {
        en: 'Write one return statement that uses the ternary operator so maxOf returns the larger of the two numbers a and b.',
        da: 'Skriv én return-sætning, der bruger ternary-operatoren, så maxOf returnerer det største af de to tal a og b.',
      },
      code: 'static int maxOf(int a, int b) {\n{{answer}}\n}',
      expected: 'return a > b ? a : b;',
      alternatives: [
        'return b > a ? b : a;',
        'return a >= b ? a : b;',
        'return b >= a ? b : a;',
        'return (a > b) ? a : b;',
        'return b < a ? a : b;',
      ],
      codeCheck:
        'public class Main {\n    static int maxOf(int a, int b) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (maxOf(3, 7) != 7) throw new AssertionError("maxOf(3, 7)");\n        if (maxOf(9, 2) != 9) throw new AssertionError("maxOf(9, 2)");\n        if (maxOf(5, 5) != 5) throw new AssertionError("maxOf(5, 5)");\n        if (maxOf(-4, -9) != -4) throw new AssertionError("maxOf(-4, -9)");\n    }\n}',
      explanation: {
        en: 'The condition a > b picks a when a is the larger; otherwise the ternary gives b. Both values already have the int type the method returns.',
        da: 'Betingelsen a > b vælger a, når a er det største; ellers giver ternary-operatoren b. Begge værdier har allerede den int-type, metoden returnerer.',
      },
    }),
    b.tokens({
      slug: 'tokens-even-condition',
      section: 'When to Use It',
      prompt: {
        en: 'Fill in the condition so the ternary checks whether number is even.',
        da: 'Udfyld betingelsen, så ternary-operatoren undersøger, om number er et lige tal.',
      },
      code: 'String label = {{cond}} ? "Even" : "Odd";',
      tokens: ['number % 2 == 0', 'number % 2 = 0', '"number % 2 == 0"', 'number / 2 == 0'],
      answers: { cond: 0 },
      explanation: {
        en: 'The condition must be a comparison that gives true or false. number % 2 == 0 is the comparison used for even numbers; number % 2 = 0 uses a single = and is not a valid comparison here, and the quoted version is just a text.',
        da: 'Betingelsen skal være en sammenligning, der giver sandt eller falsk. number % 2 == 0 er sammenligningen, der bruges til lige tal; number % 2 = 0 bruger et enkelt = og er ikke en gyldig sammenligning her, og versionen med anførselstegn er bare en tekst.',
      },
    }),
    b.single({
      slug: 'single-equivalent-if-else',
      section: 'When to Use It',
      prompt: {
        en: 'Which if-else does exactly the same as the assignment shown?',
        da: 'Hvilken if-else gør præcis det samme som tildelingen, der er vist?',
      },
      code: 'String grade;\ngrade = score >= 50 ? "Passed" : "Failed";',
      options: [
        { en: 'if (score >= 50) { grade = "Passed"; } else { grade = "Failed"; }', da: 'if (score >= 50) { grade = "Passed"; } else { grade = "Failed"; }' },
        { en: 'if (score >= 50) { grade = "Failed"; } else { grade = "Passed"; }', da: 'if (score >= 50) { grade = "Failed"; } else { grade = "Passed"; }' },
        { en: 'if (score > 50) { grade = "Passed"; } else { grade = "Failed"; }', da: 'if (score > 50) { grade = "Passed"; } else { grade = "Failed"; }' },
        { en: 'if (score >= 50) { grade = "Passed"; }', da: 'if (score >= 50) { grade = "Passed"; }' },
      ],
      answer: 0,
      explanation: {
        en: 'The ternary assignment is this if-else written in one line: the condition true assigns "Passed", false assigns "Failed". Swapping the two assignments, or > instead of >=, changes the result.',
        da: 'Ternary-tildelingen er denne if-else skrevet på én linje: betingelsen sand tildeler "Passed", falsk tildeler "Failed". Bytter man de to tildelinger, eller bruger > i stedet for >=, ændres resultatet.',
      },
    }),
    b.single({
      slug: 'single-two-values-only',
      section: 'When to Use It',
      prompt: {
        en: 'A program must show exactly one of three messages depending on a score: "High", "Medium" or "Low". Why can a single ternary operator not do this?',
        da: 'Et program skal vise præcis én af tre beskeder afhængig af en score: "High", "Medium" eller "Low". Hvorfor kan én ternary-operator ikke klare det?',
      },
      options: [
        { en: 'A ternary chooses between exactly two values.', da: 'En ternary vælger mellem præcis to værdier.' },
        { en: 'A ternary cannot be used with numbers.', da: 'En ternary kan ikke bruges sammen med tal.' },
        { en: 'The result of a ternary cannot be stored in a variable.', da: 'Resultatet af en ternary kan ikke gemmes i en variabel.' },
        { en: 'A ternary only works when it is written inside a println.', da: 'En ternary virker kun, når den skrives inde i en println.' },
      ],
      answer: 0,
      explanation: {
        en: 'A ternary has one condition and two possible values, so a single ternary covers two cases. Three outcomes need a normal if-else instead.',
        da: 'En ternary har én betingelse og to mulige værdier, så én ternary dækker to tilfælde. Tre udfald kræver i stedet en almindelig if-else.',
      },
    }),
    b.multi({
      slug: 'multi-correct-usage',
      section: 'When to Use It',
      prompt: {
        en: 'In which of these lines is the ternary operator used correctly? Select all that apply.',
        da: 'I hvilke af disse linjer bruges ternary-operatoren korrekt? Vælg alle, der passer.',
      },
      options: [
        { en: 'int max = a > b ? a : b;', da: 'int max = a > b ? a : b;' },
        { en: 'String text = n % 2 == 0 ? "even" : "odd";', da: 'String text = n % 2 == 0 ? "even" : "odd";' },
        { en: 'if (x > 0) ? "yes" : "no";', da: 'if (x > 0) ? "yes" : "no";' },
        { en: 'int sign = n >= 0 ? "positive" : "negative";', da: 'int sign = n >= 0 ? "positive" : "negative";' },
        { en: 'String label = n % 2 == 0 ? "even";', da: 'String label = n % 2 == 0 ? "even";' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The first two lines store one of two values of a type that fits the variable. A ternary is an expression of its own, not something written after an if; it needs a value on both sides of the :; and String values cannot be stored in an int.',
        da: 'De to første linjer gemmer én af to værdier af en type, der passer til variablen. En ternary er et udtryk i sig selv, ikke noget, der skrives efter en if; den skal have en værdi på begge sider af :; og String-værdier kan ikke gemmes i en int.',
      },
    }),
    b.matrix({
      slug: 'matrix-ternary-facts',
      section: 'When to Use It',
      prompt: {
        en: 'Is each statement about the ternary operator true or false?',
        da: 'Er hvert udsagn om ternary-operatoren sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The ternary operator gives a value that can be stored in a variable or returned.',
            da: 'Ternary-operatoren giver en værdi, der kan gemmes i en variabel eller returneres.',
          },
          0,
        ],
        [
          { en: 'A ternary can replace any if-else, however complicated.', da: 'En ternary kan erstatte enhver if-else, uanset hvor kompliceret den er.' },
          1,
        ],
        [
          { en: 'The part before the ? must be something that is true or false.', da: 'Delen før ? skal være noget, der er sandt eller falsk.' },
          0,
        ],
        [
          { en: 'The value written between ? and : is used when the condition is false.', da: 'Værdien, der står mellem ? og :, bruges, når betingelsen er falsk.' },
          1,
        ],
      ],
      explanation: {
        en: 'The ternary yields one of two values: the ?-value for a true condition, the :-value for false. It only fits simple choices — complicated conditions or several statements still need an if-else.',
        da: 'Ternary-operatoren giver én af to værdier: værdien efter ? ved en sand betingelse, værdien efter : ved falsk. Den passer kun til simple valg — komplicerede betingelser eller flere sætninger kræver stadig en if-else.',
      },
    }),
    b.categorise({
      slug: 'categorise-ternary-or-if-else',
      section: 'When to Use It',
      prompt: {
        en: 'Sort each task: does it fit the ternary operator, or is a normal if-else the better choice?',
        da: 'Sortér hver opgave: passer den til ternary-operatoren, eller er en almindelig if-else det bedre valg?',
      },
      categories: [
        { en: 'Fits a ternary', da: 'Passer til en ternary' },
        { en: 'Better with if-else', da: 'Bedre med if-else' },
      ],
      items: [
        [{ en: 'String status = isLoggedIn ? "Logged in" : "Logged out";', da: 'String status = isLoggedIn ? "Logged in" : "Logged out";' }, 0],
        [{ en: 'int max = a > b ? a : b;', da: 'int max = a > b ? a : b;' }, 0],
        [
          {
            en: 'Depending on the result, print a message and also update a counter (two statements).',
            da: 'Afhængig af resultatet: udskriv en besked og opdatér også en tæller (to sætninger).',
          },
          1,
        ],
        [
          {
            en: 'A long condition with several && and || parts and different statements per case.',
            da: 'En lang betingelse med flere &&- og ||-dele og forskellige sætninger i hvert tilfælde.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The ternary is for simple decisions that pick one of two values to store. Several statements or a complicated condition are easier to read as a normal if-else.',
        da: 'Ternary-operatoren er til simple valg, der udvælger én af to værdier at gemme. Flere sætninger eller en kompliceret betingelse er lettere at læse som en almindelig if-else.',
      },
    }),
    b.match({
      slug: 'match-ternary-parts',
      section: 'When to Use It',
      prompt: {
        en: 'Match each part of the ternary with what it does.',
        da: 'Match hver del af ternary-operatoren med, hvad den gør.',
      },
      pairs: [
        [{ code: 'age >= 18 ? "Adult" : "Minor"' }, { en: 'The whole expression: one of the two values', da: 'Hele udtrykket: én af de to værdier' }],
        [{ code: 'age >= 18' }, { en: 'The condition: true or false', da: 'Betingelsen: sand eller falsk' }],
        [{ code: '"Adult"' }, { en: 'The value used when the condition is true', da: 'Værdien, der bruges, når betingelsen er sand' }],
        [{ code: '"Minor"' }, { en: 'The value used when the condition is false', da: 'Værdien, der bruges, når betingelsen er falsk' }],
      ],
      explanation: {
        en: 'The condition decides which of the two values the expression gives: the ?-value when it is true, the :-value when it is false.',
        da: 'Betingelsen afgør, hvilken af de to værdier udtrykket giver: værdien efter ?, når den er sand, og værdien efter :, når den er falsk.',
      },
    }),
  ],
};
