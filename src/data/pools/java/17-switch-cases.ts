import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.17-switch-cases';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s04']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Two Types
    b.categorise({
      slug: 'executes-or-returns',
      section: 'Two Types',
      prompt: {
        en: 'Sort each structure by what it does: does it execute code, or does it return a value?',
        da: 'Sortér hver struktur efter, hvad den gør: udfører den kode, eller returnerer den en værdi?',
      },
      categories: [
        { en: 'Executes code', da: 'Udfører kode' },
        { en: 'Returns a value', da: 'Returnerer en værdi' },
      ],
      items: [
        [{ en: 'An if-else chain', da: 'En if-else-kæde' }, 0],
        [{ en: 'A traditional switch statement with case and break', da: 'En traditionel switch-sætning med case og break' }, 0],
        [{ en: 'The ternary operator ( ? : )', da: 'Ternary-operatoren ( ? : )' }, 1],
        [{ en: 'A switch expression assigned to a variable', da: 'Et switch-udtryk, der tildeles en variabel' }, 1],
      ],
      explanation: {
        en: 'An if-else chain and the traditional switch statement select a branch and execute its statements; they do not have to return from the enclosing method. The ternary operator and the switch expression produce a value that can be stored.',
        da: 'En if-else-kæde og den traditionelle switch-sætning vælger en gren og udfører dens sætninger; de behøver ikke returnere fra den omgivende metode. Ternary-operatoren og switch-udtrykket giver en værdi, der kan gemmes.',
      },
    }),

    // Traditional Switch
    b.output({
      slug: 'traditional-case-5',
      section: 'Traditional Switch',
      code: 'int day = 5;\n\nswitch (day) {\n    case 1:\n        System.out.println("Monday");\n        break;\n    case 2:\n        System.out.println("Tuesday");\n        break;\n    case 3:\n        System.out.println("Wednesday");\n        break;\n    case 4:\n        System.out.println("Thursday");\n        break;\n    case 5:\n        System.out.println("Friday");\n        break;\n    default:\n        System.out.println("Invalid day");\n}',
      options: ['Friday', 'Thursday', 'Invalid day', 'Friday\nInvalid day'],
      answer: 0,
      explanation: {
        en: 'day is 5, so case 5 matches and prints Friday. The break then stops the switch, so default is never reached.',
        da: 'day er 5, så case 5 passer og udskriver Friday. break stopper derefter switchen, så default aldrig bliver nået.',
      },
    }),
    b.single({
      slug: 'stacked-case-7',
      section: 'Traditional Switch',
      prompt: {
        en: 'day is 7. What does the switch print?',
        da: 'day er 7. Hvad udskriver switchen?',
      },
      code: 'switch (day) {\n    case 6:\n    case 7:\n        System.out.println("Weekend");\n        break;\n    default:\n        System.out.println("Invalid day");\n}',
      options: [
        { en: 'Weekend', da: 'Weekend' },
        { en: 'Invalid day', da: 'Invalid day' },
        { en: 'Nothing — 7 matches no case', da: 'Intet — 7 passer på ingen case' },
        { en: 'Weekend and then Invalid day', da: 'Weekend og derefter Invalid day' },
      ],
      answer: 0,
      explanation: {
        en: 'Case 6 and case 7 are stacked labels with no code between them, so they share the same statements. Day 7 matches case 7, prints Weekend, and the break stops the switch.',
        da: 'Case 6 og case 7 står som to labels uden kode imellem, så de deler de samme sætninger. Dag 7 passer på case 7, udskriver Weekend, og break stopper switchen.',
      },
    }),
    retire(b.match({
      slug: 'switch-parts',
      section: 'Traditional Switch',
      prompt: {
        en: 'Match each part of the traditional switch to its role.',
        da: 'Match hver del af den traditionelle switch med dens rolle.',
      },
      pairs: [
        [{ code: 'switch (day)' }, { en: 'The value that is checked', da: 'Værdien, der kontrolleres' }],
        [{ code: 'case 3:' }, { en: 'A possible value to match', da: 'En mulig værdi at matche' }],
        [{ code: 'break;' }, { en: 'Stops the switch after the matching case', da: 'Stopper switchen efter den matchende case' }],
        [{ code: 'default:' }, { en: 'Runs if no case matches, like else', da: 'Kører, hvis ingen case passer — ligesom else' }],
      ],
      explanation: {
        en: 'The value in switch (day) is compared against every case label; break ends the matching case, and default is the fallback when nothing matches.',
        da: 'Værdien i switch (day) sammenlignes med alle case-labels; break afslutter den matchende case, og default bruges, når intet passer.',
      },
    })),
    b.match({
      slug: 'switch-parts-roles',
      section: 'Traditional Switch',
      prompt: {
        en: 'Match each part of the traditional switch to its role. One part can also be reached by falling through from the previous branch.',
        da: 'Match hver del af den traditionelle switch med dens rolle. Én del kan også nås ved at falde videre fra den foregående gren.',
      },
      pairs: [
        [{ code: 'switch (day)' }, { en: 'The selector expression that is checked', da: 'Det selektorudtryk, der kontrolleres' }],
        [{ code: 'case 3:' }, { en: 'A possible value to match', da: 'En mulig værdi at matche' }],
        [{ code: 'break;' }, { en: 'Exits the switch after the matching case', da: 'Forlader switchen efter den matchende case' }],
        [{ code: 'default:' }, { en: 'The entry point when no case matches, like else', da: 'Indgangspunktet, når ingen case passer — ligesom else' }],
      ],
      explanation: {
        en: 'The value in switch (day) is the selector expression, and it is compared against every case label; break exits the switch, and default is the entry point when no case matches. In the colon form the execution can also continue into default from the previous branch.',
        da: 'Værdien i switch (day) er selektorudtrykket, og det sammenlignes med alle case-labels; break forlader switchen, og default er indgangspunktet, når ingen case passer. I kolon-formen kan udførelsen også fortsætte ind i default fra den foregående gren.',
      },
    }),
    b.tokens({
      slug: 'which-stops',
      section: 'Traditional Switch',
      prompt: {
        en: 'Complete the switch so it stops after printing Tuesday.',
        da: 'Udfyld switchen, så den stopper efter at have udskrevet Tuesday.',
      },
      code: 'int day = 2;\n\nswitch (day) {\n    case 1:\n        System.out.println("Monday");\n        break;\n    case 2:\n        System.out.println("Tuesday");\n        {{stop}}\n    default:\n        System.out.println("Invalid day");\n}',
      tokens: ['break;', 'default;', 'continue;', 'stop;'],
      answers: { stop: 0 },
      explanation: {
        en: 'break ends the matching case. Without it, execution falls through into default, so "Invalid day" would be printed too.',
        da: 'break afslutter den matchende case. Uden den falder udførelsen videre til default, så "Invalid day" også bliver udskrevet.',
      },
    }),

    // Switching on Strings
    b.output({
      slug: 'string-case-cherry',
      section: 'Switching on Strings',
      code: 'String fruit = "Cherry";\n\nswitch (fruit) {\n    case "Apple":\n        System.out.println("You chose Apple.");\n        break;\n    case "Banana":\n        System.out.println("You chose Banana.");\n        break;\n    case "Cherry":\n        System.out.println("You chose Cherry.");\n        break;\n    default:\n        System.out.println("Unknown fruit.");\n}',
      options: ['You chose Cherry.', 'You chose Apple.', 'Unknown fruit.', 'You chose Cherry.\nUnknown fruit.'],
      answer: 0,
      explanation: {
        en: 'The String fruit is compared against each case label; "Cherry" matches the third case, and the break stops the switch before default.',
        da: 'String-objektet fruit sammenlignes med hver case-label; "Cherry" passer på den tredje case, og break stopper switchen før default.',
      },
    }),
    b.single({
      slug: 'string-default-mango',
      section: 'Switching on Strings',
      prompt: {
        en: 'The user typed a fruit name, and fruit now holds "Mango". What does the switch print?',
        da: 'Brugeren tastede et frugtnavn, og fruit indeholder nu "Mango". Hvad udskriver switchen?',
      },
      code: 'String fruit = "Mango";\n\nswitch (fruit) {\n    case "Apple":\n        System.out.println("You chose Apple.");\n        break;\n    case "Banana":\n        System.out.println("You chose Banana.");\n        break;\n    case "Cherry":\n        System.out.println("You chose Cherry.");\n        break;\n    default:\n        System.out.println("Unknown fruit.");\n}',
      options: [
        { en: 'Unknown fruit. — no case matches, so default runs', da: 'Unknown fruit. — ingen case passer, så default kører' },
        { en: 'You chose Apple. — the first case always runs', da: 'You chose Apple. — den første case kører altid' },
        { en: 'Nothing — values without a case are skipped', da: 'Intet — værdier uden en case springes over' },
        { en: 'All three lines, because no break can match "Mango"', da: 'Alle tre linjer, fordi ingen break kan passe på "Mango"' },
      ],
      answer: 0,
      explanation: {
        en: 'No case label equals "Mango", so the default case runs and prints "Unknown fruit." — default works like else in a switch. This holds for the non-null string "Mango"; a null selector would throw a NullPointerException instead of reaching default.',
        da: 'Ingen case-label er lig med "Mango", så default-casen kører og udskriver "Unknown fruit." — default virker som else i en switch. Det gælder for den ikke-null streng "Mango"; en null-selektor ville kaste en NullPointerException i stedet for at nå default.',
      },
    }),

    // Fall-Through
    b.output({
      slug: 'fall-through-2-3-default',
      section: 'Fall-Through',
      code: 'int number = 2;\n\nswitch (number) {\n    case 1:\n        System.out.println("One");\n    case 2:\n        System.out.println("Two");\n    case 3:\n        System.out.println("Three");\n    default:\n        System.out.println("Default");\n}',
      options: ['Two\nThree\nDefault', 'Two', 'Two\nThree', 'One\nTwo\nThree\nDefault'],
      answer: 0,
      explanation: {
        en: 'Nothing stops after case 2: with no break, the switch falls through into case 3 and then default. Case 1 never runs because 2 does not match it.',
        da: 'Intet stopper efter case 2: uden break falder switchen videre til case 3 og derefter default. Case 1 kører aldrig, fordi 2 ikke passer på den.',
      },
    }),
    b.bug({
      slug: 'missing-break-monday',
      section: 'Fall-Through',
      prompt: {
        en: 'dayName(1) should print only "Monday", but it also prints "Tuesday". Mark the line that should be followed by a break.',
        da: 'dayName(1) skal kun udskrive "Monday", men den udskriver også "Tuesday". Markér den linje, der skulle følges af en break.',
      },
      code: 'static void dayName(int day) {\n    switch (day) {\n        case 1:\n            System.out.println("Monday");\n        case 2:\n            System.out.println("Tuesday");\n            break;\n        case 3:\n            System.out.println("Wednesday");\n            break;\n    }\n}',
      line: 4,
      explanation: {
        en: 'Case 1 has no break, so after printing "Monday" execution falls through into case 2. Line 4 needs a break of its own.',
        da: 'Case 1 har ingen break, så udførelsen falder videre til case 2, efter "Monday" er udskrevet. Linje 4 skal efterfølges af en break.',
      },
    }),

    // Modern Switch
    b.output({
      slug: 'arrow-string-command',
      section: 'Modern Switch',
      code: 'String command = "stop";\n\nswitch (command) {\n    case "start" -> System.out.println("Starting engine");\n    case "stop" -> System.out.println("Stopping engine");\n    case "pause" -> System.out.println("Pausing");\n    default -> System.out.println("Unknown command");\n}',
      options: ['Stopping engine', 'Starting engine', 'Stopping engine\nUnknown command', 'Unknown command'],
      answer: 0,
      explanation: {
        en: 'The arrow form needs no break: only the matching case runs. "stop" matches the second case, so the other cases and default are skipped.',
        da: 'Pil-formen behøver ingen break: kun den matchende case kører. "stop" passer på den anden case, så de andre cases og default springes over.',
      },
    }),
    retire(b.multi({
      slug: 'arrow-benefits',
      section: 'Modern Switch',
      prompt: {
        en: 'What is true of the arrow form ( case 3 -> ) compared with the traditional colon form? Select all that apply.',
        da: 'Hvad gælder for pil-formen ( case 3 -> ) sammenlignet med den traditionelle kolon-form? Vælg alle, der passer.',
      },
      options: [
        { en: 'No break is needed after a case', da: 'Der skal ingen break til efter en case' },
        { en: 'Execution cannot accidentally fall through to the next case', da: 'Udførelsen kan ikke ved et uheld falde videre til næste case' },
        { en: 'It is usually shorter and easier to read', da: 'Den er normalt kortere og lettere at læse' },
        { en: 'Every case must print something', da: 'Enhver case skal udskrive noget' },
        { en: 'The cases must be listed in increasing order', da: 'Casene skal stå i stigende rækkefølge' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The arrow replaces both the colon and the break: no break is needed and there is no fall-through, which usually makes the switch shorter and easier to read. Printing and ordering are not rules.',
        da: 'Pilen erstatter både kolon og break: ingen break er nødvendig, og der er ingen fall-through, hvilket normalt gør switchen kortere og lettere at læse. Udskrivning og rækkefølge er ikke regler.',
      },
    })),
    b.multi({
      slug: 'arrow-benefits-braces',
      section: 'Modern Switch',
      prompt: {
        en: 'What is true of the arrow form ( case 3 -> ) compared with the traditional colon form? Select all that apply. One statement is about the code that follows the arrow.',
        da: 'Hvad gælder for pil-formen ( case 3 -> ) sammenlignet med den traditionelle kolon-form? Vælg alle, der passer. Ét udsagn handler om koden efter pilen.',
      },
      options: [
        { en: 'No break is needed after a case', da: 'Der skal ingen break til efter en case' },
        { en: 'Execution cannot accidentally fall through to the next case', da: 'Udførelsen kan ikke ved et uheld falde videre til næste case' },
        { en: 'A single method call can follow the arrow without braces', da: 'Ét metodekald kan stå efter pilen uden klammeparenteser' },
        { en: 'Every case must print something', da: 'Enhver case skal udskrive noget' },
        { en: 'The cases must be listed in increasing order', da: 'Casene skal stå i stigende rækkefølge' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The arrow replaces both the colon and the break: no break is needed and there is no fall-through. A single method call can follow the arrow without braces. Printing and ordering are not rules.',
        da: 'Pilen erstatter både kolon og break: ingen break er nødvendig, og der er ingen fall-through. Ét metodekald kan stå efter pilen uden klammeparenteser. Udskrivning og rækkefølge er ikke regler.',
      },
    }),
    b.typed({
      slug: 'arrow-rewrite',
      section: 'Modern Switch',
      prompt: {
        en: 'Add an arrow rule that uses System.out.println to print "Wednesday" for day 3.',
        da: 'Tilføj en gren med ->, der udskriver "Wednesday" med System.out.println, når day er 3.',
      },
      code: 'switch (day) {\n{{answer}}\n}',
      expected: 'case 3 -> System.out.println("Wednesday");',
      alternatives: ['case 3 -> { System.out.println("Wednesday"); }'],
      codeCheck:
        'public class Main {\n    static void run(int day) {\n        switch (day) {\n            {{answer}}\n        }\n    }\n\n    static String captured(int day) {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        try {\n            run(day);\n        } finally {\n            System.setOut(original);\n        }\n        return buffer.toString();\n    }\n\n    public static void main(String[] args) {\n        for (int day = 1; day <= 7; day++) {\n            String expected = day == 3 ? "Wednesday\\n" : "";\n            if (!captured(day).equals(expected)) throw new AssertionError("unexpected output for day " + day);\n        }\n    }\n}',
      explanation: {
        en: 'The arrow replaces both the colon and the break: the body after -> runs only when day is 3, and the switch ends there.',
        da: 'Pilen erstatter både kolon og break: kroppen efter -> kører kun, når day er 3, og derefter slutter switchen.',
      },
    }),

    // Multiple Cases
    retire(b.typed({
      slug: 'shared-case-weekend',
      section: 'Multiple Cases',
      prompt: {
        en: 'Complete the switch so both Saturday (6) and Sunday (7) print "Weekend" from one arrow case.',
        da: 'Udfyld switchen, så både lørdag (6) og søndag (7) udskriver "Weekend" fra én case med pil.',
      },
      code: 'switch (day) {\n    case 1, 2, 3, 4, 5 -> System.out.println("Weekday");\n    {{answer}}\n    default -> System.out.println("Invalid day");\n}',
      expected: 'case 6, 7 -> System.out.println("Weekend");',
      alternatives: [
        'case 7, 6 -> System.out.println("Weekend");',
        'case 6, 7 -> { System.out.println("Weekend"); }',
      ],
      codeCheck:
        'public class Main {\n    static void print(int day) {\n        switch (day) {\n            case 1, 2, 3, 4, 5 -> System.out.println("Weekday");\n            {{answer}}\n            default -> System.out.println("Invalid day");\n        }\n    }\n\n    static String captured(int day) {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        try {\n            print(day);\n        } finally {\n            System.setOut(original);\n        }\n        return buffer.toString();\n    }\n\n    public static void main(String[] args) {\n        if (!captured(1).equals("Weekday\\n")) throw new AssertionError("day 1 must print Weekday");\n        if (!captured(6).equals("Weekend\\n")) throw new AssertionError("day 6 must print Weekend");\n        if (!captured(7).equals("Weekend\\n")) throw new AssertionError("day 7 must print Weekend");\n        if (!captured(9).equals("Invalid day\\n")) throw new AssertionError("day 9 must print Invalid day");\n    }\n}',
      explanation: {
        en: 'Values separated by commas share one case: both 6 and 7 run the same arrow body, so no duplicate case is needed.',
        da: 'Værdier adskilt af kommaer deler én case: både 6 og 7 kører samme krop efter ->, så der skal ikke en ekstra case til.',
      },
    })),
    b.typed({
      slug: 'shared-case-weekend-combinations',
      section: 'Multiple Cases',
      prompt: {
        en: 'Complete the switch so both Saturday (6) and Sunday (7) print "Weekend" from one arrow case. The order of the labels and the braces around the body are both free.',
        da: 'Fuldfør `switch`, så lørdag (6) og søndag (7) begge udskriver `"Weekend"` fra én `case` med pil. Tallene kan stå i begge rækkefølger, og kroppen kan skrives med eller uden klammeparenteser.',
      },
      code: 'switch (day) {\n    case 1, 2, 3, 4, 5 -> System.out.println("Weekday");\n    {{answer}}\n    default -> System.out.println("Invalid day");\n}',
      expected: 'case 6, 7 -> System.out.println("Weekend");',
      alternatives: [
        'case 7, 6 -> System.out.println("Weekend");',
        'case 6, 7 -> { System.out.println("Weekend"); }',
        'case 7, 6 -> { System.out.println("Weekend"); }',
      ],
      codeCheck:
        'public class Main {\n    static void print(int day) {\n        switch (day) {\n            case 1, 2, 3, 4, 5 -> System.out.println("Weekday");\n            {{answer}}\n            default -> System.out.println("Invalid day");\n        }\n    }\n\n    static String captured(int day) {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        try {\n            print(day);\n        } finally {\n            System.setOut(original);\n        }\n        return buffer.toString();\n    }\n\n    public static void main(String[] args) {\n        if (!captured(1).equals("Weekday\\n")) throw new AssertionError("day 1 must print Weekday");\n        if (!captured(6).equals("Weekend\\n")) throw new AssertionError("day 6 must print Weekend");\n        if (!captured(7).equals("Weekend\\n")) throw new AssertionError("day 7 must print Weekend");\n        for (int day : new int[] {0, 8, 9, 10}) {\n            if (!captured(day).equals("Invalid day\\n")) throw new AssertionError("invalid day " + day);\n        }\n    }\n}',
      explanation: {
        en: 'Values separated by commas share one case: both 6 and 7 run the same arrow body, so no duplicate case is needed. The labels may be written in either order, and the body may stand on its own or in braces.',
        da: 'Værdier adskilt af kommaer deler én case: både 6 og 7 kører samme krop efter ->, så der skal ikke en ekstra case til. Labels kan stå i begge rækkefølger, og kroppen kan stå alene eller i klammeparenteser.',
      },
    }),
    retire(b.annotate({
      slug: 'season-cases',
      section: 'Multiple Cases',
      prompt: {
        en: 'Label each marked part of the switch.',
        da: 'Sæt den rigtige forklaring på hver markeret del af switchen.',
      },
      code: 'switch (month) {\n    case 12, 1, 2 -> System.out.println("Winter");\n    case 3, 4, 5 -> System.out.println("Spring");\n    case 6, 7, 8 -> System.out.println("Summer");\n    case 9, 10, 11 -> System.out.println("Autumn");\n}',
      targets: [
        { text: '->', label: 'the arrow' },
        { text: '12, 1, 2', label: 'the winter months' },
        { text: '3, 4, 5', label: 'the spring months' },
        { text: '9, 10, 11', label: 'the autumn months' },
      ],
      annotations: [
        { en: 'Ends the case; no break is needed', da: 'Afslutter casen; der skal ingen break til' },
        { en: 'December, January and February share this case', da: 'December, januar og februar deler denne case' },
        { en: 'March, April and May share this case', da: 'Marts, april og maj deler denne case' },
        { en: 'September, October and November share this case', da: 'September, oktober og november deler denne case' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'Comma-separated values share one arrow case, so each season needs only one line, and with -> no break is needed.',
        da: 'Kommaseparerede værdier deler én case i pil-form, så hver årstid kun kræver én linje, og med -> skal der ingen break til.',
      },
    })),
    b.annotate({
      slug: 'season-cases-arrow-body',
      section: 'Multiple Cases',
      prompt: {
        en: 'Label each marked part of the switch. The first mark covers the arrow between a case label and its body.',
        da: 'Sæt den rigtige forklaring på hver markeret del af switchen. Det første mærke dækker pilen mellem et case-label og dets krop.',
      },
      code: 'switch (month) {\n    case 12, 1, 2 -> System.out.println("Winter");\n    case 3, 4, 5 -> System.out.println("Spring");\n    case 6, 7, 8 -> System.out.println("Summer");\n    case 9, 10, 11 -> System.out.println("Autumn");\n}',
      targets: [
        { text: '->', label: 'the arrow' },
        { text: '12, 1, 2', label: 'the winter months' },
        { text: '3, 4, 5', label: 'the spring months' },
        { text: '9, 10, 11', label: 'the autumn months' },
      ],
      annotations: [
        { en: 'Introduces the case body. No break is needed', da: 'Indleder grenens kode. Der er ikke brug for break' },
        { en: 'December, January and February share this case', da: 'December, januar og februar deler denne case' },
        { en: 'March, April and May share this case', da: 'Marts, april og maj deler denne case' },
        { en: 'September, October and November share this case', da: 'September, oktober og november deler denne case' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'Comma-separated values share one arrow case, so each season needs only one line. The arrow introduces the body of the case, and no break is needed.',
        da: 'Kommaseparerede værdier deler én gren med ->, så hver årstid kun kræver én linje. Pilen indleder grenens kode, og der er ikke brug for break.',
      },
    }),

    // Switch Expressions
    b.output({
      slug: 'day-type-expression',
      section: 'Switch Expressions',
      code: 'int day = 6;\n\nString dayType = switch (day) {\n    case 1, 2, 3, 4, 5 -> "Weekday";\n    case 6, 7 -> "Weekend";\n    default -> "Invalid";\n};\n\nSystem.out.println(dayType);',
      options: ['Weekend', 'Weekday', 'Invalid', 'Weekend\nInvalid'],
      answer: 0,
      explanation: {
        en: 'A switch expression produces a value: for day 6 the matching case yields "Weekend", which is stored in dayType and then printed.',
        da: 'Et switch-udtryk giver en værdi: når day er 6, giver den matchende case "Weekend", som gemmes i dayType og derefter udskrives.',
      },
    }),
    retire(b.typed({
      slug: 'return-switch-expression',
      section: 'Switch Expressions',
      prompt: {
        en: 'Write the return statement with a switch expression: days 1 to 5 give "Weekday", days 6 and 7 give "Weekend", anything else gives "Invalid".',
        da: 'Skriv return-sætningen med et switch-udtryk: dag 1 til 5 giver "Weekday", dag 6 og 7 giver "Weekend", alt andet giver "Invalid".',
      },
      code: 'static String dayType(int day) {\n{{answer}}\n}',
      expected: 'return switch (day) { case 1, 2, 3, 4, 5 -> "Weekday"; case 6, 7 -> "Weekend"; default -> "Invalid"; };',
      codeCheck:
        'public class Main {\n    static String dayType(int day) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (!dayType(1).equals("Weekday")) throw new AssertionError("day 1 must be Weekday");\n        if (!dayType(5).equals("Weekday")) throw new AssertionError("day 5 must be Weekday");\n        if (!dayType(6).equals("Weekend")) throw new AssertionError("day 6 must be Weekend");\n        if (!dayType(7).equals("Weekend")) throw new AssertionError("day 7 must be Weekend");\n        if (!dayType(9).equals("Invalid")) throw new AssertionError("day 9 must be Invalid");\n    }\n}',
      explanation: {
        en: 'The switch expression itself is the value being returned: each arrow case hands back a String, and the whole expression ends with a semicolon after the closing brace.',
        da: 'Switch-udtrykket er selv den værdi, der returneres: hver case i pil-form giver en String tilbage, og hele udtrykket slutter med et semikolon efter den afsluttende klamme.',
      },
    })),
    retire(b.typed({
      slug: 'return-switch-expression-equivalents',
      section: 'Switch Expressions',
      prompt: {
        en: 'Write the return statement with a switch expression: days 1 to 5 give "Weekday", days 6 and 7 give "Weekend", anything else gives "Invalid". The order of the rules and the form of their bodies are both free.',
        da: 'Skriv return-sætningen med et switch-udtryk: dag 1 til 5 giver "Weekday", dag 6 og 7 giver "Weekend", alt andet giver "Invalid". Rækkefølgen af reglerne og formen af deres kroppe er begge fri.',
      },
      code: 'static String dayType(int day) {\n{{answer}}\n}',
      expected: 'return switch (day) { case 1, 2, 3, 4, 5 -> "Weekday"; case 6, 7 -> "Weekend"; default -> "Invalid"; };',
      alternatives: [
        'return switch (day) { case 6, 7 -> "Weekend"; case 1, 2, 3, 4, 5 -> "Weekday"; default -> "Invalid"; };',
        'return switch (day) { case 1, 2, 3, 4, 5 -> { yield "Weekday"; } case 6, 7 -> { yield "Weekend"; } default -> { yield "Invalid"; } };',
      ],
      codeCheck:
        'public class Main {\n    static String dayType(int day) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (!dayType(1).equals("Weekday")) throw new AssertionError("day 1 must be Weekday");\n        if (!dayType(5).equals("Weekday")) throw new AssertionError("day 5 must be Weekday");\n        if (!dayType(6).equals("Weekend")) throw new AssertionError("day 6 must be Weekend");\n        if (!dayType(7).equals("Weekend")) throw new AssertionError("day 7 must be Weekend");\n        if (!dayType(9).equals("Invalid")) throw new AssertionError("day 9 must be Invalid");\n    }\n}',
      explanation: {
        en: 'The switch expression itself is the value being returned: each rule hands back a String, either directly after the arrow or with yield inside a block. The rules may also be written in another order, and the whole expression ends with a semicolon after the closing brace — that semicolon belongs to the return statement.',
        da: 'Switch-udtrykket er selv den værdi, der returneres: hver regel giver en String tilbage, enten direkte efter pilen eller med yield inde i en blok. Reglerne må også skrives i en anden rækkefølge, og hele udtrykket slutter med et semikolon efter den afsluttende klamme — det semikolon hører til return-sætningen.',
      },
    })),
    b.tokens({
      slug: 'return-switch-expression-weekend-rule',
      section: 'Switch Expressions',
      prompt: {
        en: 'Complete the switch expression so days 1–5 give `"Weekday"`, days 6 and 7 give `"Weekend"`, and every other number gives `"Invalid"`.',
        da: 'Fuldfør `switch`-udtrykket, så dag 1–5 giver `"Weekday"`, dag 6 og 7 giver `"Weekend"`, og alle andre tal giver `"Invalid"`.',
      },
      code: 'static String dayType(int day) {\n    return switch (day) {\n        case 1, 2, 3, 4, 5 -> "Weekday";\n        {{weekendRule}}\n        default -> "Invalid";\n    };\n}',
      tokens: [
        'case 6, 7 -> { yield "Weekend"; }',
        'case 6 -> { yield "Weekend"; }',
        'case 7, 8 -> { yield "Weekend"; }',
        'case 6, 7 -> { yield "Weekday"; }',
      ],
      answers: { weekendRule: 0 },
      explanation: {
        en: 'The comma groups days 6 and 7 in one rule. `yield "Weekend"` provides the value of the switch expression for either day. `default` handles numbers with no matching case.',
        da: 'Kommaet samler dag 6 og 7 i én regel. `yield "Weekend"` giver `switch`-udtrykket værdien `"Weekend"` for begge dage. `default` håndterer tal, der ikke matcher en `case`.',
      },
    }),
    b.single({
      slug: 'expression-value-role',
      section: 'Switch Expressions',
      prompt: {
        en: 'A switch expression is assigned to a variable: String dayType = switch (day) { ... };. What does the matching case provide?',
        da: 'Et switch-udtryk tildeles en variabel: String dayType = switch (day) { ... };. Hvad giver den matchende case?',
      },
      options: [
        { en: 'A value that is stored in the variable', da: 'En værdi, der gemmes i variablen' },
        { en: 'A break that stops the switch', da: 'En break, der stopper switchen' },
        { en: 'A line that is printed at once', da: 'En linje, der udskrives med det samme' },
        { en: 'A new method that runs the code', da: 'En ny metode, der kører koden' },
      ],
      answer: 0,
      explanation: {
        en: 'A switch expression produces a value, like the ternary operator does, and the variable receives it. A block rule may also print before it yields its result, so printing is not exclusive to the statement form. break belongs to the statement form.',
        da: 'Et switch-udtryk giver en værdi ligesom ternary-operatoren, og variablen modtager den. En blokregel kan også udskrive, før den yield’er sit resultat, så udskrivning hører ikke kun til sætningsformen. break hører til sætningsformen.',
      },
    }),

    // Switch with Enums
    b.output({
      slug: 'traffic-light-red',
      section: 'Switch with Enums',
      code: 'enum TrafficLight {\n    RED,\n    YELLOW,\n    GREEN\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        TrafficLight light = TrafficLight.RED;\n\n        switch (light) {\n            case RED -> System.out.println("Stop");\n            case YELLOW -> System.out.println("Wait");\n            case GREEN -> System.out.println("Go");\n        }\n    }\n}',
      options: ['Stop', 'Wait', 'Go\nStop', 'Stop\nWait\nGo'],
      answer: 0,
      explanation: {
        en: 'The switch compares the TrafficLight constant; light is RED, so the first case prints Stop. With the arrow form no break is needed.',
        da: 'Switchen sammenligner TrafficLight-konstanten; light er RED, så den første case udskriver Stop. Med pil-formen skal der ingen break til.',
      },
    }),
    b.multi({
      slug: 'enum-case-forms',
      section: 'Switch with Enums',
      prompt: {
        en: 'The selector is a TrafficLight in a project that uses Java 21 or later. Which case labels match the constant RED? Select all that apply.',
        da: 'Selektoren er en TrafficLight i et projekt, der bruger Java 21 eller nyere. Hvilke case-labels passer på konstanten RED? Vælg alle, der passer.',
      },
      options: [
        { en: 'case RED ->', da: 'case RED ->' },
        { en: 'case TrafficLight.RED ->', da: 'case TrafficLight.RED ->' },
        { en: 'case "RED" ->', da: 'case "RED" ->' },
        { en: 'case red ->', da: 'case red ->' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'With an enum selector the concise case RED works, and from Java 21 the qualified case TrafficLight.RED is accepted too; both match the same constant. "RED" is a String, and red is not the constant name.',
        da: 'Med en enum som selektor virker den korte case RED, og fra Java 21 accepteres den kvalificerede case TrafficLight.RED også; begge passer på samme konstant. "RED" er en String, og red er ikke konstantens navn.',
      },
    }),

    // Switch vs If-Else
    b.single({
      slug: 'range-if',
      section: 'Switch vs If-Else',
      prompt: {
        en: 'A method must decide whether a score passes: it passes when score is 50 or more AND 100 or less. Which structure fits best?',
        da: 'En metode skal afgøre, om en score består: den består, når score er 50 eller mere OG 100 eller mindre. Hvilken struktur passer bedst?',
      },
      code: 'int score = 73;',
      options: [
        { en: 'if (score >= 50 && score <= 100)', da: 'if (score >= 50 && score <= 100)' },
        { en: 'switch (score) with one case for every value from 50 to 100', da: 'switch (score) med én case for hver værdi fra 50 til 100' },
        { en: 'switch (score >= 50) with a case for true', da: 'switch (score >= 50) med en case for true' },
        { en: 'switch (score) with only a default case', da: 'switch (score) med kun en default-case' },
      ],
      answer: 0,
      explanation: {
        en: 'For the simple numeric ranges taught here, a switch compares one value against specific options, while a compound condition like score >= 50 && score <= 100 belongs in an if. Recent Java versions add pattern matching and guards to switch, so this is the introductory idiom rather than a permanent limit of the language.',
        da: '`if (score >= 50 && score <= 100)` kontrollerer begge grænser for intervallet i én betingelse. En simpel `switch` med konstante `case`-værdier sammenligner en værdi med hvert af de anførte tilfælde. Nyere Java-versioner understøtter også mønstre og betingelser i `switch`.',
      },
    }),
    b.match({
      slug: 'which-structure',
      section: 'Switch vs If-Else',
      prompt: {
        en: 'Match each task to the decision structure that fits best.',
        da: 'Match hver opgave med den beslutningsstruktur, der passer bedst.',
      },
      pairs: [
        [{ en: 'Print one of several day names from a day number', da: 'Udskrive ét af flere dagnavne ud fra et dagnummer' }, { en: 'switch', da: 'switch' }],
        [{ en: 'Check a compound condition such as score >= 50 && score <= 100', da: 'Tjekke en sammensat betingelse som score >= 50 && score <= 100' }, { en: 'if', da: 'if' }],
        [{ en: 'Produce a "Weekday"/"Weekend" text and store it in a variable', da: 'Fremstille en "Weekday"/"Weekend"-tekst og gemme den i en variabel' }, { en: 'switch expression', da: 'switch-udtryk' }],
      ],
      explanation: {
        en: 'For the simple options taught here, switch suits one value compared against specific options, if suits flexible conditions, and a switch expression produces a value to store. Recent Java versions add pattern matching and guards to switch, so this division of work is the introductory one.',
        da: 'En simpel `switch` vælger mellem konkrete værdier. `if` kan afprøve en sammensat betingelse, og et `switch`-udtryk giver en værdi, der kan gemmes i en variabel.',
      },
    }),
  ],
};
