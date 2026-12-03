import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import type { T } from '../../pools/types';
import { revisedTemplate, template } from '../template';

interface BuiltQuestion {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  code: string;
}

/* ------------------------------------------------------------------ */
/* Note 06: JavaScript equality                                        */
/* ------------------------------------------------------------------ */

interface EqualityCase {
  code: string;
  result: boolean;
  reason: T;
}

const looseEqualityCases: Array<(rng: Rng, revised: boolean) => EqualityCase> = [
  (rng) => {
    const n = 2 + rng.int(8);
    return {
      code: `console.log(${n} == "${n}");`,
      result: true,
      reason: {
        en: `the number ${n} and the string "${n}" both convert to the number ${n}`,
        da: `tallet ${n} og strengen "${n}" bliver begge konverteret til tallet ${n}`,
      },
    };
  },
  (rng) => {
    const n = 2 + rng.int(7);
    const other = n + 1 + rng.int(9 - n);
    return {
      code: `console.log(${n} == "${other}");`,
      result: false,
      reason: {
        en: `the string "${other}" converts to ${other}, which is not equal to ${n}`,
        da: `strengen "${other}" bliver konverteret til ${other}, som ikke er lig med ${n}`,
      },
    };
  },
  () => ({
    code: 'console.log(null == undefined);',
    result: true,
    reason: {
      en: 'null and undefined are treated as equal to each other under loose equality',
      da: 'null og undefined betragtes som ens under løs lighed',
    },
  }),
  () => ({
    code: 'console.log(null == 0);',
    result: false,
    reason: {
      en: 'null is not converted to the number 0, so it does not equal 0',
      da: 'null bliver ikke konverteret til tallet 0 og er derfor ikke lig med 0',
    },
  }),
  () => ({
    code: 'console.log(undefined == 0);',
    result: false,
    reason: {
      en: 'undefined is not converted to 0, so it does not equal 0',
      da: 'undefined bliver ikke konverteret til 0 og er derfor ikke lig med 0',
    },
  }),
  () => ({
    code: 'console.log(0 == false);',
    result: true,
    reason: {
      en: 'false converts to the number 0',
      da: 'false bliver konverteret til tallet 0',
    },
  }),
  () => ({
    code: 'console.log(1 == true);',
    result: true,
    reason: {
      en: 'true converts to the number 1',
      da: 'true bliver konverteret til tallet 1',
    },
  }),
  () => ({
    code: 'console.log(2 == true);',
    result: false,
    reason: {
      en: 'true converts to 1, not 2',
      da: 'true bliver konverteret til 1, ikke 2',
    },
  }),
  () => ({
    code: 'console.log("" == 0);',
    result: true,
    reason: {
      en: 'the empty string converts to the number 0',
      da: 'den tomme streng bliver konverteret til tallet 0',
    },
  }),
  () => ({
    code: 'console.log("0" == false);',
    result: true,
    reason: {
      en: 'the string "0" and false both convert to the number 0',
      da: 'strengen "0" og false bliver begge konverteret til tallet 0',
    },
  }),
  () => ({
    code: 'console.log(0 == -0);',
    result: true,
    reason: {
      en: '0 and -0 are the same number under loose equality',
      da: '0 og -0 er det samme tal under løs lighed',
    },
  }),
  () => ({
    code: 'console.log("20" == 20);',
    result: true,
    reason: {
      en: 'the string "20" converts to the number 20',
      da: 'strengen "20" bliver konverteret til tallet 20',
    },
  }),
  (_rng, revised) => ({
    code: 'console.log(null == false);',
    result: false,
    reason: {
      en: revised ? 'null is not equal to false' : 'null is only loosely equal to undefined, not to false or 0',
      da: revised ? 'null er ikke lig med false' : 'null er kun løst lig med undefined, ikke med false eller 0',
    },
  }),
  () => ({
    code: `const first = { name: "Alex" };
const second = { name: "Alex" };
console.log(first == second);`,
    result: false,
    reason: {
      en: 'the two objects have the same contents but different identities',
      da: 'de to objekter har samme indhold, men forskellig identitet',
    },
  }),
  () => ({
    code: 'console.log(NaN == NaN);',
    result: false,
    reason: {
      en: 'NaN is not equal to any value, not even itself',
      da: 'NaN er ikke lig med nogen værdi, heller ikke sig selv',
    },
  }),
];

