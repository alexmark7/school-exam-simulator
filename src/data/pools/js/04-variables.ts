import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.04-variables';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Declaration and assignment
    b.output({
      slug: 'uninitialised-then-assigned',
      section: 'Declaration and assignment',
      code: 'let total;\nconsole.log(total);\n\ntotal = 10;\ntotal += 5;\nconsole.log(total);',
      options: ['undefined\n15', 'null\n15', '0\n15', 'undefined\nundefined'],
      answer: 0,
      explanation: {
        en: '`let total;` initializes `total` to `undefined`. The assignment sets it to `10`, then `+= 5` raises it to `15`.',
        da: '`let total;` giver `total` startværdien `undefined`. Tildelingen sætter `total` til `10`, og `+= 5` hæver værdien til `15`.',
      },
    }),
    b.single({
      slug: 'const-requires-initializer',
      section: 'Declaration and assignment',
      prompt: {
        en: 'What happens with this declaration?',
        da: 'Hvad sker der med denne deklaration?',
      },
      code: 'const taxRate;',
      options: [
        { en: 'A SyntaxError: a const declaration needs an initializer', da: 'En SyntaxError: en const-deklaration kræver en initialisering' },
        { en: 'It compiles, and taxRate starts as undefined', da: 'Den kompilerer, og taxRate starter som undefined' },
        { en: 'It compiles, and taxRate starts as null', da: 'Den kompilerer, og taxRate starter som null' },
        { en: 'A TypeError only when taxRate is read', da: 'En TypeError først når taxRate læses' },
      ],
      answer: 0,
      explanation: {
        en: 'A normal const declaration must have an initializer. Only let (and var) may be declared without a value.',
        da: 'En normal const-deklaration skal have en initialisering. Kun let (og var) må deklareres uden en værdi.',
      },
    }),
    { ...b.typed({
      slug: 'declare-tax-rate',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Declare a constant binding named taxRate. Use 0.25 or 1 / 4 as the initializer.',
        da: 'Deklarér en konstant binding ved navn taxRate. Brug 0.25 eller 1 / 4 som startværdi.',
      },
      code: '{{answer}}\nconsole.log(taxRate);',
      expected: 'const taxRate = 0.25;',
      alternatives: ['const taxRate = 0.25', 'const taxRate = 1 / 4;'],
      codeCheck:
        '{{answer}}\nif (taxRate !== 0.25) throw new Error("taxRate is " + taxRate);',
      explanation: {
        en: 'const keeps the binding fixed and must be initialized in the same declaration. let would work but would allow a later reassignment the task does not want.',
        da: 'const holder bindingen fast og skal initialiseres i samme deklaration. let ville virke, men tillade en senere gentildeling, som opgaven ikke ønsker.',
      },
    }), retired: true },
    b.tokens({
      slug: 'declare-tax-rate-blocks',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Complete the declaration so `taxRate` starts at 0.25 and cannot be reassigned.',
        da: 'Fuldfør deklarationen, så `taxRate` starter med værdien 0,25 og ikke kan tildeles en ny værdi.',
      },
      code: '{{keyword}} taxRate = {{rate}};\nconsole.log(taxRate);',
      tokens: ['const', 'let', 'var', '0.25', '25', '0.025'],
      answers: { keyword: 0, rate: 3 },
      explanation: {
        en: '`const` prevents reassignment and needs a value in the declaration. Set it to `0.25`, which is one quarter.',
        da: '`const` forhindrer, at variablen får en ny værdi, og kræver en værdi i deklarationen. Sæt den til `0.25`, som er en fjerdedel.',
      },
    }),
    b.bug({
      slug: 'const-reassignment-throws',
      section: 'Declaration and assignment',
      prompt: {
        en: 'The code should change the name to Sam, but it throws a TypeError. Mark the line with the bug.',
        da: 'Koden skal ændre navnet til Sam, men den kaster en TypeError. Markér linjen med fejlen.',
      },
      code: 'const person = { name: "Alex" };\nperson = { name: "Sam" };\nconsole.log(person.name);',
      line: 2,
      explanation: {
        en: 'Line 2 reassigns the const binding. Change the existing object instead: person.name = "Sam"; that mutates the object without rebinding the constant.',
        da: 'Linje 2 gentildeler const-bindingen. Ændr i stedet det eksisterende objekt: person.name = "Sam"; det ændrer objektet uden at binde konstanten til noget nyt.',
      },
    }),

    // `const` and mutable values
    b.output({
      slug: 'mutable-const-value',
      section: '`const` and mutable values',
      code: 'const person = { name: "Alex" };\nperson.name = "Sam";\n\nconst items = ["Pen"];\nitems.push("Book");\n\nconsole.log(person.name);\nconsole.log(items.join(", "));',
      options: ['Sam\nPen, Book', 'Alex\nPen', 'Alex\nPen, Book', 'Sam\nPen'],
      answer: 0,
      explanation: {
        en: 'const fixes the binding, not the object. Changing person.name and pushing to items both change the existing values, so the logs show Sam and Pen, Book.',
        da: 'const fastlåser bindingen, ikke objektet. Ændring af person.name og push til items ændrer begge de eksisterende værdier, så loggene viser Sam og Pen, Book.',
      },
    }),
    retire(b.single({
      slug: 'const-array-binding',
      section: '`const` and mutable values',
      prompt: {
        en: 'Which statement about a const binding to an array is correct?',
        da: 'Hvilket udsagn om en const-binding til et array er korrekt?',
      },
      options: [
        {
          en: 'The array can change with push, but the binding cannot point to another array',
          da: 'Arrayet kan ændres med push, men bindingen kan ikke pege på et andet array',
        },
        {
          en: 'The array is frozen, so push throws',
          da: 'Arrayet er frosset, så push kaster en fejl',
        },
        {
          en: 'Both the array contents and the binding can change',
          da: 'Både arrayets indhold og bindingen kan ændres',
        },
        {
          en: 'Neither the array contents nor the binding can change',
          da: 'Hverken arrayets indhold eller bindingen kan ændres',
        },
      ],
      answer: 0,
      explanation: {
        en: 'const prevents reassignment of the binding, not mutation of the value. push changes the array, while array = [] would throw.',
        da: 'const forhindrer gentildeling af bindingen, ikke ændring af værdien. push ændrer arrayet, mens array = [] ville kaste en fejl.',
      },
    })),
    b.matrix({
      slug: 'const-guarantees',
      section: '`const` and mutable values',
      prompt: {
        en: 'Given `const person = { name: "Alex" };`, are these statements about `const` true or false?',
        da: 'For `const person = { name: "Alex" };`: Er udsagnene om `const` sande eller falske?',
      },
      rows: [
        [{ en: 'const stops the binding from being reassigned.', da: 'const forhindrer, at bindingen gentildeles.' }, 0],
        [{ en: 'const freezes the object it refers to.', da: 'const fryser det objekt, den peger på.' }, 1],
        [
          { en: 'person.name = "Sam" changes the existing object.', da: 'person.name = "Sam" ændrer det eksisterende objekt.' },
          0,
        ],
        [
          { en: 'person = { name: "Sam" } is allowed.', da: 'person = { name: "Sam" } er tilladt.' },
          1,
        ],
      ],
      explanation: {
        en: 'const protects the binding only. Property changes and array mutations are allowed; rebinding the name throws a TypeError.',
        da: 'const beskytter kun bindingen. Ændringer af egenskaber og array-mutationer er tilladt; at binde navnet til noget nyt kaster en TypeError.',
      },
    }),

    // Block scope
    b.output({
      slug: 'block-scope-total',
      section: 'Block scope',
      code: 'let total = 10;\n\nif (true) {\n    const bonus = 5;\n    total += bonus;\n}\n\nconsole.log(total);',
      options: ['15', '10', '5', 'undefined'],
      answer: 0,
      explanation: {
        en: 'bonus lives only inside the if block, where it is added to the outer total. The outer total is 15 after the block.',
        da: 'bonus findes kun inde i if-blokken, hvor den lægges til den ydre total. Den ydre total er 15 efter blokken.',
      },
    }),
    b.single({
      slug: 'bonus-outside-scope',
      section: 'Block scope',
      prompt: {
        en: 'Why does the line console.log(bonus) fail?',
        da: 'Hvorfor fejler linjen console.log(bonus)?',
      },
      code: 'let total = 10;\n\nif (true) {\n    const bonus = 5;\n    total += bonus;\n}\n\nconsole.log(total);\nconsole.log(bonus); // ReferenceError',
      options: [
        { en: 'bonus is block-scoped and does not exist outside the if block', da: 'bonus har blokscope og findes ikke uden for if-blokken' },
        { en: 'bonus was never declared', da: 'bonus blev aldrig deklareret' },
        { en: 'const values cannot be read after the block ends', da: 'const-værdier kan ikke læses efter blokken slutter' },
        { en: 'total shadowed bonus', da: 'total overskyggede bonus' },
      ],
      answer: 0,
      explanation: {
        en: 'bonus is declared inside the if block. Code outside that block cannot access the name.',
        da: 'bonus er deklareret inde i if-blokken. Kode uden for blokken kan ikke bruge navnet.',
      },
    }),
    b.typed({
      slug: 'declare-block-bonus',
      section: 'Block scope',
      prompt: {
        en: 'Declare a block-scoped constant named bonus with the value 5.',
        da: 'Deklarér en konstant med blokscope og navnet bonus med værdien 5.',
      },
      code: 'let total = 10;\n\nif (true) {\n{{answer}}\n    total += bonus;\n}\n\nconsole.log(total);',
      expected: 'const bonus = 5;',
      alternatives: ['const bonus = 5'],
      codeCheck:
        'let total = 10;\n\nif (true) {\n{{answer}}\n    total += bonus;\n}\n\nif (total !== 15) throw new Error("total is " + total);',
      explanation: {
        en: 'The declaration belongs inside the block, where bonus is used. A const is enough because the value never changes.',
        da: 'Deklarationen hører hjemme i blokken, hvor bonus bruges. En const er nok, fordi værdien aldrig ændres.',
      },
    }),
    b.output({
      slug: 'temporal-dead-zone-error',
      section: 'Block scope',
      code: 'try {\n    console.log(score);\n} catch (error) {\n    console.log(error.name);\n}\n\nlet score = 10;',
      options: ['ReferenceError', 'undefined', 'SyntaxError', '10'],
      answer: 0,
      explanation: {
        en: 'score is read before its declaration executes, the temporal dead zone, so the access throws a ReferenceError. The catch prints the error name.',
        da: 'score læses før dens deklaration udføres, altså i den midlertidige døde zone, så adgangen kaster en ReferenceError. catch udskriver fejlens navn.',
      },
    }),

    // `var`
    b.output({
      slug: 'var-function-scope',
      section: '`var`',
      code: 'function example() {\n    if (true) {\n        var count = 3;\n    }\n    console.log(count);\n}\n\nexample();',
      options: ['3', 'undefined', 'null', '0'],
      answer: 0,
      explanation: {
        en: 'A var declaration is function-scoped, not block-scoped, so count still exists after the if block and holds 3.',
        da: 'En var-deklaration har funktionsscope, ikke blokscope, så count findes stadig efter if-blokken og indeholder 3.',
      },
    }),
    b.single({
      slug: 'var-read-before-initializer',
      section: '`var`',
      prompt: {
        en: 'What is logged here?',
        da: 'Hvad bliver logget her?',
      },
      code: 'function example() {\n    console.log(count);\n    var count = 3;\n    console.log(count);\n}\n\nexample();',
      options: [
        { en: 'undefined, then 3', da: 'undefined og derefter 3' },
        { en: 'ReferenceError', da: 'ReferenceError' },
        { en: '3, then 3', da: '3 og derefter 3' },
        { en: 'null, then 3', da: 'null og derefter 3' },
      ],
      answer: 0,
      explanation: {
        en: 'A var binding exists from the start of the function and reads undefined before its initializer runs. A let or const in the same place would throw instead.',
        da: 'En var-binding findes fra funktionens start og læses som undefined, før initialiseringen kører. En let eller const det samme sted ville i stedet kaste en fejl.',
      },
    }),
    b.single({
      slug: 'var-redeclaration',
      section: '`var`',
      prompt: {
        en: 'What happens with these two declarations in the same function scope?',
        da: 'Hvad sker der med disse to deklarationer i samme funktionsscope?',
      },
      code: 'var count = 1;\nvar count = 2;\nconsole.log(count);',
      options: [
        { en: 'It runs and logs 2, because var permits redeclaration', da: 'Den kører og logger 2, fordi var tillader gentagen deklaration' },
        { en: 'A SyntaxError, because a name can be declared only once', da: 'En SyntaxError, fordi et navn kun må deklareres én gang' },
        { en: 'A TypeError at the second declaration', da: 'En TypeError ved den anden deklaration' },
        { en: 'It runs and logs 1, because the first declaration wins', da: 'Den kører og logger 1, fordi den første deklaration vinder' },
      ],
      answer: 0,
      explanation: {
        en: 'var allows redeclaration in the same scope, and the later assignment sets the value to 2. let and const would reject a second declaration of the same name.',
        da: 'var tillader gentagen deklaration i samme scope, og den senere tildeling sætter værdien til 2. let og const ville afvise en gentagen deklaration af samme navn.',
      },
    }),

    // Global bindings
    retire(b.single({
      slug: 'module-top-level-var',
      section: 'Global bindings',
      prompt: {
        en: 'A classic browser script contains `var site = "Shop";` at top level. What does that normally create?',
        da: 'Et klassisk browserscript indeholder `var site = "Shop";` på topniveau. Hvad opretter det normalt?',
      },
      options: [
        { en: 'A property on the window object', da: 'En egenskab på window-objektet' },
        { en: 'A module-scoped binding only', da: 'Kun en binding i modulscope' },
        { en: 'A cookie for the site', da: 'En cookie for webstedet' },
        { en: 'A new global stylesheet', da: 'Et nyt globalt stylesheet' },
      ],
      answer: 0,
      explanation: {
        en: 'In a classic browser script, a top-level var normally becomes a window property. Top-level let and const do not, and module declarations stay in module scope.',
        da: 'I et klassisk browserscript bliver en var på topniveau normalt en egenskab på window. let og const på topniveau gør det ikke, og deklarationer i et modul bliver i modulscope.',
      },
    })),
    retire(b.single({
      slug: 'undeclared-assignment-mode',
      section: 'Global bindings',
      prompt: {
        en: 'In a module or a strict-mode script, what happens when you assign to a name that was never declared?',
        da: 'I et modul eller et script i strict mode, hvad sker der, når du tildeler en værdi til et navn, der aldrig er deklareret?',
      },
      options: [
        { en: 'A ReferenceError is thrown', da: 'Der kastes en ReferenceError' },
        { en: 'A new window property is created silently', da: 'Der oprettes stille en ny window-egenskab' },
        { en: 'The assignment is ignored', da: 'Tildelingen ignoreres' },
        { en: 'A SyntaxError appears at parse time', da: 'Der vises en SyntaxError ved parsning' },
      ],
      answer: 0,
      explanation: {
        en: 'Strict mode and modules throw a ReferenceError for an undeclared assignment. Only a non-strict classic script can create an unintended global property.',
        da: 'Strict mode og moduler kaster en ReferenceError ved tildeling til et udeklareret navn. Kun et klassisk script uden strict mode kan oprette en utilsigtet global egenskab.',
      },
    })),
    b.multi({
      slug: 'global-binding-rules',
      section: 'Global bindings',
      prompt: {
        en: 'Which statements about global bindings are true? Select all that apply.',
        da: 'Hvilke udsagn om globale bindinger er sande? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A top-level var in a classic script normally creates a window property.',
          da: 'En var på topniveau i et klassisk script opretter normalt en window-egenskab.',
        },
        {
          en: 'Top-level let and const in a classic script do not create window properties.',
          da: 'let og const på topniveau i et klassisk script opretter ikke window-egenskaber.',
        },
        {
          en: 'Declarations in a module stay in module scope.',
          da: 'Deklarationer i et modul bliver i modulscope.',
        },
        {
          en: 'Assigning to an undeclared name always creates a global property.',
          da: 'Tildeling til et udeklareret navn opretter altid en global egenskab.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Of the declarations compared here, a top-level var in a classic script normally becomes a window property, while let and const do not. Module declarations stay local to the module, and an undeclared assignment throws in strict mode and modules.',
        da: 'Af de deklarationer, der sammenlignes her, bliver en var på topniveau i et klassisk script normalt en window-egenskab, mens let og const ikke gør. Deklarationer i et modul forbliver lokale i modulet, og tildeling til et udeklareret navn kaster en fejl i strict mode og moduler.',
      },
    }),
    b.categorise({
      slug: 'window-property-items',
      section: 'Global bindings',
      prompt: {
        en: 'Sort each snippet by whether it creates a window property in the context its comment states. Assume a classic non-strict browser script unless the comment says otherwise.',
        da: 'Sortér hvert kodestykke efter, om det opretter en window-egenskab i den kontekst, kommentaren angiver. Antag et klassisk browserscript uden strict mode, medmindre kommentaren siger andet.',
      },
      categories: [
        { en: 'Creates a window property', da: 'Opretter en window-egenskab' },
        { en: 'Does not create one', da: 'Opretter ikke en' },
      ],
      items: [
        [{ en: 'var site = "Shop";', da: 'var site = "Shop";' }, 0],
        [{ en: 'let page = "Home";', da: 'let page = "Home";' }, 1],
        [{ en: 'const tax = 0.25;', da: 'const tax = 0.25;' }, 1],
        [{ en: 'total = 10; // no declaration', da: 'total = 10; // ingen deklaration' }, 0],
        [{ en: 'export const version = 1; // in a module', da: 'export const version = 1; // i et modul' }, 1],
      ],
      explanation: {
        en: 'In a non-strict classic script, var and an undeclared assignment create window properties, while let and const do not. A module keeps its declarations in module scope.',
        da: 'I et klassisk script uden strict mode opretter var og en tildeling uden deklaration window-egenskaber, mens let og const ikke gør. Et modul holder sine deklarationer i modulscope.',
      },
    }),
  ],
};
