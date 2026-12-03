import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import { template } from '../template';

/**
 * Java families for strings and branch flow:
 * - string-methods (note 13)
 * - string-equality (note 09)
 * - switch-fallthrough (note 17)
 * - exception-flow (note 26)
 *
 * Every shown snippet is a set of statements that runs inside `main` with
 * `java.util.*` imported. The answer is derived from the generated values in
 * TypeScript, independently of the snippet's text.
 */

const STRING_METHODS_NOTE = 'java.13-string-methods';
const STRING_EQUALITY_NOTE = 'java.09-equality-operators';
const SWITCH_NOTE = 'java.17-switch-cases';
const EXCEPTION_NOTE = 'java.26-exceptions';

const JAVA = 'java' as const;

const WHAT_IS_PRINTED = {
  en: 'What is printed?',
  da: 'Hvad bliver udskrevet?',
};

const javaString = (value: string) => JSON.stringify(value);

function pickDistractors(answer: string, candidates: readonly string[]): string[] {
  const unique = [...new Set(candidates)].filter(
    (candidate) => candidate !== answer && candidate.trim() !== '',
  );
  if (unique.length < 3) {
    throw new Error(
      `Not enough distinct distractors for answer "${answer}": ${candidates.join(' | ')}`,
    );
  }
  return unique.slice(0, 3);
}

// Every word has unique letters, so a substring identifies its start index and
// charAt never returns a character that also appears elsewhere in the word.
const STRING_WORDS = [
  'keyboard',
  'triangle',
  'computer',
  'distance',
  'birthday',
  'sandwich',
  'festival',
  'gravity',
  'kitchen',
  'dolphin',
  'picture',
  'breadth',
  'monster',
  'harvest',
  'mineral',
  'payment',
  'uniform',
  'cabinet',
] as const;

function stringMethods(rng: Rng) {
  const word = rng.pick(STRING_WORDS);
  const start = 1 + rng.int(word.length - 4);
  const end = start + 2 + rng.int(word.length - start - 2);
  const part = word.slice(start, end);
  const shape = rng.int(4);

  if (shape === 0) {
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `substring(${start}, ${end}) starts at index ${start} (included) and stops at index ${end} (excluded), so it returns "${part}". The wrong options are off by one at one of the two bounds.`,
        da: `substring(${start}, ${end}) starter ved indeks ${start} (inklusive) og stopper ved indeks ${end} (eksklusive), så den returnerer "${part}". De forkerte muligheder tager et tegn for meget eller for lidt ved en af grænserne.`,
      },
      answer: part,
      distractors: pickDistractors(part, [
        word.slice(start - 1, end),
        word.slice(start, end - 1),
        word.slice(start, end + 1),
      ]),
      code: `String text = ${javaString(word)};
System.out.println(text.substring(${start}, ${end}));`,
    };
  }

  if (shape === 1) {
    const answer = String(start);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `The substring(${start}, ${end}) call produces "${part}". indexOf finds its first occurrence, which begins at index ${start}; it would return -1 only if the text were absent.`,
        da: `Kaldet substring(${start}, ${end}) giver "${part}". indexOf finder den første forekomst, som begynder ved indeks ${start}; den ville kun returnere -1, hvis teksten ikke fandtes.`,
      },
      answer,
      distractors: pickDistractors(answer, ['-1', String(start + 1), String(start - 1)]),
      code: `String text = ${javaString(word)};
String part = text.substring(${start}, ${end});
System.out.println(text.indexOf(part));`,
    };
  }

  if (shape === 2) {
    const answer = word[start];
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `indexOf("${part}") is ${start}, because that substring begins there. charAt(${start}) then returns "${answer}". Indexes start at 0, so the first character sits at index 0.`,
        da: `indexOf("${part}") er ${start}, fordi delstrengen begynder der. charAt(${start}) returnerer derefter "${answer}". Indeks starter ved 0, så det første tegn ligger på indeks 0.`,
      },
      answer,
      distractors: pickDistractors(answer, [
        word[start - 1],
        word[start + 1],
        word[word.length - 1],
      ]),
      code: `String text = ${javaString(word)};
String part = text.substring(${start}, ${end});
System.out.println(text.charAt(text.indexOf(part)));`,
    };
  }

  const answer = String(end - start);
  return {
    prompt: WHAT_IS_PRINTED,
    explanation: {
      en: `substring(${start}, ${end}) returns "${part}", which has length ${answer}. The length counts the characters from index ${start} up to, but not including, index ${end}.`,
      da: `substring(${start}, ${end}) returnerer "${part}", som har længden ${answer}. Længden tæller tegnene fra indeks ${start} op til, men ikke med, indeks ${end}.`,
    },
    answer,
    distractors: pickDistractors(answer, [
      String(end - start + 1),
      String(end - start - 1),
      String(word.length),
    ]),
    code: `String text = ${javaString(word)};
String part = text.substring(${start}, ${end});
System.out.println(part.length());`,
  };
}

