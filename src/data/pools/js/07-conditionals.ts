import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.07-conditionals';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `if`, `else if`, and `else`
    b.output({
      slug: 'grade-chain',
      section: '`if`, `else if`, and `else`',
      code: 'const score = 75;\n\nif (score >= 90) {\n    console.log("Excellent");\n} else if (score >= 60) {\n    console.log("Passed");\n} else {\n    console.log("Not passed");\n}',
      options: ['Passed', 'Excellent', 'Excellent\nPassed', 'Not passed'],
      answer: 0,
      explanation: {
        en: 'Conditions are checked in order. 75 is not at least 90, but it is at least 60, so only the else if branch runs and logs Passed.',
        da: 'Betingelserne kontrolleres i rækkefølge. 75 er ikke mindst 90, men det er mindst 60, så kun else if-grenen kører og logger Passed.',
      },
    }),
    b.matrix({
      slug: 'branch-rules',
      section: '`if`, `else if`, and `else`',
      prompt: {
        en: 'Is each statement about an if-chain true or false?',
        da: 'Er hvert udsagn om en if-kæde sandt eller falsk?',
      },
      rows: [
        [{ en: 'Conditions are checked in order, and only the first matching branch runs.', da: 'Betingelserne kontrolleres i rækkefølge, og kun den første gren, der passer, kører.' }, 0],
        [{ en: 'The else block runs even when an earlier else if has matched.', da: 'else-blokken kører, selv når en tidligere else if har matchet.' }, 1],
        [{ en: 'The else block is optional.', da: 'else-blokken er valgfri.' }, 0],
        [{ en: 'For one value, two branches of the same if-chain can run.', da: 'For én værdi kan to grene i samme if-kæde køre.' }, 1],
      ],
      explanation: {
        en: 'Only the first matching branch runs; else runs only when no earlier condition is truthy, and it is optional to write.',
        da: 'Kun den første gren, der passer, kører; else kører kun, når ingen tidligere betingelse er truthy, og den er valgfri at skrive.',
      },
    }),
    b.typed({
      slug: 'else-if-keyword',
      section: '`if`, `else if`, and `else`',
      prompt: {
        en: 'Complete the missing keyword so the middle branch runs only when the first branch did not match and score is 80 or higher.',
        da: 'Udfyld det manglende nøgleord, så den midterste gren kun kører, når den første betingelse er falsk, og score er 80 eller derover.',
      },
      code: 'const score = 85;\n\nif (score >= 90) {\n    console.log("A");\n} {{answer}} (score >= 80) {\n    console.log("B");\n} else {\n    console.log("C");\n}',
      expected: 'else if',
      alternatives: ['else if'],
      codeCheck:
        'function grade(score) {\n  let out = "";\n  const realLog = console.log;\n  console.log = (message) => { out = message; };\n  if (score >= 90) {\n    console.log("A");\n  } {{answer}} (score >= 80) {\n    console.log("B");\n  } else {\n    console.log("C");\n  }\n  console.log = realLog;\n  return out;\n}\nif (grade(95) !== "A") throw new Error("95 should give A");\nif (grade(85) !== "B") throw new Error("85 should give B");\nif (grade(50) !== "C") throw new Error("50 should give C");',
      explanation: {
        en: '`else if` chains a new condition that is only tested when the previous branches did not match. `else if` is the correct spelling; `else` alone takes no condition.',
        da: '`else if` kæder en ny betingelse, som kun testes, når de foregående grene ikke matchede. `else if` er den korrekte stavning; `else` alene tager ingen betingelse.',
      },
    }),
    retire(b.single({
      slug: 'else-optional',
      section: '`if`, `else if`, and `else`',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const age = 15;\n\nif (age >= 18) {\n    console.log("Adult");\n}\n\nconsole.log("Done");',
      options: [
        { en: 'Only Done — the if did not match and there is no else.', da: 'Kun Done — if\'en matchede ikke, og der er ingen else.' },
        { en: 'Minor and Done — the else part runs anyway.', da: 'Minor og Done — else-delen kører alligevel.' },
        { en: 'Adult and Done — the if always runs.', da: 'Adult og Done — if\'en kører altid.' },
        { en: 'Nothing — the code stops with an error.', da: 'Intet — koden stopper med en fejl.' },
      ],
      answer: 0,
      explanation: {
        en: 'An else is optional. When the condition is false and there is no else, the if does nothing, and the program continues with Done.',
        da: 'En else er valgfri. Når betingelsen er falsk, og der ikke er en else, gør if\'en intet, og programmet fortsætter med Done.',
      },
    })),
    { ...b.bug({
      slug: 'branch-order-bug',
      section: '`if`, `else if`, and `else`',
      prompt: {
        en: 'The code should log Excellent for a score of 95, but it logs Passed. Mark the line with the bug.',
        da: 'Koden skal logge Excellent for en score på 95, men den logger Passed. Markér linjen med fejlen.',
      },
      code: 'const score = 95;\n\nif (score >= 60) {\n    console.log("Passed");\n} else if (score >= 60) {\n    console.log("Passed");\n} else {\n    console.log("Not passed");\n}',
      line: 3,
      explanation: {
        en: 'Only the first matching branch runs, so the broad score >= 60 catches 95 first. Check the highest threshold first: score >= 90 before score >= 60.',
        da: 'Kun den første gren, der passer, kører, så den brede score >= 60 fanger 95 først. Kontrollér den højeste grænse først: score >= 90 før score >= 60.',
      },
    }), retired: true },
    b.bug({
      slug: 'branch-order-excellent-threshold',
      section: '`if`, `else if`, and `else`',
      prompt: {
        en: 'Scores of at least 90 should log Excellent. Other scores of at least 60 should log Passed. This code logs Passed for 95. Mark the line that needs to change.',
        da: 'En score på mindst 90 skal udskrive Excellent. Andre scorer på mindst 60 skal udskrive Passed. Koden udskriver Passed for 95. Markér den linje, der skal ændres.',
      },
      code: 'const score = 95;\n\nif (score >= 100) {\n    console.log("Excellent");\n} else if (score >= 60) {\n    console.log("Passed");\n} else {\n    console.log("Not passed");\n}',
      line: 3,
      explanation: {
        en: 'Use score >= 90 in the first condition. It matches 95, so the Excellent branch runs and the later branches are skipped.',
        da: 'Brug score >= 90 i den første betingelse. Den er sand for 95, så Excellent-grenen kører, og resten af kæden springes over.',
      },
    }),

    // Truthiness
    b.output({
      slug: 'truthy-zero-variants',
      section: 'Truthiness',
      code: 'console.log(Boolean("0"));\nconsole.log(Boolean(-0));\nconsole.log(Boolean(0n));',
      options: ['true\nfalse\nfalse', 'false\nfalse\nfalse', 'true\ntrue\ntrue', 'false\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: '"0" is a nonempty string, so it is truthy. -0 and the bigint 0n are on the falsy list, so both convert to false.',
        da: '"0" er en ikke-tom streng, så den er truthy. -0 og bigint\'en 0n står på falsy-listen, så begge konverterer til false.',
      },
    }),
    retire(b.single({
      slug: 'which-value-falsy',
      section: 'Truthiness',
      prompt: {
        en: 'Which of these values is falsy?',
        da: 'Hvilken af disse værdier er falsy?',
      },
      options: [
        { en: '0', da: '0' },
        { en: '"0"', da: '"0"' },
        { en: '[]', da: '[]' },
        { en: '{}', da: '{}' },
      ],
      answer: 0,
      explanation: {
        en: 'The number 0 is falsy. The string "0", an empty array and an empty object are ordinary values not on the falsy list, so they are truthy.',
        da: 'Tallet 0 er falsy. Strengen "0", et tomt array og et tomt objekt er almindelige værdier, der ikke står på falsy-listen, så de er truthy.',
      },
    })),
    retire(b.matrix({
      slug: 'truthy-falsy-table',
      section: 'Truthiness',
      prompt: {
        en: 'Sort each value: is it truthy or falsy?',
        da: 'Sortér hver værdi: er den truthy eller falsy?',
      },
      rows: [
        [{ en: '0', da: '0' }, 1],
        [{ en: '"" (empty string)', da: '"" (tom streng)' }, 1],
        [{ en: '{}', da: '{}' }, 0],
        [{ en: '" " (a string with one space)', da: '" " (en streng med ét mellemrum)' }, 0],
        [{ en: 'null', da: 'null' }, 1],
      ],
      columns: [
        { en: 'Truthy', da: 'Truthy' },
        { en: 'Falsy', da: 'Falsy' },
      ],
      explanation: {
        en: 'The falsy values are false, 0, -0, 0n, "", null, undefined and NaN. An empty object and a nonempty string such as " " are truthy.',
        da: 'De falsy værdier er false, 0, -0, 0n, "", null, undefined og NaN. Et tomt objekt og en ikke-tom streng som " " er truthy.',
      },
    })),
    b.typed({
      slug: 'empty-array-condition',
      section: 'Truthiness',
      prompt: {
        en: 'Complete the condition so the message is logged when the array is empty, and not when it contains elements.',
        da: 'Udfyld betingelsen, så beskeden logges, når arrayet er tomt, og ikke, når det indeholder elementer.',
      },
      code: 'const items = [];\n\nif ({{answer}}) {\n    console.log("The list is empty");\n}',
      expected: 'items.length === 0',
      alternatives: ['items.length == 0', '!items.length', 'items.length < 1'],
      codeCheck:
        'function isEmpty(list) {\n  const items = list;\n  let logged = false;\n  const realLog = console.log;\n  console.log = () => { logged = true; };\n  if ({{answer}}) {\n    console.log("The list is empty");\n  }\n  console.log = realLog;\n  return logged;\n}\nif (isEmpty([]) !== true) throw new Error("[] should log");\nif (isEmpty(["pen"]) !== false) throw new Error("[pen] should not log");',
      explanation: {
        en: 'An empty array is truthy, so testing the array itself cannot find emptiness. Its length can: 0 means no elements.',
        da: 'Et tomt array er truthy, så at teste arrayet selv kan ikke finde tomhed. Dets længde kan: 0 betyder ingen elementer.',
      },
    }),

    // Logical operators
    b.output({
      slug: 'and-or-not',
      section: 'Logical operators',
      code: 'const age = 20;\nconst hasTicket = true;\n\nconsole.log(age >= 18 && hasTicket);\nconsole.log(age < 18 || hasTicket);\nconsole.log(!hasTicket);',
      options: ['true\ntrue\nfalse', 'true\nfalse\nfalse', 'false\ntrue\ntrue', 'true\ntrue\ntrue'],
      answer: 0,
      explanation: {
        en: 'Here the operands are booleans. true && true gives true, false || true gives true, and !true gives false.',
        da: 'Her er operanderne booleske værdier. true && true giver true, false || true giver true, og !true giver false.',
      },
    }),
    retire(b.single({
      slug: 'or-returns-operand',
      section: 'Logical operators',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'console.log("" || "Guest");',
      options: [
        { en: 'Guest — || returns the first truthy operand, not necessarily a boolean.', da: 'Guest — || returnerer den første truthy operand, ikke nødvendigvis en boolesk værdi.' },
        { en: 'true — || always gives a boolean.', da: 'true — || giver altid en boolesk værdi.' },
        { en: 'false — the empty string is falsy.', da: 'false — den tomme streng er falsy.' },
        { en: 'An empty string — || returns its first operand.', da: 'En tom streng — || returnerer sin første operand.' },
      ],
      answer: 0,
      explanation: {
        en: '|| stops at the first truthy operand and returns it. "" is falsy, so the result is "Guest". If none is truthy, || returns the last operand. The result is an operand value, not necessarily a boolean, so it can be true or false when that is the chosen operand.',
        da: '|| stopper ved den første truthy operand og returnerer den. "" er falsy, så resultatet er "Guest". Hvis ingen er truthy, returnerer || den sidste operand. Resultatet er en operandværdi, ikke nødvendigvis en boolesk værdi, så det kan være true eller false, når det er den valgte operand.',
      },
    })),
    b.output({
      slug: 'nullish-versus-or',
      section: 'Logical operators',
      code: 'const count = 0;\n\nconsole.log(count ?? 10);\nconsole.log(count || 10);',
      options: ['0\n10', '10\n10', '0\n0', 'null\n10'],
      answer: 0,
      explanation: {
        en: '?? supplies a fallback only for null or undefined, so 0 is kept. || falls back for every falsy value, so it gives 10.',
        da: '?? giver en standardværdi kun for null eller undefined, så 0 beholdes. || falder tilbage for alle falsy værdier, så den giver 10.',
      },
    }),
    b.single({
      slug: 'nullish-needs-parentheses',
      section: 'Logical operators',
      prompt: {
        en: 'What happens when this line runs?',
        da: 'Hvad sker der, når denne linje kører?',
      },
      code: 'console.log(0 ?? 10 || 20);',
      options: [
        { en: 'An error: ?? may not be combined with || without parentheses.', da: 'En fejl: ?? må ikke kombineres med || uden parenteser.' },
        { en: 'It logs 0.', da: 'Den logger 0.' },
        { en: 'It logs 10.', da: 'Den logger 10.' },
        { en: 'It logs 20.', da: 'Den logger 20.' },
      ],
      answer: 0,
      explanation: {
        en: 'JavaScript requires parentheses when you mix ?? with && or ||. Without them the code raises a SyntaxError before console.log runs.',
        da: 'JavaScript kræver parenteser, når du blander ?? med && eller ||. Uden dem giver koden en SyntaxError, før console.log kører.',
      },
    }),

    b.match({
      slug: 'logical-operand-values',
      section: 'Logical operators',
      prompt: {
        en: 'Match each expression to the value it returns.',
        da: 'Match hvert udtryk med den værdi, det returnerer.',
      },
      pairs: [
        [{ code: '"" && "Ready"' }, { en: '"" (the empty string)', da: '"" (den tomme streng)' }],
        [{ code: '"Alex" && "Ready"' }, { en: '"Ready"', da: '"Ready"' }],
        [{ code: '0 || "Guest"' }, { en: '"Guest"', da: '"Guest"' }],
        [{ code: '"Alex" || "Guest"' }, { en: '"Alex"', da: '"Alex"' }],
      ],
      explanation: {
        en: '&& stops at the first falsy operand and returns it; if both are truthy, it returns the last operand. || stops at the first truthy operand and returns it; if both are falsy, it returns the last. The result is an operand, not necessarily a boolean.',
        da: '&& stopper ved den første falsy operand og returnerer den; er begge truthy, returnerer den den sidste operand. || stopper ved den første truthy operand og returnerer den; er begge falsy, returnerer den den sidste. Resultatet er en operand, ikke nødvendigvis en boolesk værdi.',
      },
    }),

    // `switch`
    b.output({
      slug: 'weekend-grouping',
      section: '`switch`',
      code: 'const day = "Saturday";\n\nswitch (day) {\n    case "Saturday":\n    case "Sunday":\n        console.log("Weekend");\n        break;\n    default:\n        console.log("Weekday");\n}',
      options: ['Weekend', 'Weekday', 'Weekend\nWeekday', 'Saturday\nSunday\nWeekend'],
      answer: 0,
      explanation: {
        en: 'The two cases deliberately share one result: day matches "Saturday", so Weekend is logged once, and break stops the switch.',
        da: 'De to cases deler bevidst ét resultat: day matcher "Saturday", så Weekend logges én gang, og break stopper switch\'en.',
      },
    }),
    b.output({
      slug: 'fall-through',
      section: '`switch`',
      code: 'const level = 1;\n\nswitch (level) {\n    case 1:\n        console.log("One");\n    case 2:\n        console.log("Two");\n        break;\n    case 3:\n        console.log("Three");\n        break;\n}',
      options: ['One\nTwo', 'One', 'One\nTwo\nThree', 'Two'],
      answer: 0,
      explanation: {
        en: 'Without break, execution continues into the following case: case 1 logs One and falls through to case 2, which logs Two before its break stops the switch.',
        da: 'Uden break fortsætter udførelsen ind i den følgende case: case 1 logger One og falder videre til case 2, som logger Two, før dens break stopper switch\'en.',
      },
    }),
    retire(b.single({
      slug: 'case-strict-equality',
      section: '`switch`',
      prompt: {
        en: 'value holds the text "1". What is logged?',
        da: 'value indeholder teksten "1". Hvad bliver logget?',
      },
      code: 'const value = "1";\n\nswitch (value) {\n    case 1:\n        console.log("Number one");\n        break;\n    default:\n        console.log("Not matched");\n}',
      options: [
        { en: 'Not matched — cases compare with strict equality, and "1" is not 1.', da: 'Not matched — cases bruger streng sammenligning, og "1" er ikke 1.' },
        { en: 'Number one — the value 1 matches case 1.', da: 'Number one — værdien 1 matcher case 1.' },
        { en: 'Number one and then Not matched.', da: 'Number one og derefter Not matched.' },
        { en: 'An error, because a string cannot switch.', da: 'En fejl, fordi en streng ikke kan switch\'es.' },
      ],
      answer: 0,
      explanation: {
        en: 'Switch cases use strict equality, so the string "1" does not match the number 1; no case matches and default runs.',
        da: 'Switch-cases bruger streng sammenligning, så strengen "1" matcher ikke tallet 1; ingen case matcher, og default kører.',
      },
    })),
    b.typed({
      slug: 'case-label',
      section: '`switch`',
      prompt: {
        en: 'Complete the case label so the switch matches the fruit banana.',
        da: 'Udfyld case-mærket, så switch\'en matcher frugten banana.',
      },
      code: 'const fruit = "banana";\n\nswitch (fruit) {\n    {{answer}}:\n        console.log("Yellow");\n        break;\n    default:\n        console.log("Other");\n}',
      expected: 'case "banana"',
      alternatives: ["case 'banana'"],
      codeCheck:
        'function colour(f) {\n  const fruit = f;\n  let out = "";\n  const realLog = console.log;\n  console.log = (message) => { out = message; };\n  switch (fruit) {\n    {{answer}}:\n      console.log("Yellow");\n      break;\n    default:\n      console.log("Other");\n  }\n  console.log = realLog;\n  return out;\n}\nif (colour("banana") !== "Yellow") throw new Error("banana should give Yellow");\nif (colour("apple") !== "Other") throw new Error("apple should give Other");',
      explanation: {
        en: 'A case label starts with the keyword case followed by the value to compare with, here the string "banana".',
        da: 'Et case-mærke starter med nøgleordet case efterfulgt af værdien, der skal sammenlignes med, her strengen "banana".',
      },
    }),

    // Ternary operator
    b.output({
      slug: 'ternary-age-label',
      section: 'Ternary operator',
      code: 'const age = 16;\nconst label = age >= 18 ? "Adult" : "Minor";\n\nconsole.log(label);',
      options: ['Minor', 'Adult', 'Adult\nMinor', '16'],
      answer: 0,
      explanation: {
        en: 'The condition age >= 18 is false for 16, so the expression selects the value after the colon: "Minor".',
        da: 'Betingelsen age >= 18 er falsk for 16, så udtrykket vælger værdien efter kolonet: "Minor".',
      },
    }),
    b.typed({
      slug: 'write-ternary',
      section: 'Ternary operator',
      prompt: {
        en: 'Write the conditional expression: when temperature is 18 or higher the label is "Warm", otherwise "Cool".',
        da: 'Skriv det betingede udtryk: når temperature er 18 eller derover, er label\'en "Warm", ellers "Cool".',
      },
      code: 'const temperature = 18;\nconst label = {{answer}};\n\nconsole.log(label);',
      expected: 'temperature >= 18 ? "Warm" : "Cool"',
      alternatives: ["temperature >= 18 ? 'Warm' : 'Cool'", '(temperature >= 18) ? "Warm" : "Cool"'],
      codeCheck:
        'function labelFor(t) {\n  const temperature = t;\n  const label = {{answer}};\n  return label;\n}\nif (labelFor(20) !== "Warm") throw new Error("20 should be Warm");\nif (labelFor(18) !== "Warm") throw new Error("18 should be Warm");\nif (labelFor(17) !== "Cool") throw new Error("17 should be Cool");',
      explanation: {
        en: 'A ternary has the shape condition ? whenTrue : whenFalse and selects a value. The boundary counts: 18 itself is Warm.',
        da: 'En ternary har formen betingelse ? nårSandt : nårFalsk og vælger en værdi. Grænsen tæller med: 18 selv er Warm.',
      },
    }),
    retire(b.single({
      slug: 'ternary-or-if',
      section: 'Ternary operator',
      prompt: {
        en: 'One branch must run five different statements. Which construction fits best?',
        da: 'Én gren skal køre fem forskellige sætninger. Hvilken konstruktion passer bedst?',
      },
      options: [
        { en: 'An if statement — if supports longer branches.', da: 'En if-sætning — if understøtter længere grene.' },
        { en: 'A ternary operator, nested five times.', da: 'En ternary-operator, indlejret fem gange.' },
        { en: 'Optional chaining, such as user?.name.', da: 'Optional chaining, som user?.name.' },
        { en: 'A switch without break statements.', da: 'En switch uden break-sætninger.' },
      ],
      answer: 0,
      explanation: {
        en: 'The ternary selects between two values, one per side. For several statements in a branch, if is the right tool; optional chaining is for missing objects, not branches.',
        da: 'Ternary\'en vælger mellem to værdier, én på hver side. Til flere sætninger i en gren er if det rigtige værktøj; optional chaining er til manglende objekter, ikke grene.',
      },
    })),
    b.output({
      slug: 'case-strict-equality-plain',
      section: '`switch`',
      code: 'const value = "1";\n\nswitch (value) {\n    case 1:\n        console.log("Number one");\n        break;\n    default:\n        console.log("Not matched");\n}',
      options: ['Not matched', 'Number one', 'Number one\nNot matched', 'An error'],
      answer: 0,
      explanation: {
        en: 'Switch cases use strict equality, so the string "1" does not match the number 1. No case matches and default runs, logging Not matched.',
        da: 'Switch-cases bruger streng sammenligning, så strengen "1" matcher ikke tallet 1. Ingen case matcher, og default kører og logger Not matched.',
      },
    }),
  ],
};