function buildEquality(rng: Rng, revised: boolean): BuiltQuestion {
  const cases = rng
    .shuffle(looseEqualityCases)
    .slice(0, 3)
    .map((make) => make(rng, revised));
  const results = cases.map(({ result }) => String(result));
  const answer = results.join('\n');
  const distractors = results.map((_, index) => {
    const flipped = [...results];
    flipped[index] = flipped[index] === 'true' ? 'false' : 'true';
    return flipped.join('\n');
  });
  const [first, second, third] = cases;
  return {
    prompt: {
      en: revised ? 'What is logged by each comparison using ==?' : 'What is logged? Each line uses loose equality (`==`).',
      da: revised ? 'Hvad udskriver hver sammenligning med ==?' : 'Hvad bliver logget? Hver linje bruger løs lighed (`==`).',
    },
    explanation: {
      en: `${revised ? 'The == operator converts values only in certain type combinations' : 'Loose equality converts the values before comparing them'}: ${first.reason.en}; ${second.reason.en}; and ${third.reason.en}.`,
      da: `${revised ? 'Operatoren == konverterer kun værdier ved bestemte kombinationer af typer' : 'Løs lighed konverterer værdierne, før de sammenlignes'}: ${first.reason.da}; ${second.reason.da} og ${third.reason.da}.`,
    },
    answer,
    distractors,
    code: cases.map(({ code }) => code).join('\n'),
  };
}

/* ------------------------------------------------------------------ */
/* Note 05: typeof                                                     */
/* ------------------------------------------------------------------ */

interface TypeofCase {
  code: string;
  type: string;
  wrong: string[];
  reason: T;
}

