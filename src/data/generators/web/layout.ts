/**
 * Browser-verified layout families for the CSS notes:
 *
 * - `grid-span` (CSS Grid, “Placing items”): spanning and line placement,
 *   read back from the grid's real column geometry.
 * - `media-match` (CSS Media Queries, “Width ranges and units”): which
 *   background colour wins at a given viewport, evaluated in an iframe sized
 *   to the questioned width.
 * - `flex-grow` (CSS Flexbox, “Growing, shrinking, and basis”): grow, shrink,
 *   basis and gap behaviour, read back from the flex row's real widths.
 *
 * Every verify body rebuilds the exact displayed CSS in a fresh host element
 * (or iframe) and returns the answer string from the layout engine's own
 * measurements — the answer is never recomputed by hand.
 */
import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import type { T } from '../../pools/types';
import { revisedTemplate } from '../template';

interface Variant {
  prompt: T;
  explanation: T;
  /** Language-neutral result string, identical in both languages. */
  answer: string;
  distractors: string[];
  /** The CSS the learner reads; the verifier applies exactly this string. */
  code: string;
  language: 'css';
  verifyCode: string;
}

const px = (value: number): string => `${value}px`;

/** Keeps distractors that differ from the answer and from each other. */
const distinct = (answer: string, candidates: readonly string[]): string[] =>
  [...new Set(candidates)].filter((candidate) => candidate !== answer);

const block = (selector: string, declarations: readonly string[]): string =>
  `${selector} {\n${declarations.map((declaration) => `  ${declaration};`).join('\n')}\n}`;

interface LayoutCheck {
  css: string;
  markup: string;
  /** Element to measure. */
  target: string;
  /** Optional element measured first, e.g. the grid itself. */
  reference?: string;
  /** Return statement; may use `rect` and `reference`. */
  result: string;
}

/** A verify body that lays `markup` out with `css` and reads `result` from it. */
function layoutCheck({ css, markup, target, reference, result }: LayoutCheck): string {
  const lines = [
    "const host = document.createElement('div');",
    "host.style.cssText = 'position: fixed; left: 0; top: 0; margin: 0;';",
    `host.innerHTML = '<style>' + ${JSON.stringify(css)} + '</style>' + ${JSON.stringify(markup)};`,
    '(document.body || document.documentElement).appendChild(host);',
  ];
  if (reference !== undefined) {
    lines.push(`const reference = host.querySelector(${JSON.stringify(reference)}).getBoundingClientRect();`);
  }
  lines.push(`const rect = host.querySelector(${JSON.stringify(target)}).getBoundingClientRect();`);
  lines.push('host.remove();');
  lines.push(result);
  return lines.join('\n');
}

/**
 * A verify body that loads `css` in an iframe whose viewport is exactly
 * `width` × `height` and returns the computed background colour of `.box`.
 */
function mediaCheck(css: string, width: number, height: number): string {
  return [
    "const frame = document.createElement('iframe');",
    "frame.style.cssText = 'position: fixed; left: -9999px; top: 0; border: 0;';",
    `frame.width = '${width}';`,
    `frame.height = '${height}';`,
    '(document.body || document.documentElement).appendChild(frame);',
    "const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));",
    `frame.srcdoc = '<!doctype html><style>' + ${JSON.stringify(css)} + '</style><div class="box"></div>';`,
    'await loaded;',
    "const probe = frame.contentDocument.querySelector('.box');",
    'const colour = frame.contentWindow.getComputedStyle(probe).backgroundColor;',
    'frame.remove();',
    'return colour;',
  ].join('\n');
}

/* ------------------------------------------------------------------ */
/* Note 11: spanning tracks and line placement                         */
/* ------------------------------------------------------------------ */

const GRID_TRACKS = [100, 110, 120, 130, 140];
const GRID_GAPS = [10, 12, 16, 20, 24];

function gridColumns(count: number, track: number, useRepeat: boolean): string {
  return useRepeat
    ? `repeat(${count}, ${track}px)`
    : Array.from({ length: count }, () => `${track}px`).join(' ');
}

