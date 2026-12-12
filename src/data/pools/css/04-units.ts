import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.css.04-units';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Absolute lengths
    b.single({
      slug: 'points-to-pixels',
      section: 'Absolute lengths',
      prompt: {
        en: 'A print stylesheet sets a border to 12pt. How large is that in CSS pixels?',
        da: 'Et print-stylesheet sætter en kant til 12pt. Hvor stor er den i CSS-pixels?',
      },
      options: [
        { en: '16px', da: '16px' },
        { en: '12px', da: '12px' },
        { en: '9px', da: '9px' },
        { en: '24px', da: '24px' },
      ],
      answer: 0,
      explanation: {
        en: '12pt equals 16 CSS pixels. One CSS inch is 72pt or 96px, so multiply 12 by 96/72.',
        da: '12pt svarer til 16 CSS-pixels. En CSS-tomme er 72pt eller 96px, så gang 12 med 96/72.',
      },
    }),
    b.matrix({
      slug: 'absolute-unit-claims',
      section: 'Absolute lengths',
      prompt: {
        en: 'Is each statement about absolute lengths true or false?',
        da: 'Er hvert udsagn om absolutte længder sandt eller falsk?',
      },
      rows: [
        [{ en: 'A CSS pixel is always exactly one physical screen pixel.', da: 'En CSS-pixel er altid præcis én fysisk skærmpixel.' }, 1],
        [{ en: '1pt is 1/72 of a CSS inch.', da: '1pt er 1/72 af en CSS-inch.' }, 0],
        [{ en: 'Absolute lengths scale with the user’s default font-size setting.', da: 'Absolutte længder skalerer med brugerens standardindstilling for fontstørrelse.' }, 1],
        [{ en: 'Browser zoom can still enlarge elements sized in absolute lengths.', da: 'Browserzoom kan stadig forstørre elementer, der er dimensioneret i absolutte længder.' }, 0],
      ],
      explanation: {
        en: 'Device pixel ratio, zoom and rendering decide how many device pixels a CSS pixel uses. Absolute units ignore the font-size setting, but zoom still enlarges them.',
        da: 'Device pixel ratio, zoom og rendering afgør, hvor mange fysiske pixels en CSS-pixel bruges på. Absolutte enheder ignorerer indstillingen for fontstørrelse, men zoom forstørrer dem stadig.',
      },
    }),
    b.single({
      slug: 'missing-unit-nonzero-margin',
      section: 'Absolute lengths',
      prompt: {
        en: 'Which declaration is invalid CSS?',
        da: 'Hvilken deklaration er ugyldig CSS?',
      },
      options: [
        { en: 'margin: 20px;', da: 'margin: 20px;' },
        { en: 'margin: 20;', da: 'margin: 20;' },
        { en: 'padding: 0;', da: 'padding: 0;' },
        { en: 'border-width: 0;', da: 'border-width: 0;' },
      ],
      answer: 1,
      explanation: {
        en: 'A nonzero length needs a unit, so 20 has no meaning for margin. A zero length may be written simply as 0, so the other declarations are valid.',
        da: 'En længde, der ikke er nul, kræver en enhed, så 20 har ingen betydning for margin. En længde på nul kan skrives simpelt som 0, så de øvrige deklarationer er gyldige.',
      },
    }),

    // Percentages
    b.single({
      slug: 'half-of-parent-box',
      section: 'Percentages',
      prompt: {
        en: 'What content size does the child get with the default content-box sizing?',
        da: 'Hvilken indholdsstørrelse får barnet med standarden content-box?',
      },
      code: '.parent {\n    width: 400px;\n    height: 200px;\n}\n\n.child {\n    width: 50%;\n    height: 50%;\n}',
      language: 'css',
      options: [
        { en: '200px wide and 100px high', da: '200px bred og 100px høj' },
        { en: '400px wide and 200px high', da: '400px bred og 200px høj' },
        { en: '200px wide and 200px high', da: '200px bred og 200px høj' },
        { en: '50px wide and 50px high', da: '50px bred og 50px høj' },
      ],
      answer: 0,
      explanation: {
        en: 'Width uses the containing block’s width and height uses its definite height: 50% of 400px is 200px, and 50% of 200px is 100px. Percentages are not a fixed pixel value.',
        da: 'Bredden bruger containing blockets bredde, og højden bruger dets fastlagte højde: 50% af 400px er 200px, og 50% af 200px er 100px. Procenter er ikke en fast pixelværdi.',
      },
    }),
    b.single({
      slug: 'percentage-height-indefinite-parent',
      section: 'Percentages',
      prompt: {
        en: 'These are ordinary blocks in normal flow. The parent’s height depends on its content. How does the child’s height: 50% behave?',
        da: 'Boksene er almindelige blokke i normalt flow. Forælderens højde afhænger af indholdet. Hvordan virker height: 50% på barnet?',
      },
      code: '.parent {\n    width: 400px;\n}\n\n.child {\n    height: 50%;\n}',
      language: 'css',
      options: [
        { en: 'It behaves as auto, because the reference height is indefinite.', da: 'Den opfører sig som auto, fordi referencehøjden er ubestemt.' },
        { en: 'It becomes 50% of the parent’s width.', da: 'Den bliver 50% af forælderens bredde.' },
        { en: 'It becomes 50% of the viewport height.', da: 'Den bliver 50% af viewportens højde.' },
        { en: 'It becomes 0, because a percentage needs a number.', da: 'Den bliver 0, fordi en procentdel kræver et tal.' },
      ],
      answer: 0,
      explanation: {
        en: 'A percentage height needs a definite reference height. Without one it behaves as auto; percentages on width and padding follow other references.',
        da: 'En procentvis højde kræver en fastlagt referencehøjde. Uden den opfører den sig som auto; procenter på bredde og padding følger andre referencer.',
      },
    }),
    b.categorise({
      slug: 'percentage-reference-by-property',
      section: 'Percentages',
      prompt: {
        en: 'Assume horizontal writing, a positioned element, and a containing block with a definite width and height. Sort each percentage by what it uses as 100%.',
        da: 'Antag vandret tekstretning, et positioneret element og en containing block med en fastlagt bredde og højde. Sortér hver procentværdi efter, hvad den bruger som 100 %.',
      },
      categories: [
        { en: 'Containing block’s width', da: 'Containing blockets bredde' },
        { en: 'Containing block’s height', da: 'Containing blockets højde' },
        { en: 'Parent’s font size', da: 'Forælderens fontstørrelse' },
      ],
      items: [
        [{ en: 'width: 50%', da: 'width: 50%' }, 0],
        [{ en: 'height: 50%', da: 'height: 50%' }, 1],
        [{ en: 'padding-top: 10%', da: 'padding-top: 10%' }, 0],
        [{ en: 'font-size: 120%', da: 'font-size: 120%' }, 2],
        [{ en: 'top: 50%', da: 'top: 50%' }, 1],
      ],
      explanation: {
        en: 'With horizontal writing, `width` and `padding-top` are percentages of the containing block’s width. `height` and `top` use its height. A percentage `font-size` uses the parent’s computed font size.',
        da: 'Med vandret tekstretning bruger `width` og `padding-top` bredden af den containing block, elementet ligger i. `height` og `top` bruger højden. En procentværdi i `font-size` bruger forælderens beregnede skriftstørrelse.',
      },
    }),

    // `rem`
    b.single({
      slug: 'rem-heading-depth-independent',
      section: '`rem`',
      prompt: {
        en: 'The h1 is nested several levels deep inside divs with smaller fonts. What font size does it get?',
        da: 'h1 er placeret flere niveauer inde i divs med mindre skrift. Hvilken fontstørrelse får den?',
      },
      code: 'html {\n    font-size: 16px;\n}\n\nh1 {\n    font-size: 2rem;\n}',
      language: 'css',
      options: [
        { en: '32px, because rem uses the root font size', da: '32px, fordi rem bruger rodens fontstørrelse' },
        { en: '16px, because the nearest parent wins', da: '16px, fordi den nærmeste forælder vinder' },
        { en: '48px, because nesting is multiplied', da: '48px, fordi indlejring ganges' },
        { en: '2px, because rem is a ratio', da: '2px, fordi rem er et forholdstal' },
      ],
      answer: 0,
      explanation: {
        en: 'Ordinary rem lengths always use the root element’s computed font size, so the nesting depth does not matter: 2 × 16px is 32px.',
        da: 'Almindelige rem-længder bruger altid rodens beregnede fontstørrelse, så indlejringens dybde betyder intet: 2 × 16px er 32px.',
      },
    }),
    retire(b.single({
      slug: 'fixed-pixel-root-overrides-preference',
      section: '`rem`',
      prompt: {
        en: 'A site sets html { font-size: 16px; }. A visitor has set the browser’s default font size to 20px. What is the effect?',
        da: 'Et site sætter html { font-size: 16px; }. En besøgende har sat browserens standardfontstørrelse til 20px. Hvilken effekt har det?',
      },
      options: [
        { en: 'The root reference is fixed at 16px, so rem no longer follows the visitor’s preference.', da: 'Rodreferencen fastlåses på 16px, så rem ikke længere følger den besøgendes indstilling.' },
        { en: 'The browser ignores the declaration and keeps 20px.', da: 'Browseren ignorerer deklarationen og beholder 20px.' },
        { en: 'Using rem elsewhere restores the visitor’s 20px preference.', da: 'Brug af rem andre steder genskaber den besøgendes 20px-indstilling.' },
        { en: 'The declaration only affects headings, not body text.', da: 'Deklarationen påvirker kun overskrifter, ikke brødtekst.' },
      ],
      answer: 0,
      explanation: {
        en: 'A fixed pixel root fixes the reference that rem uses, overriding the default font-size preference. Leaving the root at its default or using a percentage preserves that preference.',
        da: 'En fast pixelrod fastlåser den reference, som rem bruger, og tilsidesætter standardindstillingen for fontstørrelse. Lades roden på standard, eller bruges en procentdel, bevares indstillingen.',
      },
    })),
    b.single({
      slug: 'fixed-pixel-root-overrides-preference.v2',
      section: '`rem`',
      prompt: {
        en: 'The visitor set the browser default font size to 20px. What font size does the body text compute to?',
        da: 'Den besøgende har sat browserens standardfontstørrelse til 20px. Hvilken fontstørrelse beregnes body-teksten til?',
      },
      code: 'html { font-size: 16px; }\nbody { font-size: 1rem; }',
      language: 'css',
      options: [
        { en: '16px — the fixed root wins', da: '16px — den faste rod vinder' },
        { en: '20px — the user default wins', da: '20px — brugerens standard vinder' },
        { en: '1px — rem is a ratio', da: '1px — rem er et forholdstal' },
        { en: '32px — the root is doubled', da: '32px — roden fordobles' },
      ],
      answer: 0,
      explanation: {
        en: 'The fixed html font-size of 16px becomes the root reference. The body’s 1rem therefore computes to 16px, and the visitor’s 20px default is ignored for rem lengths.',
        da: 'Den faste html-fontstørrelse på 16px bliver rodreferencen. Body’s 1rem beregnes derfor til 16px, og den besøgendes standard på 20px ignoreres for rem-længder.',
      },
    }),
    b.matrix({
      slug: 'rem-claims',
      section: '`rem`',
      prompt: {
        en: 'Is each statement about rem true or false?',
        da: 'Er hvert udsagn om rem sandt eller falsk?',
      },
      rows: [
        [{ en: 'Ordinary rem lengths use the root element’s computed font size.', da: 'Almindelige rem-længder bruger rodens beregnede fontstørrelse.' }, 0],
        [{ en: 'Inside a media-query condition, rem uses the page’s authored root font size.', da: 'Inde i en media query bruger rem den i sidens CSS angivne root-fontstørrelse.' }, 1],
        [{ en: 'Leaving the root at its default preserves the user’s font-size preference.', da: 'At lade roden stå på standard bevarer brugerens fontstørrelsesindstilling.' }, 0],
        [{ en: 'Writing headings in rem makes them ignore a root that was fixed in pixels.', da: 'At skrive overskrifter i rem gør dem uafhængige af en rod, der er fastlåst i pixels.' }, 1],
      ],
      explanation: {
        en: 'rem normally follows the root, so a fixed pixel root also fixes rem. Media queries are the exception: there rem and em use the browser’s initial font size.',
        da: 'rem følger normalt roden, så en fast pixelrod også fastlåser rem. Media queries er undtagelsen: der bruger rem og em browserens oprindelige fontstørrelse.',
      },
    }),
    b.typed({
      slug: 'root-relative-heading-size',
      section: '`rem`',
      prompt: {
        en: 'Enter a length in rem that makes the h1 font size twice the root font size.',
        da: 'Skriv en længde i rem, der gør skriftstørrelsen på h1 dobbelt så stor som rodelementets.',
      },
      language: 'css',
      code: 'h1 {\n    font-size: {{answer}};\n}',
      expected: '2rem',
      explanation: {
        en: 'font-size: 2rem scales with the root font size. A value in px would fix the size and ignore the user’s preference.',
        da: 'font-size: 2rem skalerer med rodens fontstørrelse. En værdi i px ville fastlåse størrelsen og ignorere brugerens indstilling.',
      },
    }),

    // `em`
    b.single({
      slug: 'em-compounds-through-nesting',
      section: '`em`',
      prompt: {
        en: 'What font size does the span get?',
        da: 'Hvilken fontstørrelse får span?',
      },
      code: '.card {\n    font-size: 20px;\n}\n\n.card h2 {\n    font-size: 1.5em;\n}\n\n.card h2 span {\n    font-size: 1.5em;\n}',
      language: 'css',
      options: [
        { en: '45px', da: '45px' },
        { en: '30px', da: '30px' },
        { en: '20px', da: '20px' },
        { en: '60px', da: '60px' },
      ],
      answer: 0,
      explanation: {
        en: 'Each `em` font size is relative to its own parent: the `h2` becomes 30px, and the `span` becomes 1.5 × 30px = 45px. Using `rem` for the type scale would avoid this compounding.',
        da: 'Hver `em`-fontstørrelse er relativ til sin egen forælder: `h2` bliver 30px, og `span` bliver 1,5 × 30px = 45px. Brug af `rem` til typeskalaen ville undgå denne ophobning.',
      },
    }),
    b.matrix({
      slug: 'em-reference-by-property',
      section: '`em`',
      prompt: {
        en: 'Which font size does em refer to in each declaration?',
        da: 'Hvilken fontstørrelse refererer em til i hver deklaration?',
      },
      rows: [
        [{ en: 'font-size: 1.5em', da: 'font-size: 1.5em' }, 1],
        [{ en: 'padding: 2em', da: 'padding: 2em' }, 0],
        [{ en: 'width: 10em', da: 'width: 10em' }, 0],
        [{ en: 'margin-block: 1em', da: 'margin-block: 1em' }, 0],
      ],
      columns: [
        { en: 'The element’s own font size', da: 'Elementets egen fontstørrelse' },
        { en: 'The parent’s font size', da: 'Forælderens fontstørrelse' },
      ],
      explanation: {
        en: 'em on font-size is measured against the parent’s font size. In other ordinary length properties it uses the element’s own font size, so local spacing follows the text.',
        da: 'em på font-size måles imod forælderens fontstørrelse. I andre almindelige længdeegenskaber bruges elementets egen fontstørrelse, så lokal afstand følger teksten.',
      },
    }),

    // Viewport units
    b.single({
      slug: 'dynamic-hero-height',
      section: 'Viewport units',
      prompt: {
        en: 'A full-height hero on mobile should resize as the browser’s address bar expands or retracts. Which viewport unit fits best?',
        da: 'Et hero-afsnit i fuld højde på mobilen skal tilpasse sig, når browserens adresselinje vises eller skjules. Hvilken viewport-enhed passer bedst?',
      },
      options: [
        { en: 'dvh', da: 'dvh' },
        { en: 'vh', da: 'vh' },
        { en: 'lvh', da: 'lvh' },
        { en: 'svh', da: 'svh' },
      ],
      answer: 0,
      explanation: {
        en: 'dvh follows the dynamic visible height as browser interfaces change. vh and lvh describe the large viewport and can extend behind the controls; svh keeps the smaller height even after they retract.',
        da: 'dvh følger den dynamiske synlige højde, når browsernes kontrolelementer ændrer sig. vh og lvh beskriver den store viewport og kan gå ind bag kontrolelementerne; svh beholder den mindre højde, også efter de er trukket sammen.',
      },
    }),
    b.single({
      slug: 'vmin-computation',
      section: 'Viewport units',
      prompt: {
        en: 'The viewport is 1200px wide and 800px high. How wide is an element with width: 50vmin?',
        da: 'Viewporten er 1200px bred og 800px høj. Hvor bred er et element med width: 50vmin?',
      },
      code: '.panel {\n    width: 50vmin;\n}',
      language: 'css',
      options: [
        { en: '400px', da: '400px' },
        { en: '600px', da: '600px' },
        { en: '500px', da: '500px' },
        { en: '800px', da: '800px' },
      ],
      answer: 0,
      explanation: {
        en: 'vmin is 1% of the smaller viewport dimension, here 800px, so 50vmin is 400px. 600px would be 50vmax, which uses the larger dimension.',
        da: 'vmin er 1% af viewportens mindste dimension, her 800px, så 50vmin er 400px. 600px ville være 50vmax, som bruger den største dimension.',
      },
    }),
    b.matrix({
      slug: 'viewport-unit-claims',
      section: 'Viewport units',
      prompt: {
        en: 'Is each statement about viewport units true or false?',
        da: 'Er hvert udsagn om viewport-enheder sandt eller falsk?',
      },
      rows: [
        [{ en: '1vw is 1% of the viewport width.', da: '1vw er 1% af viewportens bredde.' }, 0],
        [{ en: 'vmin uses the larger viewport dimension.', da: 'vmin bruger viewportens største dimension.' }, 1],
        [{ en: 'svh is measured with browser interfaces expanded.', da: 'svh måles med browsernes kontrolelementer udvidet.' }, 0],
        [{ en: 'width: 100vw always avoids horizontal overflow on desktop.', da: 'width: 100vw undgår altid vandret overflow på desktop.' }, 1],
      ],
      explanation: {
        en: 'vw and vh follow width and height, while vmin and vmax pick the smaller and larger dimension. svh is the small viewport; 100vw can include scrollbar space and overflow.',
        da: 'vw og vh følger bredde og højde, mens vmin og vmax vælger den mindre og den større dimension. svh er den lille viewport; 100vw kan omfatte plads til scrollbar og give overflow.',
      },
    }),

    // Font-metric units
    retire(b.single({
      slug: 'ch-is-an-approximation',
      section: 'Font-metric units',
      prompt: {
        en: 'A prose column has max-width: 65ch. What does that actually guarantee?',
        da: 'En tekstkolonne har max-width: 65ch. Hvad garanterer det egentlig?',
      },
      options: [
        { en: 'An approximate measure, because ch is the width of the 0 glyph', da: 'En omtrentlig linjelængde, fordi ch er bredden af 0-tegnet' },
        { en: 'Exactly 65 characters on every line', da: 'Præcis 65 tegn på hver linje' },
        { en: 'Exactly 65 lowercase letters on every line', da: 'Præcis 65 små bogstaver på hver linje' },
        { en: '65% of the containing block’s width', da: '65% af containing blockets bredde' },
      ],
      answer: 0,
      explanation: {
        en: 'ch is the advance width of the 0 glyph, and proportional fonts give characters different widths. 65ch is therefore a useful approximation, not an exact character count.',
        da: 'ch er advancebredden af 0-tegnet, og proportionale fonte giver tegn forskellige bredder. 65ch er derfor en brugbar tilnærmelse, ikke et præcist antal tegn.',
      },
    })),
    b.single({
      slug: 'ch-is-an-approximation.v2',
      section: 'Font-metric units',
      prompt: {
        en: 'The prose column uses the rule below. What does max-width: 65ch actually guarantee?',
        da: 'Tekstkolonnen bruger reglen nedenfor. Hvad garanterer max-width: 65ch egentlig?',
      },
      code: '.prose {\n    max-width: 65ch;\n    font-family: Georgia, serif;\n}',
      language: 'css',
      options: [
        { en: 'An approximate measure, because ch is the width of the 0 glyph', da: 'En omtrentlig linjelængde, fordi ch er bredden af 0-tegnet' },
        { en: 'Exactly 65 characters on every line', da: 'Præcis 65 tegn på hver linje' },
        { en: 'Exactly 65 lowercase letters on every line', da: 'Præcis 65 små bogstaver på hver linje' },
        { en: '65% of the containing block’s width', da: '65% af containing blockets bredde' },
      ],
      answer: 0,
      explanation: {
        en: 'In this Georgia column, ch is the advance width of the 0 glyph. Other characters have different widths, so 65ch approximates a readable measure rather than guaranteeing exactly 65 characters.',
        da: 'I denne Georgia-kolonne er ch advancebredden af 0-tegnet. Andre tegn har forskellige bredder, så 65ch tilnærmer en læsbar linjelængde i stedet for at garantere præcis 65 tegn.',
      },
    }),
    b.match({
      slug: 'font-metric-references',
      section: 'Font-metric units',
      prompt: {
        en: 'Match each font-metric unit with its reference.',
        da: 'Match hver fontmetrisk enhed med dens reference.',
      },
      pairs: [
        [{ code: 'ch' }, { en: 'Advance width of the 0 glyph', da: 'Bredden af 0-tegnet inklusive den naturlige afstand til næste tegn' }],
        [{ code: 'ex' }, { en: 'The font’s x-height', da: 'Fontens x-højde' }],
        [{ code: 'cap' }, { en: 'The font’s capital height', da: 'Højden på skrifttypens store bogstaver' }],
        [{ code: 'lh' }, { en: 'The element’s computed line height', da: 'Elementets beregnede line-height' }],
        [{ code: 'rlh' }, { en: 'The root’s computed line height', da: 'Rodens beregnede line-height' }],
      ],
      explanation: {
        en: 'ch, ex and cap use measurements from the font. lh uses the element’s computed line-height converted to a length, and rlh does the same for the root. For example, a 20px font with line-height: 1.5 gives lh = 30px; rlh uses the root’s computed line-height, so it can differ.',
        da: 'ch, ex og cap bruger mål fra skrifttypen. lh bruger elementets beregnede line-height omregnet til en længde, og rlh gør det samme for rodelementet. For eksempel giver en 20px-skrift med line-height: 1.5 lh = 30px; rlh bruger rodens beregnede line-height og kan derfor være forskellig.',
      },
    }),

    // Calculated and bounded sizes
    retire(b.single({
      slug: 'min-chooses-smaller',
      section: 'Calculated and bounded sizes',
      prompt: {
        en: 'What does this width resolve to?',
        da: 'Hvad bliver denne bredde til?',
      },
      code: '.container {\n    width: min(100% - 2rem, 72rem);\n    margin-inline: auto;\n}',
      language: 'css',
      options: [
        { en: 'The smaller of the available width minus 2rem and 72rem', da: 'Den mindste af den tilgængelige bredde minus 2rem og 72rem' },
        { en: 'The larger of the available width minus 2rem and 72rem', da: 'Den største af den tilgængelige bredde minus 2rem og 72rem' },
        { en: 'Always exactly 72rem', da: 'Altid præcis 72rem' },
        { en: 'Always exactly 100% of the viewport', da: 'Altid præcis 100% af viewporten' },
      ],
      answer: 0,
      explanation: {
        en: 'min() returns the smallest compatible value, so the container shrinks with the available space but never exceeds 72rem. max() would pick the larger value.',
        da: 'min() returnerer den mindste kompatible værdi, så containeren skrumper med den tilgængelige plads, men overstiger aldrig 72rem. max() ville vælge den største værdi.',
      },
    })),
    b.single({
      slug: 'clamp-rem-terms-and-zoom',
      section: 'Calculated and bounded sizes',
      prompt: {
        en: 'Why is the preferred value written as 1.4rem + 3vw instead of 3vw alone?',
        da: 'Hvorfor er den foretrukne værdi skrevet som 1.4rem + 3vw i stedet for kun 3vw?',
      },
      code: 'h1 {\n    font-size: clamp(2rem, 1.4rem + 3vw, 4rem);\n}',
      language: 'css',
      options: [
        { en: 'Viewport-only text ignores default text-size preferences and can counteract zoom; rem terms tie it to the root.', da: 'Ren viewportstekst ignorerer standardindstillinger for tekststørrelse og kan modvirke zoom; rem-led binder den til roden.' },
        { en: 'clamp() rejects viewport units unless a rem term is present.', da: 'clamp() afviser viewport-enheder, medmindre der indgår et rem-led.' },
        { en: 'The rem terms make the heading a fixed size at every viewport.', da: 'Rem-leddene gør overskriften fast i størrelse ved enhver viewport.' },
        { en: '3vw is invalid inside clamp(), so rem is the only option.', da: '3vw er ugyldig inde i clamp(), så rem er den eneste mulighed.' },
      ],
      answer: 0,
      explanation: {
        en: 'At a 16px root, 1.4rem is 22.4px, so the preferred value is 22.4px + 3vw. The rem part follows the reader’s root size while 3vw adds fluid growth; 3vw alone would ignore the preference. The 2rem and 4rem bounds still cap the result.',
        da: 'Ved en rod på 16px er 1.4rem 22.4px, så den foretrukne værdi er 22.4px + 3vw. Rem-delen følger læserens rodstørrelse, mens 3vw giver flydende vækst; 3vw alene ville ignorere indstillingen. Grænserne 2rem og 4rem begrænser stadig resultatet.',
      },
    }),
    b.bug({
      slug: 'calc-operator-without-spaces',
      section: 'Calculated and bounded sizes',
      prompt: {
        en: 'The title should grow with the viewport, but the declaration is invalid and ignored. Mark the line with the bug.',
        da: 'Titlen skal vokse med viewporten, men deklarationen er ugyldig og ignoreres. Markér linjen med fejlen.',
      },
      language: 'css',
      code: '.title {\n    font-size: calc(1.2rem+2vw);\n}',
      line: 2,
      explanation: {
        en: 'Add spaces on both sides of +: calc(1.2rem + 2vw). The missing spaces make this declaration invalid, so the browser uses another applicable font-size declaration or inherits the size.',
        da: 'Sæt mellemrum på begge sider af +: calc(1.2rem + 2vw). Uden mellemrum er deklarationen ugyldig, så browseren bruger en anden gældende font-size-deklaration eller arver størrelsen.',
      },
    }),

    // Unitless numbers
    b.single({
      slug: 'unitless-line-height-inherits-factor',
      section: 'Unitless numbers',
      prompt: {
        en: 'The lead paragraph has font-size: 32px. What is its used line-height in pixels?',
        da: 'Indledningsafsnittet har font-size: 32px. Hvilken line-height bruger det, målt i pixels?',
      },
      code: 'body {\n    font-size: 16px;\n    line-height: 1.6;\n}\n\n.lead {\n    font-size: 32px;\n}',
      language: 'css',
      options: [
        { en: '51.2px', da: '51.2px' },
        { en: '25.6px', da: '25.6px' },
        { en: '32px', da: '32px' },
        { en: '1.6px', da: '1.6px' },
      ],
      answer: 0,
      explanation: {
        en: 'A unitless `line-height` inherits as a factor, so each descendant multiplies it by its own font size: 1.6 × 32px = 51.2px. A fixed length would have inherited unchanged.',
        da: 'En enhedsløs `line-height` nedarves som et forholdstal, så hvert efterkommerelement ganger det med sin egen fontstørrelse: 1,6 × 32px = 51,2px. En fast længde ville være nedarvet uændret.',
      },
    }),
    b.multi({
      slug: 'properties-with-unitless-numbers',
      section: 'Unitless numbers',
      prompt: {
        en: 'Which of these properties normally take a unitless number rather than a length? Select all that apply.',
        da: 'Hvilke af disse egenskaber tager normalt et enhedsløst tal i stedet for en længde? Vælg alle, der passer.',
      },
      options: [
        { en: 'line-height', da: 'line-height' },
        { en: 'opacity', da: 'opacity' },
        { en: 'flex-grow', da: 'flex-grow' },
        { en: 'width', da: 'width' },
        { en: 'margin-block', da: 'margin-block' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'line-height, opacity and flex-grow all accept unitless numbers, such as 1.6, 0.8 and 1. A nonzero width or margin cannot be written as a bare number.',
        da: 'line-height, opacity og flex-grow accepterer alle tal uden enhed, som 1.6, 0.8 og 1. En bredde eller margin forskellig fra nul kan ikke skrives som et tal uden enhed.',
      },
    }),
  ],
};
