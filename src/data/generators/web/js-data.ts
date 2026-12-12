// Template families for the WEB1 JavaScript notes: string methods (note 14),
// Math rounding (15), regular expressions (19) and JSON round-trips (20).
// Every family shows a small Node module and predicts its exact stdout.
import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import type { T } from '../../pools/types';
import { revisedTemplate, template } from '../template';

/** Output-prediction prompt, shared by the Node families in this file. */
const WHAT_IS_LOGGED: T = { en: 'What is logged?', da: 'Hvad bliver logget?' };

const between = (min: number, maxInclusive: number, rng: Rng): number =>
  min + rng.int(maxInclusive - min + 1);

/**
 * Re-draws until the answer and all three distractors are distinct, so every
 * seed shows four different options. Collisions are rare (repeated letters in
 * the picked word), and the draw sequence stays deterministic.
 */
const withDistinctOptions = <V extends { answer: string; distractors: string[] }>(draw: () => V): V => {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const variant = draw();
    if (new Set([variant.answer, ...variant.distractors]).size === 4) return variant;
  }
  return draw();
};

/* ------------------------------------------------------------------ */
/* Note 14: `slice()` and `substring()`                                */
/* ------------------------------------------------------------------ */

interface StringVariant {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  code: string;
}

const STRING_WORDS = [
  'JavaScript', 'Clipboard', 'Framework', 'Waterfall', 'Rendering',
  'Iteration', 'Prototype', 'Keyboard', 'Sunflower', 'Chapters',
];

type StringBuilder = (word: string, rng: Rng, revised: boolean) => StringVariant;

// slice(a, b): the end index itself is excluded.
const sliceRange: StringBuilder = (word, rng) => {
  const start = between(1, Math.min(4, word.length - 4), rng);
  const end = between(start + 3, word.length - 1, rng);
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `slice(${start}, ${end}) copies from index ${start} up to, but not including, index ${end}; the end index itself is left out.`,
      da: `slice(${start}, ${end}) kopierer fra indeks ${start} til, men ikke med, indeks ${end}; slutindekset selv kommer ikke med.`,
    },
    answer: word.slice(start, end),
    distractors: [
      word.slice(start, end + 1),
      word.slice(start + 1, end),
      word.slice(start, end - 1),
    ],
    code: `const text = "${word}";\nconsole.log(text.slice(${start}, ${end}));`,
  };
};

// slice(-k): a negative index counts from the end of the string.
const sliceFromEnd: StringBuilder = (word, rng) => {
  const len = word.length;
  // Values where a distractor would coincide with the answer are left out.
  const excluded = new Set([len / 2, (len + 1) / 2].filter((k) => Number.isInteger(k)));
  const choices: number[] = [];
  for (let k = 3; k <= len - 3; k += 1) {
    if (!excluded.has(k)) choices.push(k);
  }
  const k = rng.pick(choices);
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `A negative index counts from the end of the string, so slice(-${k}) copies the last ${k} characters.`,
      da: `Et negativt indeks tælles fra strengens slutning, så slice(-${k}) kopierer de sidste ${k} tegn.`,
    },
    answer: word.slice(len - k),
    distractors: [
      word.slice(0, k),
      word.slice(0, len - k),
      word.slice(len - k + 1),
    ],
    code: `const text = "${word}";\nconsole.log(text.slice(-${k}));`,
  };
};

// substring(a, b) with start > end: the arguments are swapped.
const substringSwap: StringBuilder = (word, rng) => {
  const len = word.length;
  const start = between(3, len - 2, rng);
  const end = between(1, Math.min(start - 2, len - start - 1), rng);
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `substring() swaps its arguments when the start is larger than the end, so substring(${start}, ${end}) copies the same characters as substring(${end}, ${start}).`,
      da: `substring() bytter om på sine argumenter, når start er større end slut, så substring(${start}, ${end}) kopierer de samme tegn som substring(${end}, ${start}).`,
    },
    answer: word.slice(end, start),
    distractors: [
      word.slice(end, start + 1),
      word.slice(start),
      word.slice(start, start + end),
    ],
    code: `const text = "${word}";\nconsole.log(text.substring(${start}, ${end}));`,
  };
};

