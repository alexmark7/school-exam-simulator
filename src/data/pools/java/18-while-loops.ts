import { poolBuilder, type AnnotateArgs, type CategoriseArgs, type TypedArgs } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.18-while-loops';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s05']);

const positiveNumberCondition = {
  slug: 'positive-number-condition',
  section: 'Do-While Loop',
  prompt: {
    en: 'Complete the condition so the user is asked again until a positive number is entered. Zero and negative numbers must repeat the loop.',
    da: 'Fuldfør betingelsen, så brugeren bliver spurgt igen, indtil et positivt tal indtastes. Nul og negative tal skal gentage løkken.',
  },
  code: 'int number;\ndo {\n    number = Integer.parseInt(IO.readln("Enter a positive number: "));\n} while ({{answer}});',
  expected: 'number <= 0',
  alternatives: ['number < 1', '0 >= number', '1 > number'],
  codeCheck:
    'public class Main {\n    static int ask(int[] values) {\n        int index = 0;\n        int number;\n        do {\n            if (index == values.length) throw new AssertionError("read past end of input");\n            number = values[index];\n            index++;\n        } while ({{answer}});\n        return number;\n    }\n\n    public static void main(String[] args) {\n        if (ask(new int[] {1}) != 1) throw new AssertionError("smallest positive first");\n        if (ask(new int[] {7}) != 7) throw new AssertionError("positive first");\n        if (ask(new int[] {-1, 0, 4}) != 4) throw new AssertionError("negative and zero");\n        if (ask(new int[] {0, 0, 2}) != 2) throw new AssertionError("zeroes");\n    }\n}',
  explanation: {
    en: 'The loop must repeat while the value is not positive, which is the same as number <= 0. That covers both zero and negative values; number < 0 would accept zero.',
    da: 'Løkken skal gentages, så længe værdien ikke er positiv, hvilket er det samme som number <= 0. Det dækker både nul og negative værdier; number < 0 ville acceptere nul.',
  },
} satisfies TypedArgs;

const evenNumbersSkipped = {
  slug: 'even-numbers-skipped',
  section: 'Continue',
  prompt: {
    en: 'Complete the condition so the loop adds only the odd numbers from 1 to 10 and skips the even ones. sum starts at 0.',
    da: 'Fuldfør betingelsen, så løkken kun lægger de ulige tal fra 1 til 10 sammen og springer de lige tal over. sum starter på 0.',
  },
  code: 'int sum = 0;\nfor (int i = 1; i <= 10; i++) {\n    if ({{answer}}) {\n        continue;\n    }\n    sum += i;\n}',
  expected: 'i % 2 == 0',
  alternatives: ['0 == i % 2', 'i % 2 != 1', 'i % 2 < 1'],
  codeCheck:
    'public class Main {\n    static String oddValues() {\n        StringBuilder values = new StringBuilder();\n        for (int i = 1; i <= 10; i++) {\n            if ({{answer}}) {\n                continue;\n            }\n            values.append(i).append(\',\');\n        }\n        return values.toString();\n    }\n\n    public static void main(String[] args) {\n        String values = oddValues();\n        if (!values.equals("1,3,5,7,9,")) throw new AssertionError("included values " + values);\n    }\n}',
  explanation: {
    en: 'An even number has remainder 0 when divided by 2, so i % 2 == 0 identifies the values to skip. continue then leaves that iteration, and the sum becomes 1 + 3 + 5 + 7 + 9 = 25.',
    da: 'Et lige tal har resten 0 ved division med 2, så i % 2 == 0 udpeger de værdier, der skal springes over. continue forlader derefter gennemløbet, og summen bliver 1 + 3 + 5 + 7 + 9 = 25.',
  },
} satisfies TypedArgs;

const sortBreakContinue: CategoriseArgs = {
  slug: 'sort-break-continue',
  section: '`break` vs `continue`',
  prompt: {
    en: 'Sort each description under the keyword it describes.',
    da: 'Sortér hver beskrivelse under det nøgleord, den beskriver.',
  },
  categories: [
    { en: 'break', da: 'break' },
    { en: 'continue', da: 'continue' },
  ],
  items: [
    [{ en: 'Exits the loop completely', da: 'Forlader løkken helt' }, 0],
    [{ en: 'Skips the rest of the current iteration', da: 'Springer resten af det aktuelle gennemløb over' }, 1],
    [{ en: 'Ends an intentional while (true) loop', da: 'Afslutter en bevidst while (true)-løkke' }, 0],
    [{ en: 'Jumps back to the condition in a while loop', da: 'Springer tilbage til betingelsen i en while-løkke' }, 1],
    [{ en: 'The loop keeps running with the next iteration', da: 'Løkken fortsætter med det næste gennemløb' }, 1],
    [{ en: 'The code after the loop runs next', da: 'Koden efter løkken kører derefter' }, 0],
  ],
  explanation: {
    en: 'break leaves the loop, so the first statement after it runs next. continue only ends the current pass and returns to the loop condition, so the loop keeps going.',
    da: 'break forlader løkken, så den første sætning efter den kører derefter. continue afslutter kun det aktuelle gennemløb og vender tilbage til løkkens betingelse, så løkken fortsætter.',
  },
};

const rolesInValidationLoop: AnnotateArgs = {
  slug: 'roles-in-validation-loop',
  section: '`break` vs `continue`',
  prompt: {
    en: 'Label the role of each marked part of this input-validation loop.',
    da: 'Sæt den rigtige rolle på hver markeret del af denne valideringsløkke.',
  },
  code: 'int attempts = 0;\n\nwhile (attempts < 5) {\n    attempts++;\n\n    int number = Integer.parseInt(IO.readln("Enter a number between 1 and 100: "));\n\n    if (number < 1 || number > 100) {\n        IO.println("Invalid input.");\n        continue;\n    }\n\n    IO.println("Valid number: " + number);\n    break;\n}',
  targets: [
    { text: 'attempts++', label: 'the counter update' },
    { text: 'continue', label: 'invalid input' },
    { text: 'break', label: 'valid input' },
  ],
  annotations: [
    { en: 'Counts the attempt before any checks', da: 'Tæller forsøget, før der kontrolleres noget' },
    { en: 'Skips an invalid value and starts the next pass', da: 'Springer en ugyldig værdi over og starter næste gennemløb' },
    { en: 'Ends the loop as soon as the input is valid', da: 'Afslutter løkken, så snart indtastningen er gyldig' },
  ],
  answers: [0, 1, 2],
  explanation: {
    en: 'The counter is updated first so no attempt is missed. continue rejects only the invalid value and the loop keeps asking, while break ends the loop once a valid number has been printed.',
    da: 'Tælleren opdateres først, så intet forsøg går tabt. continue afviser kun den ugyldige værdi, og løkken bliver ved med at spørge, mens break afslutter løkken, når et gyldigt tal er udskrevet.',
  },
};