const typeofCases: Array<(rng: Rng) => TypeofCase> = [
  () => ({
    code: 'console.log(typeof null);',
    type: 'object',
    wrong: ['null', 'Object'],
    reason: {
      en: 'typeof null is "object" because of a historical exception',
      da: 'typeof null er "object" på grund af en historisk undtagelse',
    },
  }),
  (rng) => {
    const first = 1 + rng.int(8);
    const second = first + 1 + rng.int(3);
    return {
      code: `console.log(typeof [${first}, ${second}]);`,
      type: 'object',
      wrong: ['array', 'Array'],
      reason: {
        en: 'an array is an object, so typeof reports "object"',
        da: 'et array er et objekt, så typeof giver "object"',
      },
    };
  },
  (rng) => {
    const n = 1 + rng.int(9);
    return {
      code: `console.log(typeof (() => ${n}));`,
      type: 'function',
      wrong: ['object', 'arrow'],
      reason: {
        en: 'a function reports "function", even though functions are also objects',
        da: 'en funktion giver "function", selv om funktioner også er objekter',
      },
    };
  },
  () => ({
    code: 'console.log(typeof NaN);',
    type: 'number',
    wrong: ['NaN', 'nan'],
    reason: {
      en: 'NaN is a numeric value, so its type is "number"',
      da: 'NaN er en numerisk værdi, så dens type er "number"',
    },
  }),
  () => ({
    code: 'console.log(typeof undefined);',
    type: 'undefined',
    wrong: ['null', 'Undefined'],
    reason: {
      en: 'undefined has its own type, "undefined"',
      da: 'undefined har sin egen type, "undefined"',
    },
  }),
  (rng) => {
    const word = rng.pick(['Alex', 'Sam', 'Lee', 'hello', 'exam']);
    return {
      code: `console.log(typeof "${word}");`,
      type: 'string',
      wrong: ['String', 'text'],
      reason: {
        en: 'a string literal reports "string"',
        da: 'en streng-literal giver "string"',
      },
    };
  },
  (rng) => {
    const n = 1 + rng.int(99);
    return {
      code: `console.log(typeof ${n});`,
      type: 'number',
      wrong: ['Number', 'integer'],
      reason: {
        en: 'a numeric literal reports "number"',
        da: 'et tal-literal giver "number"',
      },
    };
  },
  (rng) => {
    const first = 1 + rng.int(9);
    const second = 1 + rng.int(9);
    return {
      code: `console.log(typeof (${first} > ${second}));`,
      type: 'boolean',
      wrong: ['Boolean', 'bool'],
      reason: {
        en: 'a comparison produces a boolean, so typeof reports "boolean"',
        da: 'en sammenligning giver en boolean, så typeof giver "boolean"',
      },
    };
  },
  (rng) => {
    const n = 1 + rng.int(9);
    return {
      code: `console.log(typeof ${n}n);`,
      type: 'bigint',
      wrong: ['number', 'BigInt'],
      reason: {
        en: 'a bigint literal reports "bigint", not "number"',
        da: 'et bigint-literal giver "bigint", ikke "number"',
      },
    };
  },
  (rng) => {
    const word = rng.pick(['id', 'key', 'tag']);
    return {
      code: `console.log(typeof Symbol("${word}"));`,
      type: 'symbol',
      wrong: ['string', 'Symbol'],
      reason: {
        en: 'a symbol reports "symbol"',
        da: 'et symbol giver "symbol"',
      },
    };
  },
  (rng) => {
    const word = rng.pick(['Alex', 'Sam', 'Lee']);
    return {
      code: `console.log(typeof { name: "${word}" });`,
      type: 'object',
      wrong: ['json', 'Object'],
      reason: {
        en: 'an object literal reports "object"',
        da: 'et objekt-literal giver "object"',
      },
    };
  },
  () => ({
    code: 'console.log(typeof new Date());',
    type: 'object',
    wrong: ['date', 'Date'],
    reason: {
      en: 'a Date instance is an object',
      da: 'en Date-instans er et objekt',
    },
  }),
];

function buildTypeof(rng: Rng, revised: boolean): BuiltQuestion {
  const cases = rng
    .shuffle(typeofCases)
    .slice(0, 3)
    .map((make) => make(rng));
  const types = cases.map(({ type }) => type);
  const answer = types.join('\n');
  const distractors = cases.map(({ wrong }, index) => {
    const changed = [...types];
    changed[index] = rng.pick(wrong);
    return changed.join('\n');
  });
  const [first, second, third] = cases;
  const reasonDa = `${first.reason.da}; ${second.reason.da} og ${third.reason.da}`;
  return {
    prompt: {
      en: 'What is logged? Each line prints the result of a `typeof` check.',
      da: 'Hvad bliver logget? Hver linje udskriver resultatet af et `typeof`-tjek.',
    },
    explanation: {
      en: `The three typeof checks behave as follows: ${first.reason.en}; ${second.reason.en}; and ${third.reason.en}.`,
      da: `De tre typeof-tjek opfører sig sådan: ${revised ? reasonDa.replaceAll('-literal', 'literal') : reasonDa}.`,
    },
    answer,
    distractors,
    code: cases.map(({ code }) => code).join('\n'),
  };
}

/* ------------------------------------------------------------------ */
/* Note 09: array methods                                              */
/* ------------------------------------------------------------------ */

function takeDistinct<T>(rng: Rng, items: readonly T[], count: number): T[] {
  return rng.shuffle(items).slice(0, count);
}

function mixedParityValues(rng: Rng): number[] {
  const evens = takeDistinct(rng, [2, 4, 6, 8, 10, 12], 2 + rng.int(2));
  const odds = takeDistinct(rng, [1, 3, 5, 7, 9, 11], 2 + rng.int(2));
  return rng.shuffle([...evens, ...odds]);
}

