import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import type { T } from '../../pools/types';
import { revisedTemplate, template } from '../template';

interface Variant {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  code: string;
  verifyCode: string;
}

const ROOT_FONT = 16;

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

const COLOR_PALETTE = [
  'rgb(31, 95, 191)',
  'rgb(185, 28, 28)',
  'rgb(21, 128, 61)',
  'rgb(147, 51, 234)',
  'rgb(234, 88, 12)',
  'rgb(15, 118, 110)',
  'rgb(161, 98, 7)',
  'rgb(190, 24, 93)',
];

const CLASS_NAMES = ['card', 'panel', 'notice', 'callout', 'banner', 'tile', 'summary', 'teaser'];
const ID_NAMES = ['save', 'note', 'summary', 'alert', 'hero', 'promo', 'invoice', 'profile'];

function colors(rng: Rng, count: number): string[] {
  return rng.shuffle(COLOR_PALETTE).slice(0, count);
}

function classNames(rng: Rng, count: number): string[] {
  return rng.shuffle(CLASS_NAMES).slice(0, count);
}

function browserCheck(markup: string, css: string, selector: string, property: string): string {
  return [
    "document.body.style.margin = '0';",
    `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
    "const style = document.createElement('style');",
    `style.textContent = ${JSON.stringify(css)};`,
    'document.head.appendChild(style);',
    `const element = document.querySelector(${JSON.stringify(selector)});`,
    `return getComputedStyle(element).${property};`,
  ].join('\n');
}

function browserBox(markup: string, css: string, selector: string): string {
  return [
    "document.body.style.margin = '0';",
    `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
    "const style = document.createElement('style');",
    `style.textContent = ${JSON.stringify(css)};`,
    'document.head.appendChild(style);',
    `const element = document.querySelector(${JSON.stringify(selector)});`,
    'return `${element.getBoundingClientRect().width}px`;',
  ].join('\n');
}

