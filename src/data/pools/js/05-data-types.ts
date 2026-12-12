import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.05-data-types';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Primitive types
    b.categorise({
      slug: 'primitive-or-object',
      section: 'Primitive types',
      prompt: {
        en: 'JavaScript has seven primitive types and the object type. Sort each value.',
        da: 'JavaScript har syv primitive typer og objekttypen. Sortér hver værdi.',
      },
      categories: [
        { en: 'Primitive type', da: 'Primitiv type' },
        { en: 'Object', da: 'Objekt' },
      ],
      items: [
        [{ en: '"Hello"', da: '"Hello"' }, 0],
        [{ en: '3.14', da: '3.14' }, 0],
        [{ en: 'true', da: 'true' }, 0],
        [{ en: 'null', da: 'null' }, 0],
        [{ en: 'Symbol("id")', da: 'Symbol("id")' }, 0],
        [{ en: '["Alex", "Sam"]', da: '["Alex", "Sam"]' }, 1],
        [{ en: '{ name: "Alex" }', da: '{ name: "Alex" }' }, 1],
      ],
      explanation: {
        en: 'string, number, boolean, null, symbol, bigint and undefined are primitives. Arrays and object literals are objects.',
        da: 'string, number, boolean, null, symbol, bigint og undefined er primitive typer. Arrays og objektliteraler er objekter.',
      },
    }),
    b.bug({
      slug: 'string-method-not-assigned',
      section: 'Primitive types',
      prompt: {
        en: 'The code should log HI, but it logs hi. Mark the line with the bug.',
        da: 'Koden skal logge HI, men den logger hi. Markér linjen med fejlen.',
      },
      code: 'let greeting = "hi";\ngreeting.toUpperCase();\nconsole.log(greeting);',
      line: 2,
      explanation: {
        en: 'Primitives are immutable: a string method returns a new string instead of changing the original. Line 2 throws the result away; store the return value in greeting, for example greeting = greeting.toUpperCase().',
        da: 'Primitive værdier er uforanderlige: en strengmetode returnerer en ny streng i stedet for at ændre den oprindelige. Linje 2 smider resultatet væk; gem returværdien i greeting, for eksempel greeting = greeting.toUpperCase().',
      },
    }),
    b.single({
      slug: 'null-intentional-absence',
      section: 'Primitive types',
      prompt: {
        en: 'A record for a person has an optional middle name. The program deliberately sets the middle name to null. Which primitive type fits?',
        da: 'En person har et valgfrit mellemnavn. Programmet sætter bevidst mellemnavnet til null. Hvilken primitiv type passer?',
      },
      options: [
        { en: 'null', da: 'null' },
        { en: 'undefined', da: 'undefined' },
        { en: 'NaN', da: 'NaN' },
        { en: 'An empty string', da: 'En tom streng' },
      ],
      answer: 0,
      explanation: {
        en: 'null is the intentional absence of a value. Here it records that the middle-name field exists but has no value. undefined often marks a value that is unassigned or missing, and NaN is a special number value meaning "not a number".',
        da: 'null er det bevidste fravær af en værdi. Her viser det, at mellemnavnsfeltet findes, men ikke har en værdi. undefined markerer ofte en værdi, der ikke er tildelt eller mangler, og NaN er en særlig talværdi, der betyder "not a number".',
      },
    }),
    retire(b.single({
      slug: 'bigint-purpose',
      section: 'Primitive types',
      prompt: {
        en: 'You need to count far beyond what an ordinary number can hold exactly. Which primitive type do you use?',
        da: 'Du skal tælle langt ud over, hvad et almindeligt tal kan holde præcist. Hvilken primitiv type bruger du?',
      },
      options: [
        { en: 'bigint, written for example as 123n', da: 'bigint, skrevet for eksempel som 123n' },
        { en: 'number — it holds every integer exactly', da: 'number — den holder alle heltal præcist' },
        { en: 'bignum', da: 'bignum' },
        { en: 'long', da: 'long' },
      ],
      answer: 0,
      explanation: {
        en: 'Use bigint for exact integer counts beyond Number.MAX_SAFE_INTEGER. A bigint literal ends in n, as in 123n.',
        da: 'Brug bigint til at tælle præcist med heltal over Number.MAX_SAFE_INTEGER. Et bigint-literal ender på n, som i 123n.',
      },
    })),

    // Objects and arrays
    b.output({
      slug: 'access-object-and-array',
      section: 'Objects and arrays',
      code: 'const person = { name: "Alex", age: 20 };\nconst names = ["Alex", "Sam"];\n\nconsole.log(person.name);\nconsole.log(names[1]);\nconsole.log(Array.isArray(names));',
      options: ['Alex\nSam\ntrue', 'Alex\nAlex\ntrue', '{ name: "Alex" }\nSam\ntrue', 'Alex\nSam\nfalse'],
      answer: 0,
      explanation: {
        en: 'person.name reads a property, names[1] reads index 1 (the second element, "Sam"), and Array.isArray confirms that names is an array.',
        da: 'person.name læser en egenskab, names[1] læser indeks 1 (det andet element, "Sam"), og Array.isArray bekræfter, at names er et array.',
      },
    }),
    b.multi({
      slug: 'which-are-objects',
      section: 'Objects and arrays',
      prompt: {
        en: 'Which of these values are objects? Select all that apply.',
        da: 'Hvilke af disse værdier er objekter? Vælg alle, der passer.',
      },
      options: [
        { en: 'An array like ["Alex", "Sam"]', da: 'Et array som ["Alex", "Sam"]' },
        { en: 'A function', da: 'En funktion' },
        { en: 'A string like "Alex"', da: 'En streng som "Alex"' },
        { en: 'An object literal like { name: "Alex" }', da: 'Et objektliteral som { name: "Alex" }' },
        { en: 'The number 42', da: 'Tallet 42' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Arrays, dates and functions are objects, and so is an object literal. Strings and numbers are primitive types.',
        da: 'Arrays, datoer og funktioner er objekter, og det er et objektliteral også. Strenge og tal er primitive typer.',
      },
    }),
    b.match({
      slug: 'expression-values',
      section: 'Objects and arrays',
      prompt: {
        en: 'Given `const person = { name: "Alex", age: 20 };` and `const names = ["Alex", "Sam"];` — match each expression to its value.',
        da: 'Givet `const person = { name: "Alex", age: 20 };` og `const names = ["Alex", "Sam"];` — match hvert udtryk med sin værdi.',
      },
      pairs: [
        [{ code: 'person.age' }, { en: '20', da: '20' }],
        [{ code: 'names[0]' }, { en: '"Alex"', da: '"Alex"' }],
        [{ code: 'Array.isArray(person)' }, { en: 'false', da: 'false' }],
      ],
      explanation: {
        en: '`person.age` reads the property `20`, `names[0]` is the first element `"Alex"`, and `person` is an object but not an array, so `Array.isArray` gives `false`.',
        da: '`person.age` læser egenskaben `20`, `names[0]` er det første element `"Alex"`, og `person` er et objekt men ikke et array, så `Array.isArray` giver `false`.',
      },
    }),
    b.single({
      slug: 'const-object-mutable',
      section: 'Objects and arrays',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: 'const person = { name: "Alex" };\n\nperson.name = "Sam";\nconsole.log(person.name);',
      options: [
        { en: 'It logs Sam — objects can be mutable, so changing a property works.', da: 'Den logger Sam — objekter kan være foranderlige, så man kan ændre en egenskab.' },
        { en: 'An error, because const objects cannot be changed.', da: 'En fejl, fordi const-objekter ikke kan ændres.' },
        { en: 'It logs Alex — the change is ignored.', da: 'Den logger Alex — ændringen ignoreres.' },
        { en: 'It logs undefined.', da: 'Den logger undefined.' },
      ],
      answer: 0,
      explanation: {
        en: 'Objects group properties and can be mutable, so the property changes to Sam. The const binding still points at the same object; only reassigning person itself would fail.',
        da: 'Objekter grupperer egenskaber og kan være foranderlige, så egenskaben ændres til Sam. const-bindingen peger stadig på samme objekt; du får kun en fejl, hvis du tildeler selve person en ny værdi.',
      },
    }),

    // `typeof`
    b.output({
      slug: 'typeof-quirks',
      section: '`typeof`',
      code: 'console.log(typeof null);\nconsole.log(typeof []);\nconsole.log(typeof (() => 1));\nconsole.log(typeof NaN);',
      options: [
        'object\nobject\nfunction\nnumber',
        'null\narray\nfunction\nNaN',
        'object\nobject\nobject\nnumber',
        'null\nobject\nfunction\nnumber',
      ],
      answer: 0,
      explanation: {
        en: 'typeof null is "object" — a historical exception, null is not an object. Arrays are objects, functions report "function", and NaN has type "number".',
        da: 'typeof null er "object" — en historisk undtagelse, null er ikke et objekt. Arrays er objekter, funktioner melder "function", og NaN har typen "number".',
      },
    }),
    b.single({
      slug: 'test-for-null',
      section: '`typeof`',
      prompt: {
        en: 'Which expression is true only when value is null, even if you replace its initial value with any other JavaScript value?',
        da: 'Hvilket udtryk er kun sandt, når value er null, selv hvis du erstatter startværdien med en hvilken som helst anden JavaScript-værdi?',
      },
      code: 'const value = null;',
      options: [
        { en: 'value === null', da: 'value === null' },
        { en: 'typeof value === "null"', da: 'typeof value === "null"' },
        { en: 'typeof value === "object"', da: 'typeof value === "object"' },
        { en: 'value.isNull()', da: 'value.isNull()' },
      ],
      answer: 0,
      explanation: {
        en: 'typeof null is "object", but typeof also returns "object" for ordinary objects. The strict comparison value === null matches only null.',
        da: 'typeof null giver "object", men typeof giver også "object" for almindelige objekter. Den strenge sammenligning value === null matcher kun null.',
      },
    }),
    b.single({
      slug: 'test-for-array',
      section: '`typeof`',
      prompt: {
        en: 'You want to check that value is an array. Which line does that correctly?',
        da: 'Du vil kontrollere, at value er et array. Hvilken linje gør det korrekt?',
      },
      code: 'const value = ["Alex", "Sam"];',
      options: [
        { en: 'Array.isArray(value)', da: 'Array.isArray(value)' },
        { en: 'typeof value === "array"', da: 'typeof value === "array"' },
        { en: 'value.isArray()', da: 'value.isArray()' },
        { en: 'typeof value === "list"', da: 'typeof value === "list"' },
      ],
      answer: 0,
      explanation: {
        en: 'Arrays are objects, so typeof value is "object" for an array too. Array.isArray(value) is the reliable check.',
        da: 'Arrays er objekter, så typeof value er "object" for et array også. Array.isArray(value) er den sikre kontrol.',
      },
    }),

    // Dynamic typing and conversion
    b.output({
      slug: 'binding-changes-type',
      section: 'Dynamic typing and conversion',
      code: 'let value = 5;\nvalue = "five";\nconsole.log(typeof value);\nvalue = true;\nconsole.log(typeof value);',
      options: [
        'string\nboolean',
        'number\nboolean',
        'string\nstring',
        'An error — a binding keeps its first type',
      ],
      answer: 0,
      explanation: {
        en: 'The type belongs to the current value. Here typeof gives "string" for "five" and "boolean" for true.',
        da: 'Typen hører til den aktuelle værdi. Her giver typeof "string" for "five" og "boolean" for true.',
      },
    }),
    b.match({
      slug: 'explicit-conversions',
      section: 'Dynamic typing and conversion',
      prompt: {
        en: 'Match each explicit conversion to its result.',
        da: 'Match hver eksplicit konvertering med sit resultat.',
      },
      pairs: [
        [{ code: 'Number("12") + 1' }, { en: '13', da: '13' }],
        [{ code: 'String(12)' }, { en: '"12"', da: '"12"' }],
        [{ code: 'Boolean("false")' }, { en: 'true', da: 'true' }],
      ],
      explanation: {
        en: 'Number("12") makes 12, so + adds to 13. String(12) makes the text "12". The nonempty string "false" is truthy, so Boolean("false") is true.',
        da: 'Number("12") giver 12, så + lægger sammen til 13. String(12) giver teksten "12". Den ikke-tomme streng "false" er truthy, så Boolean("false") er true.',
      },
    }),
    b.output({
      slug: 'coercion-plus-minus',
      section: 'Dynamic typing and conversion',
      code: 'console.log("5" + 1);\nconsole.log("5" - 1);',
      options: ['51\n4', '6\n4', '51\nNaN', 'Error\n4'],
      answer: 0,
      explanation: {
        en: 'Implicit conversion is coercion: with a string operand, + concatenates to "51", while - has no text meaning, so "5" becomes the number 5 and 5 - 1 prints 4.',
        da: 'Implicit konvertering kaldes coercion: med en streng som operand sammenkæder + til "51", mens - ikke har nogen tekstbetydning, så "5" bliver tallet 5, og 5 - 1 udskriver 4.',
      },
    }),
    b.typed({
      slug: 'convert-prompt-answer',
      section: 'Dynamic typing and conversion',
      prompt: {
        en: 'The user\'s answer arrives as text. Complete the conversion so that age + 1 is numeric addition and gives 21 for the answer "20".',
        da: 'Brugerens svar kommer som tekst. Udfyld konverteringen, så age + 1 bliver numerisk addition og giver 21 for svaret "20".',
      },
      code: 'const answer = "20";\nconst age = {{answer}};\nconsole.log(age + 1);',
      expected: 'Number(answer)',
      alternatives: ['parseInt(answer)', 'parseFloat(answer)', '+answer'],
      codeCheck:
        'function toAge(raw) {\n  const answer = raw;\n  const age = {{answer}};\n  return age + 1;\n}\nif (toAge("20") !== 21) throw new Error("20 + 1 should be 21");\nif (toAge("5") !== 6) throw new Error("5 + 1 should be 6");',
      explanation: {
        en: 'Explicit conversion makes the intent clear: Number(answer) turns the text into a number, so + adds instead of concatenating.',
        da: 'Eksplicit konvertering gør hensigten tydelig: Number(answer) gør teksten til et tal, så + lægger sammen i stedet for at sammenkæde.',
      },
    }),

    // Truthy and falsy values
    b.categorise({
      slug: 'falsy-or-truthy',
      section: 'Truthy and falsy values',
      prompt: {
        en: 'Sort each value into falsy or truthy.',
        da: 'Sortér hver værdi som falsy eller truthy.',
      },
      categories: [
        { en: 'Falsy', da: 'Falsy' },
        { en: 'Truthy', da: 'Truthy' },
      ],
      items: [
        [{ en: '0', da: '0' }, 0],
        [{ en: '"" (empty string)', da: '"" (tom streng)' }, 0],
        [{ en: 'NaN', da: 'NaN' }, 0],
        [{ en: 'null', da: 'null' }, 0],
        [{ en: '"0"', da: '"0"' }, 1],
        [{ en: '[]', da: '[]' }, 1],
        [{ en: '"false"', da: '"false"' }, 1],
        [{ en: '{}', da: '{}' }, 1],
      ],
      explanation: {
        en: 'The falsy list is false, 0, -0, 0n, "", null, undefined and NaN. For ordinary values, everything else is truthy — including the strings "0" and "false" and the empty array and object.',
        da: 'Falsy-listen er false, 0, -0, 0n, "", null, undefined og NaN. For almindelige værdier er alt andet truthy — inklusive strengene "0" og "false" samt tomt array og tomt objekt.',
      },
    }),
    retire(b.output({
      slug: 'boolean-empty-array-and-string',
      section: 'Truthy and falsy values',
      code: 'console.log(Boolean([]));\nconsole.log(Boolean(""));',
      options: ['true\nfalse', 'false\nfalse', 'true\ntrue', 'false\ntrue'],
      answer: 0,
      explanation: {
        en: 'An empty array is still a truthy object, so Boolean([]) is true. The empty string is falsy, so Boolean("") is false.',
        da: 'Et tomt array er stadig et truthy-objekt, så Boolean([]) er true. Den tomme streng er falsy, så Boolean("") er false.',
      },
    })),
    b.single({
      slug: 'if-on-empty-array',
      section: 'Truthy and falsy values',
      prompt: {
        en: 'items is empty. What is logged?',
        da: 'items er tom. Hvad bliver logget?',
      },
      code: 'const items = [];\n\nif (items) {\n    console.log("Full");\n}',
      options: [
        { en: 'Full — an empty array is still a truthy object.', da: 'Full — et tomt array er stadig et truthy-objekt.' },
        { en: 'Nothing — an empty array counts as falsy.', da: 'Intet — et tomt array tæller som falsy.' },
        { en: 'Full, and then an error.', da: 'Full, og derefter en fejl.' },
        { en: 'An error, because items has no length yet.', da: 'En fejl, fordi items ikke har nogen længde endnu.' },
      ],
      answer: 0,
      explanation: {
        en: 'The condition converts items to a boolean, and [] is not on the falsy list, so the if branch runs. To test emptiness, check items.length instead.',
        da: 'Betingelsen konverterer items til en boolesk værdi, og [] står ikke på falsy-listen, så if-grenen kører. For at teste for tomhed kan man i stedet se på items.length.',
      },
    }),

    // Copying values
    b.output({
      slug: 'reference-copy-mutation',
      section: 'Copying values',
      code: 'const first = { count: 1 };\nconst second = first;\n\nsecond.count = 2;\nconsole.log(first.count);',
      options: ['2', '1', 'undefined', 'An error'],
      answer: 0,
      explanation: {
        en: 'The assignment copies the reference, so both names refer to the same object. Setting second.count changes the property that first.count reads.',
        da: 'Tildelingen kopierer referencen, så begge navne peger på samme objekt. Når du sætter second.count, ændrer du den egenskab, som first.count læser.',
      },
    }),
    retire(b.single({
      slug: 'what-assignment-copies',
      section: 'Copying values',
      prompt: {
        en: 'After this assignment, what does second hold?',
        da: 'Efter denne tildeling, hvad indeholder second så?',
      },
      code: 'const first = { count: 1 };\nconst second = first;',
      options: [
        { en: 'A reference to the same object as first', da: 'En reference til samme objekt som first' },
        { en: 'A separate copy of the object', da: 'En separat kopi af objektet' },
        { en: 'The number 1', da: 'Tallet 1' },
        { en: 'undefined', da: 'undefined' },
      ],
      answer: 0,
      explanation: {
        en: 'Assignment copies the object reference, not a separate object. Both names point at one and the same object.',
        da: 'Tildeling kopierer objektreferencen, ikke et separat objekt. Begge navne peger på ét og samme objekt.',
      },
    })),
    retire(b.single({
      slug: 'primitive-copy-independent',
      section: 'Copying values',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'let a = 5;\nlet b = a;\n\nb = 10;\nconsole.log(a);',
      options: [
        { en: '5 — the number was copied by value.', da: '5 — tallet blev kopieret som værdi.' },
        { en: '10 — a and b share the value.', da: '10 — a og b deler værdien.' },
        { en: 'undefined — b replaced a.', da: 'undefined — b erstattede a.' },
        { en: 'An error — a is locked after the copy.', da: 'En fejl — a er låst efter kopieringen.' },
      ],
      answer: 0,
      explanation: {
        en: '`b` receives the number `5` from `a`. The next assignment gives only `b` the value `10`, so `a` still holds `5`.',
        da: '`b` får tallet `5` fra `a`. Den næste tildeling giver kun `b` værdien `10`, så `a` stadig har værdien `5`.',
      },
    })),
    b.single({
      slug: 'bigint-precision',
      section: 'Primitive types',
      prompt: {
        en: 'The counter must store 9007199254740993 exactly. Which declaration does that?',
        da: 'Tælleren skal gemme 9007199254740993 præcist. Hvilken deklaration gør det?',
      },
      code: 'const count = 9007199254740993;\nconsole.log(count); // 9007199254740992',
      options: [
        { en: 'const count = 9007199254740993n;', da: 'const count = 9007199254740993n;' },
        { en: 'const count = 9007199254740993;', da: 'const count = 9007199254740993;' },
        { en: 'const count = Number("9007199254740993");', da: 'const count = Number("9007199254740993");' },
        { en: 'const count = Math.round(9007199254740993);', da: 'const count = Math.round(9007199254740993);' },
      ],
      answer: 0,
      explanation: {
        en: 'A number cannot represent every integer above Number.MAX_SAFE_INTEGER, so 9007199254740993 rounds to 9007199254740992. The bigint literal ending in n stores the exact integer; Number and Math.round still produce a number.',
        da: 'Et number kan ikke repræsentere alle heltal over Number.MAX_SAFE_INTEGER, så 9007199254740993 afrundes til 9007199254740992. Bigint-literalen, der slutter på n, gemmer det præcise heltal; Number og Math.round giver stadig et number.',
      },
    }),
    b.output({
      slug: 'primitive-copy-independent-plain',
      section: 'Copying values',
      code: 'let price = 5;\nlet copy = price;\n\ncopy = 10;\nconsole.log(price);',
      options: ['5', '10', 'undefined', 'An error'],
      answer: 0,
      explanation: {
        en: 'copy receives the number 5 from price. The next assignment gives only copy the value 10, so price still holds 5.',
        da: 'copy får tallet 5 fra price. Den næste tildeling giver kun copy værdien 10, så price har stadig værdien 5.',
      },
    }),
  ],
};