export const pool: NotePool = {
  noteId,
  questions: [
    // While with User Input
    b.output({
      slug: 'countdown-while',
      section: 'While with User Input',
      code: 'int i = 3;\nwhile (i > 0) {\n    System.out.println(i);\n    i--;\n}',
      options: ['3\n2\n1', '3\n2\n1\n0', '2\n1\n0', '1\n2\n3'],
      answer: 0,
      explanation: {
        en: 'The condition is checked before each pass. It prints 3, 2 and 1, then i becomes 0 and i > 0 is false, so 0 is never printed.',
        da: 'Betingelsen kontrolleres før hvert gennemløb. Den udskriver 3, 2 og 1, derefter bliver i til 0, og i > 0 er falsk, så 0 udskrives aldrig.',
      },
    }),
    b.single({
      slug: 'false-start-skips-body',
      section: 'While with User Input',
      prompt: {
        en: 'What does this code print?',
        da: 'Hvad udskriver denne kode?',
      },
      code: 'int i = 10;\nwhile (i < 5) {\n    System.out.println(i);\n    i++;\n}\nSystem.out.println("Done");',
      options: [
        { en: 'Done', da: 'Done' },
        { en: '10 and then Done', da: '10 og derefter Done' },
        { en: 'Nothing at all', da: 'Ingenting' },
        { en: 'A compile error, because the condition is false from the start', da: 'En kompileringsfejl, fordi betingelsen er falsk fra starten' },
      ],
      answer: 0,
      explanation: {
        en: 'The condition i < 5 is false from the start, so the body runs zero times. Execution continues at the first statement after the loop, which prints Done.',
        da: 'Betingelsen i < 5 er falsk fra starten, så kroppen kører nul gange. Udførelsen fortsætter ved den første sætning efter løkken, som udskriver Done.',
      },
    }),
    b.typed({
      slug: 'count-to-ten-condition',
      section: 'While with User Input',
      prompt: {
        en: 'Complete the condition with an ordering comparison using <, <= or >= so the loop prints 1 through 10 and stops.',
        da: 'Brug <, <= eller >= i betingelsen, så løkken udskriver tallene 1 til og med 10 og stopper.',
      },
      code: 'int i = 1;\nwhile ({{answer}}) {\n    System.out.println(i);\n    i++;\n}',
      expected: 'i <= 10',
      alternatives: ['i < 11', '10 >= i'],
      codeCheck:
        'public class Main {\n    static int count() {\n        int i = 1;\n        int last = 0;\n        while ({{answer}}) {\n            last = i;\n            i++;\n            if (i > 100) throw new AssertionError("runaway");\n        }\n        return last;\n    }\n\n    public static void main(String[] args) {\n        if (count() != 10) throw new AssertionError("last value " + count());\n    }\n}',
      explanation: {
        en: 'Including 10 means the condition must stay true while i is 10, so i <= 10 works. A condition such as i < 10 would stop after 9.',
        da: 'For at få 10 med skal betingelsen være sand, mens i er 10, så i <= 10 virker. En betingelse som i < 10 ville stoppe efter 9.',
      },
    }),
    b.bug({
      slug: 'decrement-never-ends',
      section: 'While with User Input',
      prompt: {
        en: 'The loop should print 1, 2, 3, 4, 5 and then stop. Instead, it counts down from 1. Mark the line with the bug.',
        da: 'Løkken skal udskrive 1, 2, 3, 4, 5 og derefter stoppe. I stedet tæller den ned fra 1. Markér linjen med fejlen.',
      },
      code: 'int i = 1;\nwhile (i <= 5) {\n    System.out.println(i);\n    i--;\n}',
      line: 4,
      explanation: {
        en: 'i-- counts down, so the loop prints 1, 0, -1, … After Integer.MIN_VALUE, i-- wraps to Integer.MAX_VALUE and the condition i <= 5 becomes false. Use i++ to count up, so the loop stops when i reaches 6.',
        da: 'i-- tæller ned, så løkken udskriver 1, 0, -1, … Efter Integer.MIN_VALUE springer i-- til Integer.MAX_VALUE, og betingelsen i <= 5 bliver falsk. Brug i++ for at tælle op, så løkken stopper, når i bliver 6.',
      },
    }),
    b.single({
      slug: 'hello-world-case-sensitive',
      section: 'While with User Input',
      prompt: {
        en: 'The user types “hello world” in lowercase. What happens when the loop reads that line?',
        da: 'Brugeren skriver “hello world” med små bogstaver. Hvad sker der, når løkken læser linjen?',
      },
      code: 'boolean keepGoing = true;\n\nwhile (keepGoing) {\n    String input = IO.readln("Enter \'Hello World\': ");\n\n    if (input.equals("Hello World")) {\n        keepGoing = false;\n    } else {\n        IO.println("Incorrect input, try again.");\n    }\n}',
      options: [
        { en: 'It prints the error message and asks again, because equals is case-sensitive.', da: 'Den udskriver fejlmeddelelsen og spørger igen, fordi equals skelner mellem store og små bogstaver.' },
        { en: 'It ends the loop, because the words are the same.', da: 'Den afslutter løkken, fordi ordene er de samme.' },
        { en: 'It crashes with an exception.', da: 'Den går ned med en undtagelse.' },
        { en: 'It ends the loop but prints the error message first.', da: 'Den afslutter løkken, men udskriver først fejlmeddelelsen.' },
      ],
      answer: 0,
      explanation: {
        en: 'String.equals distinguishes uppercase from lowercase. “hello world” does not match “Hello World”, so the loop prints the error and asks again.',
        da: 'String.equals skelner mellem store og små bogstaver. “hello world” matcher ikke “Hello World”, så løkken udskriver fejlbeskeden og spørger igen.',
      },
    }),
    b.match({
      slug: 'while-parts',
      section: 'While with User Input',
      prompt: {
        en: 'Match each part of the loop with its role.',
        da: 'Match hver del af løkken med dens rolle.',
      },
      pairs: [
        [{ code: 'int i = 1;' }, { en: 'Initialization: gives i its starting value', da: 'Initialisering: giver i sin startværdi' }],
        [{ code: 'i <= 5' }, { en: 'Condition: checked before every pass', da: 'Betingelse: kontrolleres før hvert gennemløb' }],
        [{ code: 'i++' }, { en: 'Update: moves i towards the end of the loop', da: 'Opdatering: flytter i mod slutningen af løkken' }],
      ],
      explanation: {
        en: 'The shown counting loop has the same three parts as a for loop: an initialization before the loop, a condition in the header and an update that eventually makes the condition false. In general the initialization and the update are optional, and the loop can also end with a break, a return or an exception.',
        da: 'Den viste tælleløkke har de samme tre dele som en for-løkke: en initialisering før løkken, en betingelse i hovedet og en opdatering, som til sidst gør betingelsen falsk. Generelt er initialiseringen og opdateringen valgfrie, og løkken kan også slutte med en break, en return eller en undtagelse.',
      },
    }),
    retire(b.matrix({
      slug: 'while-semantics',
      section: 'While with User Input',
      prompt: {
        en: 'Is each statement about while loops true or false?',
        da: 'Er hvert udsagn om while-løkker sandt eller falsk?',
      },
      rows: [
        [{ en: 'The condition is checked before the body runs.', da: 'Betingelsen kontrolleres, før kroppen kører.' }, 0],
        [{ en: 'The loop stops when the condition becomes false.', da: 'Løkken stopper, når betingelsen bliver falsk.' }, 0],
        [{ en: 'A while loop always runs its body at least once.', da: 'En while-løkke kører altid sin krop mindst én gang.' }, 1],
        [{ en: 'Without anything changing the condition, the loop can run forever.', da: 'Uden at noget ændrer betingelsen, kan løkken køre for evigt.' }, 0],
      ],
      explanation: {
        en: 'The condition is tested first, so a while loop may run zero times; only a do-while guarantees one pass. If nothing changes the condition, it stays true and the loop never ends.',
        da: 'Betingelsen testes først, så en while-løkke kan køre nul gange; kun en do-while garanterer ét gennemløb. Hvis intet ændrer betingelsen, forbliver den sand, og løkken slutter aldrig.',
      },
    })),
    b.matrix({
      slug: 'while-semantics-condition-check',
      section: 'While with User Input',
      prompt: {
        en: 'Which statements about when a while loop runs or ends are true?',
        da: 'Hvilke udsagn om, hvornår en while-løkke kører eller slutter, er sande?',
      },
      rows: [
        [{ en: 'The condition is checked before the body runs.', da: 'Betingelsen kontrolleres, før løkkeblokken kører.' }, 0],
        [{ en: 'The loop ends if the condition evaluates to false.', da: 'Løkken slutter, hvis betingelsen evalueres til false.' }, 0],
        [{ en: 'A while loop always runs its body at least once.', da: 'En while-løkke kører altid sin løkkeblok mindst én gang.' }, 1],
        [{ en: 'Without anything changing the condition, the loop can run forever.', da: 'Uden at noget ændrer betingelsen, kan løkken køre for evigt.' }, 0],
      ],
      explanation: {
        en: 'The condition is tested first, so the body may run zero times. A false condition ends the loop at the next check. If the condition remains true and nothing else exits the loop, it keeps running.',
        da: 'Betingelsen testes først, så løkkeblokken kan køre nul gange. Hvis betingelsen er falsk ved næste kontrol, stopper løkken. Hvis betingelsen forbliver sand, og intet andet afslutter løkken, fortsætter den.',
      },
    }),
    b.bug({
      slug: 'hello-flag-never-cleared',
      section: 'While with User Input',
      prompt: {
        en: 'The loop should stop when the user types “Hello World”, but it asks again. Mark the line with the bug.',
        da: 'Løkken skal stoppe, når brugeren skriver “Hello World”, men den spørger igen. Markér linjen med fejlen.',
      },
      code: 'boolean keepGoing = true;\nwhile (keepGoing) {\n    String input = IO.readln("Enter \'Hello World\': ");\n    if (input.equals("Hello World")) {\n        keepGoing = true;\n    } else {\n        IO.println("Incorrect input, try again.");\n    }\n}\nIO.println("Success!");',
      line: 5,
      explanation: {
        en: 'The if branch runs on the correct input, but it sets the flag to true, so the condition never becomes false. The assignment must be `keepGoing = false;`.',
        da: 'If-grenen kører ved den korrekte indtastning, men den sætter flaget til true, så betingelsen aldrig bliver falsk. Tildelingen skal være `keepGoing = false;`.',
      },
    }),
    b.single({
      slug: 'unknown-repetition-count',
      section: 'While with User Input',
      prompt: {
        en: 'A program must keep reading lines until the file ends. How many lines there are is unknown when the loop starts. Why is a while loop a good fit?',
        da: 'Et program skal blive ved med at læse linjer, indtil filen slutter. Hvor mange linjer der er, er ukendt, når løkken starter. Hvorfor passer en while-løkke godt her?',
      },
      options: [
        { en: 'Because a while loop suits a number of repetitions that is not known in advance.', da: 'Fordi en while-løkke passer til et antal gentagelser, der ikke kendes på forhånd.' },
        { en: 'Because a while loop always runs its body at least once.', da: 'Fordi en while-løkke altid kører sin krop mindst én gang.' },
        { en: 'Because a while loop does not need a condition.', da: 'Fordi en while-løkke ikke har brug for en betingelse.' },
        { en: 'Because a while loop counts its own iterations.', da: 'Fordi en while-løkke selv tæller sine gennemløb.' },
      ],
      answer: 0,
      explanation: {
        en: 'A while loop is the usual choice when the number of repetitions is unknown and depends on data. It still needs a condition, it does not count anything by itself, and unlike do-while it may run zero times.',
        da: 'En while-løkke er det sædvanlige valg, når antallet af gentagelser er ukendt og afhænger af data. Den har stadig brug for en betingelse, tæller ikke noget selv, og i modsætning til do-while kan den køre nul gange.',
      },
    }),

    // `break`
    b.output({
      slug: 'first-multiple-of-nine',
      section: '`break`',
      code: 'int number = 1;\nwhile (true) {\n    if (number % 9 == 0) {\n        System.out.println("Found: " + number);\n        break;\n    }\n    number++;\n}\nSystem.out.println("Loop ended");',
      options: ['Found: 9\nLoop ended', 'Found: 1\nFound: 9\nLoop ended', 'Found: 9', 'Loop ended\nFound: 9'],
      answer: 0,
      explanation: {
        en: 'number counts up from 1 until number % 9 == 0 is true for the first time at 9. break leaves the loop immediately, and the next statement prints Loop ended.',
        da: 'number tæller op fra 1, indtil number % 9 == 0 er sand for første gang ved 9. break forlader løkken med det samme, og den næste sætning udskriver Loop ended.',
      },
    }),
    b.bug({
      slug: 'break-after-increment',
      section: '`break`',
      prompt: {
        en: 'The loop should stop at the first number divisible by 10 and print it, but it stops after one pass. Mark the line with the bug.',
        da: 'Løkken skal stoppe ved det første tal, der er deleligt med 10, og udskrive det, men den stopper efter ét gennemløb. Markér linjen med fejlen.',
      },
      code: 'int number = 1;\nwhile (number <= 100) {\n    if (number % 10 == 0) {\n        System.out.println("Found: " + number);\n    }\n    number++;\n    break;\n}',
      line: 7,
      explanation: {
        en: 'break runs on every pass because it sits in the loop body, not inside the if. The break belongs after the println inside the if, so the loop only ends when a multiple of 10 is found.',
        da: 'break kører i hvert gennemløb, fordi den står i løkkens krop og ikke inde i if. break skal stå efter println inde i if, så løkken kun slutter, når et tal deleligt med 10 findes.',
      },
    }),
    b.multi({
      slug: 'break-facts',
      section: '`break`',
      prompt: {
        en: 'Which statements describe an unlabeled break directly inside a loop, with no switch around it? Select all that apply.',
        da: 'Hvilke udsagn beskriver en break uden label direkte i en løkke, hvor den ikke står i en switch? Vælg alle, der passer.',
      },
      options: [
        { en: 'It exits the loop immediately, even when the condition is still true.', da: 'Den forlader løkken med det samme, også når betingelsen stadig er sand.' },
        { en: 'It can end an intentional while (true) loop.', da: 'Den kan afslutte en bevidst while (true)-løkke.' },
        { en: 'It can stop a search as soon as the wanted value is found.', da: 'Den kan stoppe en søgning, så snart den ønskede værdi er fundet.' },
        { en: 'It skips the rest of the current iteration and starts the next one.', da: 'Den springer resten af det aktuelle gennemløb over og starter det næste.' },
        { en: 'It ends the whole program.', da: 'Den afslutter hele programmet.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'break leaves the nearest loop or switch statement at once, which is how an intentional infinite loop is ended and how a search stops early. Skipping one iteration is continue, and break does not end the program.',
        da: 'break forlader den nærmeste løkke eller switch-sætning med det samme, og det er både måden en bevidst uendelig løkke afsluttes på, og måden en søgning stopper tidligt. At springe ét gennemløb over er continue, og break afslutter ikke programmet.',
      },
    }),
    b.typed({
      slug: 'break-at-hundred',
      section: '`break`',
      prompt: {
        en: 'Write the statement that leaves the loop once total has reached 100, so the program prints 100.',
        da: 'Skriv sætningen, der forlader løkken, når total er nået op på 100, så programmet udskriver 100.',
      },
      code: 'int total = 0;\nwhile (true) {\n    total += 25;\n{{answer}}\n}\nSystem.out.println(total);',
      expected: 'if (total >= 100) { break; }',
      alternatives: [
        'if (total >= 100) break;',
        'if (total > 99) { break; }',
        'if (total > 99) break;',
        'if (100 <= total) { break; }',
        'if (100 <= total) break;',
        'if (total == 100) { break; }',
        'if (total == 100) break;',
      ],
      codeCheck:
        'public class Main {\n    static int run() {\n        int total = 0;\n        while (true) {\n            total += 25;\n            if (total > 500) throw new AssertionError("runaway");\n            {{answer}}\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        if (run() != 100) throw new AssertionError("total " + run());\n    }\n}',
      explanation: {
        en: 'The loop adds 25 each pass, so total is 100 on the fourth pass. Testing total >= 100 and breaking then stops the loop at exactly 100; testing after the next addition would overshoot. Because the increment is 25, total == 100 works just as well here.',
        da: 'Løkken lægger 25 til i hvert gennemløb, så total er 100 i det fjerde gennemløb. Testen total >= 100 og derefter break stopper løkken præcis ved 100; en test efter den næste tilføjelse ville skyde over. Fordi incrementet er 25, virker total == 100 lige så godt her.',
      },
    }),
    b.output({
      slug: 'nested-break-inner-only',
      section: '`break`',
      code: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 4; col++) {\n        if (col == 3) {\n            break;\n        }\n        System.out.print(row + "-" + col + " ");\n    }\n}',
      options: ['1-1 1-2 2-1 2-2', '1-1 1-2', '1-1 1-2 1-3 1-4 2-1 2-2 2-3 2-4', '1-1 2-1'],
      answer: 0,
      explanation: {
        en: 'break leaves only the inner loop when col reaches 3, so each row prints its first two columns, and the outer loop continues with the next row.',
        da: 'break forlader kun den indre løkke, når col når 3, så hver række udskriver sine to første kolonner, og den ydre løkke fortsætter med næste række.',
      },
    }),
    b.single({
      slug: 'break-on-valid-input',
      section: '`break`',
      prompt: {
        en: 'Assume every input line can be parsed as an int. This loop asks for a number between 1 and 100 at most five times. Why is break used after the valid number is printed?',
        da: 'Antag, at hver indtastet linje kan læses som en int. Løkken beder højst fem gange om et tal mellem 1 og 100. Hvorfor bruges break, efter at det gyldige tal er udskrevet?',
      },
      code: 'int attempts = 0;\n\nwhile (attempts < 5) {\n    attempts++;\n    int number = Integer.parseInt(IO.readln("Enter a number between 1 and 100: "));\n\n    if (number < 1 || number > 100) {\n        IO.println("Invalid input.");\n        continue;\n    }\n\n    IO.println("Valid number: " + number);\n    break;\n}',
      options: [
        { en: 'The job is done once a valid number is found, so the loop should not keep asking.', da: 'Opgaven er løst, når et gyldigt tal er fundet, så løkken skal ikke blive ved med at spørge.' },
        { en: 'It restarts the loop so the user can enter another number.', da: 'Den starter løkken forfra, så brugeren kan indtaste endnu et tal.' },
        { en: 'It skips only the current iteration and continues with the next attempt.', da: 'Den springer kun det aktuelle gennemløb over og fortsætter med næste forsøg.' },
        { en: 'It is required after every IO.println inside a while loop.', da: 'Den kræves efter hver IO.println inde i en while-løkke.' },
      ],
      answer: 0,
      explanation: {
        en: 'break ends the loop early, which is exactly its role in input validation: once the input is valid there is no reason to ask again. continue would skip one pass, not end the loop.',
        da: 'break afslutter løkken tidligt, hvilket netop er dens rolle ved validering af input: når indtastningen er gyldig, er der ingen grund til at spørge igen. continue ville springe ét gennemløb over, ikke afslutte løkken.',
      },
    }),

    // Do-While Loop
    b.output({
      slug: 'do-while-runs-once',
      section: 'Do-While Loop',
      code: 'int i = 10;\ndo {\n    System.out.println(i);\n    i++;\n} while (i < 5);',
      options: ['10', 'Nothing', '10\n11\n12', '5'],
      answer: 0,
      explanation: {
        en: 'A do-while runs the body first and checks the condition afterwards. It prints 10, then i < 5 is false and the loop stops, so a while loop would have printed nothing here.',
        da: 'En do-while kører kroppen først og kontrollerer betingelsen bagefter. Den udskriver 10, derefter er i < 5 falsk, og løkken stopper, så en while-løkke ville have udskrevet ingenting her.',
      },
    }),
    b.single({
      slug: 'do-while-guarantee',
      section: 'Do-While Loop',
      prompt: {
        en: 'A program must show a menu once, even when the user chooses to quit at the first opportunity. Which loop fits best?',
        da: 'Et program skal vise en menu én gang, også når brugeren vælger at afslutte ved første lejlighed. Hvilken løkke passer bedst?',
      },
      options: [
        { en: 'do-while, because the body runs before the condition is checked', da: 'do-while, fordi kroppen kører, før betingelsen kontrolleres' },
        { en: 'while, because the condition is checked before the body', da: 'while, fordi betingelsen kontrolleres før kroppen' },
        { en: 'for, because it always has a counter', da: 'for, fordi den altid har en tæller' },
        { en: 'switch, because it selects a branch', da: 'switch, fordi den vælger en gren' },
      ],
      answer: 0,
      explanation: {
        en: 'Only a do-while guarantees that the body runs at least once, which is what a menu that must appear needs. A while loop could skip the menu entirely if its condition starts false.',
        da: 'Kun en do-while garanterer, at kroppen kører mindst én gang, hvilket en menu, der skal vises, har brug for. En while-løkke kunne springe menuen helt over, hvis betingelsen starter som falsk.',
      },
    }),
    b.bug({
      slug: 'missing-semicolon',
      section: 'Do-While Loop',
      prompt: {
        en: 'The loop should print 1, 2, 3, but the compiler rejects the code. Mark the line with the bug.',
        da: 'Løkken skal udskrive 1, 2, 3, men compileren afviser koden. Markér linjen med fejlen.',
      },
      code: 'int i = 1;\ndo {\n    System.out.println(i);\n    i++;\n} while (i <= 3)',
      line: 5,
      explanation: {
        en: 'A do-while ends with a semicolon after the condition: `} while (i <= 3);`. Without it the compiler expects more code, so the program does not compile.',
        da: 'En do-while slutter med et semikolon efter betingelsen: `} while (i <= 3);`. Uden det forventer compileren mere kode, så programmet kompilerer ikke.',
      },
    }),
    retire(b.typed(positiveNumberCondition)),
    ...b.revisedTyped({
      ...positiveNumberCondition,
      slug: 'positive-number-condition-equivalents',
      prompt: {
        en: 'Assume every input line can be parsed as an int. Complete the condition so that zero and negative values make the loop ask again and positive values end the loop.',
        da: 'Antag, at hver indtastet linje kan læses som en int. Fuldfør betingelsen, så løkken spørger igen ved nul og negative tal, men stopper ved positive tal.',
      },
      alternatives: [...positiveNumberCondition.alternatives, '!(number > 0)'],
    }, {
      en: 'Fill in the loop condition so it accepts the first positive integer. An input of zero or any negative integer must cause another prompt.',
      da: 'Udfyld løkkebetingelsen, så løkken accepterer det første positive heltal. Ved nul eller negative heltal skal den spørge igen.',
    }, ['number < 0 || number == 0', 'number == 0 || number < 0']),
    b.match({
      slug: 'validation-steps',
      section: 'Do-While Loop',
      prompt: {
        en: 'Assume every input line can be parsed as an int. In the code tile, `...` stands for the prompt text passed to `IO.readln`. Match each part of the loop with its role.',
        da: 'Antag, at hver indtastet linje kan læses som en int. I kodebrikken står `...` for den tekst, der sendes til `IO.readln`. Match hver del af løkken med dens rolle.',
      },
      pairs: [
        [{ code: 'do {' }, { en: 'The body runs before the condition is checked', da: 'Kroppen kører, før betingelsen kontrolleres' }],
        [{ code: 'number = Integer.parseInt(IO.readln(...));' }, { en: 'Reads one value per pass', da: 'Læser én værdi pr. gennemløb' }],
        [{ code: '} while (number <= 0);' }, { en: 'Repeats while the value is not positive', da: 'Gentages, så længe værdien ikke er positiv' }],
      ],
      explanation: {
        en: 'The do-while asks at least once, reads a new value on every pass, and repeats as long as the value is invalid. The semicolon after the condition is part of the do-while syntax.',
        da: 'Do-while spørger mindst én gang, læser en ny værdi i hvert gennemløb og gentages, så længe værdien er ugyldig. Semikolonet efter betingelsen er en del af do-while-syntaksen.',
      },
    }),
    retire(b.matrix({
      slug: 'while-vs-do-while',
      section: 'Do-While Loop',
      prompt: {
        en: 'Which loop does each property describe?',
        da: 'Hvilken løkke beskriver hver egenskab?',
      },
      rows: [
        [{ en: 'Checks the condition before the body runs', da: 'Kontrollerer betingelsen, før kroppen kører' }, 0],
        [{ en: 'Runs the body at least once', da: 'Kører kroppen mindst én gang' }, 1],
        [{ en: 'Ends with a semicolon after the closing parenthesis', da: 'Slutter med et semikolon efter den afsluttende parentes' }, 1],
        [{ en: 'Checks the condition after the body', da: 'Kontrollerer betingelsen efter kroppen' }, 1],
        [{ en: 'Is the more commonly used of the two', da: 'Er den af de to, der bruges mest' }, 0],
      ],
      columns: [
        { en: 'while', da: 'while' },
        { en: 'do-while', da: 'do-while' },
      ],
      explanation: {
        en: 'A while loop tests first, so it can run zero times and is the common choice. A do-while runs first and tests afterwards, so it always runs at least once, and its header ends with a semicolon.',
        da: 'En while-løkke tester først, så den kan køre nul gange, og den er det almindelige valg. En do-while kører først og tester bagefter, så den kører altid mindst én gang, og dens hoved slutter med et semikolon.',
      },
    })),
    b.matrix({
      slug: 'while-vs-do-while-condition-placement',
      section: 'Do-While Loop',
      prompt: {
        en: 'Match each property with while or do-while.',
        da: 'Match hver egenskab med while eller do-while.',
      },
      rows: [
        [{ en: 'Checks the condition before the body runs', da: 'Kontrollerer betingelsen, før løkkeblokken kører' }, 0],
        [{ en: 'Enters the body at least once', da: 'Går ind i løkkeblokken mindst én gang' }, 1],
        [{ en: 'Requires a semicolon after the condition’s closing parenthesis', da: 'Kræver et semikolon efter betingelsens afsluttende parentes' }, 1],
        [{ en: 'Checks the condition after the body completes normally', da: 'Kontrollerer betingelsen, efter at løkkeblokken er kørt færdig' }, 1],
        [{ en: 'Can skip the body entirely if the condition starts false', da: 'Kan springe løkkeblokken helt over, hvis betingelsen er falsk fra starten' }, 0],
      ],
      columns: [
        { en: 'while', da: 'while' },
        { en: 'do-while', da: 'do-while' },
      ],
      explanation: {
        en: 'A while loop checks the condition before entering the body, so it may run zero times. A do-while enters the body first and checks the condition after the body runs normally or reaches a continue for that loop.',
        da: 'En while-løkke kontrollerer betingelsen, før løkkeblokken kører, så den kan køre nul gange. En do-while går først ind i løkkeblokken og kontrollerer betingelsen bagefter, når blokken er kørt færdig, eller en continue for den løkke nås.',
      },
    }),
    b.single({
      slug: 'not-equals-keeps-asking',
      section: 'Do-While Loop',
      prompt: {
        en: 'The user first types Hi, then Hello World. What happens?',
        da: 'Brugeren skriver først Hi og derefter Hello World. Hvad sker der?',
      },
      code: 'String input;\ndo {\n    input = IO.readln("Enter \'Hello World\': ");\n} while (!input.equals("Hello World"));\nIO.println("Success!");',
      options: [
        { en: 'It asks again after Hi, and then prints Success!', da: 'Den spørger igen efter Hi og udskriver derefter Success!' },
        { en: 'It prints Success! immediately after Hi', da: 'Den udskriver Success! med det samme efter Hi' },
        { en: 'It stops without printing anything', da: 'Den stopper uden at udskrive noget' },
        { en: 'It never stops, because the condition contains !', da: 'Den stopper aldrig, fordi betingelsen indeholder !' },
      ],
      answer: 0,
      explanation: {
        en: 'The condition is true for Hi, so the loop asks again. For Hello World it is false, so the loop ends and prints Success! Both reads return strings here; if IO.readln returned null at end of input, input.equals would throw a NullPointerException.',
        da: 'For Hi er betingelsen sand, så løkken spørger igen. For Hello World er den falsk, så løkken stopper og udskriver Success! Begge indlæsninger giver her en streng. Hvis IO.readln returnerede null ved inputtets afslutning, ville input.equals udløse en NullPointerException.',
      },
    }),

    // Continue
    b.output({
      slug: 'skip-multiples-of-three',
      section: 'Continue',
      code: 'for (int i = 1; i <= 8; i++) {\n    if (i % 3 == 0) {\n        continue;\n    }\n    System.out.println(i);\n}',
      options: ['1\n2\n4\n5\n7\n8', '1\n2\n3\n4\n5\n6\n7\n8', '3\n6', '1\n2\n4\n5\n7'],
      answer: 0,
      explanation: {
        en: 'continue skips the println for 3 and 6 but does not end the loop. Because it is a for loop, i++ still runs and the loop continues with 4 and 7.',
        da: 'continue springer println over for 3 og 6, men afslutter ikke løkken. Fordi det er en for-løkke, kører i++ stadig, og løkken fortsætter med 4 og 7.',
      },
    }),
    b.single({
      slug: 'negative-numbers-ignored',
      section: 'Continue',
      prompt: {
        en: 'The user enters 5, then -3, then 4, then 2. What is printed at the end?',
        da: 'Brugeren indtaster 5, derefter -3, derefter 4 og til sidst 2. Hvad udskrives til sidst?',
      },
      code: 'int sum = 0;\n\nfor (int i = 1; i <= 4; i++) {\n    int number = Integer.parseInt(IO.readln("Enter number " + i + ": "));\n\n    if (number < 0) {\n        IO.println("Negative number ignored.");\n        continue;\n    }\n\n    sum += number;\n}\n\nIO.println("Sum: " + sum);',
      options: [
        { en: 'Sum: 11', da: 'Sum: 11' },
        { en: 'Sum: 8', da: 'Sum: 8' },
        { en: 'Sum: 5', da: 'Sum: 5' },
        { en: 'Sum: 14', da: 'Sum: 14' },
      ],
      answer: 0,
      explanation: {
        en: 'When the user enters -3, continue skips sum += number. The loop still reads 4 and 2, so the sum is 5 + 4 + 2 = 11.',
        da: 'Når brugeren indtaster -3, springer continue sum += number over. Løkken læser stadig 4 og 2, så summen er 5 + 4 + 2 = 11.',
      },
    }),
    retire(b.typed(evenNumbersSkipped)),
    b.typed({
      ...evenNumbersSkipped,
      slug: 'even-numbers-skipped-equivalents',
      prompt: {
        en: 'Fill in a condition that detects even values of i, so only the odd integers from 1 through 10 are added to sum.',
        da: 'Skriv en betingelse, der genkender lige værdier af i, så kun de ulige heltal fra 1 til og med 10 lægges til sum.',
      },
      alternatives: [...evenNumbersSkipped.alternatives, '!(i % 2 == 1)'],
    }),
    b.output({
      slug: 'continue-still-steps',
      section: 'Continue',
      code: 'for (int i = 0; i < 10; i += 2) {\n    if (i == 4) {\n        continue;\n    }\n    System.out.print(i + " ");\n}',
      options: ['0 2 6 8', '0 2 4 6 8', '0 2', '0 2 6 8 10'],
      answer: 0,
      explanation: {
        en: 'When i is 4, continue skips only the print. The for loop still runs the update i += 2, so the next value is 6 and the loop ends after 8.',
        da: 'Når i er 4, springer continue kun udskriften over. For-løkken kører stadig opdateringen i += 2, så den næste værdi er 6, og løkken slutter efter 8.',
      },
    }),
    b.single({
      slug: 'continue-in-while-hangs',
      section: 'Continue',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: 'int i = 1;\nwhile (i <= 4) {\n    if (i == 2) {\n        continue;\n    }\n    System.out.println(i);\n    i++;\n}',
      options: [
        { en: 'It prints 1, then keeps looping forever without printing again.', da: 'Den udskriver 1 og bliver derefter ved med at løbe for evigt uden at udskrive igen.' },
        { en: 'It prints 1, 3 and 4 and stops.', da: 'Den udskriver 1, 3 og 4 og stopper.' },
        { en: 'It prints 1 and then stops.', da: 'Den udskriver 1 og stopper derefter.' },
        { en: 'It does not compile, because continue cannot be used in a while loop.', da: 'Den kan ikke kompilere, fordi continue ikke kan bruges i en while-løkke.' },
      ],
      answer: 0,
      explanation: {
        en: 'At i = 2, continue returns to the condition without running i++. The condition is still true and i stays at 2, so the loop never ends.',
        da: 'Ved i = 2 vender continue tilbage til betingelsen uden at køre i++. Betingelsen er stadig sand, og i bliver på 2, så løkken slutter aldrig.',
      },
    }),
    b.output({
      slug: 'attempts-with-continue',
      section: 'Continue',
      code: 'int attempts = 0;\n\nwhile (attempts < 3) {\n    attempts++;\n\n    if (attempts == 2) {\n        System.out.println("Invalid input.");\n        continue;\n    }\n\n    System.out.println("Valid number: " + attempts);\n}\nSystem.out.println("Attempts: " + attempts);',
      options: [
        'Valid number: 1\nInvalid input.\nValid number: 3\nAttempts: 3',
        'Valid number: 1\nInvalid input.\nAttempts: 2',
        'Valid number: 1\nValid number: 3\nAttempts: 3',
        'Valid number: 1\nAttempts: 1',
      ],
      answer: 0,
      explanation: {
        en: 'On attempt 2, the loop prints “Invalid input.” and skips the “Valid number” line. attempts++ runs before continue, so the loop reaches attempt 3 and then ends.',
        da: 'Ved forsøg 2 udskriver løkken “Invalid input.” og springer linjen med “Valid number” over. attempts++ kører før continue, så løkken når forsøg 3 og stopper derefter.',
      },
    }),
    b.output({
      slug: 'continue-inner-loop-only',
      section: 'Continue',
      code: 'for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 3; col++) {\n        if (col == 2) {\n            continue;\n        }\n        System.out.print(row + "-" + col + " ");\n    }\n}',
      options: [
        '1-1 1-3 2-1 2-3',
        '1-1 2-1',
        '1-1 1-2 1-3 2-1 2-2 2-3',
        '1-1 1-3',
      ],
      answer: 0,
      explanation: {
        en: 'continue belongs to the inner loop, so it skips only col 2 in each row and the outer loop still runs both rows. That leaves 1-1 1-3 2-1 2-3.',
        da: 'continue hører til den indre løkke, så den springer kun col 2 over i hver række, og den ydre løkke kører stadig begge rækker. Det giver 1-1 1-3 2-1 2-3.',
      },
    }),

    // `break` vs `continue`
    retire(b.categorise(sortBreakContinue)),
    b.categorise({
      ...sortBreakContinue,
      slug: 'sort-break-continue-condition-check',
      prompt: {
        en: 'In a while loop, which descriptions fit break and which fit continue?',
        da: 'Hvilke beskrivelser passer til break, og hvilke passer til continue i en while-løkke?',
      },
      items: [
        [{ en: 'Exits the loop completely', da: 'Forlader løkken helt' }, 0],
        [{ en: 'Skips the rest of the current iteration', da: 'Springer resten af det aktuelle gennemløb over' }, 1],
        [{ en: 'Ends an intentional while (true) loop', da: 'Afslutter en bevidst while (true)-løkke' }, 0],
        [{ en: 'Jumps back to the condition in a while loop', da: 'Springer tilbage til betingelsen i en while-løkke' }, 1],
        [{ en: 'Starts the next iteration only if the condition is true at the next check', da: 'Starter kun næste gennemløb, hvis betingelsen er sand, når den kontrolleres igen' }, 1],
        [{ en: 'The code after the loop runs next', da: 'Koden efter løkken kører derefter' }, 0],
      ],
      explanation: {
        en: 'break exits the loop directly. continue ends the current iteration and returns to the while condition. Another iteration starts only if that check returns true.',
        da: 'break forlader løkken med det samme. continue afslutter det aktuelle gennemløb og vender tilbage til while-betingelsen. Et nyt gennemløb starter kun, hvis betingelsen stadig er sand.',
      },
    }),
    b.output({
      slug: 'break-inside-continue-loop',
      section: '`break` vs `continue`',
      code: 'for (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) {\n        continue;\n    }\n    if (i == 7) {\n        break;\n    }\n    System.out.println(i);\n}',
      options: ['1\n3\n5', '1\n3\n5\n7', '1\n3\n5\n7\n9', '1\n2\n3\n4\n5\n6'],
      answer: 0,
      explanation: {
        en: 'continue skips the print on even values of i. At 7, break stops the loop before it can print 7. The loop prints 1, 3 and 5.',
        da: 'continue springer udskriften over, når i er lige. Ved 7 stopper break løkken, før den udskriver 7. Løkken udskriver 1, 3 og 5.',
      },
    }),
    b.tokens({
      slug: 'stop-at-first-negative',
      section: '`break` vs `continue`',
      prompt: {
        en: 'Stop the loop at the first negative number, then continue execution after the loop in the same method. Which keyword belongs in the blank?',
        da: 'Stop løkken ved det første negative tal, og fortsæt derefter efter løkken i samme metode. Hvilket nøgleord skal stå i feltet?',
      },
      code: 'int[] numbers = {4, 7, -2, 9};\nint sum = 0;\nfor (int i = 0; i < numbers.length; i++) {\n    if (numbers[i] < 0) {\n        {{keyword}}\n    }\n    sum += numbers[i];\n}',
      tokens: ['break', 'continue', 'return', 'skip'],
      answers: { keyword: 0 },
      explanation: {
        en: 'Stopping completely is break. continue would skip only the negative value and keep adding the later ones, and return would leave the whole method instead of the loop.',
        da: 'At stoppe helt kræver break. continue ville kun springe den negative værdi over og blive ved med at lægge de senere til, og return ville forlade hele metoden i stedet for løkken.',
      },
    }),
    b.bug({
      slug: 'continue-where-break-needed',
      section: '`break` vs `continue`',
      prompt: {
        en: 'The loop should print the first multiple of 7 and then stop, but it prints Found: 7 forever and never reaches Loop ended. Mark the line with the bug.',
        da: 'Løkken skal udskrive det første tal, der er deleligt med 7, og derefter stoppe, men den udskriver Found: 7 for evigt og når aldrig Loop ended. Markér linjen med fejlen.',
      },
      code: 'int number = 1;\nwhile (true) {\n    if (number % 7 == 0) {\n        System.out.println("Found: " + number);\n        continue;\n    }\n    number++;\n}\nSystem.out.println("Loop ended");',
      line: 5,
      explanation: {
        en: 'continue skips number++, so number stays at 7 and the next iteration prints the same line. Replace continue with break to leave the loop and print Loop ended.',
        da: 'continue springer number++ over, så number forbliver 7, og næste gennemløb udskriver den samme linje. Erstat continue med break for at forlade løkken og udskrive Loop ended.',
      },
    }),
    retire(b.annotate(rolesInValidationLoop)),
    b.annotate({
      ...rolesInValidationLoop,
      slug: 'roles-in-validation-loop-attempt-limit',
      prompt: {
        en: 'Assume every input line can be parsed as an int. Label the marked parts of this range-checking loop.',
        da: 'Antag, at hver indtastet linje kan læses som en int. Angiv, hvad hver markeret del gør i løkken, der kontrollerer tallets interval.',
      },
      annotations: [
        { en: 'Counts the attempt before any checks', da: 'Tæller forsøget, før der kontrolleres noget' },
        { en: 'Skips the rest of this iteration and checks whether any attempts remain', da: 'Springer resten af gennemløbet over og kontrollerer, om der er flere forsøg tilbage' },
        { en: 'Ends the loop as soon as the input is valid', da: 'Afslutter løkken, så snart indtastningen er gyldig' },
      ],
      explanation: {
        en: '`attempts++` counts each input before reading it. After an invalid input, `continue` returns to `attempts < 5`. A fifth invalid input ends the loop. A valid number is printed and `break` ends the loop immediately.',
        da: '`attempts++` tæller hvert forsøg, før værdien læses. Efter en ugyldig indtastning vender `continue` tilbage til `attempts < 5`. Den femte ugyldige indtastning afslutter løkken. Et gyldigt tal udskrives, og `break` afslutter straks løkken.',
      },
    }),
  ],
};
