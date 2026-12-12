import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.17-recursion';
const b = poolBuilder('web1', noteId, ['web1.js-functions']);

export const pool: NotePool = {
  noteId,
  questions: [
    // The call stack
    b.output({
      slug: 'sum-to-value',
      section: 'The call stack',
      code: 'function sumTo(number) {\n    if (number === 0) return 0;\n    return number + sumTo(number - 1);\n}\n\nconsole.log(sumTo(3));',
      options: ['6', '3', '10', '0'],
      answer: 0,
      explanation: {
        en: 'Each call keeps its own `number` on the stack until the recursive call returns, then adds it; the additions complete as the calls unwind, giving `3 + 2 + 1 + 0`.',
        da: 'Hvert kald beholder sit eget `number` på stakken, indtil det rekursive kald returnerer, og lægger det så til; additionerne udføres, efterhånden som kaldene rulles tilbage, så resultatet bliver `3 + 2 + 1 + 0`.',
      },
    }),
    b.output({
      slug: 'down-and-up-order',
      section: 'The call stack',
      prompt: {
        en: 'Give all five lines in order.',
        da: 'Giv alle fem linjer i rækkefølge.',
      },
      code: 'function journey(n) {\n    if (n === 0) {\n        console.log("base");\n        return;\n    }\n    console.log("down " + n);\n    journey(n - 1);\n    console.log("up " + n);\n}\n\njourney(2);',
      options: [
        'down 2\ndown 1\nbase\nup 1\nup 2',
        'down 2\ndown 1\nbase\nup 2\nup 1',
        'base\ndown 2\ndown 1\nup 1\nup 2',
        'down 2\ndown 1\nbase',
      ],
      answer: 0,
      explanation: {
        en: 'The prints before the recursive call run on the way down; the prints after it are postponed until each deeper call returns, so they run in reverse order.',
        da: 'Udskrifterne før det rekursive kald udføres på vej ned; udskrifterne efter udskydes, til hvert dybere kald returnerer, så de kører i omvendt rækkefølge.',
      },
    }),
    b.typed({
      slug: 'sum-to-base-case',
      section: 'The call stack',
      prompt: {
        en: 'Complete the base case of `sumTo` so it returns `0` when `number` is `0`. Write one statement.',
        da: 'Udfyld basistilfældet i `sumTo`, så funktionen returnerer `0`, når `number` er `0`. Skriv én sætning.',
      },
      code: 'function sumTo(number) {\n{{answer}}\n    return number + sumTo(number - 1);\n}',
      expected: 'if (number === 0) return 0;',
      alternatives: [
        'if (number === 0) return 0',
        'if (number === 0) { return 0; }',
        'if (number === 0) { return 0 }',
        'if (number <= 0) return 0;',
        'if (number <= 0) return 0',
        'if (number <= 0) { return 0; }',
        'if (number <= 0) { return 0 }',
        'if (number < 1) return 0;',
        'if (number < 1) { return 0; }',
      ],
      codeCheck:
        'function sumTo(number) {\n    {{answer}}\n    return number + sumTo(number - 1);\n}\n\nif (sumTo(0) !== 0) throw new Error("sumTo(0) should be 0");\nif (sumTo(3) !== 6) throw new Error("sumTo(3) should be 6");\nif (sumTo(100) !== 5050) throw new Error("sumTo(100) should be 5050");\nconsole.log("ok");',
      explanation: {
        en: 'Without a base case the recursion never stops; when `number` is `0` the function returns `0`, and the pending additions can unwind.',
        da: 'Uden et basistilfælde stopper rekursionen aldrig; når `number` er `0`, returnerer funktionen `0`, og de ventende additioner kan afvikles.',
      },
    }),
    b.matrix({
      slug: 'call-stack-facts',
      section: 'The call stack',
      prompt: {
        en: '`sumTo` returns `0` when `number === 0`. Otherwise it returns `number + sumTo(number - 1)`. Is each statement true or false?',
        da: '`sumTo` returnerer `0`, når `number === 0`. Ellers returnerer den `number + sumTo(number - 1)`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Each call keeps its own parameters and local bindings until it returns.', da: 'Hvert kald beholder sine egne parametre og lokale bindinger, til det returnerer.' },
          0,
        ],
        [
          { en: 'In sumTo(3), the additions are carried out as the calls return.', da: 'I sumTo(3) udføres additionerne, efterhånden som kaldene returnerer.' },
          0,
        ],
        [
          { en: 'All recursive calls share one copy of the parameter number.', da: 'Alle rekursive kald deler én kopi af parameteren number.' },
          1,
        ],
        [
          { en: 'sumTo(-2) as defined reaches the base case number === 0 quickly.', da: 'sumTo(-2) som defineret når hurtigt basistilfældet number === 0.' },
          1,
        ],
      ],
      explanation: {
        en: 'Every call frame holds its own `number`, and the additions happen on the way back up; negative input moves away from `0` instead of toward it.',
        da: 'Hvert kald har sin egen `number`, og additionerne sker på vejen tilbage; negativt input bevæger sig væk fra `0` i stedet for mod det.',
      },
    }),
    b.single({
      slug: 'negative-input-never-stops',
      section: 'The call stack',
      prompt: {
        en: 'This `sumTo` is called with `-2`. What happens?',
        da: 'Denne `sumTo` bliver kaldt med `-2`. Hvad sker der?',
      },
      code: 'function sumTo(number) {\n    if (number === 0) return 0;\n    return number + sumTo(number - 1);\n}',
      options: [
        {
          en: 'The calls keep subtracting and never reach 0, so the call stack eventually runs out.',
          da: 'Kaldene trækker mere og mere fra og når aldrig 0, så kaldstakken løber til sidst tør.',
        },
        { en: 'It returns 0, because the base case matches.', da: 'Den returnerer 0, fordi basistilfældet passer.' },
        { en: 'It returns -2 immediately.', da: 'Den returnerer -2 med det samme.' },
        { en: 'JavaScript stops the call at once with a validation error.', da: 'JavaScript stopper kaldet med det samme med en valideringsfejl.' },
      ],
      answer: 0,
      explanation: {
        en: 'The base case is `number === 0`; starting below `0` means every step moves further away, until the stack is exhausted.',
        da: 'Basistilfældet er `number === 0`; startes der under `0`, bevæger hvert træk sig længere væk, indtil stakken er brugt op.',
      },
    }),

    // Factorial
    b.output({
      slug: 'factorial-five',
      section: 'Factorial',
      code: 'function factorial(number) {\n    if (!Number.isInteger(number) || number < 0) {\n        throw new RangeError("Expected a nonnegative integer");\n    }\n    if (number <= 1) return 1;\n    return number * factorial(number - 1);\n}\n\nconsole.log(factorial(5));',
      options: ['120', '24', '720', '25'],
      answer: 0,
      explanation: {
        en: '5! = 5 · 4 · 3 · 2 · 1 = 120; the base case `number <= 1` returns `1`, so the multiplications stop there.',
        da: '5! = 5 · 4 · 3 · 2 · 1 = 120; basistilfældet `number <= 1` returnerer `1`, så multiplikationerne stopper dér.',
      },
    }),
    b.output({
      slug: 'factorial-guard-throws',
      section: 'Factorial',
      code: 'function factorial(number) {\n    if (!Number.isInteger(number) || number < 0) {\n        throw new RangeError("Expected a nonnegative integer");\n    }\n    if (number <= 1) return 1;\n    return number * factorial(number - 1);\n}\n\ntry {\n    factorial(2.5);\n} catch (error) {\n    console.log(error.name);\n}',
      options: ['RangeError', 'TypeError', 'SyntaxError', 'Expected a nonnegative integer'],
      answer: 0,
      explanation: {
        en: 'The guard throws a `RangeError` before any multiplication starts; `RangeError` is the error name, while `"Expected a nonnegative integer"` is its message.',
        da: 'Kontrollen kaster en `RangeError`, før nogen multiplikation begynder; `RangeError` er fejlnavnet, mens `"Expected a nonnegative integer"` er dens besked.',
      },
    }),
    b.typed({
      slug: 'factorial-guard',
      section: 'Factorial',
      prompt: {
        en: 'Write the guard that stops `factorial` for anything but a nonnegative integer: it must throw a `RangeError` with the message `"Expected a nonnegative integer"`. Write one statement.',
        da: 'Skriv kontrollen, der stopper `factorial` for alt undtagen et ikke-negativt heltal: den skal kaste en `RangeError` med beskeden `"Expected a nonnegative integer"`. Skriv én sætning.',
      },
      code: 'function factorial(number) {\n{{answer}}\n    if (number <= 1) return 1;\n    return number * factorial(number - 1);\n}',
      expected: 'if (!Number.isInteger(number) || number < 0) { throw new RangeError("Expected a nonnegative integer"); }',
      alternatives: [
        'if (!Number.isInteger(number) || number < 0) throw new RangeError("Expected a nonnegative integer");',
        'if (!Number.isInteger(number) || number < 0) throw new RangeError("Expected a nonnegative integer")',
        'if (!Number.isInteger(number) || number < 0) { throw new RangeError("Expected a nonnegative integer") }',
        'if (number < 0 || !Number.isInteger(number)) { throw new RangeError("Expected a nonnegative integer"); }',
        'if (number < 0 || !Number.isInteger(number)) throw new RangeError("Expected a nonnegative integer");',
        'if (number < 0 || !Number.isInteger(number)) throw new RangeError("Expected a nonnegative integer")',
        'if (number < 0 || !Number.isInteger(number)) { throw new RangeError("Expected a nonnegative integer") }',
      ],
      codeCheck:
        'function factorial(number) {\n    {{answer}}\n    if (number <= 1) return 1;\n    return number * factorial(number - 1);\n}\n\nfunction expectRangeError(call) {\n    try {\n        call();\n    } catch (error) {\n        if (error instanceof RangeError) return;\n        throw new Error("wrong error: " + error);\n    }\n    throw new Error("no RangeError was thrown");\n}\n\nexpectRangeError(() => factorial(-1));\nexpectRangeError(() => factorial(2.5));\nif (factorial(0) !== 1) throw new Error("0! should be 1");\nif (factorial(5) !== 120) throw new Error("5! should be 120");\nconsole.log("ok");',
      explanation: {
        en: 'Check both that the value is an integer and that it is not negative; the `RangeError` reports the unsuitable value before the recursion starts.',
        da: 'Tjek både, at værdien er et heltal, og at den ikke er negativ; `RangeError`\'en rapporterer den upassende værdi, før rekursionen begynder.',
      },
    }),
    b.bug({
      slug: 'factorial-base-zero',
      section: 'Factorial',
      prompt: {
        en: '`factorial(5)` should return `120`, but it returns `0`. Mark the line with the bug.',
        da: '`factorial(5)` skal returnere `120`, men den returnerer `0`. Markér linjen med fejlen.',
      },
      code: 'function factorial(number) {\n    if (number <= 1) return 0;\n    return number * factorial(number - 1);\n}\n\nconsole.log(factorial(5));',
      line: 2,
      explanation: {
        en: 'The base case must return `1`, because `0!` and `1!` are `1`; returning `0` makes every factorial `0`.',
        da: 'Basistilfældet skal returnere `1`, fordi `0!` og `1!` er `1`; returnerer det `0`, bliver alle fakulteter `0`.',
      },
    }),
    b.matrix({
      slug: 'factorial-facts',
      section: 'Factorial',
      prompt: {
        en: 'Assume `factorial` uses JavaScript numbers and throws a `RangeError` for inputs that are not nonnegative integers. Is each statement true or false?',
        da: 'Antag, at `factorial` bruger JavaScript-typen `number` og giver en `RangeError` ved input, der ikke er ikke-negative heltal. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: '0! is 1.', da: '0! er 1.' }, 0],
        [
          { en: 'Very large factorials eventually overflow to infinity.', da: 'Meget store fakulteter løber til sidst over til infinity.' },
          0,
        ],
        [
          { en: 'factorial(2.5) with the guard returns NaN without an error.', da: 'factorial(2.5) med kontrollen returnerer NaN uden fejl.' },
          1,
        ],
        [
          { en: 'factorial(0) throws an error, because 0 is not positive.', da: 'factorial(0) kaster en fejl, fordi 0 ikke er positivt.' },
          1,
        ],
      ],
      explanation: {
        en: '`0!` is defined as `1`, the guard rejects non-integers with a `RangeError`, and JavaScript numbers overflow to `Infinity` for very large results.',
        da: '`0!` er defineret som `1`, kontrollen afviser ikke-heltal med en `RangeError`, og JavaScript-tal løber over til `Infinity` ved meget store resultater.',
      },
    }),

    // Fibonacci and repeated work
    b.output({
      slug: 'fibonacci-values',
      section: 'Fibonacci and repeated work',
      prompt: {
        en: 'Give all three results in order.',
        da: 'Giv alle tre resultater i rækkefølge.',
      },
      code: 'function fibonacci(number) {\n    if (number <= 1) return number;\n    return fibonacci(number - 1) + fibonacci(number - 2);\n}\n\nconsole.log(fibonacci(0));\nconsole.log(fibonacci(1));\nconsole.log(fibonacci(6));',
      options: ['0\n1\n8', '1\n1\n8', '0\n1\n13', '0\n0\n8'],
      answer: 0,
      explanation: {
        en: 'The base cases return `number` itself, so `fib(0) = 0` and `fib(1) = 1`; `fib(6) = 8` follows from adding the two previous values.',
        da: 'Basistilfældene returnerer `number` selv, så `fib(0) = 0` og `fib(1) = 1`; `fib(6) = 8` følger af at lægge de to foregående værdier sammen.',
      },
    }),
    b.single({
      slug: 'fibonacci-slow-why',
      section: 'Fibonacci and repeated work',
      prompt: {
        en: '`fibonacci(40)` with this definition takes far longer than `fibonacci(10)`. Why?',
        da: '`fibonacci(40)` med denne definition tager langt længere tid end `fibonacci(10)`. Hvorfor?',
      },
      code: 'function fibonacci(number) {\n    if (number <= 1) return number;\n    return fibonacci(number - 1) + fibonacci(number - 2);\n}',
      options: [
        {
          en: 'Each call recomputes the same smaller values many times, so the number of calls grows rapidly.',
          da: 'Hvert kald genberegner de samme mindre værdier mange gange, så antallet af kald vokser hurtigt.',
        },
        {
          en: 'Numbers above 40 exceed the safe integer range, which slows the arithmetic down.',
          da: 'Tal over 40 overstiger det sikre heltalsområde, hvilket gør aritmetikken langsommere.',
        },
        {
          en: 'The base case is first checked when the stack is almost full.',
          da: 'Basistilfældet tjekkes først, når stakken næsten er fuld.',
        },
        {
          en: 'Each call copies the whole function, and the copy grows with number.',
          da: 'Hvert kald kopierer hele funktionen, og kopien vokser med number.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`fibonacci(6)` already calls `fibonacci(4)` and `fibonacci(5)`, which both call `fibonacci(3)` again; the overlapping calls multiply, which a loop or memoization avoids.',
        da: '`fibonacci(6)` kalder allerede både `fibonacci(4)` og `fibonacci(5)`, som begge kalder `fibonacci(3)` igen; de overlappende kald ganges op, hvilket en løkke eller memoisering undgår.',
      },
    }),
    b.typed({
      slug: 'fibonacci-recursive-case',
      section: 'Fibonacci and repeated work',
      prompt: {
        en: 'Write the recursive case of `fibonacci`: it must add the results of the two previous numbers. Write one statement.',
        da: 'Skriv det rekursive trin i `fibonacci`: det skal lægge resultaterne af de to foregående tal sammen. Skriv én sætning.',
      },
      code: 'function fibonacci(number) {\n    if (number <= 1) return number;\n{{answer}}\n}',
      expected: 'return fibonacci(number - 1) + fibonacci(number - 2);',
      alternatives: [
        'return fibonacci(number - 1) + fibonacci(number - 2)',
        'return fibonacci(number - 2) + fibonacci(number - 1);',
        'return fibonacci(number - 2) + fibonacci(number - 1)',
      ],
      codeCheck:
        'function fibonacci(number) {\n    if (number <= 1) return number;\n    {{answer}}\n}\n\nif (fibonacci(0) !== 0) throw new Error("fib(0) should be 0");\nif (fibonacci(1) !== 1) throw new Error("fib(1) should be 1");\nif (fibonacci(6) !== 8) throw new Error("fib(6) should be 8");\nif (fibonacci(10) !== 55) throw new Error("fib(10) should be 55");\nconsole.log("ok");',
      explanation: {
        en: 'Each value is the sum of the two before it; the base cases return `number` itself for `0` and `1`.',
        da: 'Hver værdi er summen af de to foregående; basistilfældene returnerer `number` selv for `0` og `1`.',
      },
    }),

    // Recursion versus iteration
    b.single({
      slug: 'nested-folders-recursion',
      section: 'Recursion versus iteration',
      prompt: {
        en: 'You must list every file inside every folder on a drive, where a folder can contain files and more folders. Which approach fits best?',
        da: 'Du skal liste alle filer i alle mapper på et drev, hvor en mappe kan indeholde filer og flere mapper. Hvilken tilgang passer bedst?',
      },
      options: [
        {
          en: 'A recursive function: each folder has the same shape as its parent, so the function can call itself on each child folder.',
          da: 'En rekursiv funktion: hver mappe har samme form som sin forælder, så funktionen kan kalde sig selv på hver undermappe.',
        },
        {
          en: 'A fixed number of nested loops: write one loop for every possible folder depth.',
          da: 'Et fast antal indlejrede løkker: skriv én løkke for hver mulig mappe-dybde.',
        },
        {
          en: 'A single loop over the top-level folders only.',
          da: 'Én enkelt løkke over mapperne på øverste niveau.',
        },
        {
          en: 'Sorting all files alphabetically first, then one loop over them.',
          da: 'Sortér alle filer alfabetisk først, og brug derefter én løkke over dem.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Recursion suits nested structures such as trees and folders, where each child has the same shape as its parent; a fixed depth would miss deeper levels.',
        da: 'Rekursion passer til indlejrede strukturer som træer og mapper, hvor hvert barn har samme form som sin forælder; en fast dybde ville gå glip af dybere niveauer.',
      },
    }),
    b.bug({
      slug: 'return-inside-loop',
      section: 'Recursion versus iteration',
      prompt: {
        en: 'The loop version should return `6` for `sumTo(3)`, but it returns `1`. Mark the line with the bug.',
        da: 'Løkkeversionen skal returnere `6` for `sumTo(3)`, men den returnerer `1`. Markér linjen med fejlen.',
      },
      code: 'function sumTo(number) {\n    let total = 0;\n    for (let i = 1; i <= number; i++) {\n        total += i;\n        return total;\n    }\n    return total;\n}',
      line: 5,
      explanation: {
        en: 'The `return` inside the loop body ends the function after the first step; the `return` after the loop is the one that should run.',
        da: '`return`-sætningen inde i løkkekroppen afslutter funktionen efter første trin; det er `return`-sætningen efter løkken, der skal udføres.',
      },
    }),
    b.matrix({
      slug: 'recursion-vs-iteration',
      section: 'Recursion versus iteration',
      prompt: {
        en: 'Is each statement about recursion and iteration true or false?',
        da: 'Er hvert udsagn om rekursion og iteration sandt eller falsk?',
      },
      rows: [
        [
          { en: 'For a simple counter, a loop is often clearer than recursion.', da: 'Ved en simpel tæller er en løkke ofte tydeligere end rekursion.' },
          0,
        ],
        [
          { en: 'A loop creates one call-stack entry for every step.', da: 'En løkke opretter ét indslag på kaldstakken for hvert træk.' },
          1,
        ],
        [
          { en: 'Recursion is useful for nested structures such as trees and folders.', da: 'Rekursion er nyttig til indlejrede strukturer som træer og mapper.' },
          0,
        ],
        [
          { en: 'A recursive solution always uses less memory than a loop.', da: 'En rekursiv løsning bruger altid mindre hukommelse end en løkke.' },
          1,
        ],
      ],
      explanation: {
        en: 'A loop avoids one stack entry per step, which is why it is often clearer for a plain counter; recursion pays off for nested shapes.',
        da: 'En løkke undgår ét stakindslag pr. træk, og derfor er den ofte tydeligere ved en simpel tæller; rekursion betaler sig ved indlejrede former.',
      },
    }),

    // Stack limits
    retire(b.single({
      slug: 'stack-exhausted-message',
      section: 'Stack limits',
      prompt: {
        en: 'When recursion exhausts the call stack in Chrome, what error is typically reported?',
        da: 'Hvilken fejl rapporterer Chrome typisk, når rekursion bruger hele kaldstakken?',
      },
      options: [
        { en: 'RangeError: Maximum call stack size exceeded', da: 'RangeError: Maximum call stack size exceeded' },
        { en: 'RangeError: Invalid array length', da: 'RangeError: Invalid array length' },
        { en: 'TypeError: Cannot read properties of undefined (reading \'call\')', da: 'TypeError: Cannot read properties of undefined (reading \'call\')' },
        { en: 'SyntaxError: Unexpected end of input', da: 'SyntaxError: Unexpected end of input' },
      ],
      answer: 0,
      explanation: {
        en: 'Chrome commonly reports RangeError: Maximum call stack size exceeded when recursion exhausts the call stack.',
        da: 'Chrome rapporterer typisk RangeError: Maximum call stack size exceeded, når rekursion bruger hele kaldstakken.',
      },
    })),
    b.single({
      slug: 'missing-base-stack-trace',
      section: 'Stack limits',
      prompt: {
        en: 'What happens when this runs in Chrome?',
        da: 'Hvad sker der, når dette kører i Chrome?',
      },
      code: 'function countDown(n) {\n  console.log(n);\n  countDown(n - 1);\n}\ncountDown(3);',
      options: [
        { en: 'It logs 3, 2, 1, 0, -1, ... until the call stack is exhausted and Chrome throws RangeError: Maximum call stack size exceeded.', da: 'Den logger 3, 2, 1, 0, -1, ... indtil kaldstakken er brugt op, og Chrome kaster RangeError: Maximum call stack size exceeded.' },
        { en: 'It logs 3, 2, 1 and stops when n reaches 0.', da: 'Den logger 3, 2, 1 og stopper, når n når 0.' },
        { en: 'It throws a SyntaxError before logging anything.', da: 'Den kaster en SyntaxError, før den logger noget.' },
        { en: 'It logs 3, 2, 1, 0 and returns undefined.', da: 'Den logger 3, 2, 1, 0 og returnerer undefined.' },
      ],
      answer: 0,
      explanation: {
        en: 'There is no base case, so every call adds a frame and calls again with `n - 1`. The output keeps going below zero until the stack limit is hit; Chrome reports `RangeError: Maximum call stack size exceeded`.',
        da: 'Der er intet basistilfælde, så hvert kald tilføjer en frame og kalder igen med `n - 1`. Output fortsætter under nul, indtil stakgrænsen nås; Chrome rapporterer `RangeError: Maximum call stack size exceeded`.',
      },
    }),
    b.bug({
      slug: 'step-away-from-base',
      section: 'Stack limits',
      prompt: {
        en: '`sumTo(3)` should return `6`, but the call crashes with `"Maximum call stack size exceeded"`. Mark the line with the bug.',
        da: '`sumTo(3)` skal returnere `6`, men kaldet går ned med `"Maximum call stack size exceeded"`. Markér linjen med fejlen.',
      },
      code: 'function sumTo(number) {\n    if (number === 0) return 0;\n    return number + sumTo(number + 1);\n}\n\nconsole.log(sumTo(3));',
      line: 3,
      explanation: {
        en: 'The recursive call must move toward the base case; `number + 1` walks away from `0`, so the recursion never stops.',
        da: 'Det rekursive kald skal bevæge sig mod basistilfældet; `number + 1` går væk fra `0`, så rekursionen stopper aldrig.',
      },
    }),
    b.multi({
      slug: 'deep-data-strategies',
      section: 'Stack limits',
      prompt: {
        en: 'A recursive function must handle very deep or cyclic data. Which strategies help? Select all that apply.',
        da: 'En rekursiv funktion skal håndtere meget dybe eller cykliske data. Hvilke strategier hjælper? Vælg alle, der passer.',
      },
      options: [
        { en: 'Rewrite the work as a loop.', da: 'Omskriv arbejdet til en løkke.' },
        {
          en: 'Keep an explicit stack or queue in the code instead of recursive calls.',
          da: 'Brug en eksplicit stak eller kø i koden i stedet for rekursive kald.',
        },
        {
          en: 'Track visited objects when the data can be cyclic.',
          da: 'Registrér de besøgte objekter, når dataene kan være cykliske.',
        },
        {
          en: 'Rely on tail-call optimization in every JavaScript environment.',
          da: 'Stol på tail-call-optimering i alle JavaScript-miljøer.',
        },
        {
          en: 'Rely on the engine to grow the call stack automatically when it gets deep.',
          da: 'Regn med, at motoren automatisk udvider kaldstakken, når den bliver dyb.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Loops and explicit stacks or queues avoid deep call stacks, and cyclic data needs visited-object tracking. Tail-call optimization must not be relied on across environments, and engines do not grow the call stack on demand.',
        da: 'Løkker og eksplicitte stakke eller køer undgår dybe kaldstakke, og cykliske data kræver registrering af besøgte objekter. Tail-call-optimering må man ikke stole på på tværs af miljøer, og motorer udvider ikke kaldstakken efter behov.',
      },
    }),
    retire(b.matrix({
      slug: 'stack-limit-facts',
      section: 'Stack limits',
      prompt: {
        en: 'Is each statement about stack limits true or false?',
        da: 'Er hvert udsagn om stakgrænser sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A missing base case can exhaust the call stack.', da: 'Et manglende basistilfælde kan bruge kaldstakken op.' },
          0,
        ],
        [
          { en: 'Even valid but very deep recursion can exhaust the call stack.', da: 'Selv gyldig, men meget dyb rekursion kan bruge kaldstakken op.' },
          0,
        ],
        [
          { en: 'Tail-call optimization is guaranteed in every JavaScript environment.', da: 'Tail-call-optimering er garanteret i alle JavaScript-miljøer.' },
          1,
        ],
        [
          { en: 'Cyclic structures require tracking visited objects.', da: 'Cykliske strukturer kræver registrering af besøgte objekter.' },
          0,
        ],
      ],
      explanation: {
        en: 'Missing a base case or going too deep can exhaust the call stack. Do not assume tail-call optimization. When traversing cyclic data, remember visited objects so you do not follow a cycle forever.',
        da: 'Kaldstakken kan løbe tør, hvis rekursionen mangler et basistilfælde eller går for dybt. Regn ikke med tail-call-optimering. Hold styr på besøgte objekter, så du ikke følger den samme cyklus igen og igen.',
      },
    })),
  ],
};
