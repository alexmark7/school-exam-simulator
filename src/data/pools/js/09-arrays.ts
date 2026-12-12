import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.09-arrays';
const b = poolBuilder('web1', noteId, ['web1.js-functions']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Accessing and changing elements
    b.output({
      slug: 'read-and-change',
      section: 'Accessing and changing elements',
      code: 'const names = ["Alex", "Sam"];\nnames[1] = "Lee";\nconsole.log(names[0]);\nconsole.log(names.at(-1));\nconsole.log(names[5]);',
      options: ['Alex\nLee\nundefined', 'Alex\nSam\nundefined', 'Alex\nLee\nnull', 'Lee\nLee\nundefined'],
      answer: 0,
      explanation: {
        en: 'names[1] = "Lee" replaces the second element. at(-1) reads the last element, and reading index 5 beyond the end gives undefined, not an error.',
        da: 'names[1] = "Lee" erstatter det andet element. at(-1) læser det sidste element, og læser man indeks 5 forbi enden, får man undefined, ikke en fejl.',
      },
    }),
    b.typed({
      slug: 'read-last-element',
      section: 'Accessing and changing elements',
      prompt: {
        en: 'Write the expression that reads the last temperature from temperatures. You may use at() or an index.',
        da: 'Skriv udtrykket, der læser den sidste temperatur i temperatures. Du må bruge at() eller et indeks.',
      },
      code: 'const temperatures = [4, 11, 18];\nconst last = {{answer}};',
      expected: 'temperatures.at(-1)',
      alternatives: ['temperatures[temperatures.length - 1]'],
      codeCheck:
        'function lastOf(temperatures) {\n  const last = {{answer}};\n  if (last !== temperatures[temperatures.length - 1]) throw new Error("not the last temperature");\n  return last;\n}\nif (lastOf([4, 11, 18]) !== 18) throw new Error("three temperatures");\nif (lastOf([7]) !== 7) throw new Error("one temperature");',
      explanation: {
        en: 'at(-1) reads the last element; the index form uses length - 1. Reading past the end would give undefined.',
        da: 'at(-1) læser det sidste element; indeksformen bruger length - 1. Læser man forbi enden, får man undefined.',
      },
    }),
    b.single({
      slug: 'sparse-assignment-length',
      section: 'Accessing and changing elements',
      prompt: {
        en: 'The list is empty when the code runs. What is logged?',
        da: 'Listen er tom, når koden kører. Hvad bliver logget?',
      },
      code: 'const seats = [];\nseats[3] = "Alex";\nconsole.log(seats.length);',
      options: [
        { en: '4', da: '4' },
        { en: '1', da: '1' },
        { en: '0', da: '0' },
        { en: 'It throws an error', da: 'Den kaster en fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'Writing at index 3 of an empty array leaves indexes 0-2 as empty slots without assigned values, so the length becomes 4. When building a list, `push()` is the cleaner way to add.',
        da: 'Skriver man på indeks 3 i et tomt array, forbliver indeks 0-2 tomme pladser uden værdier, så længden bliver 4. Bygger man en liste, er `push()` den rette måde at tilføje på.',
      },
    }),

    // Adding and removing
    b.output({
      slug: 'push-unshift-pop-order',
      section: 'Adding and removing',
      code: 'const items = ["Book"];\nitems.push("Pen");\nitems.unshift("Bag");\nconsole.log(items.pop());\nconsole.log(items.join(", "));',
      options: ['Pen\nBag, Book', 'Book\nBag, Pen', 'Pen\nBag, Pen, Book', 'Bag\nBook, Pen'],
      answer: 0,
      explanation: {
        en: 'push() adds Pen at the end and unshift() adds Bag at the front, giving ["Bag", "Book", "Pen"]. pop() removes and returns the last value, Pen, leaving "Bag, Book".',
        da: 'push() tilføjer Pen bagerst og unshift() tilføjer Bag forrest, så der kommer ["Bag", "Book", "Pen"]. pop() fjerner og returnerer den sidste værdi, Pen, og der er tilbage "Bag, Book".',
      },
    }),
    b.match({
      slug: 'add-remove-returns',
      section: 'Adding and removing',
      prompt: {
        en: 'Match each method call to its job and return value on the array items.',
        da: 'Match hvert metodekald med dets opgave og returværdi på arrayet items.',
      },
      pairs: [
        [{ code: 'items.push("Pen")' }, { en: 'Adds at the end and returns the new length', da: 'Tilføjer bagerst og returnerer den nye længde' }],
        [{ code: 'items.pop()' }, { en: 'Removes the last value and returns it', da: 'Fjerner den sidste værdi og returnerer den' }],
        [{ code: 'items.unshift("Pen")' }, { en: 'Adds at the beginning and returns the new length', da: 'Tilføjer forrest og returnerer den nye længde' }],
        [{ code: 'items.shift()' }, { en: 'Removes the first value and returns it', da: 'Fjerner den første værdi og returnerer den' }],
      ],
      explanation: {
        en: 'push() and unshift() add a value and return the new length; pop() and shift() remove a value and return it, or undefined when the array is empty.',
        da: 'push() og unshift() tilføjer en værdi og returnerer den nye længde; pop() og shift() fjerner en værdi og returnerer den, eller undefined hvis arrayet er tomt.',
      },
    }),
    b.single({
      slug: 'queue-methods',
      section: 'Adding and removing',
      prompt: {
        en: 'A help desk serves the oldest ticket and adds new tickets to the back of `jobs`. Which two calls fit?',
        da: 'En helpdesk betjener den sag, der har ventet længst, og lægger nye sager bagerst i `jobs`. Hvilke to kald passer?',
      },
      options: [
        { en: 'jobs.shift() and jobs.push(job)', da: '`jobs.shift()` og `jobs.push(job)`' },
        { en: 'jobs.pop() and jobs.unshift(job)', da: '`jobs.pop()` og `jobs.unshift(job)`' },
        { en: 'jobs.shift() and jobs.unshift(job)', da: '`jobs.shift()` og `jobs.unshift(job)`' },
        { en: 'jobs.pop() and jobs.push(job)', da: '`jobs.pop()` og `jobs.push(job)`' },
      ],
      answer: 0,
      explanation: {
        en: '`shift()` takes the first job, the one that has waited longest, and `push()` adds to the end. `pop()` takes from the end and `unshift()` adds at the front.',
        da: '`shift()` tager den første sag, den der har ventet længst, og `push()` tilføjer bagerst. `pop()` tager fra bagenden, og `unshift()` tilføjer forrest.',
      },
    }),
    b.bug({
      slug: 'unshift-vs-push',
      section: 'Adding and removing',
      prompt: {
        en: 'The shopping list should get the newest item last, so it prints "Milk, Bread". The items come out in the wrong order. Mark the line with the bug.',
        da: 'Indkøbslisten skal have det nyeste element til sidst, så den udskriver "Milk, Bread". Elementerne kommer i forkert rækkefølge. Markér linjen med fejlen.',
      },
      code: 'const cart = ["Milk"];\ncart.unshift("Bread");\nconsole.log(cart.join(", "));',
      line: 2,
      explanation: {
        en: 'unshift() adds at the beginning, so Bread ends up first. To append at the end, use push().',
        da: 'unshift() tilføjer forrest i listen, så Bread kommer først. Skal der tilføjes bagerst, bruges push().',
      },
    }),

    // `slice()` and `splice()`
    b.output({
      slug: 'slice-vs-splice',
      section: '`slice()` and `splice()`',
      code: 'const values = [10, 20, 30, 40];\nconst part = values.slice(1, 3);\nconst removed = values.splice(1, 2, 99);\n\nconsole.log(part.join(", "));\nconsole.log(removed.join(", "));\nconsole.log(values.join(", "));',
      options: [
        '20, 30\n20, 30\n10, 99, 40',
        '20, 30, 40\n20, 30\n10, 99, 40',
        '20, 30\n\n10, 40',
        '20, 30\n20, 30\n10, 20, 30, 99, 40',
      ],
      answer: 0,
      explanation: {
        en: 'slice(1, 3) copies indexes 1 and 2 (the end index is excluded) and leaves values alone. splice(1, 2, 99) removes two elements at index 1 and inserts 99, so values becomes [10, 99, 40].',
        da: 'slice(1, 3) kopierer indeks 1 og 2 (slutindekset tæller ikke med) og ændrer ikke values. splice(1, 2, 99) fjerner to elementer fra indeks 1 og indsætter 99, så values bliver [10, 99, 40].',
      },
    }),
    b.single({
      slug: 'slice-end-excluded',
      section: '`slice()` and `splice()`',
      prompt: {
        en: 'What is part?',
        da: 'Hvad er part?',
      },
      code: 'const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];\nconst part = days.slice(1, 3);',
      options: [
        { en: '["Tue", "Wed"]', da: '["Tue", "Wed"]' },
        { en: '["Tue", "Wed", "Thu"]', da: '["Tue", "Wed", "Thu"]' },
        { en: '["Mon", "Tue"]', da: '["Mon", "Tue"]' },
        { en: '["Wed", "Thu"]', da: '["Wed", "Thu"]' },
      ],
      answer: 0,
      explanation: {
        en: 'slice(1, 3) copies from index 1 up to but not including index 3: Tue and Wed. slice() never changes days.',
        da: 'slice(1, 3) kopierer fra indeks 1 op til, men ikke med, indeks 3: Tue og Wed. slice() ændrer aldrig days.',
      },
    }),
    b.bug({
      slug: 'slice-does-not-remove',
      section: '`slice()` and `splice()`',
      prompt: {
        en: 'The code should remove the card at index 2 from hand, but the hand still has all four cards. Mark the line with the bug.',
        da: 'Koden skal fjerne kortet på indeks 2 fra hand, men der er stadig fire kort. Markér linjen med fejlen.',
      },
      code: 'const hand = ["2", "7", "K", "Q"];\nhand.slice(2, 3);\nconsole.log(hand.join(", "));',
      line: 2,
      explanation: {
        en: 'slice() returns a new array and leaves hand untouched, so the return value is thrown away. splice(2, 1) removes one element at index 2 in the array itself.',
        da: 'slice() returnerer et nyt array og efterlader hand uændret, så returværdien bliver kastet væk. splice(2, 1) fjerner ét element på indeks 2 i selve arrayet.',
      },
    }),

    // Iterating and transforming
    b.output({
      slug: 'map-filter-reduce',
      section: 'Iterating and transforming',
      code: 'const numbers = [1, 2, 3, 4];\nconst doubled = numbers.map((number) => number * 2);\nconst even = numbers.filter((number) => number % 2 === 0);\nconst total = numbers.reduce((sum, number) => sum + number, 0);\n\nconsole.log(doubled.join(", "));\nconsole.log(even.join(", "));\nconsole.log(total);',
      options: ['2, 4, 6, 8\n2, 4\n10', '1, 2, 3, 4\n2, 4\n10', '2, 4, 6, 8\n2, 4\n4', '2, 4, 6, 8\n1, 3\n10'],
      answer: 0,
      explanation: {
        en: 'map() doubles each value, filter() keeps 2 and 4, and reduce() adds all values onto the initial accumulator 0, giving 10.',
        da: 'map() fordobler hver værdi, filter() beholder 2 og 4, og reduce() lægger alle værdier sammen med startværdien 0, så der bliver 10.',
      },
    }),
    { ...b.multi({
      slug: 'iterating-facts',
      section: 'Iterating and transforming',
      prompt: {
        en: 'Which statements about looping over an array are true? Select all that apply.',
        da: 'Hvilke udsagn om at gennemløbe et array er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'forEach() returns undefined', da: 'forEach() returnerer undefined' },
        { en: 'A for...of loop can be stopped with break', da: 'En for...of-løkke kan stoppes med break' },
        { en: 'for...of gives you each value, not each index', da: 'for...of giver dig hver værdi, ikke hvert indeks' },
        { en: 'forEach() can be interrupted with break', da: 'forEach() kan afbrydes med break' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'forEach() calls a callback for each present element and returns undefined. The callback is a separate function, so break cannot stop forEach(). A for...of loop does support break.',
        da: 'forEach() kalder en callback for hvert element, der findes, og returnerer undefined. Callbacken er en separat funktion, så break kan ikke stoppe forEach(). I en for...of-løkke virker break.',
      },
    }), retired: true },
    b.multi({
      slug: 'iterating-facts.v2',
      section: 'Iterating and transforming',
      prompt: {
        en: 'Which statements about the code are true? Select all that apply.',
        da: 'Hvilke udsagn om koden er sande? Vælg alle, der passer.',
      },
      code: 'const values = [1, 2, 3];\nvalues.forEach((value) => {\n    if (value === 2) return;\n    console.log(value);\n});\nfor (const value of values) {\n    if (value === 2) break;\n    console.log(value);\n}',
      options: [
        { en: 'The forEach callback logs 1 and 3.', da: 'forEach-callbacken logger 1 og 3.' },
        { en: 'The return inside forEach stops the whole loop.', da: 'return inde i forEach stopper hele løkken.' },
        { en: 'The for...of loop logs only 1.', da: 'for...of-løkken logger kun 1.' },
        { en: 'forEach returns undefined.', da: 'forEach returnerer undefined.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'forEach calls the callback for every element. The return exits only the callback for 2, so 1 and 3 are logged. for...of is a loop statement, so break at 2 exits it after logging 1. forEach itself returns undefined.',
        da: 'forEach kalder callbacken for hvert element. return forlader kun callbacken for 2, så 1 og 3 logges. for...of er en løkke, så break ved 2 forlader den efter at have logget 1. forEach returnerer selv undefined.',
      },
    }),
    b.single({
      slug: 'reduce-empty-no-initial',
      section: 'Iterating and transforming',
      prompt: {
        en: 'What happens here?',
        da: 'Hvad sker der her?',
      },
      code: 'const total = [].reduce((sum, number) => sum + number);',
      options: [
        { en: 'It throws an error: no initial accumulator and an empty array', da: 'Den kaster en fejl: ingen startværdi og et tomt array' },
        { en: 'It gives 0', da: 'Den giver 0' },
        { en: 'It gives undefined', da: 'Den giver undefined' },
        { en: 'It gives an empty array', da: 'Den giver et tomt array' },
      ],
      answer: 0,
      explanation: {
        en: 'Without an initial value reduce() uses the first element as the accumulator, and an empty array has none, so it throws. Supply 0 as the second argument to handle empty arrays on purpose.',
        da: 'Uden startværdi bruger reduce() det første element som akkumulator, og et tomt array har ikke et, så den kaster en fejl. Giv 0 som andet argument for at håndtere tomme arrays med vilje.',
      },
    }),
    b.typed({
      slug: 'filter-greater-than',
      section: 'Iterating and transforming',
      prompt: {
        en: 'Use an arrow function with an expression body so big contains only numbers greater than 10. Name the parameter number.',
        da: 'Brug en arrow-funktion med et udtryk som funktionskrop, så big kun indeholder tal større end 10. Kald parameteren number.',
      },
      code: 'const numbers = [5, 12, 30, 8];\nconst big = numbers.filter({{answer}});',
      expected: 'number => number > 10',
      alternatives: ['(number) => number > 10'],
      codeCheck:
        'const numbers = [5, 12, 30, 8];\nconst big = numbers.filter({{answer}});\nif (big.join(",") !== "12,30") throw new Error("big must be 12 and 30, got " + big);\nif (numbers.length !== 4) throw new Error("filter must not change numbers");',
      explanation: {
        en: 'filter() keeps elements whose callback result is truthy. Here the callback returns true for 12 and 30. The original array is unchanged.',
        da: 'filter() beholder de elementer, hvor tilbagekaldsfunktionen giver en truthy værdi. Her returnerer tilbagekaldet true for 12 og 30. Det oprindelige array er uændret.',
      },
    }),

    // Searching and testing
    b.output({
      slug: 'search-trio',
      section: 'Searching and testing',
      code: 'const numbers = [3, 8, 12];\nconsole.log(numbers.includes(8));\nconsole.log(numbers.indexOf(12));\nconsole.log(numbers.find((number) => number > 10));\nconsole.log(numbers.every((number) => number > 0));',
      options: ['true\n2\n12\ntrue', 'true\n1\n12\ntrue', 'true\n2\n12\nfalse', 'false\n2\n12\ntrue'],
      answer: 0,
      explanation: {
        en: 'includes(8) returns true because 8 is present. indexOf(12) returns 2, and find() returns the first value over 10: 12. every() returns true because all the numbers are positive.',
        da: 'includes(8) giver true, fordi 8 findes. indexOf(12) giver 2, og find() giver den første værdi over 10: 12. every() giver true, fordi alle tallene er positive.',
      },
    }),
    b.single({
      slug: 'some-vs-every',
      section: 'Searching and testing',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const scores = [4, 8, 12];\nconsole.log(scores.some((score) => score > 10));\nconsole.log(scores.every((score) => score > 10));',
      options: [
        { en: 'true\nfalse', da: 'true\nfalse' },
        { en: 'false\ntrue', da: 'false\ntrue' },
        { en: 'true\ntrue', da: 'true\ntrue' },
        { en: 'false\nfalse', da: 'false\nfalse' },
      ],
      answer: 0,
      explanation: {
        en: 'some() is true when at least one value passes, and 12 does. every() is true only when all values pass; 4 and 8 do not, so it is false.',
        da: 'some() er sand, når mindst én værdi passer, og det gør 12. every() er kun sand, når alle værdier passer; 4 og 8 gør ikke, så den er falsk.',
      },
    }),
    b.single({
      slug: 'absent-value',
      section: 'Searching and testing',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const letters = ["a", "b"];\nconsole.log(letters.indexOf("z"), letters.find((letter) => letter === "z"));',
      options: [
        { en: '-1 undefined', da: '-1 undefined' },
        { en: '0 undefined', da: '0 undefined' },
        { en: '-1 null', da: '-1 null' },
        { en: 'null null', da: 'null null' },
      ],
      answer: 0,
      explanation: {
        en: 'When the value is absent, indexOf() returns -1 and find() returns undefined. Neither returns null or 0.',
        da: 'Når værdien ikke findes, returnerer indexOf() -1, og find() returnerer undefined. Ingen af dem returnerer null eller 0.',
      },
    }),
    b.single({
      slug: 'nan-includes',
      section: 'Searching and testing',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const readings = [NaN, 7];\nconsole.log(readings.indexOf(NaN), readings.includes(NaN));',
      options: [
        { en: '-1 true', da: '-1 true' },
        { en: '0 true', da: '0 true' },
        { en: '-1 false', da: '-1 false' },
        { en: '0 false', da: '0 false' },
      ],
      answer: 0,
      explanation: {
        en: 'indexOf() compares with ===, and NaN is not equal to anything, not even itself, so it reports -1. includes() is built to find NaN and returns true.',
        da: 'indexOf() sammenligner med ===, og NaN er ikke lig noget — heller ikke sig selv — så den rapporterer -1. includes() er bygget til at finde NaN og returnerer true.',
      },
    }),

    // Sorting and reversing
    b.output({
      slug: 'sort-strings',
      section: 'Sorting and reversing',
      code: 'const sizes = [9, 100, 25];\nsizes.sort();\nconsole.log(sizes.join(", "));',
      options: ['100, 25, 9', '9, 25, 100', '9, 100, 25', '25, 9, 100'],
      answer: 0,
      explanation: {
        en: 'Without a comparator sort() compares the values as strings: "100" < "25" < "9". Use sort((a, b) => a - b) to sort numbers by value.',
        da: 'Uden en sammenligningsfunktion sammenligner sort() værdierne som strenge: "100" < "25" < "9". Brug sort((a, b) => a - b) for at sortere tal efter værdi.',
      },
    }),
    b.typed({
      slug: 'numeric-comparator',
      section: 'Sorting and reversing',
      prompt: {
        en: 'Sort the scores in ascending order with an arrow function that returns a subtraction. Use a and b or x and y as the parameter names.',
        da: 'Sortér resultaterne i stigende rækkefølge med en arrow-funktion, der returnerer en subtraktion. Brug a og b eller x og y som parameternavne.',
      },
      code: 'const scores = [88, 7, 105];\nconst sorted = [...scores].sort({{answer}});',
      expected: '(a, b) => a - b',
      alternatives: ['(x, y) => x - y'],
      codeCheck:
        'const scores = [88, 7, 105];\nconst sorted = [...scores].sort({{answer}});\nif (sorted.join(",") !== "7,88,105") throw new Error("wrong order, got " + sorted);\nif (scores.join(",") !== "88,7,105") throw new Error("scores must keep its order");',
      explanation: {
        en: 'a - b is negative when a is the smaller value, so the smaller number comes first. The spread copy keeps scores in its original order, because sort() changes the array it is called on.',
        da: 'a - b er negativt, når a er den mindste værdi, så det mindste tal kommer først. Kopien med [...] bevarer rækkefølgen i scores, fordi sort() ændrer det array, den kaldes på.',
      },
    }),

    // Copying and identifying arrays
    b.matrix({
      slug: 'new-array-or-mutate',
      section: 'Copying and identifying arrays',
      prompt: {
        en: 'Which operations can change the original array? Classify each by what it can do, regardless of the array contents.',
        da: 'Hvilke operationer kan ændre det oprindelige array? Klassificér dem efter, hvad de kan gøre, uanset arrayets indhold.',
      },
      rows: [
        [{ en: '[...array]', da: '[...array]' }, 0],
        [{ en: 'array.slice(0, 2)', da: 'array.slice(0, 2)' }, 0],
        [{ en: 'array.splice(1, 1)', da: 'array.splice(1, 1)' }, 1],
        [{ en: 'array.sort()', da: 'array.sort()' }, 1],
        [{ en: 'array.reverse()', da: 'array.reverse()' }, 1],
      ],
      columns: [
        { en: 'Leaves the original unchanged', da: 'Lader det oprindelige array være' },
        { en: 'Changes the original', da: 'Ændrer det oprindelige array' },
      ],
      explanation: {
        en: 'Spread and slice() make new arrays. splice(), sort() and reverse() operate directly on the original. For example, sort() may leave the order unchanged if it is already sorted.',
        da: 'Spread og slice() laver nye arrays. splice(), sort() og reverse() arbejder direkte på det oprindelige array. For eksempel kan sort() bevare rækkefølgen, hvis arrayet allerede er sorteret.',
      },
    }),
    b.single({
      slug: 'shallow-copy-shared-object',
      section: 'Copying and identifying arrays',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const original = [{ points: 1 }];\nconst copy = [...original];\ncopy[0].points = 2;\nconsole.log(original[0].points);',
      options: [
        { en: '2', da: '2' },
        { en: '1', da: '1' },
        { en: 'undefined', da: 'undefined' },
        { en: 'It throws an error', da: 'Den kaster en fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'The spread makes a shallow copy: the two arrays are separate, but they share the same inner object, so the change shows through both.',
        da: 'Spread laver en overfladisk kopi: de to arrays er adskilt, men de deler det samme indre objekt, så ændringen ses gennem begge.',
      },
    }),
    b.single({
      slug: 'array-is-array',
      section: 'Copying and identifying arrays',
      prompt: {
        en: 'The function report(value) must say whether value is an array. Which check is correct?',
        da: 'Funktionen report(value) skal sige, om value er et array. Hvilken kontrol er rigtig?',
      },
      options: [
        { en: 'Array.isArray(value)', da: 'Array.isArray(value)' },
        { en: 'typeof value === "array"', da: 'typeof value === "array"' },
        { en: 'typeof value === "object"', da: 'typeof value === "object"' },
        { en: 'value.isArray()', da: 'value.isArray()' },
      ],
      answer: 0,
      explanation: {
        en: 'typeof [] is "object", so it cannot tell arrays from other objects. Array.isArray(value) is the check built for exactly this.',
        da: 'typeof [] er "object", så den kan ikke skelne arrays fra andre objekter. Array.isArray(value) er kontrollen, der er bygget netop til det.',
      },
    }),
  ],
};