function buildMapFilterReduce(rng: Rng): BuiltQuestion {
  const values = mixedParityValues(rng);
  const arrayName = rng.pick(['numbers', 'values', 'scores', 'items']);
  const itemName = rng.pick(['value', 'item', 'number']);
  const factor = 2 + rng.int(3);
  const useMultiply = rng.int(2) === 0;
  const keepEven = rng.int(2) === 0;
  const init = rng.pick([0, 5, 10]);
  const op = useMultiply ? '*' : '+';
  const predicate = keepEven ? '===' : '!==';
  const keptName = keepEven ? 'even' : 'odd';
  const mapped = values.map((value) => (useMultiply ? value * factor : value + factor));
  const kept = values.filter((value) => (keepEven ? value % 2 === 0 : value % 2 !== 0));
  const other = values.filter((value) => (keepEven ? value % 2 !== 0 : value % 2 === 0));
  const total = values.reduce((sum, value) => sum + value, init);
  const mappedTotal = mapped.reduce((sum, value) => sum + value, init);
  const code = `const ${arrayName} = [${values.join(', ')}];
const mapped = ${arrayName}.map((${itemName}) => ${itemName} ${op} ${factor});
const ${keptName} = ${arrayName}.filter((${itemName}) => ${itemName} % 2 ${predicate} 0);
const total = ${arrayName}.reduce((sum, ${itemName}) => sum + ${itemName}, ${init});
console.log(mapped.join(", "));
console.log(${keptName}.join(", "));
console.log(total);`;
  return {
    prompt: {
      en: 'What is logged? The code uses `map`, `filter`, and `reduce`.',
      da: 'Hvad bliver logget? Koden bruger `map`, `filter` og `reduce`.',
    },
    explanation: {
      en: `map builds a new array and leaves the original unchanged; filter keeps only the ${keepEven ? 'even' : 'odd'} values; and reduce adds the original values starting from ${init}. The first line therefore shows the transformed values, not the original array.`,
      da: `map bygger et nyt array og lader det oprindelige være; filter beholder kun de ${keepEven ? 'lige' : 'ulige'} værdier; og reduce lægger de oprindelige værdier sammen med ${init} som startværdi. Den første linje viser derfor de transformerede værdier, ikke det oprindelige array.`,
    },
    answer: `${mapped.join(', ')}\n${kept.join(', ')}\n${total}`,
    distractors: [
      `${values.join(', ')}\n${kept.join(', ')}\n${total}`,
      `${mapped.join(', ')}\n${other.join(', ')}\n${total}`,
      `${mapped.join(', ')}\n${kept.join(', ')}\n${mappedTotal}`,
    ],
    code,
  };
}

function buildFilterMap(rng: Rng): BuiltQuestion {
  const values = mixedParityValues(rng);
  const sorted = [...values].sort((left, right) => left - right);
  const threshold = sorted[1];
  const arrayName = rng.pick(['prices', 'values', 'numbers', 'scores']);
  const itemName = rng.pick(['value', 'item', 'number']);
  const picked = values.filter((value) => value > threshold);
  const pickedWithThreshold = values.filter((value) => value >= threshold);
  const mapped = picked.map((value) => value * 2);
  const mappedWithThreshold = pickedWithThreshold.map((value) => value * 2);
  const total = values.reduce((sum, value) => sum + value, 0);
  const pickedTotal = picked.reduce((sum, value) => sum + value, 0);
  const mappedTotal = mapped.reduce((sum, value) => sum + value, 0);
  const reduceDistractor = mappedTotal !== total ? mappedTotal : pickedTotal;
  const code = `const ${arrayName} = [${values.join(', ')}];
const picked = ${arrayName}.filter((${itemName}) => ${itemName} > ${threshold}).map((${itemName}) => ${itemName} * 2);
console.log(picked.join(", "));
console.log(${arrayName}.reduce((sum, ${itemName}) => sum + ${itemName}, 0));
console.log(picked.length);`;
  return {
    prompt: {
      en: 'What is logged? The code filters the array, doubles the kept values, and reduces the original array.',
      da: 'Hvad bliver logget? Koden filtrerer arrayet, fordobler de beholdte værdier og kører reduce på det oprindelige array.',
    },
    explanation: {
      en: `filter keeps only values strictly greater than ${threshold}, map doubles those values, and reduce adds the whole original array. The first line shows the doubled selected values, and the last line counts them.`,
      da: `filter beholder kun værdier, der er strengt større end ${threshold}, map fordobler dem, og reduce lægger hele det oprindelige array sammen. Den første linje viser de fordoblede udvalgte værdier, og den sidste linje tæller dem.`,
    },
    answer: `${mapped.join(', ')}\n${total}\n${picked.length}`,
    distractors: [
      `${mappedWithThreshold.join(', ')}\n${total}\n${pickedWithThreshold.length}`,
      `${mapped.join(', ')}\n${reduceDistractor}\n${picked.length}`,
      `${mapped.join(', ')}\n${total}\n${values.length}`,
    ],
    code,
  };
}

