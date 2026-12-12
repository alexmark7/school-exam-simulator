import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.06-equality';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Strict equality: `===` and `!==`
    b.output({
      slug: 'strict-does-not-convert',
      section: 'Strict equality: `===` and `!==`',
      code: 'const input = "20";\n\nconsole.log(input === 20);\nconsole.log(Number(input) === 20);\nconsole.log(input !== 20);',
      options: ['false\ntrue\ntrue', 'true\ntrue\nfalse', 'false\nfalse\ntrue', 'true\nfalse\ntrue'],
      answer: 0,
      explanation: {
        en: 'Strict equality treats a string and a number as different types, so "20" === 20 is false. Converting with Number makes the values equal, and !== reports the type mismatch as true.',
        da: 'Strict equality behandler en streng og et tal som forskellige typer, så "20" === 20 er falsk. Konvertering med Number gør værdierne ens, og !== rapporterer typeforskellen som sand.',
      },
    }),
    retire(b.single({
      slug: 'why-prefer-strict',
      section: 'Strict equality: `===` and `!==`',
      prompt: {
        en: 'Why is === normally preferred over == ?',
        da: 'Hvorfor foretrækkes === normalt frem for == ?',
      },
      options: [
        {
          en: 'It compares without converting the operands to a common type',
          da: 'Den sammenligner uden at konvertere operanderne til en fælles type',
        },
        {
          en: 'It compares objects by their properties instead of their identity',
          da: 'Den sammenligner objekter efter deres egenskaber i stedet for deres identitet',
        },
        {
          en: 'It also works when one operand is missing',
          da: 'Den virker også, når en operand mangler',
        },
        {
          en: 'It converts both operands to strings first',
          da: 'Den konverterer først begge operander til strenge',
        },
      ],
      answer: 0,
      explanation: {
        en: '=== requires the same type and compares values directly, so no surprising coercion happens. It still compares objects by identity, not by their properties.',
        da: '=== kræver samme type og sammenligner værdier direkte, så der sker ingen overraskende typekonvertering. Den sammenligner stadig objekter efter identitet, ikke efter egenskaber.',
      },
    })),
    b.typed({
      slug: 'convert-then-strict',
      section: 'Strict equality: `===` and `!==`',
      prompt: {
        en: 'Complete the condition so a numeric string in input is compared as a number and must equal 20.',
        da: 'Fuldfør betingelsen, så en numerisk streng i input sammenlignes som et tal og skal være lig 20.',
      },
      code: 'const input = "20";\n\nif ({{answer}}) {\n    console.log("Match");\n}',
      expected: 'Number(input) === 20',
      alternatives: ['Number(input) == 20', '+input === 20'],
      codeCheck:
        'function check(input) {\n    let result = false;\n    if ({{answer}}) {\n        result = true;\n    }\n    return result;\n}\n\nif (check("20") !== true) throw new Error("20 should match");\nif (check("21") !== false) throw new Error("21 should not match");\nif (check("20.5") !== false) throw new Error("20.5 should not match");',
      explanation: {
        en: 'Convert input to a number first, for example with Number(input). Then === can compare two numbers. Directly testing input === 20 would compare a string with a number and return false.',
        da: 'Konvertér først input til et tal, f.eks. med Number(input). Derefter kan === sammenligne to tal. input === 20 sammenligner derimod en streng med et tal og giver false.',
      },
    }),
    retire(b.single({
      slug: 'nan-not-equal-to-itself',
      section: 'Strict equality: `===` and `!==`',
      prompt: {
        en: 'How do you correctly detect the numeric value NaN?',
        da: 'Hvordan registrerer du korrekt den numeriske værdi NaN?',
      },
      options: [
        { en: 'Number.isNaN(value)', da: 'Number.isNaN(value)' },
        { en: 'value === NaN', da: 'value === NaN' },
        { en: 'value == NaN', da: 'value == NaN' },
        { en: 'typeof value === "NaN"', da: 'typeof value === "NaN"' },
      ],
      answer: 0,
      explanation: {
        en: 'NaN is not equal to itself under either equality operator, so value === NaN is always false. Number.isNaN is the reliable check.',
        da: 'NaN er ikke lig sig selv med nogen af lighedsoperatorerne, så value === NaN er altid falsk. Number.isNaN er den pålidelige kontrol.',
      },
    })),
    b.output({
      slug: 'nan-and-negative-zero',
      section: 'Strict equality: `===` and `!==`',
      code: 'console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));\nconsole.log(0 === -0);',
      options: ['false\ntrue\ntrue', 'true\ntrue\ntrue', 'false\nfalse\nfalse', 'false\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: '`NaN === NaN` is false, but `Number.isNaN(NaN)` is true. Strict equality treats `0` and `-0` as equal.',
        da: '`NaN === NaN` giver `false`, men `Number.isNaN(NaN)` giver `true`. Med `===` er `0` og `-0` ens.',
      },
    }),
    b.matrix({
      slug: 'strict-expression-values',
      section: 'Strict equality: `===` and `!==`',
      prompt: {
        en: 'Is each expression true or false?',
        da: 'Er hvert udtryk sandt eller falsk?',
      },
      rows: [
        [{ en: '5 === 5', da: '5 === 5' }, 0],
        [{ en: '5 === "5"', da: '5 === "5"' }, 1],
        [{ en: 'NaN === NaN', da: 'NaN === NaN' }, 1],
        [{ en: '0 === -0', da: '0 === -0' }, 0],
        [{ en: '"5" !== 5', da: '"5" !== 5' }, 0],
      ],
      explanation: {
        en: 'Strict equality needs matching types and compares same-type primitives by value. NaN is the exception: it is not equal to itself. 0 and -0 count as the same value.',
        da: 'Strict equality kræver samme type og sammenligner primitiver af samme type efter værdi. NaN er undtagelsen: den er ikke lig sig selv. 0 og -0 regnes som samme værdi.',
      },
    }),

    // Loose equality: `==` and `!=`
    retire(b.output({
      slug: 'loose-equality-samples',
      section: 'Loose equality: `==` and `!=`',
      code: 'console.log(0 == false);\nconsole.log("" == 0);\nconsole.log(null == undefined);\nconsole.log(null == 0);',
      options: ['true\ntrue\ntrue\nfalse', 'true\nfalse\ntrue\nfalse', 'false\ntrue\ntrue\ntrue', 'true\ntrue\nfalse\nfalse'],
      answer: 0,
      explanation: {
        en: 'When compared with 0, false and "" convert to 0. null follows a different rule: it equals itself and undefined, but it does not convert to 0 for ==.',
        da: 'Ved sammenligning med 0 konverteres false og "" til 0. null følger en anden regel: Det er lig sig selv og undefined, men konverteres ikke til 0 med ==.',
      },
    })),
    retire(b.single({
      slug: 'loose-not-string-compare',
      section: 'Loose equality: `==` and `!=`',
      prompt: {
        en: 'What is the result of this comparison?',
        da: 'Hvad er resultatet af denne sammenligning?',
      },
      code: 'console.log("5" != 5);',
      options: [
        { en: 'false, because loose equality converts and the values match', da: 'false, fordi loose equality konverterer og værdierne passer' },
        { en: 'true, because one side is a string', da: 'true, fordi den ene side er en streng' },
        { en: 'A TypeError, because the types differ', da: 'En TypeError, fordi typerne er forskellige' },
        { en: 'undefined, because the comparison is inconclusive', da: 'undefined, fordi sammenligningen er uafklaret' },
      ],
      answer: 0,
      explanation: {
        en: 'Loose equality converts the string to a number, so "5" == 5 is true and != is false. Type differences do not make the comparison throw.',
        da: 'Loose equality konverterer strengen til et tal, så "5" == 5 er sand og != er falsk. Typeforskelle får ikke sammenligningen til at kaste en fejl.',
      },
    })),
    b.single({
      slug: 'null-check-intent',
      section: 'Loose equality: `==` and `!=`',
      prompt: {
        en: 'For ordinary JavaScript values, which inputs make this check return true?',
        da: 'Hvilke almindelige JavaScript-værdier får kontrollen til at returnere true?',
      },
      code: 'function isMissing(value) {\n    return value == null;\n}',
      options: [
        { en: 'It returns true for both null and undefined', da: 'Den returnerer true for både null og undefined' },
        { en: 'It returns true for null only', da: 'Den returnerer true kun for null' },
        { en: 'It returns true for every falsy value', da: 'Den returnerer true for enhver falsy værdi' },
        { en: 'It returns true for null, undefined, and 0', da: 'Den returnerer true for null, undefined og 0' },
      ],
      answer: 0,
      explanation: {
        en: 'null and undefined form a special equal pair under ==, so value == null matches both. It does not match other falsy values such as 0 or the empty string.',
        da: 'Under == danner null og undefined et særligt par, der er lig hinanden, så value == null matcher begge. Den matcher ikke andre falsy værdier som 0 eller den tomme streng.',
      },
    }),
    b.typed({
      slug: 'explicit-nullish-check',
      section: 'Loose equality: `==` and `!=`',
      prompt: {
        en: 'Rewrite the check without loose equality, so it returns true when value is null or undefined.',
        da: 'Skriv kontrollen om uden loose equality, så den returnerer true, når value er null eller undefined.',
      },
      code: 'function isMissing(value) {\n    return {{answer}};\n}',
      expected: 'value === null || value === undefined',
      alternatives: [
        'value === undefined || value === null',
        '(value === null) || (value === undefined)',
      ],
      codeCheck:
        'function isMissing(value) {\n    return {{answer}};\n}\n\nif (isMissing(null) !== true) throw new Error("null");\nif (isMissing(undefined) !== true) throw new Error("undefined");\nif (isMissing(0) !== false) throw new Error("0");\nif (isMissing("") !== false) throw new Error("empty string");\nif (isMissing(false) !== false) throw new Error("false");',
      explanation: {
        en: 'Two strict comparisons make the intent explicit and match exactly null and undefined. value == null would also work but hides the two cases behind loose equality.',
        da: 'To strict-sammenligninger gør hensigten tydelig og matcher præcis null og undefined. value == null ville også virke, men skjuler de to tilfælde bag loose equality.',
      },
    }),

    // Object identity
    b.output({
      slug: 'object-identity-basics',
      section: 'Object identity',
      code: 'const first = { name: "Alex" };\nconst second = { name: "Alex" };\nconst alias = first;\n\nconsole.log(first === second);\nconsole.log(first === alias);\nconsole.log([] === []);',
      options: ['false\ntrue\nfalse', 'true\ntrue\ntrue', 'false\nfalse\nfalse', 'true\nfalse\nfalse'],
      answer: 0,
      explanation: {
        en: 'Both equality operators compare objects by identity. first and second are separately created objects, alias points to the same object as first, and two array literals are two objects.',
        da: 'Begge lighedsoperatorer sammenligner objekter efter identitet. first og second er separat oprettede objekter, alias peger på samme objekt som first, og to array-literaler er to objekter.',
      },
    }),
    b.single({
      slug: 'no-deep-equality',
      section: 'Object identity',
      prompt: {
        en: 'Two objects, first and second, have exactly the same properties and values. How do you test whether they are deeply equal?',
        da: 'To objekter, first og second, har præcis de samme egenskaber og værdier. Hvordan tester du, om de er dybt ens?',
      },
      options: [
        { en: 'Neither === nor == does it; a property-by-property comparison is needed', da: 'Hverken === eller == gør det; der kræves en egenskab-for-egenskab-sammenligning' },
        { en: 'first === second', da: 'first === second' },
        { en: 'first == second', da: 'first == second' },
        { en: 'Object.is(first, second)', da: 'Object.is(first, second)' },
      ],
      answer: 0,
      explanation: {
        en: '===, == and Object.is all compare objects by identity, not by their contents. For example, first === second is false even when both are { name: "Alex" }; deep equality requires comparing the properties yourself, such as first.name === second.name, or using a helper.',
        da: '===, == og Object.is sammenligner alle objekter efter identitet, ikke efter indhold. For eksempel er first === second falsk, selv når begge er { name: "Alex" }; dyb lighed kræver, at du sammenligner egenskaberne selv, for eksempel first.name === second.name, eller bruger en hjælpefunktion.',
      },
    }),
    b.output({
      slug: 'same-reference-after-mutation',
      section: 'Object identity',
      code: 'const cart = { items: 1 };\nconst saved = cart;\ncart.items = 2;\n\nconsole.log(saved === cart);\nconsole.log(saved.items);',
      options: ['true\n2', 'false\n2', 'true\n1', 'false\n1'],
      answer: 0,
      explanation: {
        en: 'saved and cart refer to the same object, so they stay identical after the mutation, and both see items = 2. Assignment copied the reference, not the object.',
        da: 'saved og cart peger på samme objekt, så de er stadig identiske efter ændringen, og begge ser items = 2. Tildelingen kopierede referencen, ikke objektet.',
      },
    }),

    // `Object.is()`
    retire(b.output({
      slug: 'object-is-differences',
      section: '`Object.is()`',
      code: 'console.log(Object.is(NaN, NaN));\nconsole.log(Object.is(0, -0));\nconsole.log(Object.is("hello", "hello"));',
      options: ['true\nfalse\ntrue', 'false\nfalse\ntrue', 'true\ntrue\ntrue', 'true\nfalse\nfalse'],
      answer: 0,
      explanation: {
        en: 'Object.is treats NaN as equal to itself and distinguishes 0 from -0, unlike ===. Same-type primitives such as two identical strings are still equal.',
        da: 'Object.is behandler NaN som lig sig selv og skelner 0 fra -0, i modsætning til ===. Primitiver af samme type, for eksempel to identiske strenge, er stadig ens.',
      },
    })),
    b.matrix({
      slug: 'object-is-vs-strict',
      section: '`Object.is()`',
      prompt: {
        en: 'Compare the four expressions. Which result does each produce?',
        da: 'Sammenlign de fire udtryk. Hvilket resultat giver hvert af dem?',
      },
      rows: [
        [{ en: 'NaN === NaN', da: 'NaN === NaN' }, 1],
        [{ en: 'Object.is(NaN, NaN)', da: 'Object.is(NaN, NaN)' }, 0],
        [{ en: '0 === -0', da: '0 === -0' }, 0],
        [{ en: 'Object.is(0, -0)', da: 'Object.is(0, -0)' }, 1],
      ],
      columns: [
        { en: 'true', da: 'sand' },
        { en: 'false', da: 'falsk' },
      ],
      explanation: {
        en: 'Strict equality says NaN is unequal to itself and treats 0 and -0 as equal. Object.is reverses both of those special cases.',
        da: 'Strict equality siger, at NaN ikke er lig sig selv, og behandler 0 og -0 som ens. Object.is vender begge disse særtilfælde om.',
      },
    }),
    retire(b.single({
      slug: 'object-is-object-identity',
      section: '`Object.is()`',
      prompt: {
        en: 'What does Object.is report for two separately created objects with identical contents?',
        da: 'Hvad rapporterer Object.is for to separat oprettede objekter med identisk indhold?',
      },
      options: [
        { en: 'false, because it still compares objects by identity', da: 'false, fordi den stadig sammenligner objekter efter identitet' },
        { en: 'true, because the contents match', da: 'true, fordi indholdet er ens' },
        { en: 'undefined, because objects cannot be compared', da: 'undefined, fordi objekter ikke kan sammenlignes' },
        { en: 'A TypeError', da: 'En TypeError' },
      ],
      answer: 0,
      explanation: {
        en: 'Object.is differs from === only for NaN and signed zero. For objects it still compares identity, so two separately created objects are not equal.',
        da: 'Object.is adskiller sig fra === kun ved NaN og negativt nul. For objekter sammenligner den stadig identitet, så to separat oprettede objekter er ikke ens.',
      },
    })),
    retire(b.single({
      slug: 'everyday-operator-choice',
      section: '`Object.is()`',
      prompt: {
        en: 'A condition compares two ordinary numbers and does not care about NaN or -0. Which comparison is normally appropriate?',
        da: 'En betingelse sammenligner to almindelige tal og er ligeglad med NaN og -0. Hvilken sammenligning er normalt passende?',
      },
      options: [
        { en: '===', da: '===' },
        { en: '==', da: '==' },
        { en: 'Object.is()', da: 'Object.is()' },
        { en: '!=', da: '!=' },
      ],
      answer: 0,
      explanation: {
        en: 'For everyday conditions === is the normal choice. Object.is is for the special NaN and signed-zero cases, and loose equality adds coercion.',
        da: 'Til daglige betingelser er === det normale valg. Object.is bruges til de særlige tilfælde med NaN og negativt nul, og loose equality tilføjer typekonvertering.',
      },
    })),
    b.categorise({
      slug: 'equality-results',
      section: 'Loose equality: `==` and `!=`',
      prompt: {
        en: 'Sort each expression under its result.',
        da: 'Sortér hvert udtryk efter dets resultat.',
      },
      categories: [
        { en: 'true', da: 'sand' },
        { en: 'false', da: 'falsk' },
      ],
      items: [
        [{ en: '0 == false', da: '0 == false' }, 0],
        [{ en: '"" == 0', da: '"" == 0' }, 0],
        [{ en: 'null == undefined', da: 'null == undefined' }, 0],
        [{ en: 'null == 0', da: 'null == 0' }, 1],
        [{ en: '5 === "5"', da: '5 === "5"' }, 1],
        [{ en: 'NaN === NaN', da: 'NaN === NaN' }, 1],
      ],
      explanation: {
        en: 'Loose equality converts a string or boolean to a number when comparing it with a number, so false == 0 and "" == 0 are true. null == undefined is a special case where both are treated as equal, while null == 0 is false. Strict comparison of different types and NaN with itself are false.',
        da: 'Løs sammenligning konverterer en streng eller boolean til et tal, når den sammenlignes med et tal, så false == 0 og "" == 0 er sande. null == undefined er et særtilfælde, hvor begge behandles som ens, mens null == 0 er falsk. Streng sammenligning af forskellige typer og NaN med sig selv er falsk.',
      },
    }),
    retire(b.multi({
      slug: 'equality-true-pairs',
      section: 'Loose equality: `==` and `!=`',
      prompt: {
        en: 'Which expressions evaluate to true? Select all that apply.',
        da: 'Hvilke udtryk giver true? Vælg alle, der passer.',
      },
      options: [
        { en: '5 == "5"', da: '5 == "5"' },
        { en: 'null == undefined', da: 'null == undefined' },
        { en: '"5" === 5', da: '"5" === 5' },
        { en: 'null == 0', da: 'null == 0' },
        { en: 'NaN == NaN', da: 'NaN == NaN' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Loose equality converts the string in 5 == "5" and treats null and undefined as an equal pair. Strict equality rejects different types, null does not equal 0, and NaN is not equal to itself.',
        da: 'Loose equality konverterer strengen i 5 == "5" og behandler null og undefined som et lige par. Strict equality afviser forskellige typer, null er ikke lig 0, og NaN er ikke lig sig selv.',
      },
    })),
    b.output({
      slug: 'loose-not-string-compare-plain',
      section: 'Loose equality: `==` and `!=`',
      code: 'console.log("5" != 5);',
      options: ['false', 'true', 'TypeError', 'undefined'],
      answer: 0,
      explanation: {
        en: 'Loose equality converts the string to a number, so "5" == 5 is true and != is false. The type difference does not throw.',
        da: 'Loose equality konverterer strengen til et tal, så "5" == 5 er sand, og != er falsk. Typeforskellen giver ikke en fejl.',
      },
    }),
    b.bug({
      slug: 'nan-detection-bug',
      section: 'Strict equality: `===` and `!==`',
      prompt: {
        en: 'The function should report NaN, but the check never matches. Mark the line with the bug.',
        da: 'Funktionen skal rapportere NaN, men kontrollen matcher aldrig. Markér linjen med fejlen.',
      },
      code: 'function describe(value) {\n    if (value === NaN) {\n        return "Not a number";\n    }\n    return "Number";\n}',
      line: 2,
      explanation: {
        en: 'NaN is not equal to itself under ===, so value === NaN is always false. Use Number.isNaN(value) to detect the numeric value NaN.',
        da: 'NaN er ikke lig sig selv med ===, så value === NaN er altid falsk. Brug Number.isNaN(value) til at registrere talværdien NaN.',
      },
    }),
    b.single({
      slug: 'strict-input-condition',
      section: 'Strict equality: `===` and `!==`',
      prompt: {
        en: 'This condition accepts the string "20" by implicit coercion. Which condition compares the numeric value without implicit coercion and still accepts "20"?',
        da: 'Denne betingelse accepterer strengen "20" ved implicit typekonvertering. Hvilken betingelse sammenligner talværdien uden implicit typekonvertering og accepterer stadig "20"?',
      },
      code: 'const input = "20";\n\nif (input == 20) {\n    console.log("Accepted");\n}',
      options: [
        { en: 'Number(input) === 20', da: 'Number(input) === 20' },
        { en: 'input == 20', da: 'input == 20' },
        { en: 'input === 20', da: 'input === 20' },
        { en: 'input === "20"', da: 'input === "20"' },
      ],
      answer: 0,
      explanation: {
        en: 'Number(input) converts explicitly and === compares the resulting number with 20. input == 20 also accepts "20" but relies on implicit coercion; input === 20 rejects the string, and input === "20" compares text instead of the numeric value.',
        da: 'Number(input) konverterer eksplicit, og === sammenligner det resulterende tal med 20. input == 20 accepterer også "20", men bruger implicit typekonvertering; input === 20 afviser strengen, og input === "20" sammenligner tekst i stedet for talværdien.',
      },
    }),
    b.multi({
      slug: 'equality-true-pairs-rewrite',
      section: 'Loose equality: `==` and `!=`',
      prompt: {
        en: 'Which of these comparisons are true? Select all that apply.',
        da: 'Hvilke af disse sammenligninger er sande? Vælg alle, der passer.',
      },
      options: [
        { en: '0 == ""', da: '0 == ""' },
        { en: 'null == 0', da: 'null == 0' },
        { en: '"1" == 1', da: '"1" == 1' },
        { en: 'NaN != NaN', da: 'NaN != NaN' },
        { en: 'Object.is(0, -0)', da: 'Object.is(0, -0)' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: '0 == "" and "1" == 1 convert operands and are true. NaN != NaN is true because NaN is unequal to itself. null == 0 is false, and Object.is(0, -0) is false because it distinguishes the signed zeros.',
        da: '0 == "" og "1" == 1 konverterer operander og er sande. NaN != NaN er sand, fordi NaN ikke er lig sig selv. null == 0 er falsk, og Object.is(0, -0) er falsk, fordi den skelner mellem de fortegnede nuller.',
      },
    }),
  ],
};
