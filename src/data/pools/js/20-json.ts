import { poolBuilder } from '../builders';
import type { NotePool } from '../types';
import type { Question } from '../../../domain/types';

const noteId = 'web.js.20-json';
const b = poolBuilder('web1', noteId, ['web1.json']);
const retire = (question: Question): Question => ({ ...question, retired: true });

export const pool: NotePool = {
  noteId,
  questions: [
    // JSON values and syntax
    retire(b.single({
      slug: 'json-is-text',
      section: 'JSON values and syntax',
      prompt: {
        en: 'Which statement about JSON text and JavaScript values is correct?',
        da: 'Hvilket udsagn om JSON-tekst og JavaScript-værdier er korrekt?',
      },
      options: [
        { en: 'JSON is text; parsing turns it into a JavaScript value.', da: 'JSON er tekst; parsing gør den til en JavaScript-værdi.' },
        { en: 'JSON text is already a JavaScript object and needs no parsing.', da: 'JSON-tekst er allerede et JavaScript-objekt og kræver ingen parsing.' },
        { en: 'JSON.parse converts a JavaScript object into JSON text.', da: 'JSON.parse konverterer et JavaScript-objekt til JSON-tekst.' },
        { en: 'JSON can only represent arrays, never objects.', da: 'JSON kan kun repræsentere arrays, aldrig objekter.' },
      ],
      answer: 0,
      explanation: {
        en: 'JSON is a text format. JSON.parse reads the text and returns the JavaScript value it describes; JSON.stringify goes the other way.',
        da: 'JSON er et tekstformat. JSON.parse læser teksten og returnerer den JavaScript-værdi, den beskriver; JSON.stringify går den anden vej.',
      },
    })),
    b.single({
      slug: 'json-text-and-parsed-types',
      section: 'JSON values and syntax',
      prompt: {
        en: 'What do the three console.log calls log, in order?',
        da: 'Hvad logger de tre console.log-kald, i rækkefølge?',
      },
      code: 'const text = \'{"name":"Alex","age":20}\';\nconst person = JSON.parse(text);\n\nconsole.log(typeof text);\nconsole.log(typeof person);\nconsole.log(person.name);',
      language: 'javascript',
      options: [
        { en: 'string\nobject\nAlex', da: 'string\nobject\nAlex' },
        { en: 'object\nobject\nAlex', da: 'object\nobject\nAlex' },
        { en: 'string\nstring\nAlex', da: 'string\nstring\nAlex' },
        { en: 'string\nobject\nundefined', da: 'string\nobject\nundefined' },
      ],
      answer: 0,
      explanation: {
        en: 'text is the JSON text, so typeof text is "string". JSON.parse(text) returns a JavaScript object, so typeof person is "object". person.name reads the parsed property and logs Alex. The text is not already an object, and JSON.parse does not return text.',
        da: 'text er JSON-teksten, så typeof text er "string". JSON.parse(text) returnerer et JavaScript-objekt, så typeof person er "object". person.name læser den parsede egenskab og logger Alex. Teksten er ikke allerede et objekt, og JSON.parse returnerer ikke tekst.',
      },
    }),
    b.multi({
      slug: 'allowed-json-values',
      section: 'JSON values and syntax',
      prompt: {
        en: 'Which of these values can JSON represent? Select all that apply.',
        da: 'Hvilke af disse værdier kan JSON repræsentere? Vælg alle, der passer.',
      },
      options: [
        { en: 'An object', da: 'Et objekt' },
        { en: 'An array', da: 'Et array' },
        { en: 'A string in double quotes', da: 'En streng i dobbelte anførselstegn' },
        { en: 'The value undefined', da: 'Værdien undefined' },
        { en: 'A function', da: 'En funktion' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'JSON supports objects, arrays, strings, numbers, booleans and null. undefined, functions, NaN and Infinity are not JSON values.',
        da: 'JSON understøtter objekter, arrays, strenge, tal, booleans og null. undefined, funktioner, NaN og Infinity er ikke JSON-værdier.',
      },
    }),
    b.matrix({
      slug: 'json-syntax-rules',
      section: 'JSON values and syntax',
      prompt: {
        en: 'Is each statement about JSON syntax true or false?',
        da: 'Er hvert udsagn om JSON-syntaks sandt eller falsk?',
      },
      rows: [
        [{ en: 'Object keys must be written in double quotes.', da: 'Nøgler i objekter skal skrives i dobbelte anførselstegn.' }, 0],
        [{ en: 'A trailing comma after the last property is allowed.', da: 'Et efterfølgende komma efter den sidste egenskab er tilladt.' }, 1],
        [{ en: 'A top-level JSON value may be a primitive such as 42.', da: 'En JSON-værdi på topniveau må være en primitiv værdi som 42.' }, 0],
        [{ en: 'Comments are allowed between properties.', da: 'Kommentarer er tilladt mellem egenskaber.' }, 1],
        [{ en: 'The number 01 is valid JSON.', da: 'Tallet 01 er gyldig JSON.' }, 1],
      ],
      explanation: {
        en: 'JSON requires double-quoted keys and strings, forbids comments, trailing commas, leading zeroes and a leading +. Any JSON value may be the top-level value.',
        da: 'JSON kræver nøgler og strenge i dobbelte anførselstegn og tillader ikke kommentarer, efterfølgende kommaer, førende nuller eller et førende plustegn. Enhver JSON-værdi må stå på topniveau.',
      },
    }),
    b.output({
      slug: 'top-level-primitives',
      section: 'JSON values and syntax',
      prompt: {
        en: 'Give all three values in order.',
        da: 'Giv alle tre værdier i rækkefølge.',
      },
      code: 'console.log(JSON.parse("42"));\nconsole.log(JSON.parse(\'"Hello"\'));\nconsole.log(JSON.parse("true"));',
      options: ['42\nHello\ntrue', '42\n"Hello"\ntrue', 'number\nstring\nboolean', 'Invalid JSON'],
      answer: 0,
      explanation: {
        en: 'A top-level value can be a primitive. Parsing returns the number 42, the string Hello without quotes, and the boolean true.',
        da: 'En værdi på topniveau må være en primitiv værdi. Parsing returnerer tallet 42, strengen Hello uden anførselstegn og booleanen true.',
      },
    }),

    // JSON.parse()
    b.output({
      slug: 'parse-invalid-and-null',
      section: '`JSON.parse()`',
      prompt: {
        en: 'Give both logged values in order.',
        da: 'Giv begge loggede værdier i rækkefølge.',
      },
      code: 'try {\n    JSON.parse("{\\"name\\":}");\n} catch (error) {\n    console.log(error.name);\n}\n\nconsole.log(JSON.parse(null));',
      options: ['SyntaxError\nnull', 'TypeError\nnull', 'SyntaxError\nundefined', 'null\nnull'],
      answer: 0,
      explanation: {
        en: 'Invalid JSON text throws a SyntaxError. null is converted to the string "null", which is valid JSON and parses to null.',
        da: 'Ugyldig JSON-tekst kaster en SyntaxError. null konverteres til strengen "null", som er gyldig JSON og giver null.',
      },
    }),
    b.single({
      slug: 'parse-undefined',
      section: '`JSON.parse()`',
      prompt: {
        en: 'What happens when `JSON.parse(undefined)` runs?',
        da: 'Hvad sker der, når `JSON.parse(undefined)` kører?',
      },
      options: [
        { en: 'It throws a SyntaxError, because "undefined" is not valid JSON.', da: 'Den kaster en SyntaxError, fordi "undefined" ikke er gyldig JSON.' },
        { en: 'It returns undefined.', da: 'Den returnerer undefined.' },
        { en: 'It returns null.', da: 'Den returnerer null.' },
        { en: 'It returns the string "undefined".', da: 'Den returnerer strengen "undefined".' },
      ],
      answer: 0,
      explanation: {
        en: 'A non-string argument is converted to a string first. `undefined` becomes `"undefined"`, which is not valid JSON, so parsing throws.',
        da: 'Et argument, der ikke er en streng, konverteres først til en streng. `undefined` bliver `"undefined"`, som ikke er gyldig JSON, så parsing kaster en fejl.',
      },
    }),
    retire(b.single({
      slug: 'parse-result-type',
      section: '`JSON.parse()`',
      prompt: {
        en: 'The text holds only the digits 42. What does JSON.parse return?',
        da: 'Teksten indeholder kun cifrene 42. Hvad returnerer JSON.parse?',
      },
      code: 'const value = JSON.parse("42");',
      options: [
        { en: 'The number 42', da: 'Tallet 42' },
        { en: 'The string "42"', da: 'Strengen "42"' },
        { en: 'A Number object', da: 'Et Number-objekt' },
        { en: 'undefined, because the text is not an object', da: 'undefined, fordi teksten ikke er et objekt' },
      ],
      answer: 0,
      explanation: {
        en: 'JSON.parse returns the value the text describes, here a primitive number. It does not keep the original text as a string.',
        da: 'JSON.parse returnerer den værdi, teksten beskriver, her et primitivt tal. Den beholder ikke den oprindelige tekst som en streng.',
      },
    })),

    // Parsing with a reviver
    b.output({
      slug: 'reviver-price',
      section: 'Parsing with a reviver',
      prompt: {
        en: 'Give both values in order.',
        da: 'Giv begge værdier i rækkefølge.',
      },
      code: 'const item = JSON.parse(\'{"price":20,"name":"Book"}\', (key, value) => {\n    return key === "price" ? value * 1.25 : value;\n});\n\nconsole.log(item.price);\nconsole.log(item.name);',
      options: ['25\nBook', '20\nBook', '25\nundefined', 'Invalid JSON'],
      answer: 0,
      explanation: {
        en: 'The reviver multiplies the price by 1.25 and returns every other value unchanged. The parsed object keeps its name.',
        da: 'Reviveren ganger prisen med 1,25 og returnerer alle andre værdier uændret. Det parsede objekt beholder sit navn.',
      },
    }),
    retire(b.single({
      slug: 'reviver-removes-property',
      section: 'Parsing with a reviver',
      prompt: {
        en: 'A reviver returns undefined for the key "secret". What happens to that property?',
        da: 'En reviver returnerer undefined for nøglen "secret". Hvad sker der med den egenskab?',
      },
      options: [
        { en: 'It is removed from the parsed result.', da: 'Den fjernes fra det parsede resultat.' },
        { en: 'It is set to null.', da: 'Den sættes til null.' },
        { en: 'It keeps its original value.', da: 'Den beholder sin oprindelige værdi.' },
        { en: 'Parsing throws a SyntaxError.', da: 'Parsing kaster en SyntaxError.' },
      ],
      answer: 0,
      explanation: {
        en: 'Returning undefined from a reviver deletes the property. Returning null would keep the key with the value null.',
        da: 'At returnere undefined fra en reviver sletter egenskaben. At returnere null ville beholde nøglen med værdien null.',
      },
    })),
    b.single({
      slug: 'reviver-removes-property-in-code',
      section: 'Parsing with a reviver',
      prompt: {
        en: 'What do the two console.log calls log, in order?',
        da: 'Hvad logger de to console.log-kald, i rækkefølge?',
      },
      code: 'const text = \'{"name":"Alex","secret":"x"}\';\nconst value = JSON.parse(text, (key, item) => {\n    return key === "secret" ? undefined : item;\n});\n\nconsole.log(value.secret);\nconsole.log("secret" in value);',
      language: 'javascript',
      options: [
        { en: 'undefined\nfalse', da: 'undefined\nfalse' },
        { en: 'null\ntrue', da: 'null\ntrue' },
        { en: 'undefined\ntrue', da: 'undefined\ntrue' },
        { en: 'x\ntrue', da: 'x\ntrue' },
      ],
      answer: 0,
      explanation: {
        en: 'Returning undefined from the reviver removes the secret property, so reading it gives undefined and the in check is false. Returning null would have kept the key with a null value.',
        da: 'At returnere undefined fra reviveren fjerner egenskaben secret, så læsning giver undefined, og in-tjekket er false. At returnere null ville have beholdt nøglen med værdien null.',
      },
    }),
    b.single({
      slug: 'reviver-root-key',
      section: 'Parsing with a reviver',
      prompt: {
        en: 'A reviver logs every key it receives while parsing the object shown. Which keys are logged, in order?',
        da: 'En reviver logger hver nøgle, den modtager, mens den parser objektet vist her. Hvilke nøgler logges, og i hvilken rækkefølge?',
      },
      code: 'JSON.parse(\'{"name":"Alex","age":20}\', (key, value) => {\n    console.log(JSON.stringify(key));\n    return value;\n});',
      options: [
        { en: '"name", "age", then "" for the root', da: '"name", "age" og derefter "" for roden' },
        { en: 'Only "name" and "age"', da: 'Kun "name" og "age"' },
        { en: '"" first, then "name" and "age"', da: '"" først, derefter "name" og "age"' },
        { en: 'Only "" for the root', da: 'Kun "" for roden' },
      ],
      answer: 0,
      explanation: {
        en: 'The reviver works from the innermost properties outward and finally visits the root with the empty-string key. It does not see the root first.',
        da: 'Reviveren arbejder fra de inderste egenskaber og udefter og besøger til sidst roden med den tomme streng som nøgle. Den ser ikke roden først.',
      },
    }),
    b.typed({
      slug: 'reviver-scale-price',
      section: 'Parsing with a reviver',
      prompt: {
        en: 'Complete the reviver so the price is multiplied by 1.25 and every other value is returned unchanged. Use the parameters key and value.',
        da: 'Fuldfør reviveren, så prisen ganges med 1,25, og alle andre værdier returneres uændret. Brug parametrene key og value.',
      },
      code: 'const item = JSON.parse(\'{"price":20,"name":"Book"}\', {{answer}});',
      expected: '(key, value) => key === "price" ? value * 1.25 : value',
      alternatives: [
        '(key, value) => (key === "price" ? value * 1.25 : value)',
        "(key, value) => key === 'price' ? value * 1.25 : value",
        '(key, value) => { return key === "price" ? value * 1.25 : value; }',
      ],
      codeCheck:
        'const item = JSON.parse(\'{"price":20,"name":"Book"}\', {{answer}});\nif (item.price !== 25) throw new Error("price not scaled");\nif (item.name !== "Book") throw new Error("other values changed");\nconst second = JSON.parse(\'{"price":8}\', {{answer}});\nif (second.price !== 10) throw new Error("second price not scaled");',
      explanation: {
        en: 'The reviver receives each key and value and returns the replacement value. Price is scaled, all other values pass through, including the root object.',
        da: 'Reviveren modtager hver nøgle og værdi og returnerer erstatningsværdien. Prisen skaleres, og alle andre værdier sendes videre, inklusive rodobjektet.',
      },
    }),

    // JSON.stringify()
    b.output({
      slug: 'stringify-compact',
      section: '`JSON.stringify()`',
      code: 'const person = { name: "Alex", age: 20 };\nconsole.log(JSON.stringify(person));',
      options: ['{"name":"Alex","age":20}', '{ name: "Alex", age: 20 }', '{"name": "Alex", "age": 20}', '{"name":"Alex","age":"20"}'],
      answer: 0,
      explanation: {
        en: 'Without an indentation argument, stringify adds no spaces between JSON tokens. It quotes the keys and the string "Alex" but leaves the number 20 unquoted.',
        da: 'Uden et argument til indrykning tilføjer stringify ikke mellemrum mellem delene af JSON-teksten. Den sætter nøglerne og strengen "Alex" i anførselstegn, men ikke tallet 20.',
      },
    }),
    b.output({
      slug: 'stringify-indent',
      section: '`JSON.stringify()`',
      code: 'const person = { name: "Alex", age: 20 };\nconsole.log(JSON.stringify(person, null, 2));',
      options: [
        '{\n  "name": "Alex",\n  "age": 20\n}',
        '{\n    "name": "Alex",\n    "age": 20\n}',
        '{"name": "Alex", "age": 20}',
        '{\n  "name": "Alex",\n  "age": "20"\n}',
      ],
      answer: 0,
      explanation: {
        en: 'The third argument sets indentation, so 2 gives two spaces per level. The second argument null means no replacer.',
        da: 'Det tredje argument angiver indrykning, så 2 giver to mellemrum pr. niveau. Det andet argument null betyder ingen replacer.',
      },
    }),
    b.output({
      slug: 'replacer-property-array',
      section: '`JSON.stringify()`',
      code: 'const person = { name: "Alex", age: 20, city: "Horsens" };\nconsole.log(JSON.stringify(person, ["name", "city"]));',
      options: [
        '{"name":"Alex","city":"Horsens"}',
        '{"name":"Alex","age":20,"city":"Horsens"}',
        '["Alex","Horsens"]',
        '{"name":"Alex"}',
      ],
      answer: 0,
      explanation: {
        en: 'An array as the second argument selects which properties are included, in the order listed. age is left out because it is not named.',
        da: 'Et array som det andet argument vælger, hvilke egenskaber der medtages, i den angivne rækkefølge. age udelades, fordi den ikke er nævnt.',
      },
    }),

    // Values that do not round-trip
    b.output({
      slug: 'omit-and-nullify',
      section: 'Values that do not round-trip',
      code: 'console.log(JSON.stringify({ a: undefined, b: null, c: NaN }));',
      options: ['{"b":null,"c":null}', '{"a":undefined,"b":null,"c":NaN}', '{"b":null}', '{"a":null,"b":null,"c":null}'],
      answer: 0,
      explanation: {
        en: 'undefined properties are omitted from objects, while null and NaN properties are kept and NaN becomes null. JSON has no undefined or NaN.',
        da: 'Egenskaber med undefined udelades fra objekter, mens egenskaber med null og NaN beholdes, og NaN bliver null. JSON har hverken undefined eller NaN.',
      },
    }),
    b.output({
      slug: 'array-undefined-infinity',
      section: 'Values that do not round-trip',
      code: 'console.log(JSON.stringify([undefined, Infinity]));',
      options: ['[null,null]', '[undefined,null]', '["undefined","Infinity"]', '[]'],
      answer: 0,
      explanation: {
        en: '`JSON.stringify` writes `null` for both `undefined` and `Infinity` in an array. In an object, it omits properties with the value `undefined` but still writes `null` for `Infinity`.',
        da: 'I et array skriver `JSON.stringify` `null` for både `undefined` og `Infinity`. I et objekt udelader den egenskaber med værdien `undefined`, men skriver stadig `null` for `Infinity`.',
      },
    }),
    b.single({
      slug: 'stringify-undefined-result',
      section: 'Values that do not round-trip',
      prompt: {
        en: 'What does `JSON.stringify(undefined)` return?',
        da: 'Hvad returnerer `JSON.stringify(undefined)`?',
      },
      options: [
        { en: 'The JavaScript value undefined, not a string', da: 'JavaScript-værdien undefined, ikke en streng' },
        { en: 'The string "undefined"', da: 'Strengen "undefined"' },
        { en: 'The string "null"', da: 'Strengen "null"' },
        { en: 'It throws a TypeError', da: 'Den kaster en TypeError' },
      ],
      answer: 0,
      explanation: {
        en: 'A top-level `undefined` has no JSON representation, so `stringify` returns `undefined` itself. The string `"undefined"` is not valid JSON.',
        da: 'En `undefined`-værdi på topniveau har ingen JSON-repræsentation, så `stringify` returnerer `undefined` selv. Strengen `"undefined"` er ikke gyldig JSON.',
      },
    }),
    b.matrix({
      slug: 'serialization-fates',
      section: 'Values that do not round-trip',
      prompt: {
        en: 'Use JSON.stringify() and JSON.parse() without a replacer, reviver or custom toJSON. Is each statement true or false?',
        da: 'Brug JSON.stringify() og JSON.parse() uden replacer, reviver eller en brugerdefineret toJSON-metode. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'A function value in an object is omitted from the JSON text.', da: 'En funktionsværdi i et objekt udelades fra JSON-teksten.' }, 0],
        [{ en: 'A symbol-keyed property is ignored by JSON.stringify.', da: 'En egenskab med symbol som nøgle ignoreres af JSON.stringify.' }, 0],
        [{ en: 'A BigInt value serialises without error.', da: 'En BigInt-værdi serialiseres uden fejl.' }, 1],
        [{ en: 'A circular reference makes JSON.stringify throw.', da: 'En cirkulær reference får JSON.stringify til at kaste en fejl.' }, 0],
        [{ en: 'A Date is parsed back into a Date object by JSON.parse.', da: 'En Date bliver parset tilbage til et Date-objekt af JSON.parse.' }, 1],
      ],
      explanation: {
        en: 'Functions and symbol-keyed properties disappear, BigInt and circular references throw, and Dates become ISO strings that parse back only as strings.',
        da: 'Funktioner og egenskaber med symbol som nøgle forsvinder, BigInt og cirkulære referencer kaster fejl, og Dates bliver ISO-strenge, der kun parses tilbage som strenge.',
      },
    }),
    b.categorise({
      slug: 'round-trip-or-not',
      section: 'Values that do not round-trip',
      prompt: {
        en: 'Sort each value by whether it keeps the same data and types after JSON.stringify and JSON.parse. Compare contents, not object identity. Assume ordinary finite numbers in the plain object.',
        da: 'Sortér hver værdi efter, om den bevarer data og typer efter JSON.stringify og JSON.parse. Sammenlign indhold frem for objektidentitet. Antag, at det almindelige objekt kun indeholder almindelige endelige tal som talværdier.',
      },
      categories: [
        { en: 'Comes back equivalent', da: 'Kommer tilbage som en tilsvarende værdi' },
        { en: 'Does not come back equivalent', da: 'Kommer ikke tilbage som en tilsvarende værdi' },
      ],
      items: [
        [{ en: 'A plain object with string and number values', da: 'Et almindeligt objekt med streng- og talværdier' }, 0],
        [{ en: 'An array of booleans', da: 'Et array af booleans' }, 0],
        [{ en: 'NaN in an object property', da: 'NaN i en objektegenskab' }, 1],
        [{ en: 'A Date value', da: 'En Date-værdi' }, 1],
        [{ en: 'A property whose value is a function', da: 'En egenskab, hvis værdi er en funktion' }, 1],
        [{ en: 'undefined in an array position', da: 'undefined i en arrayposition' }, 1],
      ],
      explanation: {
        en: 'The plain object and the boolean array keep their data. `NaN` becomes `null`, a valid `Date` becomes an ISO string, function-valued properties disappear, and `undefined` becomes `null` in an array.',
        da: 'Det almindelige objekt og arrayet med booleske værdier bevarer deres data. `NaN` bliver `null`, en gyldig `Date` bliver en ISO-streng, egenskaber med funktioner udelades, og `undefined` bliver `null` i et array.',
      },
    }),

    // JSON from storage or a response
    b.single({
      slug: 'storage-null-check',
      section: 'JSON from storage or a response',
      prompt: {
        en: 'A settings value may be missing from localStorage. Which code checks for the missing value before parsing the stored text?',
        da: 'En indstillingsværdi kan mangle i localStorage. Hvilken kode kontrollerer, om værdien mangler, før den parser den lagrede tekst?',
      },
      options: [
        { en: 'const raw = localStorage.getItem("settings");\nconst settings = raw === null ? null : JSON.parse(raw);', da: 'const raw = localStorage.getItem("settings");\nconst settings = raw === null ? null : JSON.parse(raw);' },
        { en: 'const settings = JSON.parse(localStorage.getItem("settings"));', da: 'const settings = JSON.parse(localStorage.getItem("settings"));' },
        { en: 'const settings = localStorage.getItem("settings").json();', da: 'const settings = localStorage.getItem("settings").json();' },
        { en: 'const settings = JSON.stringify(localStorage.getItem("settings"));', da: 'const settings = JSON.stringify(localStorage.getItem("settings"));' },
      ],
      answer: 0,
      explanation: {
        en: '`getItem` returns `null` for a missing key, and `JSON.parse(null)` gives `null`, so an explicit check makes the missing case clear. The second option hides it, and the others do not parse the stored text.',
        da: '`getItem` returnerer `null` for en manglende nøgle, og `JSON.parse(null)` giver `null`, så en eksplicit kontrol gør det manglende tilfælde tydeligt. Den anden mulighed skjuler det, og de øvrige parser ikke den lagrede tekst.',
      },
    }),
    b.single({
      slug: 'response-json-already-parsed',
      section: 'JSON from storage or a response',
      prompt: {
        en: 'await response.json() succeeded. Does the returned value need any more parsing?',
        da: 'await response.json() lykkedes. Skal du parse den returnerede værdi igen?',
      },
      options: [
        { en: 'Use it directly, because it is already the parsed value.', da: 'Bruge det direkte, fordi det allerede er den parsede værdi.' },
        { en: 'Pass it to JSON.parse once more to be safe.', da: 'Sende det gennem JSON.parse én gang mere for at være sikker.' },
        { en: 'Call JSON.stringify on it before reading properties.', da: 'Kalde JSON.stringify på det, før egenskaber læses.' },
        { en: 'Read it twice, because the body is a stream.', da: 'Læse det to gange, fordi bodyen er en stream.' },
      ],
      answer: 0,
      explanation: {
        en: 'response.json() reads and parses the body asynchronously and resolves to the parsed value. Parsing it again would convert an object to text and usually throw a SyntaxError.',
        da: 'response.json() læser og parser bodyen asynkront og giver den parsede værdi. At parse den igen ville konvertere et objekt til tekst og som regel kaste en SyntaxError.',
      },
    }),
    b.bug({
      slug: 'double-parse-response',
      section: 'JSON from storage or a response',
      prompt: {
        en: 'The server returns the JSON object `{"name":"Book"}`. This module script should log Book, but it throws a SyntaxError. Mark the line with the bug.',
        da: 'Serveren returnerer JSON-objektet `{"name":"Book"}`. Dette modulscript skal udskrive Book, men det kaster en SyntaxError. Markér linjen med fejlen.',
      },
      code: 'const response = await fetch("/api/item");\nconst data = await response.json();\nconst item = JSON.parse(data);\nconsole.log(item.name);',
      line: 3,
      explanation: {
        en: 'Awaiting response.json() gives you the object. JSON.parse converts that object to "[object Object]", which cannot be parsed as JSON. Read data.name directly.',
        da: 'Når du afventer response.json(), får du objektet. JSON.parse gør det til strengen "[object Object]", som ikke er gyldig JSON. Læs data.name direkte.',
      },
    }),
    retire(b.match({
      slug: 'json-method-jobs',
      section: 'JSON from storage or a response',
      prompt: {
        en: 'Match each method or argument with its job.',
        da: 'Match hver metode eller argument med dens opgave.',
      },
      pairs: [
        [{ code: 'JSON.parse(text)' }, { en: 'Reads JSON text and returns a JavaScript value', da: 'Læser JSON-tekst og returnerer en JavaScript-værdi' }],
        [{ code: 'JSON.stringify(value)' }, { en: 'Turns a JavaScript value into JSON text', da: 'Gør en JavaScript-værdi til JSON-tekst' }],
        [{ code: 'response.json()' }, { en: 'Reads and parses a response body asynchronously', da: 'Læser og parser en response-body asynkront' }],
        [{ code: 'reviver' }, { en: 'Transforms or removes parsed properties', da: 'Ændrer eller fjerner parsede egenskaber' }],
        [{ code: 'replacer' }, { en: 'Selects or transforms properties during stringify', da: 'Vælger eller ændrer egenskaber under stringify' }],
      ],
      explanation: {
        en: 'parse and stringify go in opposite directions. response.json() is an asynchronous parse of a body, and the reviver and replacer customise parse and stringify respectively.',
        da: 'parse og stringify går i hver sin retning. response.json() er en asynkron parsing af en body, og reviver og replacer tilpasser henholdsvis parse og stringify.',
      },
    })),
    b.multi({
      slug: 'valid-json-shape',
      section: 'JSON from storage or a response',
      prompt: {
        en: 'A stored value parses without error. Why should the code still check its shape? Select all that apply.',
        da: 'En lagret værdi bliver parset uden fejl. Hvorfor skal koden stadig kontrollere dens form? Vælg alle, der passer.',
      },
      options: [
        { en: 'Valid JSON may be a primitive instead of the expected object.', da: 'Gyldig JSON kan være en primitiv værdi i stedet for det forventede objekt.' },
        { en: 'Valid JSON may be an object that lacks the expected properties.', da: 'Gyldig JSON kan være et objekt, der mangler de forventede egenskaber.' },
        { en: 'JSON.parse throws whenever a property is missing.', da: 'JSON.parse kaster en fejl, når en egenskab mangler.' },
        { en: 'A parse error proves the stored value has the right type.', da: 'En parsefejl beviser, at den lagrede værdi har den rigtige type.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Parsing only checks that the text is JSON, not that it matches the expected shape. Reading a property of `null` or a primitive can then fail or give `undefined`.',
        da: 'Parsing kontrollerer kun, at teksten er JSON, ikke at den matcher den forventede form. At læse en egenskab fra `null` eller en primitiv værdi kan derefter fejle eller give `undefined`.',
      },
    }),
  ],
};