// substring(a, -k): a negative end index is treated as 0.
const substringNegativeEnd: StringBuilder = (word, rng, revised) => {
  const len = word.length;
  const k = between(2, 3, rng);
  const start = between(2, len - k - 1, rng);
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: revised
        ? `substring(${start}, -${k}) treats the negative end as 0, then swaps the bounds. It copies from index 0 up to, but excluding, index ${start}. slice() instead counts negative indexes from the end.`
        : `substring() treats a negative index as 0, so substring(${start}, -${k}) copies from the start up to index ${start}. With slice(), -${k} would count from the end, which is the tempting option.`,
      da: revised
        ? `substring(${start}, -${k}) erstatter det negative slutindeks med 0 og bytter derefter om på start og slut. Den kopierer fra indeks 0 op til, men uden, indeks ${start}. slice() tæller derimod negative indekser fra slutningen.`
        : `substring() behandler et negativt indeks som 0, så substring(${start}, -${k}) kopierer fra starten og op til indeks ${start}. Med slice() ville -${k} blive talt fra slutningen, hvilket er det fristende svar.`,
    },
    answer: word.slice(0, start),
    distractors: [
      word.slice(start, len - k),
      word.slice(0, start + 1),
      word.slice(len - k),
    ],
    code: `const text = "${word}";\nconsole.log(text.substring(${start}, -${k}));`,
  };
};

const stringBuilders: StringBuilder[] = [
  sliceRange, sliceFromEnd, substringSwap, substringNegativeEnd,
];

/* ------------------------------------------------------------------ */
/* Note 15: `Math` methods                                             */
/* ------------------------------------------------------------------ */

const ROUND_METHODS = ['round', 'floor', 'ceil', 'trunc'] as const;
type RoundMethod = (typeof ROUND_METHODS)[number];

const MATH_FRACS = ['26', '50', '49', '51', '08', '63', '75', '99', '04', '40', '60', '95'];
const SQUARES = [16, 36, 64, 100, 144];

interface MathValue {
  /** The value exactly as it is written in the code. */
  text: string;
  value: number;
}

interface MathVariant {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  code: string;
}

const mathValue = (rng: Rng, negative: boolean): MathValue => {
  const whole = 1 + rng.int(9);
  const text = `${negative ? '-' : ''}${whole}.${rng.pick(MATH_FRACS)}`;
  return { text, value: Number(text) };
};

/** `Math.round` semantics computed here: nearest integer, .5 ties toward +Infinity. */
const roundHalfUp = (value: number): number => Math.floor(value + 0.5);

const applyRounding = (method: RoundMethod, value: number): number => {
  switch (method) {
    case 'round':
      return roundHalfUp(value);
    case 'floor':
      return Math.floor(value);
    case 'ceil':
      return Math.ceil(value);
    case 'trunc':
      return Math.trunc(value);
  }
};

const METHOD_SENTENCES: Record<RoundMethod, (value: string, result: number, revised: boolean, explainValue: boolean) => T> = {
  round: (value, result, _revised, explainValue) => {
    if (!explainValue) {
      return {
        en: `Math.round(${value}) rounds to the nearest integer, and a .5 tie goes toward positive infinity, so it gives ${result}.`,
        da: `Math.round(${value}) runder til det nærmeste heltal, og præcis .5 runder op mod positiv uendelig, så resultatet er ${result}.`,
      };
    }
    if (Number.isInteger(Number(value) - 0.5)) {
      return {
        en: `Math.round(${value}) gives ${result}. The value is halfway between two integers, so Math.round() chooses the greater one.`,
        da: `Math.round(${value}) giver ${result}. Værdien ligger præcis mellem to heltal, så Math.round() vælger det største.`,
      };
    }
    return {
      en: `Math.round(${value}) gives ${result} because ${result} is the nearest integer.`,
      da: `Math.round(${value}) giver ${result}, fordi ${result} er det nærmeste heltal.`,
    };
  },
  floor: (value, result, revised) => ({
    en: revised ? `Math.floor(${value}) gives ${result}, the greatest integer at most ${value}.` : `Math.floor(${value}) rounds down to the integer below, so it gives ${result}.`,
    da: revised ? `Math.floor(${value}) giver ${result}, det største heltal, som højst er ${value}.` : `Math.floor(${value}) runder altid ned til heltallet under, så resultatet er ${result}.`,
  }),
  ceil: (value, result, revised) => ({
    en: revised ? `Math.ceil(${value}) gives ${result}, the smallest integer at least ${value}.` : `Math.ceil(${value}) rounds up to the integer above, so it gives ${result}.`,
    da: revised ? `Math.ceil(${value}) giver ${result}, det mindste heltal, som mindst er ${value}.` : `Math.ceil(${value}) runder altid op til heltallet over, så resultatet er ${result}.`,
  }),
  trunc: (value, result) => ({
    en: `Math.trunc(${value}) removes the decimals without rounding, so it gives ${result}.`,
    da: `Math.trunc(${value}) fjerner decimalerne uden at runde, så resultatet er ${result}.`,
  }),
};

