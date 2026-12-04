import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.js.13-null-and-undefined';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Where `undefined` comes from
    b.output({
      slug: 'undefined-sources',
      section: 'Where `undefined` comes from',
      code: 'const user = { name: "Alex" };\n\nfunction printMessage(message) {\n    console.log(message);\n}\n\nconsole.log(user.age);\nconsole.log([10][2]);\nconst result = printMessage();\nconsole.log(result);',
      options: [
        'undefined\nundefined\nundefined\nundefined',
        'undefined\nundefined\nnull\nnull',
        'undefined\n0\nundefined\nundefined',
        'undefined\nundefined\nundefined\nnull',
      ],
      answer: 0,
      explanation: {
        en: 'A missing property, a missing array index and a function without a return value all give undefined. The call printMessage() also logs undefined because the argument message is missing.',
        da: 'En manglende egenskab, et manglende array-indeks og en funktion uden returværdi giver alle undefined. Kaldet printMessage() logger også undefined, fordi argumentet message mangler.',
      },
    }),
    b.single({
      slug: 'undeclared-reference',
      section: 'Where `undefined` comes from',
      prompt: {
        en: 'What happens when show() runs?',
        da: 'Hvad sker der, når show() kører?',
      },
      code: 'function show() {\n    console.log(totalPrice);\n}\n\nshow();',
      options: [
        { en: 'It throws a ReferenceError: totalPrice was never declared', da: 'Den kaster en ReferenceError: totalPrice er aldrig erklæret' },
        { en: 'It logs undefined', da: 'Den logger undefined' },
        { en: 'It logs null', da: 'Den logger null' },
        { en: 'It throws a TypeError', da: 'Den kaster en TypeError' },
      ],
      answer: 0,
      explanation: {
        en: 'A missing property, argument or return value gives undefined, but reading a name that was never declared throws a ReferenceError.',
        da: 'En manglende egenskab, et manglende argument eller en manglende returværdi giver undefined, men læses et navn, der aldrig er erklæret, kastes en ReferenceError.',
      },
    }),
    retire(b.categorise({
      slug: 'undefined-or-null-source',
      section: 'Where `undefined` comes from',
      prompt: {
        en: 'Sort each situation into the value it produces.',
        da: 'Sortér hver situation efter den værdi, den giver.',
      },
      categories: [
        { en: 'undefined — no value provided', da: 'undefined — ingen værdi givet' },
        { en: 'null — an intentionally absent value', da: 'null — en bevidst fraværende værdi' },
      ],
      items: [
        [{ en: 'A parameter with no argument passed', da: 'En parameter uden noget argument' }, 0],
        [{ en: 'A function that finishes without a return value', da: 'En funktion, der slutter uden en returværdi' }, 0],
        [{ en: 'A property the object does not have', da: 'En egenskab, objektet ikke har' }, 0],
        [{ en: 'The result of document.querySelector() when no element matches', da: 'Resultatet af document.querySelector(), når intet element passer' }, 1],
        [{ en: 'The chosen item right after the user empties the selection', da: 'Det valgte element lige efter, at brugeren tømmer valget' }, 1],
      ],
      explanation: {
        en: 'This item was retired because “empties the selection” names no API or return behavior. Do not infer null from an unspecified cleared selection; use a documented API result instead. Saved attempts keep their original score.',
        da: 'Dette punkt er pensioneret, fordi “tømmer valget” ikke angiver nogen API eller returadfærd. Udled ikke null af et uspecificeret tømt valg; brug i stedet resultatet fra en dokumenteret API. Gemte forsøg beholder deres oprindelige point.',
      },
    })),
    b.single({
      slug: 'window-prompt-cancelled',
      section: 'Where `undefined` comes from',
      prompt: {
        en: 'What does window.prompt() return when the user cancels it?',
        da: 'Hvad returnerer window.prompt(), når brugeren annullerer det?',
      },
      options: [
        { en: 'null', da: 'null' },
        { en: 'undefined', da: 'undefined' },
        { en: 'An empty string', da: 'En tom streng' },
        { en: 'false', da: 'false' },
      ],
      answer: 0,
      explanation: {
        en: 'window.prompt() returns null when cancelled. If the user submits the dialog with no text, it returns an empty string instead.',
        da: 'window.prompt() returnerer null, når dialogen annulleres. Hvis brugeren sender dialogen uden tekst, returnerer den i stedet en tom streng.',
      },
    }),

    // Intentional `null`
    b.single({
      slug: 'queryselector-null',
      section: 'Intentional `null`',
      prompt: {
        en: 'No element with the id save exists on the page. What does document.querySelector("#save") return?',
        da: 'Der findes intet element med id save på siden. Hvad returnerer document.querySelector("#save")?',
      },
      options: [
        { en: 'null', da: 'null' },
        { en: 'undefined', da: 'undefined' },
        { en: 'An empty string', da: 'En tom streng' },
        { en: 'It throws an error', da: 'Den kaster en fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'querySelector() returns null when no element matches — an intentional "no element", not undefined.',
        da: 'querySelector() returnerer null, når intet element passer — et bevidst "intet element", ikke undefined.',
      },
    }),
    b.single({
      slug: 'null-property-access',
      section: 'Intentional `null`',
      prompt: {
        en: 'What happens when the last line runs?',
        da: 'Hvad sker der, når den sidste linje kører?',
      },
      code: 'const selected = null;\nconsole.log(selected.name);',
      options: [
        { en: 'It throws a TypeError: null has no properties', da: 'Den kaster en TypeError: null har ingen egenskaber' },
        { en: 'It logs undefined', da: 'Den logger undefined' },
        { en: 'It logs null', da: 'Den logger null' },
        { en: 'It throws a ReferenceError', da: 'Den kaster en ReferenceError' },
      ],
      answer: 0,
      explanation: {
        en: 'null and undefined are primitives without properties, so reading selected.name throws a TypeError.',
        da: 'null og undefined er primitiver uden egenskaber, så læses selected.name, kastes en TypeError.',
      },
    }),

    // Equality checks
    b.output({
      slug: 'equality-trio',
      section: 'Equality checks',
      code: 'console.log(null === undefined);\nconsole.log(null == undefined);\nconsole.log(typeof null);',
      options: [
        'false\ntrue\nobject',
        'true\ntrue\nobject',
        'false\ntrue\nnull',
        'false\nfalse\nobject',
      ],
      answer: 0,
      explanation: {
        en: 'Loose == treats null and undefined as equal; strict === does not. typeof null giving "object" is a historical quirk.',
        da: 'Løs sammenligning med == behandler null og undefined som ens; streng sammenligning med === gør ikke. At typeof null giver "object" er en historisk særhed.',
      },
    }),
    b.single({
      slug: 'test-for-null',
      section: 'Equality checks',
      prompt: {
        en: 'Which check is true exactly when value is null?',
        da: 'Hvilken kontrol er sand præcis, når value er null?',
      },
      options: [
        { en: 'value === null', da: 'value === null' },
        { en: 'typeof value === "object"', da: 'typeof value === "object"' },
        { en: 'value == undefined', da: 'value == undefined' },
        { en: 'value === "null"', da: 'value === "null"' },
      ],
      answer: 0,
      explanation: {
        en: '=== null is true only for null. typeof value === "object" is also true for every object (typeof null is "object" too), and == undefined also accepts undefined.',
        da: '=== null er kun sandt for null. typeof value === "object" er også sandt for alle objekter (typeof null er jo "object"), og == undefined accepterer også undefined.',
      },
    }),
    b.matrix({
      slug: 'equality-rows',
      section: 'Equality checks',
      prompt: {
        en: 'Is each statement true or false?',
        da: 'Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'null === undefined evaluates to true', da: 'null === undefined vurderes til true' }, 1],
        [{ en: 'null == undefined evaluates to true', da: 'null == undefined vurderes til true' }, 0],
        [{ en: 'typeof null is "object"', da: 'typeof null er "object"' }, 0],
        [{ en: 'null and undefined are two names for the same value', da: 'null og undefined er to navne for samme værdi' }, 1],
      ],
      explanation: {
        en: 'Loose equality treats null and undefined as a pair, strict equality does not. typeof null returning "object" is a historical quirk — they are separate primitive values.',
        da: 'Løs sammenligning behandler null og undefined som et par; streng sammenligning gør ikke. At typeof null giver "object" er en historisk særhed — de er to separate primitive værdier.',
      },
    }),
    b.bug({
      slug: 'typeof-null-bug',
      section: 'Equality checks',
      prompt: {
        en: 'isNothing(value) should return true only for null, but it also returns true for {} and []. Mark the line with the bug.',
        da: 'isNothing(value) skal kun give true for null, men den giver også true for {} og []. Markér linjen med fejlen.',
      },
      code: 'function isNothing(value) {\n    return typeof value === "object";\n}\n\nconsole.log(isNothing(null), isNothing({}));',
      line: 2,
      explanation: {
        en: 'typeof null is "object" — a historical quirk — so the check matches every object as well. Test for null with value === null.',
        da: 'typeof null er "object" — en historisk særhed — så kontrollen rammer også alle objekter. Test for null med value === null.',
      },
    }),

    // Nullish coalescing: `??`
    b.output({
      slug: 'nullish-fallbacks',
      section: 'Nullish coalescing: `??`',
      code: 'console.log("" ?? "Guest");\nconsole.log(0 ?? 10);\nconsole.log(null ?? "Guest");',
      prompt: {
        en: 'What does the program print? Printing an empty string produces a blank line.',
        da: 'Hvad udskriver programmet? Når en tom streng udskrives, bliver linjen tom.',
      },
      options: ['\n0\nGuest', 'Guest\n0\nGuest', '0\n0\nGuest', 'Guest\nGuest\nGuest'],
      answer: 0,
      explanation: {
        en: 'Only null and undefined activate the fallback. The empty string and 0 are real values, so the first line is empty and the second logs 0.',
        da: 'Kun null og undefined udløser reserveværdien. Den tomme streng og 0 er rigtige værdier, så den første linje er tom, og den anden logger 0.',
      },
    }),
    b.output({
      slug: 'or-versus-nullish',
      section: 'Nullish coalescing: `??`',
      code: 'const votes = 0;\nconsole.log(votes || "none", votes ?? "none");',
      options: ['none 0', '0 none', 'none none', '0 0'],
      answer: 0,
      explanation: {
        en: '|| replaces every falsy value, so 0 becomes "none". ?? only replaces null and undefined, so it keeps 0.',
        da: '|| erstatter alle falsy værdier, så 0 bliver "none". ?? erstatter kun null og undefined, så den beholder 0.',
      },
    }),
    b.typed({
      slug: 'nullish-operator',
      section: 'Nullish coalescing: `??`',
      prompt: {
        en: 'Complete the expression so display falls back to "Guest" only when userNickname is null or undefined. Every other value, including "", must be kept.',
        da: 'Udfyld udtrykket, så display falder tilbage til "Guest", kun når userNickname er null eller undefined. Alle andre værdier, også "", skal beholdes.',
      },
      code: 'function nickname(userNickname) {\n    const display = userNickname {{answer}};\n    return display;\n}',
      expected: '?? "Guest"',
      alternatives: ["?? 'Guest'"],
      codeCheck:
        'function nickname(userNickname) {\n  const display = userNickname {{answer}};\n  if (display !== (userNickname ?? "Guest")) throw new Error("wrong fallback for " + userNickname);\n  return display;\n}\nif (nickname(null) !== "Guest") throw new Error("null must fall back");\nif (nickname(undefined) !== "Guest") throw new Error("undefined must fall back");\nif (nickname("") !== "") throw new Error("empty string must be kept");\nif (nickname("Alex") !== "Alex") throw new Error("a real value must be kept");',
      explanation: {
        en: '?? keeps everything except null and undefined. With || the empty string would wrongly be replaced by the fallback.',
        da: '?? beholder alt undtagen null og undefined. Med || ville den tomme streng fejlagtigt blive erstattet af reserveværdien.',
      },
    }),

    // Optional chaining: `?.`
    b.output({
      slug: 'optional-chain-trace',
      section: 'Optional chaining: `?.`',
      code: 'const user = { name: "Alex", address: null };\n\nconsole.log(user.address?.city ?? "Unknown city");\nconsole.log(user.contact?.("Hello"));',
      options: [
        'Unknown city\nundefined',
        'undefined\nundefined',
        'Unknown city\nHello',
        'TypeError\nundefined',
      ],
      answer: 0,
      explanation: {
        en: '?. stops the chain when address is nullish, so the read gives undefined and ?? supplies "Unknown city". user.contact is missing, so ?.() skips the call and logs undefined.',
        da: '?. stopper kæden, når address er nullish, så læsningen giver undefined, og ?? leverer "Unknown city". user.contact mangler, så ?.() springer kaldet over og logger undefined.',
      },
    }),
    b.single({
      slug: 'optional-call-non-callable',
      section: 'Optional chaining: `?.`',
      prompt: {
        en: 'What happens when the last line runs?',
        da: 'Hvad sker der, når den sidste linje kører?',
      },
      code: 'const config = { callback: "reset" };\nconfig.callback?.();',
      options: [
        { en: 'It throws a TypeError: the value exists but is not callable', da: 'Den kaster en TypeError: værdien findes, men kan ikke kaldes' },
        { en: 'It does nothing: ?.() skips the call', da: 'Den gør intet: ?.() springer kaldet over' },
        { en: 'It logs undefined', da: 'Den logger undefined' },
        { en: 'It throws a ReferenceError', da: 'Den kaster en ReferenceError' },
      ],
      answer: 0,
      explanation: {
        en: '?.() only skips the call when the left side is nullish. config.callback exists (a string), and a string is not callable, so it throws.',
        da: '?.() springer kun kaldet over, når venstresiden er nullish. config.callback findes (en streng), og en streng kan ikke kaldes, så den kaster en fejl.',
      },
    }),
    b.typed({
      slug: 'optional-chain-city',
      section: 'Optional chaining: `?.`',
      prompt: {
        en: 'Complete the chain so city is the customer\'s city, and undefined instead of an error when customer is null or undefined.',
        da: 'Udfyld kæden, så city er kundens by, og undefined i stedet for en fejl, når customer er null eller undefined.',
      },
      code: 'const order = { customer: { city: "Aarhus" } };\nconst city = order.{{answer}};',
      expected: 'customer?.city',
      codeCheck:
        'function cityOf(order) {\n  const city = order.{{answer}};\n  if (order.customer) {\n    if (city !== order.customer.city) throw new Error("wrong city, got " + city);\n  } else if (city !== undefined) {\n    throw new Error("must be undefined without a customer, got " + city);\n  }\n  return city;\n}\nif (cityOf({ customer: { city: "Aarhus" } }) !== "Aarhus") throw new Error("city");\nif (cityOf({}) !== undefined) throw new Error("no customer");',
      explanation: {
        en: '?. reads city only when customer is neither null nor undefined; otherwise the whole read is undefined instead of an error.',
        da: '?. læser city, kun når customer hverken er null eller undefined; ellers giver hele læsningen undefined i stedet for en fejl.',
      },
    }),

    // Default parameters
    b.output({
      slug: 'default-parameter-null',
      section: 'Default parameters',
      code: 'function greet(name = "Guest") {\n    return `Hello, ${name}`;\n}\n\nconsole.log(greet());\nconsole.log(greet(null));',
      options: [
        'Hello, Guest\nHello, null',
        'Hello, Guest\nHello, Guest',
        'Hello, Guest\nHello, undefined',
        'Hello, undefined\nHello, null',
      ],
      answer: 0,
      explanation: {
        en: 'The default applies to a missing argument or undefined. null is a provided value, so greet(null) uses it and logs "Hello, null".',
        da: 'Standardværdien gælder for et manglende argument eller undefined. null er en given værdi, så greet(null) bruger den og logger "Hello, null".',
      },
    }),
    b.multi({
      slug: 'default-parameter-calls',
      section: 'Default parameters',
      prompt: {
        en: 'Which calls make size become "M"? Select all that apply.',
        da: 'Hvilke kald gør, at size bliver "M"? Vælg alle, der passer.',
      },
      code: 'function order(size = "M") {\n    return size;\n}',
      options: [
        { en: 'order()', da: 'order()' },
        { en: 'order(undefined)', da: 'order(undefined)' },
        { en: 'order(null)', da: 'order(null)' },
        { en: 'order("S")', da: 'order("S")' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A default parameter applies to a missing argument or undefined. null is a provided value, so size becomes null, and "S" is used as given.',
        da: 'En standardparameter gælder for et manglende argument eller undefined. null er en given værdi, så size bliver null, og "S" bruges som angivet.',
      },
    }),

    // Property presence and JSON
    b.output({
      slug: 'presence-and-json',
      section: 'Property presence and JSON',
      code: 'const user = { name: undefined };\n\nconsole.log(Object.hasOwn(user, "name"));\nconsole.log(Object.hasOwn(user, "age"));\nconsole.log(JSON.stringify(user));\nconsole.log(JSON.stringify([undefined, null]));',
      options: [
        'true\nfalse\n{}\n[null,null]',
        'false\nfalse\n{"name":undefined}\n[null,null]',
        'true\ntrue\n{}\n[null,null]',
        'true\nfalse\n{"name":null}\n[null,null]',
      ],
      answer: 0,
      explanation: {
        en: 'The property name exists, it just holds undefined, so hasOwn is true. JSON drops undefined properties from objects but turns undefined array entries into null.',
        da: 'Egenskaben name findes, den har blot værdien undefined, så hasOwn er true. JSON dropper undefined-egenskaber fra objekter, men gør undefined-indgange i arrays til null.',
      },
    }),
    b.single({
      slug: 'json-keeps-null',
      section: 'Property presence and JSON',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'console.log(JSON.stringify({ name: null }));',
      options: [
        { en: '{"name":null}', da: '{"name":null}' },
        { en: '{}', da: '{}' },
        { en: '{"name":"null"}', da: '{"name":"null"}' },
        { en: 'null', da: 'null' },
      ],
      answer: 0,
      explanation: {
        en: 'Explicit null is supported by JSON and kept. It is undefined that JSON drops from objects.',
        da: 'Eksplicit null understøttes af JSON og beholdes. Det er undefined, som JSON dropper fra objekter.',
      },
    }),
  ],
};
