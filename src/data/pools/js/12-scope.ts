import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.12-scope';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // The scope chain
    b.output({
      slug: 'lexical-not-dynamic',
      section: 'The scope chain',
      code: 'const name = "Alex";\nfunction greet() {\n  console.log(name);\n}\nfunction run(callback) {\n  const name = "Sam";\n  callback();\n}\nrun(greet);',
      options: ['Alex', 'Sam', 'undefined', 'ReferenceError'],
      answer: 0,
      explanation: {
        en: '`greet` was written in the outer scope, so its `name` resolves there and logs `Alex`. Scope is lexical, not based on which function happens to call `greet`.',
        da: '`greet` er skrevet i det ydre scope, så navnet `name` slås op der og logger `Alex`. Scope er leksikalsk og afhænger ikke af, hvilken funktion der tilfældigvis kalder `greet`.',
      },
    }),
    { ...b.single({
      slug: 'missing-name',
      section: 'The scope chain',
      prompt: {
        en: 'A function tries to read a variable whose name is not defined in any scope it can access. What happens?',
        da: 'En funktion forsøger at læse en variabel, hvis navn ikke er defineret i noget scope, som funktionen har adgang til. Hvad sker der?',
      },
      options: [
        { en: 'A ReferenceError is thrown, because no binding for the name exists.', da: 'Der kastes en ReferenceError, fordi der ikke findes nogen binding med navnet.' },
        { en: 'The value is undefined, because every unknown name starts as undefined.', da: 'Værdien er undefined, fordi ethvert ukendt navn starter som undefined.' },
        { en: 'JavaScript searches the scopes of the functions that called it.', da: 'JavaScript gennemsøger scopes i de funktioner, der kaldte den.' },
        { en: 'The name becomes a global variable with the value null.', da: 'Navnet bliver en global variabel med værdien null.' },
      ],
      answer: 0,
      explanation: {
        en: 'The scope chain ends at the global environment. If no scope on the way out declares the name, reading it throws ReferenceError; it is not created automatically.',
        da: 'Scope-kæden slutter i det globale miljø. Hvis ingen scope undervejs erklærer navnet, kaster læsningen en ReferenceError; navnet oprettes ikke automatisk.',
      },
    }), retired: true },

    // Global, module, function, and block scope
    b.match({
      slug: 'scope-kinds',
      section: 'Global, module, function, and block scope',
      prompt: {
        en: 'Match each snippet to the scope that contains it.',
        da: 'Match hvert kodestykke med det scope, der indeholder det.',
      },
      pairs: [
        [{ code: 'var total = 10; // inside a function body' }, { en: 'Function scope', da: 'Funktionsscope' }],
        [{ code: 'let bonus = 5; // inside an if block' }, { en: 'Block scope', da: 'Blokscope' }],
        [{ code: 'const limit = 10; // top level of a module' }, { en: 'Module scope', da: 'Modulescope' }],
        [{ code: 'window.appName = "Shop";' }, { en: 'Global scope', da: 'Global scope' }],
      ],
      explanation: {
        en: 'var belongs to the nearest function, let and const belong to the nearest block, module declarations stay in the module, and a property set on window lives in the global environment.',
        da: 'var hører til den nærmeste funktion, let og const hører til den nærmeste blok, moduldeklarationer bliver i modulet, og en egenskab sat på window ligger i det globale miljø.',
      },
    }),
    b.output({
      slug: 'block-scope-and-var-leak',
      section: 'Global, module, function, and block scope',
      code: 'function calculate() {\n  if (true) {\n    const bonus = 5;\n    var total = 10;\n    console.log(bonus);\n  }\n  console.log(total);\n  try {\n    console.log(bonus);\n  } catch (error) {\n    console.log(error.name);\n  }\n}\ncalculate();',
      options: ['5\n10\nReferenceError', '5\n10\nundefined', '5\nundefined\nReferenceError', '5\n10\n5'],
      answer: 0,
      explanation: {
        en: 'bonus is block-scoped and readable inside the if block. total is function-scoped through var, so it survives the block. Reading bonus after the block throws ReferenceError.',
        da: 'bonus er blokscoped og kan læses inde i if-blokken. total er funktionsscoped via var og overlever blokken. Læsning af bonus efter blokken kaster ReferenceError.',
      },
    }),
    { ...b.matrix({
      slug: 'scope-facts',
      section: 'Global, module, function, and block scope',
      prompt: {
        en: 'Is each statement about scope true or false?',
        da: 'Er hvert udsagn om scope sandt eller falsk?',
      },
      rows: [
        [{ en: 'A let declared inside a block is visible after the block.', da: 'En let, der er deklareret inde i en blok, er synlig efter blokken.' }, 1],
        [{ en: 'A var declared inside a block is visible later in the same function.', da: 'En var, der er deklareret inde i en blok, er synlig senere i samme funktion.' }, 0],
        [{ en: 'Top-level let in a classic script becomes a property of window.', da: 'Top-level let i et klassisk script bliver en egenskab på window.' }, 1],
        [{ en: 'Declarations at the top level of a module are module-scoped.', da: 'Deklarationer på topniveau i et modul er modulescoped.' }, 0],
        [{ en: 'A function body can read names from its surrounding scope.', da: 'En funktionskrop kan læse navne fra sit omgivende scope.' }, 0],
      ],
      explanation: {
        en: 'let and const are block-scoped, var is function-scoped, module top level is not global, and outer bindings are readable from nested code. Classic-script let and const do not become window properties.',
        da: 'let og const er blokscopede, var er funktionsscoped, topniveauet i et modul er ikke globalt, og ydre bindinger kan læses fra indlejret kode. let og const i et klassisk script bliver ikke egenskaber på window.',
      },
    }), retired: true },
    b.multi({
      slug: 'scope-facts.v2',
      section: 'Global, module, function, and block scope',
      prompt: {
        en: 'Which statements about the code are true? Select all that apply.',
        da: 'Hvilke udsagn om koden er sande? Vælg alle, der passer.',
      },
      code: 'const appName = "Shop";\n\nfunction show() {\n    var total = 10;\n    if (true) {\n        let bonus = 5;\n        console.log(bonus + total);\n    }\n    console.log(total);\n}\n\nshow();',
      options: [
        { en: 'bonus is readable after the if block.', da: 'bonus kan læses efter if-blokken.' },
        { en: 'total is readable after the if block.', da: 'total kan læses efter if-blokken.' },
        { en: 'appName is readable inside show.', da: 'appName kan læses inde i show.' },
        { en: 'appName becomes window.appName in a classic script.', da: 'appName bliver window.appName i et klassisk script.' },
        { en: 'total is block-scoped to the if.', da: 'total er blokscoped til if-blokken.' },
      ],
      answers: [1, 2],
      explanation: {
        en: 'bonus is a block-scoped let, so it ends with the if block. total is a var, so it belongs to show. appName is an outer binding and is readable inside show, but a classic-script top-level const does not become a window property.',
        da: 'bonus er en blokscoped let, så den slutter med if-blokken. total er en var, så den hører til show. appName er en ydre binding og kan læses inde i show, men en topniveau-const i et klassisk script bliver ikke en egenskab på window.',
      },
    }),
    b.single({
      slug: 'two-modules-same-name',
      section: 'Global, module, function, and block scope',
      prompt: {
        en: 'Two modules each declare `const limit = 10` at the top level. What is true?',
        da: 'To moduler deklarerer hver især `const limit = 10` på topniveau. Hvad er rigtigt?',
      },
      options: [
        { en: 'They are separate bindings; sharing a value needs export and import.', da: 'De er separate bindinger; deling af en værdi kræver export og import.' },
        { en: 'They are the same global variable, so the second declaration is an error.', da: 'De er den samme globale variabel, så den anden deklaration er en fejl.' },
        { en: 'They share one binding automatically because the name is identical.', da: 'De deler automatisk én binding, fordi navnet er identisk.' },
        { en: 'The second module silently overwrites the first limit.', da: 'Det andet modul overskriver stille det første limit.' },
      ],
      answer: 0,
      explanation: {
        en: 'A module has its own scope, so the two `limit` declarations never meet. Another module sees a binding only through an explicit `export` and `import`.',
        da: 'Et modul har sit eget scope, så de to `limit`-deklarationer mødes aldrig. Et andet modul ser kun en binding gennem eksport og import.',
      },
    }),
    b.bug({
      slug: 'block-scoped-log',
      section: 'Global, module, function, and block scope',
      prompt: {
        en: 'Suppose you call `calculate()`. Which line throws a `ReferenceError` by trying to read `bonus` outside its block?',
        da: 'Antag, at du kalder `calculate()`. Hvilken linje giver en `ReferenceError`, fordi den forsøger at læse `bonus` uden for dens blok?',
      },
      code: 'function calculate() {\n  if (true) {\n    const bonus = 5;\n  }\n  console.log(bonus);\n}',
      line: 5,
      explanation: {
        en: 'bonus is block-scoped, so it does not exist after the if block ends. Log it inside the block, or declare it in the function scope if it is needed outside.',
        da: 'bonus er blokscoped, så den findes ikke efter if-blokken. Log den inde i blokken, eller deklarér den i funktionsscopet, hvis den skal bruges udenfor.',
      },
    }),

    // Shadowing
    b.output({
      slug: 'shadow-inner-block',
      section: 'Shadowing',
      code: 'let score = 10;\nif (true) {\n  let score = 20;\n  score += 5;\n}\nconsole.log(score);',
      options: ['10', '25', '20', 'undefined'],
      answer: 0,
      explanation: {
        en: 'The inner let score is a new binding that shadows the outer one, so score += 5 changes only the inner value. The outer score is still 10.',
        da: 'Den indre let score er en ny binding, der overskygger den ydre, så score += 5 ændrer kun den indre værdi. Den ydre score er stadig 10.',
      },
    }),
    b.bug({
      slug: 'shadow-resets-count',
      section: 'Shadowing',
      prompt: {
        en: 'next() should return 1, then 2, but both calls return 1. Mark the line with the bug.',
        da: 'next() skal returnere 1 og derefter 2, men begge kald returnerer 1. Markér linjen med fejlen.',
      },
      code: 'let count = 0;\nfunction next() {\n  let count = 0;\n  return ++count;\n}\nconsole.log(next());\nconsole.log(next());',
      line: 3,
      explanation: {
        en: 'The inner let count shadows the outer binding and starts at 0 on every call. Remove the inner declaration so ++count updates the outer binding.',
        da: 'Den indre let count overskygger den ydre binding og starter på 0 ved hvert kald. Fjern den indre deklaration, så ++count opdaterer den ydre binding.',
      },
    }),

    // Hoisting and the temporal dead zone
    b.output({
      slug: 'hoisted-types',
      section: 'Hoisting and the temporal dead zone',
      code: 'console.log(typeof ready);\nconsole.log(typeof start);\nvar ready = true;\nfunction start() {}',
      options: ['undefined\nfunction', 'boolean\nfunction', 'undefined\nundefined', 'ReferenceError\nfunction'],
      answer: 0,
      explanation: {
        en: 'The var binding exists before its assignment with the value undefined, so typeof ready is "undefined". The function declaration is hoisted complete, so typeof start is "function".',
        da: 'var-bindingen findes før sin tildeling med værdien undefined, så typeof ready er "undefined". Funktionsdeklarationen er hejst komplet, så typeof start er "function".',
      },
    }),
    b.output({
      slug: 'tdz-read-caught',
      section: 'Hoisting and the temporal dead zone',
      code: 'try {\n  console.log(limit);\n  let limit = 10;\n} catch (error) {\n  console.log(error.name);\n}',
      options: ['ReferenceError', 'undefined', '10', 'SyntaxError'],
      answer: 0,
      explanation: {
        en: 'limit belongs to the whole block, but its declaration has not executed yet. Reading it in the temporal dead zone throws ReferenceError, before the assignment runs.',
        da: 'limit hører til hele blokken, men dens deklaration er ikke udført endnu. Læsning i den temporale døde zone kaster ReferenceError, før tildelingen kører.',
      },
    }),
    { ...b.single({
      slug: 'call-before-declaration',
      section: 'Hoisting and the temporal dead zone',
      prompt: {
        en: 'A function declaration is written below the line that calls it, in the same scope. What happens?',
        da: 'En funktionsdeklaration står under den linje, der kalder den, i samme scope. Hvad sker der?',
      },
      options: [
        { en: 'The call works, because the function declaration is hoisted.', da: 'Kaldet virker, fordi funktionsdeklarationen er hejst.' },
        { en: 'The call throws ReferenceError, because the declaration comes later.', da: 'Kaldet kaster ReferenceError, fordi deklarationen kommer senere.' },
        { en: 'The call returns undefined, because the body is not ready yet.', da: 'Kaldet returnerer undefined, fordi kroppen ikke er klar endnu.' },
        { en: 'The call works only if the function is stored in a const first.', da: 'Kaldet virker kun, hvis funktionen først gemmes i en const.' },
      ],
      answer: 0,
      explanation: {
        en: 'Function declarations are hoisted with their body, so they can be called before their position in the source. A function expression assigned to const would not be usable before the assignment.',
        da: 'Funktionsdeklarationer hejses sammen med deres krop, så de kan kaldes før deres placering i kilden. Et funktionsudtryk tildelt en const ville ikke kunne bruges før tildelingen.',
      },
    }), retired: true },
    b.single({
      slug: 'inner-tdz-beats-outer',
      section: 'Hoisting and the temporal dead zone',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: 'let flag = true;\n{\n  console.log(flag);\n  let flag = false;\n}',
      options: [
        { en: 'It throws ReferenceError, because the inner flag is in its temporal dead zone.', da: 'Det kaster ReferenceError, fordi den indre flag er i sin temporale døde zone.' },
        { en: 'It logs true, because the outer flag is used until the inner declaration.', da: 'Den logger true, fordi den ydre flag bruges indtil den indre deklaration.' },
        { en: 'It logs false, because the inner declaration is hoisted with its value.', da: 'Den logger false, fordi den indre deklaration hejses med sin værdi.' },
        { en: 'It logs undefined, because the inner flag has no value yet.', da: 'Den logger undefined, fordi den indre flag ikke har nogen værdi endnu.' },
      ],
      answer: 0,
      explanation: {
        en: 'The block’s let flag takes precedence throughout the block. The read happens before that binding is initialized, so it throws a ReferenceError instead of reading the outer flag.',
        da: 'Blokkens let flag skjuler den ydre variabel i hele blokken. Koden læser flag, før den indre variabel har fået sin startværdi, så læsningen giver en ReferenceError.',
      },
    }),

    // Closures
    b.output({
      slug: 'closure-keeps-parameter',
      section: 'Closures',
      code: 'function makeGreeter(greeting) {\n  return (name) => `${greeting}, ${name}`;\n}\nconst hello = makeGreeter("Hello");\nconsole.log(hello("Alex"));\nconsole.log(hello("Sam"));',
      options: ['Hello, Alex\nHello, Sam', 'Hello, Alex\nHello, Alex', 'undefined, Alex\nundefined, Sam', 'ReferenceError'],
      answer: 0,
      explanation: {
        en: 'The returned arrow function keeps access to the greeting parameter after makeGreeter returns, so each call can use "Hello" with a new name.',
        da: 'Den returnerede arrow-funktion beholder adgang til parameteren greeting, efter at makeGreeter er returneret, så hvert kald kan bruge "Hello" med et nyt navn.',
      },
    }),
    b.output({
      slug: 'shared-closure-binding',
      section: 'Closures',
      code: 'function makeCounter() {\n  let count = 0;\n  return {\n    increment: () => ++count,\n    current: () => count,\n  };\n}\nconst counter = makeCounter();\ncounter.increment();\ncounter.increment();\nconsole.log(counter.current());',
      options: ['2', '1', '0', 'undefined'],
      answer: 0,
      explanation: {
        en: 'Both arrow functions close over the same count binding, so increment changes what current reads. Two increments leave count at 2.',
        da: 'Begge arrow-funktioner lukker over den samme count-binding, så increment ændrer det, current læser. To kald efterlader count på 2.',
      },
    }),
    b.output({
      slug: 'closure-reads-current-value',
      section: 'Closures',
      code: 'let message = "first";\nfunction read() {\n  return message;\n}\nmessage = "second";\nconsole.log(read());',
      options: ['second', 'first', 'undefined', 'ReferenceError'],
      answer: 0,
      explanation: {
        en: 'The closure keeps the binding, not a frozen copy of its value. By the time read() runs, message has been reassigned to "second".',
        da: 'Closuren beholder bindingen, ikke en frossen kopi af værdien. Da read() kører, er message blevet tildelt "second".',
      },
    }),
    b.typed({
      slug: 'make-adder',
      section: 'Closures',
      prompt: {
        en: 'Complete the return statement with a function that takes a number named value and adds amount to it. Use an arrow with an expression body or a function expression that returns value + amount.',
        da: 'Udfyld return-sætningen med en funktion, der tager et tal med navnet value og lægger amount til. Brug en arrow-funktion med summen som udtryk eller et funktionsudtryk, der returnerer value + amount.',
      },
      code: 'function makeAdder(amount) {\n  return {{answer}};\n}',
      expected: '(value) => value + amount',
      alternatives: ['value => value + amount', 'function (value) { return value + amount; }', '(value) => amount + value', 'value => amount + value'],
      codeCheck:
        'function makeAdder(amount) {\n  return {{answer}};\n}\nconst addThree = makeAdder(3);\nconst addTen = makeAdder(10);\nif (addThree(4) !== 7) throw new Error("amount 3");\nif (addTen(4) !== 14) throw new Error("amount 10");\nif (makeAdder(0)(5) !== 5) throw new Error("amount 0");',
      explanation: {
        en: 'The inner function closes over the amount parameter. Each call to makeAdder creates a new binding, so addThree and addTen remember different amounts.',
        da: 'Den indre funktion lukker over parameteren amount. Hvert kald til makeAdder opretter en ny binding, så addThree og addTen husker forskellige beløb.',
      },
    }),

    // Loop bindings
    b.output({
      slug: 'loop-var-one-binding',
      section: 'Loop bindings',
      code: 'const readers = [];\nfor (var i = 0; i < 3; i++) {\n  readers.push(() => i);\n}\nconsole.log(readers.map((read) => read()).join(","));',
      options: ['3,3,3', '0,1,2', '0,0,0', '2,2,2'],
      answer: 0,
      explanation: {
        en: 'var creates one i binding outside the loop body. All three functions read that same binding after the loop, when i is 3.',
        da: 'var opretter én i-binding uden for løkkens krop. Alle tre funktioner læser den samme binding efter løkken, hvor i er 3.',
      },
    }),
    b.typed({
      slug: 'loop-let-per-iteration',
      section: 'Loop bindings',
      prompt: {
        en: 'Complete the loop header so each callback keeps its own i and the log prints 0,1,2.',
        da: 'Udfyld løkkehovedet, så hvert callback beholder sit eget i, og logningen udskriver 0,1,2.',
      },
      code: 'const readers = [];\nfor ({{answer}}; i < 3; i++) {\n  readers.push(() => i);\n}\nconsole.log(readers.map((read) => read()).join(","));',
      expected: 'let i = 0',
      alternatives: ['let i=0'],
      codeCheck:
        'const readers = [];\nfor ({{answer}}; i < 3; i++) {\n  readers.push(() => i);\n}\nconst values = readers.map((read) => read()).join(",");\nif (values !== "0,1,2") throw new Error(`captured ${values}`);',
      explanation: {
        en: 'A let declaration in the for header creates a fresh binding for each iteration, so the callbacks capture 0, 1 and 2. var would give them one shared binding.',
        da: 'En let-deklaration i for-hovedet opretter en ny binding for hver iteration, så callbackene fanger 0, 1 og 2. var ville give dem én delt binding.',
      },
    }),
    b.matrix({
      slug: 'loop-binding-facts',
      section: 'Loop bindings',
      prompt: {
        en: 'Is each statement about loop bindings true or false?',
        da: 'Er hvert udsagn om løkkebindinger sandt eller falsk?',
      },
      rows: [
        [{ en: 'A let counter in a for loop gives each iteration its own binding.', da: 'En let-tæller i en for-løkke giver hver iteration sin egen binding.' }, 0],
        [{ en: 'A var counter in a for loop is shared by all closures made in the loop.', da: 'En var-tæller i en for-løkke deles af alle closures, der laves i løkken.' }, 0],
        [{ en: 'After for (var i = 0; i < 3; i++), i is 3.', da: 'Efter for (var i = 0; i < 3; i++) er i 3.' }, 0],
        [{ en: 'A closure made in a let loop captures only the final value of i.', da: 'En closure lavet i en let-løkke fanger kun den sidste værdi af i.' }, 1],
      ],
      explanation: {
        en: 'let gives a per-iteration binding, var gives one shared binding, and the loop counter ends one step past the last accepted value. With let each closure keeps the value from its own iteration.',
        da: 'let giver en binding pr. iteration, var giver én delt binding, og løkketælleren ender et skridt forbi den sidste accepterede værdi. Med let beholder hver closure værdien fra sin egen iteration.',
      },
    }),
  ],
};