/**
 * Other plausible results for one `Math` call: the outcomes of the sibling
 * rounding methods (when they differ) plus the unchanged value itself.
 * Always at least two, because floor and ceil differ for every decimal.
 */
const roundingAlternatives = (method: RoundMethod, value: MathValue, result: number): string[] => {
  const others = ROUND_METHODS
    .filter((other) => other !== method)
    .map((other) => applyRounding(other, value.value))
    .filter((other) => other !== result)
    .map(String);
  return [...new Set([...others, value.text])].slice(0, 2);
};

type MathBuilder = (rng: Rng, revised: boolean, explainValue: boolean) => MathVariant;

// Two Math calls in one console.log, each with its own rounding trap.
const twoRoundings: MathBuilder = (rng, revised, explainValue) => {
  const method1 = rng.pick(ROUND_METHODS);
  const value1 = mathValue(rng, rng.next() < 0.5);
  const method2 = rng.pick(ROUND_METHODS);
  const value2 = mathValue(rng, rng.next() < 0.5);
  const result1 = applyRounding(method1, value1.value);
  const result2 = applyRounding(method2, value2.value);
  const [alt1a, alt1b] = roundingAlternatives(method1, value1, result1);
  const [alt2a, alt2b] = roundingAlternatives(method2, value2, result2);
  const negative = value1.value < 0 || value2.value < 0;
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `${METHOD_SENTENCES[method1](value1.text, result1, revised, explainValue).en} ${METHOD_SENTENCES[method2](value2.text, result2, revised, explainValue).en} ${negative
        ? 'For negative values trunc() removes the decimals without rounding down, which is where the tempting option comes from.'
        : 'A rounding method always returns an integer, never the value with its decimals.'}`,
      da: `${METHOD_SENTENCES[method1](value1.text, result1, revised, explainValue).da} ${METHOD_SENTENCES[method2](value2.text, result2, revised, explainValue).da} ${negative
        ? 'For negative værdier fjerner trunc() decimalerne uden at runde ned, og det er dér, det fristende svar kommer fra.'
        : 'En afrundingsmetode returnerer altid et heltal, aldrig værdien med decimalerne.'}`,
    },
    answer: `${result1} ${result2}`,
    distractors: [`${alt1a} ${alt2a}`, `${alt1b} ${alt2a}`, `${alt1a} ${alt2b}`],
    code: `console.log(Math.${method1}(${value1.text}), Math.${method2}(${value2.text}));`,
  };
};

// A perfect square plus one rounding call.
const sqrtAndRounding: MathBuilder = (rng, revised, explainValue) => {
  const square = rng.pick(SQUARES);
  const root = Math.sqrt(square);
  const method = rng.pick(ROUND_METHODS);
  const value = mathValue(rng, rng.next() < 0.5);
  const result = applyRounding(method, value.value);
  const [alt] = roundingAlternatives(method, value, result);
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `Math.sqrt(${square}) is the non-negative root ${root}; Math.sqrt() never returns the negative root and is not half of the input. ${METHOD_SENTENCES[method](value.text, result, revised, explainValue).en}`,
      da: `Math.sqrt(${square}) er den ikke-negative rod ${root}; Math.sqrt() returnerer aldrig den negative rod og er ikke halvdelen af inputtet. ${METHOD_SENTENCES[method](value.text, result, revised, explainValue).da}`,
    },
    answer: `${root} ${result}`,
    distractors: [`${square / 2} ${result}`, `${-root} ${result}`, `${root} ${alt}`],
    code: `console.log(Math.sqrt(${square}), Math.${method}(${value.text}));`,
  };
};

