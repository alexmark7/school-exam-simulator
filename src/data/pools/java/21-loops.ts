import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.21-loops';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s05']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Choosing a loop type
    b.single({
      slug: 'known-count-choose-for',
      section: 'Loops',
      prompt: {
        en: 'A program must ask the user for exactly 10 temperatures, one at a time. Which loop type fits best?',
        da: 'Et program skal bede brugeren om præcis 10 temperaturer, én ad gangen. Hvilken løkketype passer bedst?',
      },
      options: [
        { en: 'for — the number of repetitions is known', da: 'for — antallet af gentagelser er kendt' },
        { en: 'while — it repeats while a condition is true', da: 'while — den gentager, mens en betingelse er sand' },
        { en: 'do-while — it always runs at least once', da: 'do-while — den kører altid mindst én gang' },
        { en: 'for-each — it repeats once per element', da: 'for-each — den gentager én gang pr. element' },
      ],
      answer: 0,
      explanation: {
        en: 'Use a for loop when you know the count: one repetition per temperature, ten in total.',
        da: 'Brug en for-løkke, når du kender antallet: ét gennemløb pr. temperatur, ti i alt.',
      },
    }),
    b.match({
      slug: 'loop-type-traits',
      section: 'Loops',
      prompt: {
        en: 'Match each loop to what it is typically used for.',
        da: 'Match hver løkke med det, den typisk bruges til.',
      },
      pairs: [
        [
          { code: 'for (int i = 0; i < 10; i++) {\n    System.out.println(i);\n}' },
          { en: 'A known number of repetitions', da: 'Et kendt antal gentagelser' },
        ],
        [
          { code: 'while (lives > 0) {\n    playRound();\n}' },
          { en: 'As long as a condition holds', da: 'Mens en betingelse holder' },
        ],
        [
          { code: 'do {\n    choice = readMenuChoice();\n} while (choice != QUIT);' },
          { en: 'When the body must run at least once', da: 'Når løkken skal køre mindst én gang' },
        ],
        [
          { code: 'for (String name : names) {\n    System.out.println(name);\n}' },
          { en: 'One run per element in the array or collection', da: 'Ét gennemløb pr. element i arrayet eller samlingen' },
        ],
      ],
      explanation: {
        en: 'for is for a known number of repetitions, while runs as long as its condition holds, do-while when the body must run at least once, and for-each once per element of an array or collection.',
        da: 'for bruges til et kendt antal gentagelser, while kører, så længe dens betingelse holder, do-while, når løkken skal køre mindst én gang, og for-each én gang pr. element i et array eller en samling.',
      },
    }),
    retire(b.categorise({
      slug: 'pick-the-loop',
      section: 'Loops',
      prompt: {
        en: 'Each job below goes into a new program. Sort them under the loop type that fits best.',
        da: 'Hvert job nedenfor skal ind i et nyt program. Sortér dem under den løkketype, der passer bedst.',
      },
      categories: [
        { en: 'for — a known number of repetitions', da: 'for — et kendt antal gentagelser' },
        { en: 'for-each — one run per element', da: 'for-each — ét gennemløb pr. element' },
        { en: 'while or do-while — as long as a condition holds', da: 'while eller do-while — mens en betingelse holder' },
      ],
      items: [
        [{ en: 'Print the numbers 1 to 10', da: 'Udskrive tallene 1 til 10' }, 0],
        [{ en: 'Print every name in a String[] list', da: 'Udskrive hvert navn i en String[]-liste' }, 1],
        [{ en: 'Keep asking for input until the user writes "stop"', da: 'Blive ved med at bede om input, indtil brugeren skriver "stop"' }, 2],
        [{ en: 'Add up all the numbers in an int[]', da: 'Lægge alle tallene i et int[] sammen' }, 1],
        [{ en: 'Repeat an animation step exactly 60 times per second', da: 'Gentage et animationstrin præcis 60 gange i sekundet' }, 0],
        [{ en: 'Wait until a file appears in a folder', da: 'Vente, til en fil dukker op i en mappe' }, 2],
      ],
      explanation: {
        en: 'Fixed counts belong to for, jobs over every element belong to for-each, and open-ended waiting or repeating belongs to while (or do-while when the first run must happen).',
        da: 'Faste antal gentagelser hører til for, opgaver over alle elementer hører til for-each, og åbne betingelser — vent eller gentag — hører til while (eller do-while, når løkken skal køre mindst én gang).',
      },
    })),
    b.categorise({
      slug: 'pick-the-loop-fixed-counts',
      section: 'Loops',
      prompt: {
        en: 'Sort each task under the loop type that fits best.',
        da: 'Sortér hver opgave under den løkketype, der passer bedst.',
      },
      categories: [
        { en: 'for — a known number of repetitions', da: 'for — et kendt antal gentagelser' },
        { en: 'for-each — one run per element', da: 'for-each — ét gennemløb pr. element' },
        { en: 'while or do-while — as long as a condition holds', da: 'while eller do-while — mens en betingelse holder' },
      ],
      items: [
        [{ en: 'Print the numbers 1 to 10', da: 'Udskrive tallene 1 til 10' }, 0],
        [{ en: 'Print every name in a String[] array', da: 'Udskrive hvert navn i et String[]-array' }, 1],
        [{ en: 'Keep asking for input until the user writes "stop"', da: 'Blive ved med at bede om input, indtil brugeren skriver "stop"' }, 2],
        [{ en: 'Add up all the numbers in an int[]', da: 'Lægge alle tallene i et int[] sammen' }, 1],
        [{ en: 'Repeat an animation step exactly 60 times', da: 'Gentage et animationstrin præcis 60 gange' }, 0],
        [{ en: 'Wait until a file appears in a folder', da: 'Vente, til en fil dukker op i en mappe' }, 2],
      ],
      explanation: {
        en: 'Fixed counts belong to for, jobs over every element belong to for-each, and open-ended waiting or repeating belongs to while (or do-while when the first run must happen).',
        da: 'Faste antal gentagelser hører til for, opgaver over alle elementer hører til for-each, og åbne betingelser — vent eller gentag — hører til while (eller do-while, når løkken skal køre mindst én gang).',
      },
    }),

    // while
    b.single({
      slug: 'while-hi-three-times',
      section: 'Loops',
      prompt: {
        en: 'How many times is Hi printed?',
        da: 'Hvor mange gange bliver Hi udskrevet?',
      },
      code: 'int i = 0;\nwhile (i < 3) {\n    System.out.println("Hi");\n    i++;\n}',
      options: [
        { en: '3 times', da: '3 gange' },
        { en: '2 times', da: '2 gange' },
        { en: '4 times', da: '4 gange' },
        { en: 'Infinitely many times', da: 'Uendeligt mange gange' },
      ],
      answer: 0,
      explanation: {
        en: 'i starts at 0 and the body runs while i < 3, so i takes the values 0, 1 and 2 — three prints. After the third run i is 3 and the condition is false.',
        da: 'i starter på 0, og løkkens indhold kører, mens i < 3, så i antager værdierne 0, 1 og 2 — tre udskrivninger. Efter tredje gennemløb er i 3, og betingelsen er falsk.',
      },
    }),
    retire(b.multi({
      slug: 'terminating-whiles',
      section: 'Loops',
      prompt: {
        en: 'Which of these loops stop by themselves in normal operation, without relying on integer overflow? Select all that apply.',
        da: 'Hvilke af disse løkker stopper af sig selv under normal kørsel, uden at det afhænger af heltalsoverløb? Vælg alle, der passer.',
      },
      options: [
        { en: 'int i = 0;\nwhile (i < 5) {\n    i++;\n}', da: 'int i = 0;\nwhile (i < 5) {\n    i++;\n}' },
        { en: 'int i = 10;\nwhile (i > 0) {\n    i--;\n}', da: 'int i = 10;\nwhile (i > 0) {\n    i--;\n}' },
        { en: 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n}', da: 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n}' },
        { en: 'int i = 0;\nwhile (i != 10) {\n    i += 3;\n}', da: 'int i = 0;\nwhile (i != 10) {\n    i += 3;\n}' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A while loop stops only when its condition becomes false. In the first two loops the counter moves towards the limit; in the third `i` never changes. The fourth loop overshoots 10 at 9 and only stops after integer overflow wraps the counter, so it is not a normal terminating loop.',
        da: 'En while-løkke stopper først, når betingelsen bliver falsk. I de to første løkker bevæger tælleren sig mod grænsen; i den tredje ændres `i` aldrig. Den fjerde løkke springer forbi 10 ved 9 og stopper først, når heltalsoverløb får tælleren til at vende rundt, så det er ikke en normal afslutning.',
      },
    })),
    b.multi({
      slug: 'terminating-whiles-overflow-safe',
      section: 'Loops',
      prompt: {
        en: 'Which of these snippets are guaranteed to terminate on their own in Java? Select all that apply.',
        da: 'Hvilke af disse kodestykker afsluttes med garanti af sig selv i Java? Vælg alle, der passer.',
      },
      options: [
        { en: 'int i = 0;\nwhile (i < 5) {\n    i++;\n}', da: 'int i = 0;\nwhile (i < 5) {\n    i++;\n}' },
        { en: 'int i = 10;\nwhile (i > 0) {\n    i--;\n}', da: 'int i = 10;\nwhile (i > 0) {\n    i--;\n}' },
        { en: 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n}', da: 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n}' },
        { en: 'int i = 0;\nwhile (true) {\n    i += 3;\n}', da: 'int i = 0;\nwhile (true) {\n    i += 3;\n}' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'In these four snippets the only way out is a condition that becomes false. In the first two loops the counter moves towards the limit; in the third i never changes, and the fourth condition is always true.',
        da: 'I disse fire kodestykker er det kun en betingelse, der bliver falsk, der kan afslutte løkken. I de to første bevæger tælleren sig mod grænsen; i den tredje ændres i aldrig, og den fjerde betingelse er altid sand.',
      },
    }),
    b.bug({
      slug: 'countdown-infinite',
      section: 'Loops',
      prompt: {
        en: 'countdown(3) should print 3, 2, 1 and then Liftoff, but it counts upward instead. Mark the line with the bug.',
        da: 'countdown(3) skal udskrive 3, 2, 1 og derefter Liftoff, men den tæller op i stedet. Markér linjen med fejlen.',
      },
      code: 'static void countdown(int start) {\n    while (start > 0) {\n        System.out.println(start);\n        start++;\n    }\n    System.out.println("Liftoff");\n}',
      line: 4,
      explanation: {
        en: 'start must move towards 0 so the condition start > 0 can become false; start++ makes it larger instead of counting down. The update should be start--.',
        da: 'start skal bevæge sig mod 0, så betingelsen start > 0 kan blive falsk; start++ gør den større i stedet for at tælle ned. Opdateringen skal være start--.',
      },
    }),

    // do-while
    b.output({
      slug: 'do-while-minimum-one',
      section: 'Loops',
      code: 'int count = 100;\ndo {\n    System.out.print(count + " ");\n    count++;\n} while (count < 100);\nSystem.out.print("done");',
      options: ['100 done', 'done', '100 101 done', '101 done'],
      answer: 0,
      explanation: {
        en: 'A do-while runs its body once before it checks the condition, so 100 is printed even though count < 100 is already false. A while loop with the same condition would print only done.',
        da: 'En do-while kører sit indhold én gang, før den tjekker betingelsen, så 100 bliver udskrevet, selv om count < 100 allerede er falsk. En while-løkke med samme betingelse ville kun udskrive done.',
      },
    }),
    ...b.revisedTyped({
      slug: 'menu-until-quit',
      section: 'Loops',
      prompt: {
        en: 'readChoice() shows the menu and returns the user’s choice. Complete the condition so the loop stops when the user chooses 4.',
        da: 'readChoice() viser menuen og returnerer brugerens valg. Fuldfør betingelsen, så løkken stopper, når brugeren vælger 4.',
      },
      code: 'int choice;\ndo {\n    choice = readChoice();\n} while ({{answer}});',
      expected: 'choice != 4',
      alternatives: ['4 != choice'],
      codeCheck:
        'public class Main {\n    static int[] picks = {1, 3, 4};\n    static int at = 0;\n\n    static int readChoice() {\n        return picks[at++];\n    }\n\n    public static void main(String[] args) {\n        int runs = 0;\n        int choice;\n        do {\n            choice = readChoice();\n            runs++;\n        } while ({{answer}});\n        if (runs != 3) throw new AssertionError("runs=" + runs);\n        if (choice != 4) throw new AssertionError("stopped on choice " + choice);\n    }\n}',
      explanation: {
        en: 'choice != 4 stays true for any choice other than 4. When the user chooses 4, the condition becomes false and the loop stops.',
        da: 'choice != 4 er sand for alle andre valg end 4. Når brugeren vælger 4, bliver betingelsen falsk, og løkken stopper.',
      },
    }, {
      en: 'The menu is shown at least once. Fill in the condition so `readChoice()` is called again after any choice except `4`.',
      da: 'Menuen vises mindst én gang. Udfyld betingelsen, så `readChoice()` kaldes igen efter alle valg undtagen `4`.',
    }, ['!(choice == 4)', '!(4 == choice)']),

    // for
    { ...b.typed({
      slug: 'for-header-one-to-five',
      section: 'Loops',
      prompt: {
        en: 'Complete the for loop so it prints the numbers 1 to 5, one per line. Use i as the loop variable.',
        da: 'Udfyld for-løkken, så den udskriver tallene 1 til 5, ét tal pr. linje. Brug i som løkkevariabel.',
      },
      code: 'for ({{answer}}) {\n    System.out.println(i);\n}',
      expected: 'int i = 1; i <= 5; i++',
      alternatives: [
        'int i = 1; i < 6; i++',
        'int i = 1; i <= 5; ++i',
        'int i = 1; i < 6; ++i',
        'int i = 1; i <= 5; i += 1',
        'int i = 1; i < 6; i += 1',
      ],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        StringBuilder printed = new StringBuilder();\n        for ({{answer}}) {\n            printed.append(i).append("\\n");\n        }\n        if (!printed.toString().equals("1\\n2\\n3\\n4\\n5\\n")) {\n            throw new AssertionError("printed: " + printed);\n        }\n    }\n}',
      explanation: {
        en: 'i must start at 1 and the condition must let i reach 5: i <= 5 (or i < 6) stops after printing 5. Starting at 0 or stopping at i < 5 would add or miss a number.',
        da: 'i skal starte på 1, og betingelsen skal tillade, at i når 5: i <= 5 (eller i < 6) stopper, efter at 5 er udskrevet. Startes der på 0, eller stoppes der ved i < 5, kommer der et tal ekstra eller et mangler.',
      },
    }), retired: true },
    b.tokens({
      slug: 'for-header-one-to-five-block',
      section: 'Loops',
      prompt: {
        en: 'Complete the loop header so the code prints 1 through 5, one number per line.',
        da: 'Fuldfør løkkens hoved, så koden udskriver 1 til og med 5, ét tal pr. linje.',
      },
      code: 'for ({{header}}) {\n    System.out.println(i);\n}',
      tokens: ['int i = 1; i <= 5; i++', 'int i = 1; i < 5; i++', 'int i = 0; i <= 5; i++', 'int i = 1; i <= 5; i += 2'],
      answers: { header: 0 },
      explanation: {
        en: '`i` starts at 1 and increases by 1 after each print. `i <= 5` lets the loop print 5 before stopping at 6.',
        da: '`i` starter ved 1 og stiger med 1 efter hver udskrift. `i <= 5` lader løkken udskrive 5, før den stopper ved 6.',
      },
    }),

    // for-each
    b.output({
      slug: 'for-each-sum',
      section: 'Loops',
      code: 'int[] numbers = {2, 4, 6};\nint sum = 0;\nfor (int n : numbers) {\n    sum += n;\n}\nSystem.out.print(sum);',
      options: ['12', '0', '6', '2'],
      answer: 0,
      explanation: {
        en: 'The for-each loop runs once per element: 2, then 4, then 6 are added to sum, giving 12. sum starts at 0, and every element is visited exactly once.',
        da: 'for-each-løkken kører én gang pr. element: 2, derefter 4 og derefter 6 lægges til sum, hvilket giver 12. sum starter på 0, og hvert element besøges præcis én gang.',
      },
    }),

    // Nested loops
    b.output({
      slug: 'nested-stars',
      section: 'Loops',
      prompt: {
        en: 'The code draws stars with a loop inside a loop.',
        da: 'Koden tegner stjerner med en løkke inde i en anden løkke.',
      },
      code: 'for (int row = 1; row <= 2; row++) {\n    for (int star = 1; star <= 3; star++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
      options: ['***\n***', '***\n***\n***', '**\n**\n**', '******'],
      answer: 0,
      explanation: {
        en: 'The outer loop runs twice, and each time the inner loop prints 3 stars before println ends the line. That gives two lines of three stars.',
        da: 'Den ydre løkke kører to gange, og den indre løkke udskriver 3 stjerner, hver gang den ydre kører, før println afslutter linjen. Det giver to linjer med tre stjerner hver.',
      },
    }),

    // Loop facts
    retire(b.matrix({
      slug: 'loop-facts',
      section: 'Loops',
      prompt: {
        en: 'Is each statement about Java loops true or false?',
        da: 'Er hvert udsagn om Javas løkker sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A while loop can end up running zero times.', da: 'En while-løkke kan ende med at køre nul gange.' },
          0,
        ],
        [
          { en: 'A do-while loop checks its condition before the body runs the first time.', da: 'En do-while-løkke tjekker sin betingelse, før løkken kører første gang.' },
          1,
        ],
        [
          { en: 'A for-each loop needs a counter variable that you update yourself.', da: 'En for-each-løkke kræver en tællevariabel, du selv skal opdatere.' },
          1,
        ],
        [
          { en: 'In a while loop, the condition is re-checked after each run of the body.', da: 'I en while-løkke tjekkes betingelsen igen efter hvert gennemløb af kroppen.' },
          0,
        ],
        [
          { en: 'A loop placed inside another loop is called a nested loop.', da: 'En løkke, der står inde i en anden løkke, kaldes en indlejret løkke (nested loop).' },
          0,
        ],
      ],
      explanation: {
        en: 'while checks the condition first, so the body can be skipped entirely, and it re-checks after every run; do-while runs the body first and checks afterwards. for-each handles the elements for you — the counter to update is the job of the ordinary for loop.',
        da: 'while tjekker betingelsen først, så kroppen kan blive sprunget helt over, og den tjekker igen efter hvert gennemløb; do-while kører kroppen først og tjekker bagefter. for-each håndterer elementerne for dig — tælleren, der skal opdateres, er den almindelige for-løkkes opgave.',
      },
    })),
    b.matrix({
      slug: 'loop-facts-condition-recheck',
      section: 'Loops',
      prompt: {
        en: 'Is each statement about Java loops true or false? The statements describe loops that run to their normal end.',
        da: 'Er hvert udsagn om Javas løkker sandt eller falsk? Udsagnene beskriver løkker, der kører til deres normale slutning.',
      },
      rows: [
        [
          { en: 'A while loop can end up running zero times.', da: 'En while-løkke kan ende med at køre nul gange.' },
          0,
        ],
        [
          { en: 'A do-while loop checks its condition before the body runs the first time.', da: 'En do-while-løkke tjekker sin betingelse, før løkken kører første gang.' },
          1,
        ],
        [
          { en: 'A for-each loop needs a counter variable that you update yourself.', da: 'En for-each-løkke kræver en tællevariabel, du selv skal opdatere.' },
          1,
        ],
        [
          {
            en: 'In a while loop, the condition is re-checked after each run of the body, unless the loop is left early with break, return or an exception.',
            da: 'I en while-løkke tjekkes betingelsen igen efter hvert gennemløb af løkkens indhold, medmindre løkken forlades tidligere med break, return eller en undtagelse.',
          },
          0,
        ],
        [
          { en: 'A loop placed inside another loop is called a nested loop.', da: 'En løkke, der står inde i en anden løkke, kaldes en indlejret løkke (nested loop).' },
          0,
        ],
      ],
      explanation: {
        en: 'while checks the condition first, so the body can be skipped entirely, and it re-checks after every run unless the loop is left early; do-while runs the body first and checks afterwards. for-each handles the elements for you — the counter to update is the job of the ordinary for loop.',
        da: 'while tjekker betingelsen først, så løkkens indhold kan blive sprunget helt over, og den tjekker igen efter hvert gennemløb, medmindre løkken forlades tidligere; do-while kører løkkens indhold først og tjekker bagefter. for-each håndterer elementerne for dig — tælleren, der skal opdateres, er den almindelige for-løkkes opgave.',
      },
    }),
  ],
};
