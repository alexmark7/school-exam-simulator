import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.08-functions';
const b = poolBuilder('web1', noteId, ['web1.js-functions']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Declarations, expressions, and arrows
    b.output({
      slug: 'declaration-called-early',
      section: 'Declarations, expressions, and arrows',
      code: 'console.log(double(3));\n\nfunction double(value) {\n    return value * 2;\n}',
      options: ['6', 'undefined', 'NaN', '3'],
      answer: 0,
      explanation: {
        en: 'A function declaration can normally be called earlier in its scope, so double already exists at the first line and returns 6.',
        da: 'En funktionsdeklaration kan normalt kaldes tidligere i sit scope, så double findes allerede på den første linje og returnerer 6.',
      },
    }),
    b.output({
      slug: 'arrow-before-initializer',
      section: 'Declarations, expressions, and arrows',
      code: 'try {\n    console.log(square(3));\n} catch (error) {\n    console.log(error.name);\n}\n\nconst square = (value) => value * value;',
      options: ['ReferenceError', '9', 'undefined', 'TypeError'],
      answer: 0,
      explanation: {
        en: 'The arrow is assigned to square only when that line executes. Calling it earlier reads the binding in its temporal dead zone, which throws a ReferenceError.',
        da: 'Arrow-funktionen tildeles square først, når den linje udføres. Kaldes den tidligere, læses bindingen i dens midlertidige døde zone, hvilket kaster en ReferenceError.',
      },
    }),
    { ...b.single({
      slug: 'which-can-be-called-early',
      section: 'Declarations, expressions, and arrows',
      prompt: {
        en: 'Which function can normally be called before the line where it is defined?',
        da: 'Hvilken funktion kan normalt kaldes før den linje, hvor den er defineret?',
      },
      options: [
        { en: 'function double(value) { return value * 2; }', da: 'function double(value) { return value * 2; }' },
        { en: 'const double = function (value) { return value * 2; };', da: 'const double = function (value) { return value * 2; };' },
        { en: 'const double = (value) => value * 2;', da: 'const double = (value) => value * 2;' },
        { en: 'let double = (value) => value * 2;', da: 'let double = (value) => value * 2;' },
      ],
      answer: 0,
      explanation: {
        en: 'A declaration is available throughout its scope. A function expression or arrow is stored in a binding, so it is available only after its initializer runs.',
        da: 'En deklaration er tilgængelig i hele sit scope. Et funktionsudtryk eller en arrow gemmes i en binding og er først tilgængelig, efter initialiseringen er kørt.',
      },
    }), retired: true },
    b.single({
      slug: 'expression-body-return',
      section: 'Declarations, expressions, and arrows',
      prompt: {
        en: 'Which arrow function returns the string "ok" without writing return?',
        da: 'Hvilken arrow-funktion returnerer strengen "ok" uden at skrive return?',
      },
      options: [
        { en: '() => "ok"', da: '() => "ok"' },
        { en: '() => { "ok" }', da: '() => { "ok" }' },
        { en: 'function () { "ok" }', da: 'function () { "ok" }' },
        { en: '() => return "ok"', da: '() => return "ok"' },
      ],
      answer: 0,
      explanation: {
        en: 'An expression-bodied arrow returns its expression automatically. A block body needs an explicit return, so () => { "ok" } returns undefined.',
        da: 'En arrow med udtrykskrop returnerer automatisk sit udtryk. En blokkrop kræver et eksplicit return, så () => { "ok" } returnerer undefined.',
      },
    }),
    b.typed({
      slug: 'arrow-object-literal',
      section: 'Declarations, expressions, and arrows',
      prompt: {
        en: 'Write the body of the arrow so makeUser() returns a new object with active set to true. Use an arrow with an expression body.',
        da: 'Skriv kroppen af arrow-funktionen, så makeUser() returnerer et nyt objekt med active sat til true. Brug en arrow med udtrykskrop.',
      },
      code: 'const makeUser = () => {{answer}};',
      expected: '({ active: true })',
      alternatives: ['({active: true})'],
      codeCheck:
        'const makeUser = () => {{answer}};\n\nconst user = makeUser();\nif (user.active !== true) throw new Error("active is not true");\nif (Object.keys(user).length !== 1) throw new Error("wrong shape");',
      explanation: {
        en: 'Wrap the object in parentheses: ({ active: true }). Without them JavaScript reads { active: true } as a block with a label, and the function returns undefined.',
        da: 'Sæt parenteser om objektet: ({ active: true }). Uden parenteserne læser JavaScript { active: true } som en blok med et mærke, og funktionen returnerer undefined.',
      },
    }),

    // Default and rest parameters
    b.output({
      slug: 'default-with-null',
      section: 'Default and rest parameters',
      code: 'function greet(name = "Guest") {\n    return `Hello, ${name}`;\n}\n\nconsole.log(greet());\nconsole.log(greet(undefined));\nconsole.log(greet(null));',
      options: ['Hello, Guest\nHello, Guest\nHello, null', 'Hello, Guest\nHello, null\nHello, null', 'Hello, Guest\nHello, Guest\nHello, Guest', 'Hello, undefined\nHello, undefined\nHello, null'],
      answer: 0,
      explanation: {
        en: 'The default applies if you omit the argument or pass undefined. If you pass null, name is null and the template inserts the text "null".',
        da: 'Funktionen bruger standardværdien, hvis du udelader argumentet eller giver undefined. Giver du null, bliver name til null, og skabelonstrengen indsætter teksten "null".',
      },
    }),
    b.output({
      slug: 'rest-collects-array',
      section: 'Default and rest parameters',
      code: 'function total(...numbers) {\n    return numbers.reduce((sum, number) => sum + number, 0);\n}\n\nconsole.log(total(2, 3, 4));\nconsole.log(total());',
      options: ['9\n0', '9\nundefined', '5\n0', '9\n9'],
      answer: 0,
      explanation: {
        en: 'The rest parameter collects the remaining arguments into an array, so reduce sums 2, 3, and 4 to 9. With no arguments the array is empty and the starting value 0 is returned.',
        da: 'Rest-parameteren samler de resterende argumenter i et array, så reduce lægger 2, 3 og 4 sammen til 9. Uden argumenter er arrayet tomt, og startværdien 0 returneres.',
      },
    }),
    b.typed({
      slug: 'default-guest-name',
      section: 'Default and rest parameters',
      prompt: {
        en: 'Set the default for name to Guest, using a string literal in single or double quotes.',
        da: 'Giv name standardværdien Guest som en strengliteral med enkelte eller dobbelte anførselstegn.',
      },
      code: 'function greet(name = {{answer}}) {\n    return `Hello, ${name}`;\n}',
      expected: '"Guest"',
      alternatives: ["'Guest'"],
      codeCheck:
        'function greet(name = {{answer}}) {\n    return `Hello, ${name}`;\n}\n\nif (greet() !== "Hello, Guest") throw new Error("missing default");\nif (greet(undefined) !== "Hello, Guest") throw new Error("undefined should use default");\nif (greet("Alex") !== "Hello, Alex") throw new Error("argument ignored");',
      explanation: {
        en: 'Write the default after = in the parameter list. The function uses "Guest" if you omit the argument or pass undefined. greet("Alex") uses "Alex".',
        da: 'Skriv standardværdien efter = i parameterlisten. Funktionen bruger "Guest", hvis du udelader argumentet eller giver undefined. greet("Alex") bruger "Alex".',
      },
    }),
    b.typed({
      slug: 'rest-parameter-header',
      section: 'Default and rest parameters',
      prompt: {
        en: 'Complete the parameter list so total accepts any number of arguments and collects them in numbers.',
        da: 'Fuldfør parameterlisten, så total accepterer et vilkårligt antal argumenter og samler dem i numbers.',
      },
      code: 'function total({{answer}}) {\n    return numbers.reduce((sum, number) => sum + number, 0);\n}',
      expected: '...numbers',
      codeCheck:
        'function total({{answer}}) {\n    return numbers.reduce((sum, number) => sum + number, 0);\n}\n\nif (total(2, 3, 4) !== 9) throw new Error("three arguments");\nif (total(1) !== 1) throw new Error("one argument");\nif (total() !== 0) throw new Error("no arguments");',
      explanation: {
        en: 'A rest parameter is written with three dots and collects the remaining arguments into an array. It must be the last parameter.',
        da: 'En rest-parameter skrives med tre prikker og samler de resterende argumenter i et array. Den skal være den sidste parameter.',
      },
    }),
    b.bug({
      slug: 'rest-not-last',
      section: 'Default and rest parameters',
      prompt: {
        en: 'The function should add any number of arguments, but the script throws a SyntaxError. Mark the line with the bug.',
        da: 'Funktionen skal lægge et vilkårligt antal argumenter sammen, men scriptet kaster en SyntaxError. Markér linjen med fejlen.',
      },
      code: 'function total(...numbers, extra) {\n    return numbers.reduce((sum, number) => sum + number, 0);\n}\n\nconsole.log(total(2, 3, 4));',
      line: 1,
      explanation: {
        en: 'A rest parameter must be last, because it captures all remaining arguments. Drop extra and keep total(...numbers); moving extra before the rest parameter would parse, but the first input would then be ignored.',
        da: 'En rest-parameter skal være sidst, fordi den opsamler alle resterende argumenter. Fjern extra, og behold total(...numbers); at flytte extra før rest-parameteren ville godt kunne parses, men så ville det første input blive ignoreret.',
      },
    }),

    // Return values
    b.output({
      slug: 'divide-returns-null',
      section: 'Return values',
      code: 'function divide(a, b) {\n    if (b === 0) {\n        return null;\n    }\n    return a / b;\n}\n\nconsole.log(divide(10, 2));\nconsole.log(divide(10, 0));',
      options: ['5\nnull', '5\nInfinity', '5\nundefined', '5\nNaN'],
      answer: 0,
      explanation: {
        en: 'The guard returns null for a zero divisor, so no division happens. The normal call returns 10 / 2 = 5.',
        da: 'Kontrollen returnerer null ved en nul-divisor, så der sker ingen division. Det normale kald returnerer 10 / 2 = 5.',
      },
    }),
    b.output({
      slug: 'return-ends-call',
      section: 'Return values',
      code: 'function label(score) {\n    if (score >= 50) {\n        return "Pass";\n    }\n    return "Fail";\n}\n\nconsole.log(label(80));\nconsole.log(label(40));',
      options: ['Pass\nFail', 'Pass\nPass', 'Fail\nFail', 'undefined\nundefined'],
      answer: 0,
      explanation: {
        en: 'return ends the current call immediately, so the first call never reaches the second return. The second call skips the if and returns Fail.',
        da: 'return afslutter det aktuelle kald med det samme, så det første kald aldrig når det andet return. Det andet kald springer if over og returnerer Fail.',
      },
    }),
    b.output({
      slug: 'return-newline-asi',
      section: 'Return values',
      code: 'function getValue() {\n    return\n        42;\n}\n\nconsole.log(getValue());',
      options: ['undefined', '42', 'null', '0'],
      answer: 0,
      explanation: {
        en: 'A newline after return lets automatic semicolon insertion end the statement, so the function returns undefined and 42 is a separate expression. Keep the returned expression on the same line.',
        da: 'En ny linje efter return får automatisk semikolonindsættelse til at afslutte sætningen, så funktionen returnerer undefined og 42 bliver et separat udtryk. Hold det returnerede udtryk på samme linje.',
      },
    }),
    b.bug({
      slug: 'arrow-missing-return',
      section: 'Return values',
      prompt: {
        en: 'double(4) should log 8, but it logs undefined. Mark the line with the bug.',
        da: 'double(4) skal logge 8, men logger undefined. Markér linjen med fejlen.',
      },
      code: 'const double = (value) => {\n    value * 2;\n};\n\nconsole.log(double(4));',
      line: 2,
      explanation: {
        en: 'The arrow has a block body, which does not return implicitly. Line 2 must be return value * 2; an expression-bodied arrow would return without the keyword.',
        da: 'Arrow-funktionen har en blokkrop, som ikke returnerer implicit. Linje 2 skal være return value * 2; en arrow med udtrykskrop ville returnere uden nøgleordet.',
      },
    }),

    // Functions as values and callbacks
    b.output({
      slug: 'function-as-argument',
      section: 'Functions as values and callbacks',
      code: 'function apply(value, operation) {\n    return operation(value);\n}\n\nconst double = (number) => number * 2;\nconsole.log(apply(5, double));',
      options: ['10', 'undefined', '7', 'NaN'],
      answer: 0,
      explanation: {
        en: 'double is passed as a function value, and apply calls it with 5. Writing double(5) instead would pass the number 10, not the function.',
        da: 'double gives videre som en funktionsværdi, og apply kalder den med 5. Skriver man double(5) i stedet, gives tallet 10 videre, ikke funktionen.',
      },
    }),
    b.single({
      slug: 'callback-called-too-early',
      section: 'Functions as values and callbacks',
      prompt: {
        en: 'What goes wrong here?',
        da: 'Hvad går galt her?',
      },
      code: 'function apply(value, operation) {\n    return operation(value);\n}\n\nconst double = (number) => number * 2;\nconsole.log(apply(5, double(5)));',
      options: [
        { en: 'double(5) is called first and passes the number 10, so operation is not a function', da: 'double(5) kaldes først og giver tallet 10 videre, så operation er ikke en funktion' },
        { en: 'apply cannot receive a number and a function in the same call', da: 'apply kan ikke modtage et tal og en funktion i samme kald' },
        { en: 'The arrow double has no return value', da: 'Arrow-funktionen double har ingen returværdi' },
        { en: 'Passing two arguments to apply is a syntax error', da: 'At give apply to argumenter er en syntaksfejl' },
      ],
      answer: 0,
      explanation: {
        en: 'double(5) runs first and passes 10 to apply. Calling 10 as a function then throws a TypeError. Pass double so apply can call it.',
        da: 'double(5) kører først og giver 10 til apply. Det giver en TypeError at kalde 10 som en funktion. Giv double videre, så apply kan kalde funktionen.',
      },
    }),
    { ...b.multi({
      slug: 'callback-facts',
      section: 'Functions as values and callbacks',
      prompt: {
        en: 'Which statements about callbacks are true? Select all that apply.',
        da: 'Hvilke udsagn om callbacks er sande? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A callback is a function passed to other code to be called there.',
          da: 'En callback er en funktion, der gives til anden kode for at blive kaldt der.',
        },
        { en: 'A callback is always asynchronous.', da: 'En callback er altid asynkron.' },
        {
          en: 'Passing double without parentheses passes the function value.',
          da: 'At give double videre uden parenteser giver funktionsværdien.',
        },
        { en: 'A callback must be declared with the function keyword.', da: 'En callback skal deklareres med nøgleordet function.' },
      ],
      answers: [0, 2],
      explanation: {
        en: 'A callback is simply a function value that another function calls; it can be synchronous and can be an arrow. Adding parentheses calls it immediately instead of passing it.',
        da: 'En callback er blot en funktionsværdi, som en anden funktion kalder; den kan være synkron og kan være en arrow. Parenteser kalder den med det samme i stedet for at give den videre.',
      },
    }), retired: true },
    b.multi({
      slug: 'callback-facts.v2',
      section: 'Functions as values and callbacks',
      prompt: {
        en: 'The code calls apply twice. Which statements are true? Select all that apply.',
        da: 'Koden kalder apply to gange. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: 'function apply(value, operation) {\n    return operation(value);\n}\n\nconst double = (number) => number * 2;\nconsole.log(apply(5, double));\nconsole.log(apply(5, double(5)));',
      options: [
        { en: 'double is passed as a callback in the first call.', da: 'double gives videre som en callback i det første kald.' },
        { en: 'double(5) passes the number 10, not the function.', da: 'double(5) giver tallet 10 videre, ikke funktionen.' },
        { en: 'The second call throws a TypeError.', da: 'Det andet kald kaster en TypeError.' },
        { en: 'A callback must be declared with the function keyword.', da: 'En callback skal deklareres med nøgleordet function.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'In the first call, double is passed as a function value, so apply can call it with 5 and log 10. In the second call, double(5) runs first and passes the number 10; apply then tries to call 10 and throws a TypeError. A callback can be an arrow and need not be asynchronous.',
        da: 'I det første kald gives double videre som en funktionsværdi, så apply kan kalde den med 5 og logge 10. I det andet kald kører double(5) først og giver tallet 10 videre; apply forsøger derefter at kalde 10 og kaster en TypeError. En callback kan være en arrow og behøver ikke være asynkron.',
      },
    }),

    // Closures
    b.output({
      slug: 'closure-sees-current-value',
      section: 'Closures',
      code: 'function makeGreeting() {\n    let name = "Alex";\n    const greet = () => `Hello, ${name}`;\n    name = "Sam";\n    return greet;\n}\n\nconst greeting = makeGreeting();\nconsole.log(greeting());',
      options: ['Hello, Sam', 'Hello, Alex', 'Hello, undefined', 'Hello, null'],
      answer: 0,
      explanation: {
        en: 'The returned arrow keeps access to the name binding, and it reads the current value when called. By then name has been changed to Sam, so it is not a frozen copy.',
        da: 'Arrow-funktionen beholder adgangen til name-bindingen og læser den aktuelle værdi, når den kaldes. På det tidspunkt er name ændret til Sam, så det er ikke en frossen kopi.',
      },
    }),
    b.output({
      slug: 'closure-counter',
      section: 'Closures',
      code: 'function makeCounter() {\n    let count = 0;\n    return () => {\n        count += 1;\n        return count;\n    };\n}\n\nconst next = makeCounter();\nconsole.log(next());\nconsole.log(next());\nconsole.log(makeCounter()());',
      options: ['1\n2\n1', '1\n2\n3', '1\n1\n1', '0\n1\n0'],
      answer: 0,
      explanation: {
        en: 'Each call to makeCounter creates a new count binding. next increments its own count twice, while the third line calls a fresh counter whose count starts at 0 and becomes 1.',
        da: 'Hvert kald af makeCounter opretter en ny count-binding. next øger sin egen count to gange, mens den tredje linje kalder en ny tæller, hvis count starter på 0 og bliver 1.',
      },
    }),
    { ...b.single({
      slug: 'independent-closures',
      section: 'Closures',
      prompt: {
        en: 'makeCounter returns a function that increments a local count. Two counters are created from separate calls. Do they share the same count?',
        da: 'makeCounter returnerer en funktion, der øger en lokal count. To tællere oprettes fra separate kald. Deler de den samme count?',
      },
      options: [
        { en: 'No, each call creates a new scope with its own count binding', da: 'Nej, hvert kald opretter et nyt scope med sin egen count-binding' },
        { en: 'Yes, because both closures close over the same function body', da: 'Ja, fordi begge closures lukker over den samme funktionskrop' },
        { en: 'Yes, because count is a global variable', da: 'Ja, fordi count er en global variabel' },
        { en: 'No, because closures cannot change variables', da: 'Nej, fordi closures ikke kan ændre variabler' },
      ],
      answer: 0,
      explanation: {
        en: 'A closure captures the bindings of the call that created it. Separate calls mean separate scopes, so the counters advance independently.',
        da: 'En closure fanger bindingerne fra det kald, der oprettede den. Separate kald betyder separate scopes, så tællerne løber uafhængigt.',
      },
    }), retired: true },
    b.output({
      slug: 'independent-closures.v2',
      section: 'Closures',
      code: 'function makeCounter() {\n    let count = 0;\n    return () => ++count;\n}\n\nconst first = makeCounter();\nconst second = makeCounter();\nconsole.log(first(), second(), first());',
      options: ['1 1 2', '1 2 3', '1 1 1', '2 1 2'],
      answer: 0,
      explanation: {
        en: 'Each makeCounter() call creates a new count binding. The first call increments first to 1; the second call increments the separate second counter to 1; the third call increments first again to 2.',
        da: 'Hvert kald af makeCounter() opretter en ny count-binding. Det første kald øger first til 1; det andet kald øger den separate second-tæller til 1; det tredje kald øger first igen til 2.',
      },
    }),

    // Methods and `this`
    b.output({
      slug: 'method-uses-receiver',
      section: 'Methods and `this`',
      code: 'const person = {\n    name: "Alex",\n    greet() {\n        return `Hello, ${this.name}`;\n    },\n};\n\nconsole.log(person.greet());',
      options: ['Hello, Alex', 'Hello, undefined', 'Hello, person', 'Hello, null'],
      answer: 0,
      explanation: {
        en: 'The method is called on person, so this refers to person and this.name is "Alex". An ordinary function gets this from how it is called.',
        da: 'Metoden kaldes på person, så this refererer til person, og this.name er "Alex". En almindelig funktion får this fra måden, den kaldes på.',
      },
    }),
    b.output({
      slug: 'this-follows-call-site',
      section: 'Methods and `this`',
      code: 'const person = {\n    name: "Alex",\n    greet() {\n        return `Hello, ${this.name}`;\n    },\n};\n\nconst other = { name: "Sam", greet: person.greet };\nconsole.log(other.greet());',
      options: ['Hello, Sam', 'Hello, Alex', 'Hello, person', 'Hello, undefined'],
      answer: 0,
      explanation: {
        en: 'The same function is called with other as the receiver, so this is other and this.name is "Sam". this is not tied to the object where the function was written.',
        da: 'Den samme funktion kaldes med other som modtager, så this er other, og this.name er "Sam". this er ikke bundet til det objekt, hvor funktionen blev skrevet.',
      },
    }),
    b.single({
      slug: 'arrow-as-method',
      section: 'Methods and `this`',
      prompt: {
        en: 'Why is an arrow function a poor choice for greet in this object?',
        da: 'Hvorfor er en arrow-funktion et dårligt valg til greet i dette objekt?',
      },
      code: 'const person = {\n    name: "Alex",\n    greet: () => `Hello, ${this.name}`,\n};',
      options: [
        { en: 'The arrow inherits this from the surrounding context instead of receiving person', da: 'Arrow-funktionen arver this fra den omgivende kontekst i stedet for at modtage person' },
        { en: 'Arrow functions cannot contain template literals', da: 'Arrow-funktioner kan ikke indeholde template literals' },
        { en: 'An arrow cannot be stored as an object property', da: 'En arrow kan ikke gemmes som en egenskab på et objekt' },
        { en: 'The arrow would return the object person instead of a string', da: 'Arrow-funktionen ville returnere objektet person i stedet for en streng' },
      ],
      answer: 0,
      explanation: {
        en: 'Arrow functions do not get this from the call site; they inherit it from where they are defined. For a method that needs its receiver, write an ordinary function or the method shorthand.',
        da: 'Arrow-funktioner får ikke this fra kaldestedet; de arver det fra stedet, hvor de er defineret. Til en metode, der har brug for sin modtager, skriv en almindelig funktion eller metode-shorthand.',
      },
    }),
    { ...b.matrix({
      slug: 'this-rules',
      section: 'Methods and `this`',
      prompt: {
        en: 'Are these statements about this true or false?',
        da: 'Er disse udsagn om this sande eller falske?',
      },
      rows: [
        [
          { en: 'An ordinary function gets this from how it is called.', da: 'En almindelig funktion får this fra måden, den kaldes på.' },
          0,
        ],
        [
          { en: 'An arrow function gets its own this when called as a method.', da: 'En arrow-funktion får sin egen this, når den kaldes som metode.' },
          1,
        ],
        [
          { en: 'An arrow function inherits this from its surrounding context.', da: 'En arrow-funktion arver this fra sin omgivende kontekst.' },
          0,
        ],
        [
          { en: 'this inside person.greet always refers to person, even if the function is copied elsewhere.', da: 'this inde i person.greet refererer altid til person, også hvis funktionen kopieres et andet sted hen.' },
          1,
        ],
      ],
      explanation: {
        en: 'For an ordinary function this comes from the call site, so copying the function changes the receiver. Arrow functions inherit this from where they are defined and never receive a new one.',
        da: 'For en almindelig funktion kommer this fra kaldestedet, så en kopieret funktion skifter modtager. Arrow-funktioner arver this fra stedet, hvor de er defineret, og modtager aldrig en ny.',
      },
    }), retired: true },
    b.multi({
      slug: 'this-rules.v2',
      section: 'Methods and `this`',
      prompt: {
        en: 'Which statements about the code are true? Select all that apply.',
        da: 'Hvilke udsagn om koden er sande? Vælg alle, der passer.',
      },
      code: 'const person = {\n    name: "Alex",\n    greet() {\n        return `Hello, ${this.name}`;\n    },\n};\n\nconst other = { name: "Sam", greet: person.greet };',
      options: [
        { en: 'person.greet() returns "Hello, Alex".', da: 'person.greet() returnerer "Hello, Alex".' },
        { en: 'other.greet() returns "Hello, Sam".', da: 'other.greet() returnerer "Hello, Sam".' },
        { en: 'The same function can produce different names depending on the receiver.', da: 'Den samme funktion kan give forskellige navne afhængigt af modtageren.' },
        { en: 'this is fixed where the function is defined.', da: 'this er fastlagt der, hvor funktionen defineres.' },
        { en: 'An arrow function stored as person.greet would still use person as this.', da: 'En arrow-funktion gemt som person.greet ville stadig bruge person som this.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The first two calls use different receivers, so this is person and then other. this is set by the call site, not by where the function was written. An arrow function inherits this from the surrounding scope, so it would not receive person this way.',
        da: 'De to første kald bruger forskellige modtagere, så this er person og derefter other. this bestemmes af kaldestedet, ikke af hvor funktionen blev skrevet. En arrow-funktion arver this fra det omgivende scope, så den ville ikke modtage person på denne måde.',
      },
    }),
  ],
};