function buildArrayMethods(rng: Rng): BuiltQuestion {
  return rng.int(2) === 0 ? buildMapFilterReduce(rng) : buildFilterMap(rng);
}

/* ------------------------------------------------------------------ */
/* Note 12: scope and hoisting                                         */
/* ------------------------------------------------------------------ */

function twoNames(rng: Rng, names: readonly string[]): [string, string] {
  const [first, second] = rng.shuffle(names);
  return [first, second];
}

function buildVarAndTdz(rng: Rng, revised: boolean): BuiltQuestion {
  const [outer, inner] = twoNames(rng, ['count', 'total', 'score', 'amount', 'level', 'points']);
  const outerValue = 1 + rng.int(9);
  const innerValue = 10 + rng.int(90);
  return {
    prompt: {
      en: 'What is logged? One declaration is read before its assignment, and another is read inside its temporal dead zone.',
      da: revised
        ? 'Hvad bliver logget? Den ene variabel læses før sin tildeling. Den anden læses, før dens let-binding er initialiseret.'
        : 'Hvad bliver logget? En erklæring læses før sin tildeling, og en anden læses i TDZ.',
    },
    explanation: {
      en: `A var binding exists with the value undefined before its assignment runs, so the first line logs undefined. The let binding stays in the temporal dead zone until its declaration, so reading ${inner} throws a ReferenceError, and the catch logs the error name.`,
      da: revised
        ? `var-bindingen er initialiseret til undefined, før tildelingen kører. let-bindingen ligger i sin midlertidige døde zone (TDZ), indtil deklarationen køres. Læsning af ${inner} kaster ReferenceError, og catch udskriver fejlens navn.`
        : `En var-binding findes med værdien undefined, før dens tildeling kører, så den første linje logger undefined. let-bindingen ligger i TDZ, indtil dens erklæring nås, så læsningen af ${inner} kaster en ReferenceError, og catch logger fejlens navn.`,
    },
    answer: 'undefined\nReferenceError',
    distractors: [
      `${outerValue}\nReferenceError`,
      `undefined\n${innerValue}`,
      'undefined\nTypeError',
    ],
    code: `console.log(${outer});
var ${outer} = ${outerValue};
try {
    console.log(${inner});
    let ${inner} = ${innerValue};
} catch (error) {
    console.log(error.name);
}`,
  };
}

function buildFunctionHoist(rng: Rng, revised: boolean): BuiltQuestion {
  const fn = rng.pick(['double', 'triple', 'scale', 'multiply']);
  const n = 2 + rng.int(8);
  const factor = 3 + rng.int(3);
  const result = n * factor;
  return {
    prompt: {
      en: 'What is logged? The function is called before its declaration appears in the code.',
      da: 'Hvad bliver logget? Funktionen kaldes, før dens erklæring står i koden.',
    },
    explanation: {
      en: `Function declarations are hoisted, so ${fn} can be called before its declaration. It returns ${n} * ${factor} = ${result}.`,
      da: revised
        ? `Funktionsbindingen initialiseres, før koden kører. Derfor kan ${fn} kaldes, før dens deklaration står i koden. Den returnerer ${n} * ${factor} = ${result}.`
        : `Funktionserklæringer bliver løftet op, så ${fn} kan kaldes, før dens erklæring står i koden. Den returnerer ${n} * ${factor} = ${result}.`,
    },
    answer: String(result),
    distractors: [String(n + factor), String(result + factor), 'ReferenceError'],
    code: `console.log(${fn}(${n}));

function ${fn}(value) {
    return value * ${factor};
}`,
  };
}

