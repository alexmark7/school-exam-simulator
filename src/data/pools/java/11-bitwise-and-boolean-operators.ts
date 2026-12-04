import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.11-bitwise-and-boolean-operators';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s03']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Short-circuit evaluation (the boolean operators of the note's opening)
    retire(b.match({
      slug: 'operator-meanings',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'Match each boolean operator with the condition for its result to be true.',
        da: 'Match hver boolean-operator med betingelsen for, at resultatet bliver true.',
      },
      pairs: [
        [{ code: '&&' }, { en: 'True only when both sides are true.', da: 'Sandt kun, når begge sider er true.' }],
        [{ code: '||' }, { en: 'True when at least one side is true.', da: 'Sandt, når mindst én side er true.' }],
        [{ code: '!' }, { en: 'Reverses the boolean value.', da: 'Vender boolean-værdien.' }],
        [{ code: '^' }, { en: 'True only when exactly one side is true.', da: 'Sandt kun, når præcis én side er true.' }],
      ],
      explanation: {
        en: '&& is AND, || is OR, ! is NOT and ^ is XOR, which wants exactly one side to be true — two true sides give false.',
        da: '&& er AND, || er OR, ! er NOT, og ^ er XOR, som kræver, at præcis én side er true — to true-sider giver false.',
      },
    })),
    b.match({
      slug: 'operator-meanings-conditions',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'Match each boolean operator with the condition for its result to be true. Every tile states a condition, including the one for !.',
        da: 'Match hver boolean-operator med betingelsen for, at resultatet bliver true. Alle felter angiver en betingelse, også det for !.',
      },
      pairs: [
        [{ code: '&&' }, { en: 'True only when both sides are true.', da: 'Sandt kun, når begge sider er true.' }],
        [{ code: '||' }, { en: 'True when at least one side is true.', da: 'Sandt, når mindst én side er true.' }],
        [{ code: '!' }, { en: 'True when its operand is false.', da: 'Giver true, når operanden er false.' }],
        [{ code: '^' }, { en: 'True only when exactly one side is true.', da: 'Sandt kun, når præcis én side er true.' }],
      ],
      explanation: {
        en: '&& is AND, || is OR, ! is NOT and ^ is XOR (exclusive OR), which wants exactly one side to be true — two true sides give false.',
        da: '&& er AND, || er OR, ! er NOT, og ^ er XOR (eksklusiv OR), som kræver, at præcis én side er true — to true-sider giver false.',
      },
    }),
    b.output({
      slug: 'ticket-example',
      section: 'Short-circuit evaluation',
      code: 'boolean hasTicket = true;\nboolean isAdult = false;\nSystem.out.println(hasTicket && isAdult);\nSystem.out.println(hasTicket || isAdult);\nSystem.out.println(!isAdult);\nSystem.out.println(hasTicket ^ isAdult);',
      options: ['false\ntrue\ntrue\ntrue', 'true\ntrue\ntrue\nfalse', 'false\ntrue\nfalse\ntrue', 'false\ntrue\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: '&& gives false because isAdult is false, || gives true because hasTicket is true, !isAdult is true, and ^ is true because exactly one of the two is true.',
        da: '&& giver false, fordi isAdult er false, || giver true, fordi hasTicket er true, !isAdult er true, og ^ giver true, fordi præcis én af de to er true.',
      },
    }),
    b.single({
      slug: 'xor-exactly-one',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'A form is valid only when exactly one of two checkboxes is ticked. Which expression is true when exactly one of the booleans a and b is true — and false when both are true or both are false?',
        da: 'En formular er gyldig, kun når præcis ét af to afkrydsningsfelter er markeret. Hvilket udtryk er true, når præcis én af booleanerne a og b er true — og false, når begge er true eller begge er false?',
      },
      options: [
        { en: 'a ^ b', da: 'a ^ b' },
        { en: 'a || b', da: 'a || b' },
        { en: 'a && b', da: 'a && b' },
        { en: '!(a && b)', da: '!(a && b)' },
      ],
      answer: 0,
      explanation: {
        en: '^ (XOR) is true when exactly one side is true. a || b is also true when both are true, and !(a && b) is also true when both are false.',
        da: '^ (XOR) er true, når præcis én side er true. a || b er også true, når begge er true, og !(a && b) er også true, når begge er false.',
      },
    }),
    b.single({
      slug: 'and-guard-empty-array',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'What does safe hold after this code runs?',
        da: 'Hvad indeholder safe, efter denne kode har kørt?',
      },
      code: 'int[] values = {};\nboolean safe = values.length > 0 && values[0] > 0;',
      options: [
        { en: 'false; values[0] is never evaluated.', da: 'false; values[0] bliver aldrig evalueret.' },
        { en: 'false; but values[0] is evaluated and throws an exception.', da: 'false; men values[0] bliver evalueret og kaster en undtagelse.' },
        { en: 'It throws an exception, because an empty array has no elements.', da: 'Der kastes en undtagelse, fordi et tomt array ikke har nogen elementer.' },
        { en: 'The code does not compile, because values is empty.', da: 'Koden kan ikke kompilere, fordi values er tomt.' },
      ],
      answer: 0,
      explanation: {
        en: '&& skips its right side when the left side is false. values.length > 0 is false for the empty array, so values[0] is never touched and no exception occurs.',
        da: '&& springer sin højre side over, når venstre side er false. values.length > 0 er false for det tomme array, så values[0] røres aldrig, og der opstår ingen undtagelse.',
      },
    }),
    b.output({
      slug: 'and-skips-side-effect',
      section: 'Short-circuit evaluation',
      code: 'static boolean mark(String label, boolean value) {\n    System.out.println(label);\n    return value;\n}\n\npublic static void main(String[] args) {\n    boolean result = mark("A", false) && mark("B", true);\n    System.out.println(result);\n}',
      options: ['A\nfalse', 'A\nB\nfalse', 'A\nB\ntrue', 'A\ntrue'],
      answer: 0,
      explanation: {
        en: 'mark("A", false) prints A and returns false, so && skips mark("B", ...) entirely: B is never printed. The result false is printed afterwards.',
        da: 'mark("A", false) udskriver A og returnerer false, så && springer mark("B", ...) helt over: B bliver aldrig udskrevet. Bagefter udskrives resultatet false.',
      },
    }),
    b.single({
      slug: 'or-guard-null',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'name is null. What happens when this line runs?',
        da: 'name er null. Hvad sker der, når denne linje kører?',
      },
      code: 'String name = null;\nboolean empty = name == null || name.length() == 0;',
      options: [
        { en: 'empty becomes true, and name.length() is never called.', da: 'empty bliver true, og name.length() bliver aldrig kaldt.' },
        { en: 'empty becomes false, because name is not an empty string.', da: 'empty bliver false, fordi name ikke er en tom streng.' },
        { en: 'It throws a NullPointerException, because name is null.', da: 'Der kastes en NullPointerException, fordi name er null.' },
        { en: 'It does not compile, because name.length() is unsafe on null.', da: 'Den kan ikke kompilere, fordi name.length() er usikker på null.' },
      ],
      answer: 0,
      explanation: {
        en: '|| skips its right side when the left side is true. Here the left side (name == null) is true, so name.length() never runs and no exception occurs.',
        da: '|| springer sin højre side over, når venstre side er true. Her er venstre side (name == null) true, så name.length() kører aldrig, og der opstår ingen undtagelse.',
      },
    }),
    retire(b.typed({
      slug: 'guard-first-is-five',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'Write the return expression: true when the array is not empty and its first element is 5. Put the length check on the left of && so an empty array is safe. Use list.length.',
        da: 'Skriv returudtrykket: true når arrayet list ikke er tomt, og dets første element er 5. Sæt længdetjekket til venstre for &&, så et tomt array er sikkert. Brug list.length.',
      },
      code: 'static boolean firstIsFive(int[] list) {\n    return {{answer}};\n}',
      expected: 'list.length > 0 && list[0] == 5',
      alternatives: [
        'list.length != 0 && list[0] == 5',
        '0 < list.length && list[0] == 5',
        'list.length >= 1 && list[0] == 5',
        'list.length > 0 && 5 == list[0]',
      ],
      codeCheck:
        'public class Main {\n    static boolean firstIsFive(int[] list) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!firstIsFive(new int[] {5})) throw new AssertionError("single 5");\n        if (!firstIsFive(new int[] {5, 9})) throw new AssertionError("first of two");\n        if (firstIsFive(new int[] {})) throw new AssertionError("empty list must be false");\n        if (firstIsFive(new int[] {4})) throw new AssertionError("wrong first value");\n    }\n}',
      explanation: {
        en: '&& skips its right side when the left side is false, so list[0] is only read when the array has at least one element. The reversed order would crash on an empty array.',
        da: '&& springer sin højre side over, når venstre side er false, så list[0] læses kun, når arrayet har mindst ét element. I omvendt rækkefølge ville udtrykket gå ned ved et tomt array.',
      },
    })),
    b.typed({
      slug: 'guard-first-is-five-equivalents',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'Write the return expression: true when the array is not empty and its first element is 5. The list is not null. Put the length check on the left of && so an empty array is safe. Use list.length.',
        da: 'Skriv returudtrykket: true når arrayet list ikke er tomt, og dets første element er 5. Listet er ikke null. Sæt længdetjekket til venstre for &&, så et tomt array er sikkert. Brug list.length.',
      },
      code: 'static boolean firstIsFive(int[] list) {\n    return {{answer}};\n}',
      expected: 'list.length > 0 && list[0] == 5',
      alternatives: [
        'list.length != 0 && list[0] == 5',
        '0 < list.length && list[0] == 5',
        'list.length >= 1 && list[0] == 5',
        'list.length > 0 && 5 == list[0]',
        'list.length != 0 && 5 == list[0]',
        'list.length >= 1 && 5 == list[0]',
        '0 < list.length && 5 == list[0]',
        '(list.length > 0) && (list[0] == 5)',
      ],
      codeCheck:
        'public class Main {\n    static boolean firstIsFive(int[] list) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!firstIsFive(new int[] {5})) throw new AssertionError("single 5");\n        if (!firstIsFive(new int[] {5, 9})) throw new AssertionError("first of two");\n        if (firstIsFive(new int[] {})) throw new AssertionError("empty list must be false");\n        if (firstIsFive(new int[] {4})) throw new AssertionError("wrong first value");\n    }\n}',
      explanation: {
        en: '&& skips its right side when the left side is false, so list[0] is only read when the array has at least one element. The reversed order would crash on an empty array. The length check and the element check can be written in either order, and the list is never null, so the length is safe to read.',
        da: '&& springer sin højre side over, når venstre side er false, så list[0] læses kun, når arrayet har mindst ét element. I omvendt rækkefølge ville udtrykket gå ned ved et tomt array. Længdetjekket og elementtjekket kan skrives i begge rækkefølger, og listet er aldrig null, så længden kan læses sikkert.',
      },
    }),
    b.bug({
      slug: 'single-ampersand-crash',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'checkFirst should print nothing when the array is empty, but it crashes with an ArrayIndexOutOfBoundsException on an empty array. Mark the line with the bug.',
        da: 'checkFirst skal ikke udskrive noget, når arrayet er tomt, men den går ned med en ArrayIndexOutOfBoundsException ved et tomt array. Markér linjen med fejlen.',
      },
      code: 'static void checkFirst(int[] values) {\n    if (values.length > 0 & values[0] > 0) {\n        System.out.println("First value is positive");\n    }\n}',
      line: 2,
      explanation: {
        en: 'Line 2 uses the single &. On booleans it follows the same truth table as &&, but it evaluates its right operand after the left one instead of skipping it, so values[0] is read even when the array is empty. && skips its right side when the left side is false.',
        da: 'Linje 2 bruger den enkelte &. På booleaner følger den samme sandhedstabel som &&, men den evaluerer sin højre operand efter den venstre i stedet for at springe den over, så values[0] læses, selv når arrayet er tomt. && springer sin højre side over, når venstre side er false.',
      },
    }),
    b.matrix({
      slug: 'short-circuit-statements',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'Is each statement true or false?',
        da: 'Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: '&& skips its right side when the left side is false.', da: '&& springer sin højre side over, når venstre side er false.' }, 0],
        [{ en: '|| skips its right side when the left side is true.', da: '|| springer sin højre side over, når venstre side er true.' }, 0],
        [{ en: 'true ^ true evaluates to true.', da: 'true ^ true giver true.' }, 1],
        [{ en: '!false && true evaluates to true.', da: '!false && true giver true.' }, 0],
      ],
      explanation: {
        en: '&& skips its right side on false and || skips it on true. true ^ true is false, because XOR wants exactly one true. ! only applies to its own operand, so !false && true is true && true, which is true.',
        da: '&& springer sin højre side over ved false, og || springer den over ved true. true ^ true er false, for ^ (XOR) kræver præcis én true. ! gælder kun sin egen operand, så !false && true er true && true, som er true.',
      },
    }),
    b.multi({
      slug: 'safe-with-empty-array',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'int[] values = {}; Which expressions can be evaluated without an exception? Select all that apply.',
        da: 'int[] values = {}; Hvilke udtryk kan evalueres uden en undtagelse? Vælg alle, der passer.',
      },
      options: [
        { en: 'values.length > 0 && values[0] > 0', da: 'values.length > 0 && values[0] > 0' },
        { en: 'values.length > 0 | values[0] > 0', da: 'values.length > 0 | values[0] > 0' },
        { en: 'values.length == 0 || values[0] > 0', da: 'values.length == 0 || values[0] > 0' },
        { en: 'values.length > 0 || values[0] > 0', da: 'values.length > 0 || values[0] > 0' },
      ],
      answers: [0, 2],
      explanation: {
        en: 'The && expression skips values[0] because its left side is false; the == 0 || expression skips it because its left side is true. The | expression and the second || expression read values[0] and throw: | always evaluates both sides, and here || must too, because its left side is false.',
        da: '&&-udtrykket springer values[0] over, fordi venstre side er false; ||-udtrykket med == 0 springer values[0] over, fordi venstre side er true. |-udtrykket og det andet ||-udtryk læser values[0] og kaster en undtagelse: | evaluerer altid begge sider, og her må || det også, fordi venstre side er false.',
      },
    }),
    b.annotate({
      slug: 'guard-parts',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'Label each marked part of the two guards.',
        da: 'Sæt den rigtige forklaring på hver markeret del af de to tjek.',
      },
      code: 'int[] values = {};\nboolean safe = values.length > 0 && values[0] > 0;\nboolean emptyOrPositive = values.length == 0 || values[0] > 0;',
      targets: [
        { text: 'values.length > 0', occurrence: 1, label: 'left of &&' },
        { text: 'values[0] > 0', occurrence: 1, label: 'right of &&' },
        { text: 'values.length == 0', label: 'left of ||' },
        { text: 'values[0] > 0', occurrence: 2, label: 'right of ||' },
      ],
      annotations: [
        { en: 'Left side of &&: its value decides whether the right side runs at all.', da: 'Venstre side af &&: dens værdi afgør, om højre side overhovedet kører.' },
        { en: 'Right side of &&: only evaluated when the left side is true.', da: 'Højre side af &&: evalueres kun, når venstre side er true.' },
        { en: 'Left side of ||: its value decides whether the right side runs at all.', da: 'Venstre side af ||: dens værdi afgør, om højre side overhovedet kører.' },
        { en: 'Right side of ||: only evaluated when the left side is false.', da: 'Højre side af ||: evalueres kun, når venstre side er false.' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'In both guards the left side decides whether the right side is evaluated at all: && needs a true left side, || needs a false one.',
        da: 'I begge tjek afgør venstre side, om højre side overhovedet evalueres: && kræver en true venstre side, || kræver en false.',
      },
    }),
    retire(b.single({
      slug: 'ampersand-same-result',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'For two boolean operands, what is the difference between & and &&?',
        da: 'For to boolean-operander, hvad er forskellen på & og &&?',
      },
      options: [
        { en: 'The result is the same, but & always evaluates both sides.', da: 'Resultatet er det samme, men & evaluerer altid begge sider.' },
        { en: '& gives a different result when the left side is false.', da: '& giver et andet resultat, når venstre side er false.' },
        { en: '& cannot be used on booleans; it is only for integers.', da: '& kan ikke bruges på booleaner; den er kun til heltal.' },
        { en: '&& always evaluates both sides, so it is the safer choice.', da: '&& evaluerer altid begge sider, så det er det sikre valg.' },
      ],
      answer: 0,
      explanation: {
        en: 'On booleans, & and && give the same result. The difference is evaluation: && can skip its right side, while & always evaluates both sides, which can crash code that would otherwise be protected.',
        da: 'På booleaner giver & og && samme resultat. Forskellen er evalueringen: && kan springe sin højre side over, mens & altid evaluerer begge sider, hvilket kan få kode, der ellers ville være beskyttet, til at gå ned.',
      },
    })),
    b.single({
      slug: 'ampersand-same-truth-table',
      section: 'Short-circuit evaluation',
      prompt: {
        en: 'For two boolean operands, what is the difference between & and &&? Consider the case where both operands return normally.',
        da: 'For to boolean-operander, hvad er forskellen på & og &&? Tænk på tilfældet, hvor begge operander returnerer normalt.',
      },
      options: [
        { en: 'The truth table is the same when both operands return normally, but & always evaluates both sides.', da: 'Sandhedstabellen er den samme, når begge operander returnerer normalt, men & evaluerer altid begge sider.' },
        { en: '& gives a different result when the left side is false.', da: '& giver et andet resultat, når venstre side er false.' },
        { en: '& cannot be used on booleans; it is only for integers.', da: '& kan ikke bruges på booleaner; den er kun til heltal.' },
        { en: '&& always evaluates both sides, so it is the safer choice.', da: '&& evaluerer altid begge sider, så det er det sikre valg.' },
      ],
      answer: 0,
      explanation: {
        en: 'On booleans, & and && follow the same truth table when both operands return normally. The difference is evaluation: & evaluates its right operand after the left one, while && can skip it, which can crash code that would otherwise be protected.',
        da: 'På booleaner følger & og && samme sandhedstabel, når begge operander returnerer normalt. Forskellen er evalueringen: & evaluerer sin højre operand efter den venstre, mens && kan springe den over, hvilket kan få kode, der ellers ville være beskyttet, til at gå ned.',
      },
    }),

    // Bitwise operators
    b.output({
      slug: 'bitwise-note-example',
      section: 'Bitwise operators',
      code: 'int flags = 0b1010;\nSystem.out.println(flags & 0b0011);\nSystem.out.println(flags | 0b0001);\nSystem.out.println(flags ^ 0b0010);',
      options: ['2\n11\n8', '10\n11\n8', '0010\n1011\n1000', '2\n11\n2'],
      answer: 0,
      explanation: {
        en: 'In binary: 1010 & 0011 = 0010 (2), 1010 | 0001 = 1011 (11) and 1010 ^ 0010 = 1000 (8). Java prints the decimal values, not the bit patterns.',
        da: 'Binært: 1010 & 0011 = 0010 (2), 1010 | 0001 = 1011 (11) og 1010 ^ 0010 = 1000 (8). Java udskriver decimalværdierne, ikke bitmønstrene.',
      },
    }),
    b.output({
      slug: 'binary-literal-prints-decimal',
      section: 'Bitwise operators',
      code: 'int flags = 0b1010;\nSystem.out.println(flags);',
      options: ['10', '1010', '0b1010', '2'],
      answer: 0,
      explanation: {
        en: 'A binary literal like 0b1010 is just an ordinary int with the value 10, and println prints the number in decimal: 10.',
        da: 'En binær literal som 0b1010 er bare en almindelig int med værdien 10, og println udskriver tallet decimalt: 10.',
      },
    }),
    b.single({
      slug: 'and-masks-bits',
      section: 'Bitwise operators',
      prompt: {
        en: 'What is the value of the expression 7 & 3?',
        da: 'Hvad er værdien af udtrykket 7 & 3?',
      },
      options: [
        { en: '7', da: '7' },
        { en: '1', da: '1' },
        { en: '3', da: '3' },
        { en: '4', da: '4' },
      ],
      answer: 2,
      explanation: {
        en: 'In binary 7 is 0111 and 3 is 0011; & keeps only the bits set in both numbers, giving 0011 = 3. | would give 7, and ^ would give 4.',
        da: 'Binært er 7 = 0111 og 3 = 0011; & beholder kun de bit, der er sat i begge tal, og giver 0011 = 3. | ville give 7, og ^ ville give 4.',
      },
    }),
    b.output({
      slug: 'or-sets-bits',
      section: 'Bitwise operators',
      code: 'System.out.println(12 | 5);',
      options: ['13', '4', '9', '17'],
      answer: 0,
      explanation: {
        en: 'In binary 12 is 1100 and 5 is 0101; | sets a bit when it is set in either number, giving 1101 = 13. 12 & 5 would give 4, and 12 ^ 5 would give 9.',
        da: 'Binært er 12 = 1100 og 5 = 0101; | sætter en bit, når den er sat i mindst ét af tallene, og giver 1101 = 13. 12 & 5 ville give 4, og 12 ^ 5 ville give 9.',
      },
    }),
    b.single({
      slug: 'xor-different-bits',
      section: 'Bitwise operators',
      prompt: {
        en: 'What is the value of the expression 10 ^ 6?',
        da: 'Hvad er værdien af udtrykket 10 ^ 6?',
      },
      options: [
        { en: '2', da: '2' },
        { en: '14', da: '14' },
        { en: '12', da: '12' },
        { en: '16', da: '16' },
      ],
      answer: 2,
      explanation: {
        en: 'In binary 10 is 1010 and 6 is 0110; ^ sets a bit where exactly one of the numbers has it set, giving 1100 = 12. 10 & 6 would give 2, and 10 | 6 would give 14.',
        da: 'Binært er 10 = 1010 og 6 = 0110; ^ sætter en bit, hvor præcis ét af tallene har den sat, og giver 1100 = 12. 10 & 6 ville give 2, og 10 | 6 ville give 14.',
      },
    }),
    b.match({
      slug: 'bit-values',
      section: 'Bitwise operators',
      prompt: {
        en: 'Match each expression with its value.',
        da: 'Match hvert udtryk med dets værdi.',
      },
      pairs: [
        [{ code: '0b1100 & 0b1010' }, { en: '8', da: '8' }],
        [{ code: '0b1100 | 0b1010' }, { en: '14', da: '14' }],
        [{ code: '0b1100 ^ 0b1010' }, { en: '6', da: '6' }],
        [{ code: '0b1000 & 0b0001' }, { en: '0', da: '0' }],
      ],
      explanation: {
        en: '1100 & 1010 = 1000 (8), 1100 | 1010 = 1110 (14), 1100 ^ 1010 = 0110 (6), and 1000 & 0001 = 0000 (0) because the two numbers share no set bit.',
        da: '1100 & 1010 = 1000 (8), 1100 | 1010 = 1110 (14), 1100 ^ 1010 = 0110 (6), og 1000 & 0001 = 0000 (0), fordi de to tal ikke har nogen sat bit til fælles.',
      },
    }),
    retire(b.typed({
      slug: 'read-flag-mask',
      section: 'Bitwise operators',
      prompt: {
        en: 'Complete hasRead so it returns true when the READ bit (0b0100) is set in flags, and false otherwise. Use the bitwise & with 0b0100 as the mask, and put the AND in parentheses.',
        da: 'Udfyld hasRead, så den returnerer true, når READ-bitten (0b0100) er sat i flags, og ellers false. Brug den bitvise & med 0b0100 som maske, og sæt AND-udtrykket i parenteser.',
      },
      code: 'static boolean hasRead(int flags) {\n    return {{answer}};\n}',
      expected: '(flags & 0b0100) != 0',
      alternatives: [
        '(flags & 4) != 0',
        '(flags & 0b0100) == 0b0100',
        '(flags & 4) == 4',
        '(0b0100 & flags) != 0',
        '(flags & 0b0100) > 0',
      ],
      codeCheck:
        'public class Main {\n    static boolean hasRead(int flags) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!hasRead(0b0100)) throw new AssertionError("only READ");\n        if (!hasRead(0b0110)) throw new AssertionError("READ among others");\n        if (hasRead(0b0000)) throw new AssertionError("no flags");\n        if (hasRead(0b1011)) throw new AssertionError("no READ bit");\n    }\n}',
      explanation: {
        en: 'flags & 0b0100 keeps only the READ bit; comparing it with != 0 turns that into a boolean: true when the bit is set, false when it is not. The parentheses make the order of operations clear.',
        da: 'flags & 0b0100 beholder kun READ-bitten; sammenligningen != 0 gør det til en boolean: true, når bitten er sat, og false, når den ikke er. Parenteserne gør rækkefølgen tydelig.',
      },
    })),
    b.typed({
      slug: 'read-flag-mask-equivalents',
      section: 'Bitwise operators',
      prompt: {
        en: 'Complete hasRead so it returns true when the READ bit is set in flags, and false otherwise. The mask is the READ bit, 4 (0b0100). Use the bitwise & with the mask, and put the AND in parentheses.',
        da: 'Udfyld hasRead, så den returnerer true, når READ-bitten er sat i flags, og ellers false. Masken er READ-bitten, 4 (0b0100). Brug den bitvise & med masken, og sæt AND-udtrykket i parenteser.',
      },
      code: 'static boolean hasRead(int flags) {\n    return {{answer}};\n}',
      expected: '(flags & 0b0100) != 0',
      alternatives: [
        '(flags & 4) != 0',
        '(flags & 0b0100) == 0b0100',
        '(flags & 4) == 4',
        '(0b0100 & flags) != 0',
        '(flags & 0b0100) > 0',
        '(0b0100 & flags) > 0',
        '(0b0100 & flags) == 0b0100',
        '(4 & flags) != 0',
        '(4 & flags) > 0',
        '(4 & flags) == 4',
      ],
      codeCheck:
        'public class Main {\n    static boolean hasRead(int flags) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!hasRead(0b0100)) throw new AssertionError("only READ");\n        if (!hasRead(0b0110)) throw new AssertionError("READ among others");\n        if (hasRead(0b0000)) throw new AssertionError("no flags");\n        if (hasRead(0b1011)) throw new AssertionError("no READ bit");\n    }\n}',
      explanation: {
        en: 'flags & 0b0100 keeps only the READ bit; comparing it with != 0 turns that into a boolean: true when the bit is set, false when it is not. The parentheses make the order of operations clear. The mask can be written 4 or 0b0100, and the order of the two operands does not change the result.',
        da: 'flags & 0b0100 beholder kun READ-bitten; sammenligningen != 0 gør det til en boolean: true, når bitten er sat, og false, når den ikke er. Parenteserne gør rækkefølgen tydelig. Masken kan skrives 4 eller 0b0100, og rækkefølgen af de to operander ændrer ikke resultatet.',
      },
    }),
    b.single({
      slug: 'and-binds-before-or',
      section: 'Bitwise operators',
      prompt: {
        en: '&& binds tighter than ||. Which expression is equivalent to a || b && c?',
        da: '&& binder stærkere end ||. Hvilket udtryk svarer til a || b && c?',
      },
      options: [
        { en: '(a || b) && c', da: '(a || b) && c' },
        { en: 'a || (b && c)', da: 'a || (b && c)' },
        { en: '(a && b) || c', da: '(a && b) || c' },
        { en: 'a && (b || c)', da: 'a && (b || c)' },
      ],
      answer: 1,
      explanation: {
        en: 'Because && binds tighter than ||, the && is grouped first: a || (b && c). Reading it left to right as (a || b) && c changes the meaning; parentheses make the intent clear.',
        da: 'Fordi && binder stærkere end ||, grupperes && først: a || (b && c). Læser man udtrykket fra venstre mod højre som (a || b) && c, ændrer det betydningen; parenteser gør hensigten tydelig.',
      },
    }),
    b.bug({
      slug: 'toggle-uses-or',
      section: 'Bitwise operators',
      prompt: {
        en: 'toggleSecond(0b1010) should return 0b1000: the second bit (0b0010) must be flipped from 1 to 0. It returns 0b1010. Mark the line with the bug.',
        da: 'toggleSecond(0b1010) skal returnere 0b1000: den anden bit (0b0010) skal skiftes fra 1 til 0. Den returnerer 0b1010. Markér linjen med fejlen.',
      },
      code: 'static int toggleSecond(int flags) {\n    int second = 0b0010;\n    int result = flags | second;\n    return result;\n}',
      line: 3,
      explanation: {
        en: 'Line 3 uses |, which only sets the second bit; when it is already set, nothing changes (0b1010). ^ flips the bit where the mask has a 1, giving 0b1000.',
        da: 'Linje 3 bruger |, som kun sætter den anden bit; er den allerede sat, ændres intet (0b1010). ^ vender bitten, hvor masken har en 1, og giver 0b1000.',
      },
    }),
    b.single({
      slug: 'prefer-double-operators',
      section: 'Bitwise operators',
      prompt: {
        en: 'A condition only needs the boolean result of an expression. Why prefer && over & there?',
        da: 'En betingelse behøver kun boolean-resultatet af et udtryk. Hvorfor foretrækkes && frem for & dér?',
      },
      options: [
        { en: '&& can skip its right side, so unnecessary or failing code does not run.', da: '&& kan springe sin højre side over, så unødvendig eller fejlende kode ikke kører.' },
        { en: '& cannot be used on booleans.', da: '& kan ikke bruges på booleaner.' },
        { en: '&& is shorter to write.', da: '&& fylder færre tegn.' },
        { en: '&& always evaluates both sides, so nothing is missed.', da: '&& evaluerer altid begge sider, så intet bliver overset.' },
      ],
      answer: 0,
      explanation: {
        en: 'For ordinary boolean conditions, && and || are preferable: they can skip the right side, which avoids unnecessary work and protects code that might fail. Single & and | are for when both sides must run.',
        da: 'Til almindelige boolean-betingelser er && og || at foretrække: de kan springe højre side over, hvilket sparer unødvendigt arbejde og beskytter kode, der kan fejle. Enkelte & og | bruges, når begge sider skal køre.',
      },
    }),
    b.categorise({
      slug: 'boolean-or-bitwise-result',
      section: 'Bitwise operators',
      prompt: {
        en: 'Sort each expression by the type of its result.',
        da: 'Sortér hvert udtryk efter typen af dets resultat.',
      },
      categories: [
        { en: 'boolean', da: 'boolean' },
        { en: 'int', da: 'int' },
      ],
      items: [
        [{ en: 'true && false', da: 'true && false' }, 0],
        [{ en: '7 & 3', da: '7 & 3' }, 1],
        [{ en: '!false', da: '!false' }, 0],
        [{ en: '0b1010 ^ 0b0010', da: '0b1010 ^ 0b0010' }, 1],
        [{ en: 'true ^ false', da: 'true ^ false' }, 0],
        [{ en: '8 | 1', da: '8 | 1' }, 1],
      ],
      explanation: {
        en: 'The boolean operators &&, ||, ! and ^ on boolean values give a boolean. On integers, &, | and ^ work on the individual bits; the integer examples here give an int, while long operands would give a long after binary numeric promotion.',
        da: 'Boolean-operatorerne &&, ||, ! og ^ på boolean-værdier giver en boolean. På heltal arbejder &, | og ^ på de enkelte bit; heltalseksemplerne her giver en int, mens long-operander ville give en long efter binær numerisk konvertering.',
      },
    }),
  ],
};