// abs() folded into a small sum, paired with floor or ceil.
const absAndRounding: MathBuilder = (rng) => {
  const n = 1 + rng.int(9);
  const method = rng.pick(['floor', 'ceil'] as const);
  const value = mathValue(rng, rng.next() < 0.5);
  const rounded = applyRounding(method, value.value);
  const other: RoundMethod = method === 'ceil' ? 'floor' : 'ceil';
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `Math.abs(-${n}) is ${n}, and Math.${method}(${value.text}) is ${rounded}, so the sum is ${n + rounded}. Forgetting the absolute value, or rounding the other way, gives the tempting options.`,
      da: `Math.abs(-${n}) er ${n}, og Math.${method}(${value.text}) er ${rounded}, så summen er ${n + rounded}. Glemmer man den absolutte værdi, eller runder den forkerte vej, får man de fristende svar.`,
    },
    answer: String(n + rounded),
    distractors: [
      String(-n + rounded),
      String(n + applyRounding(other, value.value)),
      String(-n + applyRounding(other, value.value)),
    ],
    code: `console.log(Math.abs(-${n}) + Math.${method}(${value.text}));`,
  };
};

const mathBuilders: MathBuilder[] = [twoRoundings, twoRoundings, sqrtAndRounding, absAndRounding];

/* ------------------------------------------------------------------ */
/* Note 20: values that do not survive JSON.stringify                  */
/* ------------------------------------------------------------------ */

type JsonCell =
  | { t: 'num'; v: number }
  | { t: 'str'; v: string }
  | { t: 'bool'; v: boolean }
  | { t: 'nil' }
  | { t: 'undef' }
  | { t: 'nan' }
  | { t: 'inf'; neg: boolean }
  | { t: 'fn'; v: string };

interface JsonVariant {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  code: string;
}

const JSON_WORDS = ['ok', 'web', 'js', 'top'];
const JSON_KEYS = ['id', 'name', 'note', 'tag', 'score', 'when', 'extra'];

/** How the value appears inside the JavaScript literal shown to the learner. */
const literalOf = (cell: JsonCell): string => {
  switch (cell.t) {
    case 'num':
      return String(cell.v);
    case 'str':
      return `"${cell.v}"`;
    case 'bool':
      return String(cell.v);
    case 'nil':
      return 'null';
    case 'undef':
      return 'undefined';
    case 'nan':
      return 'NaN';
    case 'inf':
      return cell.neg ? '-Infinity' : 'Infinity';
    case 'fn':
      return cell.v;
  }
};

const isPlain = (cell: JsonCell): boolean =>
  cell.t === 'num' || cell.t === 'str' || cell.t === 'bool' || cell.t === 'nil';

/**
 * The JSON text for one cell, computed here instead of running the snippet.
 * Returns null when a property is left out entirely (undefined and functions
 * inside objects).
 */
const jsonOf = (
  cell: JsonCell,
  inArray: boolean,
  undef: 'omit' | 'null' | 'raw',
  specialsRaw: boolean,
): string | null => {
  switch (cell.t) {
    case 'num':
    case 'str':
    case 'bool':
    case 'nil':
      return literalOf(cell);
    case 'undef':
      if (undef === 'raw') return 'undefined';
      return undef === 'null' || inArray ? 'null' : null;
    case 'nan':
    case 'inf':
      return specialsRaw ? literalOf(cell) : 'null';
    case 'fn':
      return inArray ? 'null' : null;
  }
};

const plainCell = (rng: Rng): JsonCell => {
  const kind = rng.int(4);
  if (kind === 0) return { t: 'num', v: 1 + rng.int(99) };
  if (kind === 1) return { t: 'str', v: rng.pick(JSON_WORDS) };
  if (kind === 2) return { t: 'bool', v: rng.next() < 0.5 };
  return { t: 'nil' };
};

/** One undefined value and one NaN/Infinity value, the pair the note contrasts. */
const specialPair = (rng: Rng): [JsonCell, JsonCell] => [
  { t: 'undef' },
  rng.next() < 0.5 ? { t: 'nan' } : { t: 'inf', neg: rng.next() < 0.5 },
];

const objectText = (entries: Array<readonly [string, JsonCell]>, render: (cell: JsonCell) => string | null): string => {
  const parts: string[] = [];
  for (const [key, cell] of entries) {
    const text = render(cell);
    if (text !== null) parts.push(`"${key}":${text}`);
  }
  return `{${parts.join(',')}}`;
};

type JsonBuilder = (rng: Rng, revised: boolean) => JsonVariant;