/** The content box width, which Chromium does not report as `width` for border-box. */
function browserContentBox(markup: string, css: string, selector: string): string {
  return [
    "document.body.style.margin = '0';",
    `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
    "const style = document.createElement('style');",
    `style.textContent = ${JSON.stringify(css)};`,
    'document.head.appendChild(style);',
    `const element = document.querySelector(${JSON.stringify(selector)});`,
    'const computed = getComputedStyle(element);',
    'const content = element.clientWidth - parseFloat(computed.paddingLeft) - parseFloat(computed.paddingRight);',
    'return `${content}px`;',
  ].join('\n');
}

function px(
  answer: number,
  candidates: readonly number[],
): { answer: string; distractors: string[] } {
  const clean = (value: number) => Number(value.toFixed(2));
  const answerLabel = `${clean(answer)}px`;
  const labels = [
    ...new Set(
      [clean(answer), ...candidates.map(clean)]
        .filter(Number.isInteger)
        .filter((value) => value > 0),
    ),
  ].map((value) => `${value}px`);
  const distractors = labels.filter((label) => label !== answerLabel).slice(0, 3);
  for (const extra of [answer + 4, answer - 4, answer + 8, answer * 2, Math.round(answer / 2)]) {
    if (distractors.length >= 3) break;
    const label = `${clean(extra)}px`;
    if (
      Number.isInteger(clean(extra)) &&
      extra > 0 &&
      label !== answerLabel &&
      !distractors.includes(label)
    ) {
      distractors.push(label);
    }
  }
  return { answer: answerLabel, distractors };
}

const codeBlock = (markup: string, css: string) => `${markup}\n\n${css}`;

/* ------------------------------------------------------------------ */
/* Note 03: specificity                                                */
/* ------------------------------------------------------------------ */

function specificityBuilder(rng: Rng, revised: boolean): Variant {
  const variant = rng.int(14);
  const tag = rng.pick(['p', 'div', 'article']);
  const [first, second, third, fourth] = colors(rng, 4);

  if (variant === 0) {
    const [id] = [rng.pick(ID_NAMES)];
    const [className] = classNames(rng, 1);
    const markup = `<${tag} id="${id}" class="${className}">Message</${tag}>`;
    const rules = rng.shuffle([
      `${tag} { color: ${first}; }`,
      `.${className} { color: ${second}; }`,
      `#${id} { color: ${third}; }`,
      `* { color: ${fourth}; }`,
    ]);
    const css = rules.join('\n');
    return {
      prompt: {
        en: 'The HTML and CSS below are the element\u2019s only styles. Which colour does the browser compute for the text?',
        da: 'HTML og CSS nedenfor er elementets eneste styling. Hvilken farve beregner browseren til teksten?',
      },
      explanation: {
        en: `The ID selector #${id} has specificity (1,0,0), so it beats the class selector (0,1,0), the type selector (0,0,1) and the universal selector (0,0,0). The ID declaration therefore supplies the colour.`,
        da: `ID-vælgeren #${id} har specificitet (1,0,0) og slår derfor klassevælgeren (0,1,0), typevælgeren (0,0,1) og den universelle vælger (0,0,0). Derfor er det ID-erklæringen, der giver farven.`,
      },
      answer: third,
      distractors: [first, second, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, `#verify-root ${tag}`, 'color'),
    };
  }

  if (variant === 1) {
    const [className] = classNames(rng, 1);
    const markup = `<main><section><${tag} class="${className}">Message</${tag}></section></main>`;
    const rules = rng.shuffle([
      `main section ${tag} { color: ${first}; }`,
      `.${className} { color: ${second}; }`,
      `${tag} { color: ${third}; }`,
      `* { color: ${fourth}; }`,
    ]);
    const css = rules.join('\n');
    return {
      prompt: {
        en: 'All four rules match the same element. Which colour does the browser use for its text?',
        da: 'Alle fire regler matcher samme element. Hvilken farve bruger browseren til elementets tekst?',
      },
      explanation: {
        en: `Three type selectors give (0,0,3), but one class selector already has (0,1,0). The class column is compared before the type column, so the class declaration wins over every rule made only of types and the universal selector.`,
        da: `Tre typevælgere giver (0,0,3), men én klassevælger har allerede (0,1,0). Klasse-kolonnen sammenlignes før type-kolonnen, så klasseerklæringen vinder over alle regler, der kun består af typer og den universelle vælger.`,
      },
      answer: second,
      distractors: [first, third, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, `#verify-root ${tag}`, 'color'),
    };
  }

  if (variant === 2) {
    const [id] = [rng.pick(ID_NAMES)];
    const [a, b, c] = classNames(rng, 3);
    const markup = `<${tag} id="${id}" class="${a} ${b} ${c}">Message</${tag}>`;
    const rules = rng.shuffle([
      `#${id} { color: ${first}; }`,
      `.${a}.${b}.${c} { color: ${second}; }`,
      `.${a}.${b} { color: ${third}; }`,
      `${tag} { color: ${fourth}; }`,
    ]);
    const css = rules.join('\n');
    return {
      prompt: {
        en: 'Which calculated text colour applies to this element?',
        da: 'Hvilken beregnet tekstfarve gælder for dette element?',
      },
      explanation: {
        en: `The three-class selector has specificity (0,3,0), but an ID counts as (1,0,0). Specificity columns are not decimal digits, so the single ID still wins and its colour is used.`,
        da: `Vælgeren med tre klasser har specificitet (0,3,0), men et ID tæller som (1,0,0). Specificitetskolonnerne er ikke decimaltal, så det enkelte ID vinder stadig, og dets farve bruges.`,
      },
      answer: first,
      distractors: [second, third, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, `#verify-root ${tag}`, 'color'),
    };
  }

  if (variant === 3) {
    const id = rng.pick(ID_NAMES);
    const [className, navClass] = classNames(rng, 2);
    const markup = `<nav class="${navClass}"><a id="${id}" class="${className}" href="#main">Read more</a></nav>`;
    const rules = rng.shuffle([
      `a { color: ${first}; }`,
      `.${className} { color: ${second}; }`,
      `.${navClass} a { color: ${third}; }`,
      `a.${className}[href]:first-child { color: ${fourth}; }`,
    ]);
    const css = rules.join('\n');
    return {
      prompt: {
        en: 'The link is the first child of the nav element. Which colour does its text get?',
        da: 'Linket er det første barn af nav-elementet. Hvilken farve får dets tekst?',
      },
      explanation: {
        en: `The compound selector a.${className}[href]:first-child counts one type, one class, one attribute and one pseudo-class, which is (0,3,1). That beats .${navClass} a (0,1,1) and the single class and type selectors.`,
        da: `Den sammensatte vælger a.${className}[href]:first-child tæller én type, én klasse, ét attribut og én pseudo-klasse, altså (0,3,1). Det slår .${navClass} a (0,1,1) samt vælgerne med en enkelt klasse og type.`,
      },
      answer: fourth,
      distractors: [first, second, third],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root a', 'color'),
    };
  }

  if (variant === 5) {
    const [className] = classNames(rng, 1);
    const markup = `<div class="${className}"><p><a href="#top">Read more</a></p></div>`;
    const rules = rng.shuffle([
      `:where(.${className}) a { color: ${first}; }`,
      `.${className} a { color: ${second}; }`,
      `a { color: ${third}; }`,
      `* { color: ${fourth}; }`,
    ]);
    const css = rules.join('\n');
    return {
      prompt: {
        en: 'Which colour does the link get?',
        da: 'Hvilken farve får linket?',
      },
      explanation: {
        en: `:where() contributes zero specificity, so :where(.${className}) a counts only as a type selector, (0,0,1). .${className} a is (0,1,1) and therefore wins, because its class column is compared before the type column.`,
        da: `:where() bidrager med nul specificitet, så :where(.${className}) a kun tæller som en typevælger, (0,0,1). .${className} a er (0,1,1) og vinder derfor, fordi dens klassekolonne sammenlignes før typekolonnen.`,
      },
      answer: second,
      distractors: [first, third, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root a', 'color'),
    };
  }

  if (variant === 6) {
    const id = rng.pick(ID_NAMES);
    const markup = `<main id="${id}"><h1 class="headline">Heading</h1></main>`;
    const rules = rng.shuffle([
      `h1 { color: ${first}; }`,
      `:is(h1, #${id}) { color: ${second}; }`,
      `.headline { color: ${third}; }`,
      `* { color: ${fourth}; }`,
    ]);
    const css = rules.join('\n');
    return {
      prompt: {
        en: 'The heading matches the :is() rule through its h1 argument. Which colour is used?',
        da: 'Overskriften matcher :is()-reglen gennem sit h1-argument. Hvilken farve bruges?',
      },
      explanation: {
        en: `:is() takes the specificity of its most specific argument. The #${id} argument makes the rule (1,0,0) even when the element matches through h1, so it beats the plain h1 (0,0,1) and the class selector (0,1,0).`,
        da: `:is() får specificiteten fra sit mest specifikke argument. Argumentet #${id} gør reglen til (1,0,0), selv når elementet matcher gennem h1, så den slår den almindelige h1 (0,0,1) og klassevælgeren (0,1,0).`,
      },
      answer: second,
      distractors: [first, third, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root h1', 'color'),
    };
  }

  if (variant === 7) {
    const [className] = classNames(rng, 1);
    const markup = `<div class="${className}"><button>Save</button></div>`;
    const css = `.${className} button { color: ${first}; }\n\ndiv button { color: ${second}; }\n\nbutton { color: ${third} !important; }\n\nbutton:disabled { color: ${fourth}; }`;
    return {
      prompt: {
        en: 'Which colour does the button text get?',
        da: 'Hvilken farve får knappens tekst?',
      },
      explanation: {
        en: `!important changes a declaration\u2019s importance, not its specificity. The important author declaration beats both normal author rules even though .${className} button is the more specific selector. The :disabled rule is not relevant because the button is enabled.`,
        da: `!important ændrer en erklærings vigtighed, ikke dens specificitet. Den vigtige forfattererklæring slår begge de almindelige forfatterregler, selv om .${className} button er den mere specifikke vælger. :disabled-reglen er ikke relevant, fordi knappen er aktiveret.`,
      },
      answer: third,
      distractors: [first, second, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root button', 'color'),
    };
  }

  if (variant === 8) {
    const id = rng.pick(ID_NAMES);
    const markup = `<button id="${id}">Save</button>`;
    const css = `@layer base, components;\n\n@layer base {\n    button { color: ${fourth}; }\n    #${id} { color: ${first}; }\n}\n\n@layer components {\n    button { color: ${second}; }\n}\n\nbutton { color: ${third}; }`;
    return {
      prompt: {
        en: 'Which colour does the button get with these normal author rules?',
        da: 'Hvilken farve får knappen med disse almindelige forfatterregler?',
      },
      explanation: revised ? {
        en: `Normal declarations outside @layer outrank normal declarations inside named layers. The button rule outside the layers supplies ${third}, even though base contains a more specific ID selector.`,
        da: `Almindelige deklarationer uden for @layer har forrang for almindelige deklarationer i navngivne lag. Knappens regel uden for lagene giver ${third}, selv om base har en ID-selektor med højere specificitet.`,
      } : {
        en: `For normal author declarations an unlayered stylesheet outranks every layer. The plain button rule therefore supplies the colour, ahead of components and base, regardless of the ID used inside base.`,
        da: `For almindelige forfattererklæringer slår et ustylet stylesheet alle lag. Den almindelige knapregel giver derfor farven, foran components og base, uanset ID\u2019et inde i base.`,
      },
      answer: third,
      distractors: [first, second, fourth],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root button', 'color'),
    };
  }

  if (variant === 9) {
    const [className] = classNames(rng, 1);
    const markup = `<p class="${className}">Message <a href="#top">Read more</a></p>`;
    const css = `nav a { color: ${first}; }\n\n.${className} { color: ${second}; }\n\na { color: ${third}; }`;
    return {
      prompt: {
        en: 'The paragraph has its own colour and the link is set separately. What colour does the link text get?',
        da: 'Afsnittet har sin egen farve, og linket er stylet separat. Hvilken farve får linkets tekst?',
      },
      explanation: {
        en: `The link has its own colour declaration, so it uses ${third}. The paragraph\u2019s colour only reaches the link through inheritance, and inheritance never competes with a declaration that directly matches the element. The nav a rule does not match any element here.`,
        da: `Linket har sin egen farveerklæring og bruger derfor ${third}. Afsnittets farve når kun linket gennem nedarvning, og nedarvning konkurrerer aldrig med en erklæring, der matcher elementet direkte. Reglen nav a matcher intet element her.`,
      },
      answer: third,
      distractors: [first, second],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root a', 'color'),
    };
  }

  if (variant === 10) {
    const tag = rng.pick(['button', 'a', 'li']);
    const markup = `<div class="toolbar"><${tag}>Save</${tag}></div>`;
    const css = `section ${tag} { color: ${first}; }\n\n.toolbar ${tag} { color: ${second}; }\n\n${tag} { color: ${third}; }`;
    return {
      prompt: {
        en: 'Only two of the three rules match the element. Which colour does it get?',
        da: 'Kun to af de tre regler matcher elementet. Hvilken farve får det?',
      },
      explanation: {
        en: `The selector section ${tag} needs a section ancestor, and the markup has none, so that declaration is never relevant. Between the two rules that match, .toolbar ${tag} (0,1,1) beats ${tag} (0,0,1), so the second colour applies.`,
        da: `Vælgeren section ${tag} kræver et section-forældreelement, og det findes ikke i markup, så den erklæring er aldrig relevant. Mellem de to regler, der matcher, slår .toolbar ${tag} (0,1,1) over ${tag} (0,0,1), så den anden farve bruges.`,
      },
      answer: second,
      distractors: [first, third],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, `#verify-root ${tag}`, 'color'),
    };
  }

  if (variant === 11) {
    const [className] = classNames(rng, 1);
    const markup = `<p class="${className}">Message</p>`;
    const css = `.${className} { color: ${first}; }\n\n.${className} { color: ${second}; }\n\np { color: ${third}; }`;
    return {
      prompt: {
        en: 'Two rules have exactly the same specificity. Which colour wins?',
        da: 'To regler har præcis samme specificitet. Hvilken farve vinder?',
      },
      explanation: {
        en: `When origin, importance, layer and specificity all tie, the later declaration wins. The second .${className} rule comes after the first, so it supplies ${second}; the earlier rule and the less specific p rule are overridden.`,
        da: `Når oprindelse, vigtighed, lag og specificitet er ens, vinder den senere erklæring. Den anden .${className}-regel står efter den første og giver derfor ${second}; den tidligere regel og den mindre specifikke p-regel tilsidesættes.`,
      },
      answer: second,
      distractors: [first, third],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root p', 'color'),
    };
  }

  if (variant === 12) {
    const [className] = classNames(rng, 1);
    const markup = `<p class="${className}" style="color: ${second};">Message</p>`;
    const css = `.${className} { color: ${first}; }\n\np { color: ${third}; }`;
    return {
      prompt: {
        en: 'The paragraph carries a style attribute. Which colour does its text get?',
        da: 'Afsnittet har et style-attribut. Hvilken farve får dets tekst?',
      },
      explanation: {
        en: `A normal inline declaration outranks normal author stylesheet rules regardless of their selectors, so the inline ${second} wins. An important author rule could still beat it, but none is present here.`,
        da: `En almindelig inline-erklæring slår almindelige forfatterregler i stylesheetet uanset deres vælgere, så den inline ${second} vinder. En vigtig forfatterregel kunne stadig slå den, men der er ingen her.`,
      },
      answer: second,
      distractors: [first, third],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root p', 'color'),
    };
  }

  if (variant === 13) {
    const markup = '<div class="outer"><div class="inner"><p>Message</p></div></div>';
    const css = `@scope (.outer) {\n    p { color: ${first}; }\n}\n\n@scope (.inner) {\n    p { color: ${second}; }\n}\n\ndiv { color: ${third}; }`;
    return {
      prompt: revised ? {
        en: 'The paragraph is a descendant of both scope roots and matches both scoped p rules. Which colour does it get?',
        da: 'Afsnittet ligger under begge scope-rødder og matcher begge p-regler. Hvilken farve får det?',
      } : {
        en: 'Both scope roots match the paragraph through its ancestors. Which colour does it get?',
        da: 'Begge scope-rødder matcher afsnittet gennem dets forfædre. Hvilken farve får det?',
      },
      explanation: {
        en: `The two scoped rules tie on specificity, so @scope proximity decides: the nearer scope root wins. .inner is one ancestor hop from the paragraph and .outer is two, so the rule scoped to .inner supplies the colour.`,
        da: `De to scopede regler har samme specificitet, så @scope-nærheden afgør det: den nærmeste scope-rod vinder. .inner er ét led fra afsnittet, og .outer er to, så reglen scopet til .inner giver farven.`,
      },
      answer: second,
      distractors: [first, third],
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root p', 'color'),
    };
  }

  const [id] = [rng.pick(ID_NAMES)];
  const [className] = classNames(rng, 1);
  const markup = `<form class="${className}"><input id="${id}" type="email" value="student@example.dk"></form>`;
  const rules = rng.shuffle([
    `input { color: ${first}; }`,
    `[type="email"] { color: ${second}; }`,
    `.${className} input { color: ${third}; }`,
    `* { color: ${fourth}; }`,
  ]);
  const css = rules.join('\n');
  return {
    prompt: {
      en: 'Which colour does the browser apply to the text in the input?',
      da: 'Hvilken farve anvender browseren på teksten i inputfeltet?',
    },
    explanation: {
      en: `The attribute selector [type="email"] and the class selector both count in the B column, but .${className} input adds a type selector in C, giving (0,1,1). It beats the attribute selector (0,1,0) and the type selector (0,0,1).`,
      da: `Attributvælgeren [type="email"] og klassevælgeren tæller begge i B-kolonnen, men .${className} input tilføjer en typevælger i C og giver (0,1,1). Den slår attributvælgeren (0,1,0) og typevælgeren (0,0,1).`,
    },
    answer: third,
    distractors: [first, second, fourth],
    code: codeBlock(markup, css),
    verifyCode: browserCheck(markup, css, '#verify-root input', 'color'),
  };
}

/* ------------------------------------------------------------------ */
/* Note 04: units, focused on em                                       */
/* ------------------------------------------------------------------ */

function unitBuilder(rng: Rng, revised: boolean, explicitRoot = false): Variant {
  const variant = rng.int(16);
  const parentPx = rng.pick([16, 20, 24, 32]);

  if (variant === 0) {
    const parentRem = parentPx / ROOT_FONT;
    const factor = rng.pick([1.25, 1.5, 1.75, 2]);
    const answer = parentPx * factor;
    const tag = rng.pick(['h2', 'h3', 'p']);
    const markup = `<article class="card"><${tag}>Title</${tag}></article>`;
    const css = `.card {\n    font-size: ${parentRem}rem;\n}\n\n.card ${tag} {\n    font-size: ${factor}em;\n}`;
    const options = px(answer, [parentPx, ROOT_FONT * factor, parentPx + ROOT_FONT]);
    return {
      prompt: {
        en: `The root font size is the browser default, 16px. What computed font size does the inner ${tag} get?`,
        da: `Rodelementets fontstørrelse er browserens standard, 16px. Hvilken beregnet fontstørrelse får den indre ${tag}?`,
      },
      explanation: {
        en: `For font-size, em is relative to the parent\u2019s computed font size. The card\u2019s font size is ${parentPx}px, so ${factor}em gives ${answer}px. A common mistake is to multiply by the root\u2019s 16px instead.`,
        da: `For font-size er em relativ til forælderens beregnede fontstørrelse. Kortets fontstørrelse er ${parentPx}px, så ${factor}em giver ${answer}px. En almindelig fejl er at gange med rodens 16px i stedet.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, `#verify-root ${tag}`, 'fontSize'),
    };
  }

  if (variant === 1) {
    const factor = rng.pick([1.5, 2, 2.5, 0.75]);
    const answer = parentPx * factor;
    const markup = '<article class="card"><p>Text</p></article>';
    const css = `.card {\n    font-size: ${parentPx}px;\n    padding: ${factor}em 1rem;\n}`;
    const options = px(answer, [ROOT_FONT * factor, parentPx, ROOT_FONT, answer + ROOT_FONT]);
    return {
      prompt: {
        en: 'What is the card\u2019s computed padding-top?',
        da: 'Hvad er kortets beregnede padding-top?',
      },
      explanation: {
        en: `On an ordinary length such as padding, em uses the element\u2019s own font size, not the root\u2019s. The card has ${parentPx}px text, so ${factor}em padding is ${answer}px; the 1rem horizontal padding is a separate value.`,
        da: `På en almindelig længde som padding bruger em elementets egen fontstørrelse, ikke rodens. Kortet har ${parentPx}px tekst, så ${factor}em padding er ${answer}px; den vandrette 1rem-padding er en anden værdi.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .card', 'paddingTop'),
    };
  }

  if (variant === 2) {
    const [first, second] = rng.pick([
      [1.5, 1.5],
      [1.5, 2],
      [1.25, 2],
      [2, 0.75],
    ]);
    const answer = parentPx * first * second;
    const markup = '<article class="card"><ul><li>Item</li></ul></article>';
    const css = `.card {\n    font-size: ${parentPx}px;\n}\n\n.card ul {\n    font-size: ${first}em;\n}\n\n.card ul li {\n    font-size: ${second}em;\n}`;
    const options = px(answer, [
      parentPx * first,
      parentPx * second,
      parentPx,
      ROOT_FONT * first * second,
    ]);
    return {
      prompt: {
        en: 'What computed font size does the list item get?',
        da: 'Hvilken beregnet fontstørrelse får listeelementet?',
      },
      explanation: {
        en: `Each em resolves against its own parent\u2019s computed size, so nested em values compound: ${parentPx}px × ${first} = ${parentPx * first}px, then × ${second} = ${answer}px. rem would have stayed tied to the root instead.`,
        da: `Hver em beregnes ud fra sin egen forælders beregnede størrelse, så indlejrede em-værdier ganger hinanden: ${parentPx}px × ${first} = ${parentPx * first}px og derefter × ${second} = ${answer}px. rem ville i stedet være bundet til roden.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root li', 'fontSize'),
    };
  }

  if (variant === 3) {
    const factor = rng.pick([5, 8, 10, 12]);
    const answer = parentPx * factor;
    const markup = '<div class="box">Content</div>';
    const css = `.box {\n    font-size: ${parentPx}px;\n    width: ${factor}em;\n}`;
    const options = px(answer, [
      ROOT_FONT * factor,
      parentPx,
      answer - parentPx,
      answer + parentPx,
    ]);
    return {
      prompt: {
        en: 'What computed width does the box get?',
        da: 'Hvilken beregnet bredde får boksen?',
      },
      explanation: {
        en: `A width in em uses the element\u2019s own computed font size. The box sets ${parentPx}px, so ${factor}em is ${answer}px. Changing the font size on the box would change its width too.`,
        da: `En bredde i em bruger elementets egen beregnede fontstørrelse. Boksen sætter ${parentPx}px, så ${factor}em er ${answer}px. Ændres fontstørrelsen på boksen, ændres bredden også.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .box', 'width'),
    };
  }

  if (variant === 4) {
    const percent = rng.pick([125, 150, 200, 75]);
    const base = (ROOT_FONT * percent) / 100;
    const factor = rng.pick([1.25, 1.5, 2, 0.75]);
    const answer = base * factor;
    const markup = '<article class="card"><p>Text</p></article>';
    const css = `.card {\n    font-size: ${percent}%;\n}\n\n.card p {\n    font-size: ${factor}em;\n}`;
    const options = px(answer, [base, ROOT_FONT * factor, answer + base, ROOT_FONT]);
    return {
      prompt: {
        en: 'The root font size is 16px. What computed font size does the paragraph get?',
        da: 'Rodelementets fontstørrelse er 16px. Hvilken beregnet fontstørrelse får afsnittet?',
      },
      explanation: {
        en: `The card\u2019s ${percent}% font size first resolves against the inherited 16px, giving ${base}px. The paragraph\u2019s ${factor}em then uses that ${base}px parent size, so the result is ${answer}px.`,
        da: `Kortets fontstørrelse på ${percent}% beregnes først ud fra de arvede 16px og giver ${base}px. Afsnittets ${factor}em bruger derefter forælderens ${base}px, så resultatet er ${answer}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, `html {\n    font-size: 16px;\n}\n\n${css}`),
      verifyCode: browserCheck(
        markup,
        `html { font-size: 16px; }\n${css}`,
        '#verify-root p',
        'fontSize',
      ),
    };
  }

  if (variant === 5) {
    const factor = rng.pick([0.25, 0.5, 0.75, 1]);
    const answer = parentPx * factor;
    const markup = '<span class="tag">New</span>';
    const css = `.tag {\n    font-size: ${parentPx}px;\n    border: ${factor}em solid rgb(31, 41, 55);\n}`;
    const options = px(answer, [ROOT_FONT * factor, parentPx, 1, answer + parentPx]);
    return {
      prompt: {
        en: 'What computed border-top-width does the tag get?',
        da: 'Hvilken beregnet border-top-width får tagget?',
      },
      explanation: {
        en: `Border widths given in em use the element\u2019s own font size. With ${parentPx}px text, ${factor}em is ${answer}px; the root font size plays no part here.`,
        da: `Kantbredder angivet i em bruger elementets egen fontstørrelse. Med ${parentPx}px tekst er ${factor}em lig ${answer}px; rodens fontstørrelse spiller ingen rolle her.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .tag', 'borderTopWidth'),
    };
  }

  if (variant === 6) {
    const rootPx = rng.pick([20, 22, 24, 25]);
    const factor = rng.pick([4, 6, 8, 10, 12]);
    const answer = rootPx * factor;
    const markup = '<article class="card"><div class="inner">Content</div></article>';
    const css = `html {\n    font-size: ${rootPx}px;\n}\n\n.card {\n    font-size: 12px;\n}\n\n.inner {\n    width: ${factor}rem;\n}`;
    const options = px(answer, [
      ROOT_FONT * factor,
      rootPx * (factor / 2),
      answer + rootPx,
      answer - rootPx,
    ]);
    return {
      prompt: {
        en: 'What computed width does the inner box get?',
        da: 'Hvilken beregnet bredde får den indre boks?',
      },
      explanation: {
        en: `rem is tied to the root element, not to the parent. The root sets ${rootPx}px, so ${factor}rem is ${answer}px even though the card itself has 12px text.`,
        da: `rem er bundet til rodelementet, ikke til forælderen. Roden sætter ${rootPx}px, så ${factor}rem er ${answer}px, selv om kortet selv har 12px tekst.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .inner', 'width'),
    };
  }

  if (variant === 7) {
    const containerWidth = rng.pick([400, 480, 560, 640]);
    const percent = rng.pick([25, 50, 75]);
    const answer = (containerWidth * percent) / 100;
    const markup = `<div class="wrap"><div class="child">Content</div></div>`;
    const css = `.wrap {\n    width: ${containerWidth}px;\n}\n\n.child {\n    width: ${percent}%;\n}`;
    const options = px(answer, [
      containerWidth,
      answer * 2,
      containerWidth - answer,
      answer + ROOT_FONT,
    ]);
    return {
      prompt: {
        en: 'What computed width does the child get?',
        da: 'Hvilken beregnet bredde får barnet?',
      },
      explanation: {
        en: `A percentage width refers to the containing block\u2019s width, here the ${containerWidth}px parent. ${percent}% of ${containerWidth}px is ${answer}px.`,
        da: `En procentbredde refererer til bredden af det omgivende element (containing block), her forælderens ${containerWidth}px. ${percent}% af ${containerWidth}px er ${answer}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .child', 'width'),
    };
  }

  if (variant === 8) {
    const containerWidth = rng.pick([400, 480, 560, 640]);
    const percent = rng.pick([5, 10, 15]);
    const answer = (containerWidth * percent) / 100;
    const markup = `<div class="wrap"><div class="child">Content</div></div>`;
    const css = `.wrap {\n    width: ${containerWidth}px;\n}\n\n.child {\n    width: 50%;\n    padding-top: ${percent}%;\n}`;
    const options = px(answer, [
      ((containerWidth / 2) * percent) / 100,
      percent,
      containerWidth - answer,
    ]);
    return {
      prompt: {
        en: 'What is the child\u2019s computed padding-top?',
        da: 'Hvad er barnets beregnede padding-top?',
      },
      explanation: {
        en: `Percentage padding refers to the containing block\u2019s inline size (its width), not its height and not the element\u2019s own width. ${percent}% of ${containerWidth}px is ${answer}px, even though the child itself is only 50% wide.`,
        da: `Procentuel padding refererer til bredden af det omgivende element (containing block) — dens inline-størrelse — ikke dens højde og ikke elementets egen bredde. ${percent}% af ${containerWidth}px er ${answer}px, selv om barnet selv kun er 50% bredt.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .child', 'paddingTop'),
    };
  }

  if (variant === 9) {
    const minRem = rng.pick([1.25, 1.5, 1.75]);
    const maxRem = rng.pick([2.5, 3, 3.5]);
    const baseRem = rng.pick([1, 1.25]);
    const vw = rng.pick([2, 3, 4]);
    const preferred = baseRem * ROOT_FONT + (vw * 800) / 100;
    const answer = Math.min(Math.max(preferred, minRem * ROOT_FONT), maxRem * ROOT_FONT);
    const markup = '<h1 class="title">Heading</h1>';
    const css = `html {\n    font-size: 16px;\n}\n\n.title {\n    font-size: clamp(${minRem}rem, ${baseRem}rem + ${vw}vw, ${maxRem}rem);\n}`;
    const options = px(answer, [
      minRem * ROOT_FONT,
      maxRem * ROOT_FONT,
      baseRem * ROOT_FONT,
      preferred,
    ]);
    return {
      prompt: {
        en: 'The viewport is 800px wide. What computed font size does the heading get?',
        da: 'Viewporten er 800px bred. Hvilken beregnet fontstørrelse får overskriften?',
      },
      explanation: {
        en: `The preferred value is ${baseRem}rem + ${vw}vw = ${baseRem * ROOT_FONT}px + ${(vw * 800) / 100}px = ${preferred}px. clamp() keeps it between ${minRem * ROOT_FONT}px and ${maxRem * ROOT_FONT}px, so the result is ${answer}px.`,
        da: `Den foretrukne værdi er ${baseRem}rem + ${vw}vw = ${baseRem * ROOT_FONT}px + ${(vw * 800) / 100}px = ${preferred}px. clamp() holder den mellem ${minRem * ROOT_FONT}px og ${maxRem * ROOT_FONT}px, så resultatet er ${answer}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .title', 'fontSize'),
    };
  }

  if (variant === 10) {
    const containerWidth = rng.pick([480, 560, 640, 720]);
    const cap = rng.pick([40, 60, 72]);
    const answer = Math.min(containerWidth - 2 * ROOT_FONT, cap * ROOT_FONT);
    const markup = `<div class="wrap"><section class="container"><p>Text</p></section></div>`;
    const css = `.wrap {\n    width: ${containerWidth}px;\n}\n\n.container {\n    width: min(100% - 2rem, ${cap}rem);\n}`;
    const options = px(answer, [
      containerWidth - 2 * ROOT_FONT,
      cap * ROOT_FONT,
      containerWidth,
      containerWidth - ROOT_FONT,
    ]);
    return {
      prompt: {
        en: `The parent is ${containerWidth}px wide. ${explicitRoot ? 'The root font size is 16px. ' : ''}${revised ? 'What is the resulting width in pixels?' : 'What computed width does the container get?'}`,
        da: `Forælderen er ${containerWidth}px bred. ${explicitRoot ? 'Rodelementets fontstørrelse er 16px. ' : ''}${revised ? 'Hvor bred bliver containeren i pixels?' : 'Hvilken beregnet bredde får containeren?'}`,
      },
      explanation: {
        en: `min() picks the smaller of the two values. 100% − 2rem is ${containerWidth - 2 * ROOT_FONT}px, ${cap}rem is ${cap * ROOT_FONT}px, so the result is ${answer}px.`,
        da: `min() vælger den mindste af de to værdier. 100% − 2rem er ${containerWidth - 2 * ROOT_FONT}px, ${cap}rem er ${cap * ROOT_FONT}px, så resultatet er ${answer}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .container', 'width'),
    };
  }

  if (variant === 11) {
    const parentSize = rng.pick([18, 20, 24]);
    const factor = rng.pick([1.2, 1.5, 1.6, 2]);
    const childSize = rng.pick([32, 40, 48]);
    const answer = childSize * factor;
    const markup = '<article class="article"><p class="text">Text</p></article>';
    const css = `.article {\n    font-size: ${parentSize}px;\n    line-height: ${factor};\n}\n\n.text {\n    font-size: ${childSize}px;\n}`;
    const options = px(answer, [
      parentSize * factor,
      childSize,
      parentSize,
      answer + childSize / 2,
    ]);
    return {
      prompt: {
        en: revised ? 'What is the used line height of the paragraph in pixels?' : 'What computed line-height does the paragraph get?',
        da: revised ? 'Hvilken linjehøjde bruger afsnittet, målt i pixels?' : 'Hvilken beregnet line-height får afsnittet?',
      },
      explanation: {
        en: `A unitless line-height inherits as a factor, not as a fixed length. The paragraph multiplies the inherited ${factor} by its own ${childSize}px font size, giving ${answer}px; the parent\u2019s ${parentSize}px does not carry over.`,
        da: `En enhedsløs line-height nedarves som en faktor, ikke som en fast længde. Afsnittet ganger den arvede ${factor} med sin egen fontstørrelse på ${childSize}px og får ${answer}px; forælderens ${parentSize}px følger ikke med.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .text', 'lineHeight'),
    };
  }

  if (variant === 12) {
    const factor = rng.pick([5, 10, 20, 25]);
    const answer = (800 * factor) / 100;
    const markup = '<aside class="sidebar">Menu</aside>';
    const css = `.sidebar {\n    width: ${factor}vw;\n}`;
    const options = px(answer, [800 - answer, (600 * factor) / 100, factor, answer + 40]);
    return {
      prompt: {
        en: 'The viewport is 800px wide. What computed width does the sidebar get?',
        da: 'Viewporten er 800px bred. Hvilken beregnet bredde får sidepanelet?',
      },
      explanation: {
        en: `1vw is 1% of the viewport width, so ${factor}vw is ${factor}% of 800px, which is ${answer}px. The viewport height plays no part in a vw value.`,
        da: `1vw er 1% af viewportens bredde, så ${factor}vw er ${factor}% af 800px, altså ${answer}px. Viewportens højde indgår ikke i en vw-værdi.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .sidebar', 'width'),
    };
  }

  if (variant === 13) {
    const height = rng.pick([24, 32, 40]);
    const markup = '<main class="hero">Welcome</main>';
    const css = `.hero {\n    min-height: calc(10rem + ${height}px);\n}`;
    const answer = 10 * ROOT_FONT + height;
    const options = px(answer, [
      10 * ROOT_FONT,
      height,
      10 * ROOT_FONT + height * 2,
      ROOT_FONT + height,
    ]);
    return {
      prompt: {
        en: 'The root font size is 16px. What minimum height does the hero get?',
        da: 'Rodelementets fontstørrelse er 16px. Hvilken minimumshøjde får heroen?',
      },
      explanation: {
        en: `calc() combines compatible lengths: 10rem is ${10 * ROOT_FONT}px, plus ${height}px gives ${answer}px. Spaces around the + are required in calc()${revised ? '.' : ', and the unit is only written once.'}`,
        da: `calc() kombinerer kompatible længder: 10rem er ${10 * ROOT_FONT}px, og plus ${height}px giver ${answer}px. Der kræves mellemrum omkring + i calc()${revised ? '.' : ', og enheden skrives kun én gang.'}`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .hero', 'minHeight'),
    };
  }

  if (variant === 14) {
    const factor = rng.pick([40, 48, 55, 60]);
    const computed = (800 * factor) / 100;
    const markup = '<div class="bar"></div>';
    const css = `.bar {\n    width: ${factor}vw;\n    max-width: 300px;\n}`;
    const distractors = [
      `${computed}px`,
      `${800 - computed}px`,
      `${factor}px`,
      `${300 + ROOT_FONT}px`,
    ]
      .filter((label, index, all) => label !== '300px' && all.indexOf(label) === index)
      .slice(0, 3);
    return {
      prompt: {
        en: 'The viewport is 800px wide. What is the resulting width of the bar?',
        da: 'Viewporten er 800px bred. Hvor bred bliver bjælken?',
      },
      explanation: {
        en: `${factor}vw is ${computed}px, but max-width: 300px caps the used width below that value. The bar therefore ends up 300px wide.`,
        da: `${factor}vw er ${computed}px, men max-width: 300px begrænser den brugte bredde til under denne værdi. Baren bliver derfor 300px bred.`,
      },
      answer: '300px',
      distractors,
      code: codeBlock(markup, css),
      verifyCode: browserCheck(markup, css, '#verify-root .bar', 'width'),
    };
  }

  const points = rng.pick([12, 18, 24, 36]);
  const answer = Math.round((points * 96) / 72);
  const markup = '<p class="note">Printed note</p>';
  const css = `.note {\n    width: ${points}pt;\n}`;
  const options = px(answer, [points, Math.round((points * 72) / 96), answer + 16]);
  return {
    prompt: {
      en: 'What computed width does the paragraph get?',
      da: 'Hvilken beregnet bredde får afsnittet?',
    },
    explanation: {
      en: `One CSS inch is 96 CSS pixels and holds 72 points, so 1pt is 96/72 px. ${points}pt is therefore ${answer}px, a fixed CSS length unaffected by the element\u2019s font size.`,
      da: `Én CSS-tomme er 96 CSS-pixels og rummer 72 punkter, så 1pt er 96/72 px. ${points}pt er derfor ${answer}px, en fast CSS-længde, som ikke påvirkes af elementets fontstørrelse.`,
    },
    answer: options.answer,
    distractors: options.distractors,
    code: codeBlock(markup, css),
    verifyCode: browserCheck(markup, css, '#verify-root .note', 'width'),
  };
}

/* ------------------------------------------------------------------ */
/* Note 05: the box model and box-sizing                                */
/* ------------------------------------------------------------------ */

function boxBuilder(rng: Rng): Variant {
  const variant = rng.int(11);
  const width = rng.pick([240, 260, 280, 300, 320, 360]);
  const padding = rng.pick([8, 12, 16, 20, 24]);
  const border = rng.pick([2, 4, 6, 8, 10]);
  const className = rng.pick(['box', 'card', 'panel', 'frame']);
  const markup = `<div class="${className}">Content</div>`;

  if (variant === 0) {
    const answer = width + padding * 2 + border * 2;
    const css = `.${className} {\n    box-sizing: content-box;\n    width: ${width}px;\n    padding: ${padding}px;\n    border: ${border}px solid rgb(31, 41, 55);\n}`;
    const options = px(answer, [width, width + padding * 2, width + border * 2, width + padding]);
    return {
      prompt: {
        en: 'How wide is the element\u2019s border box when it is rendered?',
        da: 'Hvor bred er elementets border-box, når det vises?',
      },
      explanation: {
        en: `With content-box, the declared ${width}px covers only the content. Padding and borders are added outside it: ${width} + 2 × ${padding} + 2 × ${border} = ${answer}px for the border box.`,
        da: `Med content-box dækker den angivne ${width}px kun indholdet. Padding og kanter lægges udenpå: ${width} + 2 × ${padding} + 2 × ${border} = ${answer}px for border-boxen.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserBox(markup, css, `#verify-root .${className}`),
    };
  }

  if (variant === 1) {
    const answer = width - padding * 2 - border * 2;
    const css = `.${className} {\n    box-sizing: border-box;\n    width: ${width}px;\n    padding: ${padding}px;\n    border: ${border}px solid rgb(31, 41, 55);\n}`;
    const options = px(answer, [
      width,
      width - padding * 2,
      width - padding * 2 - border,
      width - border * 2,
    ]);
    return {
      prompt: {
        en: 'What content width does the element get?',
        da: 'Hvilken indholdsbredde får elementet?',
      },
      explanation: {
        en: `With border-box, the declared ${width}px already includes padding and borders. The content is therefore ${width} − 2 × ${padding} − 2 × ${border} = ${answer}px.`,
        da: `Med border-box omfatter de angivne ${width}px allerede padding og kanter. Indholdet er derfor ${width} − 2 × ${padding} − 2 × ${border} = ${answer}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserContentBox(markup, css, `#verify-root .${className}`),
    };
  }

  if (variant === 2) {
    const tiny = rng.pick([4, 6, 8, 10, 12]);
    const bigPadding = rng.pick([20, 22, 24]);
    const bigBorder = rng.pick([5, 6, 8]);
    const answer = bigPadding * 2 + bigBorder * 2;
    const css = `.${className} {\n    box-sizing: border-box;\n    width: ${tiny}px;\n    padding: ${bigPadding}px;\n    border: ${bigBorder}px solid rgb(31, 41, 55);\n}`;
    const options = px(answer, [
      tiny,
      tiny + bigPadding * 2 + bigBorder * 2,
      bigPadding * 2,
      bigBorder * 2,
    ]);
    return {
      prompt: {
        en: 'What rendered width does the element get with this very small declared width?',
        da: 'Hvilken bredde får elementet, når den angivne bredde er så lille?',
      },
      explanation: {
        en: `border-box cannot shrink padding and borders away. They need 2 × ${bigPadding} + 2 × ${bigBorder} = ${answer}px, so the border box stops at ${answer}px even though width is ${tiny}px.`,
        da: `border-box kan ikke krympe padding og kanter væk. De kræver 2 × ${bigPadding} + 2 × ${bigBorder} = ${answer}px, så border-boxen stopper ved ${answer}px, selv om width er ${tiny}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: browserBox(markup, css, `#verify-root .${className}`),
    };
  }

  if (variant === 3) {
    const margin = rng.pick([8, 12, 16, 20]);
    const answer = width + padding * 2 + border * 2 + margin * 2;
    const css = `.${className} {\n    box-sizing: content-box;\n    width: ${width}px;\n    padding: ${padding}px;\n    border: ${border}px solid rgb(31, 41, 55);\n    margin: ${margin}px;\n}`;
    const options = px(answer, [
      width + padding * 2 + border * 2,
      width + margin * 2,
      width + padding * 2 + margin * 2,
      width,
    ]);
    const extra = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      `const element = document.querySelector(${JSON.stringify(`#verify-root .${className}`)});`,
      'const computed = getComputedStyle(element);',
      'const total = element.getBoundingClientRect().width + parseFloat(computed.marginLeft) + parseFloat(computed.marginRight);',
      'return `${total}px`;',
    ].join('\n');
    return {
      prompt: {
        en: 'How much horizontal space does the element occupy, including both margins?',
        da: 'Hvor meget vandret plads optager elementet, inklusive begge marginer?',
      },
      explanation: {
        en: `Margins sit outside both sizing models. The border box is ${width} + 2 × ${padding} + 2 × ${border} = ${width + padding * 2 + border * 2}px, and the two ${margin}px margins make ${answer}px in total.`,
        da: `Marginer ligger uden for begge sizing-modeller. Border-boxen er ${width} + 2 × ${padding} + 2 × ${border} = ${width + padding * 2 + border * 2}px, og de to ${margin}px-marginer giver ${answer}px i alt.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: extra,
    };
  }

  if (variant === 5) {
    const margin = rng.pick([24, 28, 32, 40]);
    const markup = `<p class="first">First</p><p class="second">Second</p>`;
    const css = `p {\n    margin-block: ${margin}px;\n}`;
    const verify = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      "const first = document.querySelector('#verify-root .first').getBoundingClientRect();",
      "const second = document.querySelector('#verify-root .second').getBoundingClientRect();",
      'const gap = second.top - first.bottom;',
      'return `${gap}px`;',
    ].join('\n');
    const options = px(margin, [margin * 2, margin / 2, margin + 8]);
    return {
      prompt: {
        en: 'What vertical gap appears between the two paragraphs?',
        da: 'Hvilket lodret mellemrum opstår der mellem de to afsnit?',
      },
      explanation: {
        en: `Adjacent vertical margins collapse: the ${margin}px bottom margin and the ${margin}px top margin become one ${margin}px gap instead of adding up to ${margin * 2}px.`,
        da: `Lodrette marginer, der støder sammen, kollapser: bundmarginen på ${margin}px og topmarginen på ${margin}px bliver til ét mellemrum på ${margin}px i stedet for at lægges sammen til ${margin * 2}px.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: verify,
    };
  }

  if (variant === 6) {
    const height = rng.pick([20, 24, 32]);
    const outline = rng.pick([2, 3, 4]);
    const offset = rng.pick([2, 3, 4]);
    const markup = `<div class="plain">First</div><button class="focus">Save</button>`;
    const css = `.plain {\n    height: ${height}px;\n}\n\n.focus {\n    height: ${height}px;\n    outline: ${outline}px solid rgb(29, 78, 216);\n    outline-offset: ${offset}px;\n}`;
    const verify = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      "const plain = document.querySelector('#verify-root .plain').getBoundingClientRect();",
      "const focus = document.querySelector('#verify-root .focus').getBoundingClientRect();",
      'const gap = focus.top - plain.bottom;',
      'return `${gap}px`;',
    ].join('\n');
    const options = px(0, [outline + offset, outline, offset, outline * 2 + offset]);
    return {
      prompt: {
        en: 'The outline is visible. How far does the button sit from the element above it?',
        da: 'Omridset er synligt. Hvor langt fra elementet ovenover ligger knappen?',
      },
      explanation: {
        en: `Outlines are painted effects, not box-model space. Neither the ${outline}px outline nor its ${offset}px offset moves the button or its neighbours, so the gap stays 0px. The outline simply paints outside the button\u2019s border box.`,
        da: `Omrids er malede effekter, ikke plads i box-modellen. Hverken omridset på ${outline}px eller dets offset på ${offset}px flytter knappen eller naboerne, så mellemrummet forbliver 0px. Omridset males blot uden for knappens border-box.`,
      },
      answer: '0px',
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: verify,
    };
  }

  if (variant === 7) {
    const wrapWidth = rng.pick([480, 560, 640]);
    const percent = rng.pick([50, 75]);
    const answer = (wrapWidth * percent) / 100;
    const markup = `<div class="wrap"><div class="${className}">Content</div></div>`;
    const css = `.wrap {\n    width: ${wrapWidth}px;\n}\n\n.${className} {\n    box-sizing: border-box;\n    width: ${percent}%;\n    padding: ${padding}px;\n}`;
    const options = px(answer, [wrapWidth, answer + padding * 2, answer - padding * 2]);
    const verify = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      `const element = document.querySelector(${JSON.stringify(`#verify-root .${className}`)});`,
      'return `${element.getBoundingClientRect().width}px`;',
    ].join('\n');
    return {
      prompt: {
        en: `The parent is ${wrapWidth}px wide. What rendered width does the padded element itself get?`,
        da: `Forælderen er ${wrapWidth}px bred. Hvilken bredde får det polstrede element selv?`,
      },
      explanation: {
        en: `With border-box, ${percent}% of the ${wrapWidth}px parent sets the whole border box to ${answer}px. The ${padding}px padding is carved out of that width instead of being added to it, which is why a width: 100% input can include padding and borders without overflowing.`,
        da: `Med border-box sætter ${percent}% af forælderens ${wrapWidth}px hele border-boxen til ${answer}px. Paddingen på ${padding}px skæres ud af bredden i stedet for at lægges ovenpå, og derfor kan et input med width: 100% rumme padding og kanter uden at flyde over.`,
      },
      answer: options.answer,
      distractors: options.distractors,
      code: codeBlock(markup, css),
      verifyCode: verify,
    };
  }

  if (variant === 8) {
    const padLeft = rng.pick([10, 12, 16, 20]);
    const markup = '<p class="note">A <span class="tag">new</span> message</p>';
    const css = `.tag {\n    width: 200px;\n    height: 80px;\n    padding: 0 ${padLeft}px;\n    background: rgb(254, 240, 138);\n}`;
    const verify = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      "const tag = document.querySelector('#verify-root .tag');",
      'const computed = getComputedStyle(tag);',
      'const extra = parseFloat(computed.paddingLeft) + parseFloat(computed.paddingRight);',
      'return `${computed.display} ${extra}px`;',
    ].join('\n');
    return {
      prompt: {
        en: 'How much horizontal space does the inline span\u2019s padding add to the line, and what is its display value?',
        da: 'Hvor meget vandret plads tilføjer det inline span\u2019s padding til linjen, og hvilken display-værdi har det?',
      },
      explanation: {
        en: `An ordinary inline element ignores width and height, so it stays display: inline and the 200 × 80px declaration changes nothing. Its horizontal padding still applies, adding ${padLeft}px on each side, ${padLeft * 2}px in total. Use inline-block when the element must accept width and height.`,
        da: `Et almindeligt inline-element ignorerer width og height, så det forbliver display: inline, og erklæringen om 200 × 80px ændrer intet. Den vandrette padding gælder stadig og tilføjer ${padLeft}px på hver side, i alt ${padLeft * 2}px. Brug inline-block, når elementet skal kunne tage width og height.`,
      },
      answer: `inline ${padLeft * 2}px`,
      distractors: [`inline-block ${padLeft * 2}px`, `inline 200px`, `block ${padLeft * 2}px`],
      code: codeBlock(markup, css),
      verifyCode: verify,
    };
  }

  if (variant === 9) {
    const maxHeight = rng.pick([60, 72, 84]);
    const lines = rng.pick([6, 7, 8]);
    const markup = `<div class="code">${Array.from({ length: lines }, (_, index) => `<p>Line ${index + 1}</p>`).join('')}</div>`;
    const css = `.code {\n    max-height: ${maxHeight}px;\n    overflow: auto;\n}\n\n.code p {\n    margin: 0;\n    line-height: 24px;\n}`;
    const verify = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      "const box = document.querySelector('#verify-root .code');",
      'return `${getComputedStyle(box).overflowY} ${box.clientHeight}px`;',
    ].join('\n');
    return {
      prompt: {
        en: 'What overflow-y value and rendered height does the code box get?',
        da: 'Hvilken overflow-y-værdi og højde får kodeboksen?',
      },
      explanation: {
        en: `The content totals ${lines * 24}px, which exceeds the ${maxHeight}px max-height, so overflow: auto supplies a scrollbar on demand. The box keeps a ${maxHeight}px client area instead of growing taller, and the remaining content scrolls inside it.`,
        da: `Indholdet fylder i alt ${lines * 24}px, hvilket overstiger max-height på ${maxHeight}px, så overflow: auto giver en scrollbar ved behov. Boksen beholder et klientområde på ${maxHeight}px i stedet for at vokse, og resten af indholdet kan rulles inde i den.`,
      },
      answer: `auto ${maxHeight}px`,
      distractors: [`visible ${lines * 24}px`, `hidden ${maxHeight}px`, `auto ${lines * 24}px`],
      code: codeBlock(markup, css),
      verifyCode: verify,
    };
  }

  if (variant === 10) {
    const wrapWidth = rng.pick([120, 140, 160]);
    const markup = `<div class="wrap"><div class="fit">A fairly long sentence that should not wrap in a narrow container at all</div></div>`;
    const css = `.wrap {\n    width: ${wrapWidth}px;\n}\n\n.fit {\n    width: 100%;\n    max-width: fit-content;\n}`;
    const verify = [
      "document.body.style.margin = '0';",
      `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${markup}</div>`)};`,
      "const style = document.createElement('style');",
      `style.textContent = ${JSON.stringify(css)};`,
      'document.head.appendChild(style);',
      "const wrap = document.querySelector('#verify-root .wrap');",
      "const fit = document.querySelector('#verify-root .fit');",
      'return `${Math.round(fit.getBoundingClientRect().width)}px vs ${Math.round(wrap.getBoundingClientRect().width)}px`;',
    ].join('\n');
    return {
      prompt: {
        en: 'The long sentence does not fit on one line. How wide is the fit-content box compared with its narrow parent?',
        da: 'Den lange sætning kan ikke være på én linje. Hvor bred er fit-content-boksen sammenlignet med sin smalle forælder?',
      },
      explanation: {
        en: `fit-content means min(max-content, max(min-content, available)). The sentence\u2019s min-content is narrower than this parent, while its max-content is wider, so the box fills the available ${wrapWidth}px and the text wraps instead of overflowing.`,
        da: `fit-content betyder min(max-content, max(min-content, tilgængelig plads)). Sætningens min-content er smallere end denne forælder, mens dens max-content er bredere, så boksen fylder de tilgængelige ${wrapWidth}px, og teksten ombrydes i stedet for at flyde over.`,
      },
      answer: `${wrapWidth}px vs ${wrapWidth}px`,
      distractors: [`450px vs ${wrapWidth}px`, `60px vs ${wrapWidth}px`, `${wrapWidth}px vs 450px`],
      code: codeBlock(markup, css),
      verifyCode: verify,
    };
  }

  const difference = padding * 2 + border * 2;
  const contentMarkup = `<div class="content ${className}">Content</div><div class="border ${className}">Content</div>`;
  const css = `.content {\n    box-sizing: content-box;\n    width: ${width}px;\n    padding: ${padding}px;\n    border: ${border}px solid rgb(31, 41, 55);\n}\n\n.border {\n    box-sizing: border-box;\n    width: ${width}px;\n    padding: ${padding}px;\n    border: ${border}px solid rgb(31, 41, 55);\n}`;
  const options = px(difference, [0, padding * 2, border * 2, width + difference]);
  const verify = [
    "document.body.style.margin = '0';",
    `document.body.innerHTML = ${JSON.stringify(`<div id="verify-root">${contentMarkup}</div>`)};`,
    "const style = document.createElement('style');",
    `style.textContent = ${JSON.stringify(css)};`,
    'document.head.appendChild(style);',
    "const content = document.querySelector('#verify-root .content');",
    "const borderBox = document.querySelector('#verify-root .border');",
    'const difference = content.getBoundingClientRect().width - borderBox.getBoundingClientRect().width;',
    'return `${difference}px`;',
  ].join('\n');
  return {
    prompt: {
      en: 'Both elements have the same width, padding, border and outer class. How much wider is the content-box element\u2019s border box?',
      da: 'Begge elementer har samme width, padding, border og ydre klasse. Hvor meget bredere er content-box-elementets border-box?',
    },
    explanation: {
      en: `The content-box element adds padding and borders on top of ${width}px, while the border-box element keeps ${width}px in total. The difference is 2 × ${padding} + 2 × ${border} = ${difference}px, and margins change nothing.`,
      da: `Content-box-elementet lægger padding og kanter oven på ${width}px, mens border-box-elementet holder ${width}px i alt. Forskellen er 2 × ${padding} + 2 × ${border} = ${difference}px, og marginer ændrer intet.`,
    },
    answer: options.answer,
    distractors: options.distractors,
    code: codeBlock(contentMarkup, css),
    verifyCode: verify,
  };
}

export const generators: QuestionGenerator[] = [
  ...revisedTemplate(
    'specificity',
    'web.css.03-cascade-and-specificity',
    'Specificity',
    'browser',
    (rng, revised) => ({
      ...specificityBuilder(rng, revised),
      language: 'css',
    }),
  ),
  ...revisedTemplate('units', 'web.css.04-units', '`em`', 'browser', (rng, revised) => ({
    ...unitBuilder(rng, revised),
    language: 'css',
  })).map((generator) => ({ ...generator, retired: true })),
  template('units', 'web.css.04-units', '`em`', 'browser', (rng) => ({
    ...unitBuilder(rng, true, true),
    language: 'css',
  }), 3),
  template('box-size', 'web.css.05-box-model', '`box-sizing`', 'browser', (rng) => ({
    ...boxBuilder(rng),
    language: 'css',
  })),
];
