import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.10-objects';
const b = poolBuilder('web1', noteId, ['web1.js-functions']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Dot and bracket access
    b.output({
      slug: 'bracket-vs-dot',
      section: 'Dot and bracket access',
      code: 'const key = "age";\nconst person = { name: "Alex", age: 20 };\nconsole.log(person[key]);\nconsole.log(person.key);',
      options: ['20\nundefined', '20\n20', 'age\nundefined', 'undefined\nundefined'],
      answer: 0,
      explanation: {
        en: '`person[key]` evaluates the variable `key` and reads the `age` property, so it logs `20`. `person.key` looks for a literal property named `key`, which does not exist, so it logs `undefined`.',
        da: '`person[key]` evaluerer variablen `key` og læser egenskaben `age`, så den logger `20`. `person.key` leder efter en egenskab, der bogstaveligt hedder `key`, og den findes ikke, så den logger `undefined`.',
      },
    }),
    b.single({
      slug: 'bracket-for-spaced-name',
      section: 'Dot and bracket access',
      prompt: {
        en: 'Which expression reads the value of the property named "home town" on person?',
        da: 'Hvilket udtryk læser værdien af egenskaben med navnet "home town" på person?',
      },
      options: [
        { en: 'person["home town"]', da: 'person["home town"]' },
        { en: 'person.home town', da: 'person.home town' },
        { en: 'person[home town]', da: 'person[home town]' },
        { en: 'person."home town"', da: 'person."home town"' },
      ],
      answer: 0,
      explanation: {
        en: 'Use square brackets and the string "home town" as the key. An unquoted name like town would refer to a variable. Dot notation cannot include a space in the property name.',
        da: 'Brug firkantede parenteser med strengen "home town" som nøgle. Et navn uden anførselstegn, f.eks. town, ville henvise til en variabel. Med punktnotation kan egenskabsnavnet ikke indeholde mellemrum.',
      },
    }),
    b.bug({
      slug: 'dot-with-variable-name',
      section: 'Dot and bracket access',
      prompt: {
        en: 'The code should log 20, but it logs undefined. Mark the line with the bug.',
        da: 'Koden skal logge 20, men den logger undefined. Markér linjen med fejlen.',
      },
      code: 'const field = "age";\nconst person = { name: "Alex", age: 20 };\nconsole.log(person.field);',
      line: 3,
      explanation: {
        en: 'person.field reads a property literally named field. The value of the variable field is only used with brackets: person[field].',
        da: 'person.field læser en egenskab, der bogstaveligt hedder field. Værdien af variablen field bruges kun med klammer: person[field].',
      },
    }),
    b.single({
      slug: 'delete-property',
      section: 'Dot and bracket access',
      prompt: {
        en: '`person` is `{ name: "Alex", age: 20 }`. What does `console.log(person.age)` print after `delete person.age`?',
        da: '`person` er `{ name: "Alex", age: 20 }`. Hvad udskriver `console.log(person.age)`, efter `delete person.age` er kørt?',
      },
      options: [
        { en: 'undefined', da: 'undefined' },
        { en: '20', da: '20' },
        { en: 'null', da: 'null' },
        { en: 'It throws a TypeError.', da: 'Den kaster en TypeError.' },
      ],
      answer: 0,
      explanation: {
        en: '`delete` removes the `age` property from the object. Reading a property that no longer exists gives `undefined`; it is not set to `null`. Deleting an ordinary configurable own property such as `age` does not throw, but non-configurable properties can fail or throw in strict mode.',
        da: '`delete` fjerner egenskaben `age` fra objektet. Læsning af en egenskab, der ikke længere findes, giver `undefined`; den sættes ikke til `null`. Sletning af en almindelig konfigurerbar egen egenskab som `age` kaster ikke en fejl, men ikke-konfigurerbare egenskaber kan fejle eller kaste en fejl i strict mode.',
      },
    }),

    // Methods and `this`
    b.single({
      slug: 'extracted-method-loses-receiver',
      section: 'Methods and `this`',
      prompt: {
        en: 'What is the problem with calling `greet` after it has been extracted from `person`?',
        da: 'Hvad er problemet med at kalde `greet`, efter den er trukket ud af `person`?',
      },
      code: 'const person = {\n  name: "Alex",\n  greet() {\n    return `Hello, ${this.name}`;\n  },\n};\nconst greet = person.greet;\nconsole.log(greet());',
      options: [
        { en: 'this no longer refers to person, so the method cannot read person.name.', da: '`this` peger ikke længere på `person`, så metoden kan ikke læse `person.name`.' },
        { en: 'this still refers to person, because the method was defined inside the object.', da: '`this` peger stadig på `person`, fordi metoden blev defineret inde i objektet.' },
        { en: 'this refers to the greet variable, which has no name property.', da: '`this` peger på variablen `greet`, som ikke har nogen `name`-egenskab.' },
        { en: 'person.greet is not a function once it is stored in another variable.', da: '`person.greet` er ikke en funktion, når den gemmes i en anden variabel.' },
      ],
      answer: 0,
      explanation: {
        en: 'Extracting the method drops the receiver: a plain call does not make `person` the value of `this`. The function body still exists, but `this.name` no longer reaches `person`.',
        da: 'Når metoden trækkes ud, mistes modtageren: et almindeligt kald gør ikke `person` til værdien af `this`. Funktionskroppen findes stadig, men `this.name` når ikke længere `person`.',
      },
    }),
    b.typed({
      slug: 'bind-method',
      section: 'Methods and `this`',
      prompt: {
        en: '`person.greet()` uses `this.name` and returns `"Hello, Alex"`. Fill in the blank so a separate call to `greet()` still uses `person` as `this`.',
        da: '`person.greet()` bruger `this.name` og returnerer `"Hello, Alex"`. Udfyld feltet, så et separat kald til `greet()` stadig bruger `person` som `this`.',
      },
      code: 'const greet = {{answer}};',
      expected: 'person.greet.bind(person)',
      alternatives: ['() => person.greet()', 'function () { return person.greet(); }'],
      codeCheck:
        'const person = {\n  name: "Alex",\n  greet() {\n    return `Hello, ${this.name}`;\n  },\n};\nconst greet = {{answer}};\nif (greet() !== "Hello, Alex") throw new Error("receiver lost");',
      explanation: {
        en: '`bind` creates a function whose `this` is fixed to `person`. An arrow function that calls `person.greet()` also works because the call itself supplies the receiver.',
        da: '`bind` opretter en funktion, hvor `this` er låst til `person`. En arrow-funktion, der kalder `person.greet()`, virker også, fordi selve kaldet giver modtageren.',
      },
    }),
    { ...b.single({
      slug: 'arrow-has-no-own-this',
      section: 'Methods and `this`',
      prompt: {
        en: 'Why should an arrow function not replace a method that uses this?',
        da: 'Hvorfor bør en arrow-funktion ikke erstatte en metode, der bruger this?',
      },
      options: [
        { en: 'An arrow function has no this of its own; it uses this from the surrounding scope.', da: 'En arrow-funktion har ikke sin egen this; den bruger this fra det omgivende scope.' },
        { en: 'An arrow function cannot be stored as an object property.', da: 'En arrow-funktion kan ikke gemmes som en egenskab på et objekt.' },
        { en: 'An arrow function cannot return a template literal.', da: 'En arrow-funktion kan ikke returnere en template literal.' },
        { en: 'An arrow function always binds this to the object that calls it.', da: 'En arrow-funktion binder altid this til det objekt, der kalder den.' },
      ],
      answer: 0,
      explanation: {
        en: 'Arrow functions inherit this from where they are written, so a method written as an arrow does not get the object as its receiver. Ordinary methods do get the receiver.',
        da: 'Arrow-funktioner arver this fra det sted, hvor de er skrevet, så en metode skrevet som en arrow får ikke objektet som modtager. Almindelige metoder får modtageren.',
      },
    }), retired: true },

    // Shorthand and computed keys
    b.output({
      slug: 'shorthand-and-computed-keys',
      section: 'Shorthand and computed keys',
      code: 'const first = "Sam";\nconst key = "score";\nconst player = { first, [key]: 42 };\nconsole.log(Object.keys(player).join(","));\nconsole.log(player.score);',
      options: ['first,score\n42', 'first,key\n42', 'Sam,score\n42', 'first,score\nundefined'],
      answer: 0,
      explanation: {
        en: '{ first } is shorthand for first: first, so the property is named first. { [key]: 42 } uses the value of key, score, as the property name.',
        da: '{ first } er kort form for first: first, så egenskaben hedder first. { [key]: 42 } bruger værdien af key, score, som egenskabsnavn.',
      },
    }),
    b.typed({
      slug: 'computed-property',
      section: 'Shorthand and computed keys',
      prompt: {
        en: 'Complete the object literal so it gets a property named by the value of field, with the value 20.',
        da: 'Udfyld objektliteralet, så den får en egenskab opkaldt efter værdien af field, med værdien 20.',
      },
      code: 'const field = "age";\nconst person = { name: "Alex", {{answer}} };',
      expected: '[field]: 20',
      codeCheck:
        'const field = "age";\nconst person = { name: "Alex", {{answer}} };\nif (person.age !== 20) throw new Error("computed key");',
      explanation: {
        en: 'Square brackets around the key expression make it computed: the value of field, age, becomes the property name. Without them the property would literally be called field.',
        da: 'Klammer omkring nøgleudtrykket gør det beregnet: værdien af field, age, bliver egenskabsnavnet. Uden klammer ville egenskaben bogstaveligt hedde field.',
      },
    }),

    // Destructuring
    b.output({
      slug: 'rename-and-default',
      section: 'Destructuring',
      code: 'const data = { name: "Sam", age: 22 };\nconst { name: firstName, age, city = "Unknown" } = data;\nconsole.log(firstName, age, city);',
      options: ['Sam 22 Unknown', 'Sam 22 undefined', 'undefined 22 Unknown', 'Sam undefined Unknown'],
      answer: 0,
      explanation: {
        en: 'name: firstName stores data.name in the local variable firstName. age reads data.age. There is no city property, so city uses the default "Unknown".',
        da: 'name: firstName gemmer data.name i den lokale variabel firstName. age læser data.age. Der er ingen city-egenskab, så city får standardværdien "Unknown".',
      },
    }),
    b.single({
      slug: 'destructuring-default-only-undefined',
      section: 'Destructuring',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const settings = { theme: null };\nconst { theme = "light" } = settings;\nconsole.log(theme);',
      options: [
        { en: 'null', da: 'null' },
        { en: 'light', da: 'light' },
        { en: 'undefined', da: 'undefined' },
        { en: 'It throws a TypeError.', da: 'Det kaster en TypeError.' },
      ],
      answer: 0,
      explanation: {
        en: 'A destructuring default applies only when the property value is undefined. null is a present value, so theme stays null.',
        da: 'En standardværdi i destructuring bruges kun, når egenskabens værdi er undefined. null er en tilstedeværende værdi, så theme forbliver null.',
      },
    }),
    b.multi({
      slug: 'valid-destructuring',
      section: 'Destructuring',
      prompt: {
        en: 'point is { x: 10, y: 20 }. Which declarations work with point? Select all that apply.',
        da: 'point er { x: 10, y: 20 }. Hvilke deklarationer virker med point? Vælg alle, der passer.',
      },
      code: 'const point = { x: 10, y: 20 };',
      options: [
        { en: 'const { x, y } = point;', da: 'const { x, y } = point;' },
        { en: 'const { x: horizontal, y: vertical } = point;', da: 'const { x: horizontal, y: vertical } = point;' },
        { en: 'const { z = 0 } = point;', da: 'const { z = 0 } = point;' },
        { en: 'const [x, y] = point;', da: 'const [x, y] = point;' },
        { en: 'const { x: } = point;', da: 'const { x: } = point;' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Object destructuring can take plain names, renamed bindings and defaults. Square brackets are array destructuring, which needs an iterable, and a colon must be followed by a target name.',
        da: 'Objektdestructuring kan bruge almindelige navne, omdøbte bindinger og standardværdier. Klammer er array-destructuring, som kræver en iterable, og et kolon skal efterfølges af et navn.',
      },
    }),

    // References and shallow copies
    b.output({
      slug: 'spread-shares-nested-object',
      section: 'References and shallow copies',
      code: 'const original = { name: "Alex", address: { city: "Horsens" } };\nconst copy = { ...original };\ncopy.name = "Sam";\ncopy.address.city = "Aarhus";\nconsole.log(original.name, original.address.city);',
      options: ['Alex Aarhus', 'Sam Aarhus', 'Alex Horsens', 'Sam Horsens'],
      answer: 0,
      explanation: {
        en: 'Spread copies the outer object, so changing copy.name leaves original.name alone. address is still the same nested object, so changing its city is visible through original too.',
        da: 'Spread kopierer det ydre objekt, så ændringen af copy.name ikke påvirker original.name. address er stadig det samme indre objekt, så ændringen af city ses også gennem original.',
      },
    }),
    b.single({
      slug: 'structured-clone-functions',
      section: 'References and shallow copies',
      prompt: {
        en: 'In an object literal, original defines name, a nested address object and a greet() method. What happens when you call structuredClone(original)?',
        da: 'Objektet original er skrevet som et objektliteral med name, et indlejret address-objekt og en greet()-metode. Hvad sker der, når du kalder structuredClone(original)?',
      },
      options: [
        { en: 'It cannot clone the greet function, so structuredClone is not suitable for this object.', da: 'Den kan ikke klone greet-funktionen, så structuredClone passer ikke til dette objekt.' },
        { en: 'It copies the function as a separate function object.', da: 'Den kopierer funktionen som et separat funktionsobjekt.' },
        { en: 'It removes the function and deep-copies the rest without complaint.', da: 'Den fjerner funktionen og dybdekopierer resten uden problemer.' },
        { en: 'It copies only the outer object, so address stays shared.', da: 'Den kopierer kun det ydre objekt, så address forbliver delt.' },
      ],
      answer: 0,
      explanation: {
        en: 'structuredClone(original) throws DataCloneError because greet is a function. It returns no clone. Without greet, the nested address would be copied if it contains only supported data.',
        da: 'structuredClone(original) kaster DataCloneError, fordi greet er en funktion. Der returneres ingen kopi. Uden greet ville det indlejrede address-objekt blive kopieret, hvis det kun indeholder understøttede data.',
      },
    }),
    b.match({
      slug: 'copy-kinds',
      section: 'References and shallow copies',
      prompt: {
        en: 'Match each assignment to what it gives you.',
        da: 'Match hver tildeling med det, den giver dig.',
      },
      pairs: [
        [{ code: 'const alias = original;' }, { en: 'Another name for the same object', da: 'Et andet navn for det samme objekt' }],
        [{ code: 'const copy = { ...original };' }, { en: 'A new outer object with shared nested objects', da: 'Et nyt ydre objekt med delte indre objekter' }],
        [{ code: 'const deep = structuredClone(original);' }, { en: 'A deep copy of supported data', da: 'En dyb kopi af understøttede data' }],
      ],
      explanation: {
        en: 'Assignment copies the reference, spread copies one level, and structuredClone copies supported nested data deeply.',
        da: 'Tildeling kopierer referencen, spread kopierer ét niveau, og structuredClone kopierer understøttede indlejrede data dybt.',
      },
    }),
    { ...b.matrix({
      slug: 'copy-facts',
      section: 'References and shallow copies',
      prompt: {
        en: 'Is each statement about object copies true or false?',
        da: 'Er hvert udsagn om objektkopier sandt eller falsk?',
      },
      rows: [
        [{ en: 'Assigning an object to another variable copies it deeply.', da: 'Tildeling af et objekt til en anden variabel kopierer det dybt.' }, 1],
        [{ en: 'Spread creates a new outer object.', da: 'Spread opretter et nyt ydre objekt.' }, 0],
        [{ en: 'Changing a nested object through a spread copy can change the original.', da: 'Ændring af et indlejret objekt gennem en spread-kopi kan ændre originalen.' }, 0],
        [{ en: 'Object.assign({}, original) makes a deep copy.', da: 'Object.assign({}, original) laver en dyb kopi.' }, 1],
      ],
      explanation: {
        en: 'Only structuredClone (for supported data) is deep here. Assignment shares the whole object, and both spread and Object.assign copy just the outer level.',
        da: 'Kun structuredClone (for understøttede data) er dyb her. Tildeling deler hele objektet, og både spread og Object.assign kopierer kun det ydre niveau.',
      },
    }), retired: true },
    b.multi({
      slug: 'copy-facts.v2',
      section: 'References and shallow copies',
      prompt: {
        en: 'The code copies one object in three ways. Which statements are true? Select all that apply.',
        da: 'Koden kopierer ét objekt på tre måder. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: 'const original = { name: "Alex", address: { city: "Horsens" } };\nconst spread = { ...original };\nconst assigned = Object.assign({}, original);\nconst deep = structuredClone(original);',
      options: [
        { en: 'Changing spread.name changes original.name.', da: 'Ændring af spread.name ændrer original.name.' },
        { en: 'Changing spread.address.city changes original.address.city.', da: 'Ændring af spread.address.city ændrer original.address.city.' },
        { en: 'Changing assigned.address.city changes original.address.city.', da: 'Ændring af assigned.address.city ændrer original.address.city.' },
        { en: 'Changing deep.address.city changes original.address.city.', da: 'Ændring af deep.address.city ændrer original.address.city.' },
        { en: 'Object.assign({}, original) creates a new outer object.', da: 'Object.assign({}, original) opretter et nyt ydre objekt.' },
      ],
      answers: [1, 2, 4],
      explanation: {
        en: '{ ...original } and Object.assign({}, original) both create a new outer object but share address, so nested writes are visible through original. structuredClone copies the nested data too, so deep is independent.',
        da: '{ ...original } og Object.assign({}, original) opretter begge et nyt ydre objekt, men deler address, så skrivninger i det indlejrede objekt ses gennem original. structuredClone kopierer også de indlejrede data, så deep er uafhængig.',
      },
    }),

    // Keys, values, and entries
    b.output({
      slug: 'entries-loop',
      section: 'Keys, values, and entries',
      code: 'const scores = { ada: 9, bo: 7 };\nfor (const [name, score] of Object.entries(scores)) {\n  console.log(`${name}=${score}`);\n}',
      options: ['ada=9\nbo=7', 'ada\nbo', '9\n7', 'ada,9\nbo,7'],
      answer: 0,
      explanation: {
        en: 'Object.entries gives [key, value] pairs. Destructuring names them name and score, and the template literal prints ada=9 and bo=7 on separate lines.',
        da: 'Object.entries giver [nøgle, værdi]-par. Destructuring giver dem navnene name og score, og template literalen udskriver ada=9 og bo=7 på hver sin linje.',
      },
    }),
    b.single({
      slug: 'in-checks-inherited',
      section: 'Keys, values, and entries',
      prompt: {
        en: 'person is { name: "Alex" }. Which expression is true because in also checks inherited properties?',
        da: 'person er { name: "Alex" }. Hvilket udtryk er sandt, fordi in også kontrollerer nedarvede egenskaber?',
      },
      options: [
        { en: '"toString" in person', da: '"toString" in person' },
        { en: 'Object.hasOwn(person, "toString")', da: 'Object.hasOwn(person, "toString")' },
        { en: 'Object.keys(person).includes("toString")', da: 'Object.keys(person).includes("toString")' },
        { en: 'Object.values(person).includes("toString")', da: 'Object.values(person).includes("toString")' },
      ],
      answer: 0,
      explanation: {
        en: 'toString comes from Object.prototype, not from person itself. in walks the prototype chain, while Object.hasOwn, Object.keys and Object.values only see own properties.',
        da: 'toString kommer fra Object.prototype og ikke fra person selv. in går op gennem prototypekæden, mens Object.hasOwn, Object.keys og Object.values kun ser egne egenskaber.',
      },
    }),
    b.typed({
      slug: 'own-keys-expression',
      section: 'Keys, values, and entries',
      prompt: {
        en: 'Write the expression that returns an array of the own enumerable string-keyed property names of person.',
        da: 'Skriv udtrykket, der returnerer et array med personens egne enumerable egenskabsnavne med strengnøgler.',
      },
      code: 'const names = {{answer}};',
      expected: 'Object.keys(person)',
      codeCheck:
        'const person = { name: "Alex", age: 20 };\nconst names = {{answer}};\nif (!Array.isArray(names) || names.join(",") !== "name,age") throw new Error("own property names");',
      explanation: {
        en: 'Object.keys returns the own enumerable string-keyed property names as an array; symbol-keyed properties are excluded. Object.values would return the values instead.',
        da: 'Object.keys returnerer de egne enumerable egenskabsnavne med strengnøgler som et array; egenskaber med symbolnøgler udelades. Object.values ville returnere værdierne i stedet.',
      },
    }),

    // JSON representation
    b.single({
      slug: 'stringify-drops-method',
      section: 'JSON representation',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const person = {\n  name: "Alex",\n  greet() {\n    return "Hi";\n  },\n};\nconsole.log(JSON.stringify(person));',
      options: [
        { en: '{"name":"Alex"}', da: '{"name":"Alex"}' },
        { en: '{"name":"Alex","greet":"[Function]"}', da: '{"name":"Alex","greet":"[Function]"}' },
        { en: '{"name":"Alex","greet":null}', da: '{"name":"Alex","greet":null}' },
        { en: '[object Object]', da: '[object Object]' },
      ],
      answer: 0,
      explanation: {
        en: 'JSON carries data, not behaviour. Function-valued properties are left out, so the method does not survive stringify and cannot be restored by parse.',
        da: 'JSON indeholder data, ikke adfærd. Egenskaber med funktioner udelades, så metoden overlever ikke stringify og kan ikke genskabes af parse.',
      },
    }),
    b.single({
      slug: 'parse-creates-new-object',
      section: 'JSON representation',
      prompt: {
        en: 'Suppose `original` is a plain object containing JSON-compatible data. What does `copy === original` give after `const copy = JSON.parse(JSON.stringify(original));`? Why?',
        da: 'Antag, at `original` er et almindeligt objekt med data, der kan gemmes i JSON. Hvad giver `copy === original` efter `const copy = JSON.parse(JSON.stringify(original));`? Hvorfor?',
      },
      options: [
        { en: 'false, because JSON.parse creates a new object', da: 'false, fordi JSON.parse opretter et nyt objekt' },
        { en: 'true, because the values are identical', da: 'true, fordi værdierne er identiske' },
        { en: 'true, because JSON.stringify returns the same object', da: 'true, fordi JSON.stringify returnerer det samme objekt' },
        { en: 'false, because JSON.parse always returns null', da: 'false, fordi JSON.parse altid returnerer null' },
      ],
      answer: 0,
      explanation: {
        en: 'stringify produces JSON text, not an object, and parse builds a fresh object from that text. Equal contents do not make equal references.',
        da: 'stringify producerer JSON-tekst, ikke et objekt, og parse bygger et nyt objekt ud fra teksten. Ens indhold giver ikke samme reference.',
      },
    }),
  ],
};