const EQUALITY_WORDS = [
  'garden',
  'pencil',
  'rocket',
  'summer',
  'window',
  'orange',
  'planet',
  'silver',
  'forest',
  'bridge',
  'castle',
  'yellow',
  'purple',
  'guitar',
  'market',
  'desert',
  'island',
  'button',
  'camera',
  'travel',
] as const;

function stringEquality(rng: Rng) {
  const word = rng.pick(EQUALITY_WORDS);
  const copy = rng.int(2) === 0 ? `new String(${javaString(word)})` : 'new String(original)';
  const comparisons = rng.shuffle([
    { expression: 'original == alias', value: true },
    { expression: 'original == copy', value: false },
    { expression: 'original.equals(copy)', value: true },
  ]);
  const bits = comparisons.map(({ value }) => value);
  const answer = bits.map(String).join(' ');
  const flipped = bits.map((_, index) =>
    bits.map((value, position) => (position === index ? String(!value) : String(value))).join(' '),
  );

  return {
    prompt: WHAT_IS_PRINTED,
    explanation: {
      en: 'The == operator compares object references. original and alias point to the same String object, while copy is a separate object made with new String, so original == copy is false even though the content is identical. equals compares the content, so original.equals(copy) is true.',
      da: 'Operatoren == sammenligner objektreferencer. original og alias peger på det samme String-objekt, mens copy er et nyt objekt oprettet med new String, så original == copy er false, selv om indholdet er ens. equals sammenligner indholdet, så original.equals(copy) er true.',
    },
    answer,
    distractors: pickDistractors(answer, flipped),
    code: `String original = ${javaString(word)};
String alias = original;
String copy = ${copy};
System.out.println((${comparisons[0].expression}) + " " + (${comparisons[1].expression}) + " " + (${comparisons[2].expression}));`,
  };
}

const SWITCH_WORDS = ['Red', 'Green', 'Blue', 'Gold'] as const;

function switchFallthrough(rng: Rng) {
  const caseCount = 3 + rng.int(2);
  const words = rng.shuffle([...SWITCH_WORDS]).slice(0, caseCount);
  const defaultWord = rng.pick(['Other', 'Unknown'] as const);
  const noBreak = rng.int(2) === 1;

  let match: number;
  let breakAfter: number | null;
  if (noBreak) {
    match = rng.int(caseCount);
    breakAfter = null;
  } else {
    match = rng.int(caseCount - 1);
    breakAfter = match + 1 + rng.int(caseCount - match - 1);
  }

  const value = match + 1;
  const tokens = noBreak
    ? [...words.slice(match), defaultWord]
    : words.slice(match, breakAfter! + 1);
  const answer = tokens.join(' ');

  const lines = [`int pick = ${value};`, 'String result = "";', 'switch (pick) {'];
  words.forEach((word, index) => {
    lines.push(`    case ${index + 1}:`);
    lines.push(`        result += "${word} ";`);
    if (breakAfter === index) lines.push('        break;');
  });
  lines.push('    default:');
  lines.push(`        result += "${defaultWord} ";`);
  lines.push('}');
  lines.push('System.out.println(result.trim());');

  const candidates = [
    words[match],
    tokens.slice(0, -1).join(' '),
    tokens.slice(1).join(' '),
    words.join(' '),
    [...words, defaultWord].join(' '),
    `${answer} ${defaultWord}`,
    [...words.slice(match), defaultWord].join(' '),
  ];

  const explanation = noBreak
    ? {
        en: `The switch value is ${value}, so execution starts at case ${match + 1}. No later case has a break, so execution continues through the remaining cases and into default. That is why the output is "${answer}".`,
        da: `Værdien i switch-sætningen er ${value}, så udførelsen starter ved case ${match + 1}. Ingen af de efterfølgende cases har break, så udførelsen fortsætter gennem de resterende cases og ned i default. Derfor er outputtet "${answer}".`,
      }
    : {
        en: `The switch value is ${value}, so execution starts at case ${match + 1}. There is no break at that case, so it falls through to case ${breakAfter! + 1}, where the break stops the switch before default. That gives "${answer}".`,
        da: `Værdien i switch-sætningen er ${value}, så udførelsen starter ved case ${match + 1}. Der er ingen break ved den case, så udførelsen fortsætter ned til case ${breakAfter! + 1}, hvor break stopper switch-sætningen, før default nås. Det giver "${answer}".`,
      };

  return {
    prompt: WHAT_IS_PRINTED,
    explanation,
    answer,
    distractors: pickDistractors(answer, candidates),
    code: lines.join('\n'),
  };
}