function buildVarPlusFunction(rng: Rng, revised: boolean): BuiltQuestion {
  const fn = rng.pick(['compute', 'calculate', 'getTotal', 'makeValue']);
  const variable = rng.pick(['count', 'total', 'score', 'amount', 'level']);
  const n = 1 + rng.int(9);
  return {
    prompt: {
      en: 'What is logged? The function runs before the `var` assignment.',
      da: 'Hvad bliver logget? Funktionen kører før `var`-tildelingen.',
    },
    explanation: {
      en: `The function declaration is hoisted, so ${fn} runs before the var assignment. The var binding ${variable} also exists early, but its value is undefined, and undefined + ${n} is NaN.`,
      da: revised
        ? `Funktionsbindingen er initialiseret før kaldet til ${fn}. var-bindingen ${variable} er på det tidspunkt initialiseret til undefined, så undefined + ${n} giver NaN.`
        : `Funktionserklæringen bliver løftet op, så ${fn} kører før var-tildelingen. var-bindingen ${variable} findes også tidligt, men dens værdi er undefined, og undefined + ${n} er NaN.`,
    },
    answer: 'NaN',
    distractors: [String(n * 2), 'ReferenceError', String(n)],
    code: `console.log(${fn}());
var ${variable} = ${n};

function ${fn}() {
    return ${variable} + ${n};
}`,
  };
}

function buildTypeofTdz(rng: Rng, revised: boolean): BuiltQuestion {
  const variable = rng.pick(['count', 'total', 'score', 'amount', 'level']);
  const n = 1 + rng.int(9);
  return {
    prompt: {
      en: 'What is logged? The `let` binding is read before its declaration.',
      da: 'Hvad bliver logget? `let`-bindingen læses før sin erklæring.',
    },
    explanation: {
      en: `The let binding is in the temporal dead zone before its declaration, so even typeof ${variable} throws a ReferenceError. The catch block logs the error's name.`,
      da: revised
        ? `let-bindingen er i sin midlertidige døde zone (TDZ), indtil deklarationen køres. Selv typeof ${variable} kaster derfor ReferenceError. catch-blokken udskriver fejlens navn.`
        : `let-bindingen er i TDZ, indtil dens erklæring køres, så selv typeof ${variable} kaster en ReferenceError. catch-blokken logger fejlens navn.`,
    },
    answer: 'ReferenceError',
    distractors: ['undefined', 'number', 'TypeError'],
    code: `try {
    console.log(typeof ${variable});
    let ${variable} = ${n};
} catch (error) {
    console.log(error.name);
}`,
  };
}

const scopeBuilders: Array<(rng: Rng, revised: boolean) => BuiltQuestion> = [
  buildVarAndTdz,
  buildFunctionHoist,
  buildVarPlusFunction,
  buildTypeofTdz,
];

/* ------------------------------------------------------------------ */

export const generators: QuestionGenerator[] = [
  ...revisedTemplate(
    'js-equality',
    'web.js.06-equality',
    'Loose equality: `==` and `!=`',
    'javascript',
    buildEquality,
  ),
  ...revisedTemplate('typeof', 'web.js.05-data-types', '`typeof`', 'javascript', buildTypeof),
  template(
    'array-methods',
    'web.js.09-arrays',
    'Iterating and transforming',
    'javascript',
    buildArrayMethods,
  ),
  ...revisedTemplate(
    'scope-hoist',
    'web.js.12-scope',
    'Hoisting and the temporal dead zone',
    'javascript',
    (rng, revised) => rng.pick(scopeBuilders)(rng, revised),
  ),
];
