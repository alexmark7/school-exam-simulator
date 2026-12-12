import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'java.19-for-loop';
const b = poolBuilder('pro1', noteId, ['pro1.s05']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Counting Down
    b.output({
      slug: 'cd-output-five',
      section: 'Counting Down',
      code: 'for (int i = 5; i >= 1; i--) {\n    System.out.println(i);\n}',
      options: ['5\n4\n3\n2\n1', '5\n4\n3\n2', '4\n3\n2\n1', '1\n2\n3\n4\n5'],
      answer: 0,
      explanation: {
        en: 'i starts at 5 and i-- lowers it by 1 after each repetition. The condition i >= 1 keeps the loop running down to and including 1.',
        da: 'i starter på 5, og i-- sænker den med 1 efter hver gentagelse. Betingelsen i >= 1 holder løkken kørende ned til og med 1.',
      },
    }),
    b.match({
      slug: 'cd-parts-match',
      section: 'Counting Down',
      prompt: {
        en: 'Match each part of a for loop header to its job.',
        da: 'Match hver del af hovedet i en for-løkke med dens opgave.',
      },
      pairs: [
        [{ code: 'int i = 5' }, { en: 'Initialization: runs once, before the loop starts', da: 'Initialisering: kører én gang, før løkken starter' }],
        [{ code: 'i >= 1' }, { en: 'Condition: checked before each repetition; the loop continues while it is true', da: 'Betingelse: tjekkes før hver gentagelse; løkken fortsætter, mens den er sand' }],
        [{ code: 'i--' }, { en: 'Update: runs after each repetition', da: 'Opdatering: kører efter hver gentagelse' }],
      ],
      explanation: {
        en: 'int i = 5 runs once at the start, i >= 1 is checked before every repetition and keeps the loop going while it is true, and i-- runs after each repetition.',
        da: 'int i = 5 kører én gang i starten, i >= 1 tjekkes før hver gentagelse og holder løkken kørende, mens den er sand, og i-- kører efter hver gentagelse.',
      },
    }),
    b.single({
      slug: 'cd-iteration-count',
      section: 'Counting Down',
      prompt: {
        en: 'How many times does the body of this loop run?',
        da: 'Hvor mange gange kører løkkens indhold?',
      },
      code: 'for (int i = 10; i >= 1; i--) {\n    System.out.println(i);\n}',
      options: [
        { en: '9 times', da: '9 gange' },
        { en: '10 times', da: '10 gange' },
        { en: '11 times', da: '11 gange' },
        { en: 'It never stops', da: 'Den stopper aldrig' },
      ],
      answer: 1,
      explanation: {
        en: 'The body runs once for each of i = 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 — ten repetitions. The loop stops when i >= 1 becomes false, and the update i-- always moves i toward that end.',
        da: 'Kroppen kører én gang for hver af i = 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 — ti gentagelser. Løkken stopper, når i >= 1 bliver falsk, og opdateringen i-- bevæger i altid mod det mål.',
      },
    }),
    b.bug({
      slug: 'cd-infinite-bug',
      section: 'Counting Down',
      prompt: {
        en: 'The loop should print 3, 2, 1 and then stop, but it counts upward instead. Mark the line with the bug.',
        da: 'Løkken skal udskrive 3, 2, 1 og derefter stoppe, men den tæller op i stedet. Markér linjen med fejlen.',
      },
      code: 'for (int i = 3; i >= 1; i++) {\n    System.out.println(i);\n}',
      line: 1,
      explanation: {
        en: 'A countdown needs the update i--, not i++. With i++, i increases instead of counting down, so the loop does not produce the requested sequence.',
        da: 'En nedtælling kræver opdateringen i--, ikke i++. Med i++ tæller i op i stedet for ned, så løkken udskriver ikke den ønskede talrække.',
      },
    }),
    { ...b.typed({
      slug: 'cd-write-header',
      section: 'Counting Down',
      prompt: {
        en: 'Write the loop header that counts down from 100 to 1, printing every number. Use i as the loop variable.',
        da: 'Skriv løkkens hoved, der tæller ned fra 100 til 1 og udskriver hvert tal. Brug i som løkkevariabel.',
      },
      code: 'void main() {\n    {{answer}} {\n        System.out.println(i);\n    }\n}',
      expected: 'for (int i = 100; i >= 1; i--)',
      alternatives: [
        'for (int i = 100; i >= 1; --i)',
        'for (int i = 100; i > 0; i--)',
        'for (int i = 100; i > 0; --i)',
        'for (int i = 100; i >= 1; i -= 1)',
        'for (int i = 100; i > 0; i -= 1)',
      ],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        int next = 100;\n        {{answer}} {\n            if (next < 1 || i != next) throw new AssertionError("unexpected value: " + i);\n            next--;\n        }\n        if (next != 0) throw new AssertionError("missing value: " + next);\n    }\n}',
      explanation: {
        en: 'Counting down needs a start above the end (100), an inclusive condition (i >= 1) and the update i--, which lowers i by 1 after each repetition.',
        da: 'En nedtælling kræver en startværdi over slutværdien (100), en inklusiv betingelse (i >= 1) og opdateringen i--, som sænker i med 1 efter hver gentagelse.',
      },
    }), retired: true },
    b.tokens({
      slug: 'cd-write-header-block',
      section: 'Counting Down',
      prompt: {
        en: 'Complete the loop header so the code prints every integer from 100 down to 1.',
        da: 'Fuldfør løkkens hoved, så koden udskriver alle heltal fra 100 ned til 1.',
      },
      code: 'for ({{header}}) {\n    System.out.println(i);\n}',
      tokens: ['int i = 100; i >= 1; i--', 'int i = 100; i > 1; i--', 'int i = 100; i >= 1; i -= 2', 'int i = 1; i <= 100; i++'],
      answers: { header: 0 },
      explanation: {
        en: '`i` starts at 100 and `i--` subtracts 1 after each print. The condition `i >= 1` lets the loop print 1 before stopping at 0.',
        da: '`i` starter på 100, og `i--` trækker 1 fra efter hver udskrift. Betingelsen `i >= 1` lader løkken udskrive 1, før den stopper ved 0.',
      },
    }),
    b.matrix({
      slug: 'cd-matrix-headers',
      section: 'Counting Down',
      prompt: {
        en: 'Each loop prints i once per iteration. Which headers produce exactly 4, 3, 2, 1?',
        da: 'Hver løkke udskriver i én gang pr. gennemløb. Hvilke løkkehoveder giver præcis 4, 3, 2, 1?',
      },
      rows: [
        [{ en: 'for (int i = 4; i >= 1; i--)', da: 'for (int i = 4; i >= 1; i--)' }, 0],
        [{ en: 'for (int i = 4; i > 1; i--)', da: 'for (int i = 4; i > 1; i--)' }, 1],
        [{ en: 'for (int i = 1; i <= 4; i++)', da: 'for (int i = 1; i <= 4; i++)' }, 1],
        [{ en: 'for (int i = 4; i >= 0; i--)', da: 'for (int i = 4; i >= 0; i--)' }, 1],
      ],
      columns: [
        { en: 'Prints 4 3 2 1', da: 'Udskriver 4 3 2 1' },
        { en: 'Does not', da: 'Gør ikke' },
      ],
      explanation: {
        en: 'i > 1 prints 4, 3 and 2, and its condition first fails at 1; the upward header prints 1 to 4, and i >= 0 also prints 0. Only the inclusive condition i >= 1 with i-- gives exactly 4, 3, 2, 1.',
        da: 'i > 1 udskriver 4, 3 og 2, og betingelsen bliver først falsk ved 1; det opadgående hoved udskriver 1 til 4, og i >= 0 udskriver også 0. Kun den inklusive betingelse i >= 1 med i-- giver præcis 4, 3, 2, 1.',
      },
    }),
    b.output({
      slug: 'cd-output-times100',
      section: 'Counting Down',
      code: 'for (int i = 4; i >= 1; i--) {\n    System.out.println(i * 100);\n}',
      options: ['400\n300\n200\n100', '100\n200\n300\n400', '400\n300\n200', '4\n3\n2\n1'],
      answer: 0,
      explanation: {
        en: 'The loop counts down through 4, 3, 2, 1 and the body prints i * 100, so the lines come in countdown order: 400, 300, 200, 100.',
        da: 'Løkken tæller ned gennem 4, 3, 2, 1, og løkkens indhold udskriver i * 100, så linjerne kommer i nedtællingsrækkefølge: 400, 300, 200, 100.',
      },
    }),

    // Using Different Steps
    b.output({
      slug: 'steps-output-even',
      section: 'Using Different Steps',
      code: 'for (int i = 0; i <= 10; i += 2) {\n    System.out.println(i);\n}',
      options: ['0\n2\n4\n6\n8\n10', '2\n4\n6\n8\n10', '0\n2\n4\n6\n8', '0\n2\n4\n6\n8\n10\n12'],
      answer: 0,
      explanation: {
        en: 'i starts at 0 and i += 2 raises it by 2 after each repetition, so 0, 2, 4, 6, 8 and 10 are printed. 12 fails the condition i <= 10 and is not printed.',
        da: 'i starter på 0, og i += 2 forøger den med 2 efter hver gentagelse, så 0, 2, 4, 6, 8 og 10 bliver udskrevet. 12 opfylder ikke betingelsen i <= 10 og bliver ikke udskrevet.',
      },
    }),
    b.single({
      slug: 'steps-iteration-count',
      section: 'Using Different Steps',
      prompt: {
        en: 'How many times does the body of this loop run?',
        da: 'Hvor mange gange kører løkkens indhold?',
      },
      code: 'for (int i = 0; i <= 20; i += 5) {\n    System.out.println(i);\n}',
      options: [
        { en: '4 times', da: '4 gange' },
        { en: '5 times', da: '5 gange' },
        { en: '20 times', da: '20 gange' },
        { en: '21 times', da: '21 gange' },
      ],
      answer: 1,
      explanation: {
        en: 'The body runs for i = 0, 5, 10, 15 and 20 — five repetitions. With a step of 5 the values jump by 5, so there are fewer repetitions than the condition alone suggests.',
        da: 'Kroppen kører for i = 0, 5, 10, 15 og 20 — fem gentagelser. Med et trin på 5 springer værdierne 5 ad gangen, så der er færre gentagelser, end betingelsen alene tyder på.',
      },
    }),
    b.match({
      slug: 'steps-match-headers',
      section: 'Using Different Steps',
      prompt: {
        en: 'Each loop prints i once per iteration. Match each header to its sequence.',
        da: 'Hver løkke udskriver i én gang pr. gennemløb. Match hvert løkkehoved med dets talrække.',
      },
      pairs: [
        [{ code: 'for (int i = 1; i <= 4; i++)' }, { en: '1 2 3 4', da: '1 2 3 4' }],
        [{ code: 'for (int i = 3; i >= 1; i--)' }, { en: '3 2 1', da: '3 2 1' }],
        [{ code: 'for (int i = 0; i <= 8; i += 2)' }, { en: '0 2 4 6 8', da: '0 2 4 6 8' }],
        [{ code: 'for (int i = 9; i >= 3; i -= 3)' }, { en: '9 6 3', da: '9 6 3' }],
      ],
      explanation: {
        en: 'Read each header from the start value through the condition to the step: i++ raises by 1, i-- lowers by 1, i += 2 raises by 2 and i -= 3 lowers by 3.',
        da: 'Læs hvert hoved fra startværdien over betingelsen til trinnet: i++ forøger med 1, i-- sænker med 1, i += 2 forøger med 2 og i -= 3 sænker med 3.',
      },
    }),
    b.typed({
      slug: 'steps-write-header',
      section: 'Using Different Steps',
      prompt: {
        en: 'Write the loop header that prints every third number from 3 up to and including 15. Use i as the loop variable.',
        da: 'Skriv løkkens hoved, der udskriver hvert tredje tal fra 3 til og med 15. Brug i som løkkevariabel.',
      },
      code: 'void main() {\n    {{answer}} {\n        System.out.println(i);\n    }\n}',
      expected: 'for (int i = 3; i <= 15; i += 3)',
      alternatives: [
        'for (int i = 3; i <= 15; i = i + 3)',
        'for (int i = 3; i < 16; i += 3)',
        'for (int i = 3; i < 16; i = i + 3)',
      ],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        int next = 3;\n        {{answer}} {\n            if (next > 15 || i != next) throw new AssertionError("unexpected value: " + i);\n            next += 3;\n        }\n        if (next != 18) throw new AssertionError("missing value: " + next);\n    }\n}',
      explanation: {
        en: 'Start i at 3 and raise it by 3 with i += 3; the inclusive condition i <= 15 lets 15 itself through, giving 3, 6, 9, 12, 15.',
        da: 'Start i på 3 og forøg den med 3 via i += 3; den inklusive betingelse i <= 15 lader 15 selv komme igennem, så det giver 3, 6, 9, 12, 15.',
      },
    }),
    b.bug({
      slug: 'steps-condition-bug',
      section: 'Using Different Steps',
      prompt: {
        en: 'The loop should print the even numbers 2, 4, 6, 8, 10, but 10 is missing. Mark the line with the bug.',
        da: 'Løkken skal udskrive de lige tal 2, 4, 6, 8, 10, men 10 mangler. Markér linjen med fejlen.',
      },
      code: 'for (int i = 2; i < 10; i += 2) {\n    System.out.println(i);\n}',
      line: 1,
      explanation: {
        en: 'The condition i < 10 is false when i reaches 10, so the last value printed is 8. One repair is i <= 10; with this step, i < 11 works as well.',
        da: 'Betingelsen i < 10 er falsk, når i når 10, så den sidste udskrevne værdi er 8. En mulig reparation er i <= 10; med dette trin virker i < 11 også.',
      },
    }),
    b.output({
      slug: 'steps-output-down',
      section: 'Using Different Steps',
      code: 'for (int i = 12; i >= 0; i -= 4) {\n    System.out.println(i);\n}',
      options: ['12\n8\n4\n0', '12\n8\n4', '12\n9\n6\n3\n0', '0\n4\n8\n12'],
      answer: 0,
      explanation: {
        en: 'i -= 4 lowers i by 4 after each repetition: 12, 8, 4, 0. The condition i >= 0 lets 0 through before the loop stops.',
        da: 'i -= 4 sænker i med 4 efter hver gentagelse: 12, 8, 4, 0. Betingelsen i >= 0 lader 0 komme igennem, før løkken stopper.',
      },
    }),

    // `for` vs `while`
    b.categorise({
      slug: 'fw-categorise',
      section: '`for` vs `while`',
      prompt: {
        en: 'For each task, which loop type fits best?',
        da: 'Hvilken løkketype passer bedst til hver opgave?',
      },
      categories: [
        { en: 'for loop — the number of repetitions is known in advance', da: 'for-løkke — antallet af gentagelser er kendt på forhånd' },
        { en: 'while loop — the number of repetitions is not known beforehand', da: 'while-løkke — antallet af gentagelser er ikke kendt på forhånd' },
      ],
      items: [
        [{ en: 'Print the numbers 1 to 10.', da: 'Udskrive tallene 1 til 10.' }, 0],
        [{ en: 'Count down from 5 to 1.', da: 'Tælle ned fra 5 til 1.' }, 0],
        [{ en: 'Print every second number up to 20.', da: 'Udskrive hvert andet tal op til 20.' }, 0],
        [{ en: 'Keep asking for a password until it is correct.', da: 'Blive ved med at spørge efter en adgangskode, indtil den er rigtig.' }, 1],
        [{ en: 'Keep rolling a die until it shows a 6.', da: 'Blive ved med at kaste en terning, indtil den viser 6.' }, 1],
        [{ en: 'Read input until the user types "stop".', da: 'Læse input, indtil brugeren skriver "stop".' }, 1],
      ],
      explanation: {
        en: 'A for loop fits when the number of repetitions is known in advance. A while loop fits when the repetitions depend on a condition and are not known beforehand.',
        da: 'En for-løkke passer, når antallet af gentagelser er kendt på forhånd. En while-løkke passer, når gentagelserne afhænger af en betingelse og ikke er kendt på forhånd.',
      },
    }),
    b.single({
      slug: 'fw-while-to-for',
      section: '`for` vs `while`',
      prompt: {
        en: 'This while loop prints the numbers 1 to 5. Which for loop prints the same numbers?',
        da: 'Denne while-løkke udskriver tallene 1 til 5. Hvilken for-løkke udskriver de samme tal?',
      },
      code: 'int i = 1;\nwhile (i <= 5) {\n    System.out.println(i);\n    i++;\n}',
      options: [
        { en: 'for (int i = 1; i <= 5; i++)', da: 'for (int i = 1; i <= 5; i++)' },
        { en: 'for (int i = 0; i <= 5; i++)', da: 'for (int i = 0; i <= 5; i++)' },
        { en: 'for (int i = 1; i < 5; i++)', da: 'for (int i = 1; i < 5; i++)' },
        { en: 'for (int i = 5; i >= 1; i--)', da: 'for (int i = 5; i >= 1; i--)' },
      ],
      answer: 0,
      explanation: {
        en: 'The while loop starts i at 1, continues while i <= 5 and raises i by 1 after each repetition — the same three parts as for (int i = 1; i <= 5; i++).',
        da: 'While-løkken starter i på 1, fortsætter, mens i <= 5, og forøger i med 1 efter hver gentagelse — de samme tre dele som for (int i = 1; i <= 5; i++).',
      },
    }),
    b.single({
      slug: 'fw-scenario-while',
      section: '`for` vs `while`',
      prompt: {
        en: 'number starts at 8 and is halved each step until it is below 1. The starting value can vary. Which loop header fits?',
        da: 'number starter ved 8 og halveres hvert trin, indtil det er under 1. Startværdien kan variere. Hvilket løkkehoved passer?',
      },
      options: [
        { en: 'while (number >= 1)', da: 'while (number >= 1)' },
        { en: 'for (int i = 1; i <= 10; i++)', da: 'for (int i = 1; i <= 10; i++)' },
        { en: 'while (number < 1)', da: 'while (number < 1)' },
        { en: 'for (int i = number; i >= 1; i--)', da: 'for (int i = number; i >= 1; i--)' },
      ],
      answer: 0,
      explanation: {
        en: '`while (number >= 1)` runs the body as long as `number` is at least 1. The body halves `number` each time. With a starting value of 8, `number < 1` is false from the start, so its body would never run.',
        da: '`while (number >= 1)` kører løkkens krop, så længe `number` er mindst 1. Kroppen halverer `number` hver gang. Med startværdien 8 er `number < 1` falsk fra starten, så løkkens krop ville aldrig køre.',
      },
    }),
    b.matrix({
      slug: 'fw-matrix-choosing',
      section: '`for` vs `while`',
      prompt: {
        en: 'Is each statement about choosing between for and while true or false?',
        da: 'Er hvert udsagn om valget mellem for og while sandt eller falsk?',
      },
      rows: [
        [{ en: 'A for loop fits when the number of repetitions is known in advance.', da: 'En for-løkke passer, når antallet af gentagelser er kendt på forhånd.' }, 0],
        [{ en: 'A while loop fits when the number of repetitions is not known beforehand.', da: 'En while-løkke passer, når antallet af gentagelser ikke er kendt på forhånd.' }, 0],
        [{ en: 'A for loop can only be used to count upwards.', da: 'En for-løkke kan kun bruges til at tælle opad.' }, 1],
        [{ en: 'A for loop always runs its body at least once.', da: 'En for-løkke kører altid sit indhold mindst én gang.' }, 1],
      ],
      explanation: {
        en: 'for fits known counts and while fits unknown ones. A for loop can count down with i-- as well as up, and like a while loop it checks the condition before the first repetition, so the body may run zero times.',
        da: 'for passer til kendte antal, og while passer til ukendte. En for-løkke kan både tælle ned med i-- og op, og ligesom en while-løkke tjekker den betingelsen før første gentagelse, så løkkens indhold kan køre nul gange.',
      },
    }),

    // `break`
    b.output({
      slug: 'break-output-note',
      section: '`break`',
      code: 'for (int i = 1; i <= 10; i++) {\n    if (i == 5) {\n        break;\n    }\n    System.out.println(i);\n}',
      options: ['1\n2\n3\n4', '1\n2\n3\n4\n5', '1\n2\n3\n4\n5\n6\n7\n8\n9\n10', '5'],
      answer: 0,
      explanation: {
        en: 'When i becomes 5, break stops the loop before the println line, so only 1 to 4 are printed. The condition i <= 10 would have allowed more repetitions.',
        da: 'Når i bliver 5, stopper break løkken før println-linjen, så kun 1 til 4 bliver udskrevet. Betingelsen i <= 10 ville have tilladt flere gentagelser.',
      },
    }),
    b.single({
      slug: 'break-iteration-count',
      section: '`break`',
      prompt: {
        en: 'How many numbers does this loop print?',
        da: 'Hvor mange tal udskriver denne løkke?',
      },
      code: 'for (int i = 1; i <= 100; i++) {\n    if (i == 4) {\n        break;\n    }\n    System.out.println(i);\n}',
      options: [
        { en: '3', da: '3' },
        { en: '4', da: '4' },
        { en: '97', da: '97' },
        { en: '100', da: '100' },
      ],
      answer: 0,
      explanation: {
        en: 'The body prints i for 1, 2 and 3. When i reaches 4, break runs before the println, so the loop stops after three numbers.',
        da: 'Kroppen udskriver i for 1, 2 og 3. Når i når 4, kører break før kaldet til `println`, så løkken stopper efter tre tal.',
      },
    }),
    b.multi({
      slug: 'break-multi-facts',
      section: '`break`',
      prompt: {
        en: 'An unlabeled `break` runs inside a `for` loop, with no inner loop or `switch` around it. Which statements are correct? Select all that apply.',
        da: 'Et `break` uden label kører i en `for`-løkke, uden en indre løkke eller `switch` omkring sig. Hvilke udsagn er rigtige? Vælg alle, der passer.',
      },
      options: [
        { en: 'break stops the loop immediately, even though the condition is still true.', da: 'break stopper løkken med det samme, selv om betingelsen stadig er sand.' },
        { en: 'break can be used inside a for loop.', da: 'break kan bruges i en for-løkke.' },
        { en: 'When break runs, the rest of the loop body is skipped.', da: 'Når break kører, springes resten af løkkens indhold over.' },
        { en: 'break ends the whole program.', da: 'break afslutter hele programmet.' },
        { en: 'break sends the loop on to the next repetition.', da: 'break sender løkken videre til næste gentagelse.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'break leaves the loop at once: the condition is not checked again and the rest of the body does not run. Execution continues after the loop, so the program does not end.',
        da: 'break forlader løkken med det samme: betingelsen tjekkes ikke igen, og resten af løkkens indhold kører ikke. Programmet fortsætter efter løkken, så det afsluttes ikke.',
      },
    }),
    b.typed({
      slug: 'break-write-statement',
      section: '`break`',
      prompt: {
        en: 'Write the statement that stops the loop when i becomes 7, so only the numbers 1 to 6 are printed.',
        da: 'Skriv sætningen, der stopper løkken, når i bliver 7, så kun tallene 1 til 6 bliver udskrevet.',
      },
      code: 'void main() {\n    for (int i = 1; i <= 10; i++) {\n        if (i == 7) {\n            {{answer}}\n        }\n        System.out.println(i);\n    }\n}',
      expected: 'break;',
      codeCheck:
        'import java.io.ByteArrayOutputStream;\nimport java.io.PrintStream;\n\npublic class Main {\n    static String runLoop() {\n        PrintStream original = System.out;\n        ByteArrayOutputStream buffer = new ByteArrayOutputStream();\n        System.setOut(new PrintStream(buffer));\n        for (int i = 1; i <= 10; i++) {\n            if (i == 7) {\n                {{answer}}\n            }\n            System.out.print(i);\n        }\n        System.setOut(original);\n        return buffer.toString();\n    }\n\n    public static void main(String[] args) {\n        String printed = runLoop();\n        if (!printed.equals("123456")) {\n            throw new AssertionError("the loop printed: " + printed);\n        }\n    }\n}',
      explanation: {
        en: 'break leaves the loop at once when i == 7, so 7 to 10 are never printed; without it the loop would run all the way to 10.',
        da: 'break forlader løkken med det samme, når i == 7, så 7 til 10 aldrig bliver udskrevet; uden den ville løkken køre hele vejen til 10.',
      },
    }),
    b.bug({
      slug: 'break-order-bug',
      section: '`break`',
      prompt: {
        en: 'The loop should print only 1 to 4, but it prints 5 too. Mark the statement that runs too early.',
        da: 'Løkken skal kun udskrive 1 til 4, men den udskriver også 5. Markér sætningen, der kører for tidligt.',
      },
      code: 'for (int i = 1; i <= 10; i++) {\n    System.out.println(i);\n    if (i == 5) {\n        break;\n    }\n}',
      line: 2,
      explanation: {
        en: 'The println runs before the check, so i = 5 is printed before break stops the loop. Put the if with break first and the println after it.',
        da: 'Kaldet til `println` ligger før betingelsen, så i = 5 bliver udskrevet, før break stopper løkken. Læg if med break først og kaldet til `println` efter.',
      },
    }),
    b.output({
      slug: 'break-output-steps',
      section: '`break`',
      code: 'for (int i = 0; i <= 10; i += 2) {\n    if (i == 6) {\n        break;\n    }\n    System.out.println(i);\n}',
      options: ['0\n2\n4', '0\n2\n4\n6', '0\n2\n4\n6\n8\n10', '6'],
      answer: 0,
      explanation: {
        en: 'The loop prints 0, 2 and 4. When i becomes 6, break runs before the println, so 6 and the values after it are not printed.',
        da: 'Løkken udskriver 0, 2 og 4. Når i bliver 6, kører break før kaldet til `println`, så 6 og værdierne efter den ikke bliver udskrevet.',
      },
    }),
  ],
};
