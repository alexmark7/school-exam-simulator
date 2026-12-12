import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.15-numbers-and-math';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Arithmetic
    b.output({
      slug: 'arithmetic-trace',
      section: 'Arithmetic',
      prompt: {
        en: 'Give all four results in order.',
        da: 'Giv alle fire resultater i rækkefølge.',
      },
      code: 'console.log(5 / 2);\nconsole.log(10 % 3);\nconsole.log(2 ** 4);\nconsole.log(2 + 3 * 4);',
      options: ['2.5\n1\n16\n14', '2\n1\n16\n14', '2.5\n1\n16\n20', '2.5\n3\n8\n14'],
      answer: 0,
      explanation: {
        en: '`/` keeps decimals: `5 / 2` is `2.5`. `%` gives the remainder of the division, `**` is the power operator, and `*` binds before `+`, so `2 + 3 * 4` is `14`.',
        da: '`/` beholder decimaler: `5 / 2` er `2.5`. `%` giver resten af divisionen, `**` er potensoperatoren, og `*` binder stærkere end `+`, så `2 + 3 * 4` er `14`.',
      },
    }),
    b.single({
      slug: 'remainder-negative',
      section: 'Arithmetic',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'console.log(-7 % 3);',
      options: [
        { en: '-1', da: '-1' },
        { en: '1', da: '1' },
        { en: '-2', da: '-2' },
        { en: 'NaN', da: 'NaN' },
      ],
      answer: 0,
      explanation: {
        en: 'The remainder can be negative when the left operand is negative: -7 % 3 is -1, not 1.',
        da: 'Resten kan blive negativ, når det venstre tal er negativt: -7 % 3 er -1, ikke 1.',
      },
    }),
    b.typed({
      slug: 'parentheses-order',
      section: 'Arithmetic',
      prompt: {
        en: 'Complete the function so it returns the sum of a and b, doubled. Make the evaluation order explicit with parentheses.',
        da: 'Udfyld funktionen, så den returnerer summen af a og b, fordoblet. Gør rækkefølgen eksplicit med parenteser.',
      },
      code: 'function total(a, b) {\n    return {{answer}};\n}',
      expected: '(a + b) * 2',
      alternatives: ['2 * (a + b)'],
      codeCheck:
        'function total(a, b) {\n  return {{answer}};\n}\nif (total(1, 2) !== 6) throw new Error("1 + 2 doubled must be 6, got " + total(1, 2));\nif (total(0, 0) !== 0) throw new Error("0 doubled must be 0");\nif (total(-1, 1) !== 0) throw new Error("-1 + 1 doubled must be 0");',
      explanation: {
        en: 'Without parentheses, * runs before +, so a + b * 2 would double only b. Parentheses make the intended order explicit.',
        da: 'Uden parenteser ganges der først, så a + b * 2 kun ville fordoble b. Parenteser gør den tænkte rækkefølge eksplicit.',
      },
    }),

    // Converting strings
    b.output({
      slug: 'conversion-trace',
      section: 'Converting strings',
      prompt: {
        en: 'Give all five results in order.',
        da: 'Giv alle fem resultater i rækkefølge.',
      },
      code: 'console.log(Number("12.5"));\nconsole.log(Number("12px"));\nconsole.log(parseInt("12px", 10));\nconsole.log(parseFloat("12.5px"));\nconsole.log(Number(""));',
      options: [
        '12.5\nNaN\n12\n12.5\n0',
        '12.5\n12\n12\n12.5\n0',
        '12.5\nNaN\n12\n12.5\nNaN',
        '12.5\nNaN\nNaN\n12.5\n0',
      ],
      answer: 0,
      explanation: {
        en: 'Number() demands a complete numeric representation and gives NaN for "12px", while parseInt() and parseFloat() read the numeric prefix. Empty strings become 0 in Number().',
        da: 'Number() kræver en fuldstændig talrepræsentation og giver NaN for "12px", mens parseInt() og parseFloat() læser tallet forrest. Tomme strenge bliver 0 i Number().',
      },
    }),
    retire(b.single({
      slug: 'number-empty-string',
      section: 'Converting strings',
      prompt: {
        en: 'A form sends the empty string for the age field. What does Number("") give, and what should you do about it?',
        da: 'En formular sender den tomme streng for aldersfeltet. Hvad giver Number(""), og hvad bør du gøre ved det?',
      },
      options: [
        { en: '0 — empty and whitespace-only strings convert to zero, so validate empty input separately', da: '0 — tomme strenge og strenge med kun mellemrum bliver til nul, så validér tomt input separat' },
        { en: 'NaN — the conversion fails, so nothing more is needed', da: 'NaN — konverteringen fejler, så intet mere er nødvendigt' },
        { en: 'undefined — an empty field has no value', da: 'undefined — et tomt felt har ingen værdi' },
        { en: 'It throws an error', da: 'Den kaster en fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'Number("") returns 0. A string containing only whitespace also becomes 0. To treat blank input as missing, check text.trim() === "" before converting.',
        da: 'Number("") giver 0. En streng med kun blanktegn bliver også til 0. Hvis blankt input skal tælle som manglende, så test text.trim() === "" før konverteringen.',
      },
    })),
    b.output({
      slug: 'number-empty-string-output',
      section: 'Converting strings',
      prompt: {
        en: 'The form sends an empty string for the age field. Give both lines in order.',
        da: 'Formularen sender en tom streng for aldersfeltet. Giv begge linjer i rækkefølge.',
      },
      code: 'const input = "";\nconst age = Number(input);\nconsole.log(age);\nconsole.log(Number.isNaN(age));',
      options: ['0\nfalse', 'NaN\ntrue', 'undefined\nfalse', '0\ntrue'],
      answer: 0,
      explanation: {
        en: 'Number("") is 0, and a string containing only whitespace also becomes 0. Number.isNaN(0) is therefore false; blank input must be checked separately, for example with input.trim() === "".',
        da: 'Number("") er 0, og en streng med kun blanktegn bliver også 0. Number.isNaN(0) er derfor false; blankt input skal tjekkes separat, for eksempel med input.trim() === "".',
      },
    }),
    b.typed({
      slug: 'strict-conversion',
      section: 'Converting strings',
      prompt: {
        en: 'The input is a nonblank string. Complete the function to convert the whole string to a number, so "250" becomes 250 and "250 kr" becomes NaN.',
        da: 'Inputtet er en streng med mindst ét tegn, der ikke er blanktegn. Konvertér hele strengen til et tal, så "250" bliver 250, mens "250 kr" bliver NaN.',
      },
      code: 'function toAmount(text) {\n    return {{answer}};\n}',
      expected: 'Number(text)',
      alternatives: ['+text'],
      codeCheck:
        'function toAmount(text) {\n  return {{answer}};\n}\nif (toAmount("250") !== 250) throw new Error("250 must become 250, got " + toAmount("250"));\nif (!Number.isNaN(toAmount("250 kr"))) throw new Error("250 kr must be NaN, got " + toAmount("250 kr"));\nif (toAmount("12.5") !== 12.5) throw new Error("decimals must work");',
      explanation: {
        en: 'Number() turns a string into a number only when the whole string is numeric, so "250 kr" becomes NaN. parseInt would stop at the prefix and hide the bad input.',
        da: 'Number() gør kun en streng til et tal, når hele strengen er numerisk, så "250 kr" bliver NaN. parseInt ville stoppe ved tallet forrest og skjule det dårlige input.',
      },
    }),

    // `NaN` and infinity
    b.output({
      slug: 'nan-infinity-trace',
      section: '`NaN` and infinity',
      prompt: {
        en: 'Give all five results in order.',
        da: 'Giv alle fem resultater i rækkefølge.',
      },
      code: 'console.log(Number.isNaN(Number("hello")));\nconsole.log(Number.isFinite(10));\nconsole.log(Number.isFinite(Infinity));\nconsole.log(1 / 0);\nconsole.log(0 / 0);',
      options: [
        'true\ntrue\nfalse\nInfinity\nNaN',
        'false\ntrue\ntrue\nInfinity\nNaN',
        'true\nfalse\nfalse\nInfinity\nNaN',
        'true\ntrue\nfalse\n0\nNaN',
      ],
      answer: 0,
      explanation: {
        en: 'Number.isNaN() is the safe test for NaN, Number.isFinite() accepts 10 but rejects Infinity, 1 / 0 is Infinity, and 0 / 0 is NaN.',
        da: 'Number.isNaN() er den sikre test for NaN, Number.isFinite() accepterer 10 men afviser Infinity, 1 / 0 er Infinity, og 0 / 0 er NaN.',
      },
    }),
    retire(b.single({
      slug: 'nan-never-equals',
      section: '`NaN` and infinity',
      prompt: {
        en: 'Why is value === NaN useless for detecting NaN?',
        da: 'Hvorfor er value === NaN ubrugeligt til at opdage NaN?',
      },
      options: [
        { en: 'NaN is not equal to anything, not even itself; test with Number.isNaN()', da: 'NaN er ikke lig noget, heller ikke sig selv; test med Number.isNaN()' },
        { en: 'NaN is not part of the number type', da: 'NaN er ikke en del af typen number' },
        { en: '=== cannot compare against a constant', da: '=== kan ikke sammenligne med en konstant' },
        { en: 'It works fine; it returns true', da: 'Det virker fint; den giver true' },
      ],
      answer: 0,
      explanation: {
        en: 'NaN does not equal itself, so the comparison never fires. Number.isNaN(value) is the test built for it.',
        da: 'NaN er ikke lig sig selv, så sammenligningen slår aldrig igennem. Number.isNaN(value) er testen, der er bygget til det.',
      },
    })),
    b.output({
      slug: 'nan-self-comparison-trace',
      section: '`NaN` and infinity',
      code: 'const value = Number("abc");\nconsole.log(value === value);\nconsole.log(value === NaN);\nconsole.log(Number.isNaN(value));',
      options: ['false\nfalse\ntrue', 'true\nfalse\ntrue', 'false\ntrue\ntrue', 'true\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: 'Number("abc") is NaN. NaN is not equal to itself, so both value === value and value === NaN are false. Number.isNaN(value) is the reliable test and returns true.',
        da: 'Number("abc") er NaN. NaN er ikke lig med sig selv, så både value === value og value === NaN er false. Number.isNaN(value) er den pålidelige test og returnerer true.',
      },
    }),
    b.matrix({
      slug: 'nan-finite-rows',
      section: '`NaN` and infinity',
      prompt: {
        en: 'Is each statement true or false?',
        da: 'Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'Number.isFinite(Infinity) returns false', da: 'Number.isFinite(Infinity) giver false' }, 0],
        [{ en: 'Number.isNaN(0 / 0) returns true', da: 'Number.isNaN(0 / 0) giver true' }, 0],
        [{ en: 'NaN belongs to the number type', da: 'NaN hører til typen number' }, 0],
        [{ en: 'Number.isFinite("10") returns true', da: 'Number.isFinite("10") giver true' }, 1],
        [{ en: '1 / 0 throws an error', da: '1 / 0 kaster en fejl' }, 1],
      ],
      explanation: {
        en: 'Number.isFinite() returns false for infinities, NaN and strings such as "10". With these Number operands, 1 / 0 gives Infinity, and 0 / 0 gives NaN.',
        da: 'Number.isFinite() giver false for uendeligheder, NaN og strenge som "10". Med disse number-værdier giver 1 / 0 Infinity, og 0 / 0 giver NaN.',
      },
    }),

    // Floating-point precision
    b.output({
      slug: 'float-precision-trace',
      section: 'Floating-point precision',
      prompt: {
        en: 'Give both results in order.',
        da: 'Giv begge resultater i rækkefølge.',
      },
      code: 'console.log(0.1 + 0.2);\nconsole.log(0.1 + 0.2 === 0.3);',
      options: ['0.30000000000000004\nfalse', '0.3\ntrue', '0.30000000000000004\ntrue', '0.3\nfalse'],
      answer: 0,
      explanation: {
        en: 'Many decimal fractions cannot be represented exactly in binary, so the sum comes out as 0.30000000000000004 and the strict comparison is false.',
        da: 'Mange decimalbrøker kan ikke repræsenteres nøjagtigt binært, så summen bliver 0.30000000000000004, og den strenge sammenligning er false.',
      },
    }),
    b.single({
      slug: 'compare-with-tolerance',
      section: 'Floating-point precision',
      prompt: {
        en: 'The program must treat 0.1 + 0.2 as equal to 0.3. Which comparison does that correctly?',
        da: 'Programmet skal behandle 0.1 + 0.2 som lig med 0.3. Hvilken sammenligning gør det rigtigt?',
      },
      options: [
        { en: 'Math.abs((0.1 + 0.2) - 0.3) < 0.001', da: 'Math.abs((0.1 + 0.2) - 0.3) < 0.001' },
        { en: '0.1 + 0.2 === 0.3', da: '0.1 + 0.2 === 0.3' },
        { en: 'Math.abs((0.1 + 0.2) - 0.3) === 0', da: 'Math.abs((0.1 + 0.2) - 0.3) === 0' },
        { en: '0.1 + 0.2 > 0.3', da: '0.1 + 0.2 > 0.3' },
      ],
      answer: 0,
      explanation: {
        en: 'Floating-point rounding makes 0.1 + 0.2 slightly larger than 0.3, so exact comparisons fail. Compare the difference against a tolerance that fits the units and magnitude.',
        da: 'Afrunding i flydende tal gør 0.1 + 0.2 en anelse større end 0.3, så eksakte sammenligninger fejler. Sammenlign forskellen med en tolerance, der passer til enhed og størrelse.',
      },
    }),
    b.single({
      slug: 'big-int-for-large-ids',
      section: 'Floating-point precision',
      prompt: {
        en: 'An id counter goes past 9007199254740991 and consecutive values begin to collide. What should the program use instead?',
        da: 'En id-tæller kommer forbi 9007199254740991, og på hinanden følgende værdier begynder at kollidere. Hvad bør programmet bruge i stedet?',
      },
      options: [
        { en: 'BigInt — ordinary arithmetic cannot mix bigint and number directly', da: 'BigInt — almindelig aritmetik kan ikke blande bigint og number direkte' },
        { en: 'toFixed(0) — it rounds to a whole number', da: 'toFixed(0) — den runder til et heltal' },
        { en: 'parseFloat — it reads large numbers exactly', da: 'parseFloat — den læser store tal nøjagtigt' },
        { en: 'Nothing — numbers are always exact', da: 'Intet — tal er altid nøjagtige' },
      ],
      answer: 0,
      explanation: {
        en: 'Some integers beyond the safe range can still be represented exactly, but consecutive integers can collide once values exceed 9007199254740991. Use BigInt; bigint and number values cannot be mixed in arithmetic, though comparisons between them are allowed.',
        da: 'Nogle heltal ud over det sikre område kan stadig repræsenteres præcist, men på hinanden følgende heltal kan kollidere, når værdierne overstiger 9007199254740991. Brug BigInt; bigint og number kan ikke blandes i aritmetik, men sammenligninger mellem dem er tilladt.',
      },
    }),

    // `Math` methods
    b.output({
      slug: 'pi-tofixed-string',
      section: '`Math` methods',
      prompt: {
        en: 'Give both results in order.',
        da: 'Giv begge resultater i rækkefølge.',
      },
      code: 'const radius = 3;\nconst area = Math.PI * radius ** 2;\nconsole.log(area.toFixed(2));\nconsole.log(typeof area.toFixed(2));',
      options: ['28.27\nstring', '28.27\nnumber', '28.26\nstring', '28\nstring'],
      answer: 0,
      explanation: {
        en: 'Math.PI * radius ** 2 is about 28.2743. toFixed(2) formats the value with two decimals and returns a string, so typeof gives "string"; it does not make the arithmetic exact.',
        da: 'Math.PI * radius ** 2 er cirka 28,2743. toFixed(2) formaterer værdien med to decimaler og returnerer en streng, så typeof giver "string"; det gør ikke regnestykket eksakt.',
      },
    }),
    b.output({
      slug: 'rounding-negative',
      section: '`Math` methods',
      prompt: {
        en: 'Give all four results in order.',
        da: 'Giv alle fire resultater i rækkefølge.',
      },
      code: 'console.log(Math.floor(-2.6));\nconsole.log(Math.ceil(-2.6));\nconsole.log(Math.trunc(-2.6));\nconsole.log(Math.round(-2.6));',
      options: ['-3\n-2\n-2\n-3', '-3\n-2\n-2\n-2', '-2\n-3\n-2\n-3', '-4\n-2\n-2\n-3'],
      answer: 0,
      explanation: {
        en: 'floor rounds down to -3, ceil rounds up to -2, trunc removes the fraction, and round picks the nearest integer, which is -3.',
        da: 'floor runder ned til -3, ceil runder op til -2, trunc fjerner brøkdelen, og round vælger det nærmeste heltal, som er -3.',
      },
    }),
    b.match({
      slug: 'math-method-results',
      section: '`Math` methods',
      prompt: {
        en: 'Match each call to its result and meaning.',
        da: 'Match hvert kald med dets resultat og betydning.',
      },
      pairs: [
        [{ code: 'Math.abs(-5)' }, { en: '5 — the distance from zero', da: '5 — afstanden fra nul' }],
        [{ code: 'Math.sqrt(9)' }, { en: '3 — the square root', da: '3 — kvadratroden' }],
        [{ code: 'Math.min(4, 2, 8)' }, { en: '2 — the smallest argument', da: '2 — det mindste argument' }],
        [{ code: 'Math.max(4, 2, 8)' }, { en: '8 — the largest argument', da: '8 — det største argument' }],
      ],
      explanation: {
        en: 'abs removes the sign, sqrt takes the square root, and min and max return the smallest or largest of the arguments.',
        da: 'abs fjerner fortegnet, sqrt tager kvadratroden, og min og max returnerer det mindste eller største argument.',
      },
    }),
    b.single({
      slug: 'max-empty-list',
      section: '`Math` methods',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const values = [];\nconsole.log(Math.max(...values));',
      options: [
        { en: '-Infinity', da: '-Infinity' },
        { en: '0', da: '0' },
        { en: 'NaN', da: 'NaN' },
        { en: 'It throws an error', da: 'Den kaster en fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'Math.max() with no arguments returns -Infinity, so an empty list must be handled deliberately before the call.',
        da: 'Math.max() uden argumenter returnerer -Infinity, så en tom liste skal håndteres bevidst før kaldet.',
      },
    }),
    b.single({
      slug: 'round-half-tie',
      section: '`Math` methods',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'console.log(Math.round(-2.5));',
      options: [
        { en: '-2', da: '-2' },
        { en: '-3', da: '-3' },
        { en: '-4', da: '-4' },
        { en: '2', da: '2' },
      ],
      answer: 0,
      explanation: {
        en: 'Half values go toward positive infinity, so -2.5 rounds to -2, not -3.',
        da: 'Halve værdier går mod positiv uendelig, så -2.5 runder til -2, ikke -3.',
      },
    }),

    // Random numbers
    retire(b.single({
      slug: 'random-range',
      section: 'Random numbers',
      prompt: {
        en: 'Which range does Math.random() cover?',
        da: 'Hvilket interval dækker Math.random()?',
      },
      options: [
        { en: 'From 0 inclusive up to but not including 1', da: 'Fra 0 (med) op til, men ikke med, 1' },
        { en: 'From 0 to 1, both included', da: 'Fra 0 til 1, begge med' },
        { en: 'Only whole numbers from 0 to 1', da: 'Kun hele tal fra 0 til 1' },
        { en: 'From 0 up to 100', da: 'Fra 0 op til 100' },
      ],
      answer: 0,
      explanation: {
        en: 'Math.random() returns a value from 0 inclusive to 1 exclusive, which is why the integer formula scales by the range and then floors.',
        da: 'Math.random() giver en værdi fra 0 (med) til 1 (uden), og det er derfor, formlen for hele tal skalerer med intervallet og derefter runder ned.',
      },
    })),
    b.single({
      slug: 'random-index-range',
      section: 'Random numbers',
      prompt: {
        en: 'Which values can index take?',
        da: 'Hvilke værdier kan index antage?',
      },
      code: 'const options = ["red", "green", "blue", "yellow"];\nconst index = Math.floor(Math.random() * options.length);\nconsole.log(options[index]);',
      options: [
        { en: '0, 1, 2 or 3', da: '0, 1, 2 eller 3' },
        { en: '1, 2, 3 or 4', da: '1, 2, 3 eller 4' },
        { en: '0, 1, 2, 3 or 4', da: '0, 1, 2, 3 eller 4' },
        { en: 'Any integer, including negative values', da: 'Ethvert heltal, også negative værdier' },
      ],
      answer: 0,
      explanation: {
        en: 'Math.random() returns from 0 inclusive to 1 exclusive. Multiplying by options.length (4) gives from 0 up to but not including 4, so Math.floor yields 0, 1, 2 or 3; index 4 is never produced.',
        da: 'Math.random() returnerer fra 0 (med) til 1 (uden). Ganget med options.length (4) giver det fra 0 op til, men ikke med, 4, så Math.floor giver 0, 1, 2 eller 3; indeks 4 forekommer aldrig.',
      },
    }),
    b.typed({
      slug: 'random-integer-formula',
      section: 'Random numbers',
      prompt: {
        en: 'Assume `min` and `max` are small integers with `min <= max`. Use `Math.random()` to return an integer from `min` through `max`, including both endpoints.',
        da: 'Antag, at `min` og `max` er små heltal, og at `min <= max`. Brug `Math.random()` til at returnere et heltal fra `min` til `max`, begge inklusive.',
      },
      code: 'function randomInteger(min, max) {\n    return {{answer}};\n}',
      expected: 'Math.floor(Math.random() * (max - min + 1)) + min',
      alternatives: [
        'min + Math.floor(Math.random() * (max - min + 1))',
        'Math.floor(Math.random() * (max - min + 1) + min)',
        'Math.trunc(Math.random() * (max - min + 1)) + min',
      ],
      codeCheck:
        'function randomInteger(min, max) {\n  return {{answer}};\n}\nconst originalRandom = Math.random;\ntry {\n  const cases = [\n    [0, 1, 6, 1],\n    [0.999999999999, 1, 6, 6],\n    [0.5, 1, 6, 4],\n    [0, 2, 5, 2],\n    [0.999999999999, 2, 5, 5],\n    [0, -2, 2, -2],\n    [0.999999999999, -2, 2, 2],\n    [0.5, -2, 2, 0],\n    [0, 7, 7, 7],\n    [0.999999999999, 7, 7, 7]\n  ];\n  for (const [value, min, max, expected] of cases) {\n    Math.random = () => value;\n    const actual = randomInteger(min, max);\n    if (!Number.isInteger(actual)) throw new Error("randomInteger(" + min + ", " + max + ") must be a whole number, got " + actual);\n    if (actual !== expected) throw new Error("randomInteger(" + min + ", " + max + ") with Math.random()=" + value + " gave " + actual + ", expected " + expected);\n  }\n} finally {\n  Math.random = originalRandom;\n}',
      explanation: {
        en: '`Math.random() * (max - min + 1)` covers every step in the range, and `floor` turns it into a whole number that `min` shifts into place. Without the `+ 1`, the top value could never appear.',
        da: '`Math.random() * (max - min + 1)` dækker hvert trin i intervallet, og `floor` gør det til et helt tal, som `min` flytter på plads. Uden `+ 1` kunne den øverste værdi aldrig vise sig.',
      },
    }),
    b.bug({
      slug: 'die-never-six',
      section: 'Random numbers',
      prompt: {
        en: 'The die roll should be able to return every value from 1 to 6, but 6 never appears. Mark the line with the bug.',
        da: 'Terningekastet skal kunne give hver værdi fra 1 til 6, men 6 viser sig aldrig. Markér linjen med fejlen.',
      },
      code: 'function rollDie() {\n    return Math.floor(Math.random() * (6 - 1)) + 1;\n}',
      line: 2,
      explanation: {
        en: 'Math.random() stays below 1, so Math.floor(Math.random() * (6 - 1)) + 1 tops out at 5. The scale must be (max - min + 1), here 6, so 6 can be reached.',
        da: 'Math.random() forbliver under 1, så Math.floor(Math.random() * (6 - 1)) + 1 højst bliver 5. Skaleringen skal være (max - min + 1), her 6, så 6 kan nås.',
      },
    }),
    b.single({
      slug: 'random-not-for-security',
      section: 'Random numbers',
      prompt: {
        en: 'The app must draw an unpredictable token for a password reset. Is Math.random() suitable?',
        da: 'Appen skal trække en uforudsigelig nøgle til en nulstilling af adgangskode. Passer Math.random() til det?',
      },
      options: [
        { en: 'No — it is not for security-sensitive randomness; use the browser\'s cryptography APIs', da: 'Nej — den er ikke til sikkerhedsfølsom tilfældighed; brug browserens krypto-API\'er' },
        { en: 'Yes — its values cannot be predicted', da: 'Ja — dens værdier kan ikke forudsiges' },
        { en: 'Yes, if you call it several times and combine the results', da: 'Ja, hvis du kalder den flere gange og kombinerer resultaterne' },
        { en: 'No — it only returns whole numbers', da: 'Nej — den returnerer kun hele tal' },
      ],
      answer: 0,
      explanation: {
        en: 'Math.random() is convenient but not suitable for security-sensitive randomness. Use the browser cryptography APIs for anything an attacker could gain from predicting.',
        da: 'Math.random() er praktisk, men ikke egnet til sikkerhedsfølsom tilfældighed. Brug browserens krypto-API\'er til alt, hvad en angriber kunne vinde ved at forudsige.',
      },
    }),
  ],
};
