import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.03-basics';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Statements and comments
    b.categorise({
      slug: 'expression-or-statement',
      section: 'Statements and comments',
      prompt: {
        en: 'Sort each piece of code: does it produce a value, or is it a statement?',
        da: 'Sortér hvert kodestykke: giver det en værdi, eller er det en sætning?',
      },
      categories: [
        { en: 'Expression — produces a value', da: 'Udtryk — giver en værdi' },
        { en: 'Statement', da: 'Sætning' },
      ],
      items: [
        [{ en: 'price * quantity', da: 'price * quantity' }, 0],
        [{ en: 'const price = 20;', da: 'const price = 20;' }, 1],
        [{ en: 'let total = 0;', da: 'let total = 0;' }, 1],
        [{ en: '8 % 3', da: '8 % 3' }, 0],
        [{ en: 'count * 2', da: 'count * 2' }, 0],
      ],
      explanation: {
        en: 'price * quantity, 8 % 3 and count * 2 produce a value. Declarations such as const price = 20; and let total = 0; are statements.',
        da: 'price * quantity, 8 % 3 og count * 2 giver en værdi. Erklæringer som const price = 20; og let total = 0; er sætninger.',
      },
    }),
    b.output({
      slug: 'comments-are-ignored',
      section: 'Statements and comments',
      code: '// let total = 100;\nlet total = 5;\ntotal += 5;\nconsole.log(total);',
      options: ['10', '100', '5', '105'],
      answer: 0,
      explanation: {
        en: 'The line comment is ignored, so total starts at 5 and += 5 makes it 10. The 100 in the comment never runs.',
        da: 'Linjekommentaren ignoreres, så total starter på 5, og += 5 gør den til 10. De 100 i kommentaren kører aldrig.',
      },
    }),
    b.single({
      slug: 'asi-parenthesis-trap',
      section: 'Statements and comments',
      prompt: {
        en: 'This code has no semicolons. What happens when it runs?',
        da: 'Denne kode har ingen semikoloner. Hvad sker der, når den kører?',
      },
      code: 'let a = 1\nlet b = 2\nlet c = a\n(b)\nconsole.log(c)',
      options: [
        { en: 'It fails: the two lines are read as one statement, a(b), and a is not a function.', da: 'Den fejler: de to linjer læses som én sætning, a(b), og a er ikke en funktion.' },
        { en: 'It logs 1.', da: 'Den logger 1.' },
        { en: 'It logs 2.', da: 'Den logger 2.' },
        { en: 'It logs undefined.', da: 'Den logger undefined.' },
      ],
      answer: 0,
      explanation: {
        en: 'Here the newline does not end the declaration: JavaScript reads it as `let c = a(b)`. Since `a` is a number, the call throws a `TypeError`. A semicolon after `a` would separate the lines.',
        da: 'Her afslutter linjeskiftet ikke deklarationen: JavaScript læser den som `let c = a(b)`. Da `a` er et tal, giver kaldet en `TypeError`. Et semikolon efter `a` ville adskille linjerne.',
      },
    }),

    // Names
    retire(b.single({
      slug: 'invalid-name',
      section: 'Names',
      prompt: {
        en: 'Which of these cannot be a variable name?',
        da: 'Hvilket af disse kan ikke være et variabelnavn?',
      },
      options: [
        { en: 'item2', da: 'item2' },
        { en: 'firstName', da: 'firstName' },
        { en: '2items', da: '2items' },
        { en: 'MAX_LENGTH', da: 'MAX_LENGTH' },
      ],
      answer: 2,
      explanation: {
        en: 'Names can contain letters, digits, _ and $, but they cannot start with a digit. item2 is fine because the digit is not first.',
        da: 'Navne må indeholde bogstaver, tal, _ og $, men de må ikke starte med et tal. item2 er fint, fordi tallet ikke står først.',
      },
    })),
    b.single({
      slug: 'reserved-word',
      section: 'Names',
      prompt: {
        en: 'This line is rejected. Why?',
        da: 'Denne linje afvises. Hvorfor?',
      },
      code: 'const class = "3B";',
      options: [
        { en: 'class is a reserved word and cannot be used as a variable name.', da: 'class er et reserveret ord og kan ikke bruges som variabelnavn.' },
        { en: 'String values must be written in single quotes.', da: 'Strengværdier skal skrives med enkelt citationstegn.' },
        { en: 'Names must start with a capital letter after const.', da: 'Navne skal starte med et stort bogstav efter const.' },
        { en: 'const cannot be combined with a string value.', da: 'const kan ikke kombineres med en strengværdi.' },
      ],
      answer: 0,
      explanation: {
        en: 'class is reserved for class syntax. Use a different name, such as className. The string "3B" is valid.',
        da: 'class er reserveret til klassesyntaks. Brug et andet navn, f.eks. className. Strengen "3B" er gyldig.',
      },
    }),
    b.multi({
      slug: 'naming-conventions',
      section: 'Names',
      prompt: {
        en: 'Which naming rules and conventions are correct? Select all that apply.',
        da: 'Hvilke regler og konventioner for navne er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Use lower camel case for variables and functions.', da: 'Brug lower camel case til variabler og funktioner.' },
        { en: 'Use upper snake case for fixed configuration constants.', da: 'Brug upper snake case til faste konfigurationskonstanter.' },
        { en: 'Every const must be written in upper snake case.', da: 'Alle const-erklæringer skal skrives i upper snake case.' },
        { en: 'Names may contain letters, digits, _ and $.', da: 'Navne må indeholde bogstaver, tal, _ og $.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Lower camel case is the convention for variables and functions, for example firstName and calculateTotal, and upper snake case for fixed configuration constants such as MAX_RETRIES — not for every const. The character rule is a hard rule of the language.',
        da: 'Lower camel case er konventionen for variabler og funktioner, for eksempel firstName og calculateTotal, og upper snake case til faste konfigurationskonstanter som MAX_RETRIES — ikke til hver const-erklæring. Tegnreglen er en hård regel i sproget.',
      },
    }),
    b.bug({
      slug: 'case-sensitive-name',
      section: 'Names',
      prompt: {
        en: 'The code should log the first name, but it throws an error instead. Mark the line with the bug.',
        da: 'Koden skal logge fornavnet, men den kaster en fejl i stedet. Markér linjen med fejlen.',
      },
      code: 'const firstName = "Alex";\nconsole.log(firstname);',
      line: 2,
      explanation: {
        en: 'Names are case-sensitive: firstName and firstname are two different names. Line 2 spells the name differently, so it does not exist.',
        da: 'Der skelnes mellem store og små bogstaver: firstName og firstname er to forskellige navne. Linje 2 staver navnet anderledes, så det findes ikke.',
      },
    }),

    // Arithmetic and assignment
    b.output({
      slug: 'increment-and-concat',
      section: 'Arithmetic and assignment',
      code: 'let count = 1;\ncount++;\ncount += 3;\nconsole.log(count);\nconsole.log("5" + 1);',
      options: ['5\n51', '4\n51', '5\n6', '4\n6'],
      answer: 0,
      explanation: {
        en: 'count++ makes it 2, and += 3 makes it 5. With a string operand, + concatenates, so "5" + 1 is "51", not 6.',
        da: 'count++ gør den til 2, og += 3 gør den til 5. Med en streng som operand sammenkæder +, så "5" + 1 er "51" og ikke 6.',
      },
    }),
    b.output({
      slug: 'division-modulo-power',
      section: 'Arithmetic and assignment',
      code: 'console.log(5 / 2);\nconsole.log(8 % 3);\nconsole.log(2 ** 3);',
      options: ['2.5\n2\n8', '2\n2\n6', '2.5\n2\n6', '2\n2\n8'],
      answer: 0,
      explanation: {
        en: 'Division keeps decimals: 5 / 2 is 2.5. % gives the remainder: 8 % 3 is 2. ** raises to a power: 2 ** 3 is 8.',
        da: 'Division beholder decimaler: 5 / 2 er 2,5. % giver resten: 8 % 3 er 2. ** opløfter i en potens: 2 ** 3 er 8.',
      },
    }),
    b.typed({
      slug: 'remainder-expression',
      section: 'Arithmetic and assignment',
      prompt: {
        en: 'There are `total` tickets, and each group gets `tickets` of them. Use the remainder operator to find how many are left over. For 47 tickets in groups of 6, the answer is 5.',
        da: 'Der er `total` billetter, og hver gruppe får `tickets` af dem. Brug restoperatoren til at finde ud af, hvor mange der er tilovers. Ved 47 billetter i grupper på 6 er der 5 tilovers.',
      },
      code: 'const total = 47;\nconst tickets = 6;\nconst leftover = {{answer}};',
      expected: 'total % tickets',
      alternatives: ['(total % tickets)'],
      codeCheck:
        'function leftoverOf(total, tickets) {\n  const leftover = {{answer}};\n  return leftover;\n}\nif (leftoverOf(47, 6) !== 5) throw new Error("47 in groups of 6 should leave 5");\nif (leftoverOf(10, 3) !== 1) throw new Error("10 in groups of 3 should leave 1");\nif (leftoverOf(8, 4) !== 0) throw new Error("8 in groups of 4 should leave 0");',
      explanation: {
        en: '`%` gives the remainder of a division: `47 % 6` is `5`, because 6 goes into 47 seven times with 5 left over.',
        da: '`%` giver resten af en division: `47 % 6` er `5`, fordi 6 går op i 47 syv gange med 5 tilbage.',
      },
    }),

    // Comparisons and decisions
    b.output({
      slug: 'boundary-age',
      section: 'Comparisons and decisions',
      code: 'const age = 18;\n\nif (age >= 18) {\n    console.log("Adult");\n} else {\n    console.log("Minor");\n}',
      options: ['Adult', 'Minor', 'Adult\nMinor', 'Nothing'],
      answer: 0,
      explanation: {
        en: '>= includes the boundary: 18 is at least 18, so the if branch runs and logs Adult.',
        da: '>= tæller grænsen med: 18 er mindst 18, så if-grenen kører og logger Adult.',
      },
    }),
    retire(b.single({
      slug: 'strict-no-coercion',
      section: 'Comparisons and decisions',
      prompt: {
        en: 'What does this comparison give, and why?',
        da: 'Hvad giver denne sammenligning, og hvorfor?',
      },
      code: 'console.log("5" === 5);',
      options: [
        { en: 'false — strict equality compares without converting types.', da: 'false — streng sammenligning konverterer ikke typer.' },
        { en: 'true — both are the value five.', da: 'true — begge er værdien fem.' },
        { en: 'true — the string is converted to a number first.', da: 'true — strengen konverteres først til et tal.' },
        { en: 'It throws an error, because the types differ.', da: 'Den kaster en fejl, fordi typerne er forskellige.' },
      ],
      answer: 0,
      explanation: {
        en: '=== compares values without type coercion, and a string is not a number, so the comparison is false. Nothing is thrown.',
        da: '=== sammenligner værdier uden typekonvertering, og en streng er ikke et tal, så sammenligningen er false. Intet kastes.',
      },
    })),
    b.typed({
      slug: 'warm-condition',
      section: 'Comparisons and decisions',
      prompt: {
        en: 'Complete the condition so the message is logged when temperature is 18 or higher, and not when it is lower.',
        da: 'Udfyld betingelsen, så beskeden logges, når temperature er 18 eller derover, og ikke, når den er lavere.',
      },
      code: 'const temperature = 18;\n\nif ({{answer}}) {\n    console.log("Warm enough");\n}',
      expected: 'temperature >= 18',
      alternatives: ['18 <= temperature'],
      codeCheck:
        'function warm(t) {\n  const temperature = t;\n  let logged = false;\n  const realLog = console.log;\n  console.log = () => { logged = true; };\n  if ({{answer}}) {\n    console.log("Warm enough");\n  }\n  console.log = realLog;\n  return logged;\n}\nif (warm(18) !== true) throw new Error("18 should log");\nif (warm(20) !== true) throw new Error("20 should log");\nif (warm(17) !== false) throw new Error("17 should not log");',
      explanation: {
        en: '>= includes the boundary value, so temperature >= 18 is true for 18 itself. 18 <= temperature says the same thing the other way round.',
        da: '>= tæller grænseværdien med, så temperature >= 18 er sand for 18 selv. 18 <= temperature siger det samme omvendt.',
      },
    }),

    // Console output and browser dialogs
    b.match({
      slug: 'console-and-dialogs',
      section: 'Console output and browser dialogs',
      prompt: {
        en: 'Match each call to what it does.',
        da: 'Match hvert kald med, hvad det gør.',
      },
      pairs: [
        [{ code: 'console.log("Information");' }, { en: 'Logs general information', da: 'Logger almindelig information' }],
        [{ code: 'console.warn("Warning");' }, { en: 'Logs a warning', da: 'Logger en advarsel' }],
        [{ code: 'console.error("Error message");' }, { en: 'Logs an error', da: 'Logger en fejl' }],
        [{ code: 'prompt("Your age?");' }, { en: 'Asks the user and returns the answer as a string, or null on cancel', da: 'Spørger brugeren og returnerer svaret som en streng, eller null ved annullering' }],
      ],
      explanation: {
        en: 'log, warn and error write to the console at different levels. prompt opens a blocking dialog and returns what the user typed as a string, or null on cancel.',
        da: 'log, warn og error skriver til konsollen på forskellige niveauer. prompt åbner en blokerende dialog og returnerer, hvad brugeren tastede, som en streng, eller null ved annullering.',
      },
    }),
    b.single({
      slug: 'prompt-cancel',
      section: 'Console output and browser dialogs',
      prompt: {
        en: 'The user clicks Cancel in the dialog. What does the call return?',
        da: 'Brugeren klikker Annullér i dialogen. Hvad returnerer kaldet?',
      },
      code: 'const answer = prompt("Your age?");',
      options: [
        { en: 'null', da: 'null' },
        { en: 'An empty string', da: 'En tom streng' },
        { en: 'undefined', da: 'undefined' },
        { en: 'false', da: 'false' },
      ],
      answer: 0,
      explanation: {
        en: 'prompt() returns the typed text as a string, or null when the user cancels. An empty string is what you get when the user presses OK without typing.',
        da: 'prompt() returnerer den tastede tekst som en streng, eller null, når brugeren annullerer. En tom streng får man, når brugeren trykker OK uden at taste.',
      },
    }),
    retire(b.single({
      slug: 'prompt-string-trap',
      section: 'Console output and browser dialogs',
      prompt: {
        en: 'The user types 20 and presses OK. What is logged?',
        da: 'Brugeren taster 20 og trykker OK. Hvad bliver logget?',
      },
      code: 'const answer = prompt("Your age?");\nconsole.log(answer + 1);',
      options: [
        { en: '201 — the answer is a string, so + concatenates.', da: '201 — svaret er en streng, så + sammenkæder.' },
        { en: '21 — the answer is converted to a number automatically.', da: '21 — svaret konverteres automatisk til et tal.' },
        { en: 'An error, because a string and a number cannot be combined.', da: 'En fejl, fordi en streng og et tal ikke kan kombineres.' },
        { en: 'Nothing, because the result is not printed.', da: 'Intet, fordi resultatet ikke udskrives.' },
      ],
      answer: 0,
      explanation: {
        en: 'prompt() returns the typed text as a string (or null on cancel). "20" + 1 is "201"; convert first with Number(answer) to get 21.',
        da: 'prompt() returnerer den tastede tekst som en streng (eller null ved annullering). "20" + 1 er "201"; konvertér først med Number(answer) for at få 21.',
      },
    })),
    b.multi({
      slug: 'dialog-facts',
      section: 'Console output and browser dialogs',
      prompt: {
        en: 'Which statements about the browser dialogs are correct? Select all that apply.',
        da: 'Hvilke udsagn om browserens dialoger er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'prompt() returns a string, or null if the user cancels.', da: 'prompt() returnerer en streng, eller null, hvis brugeren annullerer.' },
        { en: 'confirm() returns a boolean.', da: 'confirm() returnerer en boolesk værdi.' },
        { en: 'alert() returns the text the user typed.', da: 'alert() returnerer den tekst, brugeren tastede.' },
        { en: 'prompt() returns a number when the user types digits.', da: 'prompt() returnerer et tal, når brugeren taster cifre.' },
        { en: 'Real page interfaces usually use HTML form controls instead of dialogs.', da: 'Virkelige sidegrænseflader bruger normalt HTML-formularfelter i stedet for dialoger.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'prompt() gives a string or null, confirm() gives a boolean, and alert() shows a message and returns undefined. Digits arrive as text, so convert with Number() before arithmetic; real interfaces usually use form controls because dialogs block the page.',
        da: 'prompt() giver en streng eller null, confirm() giver en boolesk værdi, og alert() viser en besked og returnerer undefined. Cifre kommer som tekst, så konvertér med Number() før regning; rigtige grænseflader bruger normalt formularfelter, fordi dialoger blokerer siden.',
      },
    }),

    // Blocks
    b.output({
      slug: 'block-uses-outer-let',
      section: 'Blocks',
      code: 'let count = 1;\n\n{\n    count += 2;\n    console.log(count);\n}\n\nconsole.log(count);',
      options: ['3\n3', '1\n3', '3\n1', '1\n1'],
      answer: 0,
      explanation: {
        en: 'The block updates the existing `count` from `1` to `3`, so both logs show `3`. A new variable declared with `let` or `const` inside the block would only be visible there.',
        da: 'Blokken ændrer den eksisterende `count` fra `1` til `3`, så begge loglinjer viser `3`. En ny variabel erklæret med `let` eller `const` inde i blokken ville kun være synlig dér.',
      },
    }),
    b.single({
      slug: 'const-block-scope',
      section: 'Blocks',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: '{\n    const message = "Inside the block";\n}\n\nconsole.log(message);',
      options: [
        { en: 'An error: message is available only within the block.', da: 'En fejl: message er kun tilgængelig inde i blokken.' },
        { en: 'It logs Inside the block.', da: 'Den logger Inside the block.' },
        { en: 'It logs undefined.', da: 'Den logger undefined.' },
        { en: 'It logs an empty line.', da: 'Den logger en tom linje.' },
      ],
      answer: 0,
      explanation: {
        en: 'Braces group statements, and a const declared in the block exists only in that scope. Outside the block the name does not exist.',
        da: 'Klammerne grupperer sætninger, og en const, der erklæres i blokken, findes kun i det scope. Uden for blokken findes navnet ikke.',
      },
    }),
    b.single({
      slug: 'prompt-string-trap-plain',
      section: 'Console output and browser dialogs',
      prompt: {
        en: 'The user types 20 and clicks OK. What is logged?',
        da: 'Brugeren taster 20 og trykker OK. Hvad bliver logget?',
      },
      code: 'const answer = prompt("Your age?");\nconsole.log(answer + 1);',
      options: [
        { en: '201', da: '201' },
        { en: '21', da: '21' },
        { en: '20', da: '20' },
        { en: 'An error', da: 'En fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'prompt returns the typed text as a string. With a string operand, + concatenates, so "20" + 1 produces "201". Convert first with Number(answer) to get 21.',
        da: 'prompt returnerer den tastede tekst som en streng. Med en streng som operand sammenkæder +, så "20" + 1 giver "201". Konvertér først med Number(answer) for at få 21.',
      },
    }),
  ],
};