// An object literal mixing undefined, null and NaN/Infinity properties.
const jsonObject: JsonBuilder = (rng) => {
  const count = 2 + rng.int(3);
  const [undef, nanish] = specialPair(rng);
  const cells = [undef, nanish, ...Array.from({ length: count - 2 }, () => plainCell(rng))];
  const keys = rng.shuffle(JSON_KEYS).slice(0, count);
  const entries = rng.shuffle(cells.map((cell, index) => [keys[index], cell] as const));
  const data = `{ ${entries.map(([key, cell]) => `${key}: ${literalOf(cell)}`).join(', ')} }`;
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: 'JSON.stringify() leaves properties whose value is undefined out of the JSON text, and writes NaN and Infinity as null; null itself is kept.',
      da: 'JSON.stringify() udelader egenskaber, hvis værdi er undefined, fra JSON-teksten og skriver NaN og Infinity som null; null selv bevares.',
    },
    answer: objectText(entries, (cell) => jsonOf(cell, false, 'omit', false)),
    distractors: [
      objectText(entries, (cell) => jsonOf(cell, false, 'null', false)),
      objectText(entries, (cell) => jsonOf(cell, false, 'omit', true)),
      objectText(entries, (cell) => jsonOf(cell, false, 'raw', true)),
    ],
    code: `const data = ${data};\nconsole.log(JSON.stringify(data));`,
  };
};

// An array literal mixing undefined and NaN/Infinity with plain values.
const jsonArray: JsonBuilder = (rng) => {
  const count = 2 + rng.int(4);
  const [undef, nanish] = specialPair(rng);
  const cells = [undef, nanish, ...Array.from({ length: count - 2 }, () => plainCell(rng))];
  const shuffled = rng.shuffle(cells);
  const data = `[${shuffled.map(literalOf).join(', ')}]`;
  const arrayText = (specialsRaw: boolean): string =>
    `[${shuffled.map((cell) => jsonOf(cell, true, 'null', specialsRaw)).join(',')}]`;
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: 'In arrays, undefined, NaN and Infinity all become null; unlike undefined object properties they are not skipped.',
      da: 'I arrays bliver undefined, NaN og Infinity alle til null; i modsætning til undefined-egenskaber på objekter bliver de ikke udeladt.',
    },
    answer: arrayText(false),
    distractors: [
      data,
      `[${shuffled.filter(isPlain).map((cell) => jsonOf(cell, true, 'null', false)).join(',')}]`,
      arrayText(true),
    ],
    code: `const data = ${data};\nconsole.log(JSON.stringify(data));`,
  };
};

// JSON.stringify of a top-level undefined value returns the value undefined.
const jsonTopLevelUndefined: JsonBuilder = (rng, revised) => {
  const shape = rng.int(3);
  const code = shape === 0
    ? 'console.log(JSON.stringify(undefined));'
    : shape === 1
      ? 'const empty = undefined;\nconsole.log(JSON.stringify(empty));'
      : 'console.log(typeof JSON.stringify(undefined));';
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: revised ? {
      en: shape === 2
        ? 'JSON.stringify returns the value undefined here. typeof turns it into the string "undefined", which console.log displays without quotes.'
        : 'JSON.stringify returns the value undefined here. console.log prints undefined; no JSON string was produced.',
      da: shape === 2
        ? 'JSON.stringify returnerer her værdien undefined. typeof giver strengen "undefined", som console.log viser uden anførselstegn.'
        : 'JSON.stringify returnerer her værdien undefined. console.log udskriver undefined. Der dannes ingen JSON-streng.',
    } : {
      en: 'Stringifying undefined at the top level returns the value undefined, not JSON text, so it is logged without quotes. SyntaxError is what JSON.parse() reports, not JSON.stringify().',
      da: 'Stringifier man undefined på topniveau, er resultatet værdien undefined og ikke JSON-tekst, så den udskrives uden anførselstegn. SyntaxError er noget, JSON.parse() reagerer med, ikke JSON.stringify().',
    },
    answer: 'undefined',
    distractors: ['null', '"undefined"', 'SyntaxError'],
    code,
  };
};