const gridSpan = (rng: Rng, revised: boolean): Variant => {
  const branch = rng.int(6);

  // A spanning item's width: span 2/3 tracks plus the inner gaps.
  if (branch === 0) {
    const track = rng.pick(GRID_TRACKS);
    const gap = rng.pick(GRID_GAPS);
    const span = rng.pick([2, 2, 3]);
    const filler = span === 2 && rng.next() < 0.4;
    const columns = filler ? rng.pick([4, 5]) : span + 1 + rng.int(3);
    const declarations = ['display: grid', `grid-template-columns: ${gridColumns(columns, track, rng.next() < 0.6)}`, `gap: ${gap}px`];
    const itemRule = block('.item', [`grid-column: span ${span}`]);
    const css = filler
      ? `${block('.grid', declarations)}\n\n${block('.first', ['grid-column: span 2'])}\n\n${itemRule}`
      : `${block('.grid', declarations)}\n\n${itemRule}`;
    const markup = `<div class="grid">${filler ? '<div class="first"></div>' : ''}<div class="item"></div></div>`;
    const width = span * track + (span - 1) * gap;
    const placement = filler
      ? {
          en: ' Auto-placement chooses the first free tracks, but the width only depends on how many tracks the item spans.',
          da: ' Den automatiske placering vælger de første ledige kolonner, men bredden afhænger kun af, hvor mange kolonner elementet spænder over.',
        }
      : { en: '', da: '' };
    return {
      prompt: {
        en: `The grid has ${columns} columns of ${track}px with a ${gap}px gap. How wide does .item get?`,
        da: `Gridet har ${columns} kolonner på ${track}px med et gap på ${gap}px. Hvor bred bliver .item?`,
      },
      explanation: {
        en: `.item spans ${span} tracks, so its width is ${span} × ${track}px plus ${span - 1 === 1 ? 'the inner gap' : `the ${span - 1} inner gaps`} of ${gap}px: ${px(width)}.${placement.en}`,
        da: `.item spænder over ${span} kolonner, så bredden er ${span} × ${track}px plus ${span - 1 === 1 ? 'det indre gap' : `de ${span - 1} indre gaps`} på ${gap}px: ${px(width)}.${placement.da}`,
      },
      answer: px(width),
      distractors: distinct(px(width), [px(span * track), px(span * track + span * gap), px((span + 1) * track)]),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: '.item', result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // Line-based placement: how many columns a start/end or start/span pair covers.
  if (branch === 1) {
    const track = rng.pick([100, 110, 120, 130]);
    const gap = rng.pick([10, 12, 16, 20]);
    const count = rng.pick([2, 2, 3]);
    const start = 1 + rng.int(2);
    const end = start + count;
    const columns = end - 1 + rng.int(2);
    const spanSyntax = rng.next() < 0.5;
    const placement = spanSyntax ? `${start} / span ${count}` : `${start} / ${end}`;
    const css = `${block('.grid', ['display: grid', `grid-template-columns: ${gridColumns(columns, track, rng.next() < 0.6)}`, `gap: ${gap}px`])}\n\n${block('.item', [`grid-column: ${placement}`])}`;
    const markup = '<div class="grid"><div class="item"></div></div>';
    return {
      prompt: {
        en: `The grid has ${columns} columns of ${track}px with a ${gap}px gap. How many columns does .item cover?`,
        da: `Gridet har ${columns} kolonner på ${track}px med et gap på ${gap}px. Hvor mange kolonner dækker .item?`,
      },
      explanation: spanSyntax
        ? {
            en: `\`${placement}\` keeps the start line ${start} and asks for ${count} tracks, so .item covers ${count} columns.`,
            da: `\`${placement}\` beholder startlinjen ${start} og beder om ${count} spor, så .item dækker ${count} kolonner.`,
          }
        : {
            en: `\`${placement}\` starts at column line ${start} and ends at line ${end}, which covers ${count} columns.`,
            da: `\`${placement}\` starter ved kolonnelinje ${start} og slutter ved linje ${end}, hvilket dækker ${count} kolonner.`,
          },
      answer: String(count),
      distractors: distinct(String(count), [count + 1, count - 1, count + 2, columns, columns + 1].map(String)).slice(0, 3),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({
        css,
        markup,
        target: '.item',
        result: `return String(Math.round((rect.width + ${gap}) / ${track + gap}));`,
      }),
    };
  }

  // Auto-placement: where a later item lands after a placed one.
  if (branch === 2) {
    const track = rng.pick([100, 110, 120, 130]);
    const gap = rng.pick([10, 12, 16, 20]);
    const first = rng.pick(['span 2', 'span 2', '1 / 3', 'span 3', 'auto']);
    const columns = first === 'span 3' ? 4 : rng.pick([3, 4]);
    const start = first === 'auto' ? 2 : first === 'span 3' ? 4 : 3;
    const covered = first === 'auto' ? 1 : first === 'span 3' ? 3 : 2;
    const firstRule = first === 'auto' ? '' : `\n\n${block('.first', [`grid-column: ${first}`])}`;
    const css = `${block('.grid', ['display: grid', `grid-template-columns: ${gridColumns(columns, track, rng.next() < 0.6)}`, `gap: ${gap}px`])}${firstRule}`;
    const markup = '<div class="grid"><div class="first"></div><div class="item"></div></div>';
    const wrong = start === 2 ? [1, 3, 4] : start === 3 ? [2, 1, 4] : [3, 2, 1];
    return {
      prompt: {
        en: revised
          ? 'The grid has exactly two direct children, .first followed by .item. At which column line does .item start?'
          : '.first is placed before .item in the HTML. At which column line does .item start?',
        da: revised
          ? 'Gridet har præcis to direkte børn: .first efterfulgt af .item. Ved hvilken kolonnelinje starter .item?'
          : ".first står før .item i HTML'en. Ved hvilken kolonnelinje starter .item?",
      },
      explanation:
        first === 'auto'
          ? {
              en: 'With no placement rules, auto-placement fills the row in order: .first takes column 1, so .item starts at line 2.',
              da: 'Uden placeringsregler placeres begge elementer automatisk i rækkefølge: .first får kolonne 1, så .item starter ved linje 2.',
            }
          : {
              en: `.first covers the first ${covered} columns, so the next free cell starts at line ${start}; auto-placement puts .item there.`,
              da: `.first fylder de første ${covered} kolonner, så den næste ledige celle begynder ved linje ${start}; den automatiske placering sætter .item der.`,
            },
      answer: String(start),
      distractors: wrong.map(String),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({
        css,
        markup,
        target: '.item',
        reference: '.grid',
        result: `return String(Math.round((rect.left - reference.left) / ${track + gap}) + 1);`,
      }),
    };
  }

  // `1 / -1` spans the whole explicit grid, gaps included.
  if (branch === 3) {
    const track = rng.pick(GRID_TRACKS);
    const gap = rng.pick(GRID_GAPS);
    const columns = rng.pick([3, 4]);
    const css = `${block('.grid', ['display: grid', `grid-template-columns: ${gridColumns(columns, track, rng.next() < 0.6)}`, `gap: ${gap}px`])}\n\n${block('.item', ['grid-column: 1 / -1'])}`;
    const markup = '<div class="grid"><div class="item"></div></div>';
    const width = columns * track + (columns - 1) * gap;
    return {
      prompt: {
        en: `The grid has ${columns} columns of ${track}px with a ${gap}px gap. How wide does .item become?`,
        da: `Gridet har ${columns} kolonner på ${track}px med et gap på ${gap}px. Hvor bred bliver .item?`,
      },
      explanation: {
        en: `\`1 / -1\` stretches from the first to the last column line, so .item spans all ${columns} columns: ${columns} × ${track}px plus ${columns - 1} gaps of ${gap}px = ${px(width)}.`,
        da: `\`1 / -1\` går fra den første til den sidste kolonnelinje, så .item spænder over alle ${columns} kolonner: ${columns} × ${track}px plus ${columns - 1} gaps på ${gap}px = ${px(width)}.`,
      },
      answer: px(width),
      distractors: distinct(px(width), [
        px(columns * track),
        px((columns - 1) * track + (columns - 2) * gap),
        px((columns + 1) * track + columns * gap),
      ]),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: '.item', result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // Placing beyond the explicit grid creates implicit tracks sized by `grid-auto-columns`.
  if (branch === 4) {
    const track = rng.pick([100, 110, 120]);
    const auto = track + rng.pick([-40, -30, 30, 40]);
    const gap = rng.pick([10, 12, 16, 20]);
    const start = rng.pick([2, 3]);
    const css = `${block('.grid', ['display: grid', `grid-template-columns: repeat(2, ${track}px)`, `grid-auto-columns: ${auto}px`, `gap: ${gap}px`])}\n\n${block('.item', [`grid-column: ${start} / span 2`])}`;
    const markup = '<div class="grid"><div class="item"></div></div>';
    const width = start === 2 ? track + gap + auto : 2 * auto + gap;
    const candidates = start === 2 ? [2 * track + gap, track + auto, track] : [2 * track + gap, auto, track];
    return {
      prompt: {
        en: `The explicit grid has 2 columns of ${track}px, and implicitly created columns get ${auto}px. How wide does .item become?`,
        da: `Det eksplicitte grid har 2 kolonner på ${track}px, og implicit oprettede kolonner får ${auto}px. Hvor bred bliver .item?`,
      },
      explanation:
        start === 2
          ? {
              en: `Column 2 is explicit, but \`span 2\` reaches one track further, so the grid creates an implicit column sized by \`grid-auto-columns\`: ${track}px + ${gap}px + ${auto}px = ${px(width)}.`,
              da: `Kolonne 2 er eksplicit, men \`span 2\` når én kolonne længere, så gridet opretter en implicit kolonne med størrelsen fra \`grid-auto-columns\`: ${track}px + ${gap}px + ${auto}px = ${px(width)}.`,
            }
          : {
              en: `The item starts beyond the explicit grid, so both of its columns are implicit tracks sized by \`grid-auto-columns\`: 2 × ${auto}px + ${gap}px = ${px(width)}.`,
              da: `Elementet starter uden for det eksplicitte grid, så begge kolonner oprettes implicit med størrelsen fra \`grid-auto-columns\`: 2 × ${auto}px + ${gap}px = ${px(width)}.`,
            },
      answer: px(width),
      distractors: distinct(px(width), candidates.map(px)),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: '.item', result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // The same span arithmetic runs down the rows: `grid-row: span N` sets the height.
  const row = rng.pick([70, 80, 90, 100]);
  const gap = rng.pick(GRID_GAPS);
  const span = rng.pick([2, 2, 3]);
  const track = rng.pick([110, 120, 130]);
  const css = `${block('.grid', ['display: grid', `grid-template-columns: ${track}px`, `grid-auto-rows: ${row}px`, `gap: ${gap}px`])}\n\n${block('.item', [`grid-row: span ${span}`])}`;
  const markup = '<div class="grid"><div class="item"></div></div>';
  const height = span * row + (span - 1) * gap;
  return {
    prompt: { en: 'How tall does .item get in this grid?', da: 'Hvor høj bliver .item i dette grid?' },
    explanation: {
      en: `.item spans ${span} rows of ${row}px with ${span - 1 === 1 ? 'one inner gap' : `${span - 1} inner gaps`} of ${gap}px, so its height is ${px(height)}.`,
      da: `.item spænder over ${span} rækker på ${row}px med ${span - 1 === 1 ? 'ét indre gap' : `${span - 1} indre gaps`} på ${gap}px, så dets højde er ${px(height)}.`,
    },
    answer: px(height),
    distractors: distinct(px(height), [px(span * row), px(span * row + span * gap), px((span + 1) * row)]),
    code: css,
    language: 'css',
    verifyCode: layoutCheck({ css, markup, target: '.item', result: "return Math.round(rect.height) + 'px';" }),
  };
};

/* ------------------------------------------------------------------ */
/* Note 15: which rule wins at a given viewport                        */
/* ------------------------------------------------------------------ */

const NEUTRALS = ['rgb(238, 238, 238)', 'rgb(221, 221, 221)', 'rgb(245, 245, 245)', 'rgb(255, 255, 255)'];
const ACCENTS = [
  'rgb(255, 0, 0)',
  'rgb(0, 0, 255)',
  'rgb(0, 128, 0)',
  'rgb(128, 0, 128)',
  'rgb(0, 128, 128)',
  'rgb(255, 140, 0)',
  'rgb(75, 0, 130)',
  'rgb(184, 134, 11)',
  'rgb(106, 90, 205)',
  'rgb(199, 21, 133)',
];

const mediaMatch = (rng: Rng, revised: boolean): Variant => {
  const base = rng.pick(NEUTRALS);
  const [first, second, decoy] = rng.shuffle(ACCENTS);
  const baseRule = block('.box', [`background-color: ${base}`]);
  const mediaRule = (query: string, colour: string): string =>
    `@media ${query} {\n  .box {\n    background-color: ${colour};\n  }\n}`;
  const prompt = (width: number, height?: number): T => ({
    en: height === undefined
      ? `The viewport is ${width}px wide. What is the background colour of .box?`
      : `The viewport is ${width}px wide and ${height}px tall. What is the background colour of .box?`,
    da: height === undefined
      ? `Viewporten er ${width}px bred. Hvad er baggrundsfarven på .box?`
      : `Viewporten er ${width}px bred og ${height}px høj. Hvad er baggrundsfarven på .box?`,
  });
  const branch = rng.int(4);

  // A ladder of min-width queries: nothing, one, or both match (later rule wins).
  if (branch === 0) {
    const narrow = rng.pick([500, 560, 600, 640]);
    const wide = narrow + rng.pick([160, 200, 240]);
    const zone = rng.int(3);
    const width = zone === 0
      ? narrow - rng.pick([80, 120, 160])
      : zone === 1
        ? narrow + rng.pick([40, 80, 120])
        : wide + rng.pick([40, 80, 120]);
    const answer = zone === 0 ? base : zone === 1 ? first : second;
    const css = [baseRule, mediaRule(`(min-width: ${narrow}px)`, first), mediaRule(`(min-width: ${wide}px)`, second)].join('\n\n');
    return {
      prompt: prompt(width),
      explanation:
        zone === 0
          ? {
              en: `Below ${narrow}px neither query matches, so the base rule keeps .box at ${answer}.`,
              da: `Under ${narrow}px matcher ingen af media queries, så basisreglen holder .box på ${answer}.`,
            }
          : zone === 1
            ? {
                en: `At ${width}px only the ${narrow}px query matches, so .box gets ${first}; the ${wide}px rule needs a wider viewport.`,
                da: `Ved ${width}px matcher kun queryen med ${narrow}px, så .box får ${first}; reglen med ${wide}px kræver en bredere viewport.`,
              }
            : {
                en: `Both queries match at ${width}px, and with equal specificity the later rule wins, so ${second} replaces ${first}.`,
                da: `Begge queries matcher ved ${width}px, og ved samme specificitet vinder den sidste regel, så ${second} erstatter ${first}.`,
              },
      answer,
      distractors: distinct(answer, zone === 0 ? [first, second, decoy] : zone === 1 ? [base, second, decoy] : [first, base, decoy]),
      code: css,
      language: 'css',
      verifyCode: mediaCheck(css, width, 600),
    };
  }

  // max-width includes its boundary: exactly at the line the query still matches.
  if (branch === 1) {
    const boundary = rng.pick([480, 560, 640, 720]);
    const atBoundary = rng.next() < 0.5;
    const width = atBoundary ? boundary : boundary + rng.pick([20, 40]);
    const answer = atBoundary ? first : base;
    const css = [baseRule, mediaRule(`(max-width: ${boundary}px)`, first)].join('\n\n');
    return {
      prompt: prompt(width),
      explanation: atBoundary
        ? {
            en: `max-width includes its boundary, so the query also matches at exactly ${boundary}px and .box gets ${first}.`,
            da: `max-width tæller sin grænseværdi med, så queryen matcher også præcis ved ${boundary}px, og .box får ${first}.`,
          }
        : {
            en: `At ${width}px the viewport is wider than ${boundary}px, so the max-width query does not match and the colour stays ${base}.`,
            da: `Ved ${width}px er viewporten bredere end ${boundary}px, så max-width-queryen matcher ikke, og farven forbliver ${base}.`,
          },
      answer,
      distractors: distinct(answer, atBoundary ? [base, decoy, second] : [first, decoy, second]),
      code: css,
      language: 'css',
      verifyCode: mediaCheck(css, width, 600),
    };
  }

  // Comma-separated queries are alternatives; orientation reads the viewport shape.
  if (branch === 2) {
    const minimum = rng.pick([640, 700, 760]);
    const scene = rng.pick(['portrait', 'portrait', 'wide', 'small']);
    const width = scene === 'wide' ? 860 : 520;
    const height = scene === 'portrait' ? 760 : scene === 'wide' ? 520 : 320;
    const answer = scene === 'small' ? base : first;
    const css = [baseRule, mediaRule(`(min-width: ${minimum}px), (orientation: portrait)`, first)].join('\n\n');
    return {
      prompt: prompt(width, height),
      explanation:
        scene === 'portrait'
          ? {
              en: `The width condition fails at ${width}px, but a comma joins alternatives: the ${width} × ${height}px viewport is portrait, so ${first} applies.`,
              da: `Breddebetingelsen fejler ved ${width}px, men et komma samler alternativer: viewporten på ${width} × ${height}px er portrait, så ${first} gælder.`,
            }
          : scene === 'wide'
            ? {
                en: `The viewport is landscape, but ${width}px satisfies min-width: ${minimum}px — with comma-separated alternatives one match is enough, so the colour is ${first}.`,
                da: `Viewporten er landscape, men ${width}px opfylder min-width: ${minimum}px — ved komma-adskilte alternativer er ét match nok, så farven er ${first}.`,
              }
            : {
                en: `The viewport is ${width}px wide (below the ${minimum}px minimum) and landscape (width ${revised ? '>' : '≥'} height), so neither alternative matches and the colour stays ${base}.`,
                da: `Viewporten er ${width}px bred (under minimumet på ${minimum}px) og landscape (bredde ${revised ? '>' : '≥'} højde), så ingen af alternativerne matcher, og farven forbliver ${base}.`,
              },
      answer,
      distractors: distinct(answer, scene === 'small' ? [first, decoy, second] : [base, decoy, second]),
      code: css,
      language: 'css',
      verifyCode: mediaCheck(css, width, height),
    };
  }

  // rem in media conditions uses the browser's initial font size, not the authored root size.
  const authored = block('html', ['font-size: 20px']);
  const useMin = rng.next() < 0.5;
  const inside = rng.next() < 0.5;
  const width = useMin ? (inside ? 768 : 700) : inside ? 480 : 520;
  const query = useMin ? '(min-width: 48rem)' : '(max-width: 30rem)';
  const answer = inside ? first : base;
  const css = [authored, baseRule, mediaRule(query, first)].join('\n\n');
  return {
    prompt: revised ? {
      en: `Assume an initial font size of 16px. ${prompt(width).en}`,
      da: `Antag en initial skriftstørrelse på 16 px. ${prompt(width).da}`,
    } : prompt(width),
    explanation: useMin
      ? inside
        ? {
            en: `In media queries, rem uses the browser's initial font size (16px), so 48rem equals 768px — the authored html font size does not move the breakpoint. The query matches at ${width}px and .box gets ${first}.`,
            da: `I media queries bruger rem browserens startværdi for skriftstørrelse (16px), så 48rem svarer til 768px — den skrevne html-skriftstørrelse flytter ikke breakpointet. Queryen matcher ved ${width}px, og .box får ${first}.`,
          }
        : {
            en: `48rem is always evaluated against the initial font size (16 × 48 = 768px), not the authored 20px, so at ${width}px the query does not match and the colour stays ${base}.`,
            da: `48rem beregnes altid ud fra startværdien (16 × 48 = 768px) og ikke de skrevne 20px, så ved ${width}px matcher queryen ikke, og farven forbliver ${base}.`,
          }
      : inside
        ? {
            en: `30rem is 480px with the initial font size, and max-width includes its boundary, so the query matches at exactly ${width}px and .box gets ${first}.`,
            da: `30rem er 480px med startværdien, og max-width tæller sin grænseværdi med, så queryen matcher præcis ved ${width}px, og .box får ${first}.`,
          }
        : {
            en: `30rem is 480px regardless of the authored html font size, so at ${width}px the query does not match and the colour stays ${base}.`,
            da: `30rem er 480px uanset den skrevne html-skriftstørrelse, så ved ${width}px matcher queryen ikke, og farven forbliver ${base}.`,
          },
    answer,
    distractors: distinct(answer, inside ? [base, decoy, second] : [first, decoy, second]),
    code: css,
    language: 'css',
    verifyCode: mediaCheck(css, width, 600),
  };
};

/* ------------------------------------------------------------------ */
/* Note 10: grow, shrink, basis and gap in a flex row                  */
/* ------------------------------------------------------------------ */

const FLEX_CONTAINERS = [560, 600, 620, 640, 660, 680];

const flexPrompt = (container: number, items: readonly string[], asked: string, revised: boolean): T => {
  const names = items.map((item) => `.${item}`);
  return {
    en: `The flex container .row is ${container}px wide and contains ${names.join(', ').replace(/, ([^,]*)$/, ' and $1')}.${revised ? ' The flex items are empty.' : ''} How wide does .${asked} become?`,
    da: `Flexbeholderen .row er ${container}px bred og indeholder ${names.join(', ').replace(/, ([^,]*)$/, ' og $1')}.${revised ? ' Flex-elementerne er tomme.' : ''} Hvor bred bliver .${asked}?`,
  };
};

const flexGrow = (rng: Rng, revised: boolean): Variant => {
  const branch = rng.int(5);

  // Grow factors split the free space from zero bases proportionally.
  if (branch === 0) {
    const container = rng.pick([600, 900]);
    const triples: Array<{ grows: number[]; ask: readonly number[] }> = [
      { grows: [1, 2, 3], ask: [0, 1, 2] },
      { grows: [1, 3, 2], ask: [0, 1, 2] },
      { grows: [2, 1, 3], ask: [0, 1, 2] },
      { grows: [3, 2, 1], ask: [0, 1, 2] },
      { grows: [1, 1, 2], ask: [2] },
      { grows: [2, 2, 1], ask: [2] },
      { grows: [1, 2, 2], ask: [0] },
    ];
    const chosen = rng.pick(triples);
    const ask = rng.pick(chosen.ask);
    const letters = ['a', 'b', 'c'];
    const sum = chosen.grows.reduce((total, grow) => total + grow, 0);
    const width = (container * chosen.grows[ask]) / sum;
    const css = `${block('.row', ['display: flex', `width: ${container}px`])}\n\n${letters
      .map((letter, index) => block(`.${letter}`, [`flex: ${chosen.grows[index]} 1 0%`]))
      .join('\n\n')}`;
    const markup = `<div class="row">${letters.map((letter) => `<div class="${letter}"></div>`).join('')}</div>`;
    return {
      prompt: flexPrompt(container, letters, letters[ask], revised),
      explanation: {
        en: `All three items start from a 0% basis, so the whole ${container}px is free space, and the grow factors split it: ${chosen.grows[ask]} out of ${sum} gives ${px(width)}.`,
        da: `Alle tre elementer starter med en basis på 0%, så hele ${container}px er ledig plads, som grow-faktorerne deler: ${chosen.grows[ask]} ud af ${sum} giver ${px(width)}.`,
      },
      answer: px(width),
      distractors: distinct(px(width), [
        px(container / 3),
        ...letters
          .map((_, index) => px((container * chosen.grows[index]) / sum))
          .filter((_, index) => index !== ask),
        px(Math.round((container * chosen.grows[ask]) / (sum + 1))),
      ]),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: `.${letters[ask]}`, result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // Equal grow factors share the extra space equally, so the final sizes stay different.
  if (branch === 1) {
    const basisA = rng.pick([100, 150, 200, 250]);
    const basisB = basisA + rng.pick([50, 100, 150]);
    const extra = rng.pick([50, 75, 100]);
    const container = basisA + basisB + 2 * extra;
    const askB = rng.next() < 0.5;
    const basis = askB ? basisB : basisA;
    const width = basis + extra;
    const css = `${block('.row', ['display: flex', `width: ${container}px`])}\n\n${block('.a', [`flex: 1 1 ${basisA}px`])}\n\n${block('.b', [`flex: 1 1 ${basisB}px`])}`;
    const markup = '<div class="row"><div class="a"></div><div class="b"></div></div>';
    return {
      prompt: flexPrompt(container, ['a', 'b'], askB ? 'b' : 'a', revised),
      explanation: {
        en: `Both grow factors are 1, so the ${2 * extra}px of extra space is split evenly: .${askB ? 'b' : 'a'} keeps its ${basis}px basis and gains ${extra}px more.`,
        da: `Begge grow-faktorer er 1, så de ${2 * extra}px ekstra plads fordeles ligeligt: .${askB ? 'b' : 'a'} beholder sin basis på ${basis}px og får ${extra}px mere.`,
      },
      answer: px(width),
      distractors: distinct(px(width), [
        px(container / 2),
        px(basis),
        px(askB ? basisA + extra : basisB + extra),
        px(basis + 2 * extra),
      ]),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: askB ? '.b' : '.a', result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // Overflowing lines shrink proportionally to the bases, not by equal amounts.
  if (branch === 2) {
    const bases = rng.pick([[300, 200], [400, 200], [400, 300], [300, 200, 100]]);
    const total = bases.reduce((sum, basis) => sum + basis, 0);
    const overflows = [90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240].filter(
      (overflow) => overflow < total && bases.every((basis) => (overflow * basis) % total === 0),
    );
    const overflow = rng.pick(overflows);
    const container = total - overflow;
    const ask = rng.int(bases.length);
    const letters = ['a', 'b', 'c'].slice(0, bases.length);
    const loss = (overflow * bases[ask]) / total;
    const width = bases[ask] - loss;
    const css = `${block('.row', ['display: flex', `width: ${container}px`])}\n\n${letters
      .map((letter, index) => block(`.${letter}`, [`flex: 1 1 ${bases[index]}px`]))
      .join('\n\n')}`;
    const markup = `<div class="row">${letters.map((letter) => `<div class="${letter}"></div>`).join('')}</div>`;
    const equalLoss = bases[ask] - Math.round(overflow / bases.length);
    return {
      prompt: flexPrompt(container, letters, letters[ask], revised),
      explanation: {
        en: `The bases total ${total}px inside a ${container}px container, so the items must give up ${overflow}px. ${revised ? 'All shrink factors are 1, so shrink is proportional to the bases' : 'Shrink is proportional to the bases'}, so .${letters[ask]} loses ${loss}px (${overflow} × ${bases[ask]}/${total}) and ends at ${px(width)}.`,
        da: `Basisstørrelserne giver i alt ${total}px i en beholder på ${container}px, så elementerne må afgive ${overflow}px. ${revised ? 'Alle flex-shrink-værdier er 1, så elementerne krymper i forhold til deres basisstørrelser' : 'Krympning er proportional med basisstørrelserne'}, så .${letters[ask]} mister ${loss}px (${overflow} × ${bases[ask]}/${total}) og ender på ${px(width)}.`,
      },
      answer: px(width),
      distractors: distinct(px(width), [
        px(equalLoss),
        ...bases
          .map((basis) => px(basis - (overflow * basis) / total))
          .filter((_, index) => index !== ask),
        px(bases[ask]),
      ]),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: `.${letters[ask]}`, result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // `flex: none` is 0 0 auto: one item keeps its size while the other takes the rest.
  if (branch === 3) {
    const fixed = rng.pick([120, 150, 180, 200]);
    const container = rng.pick(FLEX_CONTAINERS.filter((value) => value !== 3 * fixed));
    const askB = rng.next() < 0.5;
    const css = `${block('.row', ['display: flex', `width: ${container}px`])}\n\n${block('.a', ['flex: none', `width: ${fixed}px`])}\n\n${block('.b', ['flex: 1 1 0%'])}`;
    const markup = '<div class="row"><div class="a"></div><div class="b"></div></div>';
    return {
      prompt: flexPrompt(container, ['a', 'b'], askB ? 'b' : 'a', revised),
      explanation: askB
        ? {
            en: `flex: none expands to 0 0 auto, so .a keeps its ${fixed}px and never grows; .b starts from a 0% basis and takes the remaining ${container - fixed}px.`,
            da: `flex: none udvides til 0 0 auto, så .a beholder sine ${fixed}px og vokser aldrig; .b starter med en basis på 0% og tager de resterende ${container - fixed}px.`,
          }
        : {
            en: `flex: none expands to 0 0 auto — no growing and no shrinking — so .a stays at ${fixed}px while .b absorbs the remaining ${container - fixed}px.`,
            da: `flex: none udvides til 0 0 auto — hverken vækst eller krympning — så .a bliver på ${fixed}px, mens .b tager de resterende ${container - fixed}px.`,
          },
      answer: px(askB ? container - fixed : fixed),
      distractors: distinct(px(askB ? container - fixed : fixed), askB
        ? [px(container / 2), px(fixed), px((container - fixed) / 2)]
        : [px(container / 2), px(fixed + (container - fixed) / 2), px(container - fixed)]),
      code: css,
      language: 'css',
      verifyCode: layoutCheck({ css, markup, target: askB ? '.b' : '.a', result: "return Math.round(rect.width) + 'px';" }),
    };
  }

  // The gap comes off the container before grow shares the rest.
  const container = rng.pick(FLEX_CONTAINERS);
  const gap = rng.pick([20, 30, 40]);
  const each = (container - gap) / 2;
  const css = `${block('.row', ['display: flex', `width: ${container}px`, `gap: ${gap}px`])}\n\n${block('.a', ['flex: 1 1 0%'])}\n\n${block('.b', ['flex: 1 1 0%'])}`;
  const markup = '<div class="row"><div class="a"></div><div class="b"></div></div>';
  return {
    prompt: flexPrompt(container, ['a', 'b'], 'a', revised),
    explanation: {
      en: `The ${gap}px gap is subtracted first, leaving ${container - gap}px to share, so each zero-basis item gets ${px(each)}; the gap belongs to neither item.`,
      da: `Mellemrummet på ${gap}px trækkes fra først, så der er ${container - gap}px tilbage at fordele; hvert element med 0% i basis får ${px(each)}, og mellemrummet er ikke en del af nogen af dem.`,
    },
    answer: px(each),
    distractors: distinct(px(each), [px(container / 2), px((container - gap) / 2 + gap), px((container - 2 * gap) / 2)]),
    code: css,
    language: 'css',
    verifyCode: layoutCheck({ css, markup, target: '.a', result: "return Math.round(rect.width) + 'px';" }),
  };
};

export const generators: QuestionGenerator[] = [
  ...revisedTemplate('grid-span', 'web.css.11-grid', 'Placing items', 'browser', (rng, revised) => {
    const variant = gridSpan(rng, revised);
    if (!revised) return variant;
    return {
      ...variant,
      prompt: {
        en: `${variant.prompt.en} Assume empty grid items and no other CSS.`,
        da: `${variant.prompt.da} Antag, at grid-elementerne er tomme, og at der ikke er anden CSS.`,
      },
    };
  }),
  ...revisedTemplate('media-match', 'web.css.15-media-queries', 'Width ranges and units', 'browser', mediaMatch),
  ...revisedTemplate('flex-grow', 'web.css.10-flexbox', 'Growing, shrinking, and basis', 'browser', flexGrow),
];