function exceptionFlow(rng: Rng) {
  const valueCount = 2 + rng.int(3);
  const values = Array.from({ length: valueCount }, () => 2 * (2 + rng.int(5)));
  const indexMode = rng.int(3);
  const divisorMode = rng.int(3);

  let index: number | null = null;
  let indexText: string;
  if (indexMode === 0) {
    index = rng.int(valueCount);
    indexText = String(index);
  } else if (indexMode === 1) {
    indexText = String(valueCount + rng.int(2));
  } else {
    indexText = rng.pick(['two', 'x', 'n/a'] as const);
  }

  let divisor: number | null = null;
  let divisorText: string;
  if (divisorMode === 0) {
    divisor = 2 + rng.int(3);
    divisorText = String(divisor);
  } else if (divisorMode === 1) {
    divisorText = '0';
  } else {
    divisorText = rng.pick(['two', 'x', 'n/a'] as const);
  }

  let caught: 'number' | 'index' | 'division' | null = null;
  let result: number | null = null;
  if (indexMode === 2) {
    caught = 'number';
  } else if (indexMode === 1) {
    caught = 'index';
  } else if (divisorMode === 2) {
    caught = 'number';
  } else if (divisorMode === 1) {
    caught = 'division';
  } else {
    // Java integer division truncates; keep the expected value independent of
    // the shown code by mirroring that rule here.
    result = Math.trunc(values[index!] / divisor!);
  }

  const parts = caught
    ? ['start', 'try', caught, 'finally']
    : ['start', 'try', `result=${result}`, 'finally'];
  const answer = parts.join(' ');
  const catchWords = ['number', 'index', 'division'] as const;

  const candidates: string[] = [];
  if (caught) {
    const others = catchWords.filter((word) => word !== caught);
    candidates.push(['start', 'try', others[0], 'finally'].join(' '));
    candidates.push(['start', 'try', others[1], 'finally'].join(' '));
    candidates.push(parts.slice(0, -1).join(' '));
    candidates.push(['start', 'try', caught, others[0], 'finally'].join(' '));
  } else {
    catchWords.forEach((word) => {
      candidates.push(['start', 'try', `result=${result}`, word, 'finally'].join(' '));
    });
    candidates.push(parts.slice(0, -1).join(' '));
  }

  let explanationEn: string;
  let explanationDa: string;
  if (caught === 'number') {
    const badValue = indexMode === 2 ? indexText! : divisorText;
    explanationEn = `Integer.parseInt("${badValue}") throws NumberFormatException. The rest of the try block is skipped, the first matching catch appends "number", and finally appends "finally" before the program continues.`;
    explanationDa = `Integer.parseInt("${badValue}") kaster NumberFormatException. Resten af try-blokken springes over, den første catch-blok, der matcher, tilføjer "number", og finally tilføjer "finally", før programmet fortsætter.`;
  } else if (caught === 'index') {
    explanationEn = `values has length ${valueCount}, so index ${indexText} is outside the valid range 0–${valueCount - 1}. Reading values[${indexText}] throws ArrayIndexOutOfBoundsException, which the second catch handles; finally still runs afterward.`;
    explanationDa = `values har længden ${valueCount}, så indeks ${indexText} ligger uden for det gyldige område 0–${valueCount - 1}. Aflæsningen values[${indexText}] kaster ArrayIndexOutOfBoundsException, som den anden catch-blok håndterer; derefter kører finally stadig.`;
  } else if (caught === 'division') {
    explanationEn =
      'The divisor is 0, so value / divisor throws ArithmeticException. The catch appends "division", and finally runs afterward, which is why both words appear in the output.';
    explanationDa =
      'Divisoren er 0, så value / divisor kaster ArithmeticException. Catch-blokken tilføjer "division", og finally kører bagefter, hvilket er grunden til, at begge ord står i outputtet.';
  } else {
    explanationEn = `No exception occurs: the try block finishes and appends result=${result}, no catch block runs, and finally appends "finally" before the program continues.`;
    explanationDa = `Der opstår ingen undtagelse: try-blokken kører færdig og tilføjer result=${result}, ingen catch-blok kører, og finally tilføjer "finally", før programmet fortsætter.`;
  }

  const code = `StringBuilder log = new StringBuilder("start");
String indexText = ${javaString(indexText)};
String divisorText = ${javaString(divisorText)};
try {
    log.append(" try");
    int[] values = {${values.join(', ')}};
    int index = Integer.parseInt(indexText);
    int value = values[index];
    int divisor = Integer.parseInt(divisorText);
    int result = value / divisor;
    log.append(" result=").append(result);
} catch (NumberFormatException e) {
    log.append(" number");
} catch (ArrayIndexOutOfBoundsException e) {
    log.append(" index");
} catch (ArithmeticException e) {
    log.append(" division");
} finally {
    log.append(" finally");
}
System.out.println(log);`;

  return {
    prompt: WHAT_IS_PRINTED,
    explanation: { en: explanationEn, da: explanationDa },
    answer,
    distractors: pickDistractors(answer, candidates),
    code,
  };
}

export const generators: QuestionGenerator[] = [
  template('string-methods', STRING_METHODS_NOTE, '`substring()`', JAVA, stringMethods),
  template('string-equality', STRING_EQUALITY_NOTE, 'Strings', JAVA, stringEquality),
  template('switch-fallthrough', SWITCH_NOTE, 'Fall-Through', JAVA, switchFallthrough),
  template('exception-flow', EXCEPTION_NOTE, '`finally`', JAVA, exceptionFlow),
];