// Function values are left out of objects during serialization.
const jsonObjectWithFunction: JsonBuilder = (rng, revised) => {
  const fn = rng.pick(['() => "hi"', '() => true']);
  const fnKey = rng.pick(['run', 'save', 'format']);
  const plains = Array.from({ length: 1 + rng.int(2) }, () => plainCell(rng));
  const keys = rng.shuffle(JSON_KEYS.filter((key) => key !== fnKey)).slice(0, plains.length);
  const fnCell: JsonCell = { t: 'fn', v: fn };
  const entries = rng.shuffle([
    [fnKey, fnCell] as const,
    ...plains.map((cell, index) => [keys[index], cell] as const),
  ]);
  const data = `{ ${entries.map(([key, cell]) => `${key}: ${literalOf(cell)}`).join(', ')} }`;
  const withoutFn = (fnText: string): ((cell: JsonCell) => string | null) =>
    (cell) => (cell.t === 'fn' ? fnText : jsonOf(cell, false, 'omit', false));
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: revised ? {
      en: 'JSON.stringify omits object properties whose values are functions or undefined. Function-valued array entries instead become null.',
      da: 'JSON.stringify udelader egenskaber med en funktion eller undefined som værdi. Et array-element med en funktion som værdi bliver derimod til null.',
    } : {
      en: 'Functions are left out when an object is serialized, just like undefined values; only array positions become null.',
      da: 'Funktioner udelades, når et objekt serialiseres, ligesom undefined-værdier; kun array-pladser bliver til null.',
    },
    answer: objectText(entries, (cell) => jsonOf(cell, false, 'omit', false)),
    distractors: [
      objectText(entries, withoutFn('null')),
      '{}',
      objectText(entries, withoutFn('undefined')),
    ],
    code: `const data = ${data};\nconsole.log(JSON.stringify(data));`,
  };
};

const jsonBuilders: JsonBuilder[] = [
  jsonObject, jsonObject, jsonArray, jsonTopLevelUndefined, jsonObjectWithFunction,
];

/* ------------------------------------------------------------------ */
/* Note 19: groups and alternatives                                    */
/* ------------------------------------------------------------------ */

interface RegexVariant {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  code: string;
}

const pad2 = (value: number): string => String(value).padStart(2, '0');

/** A yyyy-mm-dd date whose day never equals its month, so distractors stay distinct. */
const dateParts = (rng: Rng): { parts: [string, string, string]; text: string } => {
  const year = 2020 + rng.int(8);
  const month = 1 + rng.int(12);
  let day = 1 + rng.int(27);
  if (day >= month) day += 1;
  const parts: [string, string, string] = [String(year), pad2(month), pad2(day)];
  return { parts, text: `${parts[0]}-${parts[1]}-${parts[2]}` };
};

const DATE_PATTERN = /(\d{4})-(\d{2})-(\d{2})/;

type RegexBuilder = (rng: Rng, revised: boolean) => RegexVariant;

// Numeric match indexes: 0 is the whole match, the captured groups follow.
const regexGroupIndex: RegexBuilder = (rng) => {
  const { parts, text } = dateParts(rng);
  const index = rng.int(4);
  const candidates = [text, parts[0], parts[1], parts[2]];
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: index === 0
      ? {
          en: 'Index 0 of the match array holds the entire match; the captured groups start at index 1.',
          da: 'Indeks 0 i match-arrayet indeholder hele matchet; de fangede grupper starter ved indeks 1.',
        }
      : {
          en: `The match array starts with the whole match at index 0, so match[${index}] is captured group number ${index}.`,
          da: `Match-arrayet starter med hele matchet på indeks 0, så match[${index}] er fangegruppe nummer ${index}.`,
        },
    answer: candidates[index],
    distractors: candidates.filter((_, candidateIndex) => candidateIndex !== index),
    code: `const match = "${text}".match(/${DATE_PATTERN.source}/);\nconsole.log(match[${index}]);`,
  };
};

// Replacement strings rearrange the captured groups through $1, $2 and $3.
const REPLACE_TEMPLATES = [
  { text: '$3/$2/$1', map: [3, 2, 1], sep: '/' },
  { text: '$2/$3/$1', map: [2, 3, 1], sep: '/' },
  { text: '$3.$2.$1', map: [3, 2, 1], sep: '.' },
  { text: '$2.$1.$3', map: [2, 1, 3], sep: '.' },
] as const;

const regexReplaceGroups: RegexBuilder = (rng) => {
  const { parts, text } = dateParts(rng);
  const template = rng.pick(REPLACE_TEMPLATES);
  const from = (map: readonly number[]): string => map.map((n) => parts[n - 1]).join(template.sep);
  const swapped = template.map.map((n) => (n === 2 ? parts[2] : n === 3 ? parts[1] : parts[0]));
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: 'In the replacement string, $1, $2 and $3 refer to the captured groups in order: $1 is the year, $2 the month and $3 the day, so the groups are rearranged.',
      da: 'I erstatningsteksten refererer $1, $2 og $3 til de fangede grupper i rækkefølge: $1 er året, $2 måneden og $3 dagen, så grupperne bliver sat i en ny rækkefølge.',
    },
    answer: from(template.map),
    distractors: [from([1, 2, 3]), template.text, swapped.join(template.sep)],
    code: `console.log("${text}".replace(/${DATE_PATTERN.source}/, "${template.text}"));`,
  };
};

