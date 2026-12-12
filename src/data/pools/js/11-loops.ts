import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.11-loops';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `for`
    b.output({
      slug: 'for-countdown',
      section: '`for`',
      code: 'for (let i = 6; i >= 0; i -= 2) {\n    console.log(i);\n}',
      options: ['6\n4\n2\n0', '6\n4\n2', '6\n5\n4\n3\n2\n1\n0', '0\n2\n4\n6'],
      answer: 0,
      explanation: {
        en: '`i` starts at `6` and drops by `2` after every pass. The condition `i >= 0` is true for `6`, `4`, `2` and `0`, and false for `-2`, so the loop stops there.',
        da: '`i` starter på `6` og falder med `2` efter hvert gennemløb. Betingelsen `i >= 0` er sand for `6`, `4`, `2` og `0`, og falsk for `-2`, så løkken stopper der.',
      },
    }),
    b.typed({
      slug: 'for-step',
      section: '`for`',
      prompt: {
        en: 'Complete the update so the loop logs every third number from 3 to 12: 3, 6, 9, 12.',
        da: 'Udfyld opdateringen, så løkken logger hvert tredje tal fra 3 til 12: 3, 6, 9, 12.',
      },
      code: 'for (let i = 3; i <= 12; {{answer}}) {\n    console.log(i);\n}',
      expected: 'i += 3',
      alternatives: ['i = i + 3'],
      codeCheck:
        'const logged = [];\nlet guard = 0;\nfor (let i = 3; i <= 12; {{answer}}) {\n    logged.push(i);\n    guard += 1;\n    if (guard > 20) throw new Error("too many iterations");\n}\nif (logged.join(",") !== "3,6,9,12") throw new Error("must be 3, 6, 9, 12, got " + logged);',
      explanation: {
        en: 'The update runs after each pass through the body. i += 3 moves i three steps up, so after 12 the condition i <= 12 becomes false and the loop stops.',
        da: 'Opdateringen kører efter hvert gennemløb af kroppen. i += 3 øger i med 3 hver gang, så efter 12 bliver betingelsen i <= 12 falsk, og løkken stopper.',
      },
    }),
    b.single({
      slug: 'for-scoped-i',
      section: '`for`',
      prompt: {
        en: 'What happens when the last line runs?',
        da: 'Hvad sker der, når den sidste linje kører?',
      },
      code: 'for (let i = 0; i < 2; i++) {\n    console.log("tick");\n}\nconsole.log(i);',
      options: [
        { en: 'It throws an error: i does not exist outside the loop', da: 'Den kaster en fejl: i findes ikke uden for løkken' },
        { en: 'It logs 2', da: 'Den logger 2' },
        { en: 'It logs 1', da: 'Den logger 1' },
        { en: 'It logs undefined', da: 'Den logger undefined' },
      ],
      answer: 0,
      explanation: {
        en: 'let i is scoped to the loop. The last line is outside that scope, so reading i raises a ReferenceError.',
        da: 'let i hører til løkkens scope. Den sidste linje er uden for det scope, så læsning af i giver en ReferenceError.',
      },
    }),
    b.match({
      slug: 'for-parts',
      section: '`for`',
      prompt: {
        en: 'Match each part of `for (let i = 0; i < 3; i++)` to when it runs.',
        da: 'Match hver del af `for (let i = 0; i < 3; i++)` med, hvornår den kører.',
      },
      pairs: [
        [{ code: 'let i = 0' }, { en: 'Once, before the loop starts', da: 'Én gang, før løkken starter' }],
        [{ code: 'i < 3' }, { en: 'Before every iteration', da: 'Før hver iteration' }],
        [{ code: 'i++' }, { en: 'After the body, before the next check', da: 'Efter kroppen, før næste kontrol' }],
        [{ code: 'console.log(i)' }, { en: 'Inside the body, once per iteration', da: 'Inde i kroppen, én gang pr. iteration' }],
      ],
      explanation: {
        en: 'The initialization runs once, the condition is checked before the body can run, including the final check that fails and ends the loop, and the update runs after each pass through the body.',
        da: 'Initialiseringen kører én gang, betingelsen kontrolleres, før løkkens krop kan køre, inklusive den sidste kontrol, der fejler og afslutter løkken, og opdateringen kører efter hvert gennemløb af løkkens krop.',
      },
    }),

    // `while`
    b.output({
      slug: 'while-countdown',
      section: '`while`',
      code: 'let remaining = 3;\n\nwhile (remaining > 0) {\n    console.log(remaining);\n    remaining--;\n}',
      options: ['3\n2\n1', '3\n2\n1\n0', '2\n1\n0', '1\n2\n3'],
      answer: 0,
      explanation: {
        en: 'The condition is checked before the body, so 0 is never logged: when remaining is 0, the loop stops without another pass.',
        da: 'Betingelsen kontrolleres før kroppen, så 0 bliver aldrig logget: når remaining er 0, stopper løkken uden et gennemløb mere.',
      },
    }),
    b.single({
      slug: 'while-zero-passes',
      section: '`while`',
      prompt: {
        en: 'How many times does the body run?',
        da: 'Hvor mange gange kører kroppen?',
      },
      code: 'let balance = 0;\n\nwhile (balance > 0) {\n    balance -= 10;\n}\nconsole.log("done");',
      options: [
        { en: '0 — the condition is false from the start', da: '0 — betingelsen er falsk fra starten' },
        { en: '1', da: '1' },
        { en: 'Until balance is negative', da: 'Indtil balance er negativ' },
        { en: 'It never ends', da: 'Den stopper aldrig' },
      ],
      answer: 0,
      explanation: {
        en: 'A while loop checks the condition before the body, so with balance at 0 the body never runs.',
        da: 'En while-løkke kontrollerer betingelsen før kroppen, så med balance på 0 kører kroppen aldrig.',
      },
    }),
    b.bug({
      slug: 'while-wrong-direction',
      section: '`while`',
      prompt: {
        en: 'The loop should count down from 3 to 1 and then stop, but it never terminates. Mark the line with the bug.',
        da: 'Løkken skal tælle ned fra 3 til 1 og derefter stoppe, men den stopper aldrig. Markér linjen med fejlen.',
      },
      code: 'let remaining = 3;\nwhile (remaining > 0) {\n    console.log(remaining);\n    remaining++;\n}',
      line: 4,
      explanation: {
        en: 'remaining++ increases the value, so remaining > 0 stays true forever. Counting down needs remaining--.',
        da: 'remaining++ gør værdien større, så remaining > 0 forbliver sandt for altid. Nedtælling kræver remaining--.',
      },
    }),
    { ...b.matrix({
      slug: 'while-facts',
      section: '`while`',
      prompt: {
        en: 'Consider a synchronous while loop on the browser’s main thread. Its condition only reads values. Is each statement true or false?',
        da: 'Se på en synkron while-løkke på browserens hovedtråd. Betingelsen læser kun værdier. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: "A while loop's body can run zero times.", da: 'En while-løkkes krop kan køre nul gange.' }, 0],
        [{ en: 'The condition is checked before each iteration.', da: 'Betingelsen kontrolleres før hver iteration.' }, 0],
        [{ en: 'Something in the body must eventually make the condition falsy, or the loop must exit another way.', da: 'Noget i kroppen skal til sidst gøre betingelsen falsk, eller løkken skal forlades på en anden måde.' }, 0],
        [{ en: 'An endless synchronous loop keeps the page responsive.', da: 'En uendelig synkron løkke holder siden responsiv.' }, 1],
        [{ en: 'The condition is checked after the body.', da: 'Betingelsen kontrolleres efter kroppen.' }, 1],
      ],
      explanation: {
        en: 'while checks first, so the body can be skipped entirely, and the loop only ends when the condition turns falsy or the body exits the loop. An endless synchronous loop freezes the page; checking after the body is what do...while does.',
        da: 'while kontrollerer først, så kroppen kan blive sprunget helt over, og løkken slutter først, når betingelsen bliver falsk, eller kroppen forlader løkken. En uendelig synkron løkke fryser siden; at kontrollere efter kroppen er, hvad do...while gør.',
      },
    }), retired: true },
    b.multi({
      slug: 'while-facts.v2',
      section: '`while`',
      prompt: {
        en: 'Which statements are true? Select all that apply.',
        da: 'Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: 'let attempts = 0;\nwhile (attempts < 3) {\n    attempts++;\n}\nconsole.log(attempts);',
      options: [
        { en: 'The body runs three times.', da: 'Kroppen kører tre gange.' },
        { en: 'The condition is checked before the first iteration.', da: 'Betingelsen kontrolleres før den første iteration.' },
        { en: 'An endless synchronous loop keeps the page responsive.', da: 'En uendelig synkron løkke holder siden responsiv.' },
        { en: 'do...while checks the condition after the body.', da: 'do...while kontrollerer betingelsen efter kroppen.' },
        { en: 'If the body never changed attempts, the loop would end.', da: 'Hvis kroppen aldrig ændrede attempts, ville løkken slutte.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'attempts starts at 0 and is incremented before each condition check, so the body runs for 0, 1, and 2; then 3 < 3 is false and the loop ends with attempts at 3. A synchronous endless loop blocks the page, and do...while checks after the body.',
        da: 'attempts starter på 0 og øges før hver betingelseskontrol, så kroppen kører for 0, 1 og 2; derefter er 3 < 3 falsk, og løkken slutter med attempts på 3. En synkron uendelig løkke blokerer siden, og do...while kontrollerer efter kroppen.',
      },
    }),

    // `do...while`
    b.output({
      slug: 'do-while-once',
      section: '`do...while`',
      code: 'let count = 0;\n\ndo {\n    console.log(count);\n    count++;\n} while (count < 0);',
      options: ['0', '(nothing is logged)', '1', '0\n1'],
      answer: 0,
      explanation: {
        en: 'The body runs first and logs 0. Only then is the condition checked: count is 1, so 1 < 0 is false and the loop ends.',
        da: 'Kroppen kører først og logger 0. Først derefter kontrolleres betingelsen: count er 1, så 1 < 0 er falsk, og løkken slutter.',
      },
    }),
    b.single({
      slug: 'do-while-menu',
      section: '`do...while`',
      prompt: {
        en: 'A menu must be shown at least once and then repeat until the user chooses Quit. Which loop fits best?',
        da: 'En menu skal vises mindst én gang og derefter gentages, indtil brugeren vælger Quit. Hvilken løkke passer bedst?',
      },
      options: [
        { en: 'do...while', da: 'do...while' },
        { en: 'while', da: 'while' },
        { en: 'for...of', da: 'for...of' },
        { en: 'for', da: 'for' },
      ],
      answer: 0,
      explanation: {
        en: 'do...while checks its condition after the body, so the menu shows once even if the user quits at once.',
        da: 'do...while kontrollerer sin betingelse efter kroppen, så menuen vises én gang, selvom brugeren straks vælger quit.',
      },
    }),

    // `for...of`
    b.output({
      slug: 'for-of-sum',
      section: '`for...of`',
      code: 'const prices = [10, 20, 30];\nlet total = 0;\n\nfor (const price of prices) {\n    total += price;\n}\n\nconsole.log(total);',
      options: ['60', '30', '10\n20\n30', 'undefined'],
      answer: 0,
      explanation: {
        en: 'for...of gives the values, so price is 10, then 20, then 30, and total ends at 60.',
        da: 'for...of giver værdierne, så price er 10, derefter 20, derefter 30, og total ender på 60.',
      },
    }),
    b.output({
      slug: 'for-of-string',
      section: '`for...of`',
      code: 'for (const letter of "ab") {\n    console.log(letter);\n}',
      options: ['a\nb', '0\n1', 'ab', 'a, b'],
      answer: 0,
      explanation: {
        en: 'Strings are iterable, so for...of reads the characters a and b — not their indexes.',
        da: 'Strenge kan itereres, så for...of læser tegnene a og b — ikke deres indekser.',
      },
    }),
    b.single({
      slug: 'for-of-object',
      section: '`for...of`',
      prompt: {
        en: 'What happens here?',
        da: 'Hvad sker der her?',
      },
      code: 'const user = { name: "Alex" };\n\nfor (const value of user) {\n    console.log(value);\n}',
      options: [
        { en: 'It throws an error: a plain object is not iterable', da: 'Den kaster en fejl: et almindeligt objekt er ikke iterabelt' },
        { en: 'It logs the values', da: 'Den logger værdierne' },
        { en: 'It logs the keys', da: 'Den logger nøglerne' },
        { en: 'It logs nothing', da: 'Den logger intet' },
      ],
      answer: 0,
      explanation: {
        en: 'for...of needs an iterable such as an array or a string. A plain object is not, so use for...in or Object.entries() instead.',
        da: 'for...of kræver noget iterabelt som et array eller en streng. Et almindeligt objekt er det ikke, så brug for...in eller Object.entries() i stedet.',
      },
    }),

    // `for...in`
    b.output({
      slug: 'for-in-own-keys',
      section: '`for...in`',
      code: 'const person = { name: "Alex", age: 20 };\n\nfor (const key in person) {\n    if (Object.hasOwn(person, key)) {\n        console.log(`${key}: ${person[key]}`);\n    }\n}',
      options: [
        'name: Alex\nage: 20',
        'Alex\n20',
        'name\nage',
        'name: Alex\nage: 20\ntoString: function',
      ],
      answer: 0,
      explanation: {
        en: 'for...in walks the keys name and age, and the hasOwn check keeps only own properties, so both lines print with their values.',
        da: 'for...in løber nøglerne name og age igennem, og hasOwn-kontrollen beholder kun egne egenskaber, så begge linjer udskrives med deres værdier.',
      },
    }),
    b.single({
      slug: 'for-in-array-keys',
      section: '`for...in`',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'for (const key in ["x", "y"]) {\n    console.log(key);\n}',
      options: [
        { en: '0 and 1, as strings', da: '0 og 1, som strenge' },
        { en: 'x and y', da: 'x og y' },
        { en: 'The indexes and the values', da: 'Indekserne og værdierne' },
        { en: '0, 1, and length', da: '0, 1 og length' },
      ],
      answer: 0,
      explanation: {
        en: 'For this array, for...in visits the property keys "0" and "1". It can also visit other enumerable string keys if present. Use for...of to read the values.',
        da: 'For dette array gennemløber for...in egenskabsnøglerne "0" og "1". Den kan også gennemløbe andre opregnelige strengnøgler, hvis de findes. Brug for...of til at læse værdierne.',
      },
    }),
    b.single({
      slug: 'for-in-has-own',
      section: '`for...in`',
      prompt: {
        en: "`for...in` also visits inherited enumerable properties. Which line inside the loop keeps only the object's own properties?",
        da: '`for...in` besøger også nedarvede egenskaber, der kan opregnes. Hvilken linje i løkken beholder kun objektets egne egenskaber?',
      },
      options: [
        { en: 'if (Object.hasOwn(person, key))', da: 'if (Object.hasOwn(person, key))' },
        { en: 'if (person[key] !== undefined)', da: 'if (person[key] !== undefined)' },
        { en: 'if (key in person)', da: 'if (key in person)' },
        { en: 'if (typeof key === "string")', da: 'if (typeof key === "string")' },
      ],
      answer: 0,
      explanation: {
        en: 'Object.hasOwn(person, key) is true only for properties the object itself has. key in person is also true for inherited ones, and person[key] !== undefined confuses a missing property with one holding undefined.',
        da: 'Object.hasOwn(person, key) er kun sandt for egenskaber, objektet selv har. key in person er også sandt for nedarvede, og person[key] !== undefined forveksler en manglende egenskab med en, der indeholder undefined.',
      },
    }),
    { ...b.match({
      slug: 'choose-the-loop',
      section: '`for...in`',
      prompt: {
        en: 'Assume the object contains only enumerable own string keys. Match each job to the construct that fits it.',
        da: 'Antag, at objektet kun indeholder opregnelige egne strengnøgler. Match hver opgave med den konstruktion, der passer til den.',
      },
      pairs: [
        [{ en: 'Count down from 10 to 1', da: 'Tælle ned fra 10 til 1' }, { en: 'a for loop with a counter', da: 'en for-løkke med en tæller' }],
        [{ en: 'Add up the values in an array', da: 'Lægge værdierne i et array sammen' }, { en: 'for...of', da: 'for...of' }],
        [{ en: "Visit each own key of an object", da: 'Besøge hver af et objekts egne nøgler' }, { en: 'for...in with Object.hasOwn(person, key)', da: 'for...in med Object.hasOwn(person, key)' }],
        [{ en: 'Read each own key and value of an object', da: 'Læse hver af et objekts egne nøgler og værdier' }, { en: 'Object.entries()', da: 'Object.entries()' }],
      ],
      explanation: {
        en: 'for is for a counted number of passes, for...of walks an iterable\'s values, for...in walks keys (check hasOwn), and Object.entries() gives own key/value pairs.',
        da: 'for bruges til et bestemt antal gennemløb, for...of gennemløber værdierne i en iterable, for...in løber nøglerne igennem (kontrollér hasOwn), og Object.entries() giver egne nøgle-/værdipar.',
      },
    }), retired: true },
    b.match({
      slug: 'choose-the-loop.v2',
      section: '`for...in`',
      prompt: {
        en: 'Match each JavaScript snippet to the lines it logs, in order. Treat each snippet as a separate program.',
        da: 'Match hvert JavaScript-eksempel med de linjer, det udskriver, i den rigtige rækkefølge. Betragt hvert eksempel som et selvstændigt program.',
      },
      pairs: [
        [
          { code: 'for (let i = 3; i > 0; i--) {\n    console.log(i);\n}' },
          { en: '`3`, then `2`, then `1`', da: '`3`, derefter `2` og `1`' },
        ],
        [
          { code: 'for (const price of [8, 5]) {\n    console.log(price);\n}' },
          { en: '`8`, then `5`', da: '`8`, derefter `5`' },
        ],
        [
          { code: 'const stock = { pens: 8, pads: 5 };\nfor (const key in stock) {\n    if (Object.hasOwn(stock, key)) console.log(key);\n}' },
          { en: '`pens`, then `pads`', da: '`pens`, derefter `pads`' },
        ],
        [
          { code: 'const stock = { pens: 8, pads: 5 };\nfor (const [key, value] of Object.entries(stock)) {\n    console.log(`${key}: ${value}`);\n}' },
          { en: '`pens: 8`, then `pads: 5`', da: '`pens: 8`, derefter `pads: 5`' },
        ],
      ],
      explanation: {
        en: 'The counter starts at 3 and stops before 0. `for...of` reads the array values 8 and 5. The third snippet logs the object’s own keys, `pens` and `pads`. `Object.entries(stock)` gives each key together with its value, so the last snippet can log both.',
        da: 'Tælleren starter ved 3 og stopper før 0. `for...of` læser værdierne 8 og 5 fra arrayet. Det tredje eksempel udskriver objektets egne nøgler, `pens` og `pads`. `Object.entries(stock)` giver hver nøgle sammen med dens værdi, så det sidste eksempel kan udskrive begge dele.',
      },
    }),

    // `break` and `continue`
    b.output({
      slug: 'break-continue-trace',
      section: '`break` and `continue`',
      code: 'for (let i = 1; i <= 6; i++) {\n    if (i === 2) continue;\n    if (i === 5) break;\n    console.log(i);\n}',
      options: ['1\n3\n4', '1\n2\n3\n4', '1\n3\n4\n6', '2\n3\n4'],
      answer: 0,
      explanation: {
        en: '2 is skipped by continue, 5 triggers break, and 6 is never reached. The update still runs after continue, so the loop moves on to 3.',
        da: '2 springes over af continue, 5 udløser break, og 6 nås aldrig. Opdateringen kører alligevel efter continue, så løkken går videre til 3.',
      },
    }),
    { ...b.single({
      slug: 'continue-update-runs',
      section: '`break` and `continue`',
      prompt: {
        en: 'In a for loop, what happens to the update expression after continue runs?',
        da: 'I en for-løkke, hvad sker der med opdateringen, efter continue er kørt?',
      },
      options: [
        { en: 'It still runs before the next condition check', da: 'Den kører alligevel, før betingelsen kontrolleres næste gang' },
        { en: 'It is skipped, which can make the loop endless', da: 'Den springes over, hvilket kan gøre løkken uendelig' },
        { en: 'It runs only if the condition is true', da: 'Den kører kun, hvis betingelsen er sand' },
        { en: 'continue also ends the loop', da: 'continue afslutter også løkken' },
      ],
      answer: 0,
      explanation: {
        en: 'continue skips the rest of the body and jumps to the next iteration; in a for loop the update still runs, so i keeps moving.',
        da: 'continue springer resten af kroppen over og springer til næste iteration; i en for-løkke kører opdateringen alligevel, så i bliver ved med at flytte sig.',
      },
    }), retired: true },
    b.typed({
      slug: 'break-on-found',
      section: '`break` and `continue`',
      prompt: {
        en: 'Complete the loop so it stops at the first reading over 10. Write the single statement that leaves the loop.',
        da: 'Udfyld løkken, så den stopper ved den første måling over 10. Skriv den ene sætning, der forlader løkken.',
      },
      code: 'const readings = [12, 7, 30];\nlet firstOverTen = null;\n\nfor (const reading of readings) {\n    if (reading > 10) {\n        firstOverTen = reading;\n        {{answer}}\n    }\n}',
      expected: 'break;',
      alternatives: ['break'],
      codeCheck:
        'const readings = [12, 7, 30];\nlet firstOverTen = null;\n\nfor (const reading of readings) {\n    if (reading > 10) {\n        firstOverTen = reading;\n        {{answer}}\n    }\n}\nif (firstOverTen !== 12) throw new Error("must keep the first reading over 10, got " + firstOverTen);',
      explanation: {
        en: 'break exits the nearest loop at once, so the readings after 12 are never visited and firstOverTen stays 12.',
        da: 'break forlader den nærmeste løkke med det samme, så målingerne efter 12 bliver aldrig besøgt, og firstOverTen forbliver 12.',
      },
    }),
  ],
};