// Named captures are read through match.groups.<name>.
const regexNamedGroups: RegexBuilder = (rng) => {
  const { parts, text } = dateParts(rng);
  const ask = rng.next() < 0.5 ? 'year' : 'month';
  const answer = ask === 'year' ? parts[0] : parts[1];
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: `Named groups are read from match.groups, so match.groups.${ask} holds the ${ask === 'year' ? 'year' : 'month'} part of the match; the property name is never the value itself.`,
      da: `Navngivne grupper læses fra match.groups, så match.groups.${ask} indeholder ${ask === 'year' ? 'årstallet' : 'måneden'} i matchet; egenskabens navn er aldrig værdien selv.`,
    },
    answer,
    distractors: [ask, 'undefined', ask === 'year' ? parts[1] : parts[0]],
    code: `const match = "${text}".match(/(?<year>\\d{4})-(?<month>\\d{2})/);\nconsole.log(match.groups.${ask});`,
  };
};

// Alternation matches at the leftmost position where either branch fits.
const ALTERNATION_PAIRS: Array<[string, string]> = [
  ['cat', 'dog'],
  ['red', 'blue'],
];

const ALTERNATION_SHAPES: Array<(a: string, b: string) => string> = [
  (a, b) => `${a}${b}`,
  (a, b) => `${b} and ${a}`,
  (a, b) => `no ${b} without ${a}`,
  (a, b) => `${a}, then ${b}`,
];

const regexAlternation: RegexBuilder = (rng, revised) => {
  const [a, b] = rng.pick(ALTERNATION_PAIRS);
  const text = rng.pick(ALTERNATION_SHAPES)(a, b);
  const answer = text.indexOf(a) < text.indexOf(b) ? a : b;
  return {
    prompt: WHAT_IS_LOGGED,
    explanation: {
      en: 'Without anchors, the pattern matches at the first place in the text where either alternative fits, so the word that comes first in the text wins — not the one written first in the pattern.',
      da: `Mønsteret er ikke forankret, så det matcher det første sted i teksten, hvor ${revised ? 'et' : 'en'} af alternativerne passer. Ordet, der kommer først i teksten, vinder — ikke det, der står først i mønstret.`,
    },
    answer,
    distractors: [answer === a ? b : a, text, 'null'],
    code: `console.log("${text}".match(/${a}|${b}/)[0]);`,
  };
};

const regexBuilders: RegexBuilder[] = [
  regexGroupIndex, regexGroupIndex, regexReplaceGroups, regexNamedGroups, regexAlternation,
];

/* ------------------------------------------------------------------ */
/* The families                                                        */
/* ------------------------------------------------------------------ */

export const generators: QuestionGenerator[] = [
  ...revisedTemplate('js-strings', 'web.js.14-strings', '`slice()` and `substring()`', 'javascript', (rng, revised) => {
    return withDistinctOptions(() => {
      const word = rng.pick(STRING_WORDS);
      return rng.pick(stringBuilders)(word, rng, revised);
    });
  }),
  ...revisedTemplate('math-round', 'web.js.15-numbers-and-math', '`Math` methods', 'javascript', (rng, revised) => {
    return withDistinctOptions(() => rng.pick(mathBuilders)(rng, revised, false));
  }).map((generator) => ({ ...generator, retired: true })),
  template('math-round', 'web.js.15-numbers-and-math', '`Math` methods', 'javascript', (rng) =>
    withDistinctOptions(() => rng.pick(mathBuilders)(rng, true, true)), 3),
  ...revisedTemplate('json-roundtrip', 'web.js.20-json', 'Values that do not round-trip', 'javascript', (rng, revised) => {
    return withDistinctOptions(() => rng.pick(jsonBuilders)(rng, revised));
  }),
  ...revisedTemplate('regex-match', 'web.js.19-regular-expressions', 'Groups and alternatives', 'javascript', (rng, revised) => {
    return withDistinctOptions(() => rng.pick(regexBuilders)(rng, revised));
  }),
];
