import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.08-typography';
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

const fontStackAdvice = {
  slug: 'font-stack-and-webfont-advice.v2',
  section: 'Font families and fallbacks',
  prompt: {
    en: 'The page uses the stack and `@font-face` rule below. Which statements about this setup are correct? Select all that apply.',
    da: 'Siden bruger stacken og `@font-face`-reglen nedenfor. Hvilke udsagn om denne opsætning er korrekte? Vælg alle, der passer.',
  },
  code: 'body {\n    font-family: "Source Sans 3", system-ui, sans-serif;\n}\n\n@font-face {\n    font-family: "Source Sans 3";\n    src: url("source-sans-3.woff2") format("woff2");\n    font-display: swap;\n}',
  language: 'css' as const,
  options: [
    { en: 'The quotes around `Source Sans 3` are required because the family name contains spaces.', da: 'Citationstegnene om `Source Sans 3` er nødvendige, fordi familienavnet indeholder mellemrum.' },
    { en: 'The generic `sans-serif` fallback remains usable if the web font fails.', da: 'Den generiske `sans-serif`-reserve kan stadig bruges, hvis webfonten fejler.' },
    { en: '`system-ui` needs no font download.', da: '`system-ui` kræver ingen download af font.' },
    { en: 'Once `@font-face` is declared, a fallback is unnecessary.', da: 'Når `@font-face` er erklæret, er en reservefont unødvendig.' },
    { en: 'The browser downloads every weight of Source Sans 3 automatically.', da: 'Browseren downloader automatisk alle vægte af Source Sans 3.' },
  ],
  answers: [0, 1, 2],
  explanation: {
    en: 'The bare `3` is not a CSS identifier, so quote `Source Sans 3` as shown or escape the digit. Spaces alone do not require quotes. `system-ui` needs no download, and `sans-serif` is the final fallback. The rule names one font file, not every weight.',
    da: '`3` er ikke en gyldig CSS-identifikator i sig selv. Sæt derfor `Source Sans 3` i citationstegn som vist, eller skriv tallet med en escape-sekvens. Mellemrum alene kræver ikke citationstegn. `system-ui` kræver ingen download, og `sans-serif` er den sidste reserve. Reglen angiver én fontfil, ikke alle vægte.',
  },
};

export const pool: NotePool = {
  noteId,
  questions: [
    // Font families and fallbacks
    b.single({
      slug: 'fallback-order',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'Inter is neither installed nor loaded as a web font. Which family does the browser use for the body text?',
        da: 'Inter er hverken installeret eller indlæst som webfont. Hvilken skriftfamilie bruger browseren til brødteksten?',
      },
      code: 'body {\n    font-family: "Inter", system-ui, sans-serif;\n}',
      language: 'css',
      options: [
        { en: 'system-ui', da: 'system-ui' },
        { en: 'sans-serif', da: 'sans-serif' },
        { en: 'The browser’s default serif font', da: 'Browserens standard-seriffont' },
        { en: 'No text is shown', da: 'Der vises ingen tekst' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser tries system-ui next because Inter is unavailable. It can try further down the list for individual characters missing from a font.',
        da: 'Browseren prøver system-ui som det næste, fordi Inter ikke er tilgængelig. Hvis en skrifttype mangler et bestemt tegn, kan browseren gå længere ned på listen for netop det tegn.',
      },
    }),
    { ...b.match({
      slug: 'font-stack-roles',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'Match each font stack with the role it is written for.',
        da: 'Match hver fontstack med den rolle, den er skrevet til.',
      },
      pairs: [
        [{ code: '"Inter", system-ui, sans-serif' }, { en: 'Sans-serif body text', da: 'Sans-serif-brødtekst' }],
        [{ code: 'Georgia, "Times New Roman", serif' }, { en: 'Serif headings', da: 'Serif-overskrifter' }],
        [{ code: 'Consolas, "Liberation Mono", monospace' }, { en: 'Monospace code', da: 'Monospace-kode' }],
        [{ code: 'system-ui, sans-serif' }, { en: 'A system font that needs no download', da: 'En systemfont, der ikke skal downloades' }],
      ],
      explanation: {
        en: 'Each stack ends in the generic family that matches its purpose. Names containing spaces are quoted, and system fonts require no download.',
        da: 'Hver stack slutter med den generiske familie, der passer til formålet. Navne med mellemrum står i citationstegn, og systemfonte kræver ingen download.',
      },
    }), retired: true },
    b.match({
      slug: 'font-stack-roles-first-choice',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'Match each font stack with the description that fits its first choice and fallback.',
        da: 'Match hver fontstack med den beskrivelse, der passer på dens første valg og reserve.',
      },
      pairs: [
        [{ code: '"Inter", system-ui, sans-serif' }, { en: 'Inter first, then the system UI font', da: 'Inter først, derefter systemets brugerfladeskrift' }],
        [{ code: 'Georgia, "Times New Roman", serif' }, { en: 'Georgia first, ending in a generic serif', da: 'Georgia først, til sidst en generisk serifskrift' }],
        [{ code: 'Consolas, "Liberation Mono", monospace' }, { en: 'Consolas first, ending in a generic monospace', da: 'Consolas først, til sidst en generisk skrift med fast tegnbredde' }],
        [{ code: 'system-ui, sans-serif' }, { en: 'The system UI font first, with no named family', da: 'Systemets brugerfladeskrift først uden en navngiven skrifttype' }],
      ],
      explanation: {
        en: 'Stack 1 tries Inter, then system-ui, then sans-serif; if Inter is unavailable, system-ui is used. Stack 2 starts with Georgia and ends in generic serif. Stack 3 starts with Consolas and ends in generic monospace. Stack 4 starts with the system UI font and ends in generic sans-serif.',
        da: 'Stack 1 prøver Inter, derefter system-ui og til sidst sans-serif; hvis Inter ikke findes, bruges system-ui. Stack 2 starter med Georgia og slutter i generisk serif. Stack 3 starter med Consolas og slutter i generisk monospace. Stack 4 starter med systemets brugerfladeskrift og slutter i generisk sans-serif.',
      },
    }),
    { ...b.single({
      slug: 'generic-family-during-loading',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'Why should a downloadable font be followed by a generic family in the stack?',
        da: 'Hvorfor bør en downloadbar font efterfølges af en generisk familie i stacken?',
      },
      options: [
        { en: 'So text stays readable while the font loads or if it is unavailable', da: 'Så teksten forbliver læsbar, mens fonten indlæses, eller hvis den ikke findes' },
        { en: 'So the font file becomes smaller', da: 'Så fontfilen bliver mindre' },
        { en: 'So the browser skips the download entirely', da: 'Så browseren springer downloadet helt over' },
        { en: 'Because generic families support more weights', da: 'Fordi generiske familier understøtter flere vægte' },
      ],
      answer: 0,
      explanation: {
        en: 'A downloadable font needs a usable fallback while loading and when the requested font is unavailable. The generic family guarantees that some readable font can be used.',
        da: 'En downloadbar font kræver en brugbar fallback under indlæsningen og når den ønskede font ikke findes. Den generiske familie sikrer, at der altid kan bruges en læsbar font.',
      },
    }), retired: true },
    { ...b.single({
      slug: 'fallback-family-loading-behaviour',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'Why should a downloadable font be followed by a generic family in the stack? Consider both an unavailable font and the loading period.',
        da: 'Hvorfor bør en downloadbar font efterfølges af en generisk familie i stacken? Overvej både en utilgængelig font og indlæsningsperioden.',
      },
      options: [
        {
          en: 'It gives the browser a usable fallback if the web font is unavailable, and during loading whenever fallback rendering is enabled.',
          da: 'Det giver browseren en brugbar reservefont, hvis webfonten ikke er tilgængelig, og under indlæsningen når browseren viser reservefonten.',
        },
        { en: 'So the font file becomes smaller', da: 'Så fontfilen bliver mindre' },
        { en: 'So the browser skips the download entirely', da: 'Så browseren springer downloadet helt over' },
        { en: 'Because generic families support more weights', da: 'Fordi generiske familier understøtter flere vægte' },
      ],
      answer: 0,
      explanation: {
        en: 'A generic family supplies a usable fallback when the web font is unavailable. While a web font loads, whether fallback text is shown depends on the font-display policy; for example, font-display: block can briefly hide text.',
        da: 'En generisk familie giver en brugbar reservefont, når webfonten ikke findes. Mens en webfont indlæses, afhænger det af font-display-politikken, om teksten vises med reservefonten; font-display: block kan fx skjule teksten kortvarigt.',
      },
    }), retired: true },

    b.single({
      slug: 'fallback-family-loading-behaviour.v2',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'The web font is still downloading, and the network may never deliver it. Which description matches the `font-display` rule and the font stack below?',
        da: 'Webfonten downloades stadig, og netværket leverer måske aldrig filen. Hvilken beskrivelse passer på `font-display`-reglen og fontstacken nedenfor?',
      },
      code: '@font-face {\n    font-family: "Inter";\n    src: url("inter.woff2") format("woff2");\n    font-display: swap;\n}\n\nbody {\n    font-family: "Inter", system-ui, sans-serif;\n}',
      language: 'css',
      options: [
        { en: 'It shows the system UI font while Inter loads and keeps it if Inter never arrives.', da: 'Den viser systemets brugerfladeskrift, mens Inter indlæses, og beholder den, hvis Inter aldrig kommer.' },
        { en: 'It hides the text until Inter arrives, then shows Inter.', da: 'Den skjuler teksten, indtil Inter kommer, og viser derefter Inter.' },
        { en: 'It shows the system UI font only after Inter fails, but hides text during loading.', da: 'Den viser først systemets brugerfladeskrift, når Inter fejler, men skjuler teksten under indlæsningen.' },
        { en: 'It skips the Inter download because a generic family is present.', da: 'Den springer downloadet af Inter over, fordi en generisk familie findes.' },
      ],
      answer: 0,
      explanation: {
        en: '`font-display: swap` permits a very short block period, during which the text can be invisible. After that, the browser shows `system-ui` while Inter loads. If Inter never loads, the fallback stays; `sans-serif` is the last fallback.',
        da: '`font-display: swap` tillader en meget kort blokeringsperiode, hvor teksten kan være usynlig. Derefter viser browseren `system-ui`, mens Inter indlæses. Hvis Inter aldrig indlæses, beholdes reservefonten. `sans-serif` er sidste reserve.',
      },
    }),

    // Font size and type scales
    b.single({
      slug: 'rem-heading-from-root',
      section: 'Font size and type scales',
      prompt: {
        en: 'With the browser’s default root size of 16px, what font size does the h1 get, even when it is nested deep in the page?',
        da: 'Med browserens standardstørrelse for roden på 16px, hvilken fontstørrelse får h1, også når den ligger dybt i siden?',
      },
      code: 'html {\n    font-size: 100%;\n}\n\nh1 {\n    font-size: 2.5rem;\n}',
      language: 'css',
      options: [
        { en: '40px', da: '40px' },
        { en: '25px', da: '25px' },
        { en: '16px', da: '16px' },
        { en: '62.5px', da: '62.5px' },
      ],
      answer: 0,
      explanation: {
        en: 'Ordinary `rem` lengths use the root font size, so 2.5 × 16px is 40px regardless of where the heading sits. The heading sizes share one reference.',
        da: 'Almindelige `rem`-længder bruger rodens fontstørrelse, så 2,5 × 16px er 40px uanset, hvor overskriften ligger. Overskriftsstørrelserne deler én reference.',
      },
    }),
    b.single({
      slug: 'fixed-root-ignores-user-preference',
      section: 'Font size and type scales',
      prompt: {
        en: 'A visitor has set the browser’s default text size to 20px. The site uses this CSS. What happens to the heading?',
        da: 'En besøgende har sat browserens standardtekststørrelse til 20px. Sitet bruger denne CSS. Hvad sker der med overskriften?',
      },
      code: 'html {\n    font-size: 16px;\n}\n\nh1 {\n    font-size: 2.5rem;\n}',
      language: 'css',
      options: [
        { en: 'It stays 40px, because the fixed pixel root overrides the preference.', da: 'Den forbliver 40px, fordi den faste pixelrod tilsidesætter indstillingen.' },
        { en: 'It becomes 50px, because rem follows the visitor’s 20px.', da: 'Den bliver 50px, fordi rem følger den besøgendes 20px.' },
        { en: 'It becomes 20px, because the browser scales everything down.', da: 'Den bliver 20px, fordi browseren skalerer alt ned.' },
        { en: 'The browser refuses to render the page.', da: 'Browseren nægter at vise siden.' },
      ],
      answer: 0,
      explanation: {
        en: 'html { font-size: 16px; } fixes the root reference at 16px, overriding the user’s default font-size preference. Using rem elsewhere does not restore it.',
        da: 'html { font-size: 16px; } fastlåser rodreferencen på 16px og tilsidesætter brugerens standardindstilling for fontstørrelse. Brug af rem andre steder genskaber den ikke.',
      },
    }),
    { ...b.matrix({
      slug: 'type-scale-claims',
      section: 'Font size and type scales',
      prompt: {
        en: 'Is each statement about font sizes and type scales true or false?',
        da: 'Er hvert udsagn om fontstørrelser og typeskalaer sandt eller falsk?',
      },
      rows: [
        [{ en: 'Leaving the root at its default or a percentage follows the user’s default font-size.', da: 'At lade roden stå på standard eller en procentdel følger brugerens standardfontstørrelse.' }, 0],
        [{ en: 'A fixed pixel root still follows the user’s default font-size preference.', da: 'En fast pixelrod følger stadig brugerens standardindstilling for fontstørrelse.' }, 1],
        [{ en: 'Viewport-only font sizes respect zoom enlargement.', da: 'Fontstørrelser kun i viewport-enheder respekterer forstørrelse ved zoom.' }, 1],
        [{ en: 'A mixed clamp() expression automatically guarantees enough text enlargement.', da: 'Et blandet clamp()-udtryk garanterer automatisk tilstrækkelig tekstforstørrelse.' }, 1],
      ],
      explanation: {
        en: 'A default or percentage root preserves the preference, while a fixed pixel root overrides it. Viewport-only text can counteract zoom, and even a mixed clamp() still needs bounds that allow meaningful enlargement.',
        da: 'En standard- eller procentrod bevarer indstillingen, mens en fast pixelrod tilsidesætter den. Ren viewportstekst kan modvirke zoom, og selv et blandet clamp() kræver grænser, der tillader meningsfuld forstørrelse.',
      },
    }), retired: true },

    b.matrix({
      slug: 'type-scale-claims.v2',
      section: 'Font size and type scales',
      prompt: {
        en: 'A page uses `html { font-size: 16px; }`, `body { font-size: 1rem; }` and `.hero h1 { font-size: clamp(2rem, 1.4rem + 3vw, 4rem); }`. A visitor has set the browser default text size to 20px. Classify each statement.',
        da: 'En side bruger `html { font-size: 16px; }`, `body { font-size: 1rem; }` og `.hero h1 { font-size: clamp(2rem, 1.4rem + 3vw, 4rem); }`. En besøgende har sat browserens standardtekststørrelse til 20px. Klassificér hvert udsagn.',
      },
      rows: [
        [{ en: 'The body text renders at 16px, not at the visitor’s 20px.', da: 'Brødteksten vises med 16px, ikke med den besøgendes 20px.' }, 0],
        [{ en: 'At this root size, the h1 minimum is 32px and its maximum is 64px.', da: 'Med denne rodstørrelse er h1’s minimum 32px og maksimum 64px.' }, 0],
        [{ en: 'The `3vw` term lets the h1 grow with the viewport between those bounds.', da: '`3vw`-leddet lader h1 vokse med viewporten mellem disse grænser.' }, 0],
        [{ en: 'Because `clamp()` has bounds, the heading is guaranteed to enlarge when the user zooms.', da: 'Fordi `clamp()` har grænser, er overskriften garanteret at blive større, når brugeren zoomer.' }, 1],
      ],
      explanation: {
        en: 'The fixed 16px root overrides the 20px preference, so 1rem is 16px. At that root, 2rem is 32px and 4rem is 64px; `1.4rem + 3vw` is the preferred value that grows with the viewport. `clamp()` limits the result but does not by itself guarantee that zoom enlarges the text, because a viewport-based value can work against zoom.',
        da: 'Den faste rod på 16px tilsidesætter den besøgendes 20px, så 1rem er 16px. Ved den rod er 2rem 32px og 4rem 64px; `1.4rem + 3vw` er den foretrukne værdi, der vokser med viewporten. `clamp()` begrænser resultatet, men garanterer ikke i sig selv, at zoom forstørrer teksten, fordi en viewportbaseret værdi kan modvirke zoom.',
      },
    }),
    { ...b.annotate({
      slug: 'clamp-parts',
      section: 'Font size and type scales',
      prompt: {
        en: 'Label each marked part of the fluid heading size.',
        da: 'Sæt den rigtige betegnelse på hver markeret del af den flydende overskriftsstørrelse.',
      },
      language: 'css',
      code: 'h1 {\n    font-size: clamp(2rem, 1.4rem + 3vw, 4rem);\n}',
      targets: [
        { text: '2rem', label: 'lower bound' },
        { text: '1.4rem + 3vw', label: 'preferred value' },
        { text: '4rem', label: 'upper bound', occurrence: 2 },
      ],
      annotations: [
        { en: 'The lower bound of the clamp', da: 'Den nedre grænse for clamp' },
        { en: 'The preferred value that grows with the viewport', da: 'Den foretrukne værdi, der vokser med viewporten' },
        { en: 'The upper bound of the clamp', da: 'Den øvre grænse for clamp' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'clamp() takes a minimum, a preferred value and a maximum. The rem terms provide root-relative bounds and 3vw makes the preferred value grow with the viewport.',
        da: 'clamp() tager en minimumsværdi, en foretrukken værdi og en maksimumsværdi. Rem-leddene giver grænser, der er relative til roden, og 3vw får den foretrukne værdi til at vokse med viewporten.',
      },
    }), retired: true },

    b.annotate({
      slug: 'clamp-parts.v2',
      section: 'Font size and type scales',
      prompt: {
        en: 'Label each marked part of this fluid heading size.',
        da: 'Sæt den rigtige betegnelse på hver markeret del af denne flydende overskriftsstørrelse.',
      },
      language: 'css',
      code: 'h1 {\n    font-size: clamp(1.75rem, 1rem + 2.5vw, 3.5rem);\n}',
      targets: [
        { text: '1.75rem', label: 'the declaration' },
        { text: '1rem + 2.5vw', label: 'the declaration' },
        { text: '3.5rem', label: 'the declaration' },
      ],
      annotations: [
        { en: 'The lower bound of the clamp', da: 'Den nedre grænse for clamp' },
        { en: 'The preferred value that grows with the viewport', da: 'Den foretrukne værdi, der vokser med viewporten' },
        { en: 'The upper bound of the clamp', da: 'Den øvre grænse for clamp' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`clamp()` takes a minimum, a preferred value and a maximum. Here `1.75rem` is the 28px lower bound at a 16px root, `1rem + 2.5vw` is the preferred value that grows with the viewport, and `3.5rem` is the 56px upper bound.',
        da: '`clamp()` tager en minimumsværdi, en foretrukken værdi og en maksimumsværdi. Her er `1.75rem` den nedre grænse på 28px ved en rod på 16px, `1rem + 2.5vw` er den foretrukne værdi, der vokser med viewporten, og `3.5rem` er den øvre grænse på 56px.',
      },
    }),

    // Line height and measure
    b.single({
      slug: 'unitless-line-height-child',
      section: 'Line height and measure',
      prompt: {
        en: 'The note paragraph has font-size: 20px. What is its used line-height in pixels?',
        da: 'Noteafsnittet har font-size: 20px. Hvilken line-height bruger det, målt i pixels?',
      },
      code: 'body {\n    font-size: 16px;\n    line-height: 1.6;\n}\n\n.note {\n    font-size: 20px;\n}',
      language: 'css',
      options: [
        { en: '32px', da: '32px' },
        { en: '25.6px', da: '25.6px' },
        { en: '20px', da: '20px' },
        { en: '1.6px', da: '1.6px' },
      ],
      answer: 0,
      explanation: {
        en: 'A unitless `line-height` inherits as a multiplier, so each descendant multiplies it by its own font size: 1.6 × 20px = 32px. A fixed length would have inherited unchanged.',
        da: 'En enhedsløs `line-height` nedarves som et forholdstal, så hvert efterkommerelement ganger det med sin egen fontstørrelse: 1,6 × 20px = 32px. En fast længde ville være nedarvet uændret.',
      },
    }),
    b.single({
      slug: 'measure-is-approximate',
      section: 'Line height and measure',
      prompt: {
        en: 'A prose column is limited with max-width: 65ch. Why is that only an approximation of 65 characters per line?',
        da: 'En tekstkolonne begrænses med max-width: 65ch. Hvorfor er det kun en tilnærmelse til 65 tegn pr. linje?',
      },
      options: [
        { en: 'ch is the advance width of the 0 glyph, and other characters have different widths.', da: 'ch er advancebredden af 0-tegnet, og andre tegn har forskellige bredder.' },
        { en: 'ch counts pixels, not characters.', da: 'ch tæller pixels, ikke tegn.' },
        { en: 'Browsers round 65ch to the nearest 10 characters.', da: 'Browsere runder 65ch til nærmeste 10 tegn.' },
        { en: '65ch is a fixed 65-word limit.', da: '65ch er en fast grænse på 65 ord.' },
      ],
      answer: 0,
      explanation: {
        en: 'The font decides the ch width, and proportional fonts give different characters different widths. The reading range of roughly 45–75 characters is therefore a guide, not an exact count.',
        da: 'Fonten bestemmer ch-bredden, og proportionale fonte giver forskellige tegn forskellige bredder. Læseområdet på cirka 45–75 tegn er derfor en rettesnor, ikke et præcist antal.',
      },
    }),
    b.single({
      slug: 'line-height-not-paragraph-margin',
      section: 'Line height and measure',
      prompt: {
        en: 'The lines inside a paragraph feel too tight, but the space between paragraphs is fine. Which property should change?',
        da: 'Linjerne inde i et afsnit føles for tætte, men afstanden mellem afsnittene er fin. Hvilken egenskab bør ændres?',
      },
      options: [
        { en: 'line-height', da: 'line-height' },
        { en: 'margin-block', da: 'margin-block' },
        { en: 'padding-block', da: 'padding-block' },
        { en: 'letter-spacing', da: 'letter-spacing' },
      ],
      answer: 0,
      explanation: {
        en: 'Line height spaces the lines inside a paragraph; margins separate the paragraph blocks. Changing margin-block would open the gaps between paragraphs instead.',
        da: 'Line-height skaber afstand mellem linjerne inde i et afsnit; margins adskiller afsnittene som blokke. Ændres margin-block, ville hullerne mellem afsnittene i stedet blive større.',
      },
    }),
    b.typed({
      slug: 'unitless-line-height-value',
      section: 'Line height and measure',
      prompt: {
        en: 'Write the unitless value that gives body text a line height 1.6 times its own font size, so descendants can recalculate it.',
        da: 'Skriv den enhedsløse værdi, der giver brødtekst en line-height på 1.6 gange sin egen fontstørrelse, så efterkommere kan beregne den igen.',
      },
      language: 'css',
      code: 'body {\n    line-height: {{answer}};\n}',
      expected: '1.6',
      alternatives: ['1.60'],
      explanation: {
        en: 'A unitless line-height inherits as a factor. If it were written as a length, descendants would inherit that fixed length instead of scaling it to their own font size.',
        da: 'En enhedsløs line-height nedarves som et forholdstal. Hvis den blev skrevet som en længde, ville efterkommere arve den faste længde i stedet for at skalere den til deres egen fontstørrelse.',
      },
    }),

    // Weight, style, and decoration
    b.single({
      slug: 'weight-supported-by-font',
      section: 'Weight, style, and decoration',
      prompt: {
        en: 'A designer asks for `font-weight: 550` on a family that provides only 400 and 700 faces. What happens?',
        da: 'En designer beder om `font-weight: 550` på en familie, der kun tilbyder 400- og 700-vægte. Hvad sker der?',
      },
      options: [
        { en: 'CSS allows the value, but the family may support only selected weights.', da: 'CSS tillader værdien, men familien understøtter måske kun udvalgte vægte.' },
        { en: '550 is invalid, because only 400 and 700 exist in CSS.', da: '550 er ugyldig, fordi kun 400 og 700 findes i CSS.' },
        { en: 'The browser downloads a 550 face automatically.', da: 'Browseren downloader automatisk en 550-vægt.' },
        { en: 'The value is silently changed to 400 in every browser.', da: 'Værdien ændres stille til 400 i enhver browser.' },
      ],
      answer: 0,
      explanation: {
        en: 'CSS accepts 550 because numeric weights run from 1 to 1000, but this family has no 550 face. The browser must choose or synthesise from the 400 and 700 faces, so the result is not a true 550 weight.',
        da: 'CSS accepterer 550, fordi numeriske vægte går fra 1 til 1000, men denne familie har ingen 550-vægt. Browseren må vælge eller efterligne ud fra 400- og 700-vægtene, så resultatet er ikke en ægte 550-vægt.',
      },
    }),
    { ...b.single({
      slug: 'text-transform-does-not-rewrite',
      section: 'Weight, style, and decoration',
      prompt: {
        en: 'The text in the markup is "New arrivals", and CSS applies text-transform: uppercase. What is stored in the document?',
        da: 'Teksten i markupen er "New arrivals", og CSS anvender text-transform: uppercase. Hvad står der i dokumentet?',
      },
      code: '<p class="eyebrow">New arrivals</p>',
      language: 'html',
      options: [
        { en: 'New arrivals; only the presentation is uppercase', da: 'New arrivals; kun præsentationen er med store bogstaver' },
        { en: 'NEW ARRIVALS, because CSS rewrites the text', da: 'NEW ARRIVALS, fordi CSS omskriver teksten' },
        { en: 'new arrivals, because uppercase is removed', da: 'new arrivals, fordi store bogstaver fjernes' },
        { en: 'The text is removed from the accessibility tree', da: 'Teksten fjernes fra tilgængelighedstræet' },
      ],
      answer: 0,
      explanation: {
        en: 'The document’s source and textContent still contain New arrivals. CSS transforms the rendered text, which some APIs or copy operations can expose.',
        da: 'Dokumentets kilde og textContent indeholder stadig New arrivals. CSS ændrer den viste tekst, som nogle API’er og kopieringsfunktioner kan gengive.',
      },
    }), retired: true },

    b.single({
      slug: 'text-transform-does-not-rewrite.v2',
      section: 'Weight, style, and decoration',
      prompt: {
        en: 'The page runs the script below. What does `p.textContent` return, and how is the paragraph rendered?',
        da: 'Siden kører scriptet nedenfor. Hvad returnerer `p.textContent`, og hvordan vises afsnittet?',
      },
      code: '<p class="eyebrow">New arrivals</p>\n<style>\n  .eyebrow { text-transform: uppercase; }\n</style>\n<script>\n  const p = document.querySelector(".eyebrow");\n  console.log(p.textContent);\n  console.log(getComputedStyle(p).textTransform);\n</script>',
      language: 'html',
      options: [
        { en: '`textContent` is “New arrivals”; the rendered text is “NEW ARRIVALS”; computed `text-transform` is “uppercase”.', da: '`textContent` er “New arrivals”; den viste tekst er “NEW ARRIVALS”; den beregnede `text-transform` er “uppercase”.' },
        { en: '`textContent` is “NEW ARRIVALS”; the rendered text is “NEW ARRIVALS”; computed `text-transform` is “uppercase”.', da: '`textContent` er “NEW ARRIVALS”; den viste tekst er “NEW ARRIVALS”; den beregnede `text-transform` er “uppercase”.' },
        { en: '`textContent` is “New arrivals”; the rendered text is “New arrivals”; computed `text-transform` is “none”.', da: '`textContent` er “New arrivals”; den viste tekst er “New arrivals”; den beregnede `text-transform` er “none”.' },
        { en: '`textContent` is “new arrivals”; the rendered text is “NEW ARRIVALS”; computed `text-transform` is “none”.', da: '`textContent` er “new arrivals”; den viste tekst er “NEW ARRIVALS”; den beregnede `text-transform` er “none”.' },
      ],
      answer: 0,
      explanation: {
        en: '`text-transform` changes how the text is painted, not the stored characters. `textContent` still returns “New arrivals”, the browser renders “NEW ARRIVALS”, and `getComputedStyle` reports `uppercase`.',
        da: '`text-transform` ændrer, hvordan teksten tegnes, ikke de gemte tegn. `textContent` returnerer stadig “New arrivals”, browseren viser “NEW ARRIVALS”, og `getComputedStyle` rapporterer `uppercase`.',
      },
    }),
    b.single({
      slug: 'underline-beyond-colour',
      section: 'Weight, style, and decoration',
      prompt: {
        en: 'A link is distinguished only by a different colour, with no underline. Why is that a problem?',
        da: 'Et link kendes kun på en anden farve, uden understregning. Hvorfor er det et problem?',
      },
      options: [
        { en: 'Colour alone may not communicate the link; an underline adds a non-colour cue.', da: 'Farve alene formidler måske ikke linket; en understregning giver et signal uden om farven.' },
        { en: 'Links must always use the browser’s default blue.', da: 'Links skal altid bruge browserens standardblå.' },
        { en: 'Underlines make the page load faster.', da: 'Understregninger gør siden hurtigere at indlæse.' },
        { en: 'text-decoration removes the link target.', da: 'text-decoration fjerner linkets mål.' },
      ],
      answer: 0,
      explanation: {
        en: 'Link underlines provide a cue beyond colour, which matters when colour is hard to distinguish. text-decoration-thickness can adjust how strong the underline is.',
        da: 'Understregninger på links giver et signal ud over farven, hvilket betyder noget, når farver er svære at skelne. text-decoration-thickness kan justere, hvor kraftig understregningen er.',
      },
    }),
    b.match({
      slug: 'type-property-roles',
      section: 'Weight, style, and decoration',
      prompt: {
        en: 'Match each declaration with what it controls.',
        da: 'Match hver deklaration med det, den styrer.',
      },
      pairs: [
        [{ code: 'font-weight: 400' }, { en: 'Normal weight', da: 'Normal vægt' }],
        [{ code: 'font-weight: 700' }, { en: 'Bold weight', da: 'Fed vægt' }],
        [{ code: 'font-style: italic' }, { en: 'Italic style, often used for emphasis', da: 'Kursiv stil, ofte brugt til fremhævning' }],
        [{ code: 'text-decoration: underline' }, { en: 'A visible cue for a link beyond colour', da: 'Et synligt signal om et link ud over farven' }],
        [{ code: 'font-variant-numeric: tabular-nums' }, { en: 'Equal-width digits in numeric columns', da: 'Lige brede cifre i numeriske kolonner' }],
      ],
      explanation: {
        en: '400 is commonly normal and 700 bold; italic styles emphasis, underlines mark links without relying on colour, and tabular numerals keep digits aligned in columns.',
        da: '400 er normalt normal og 700 fed; kursiv fremhæver, understregninger markerer links uden at stole på farve, og tabular-nums holder cifrene på linje i kolonner.',
      },
    }),

    // Alignment and wrapping
    { ...b.single({
      slug: 'start-alignment-long-prose',
      section: 'Alignment and wrapping',
      prompt: {
        en: 'Which text-align value generally suits long prose and follows the text direction?',
        da: 'Hvilken text-align-værdi passer generelt til lang brødtekst og følger tekstens retning?',
      },
      options: [
        { en: 'start', da: 'start' },
        { en: 'center', da: 'center' },
        { en: 'end', da: 'end' },
        { en: 'justify', da: 'justify' },
      ],
      answer: 0,
      explanation: {
        en: 'start and end follow the text direction, so start stays correct in both left-to-right and right-to-left text. Centring is more useful for short headings than long prose.',
        da: 'start og end følger tekstens retning, så start forbliver korrekt i både venstre-til-højre og højre-til-venstre tekst. Centrering er mere nyttig til korte overskrifter end lang brødtekst.',
      },
    }), retired: true },

    b.single({
      slug: 'start-alignment-long-prose.v2',
      section: 'Alignment and wrapping',
      prompt: {
        en: 'The same `.prose` rule is used on an English page and on an Arabic page with `dir="rtl"`. Which value aligns the first line at the reading start in both directions without stretching the lines?',
        da: 'Den samme `.prose`-regel bruges på en engelsk side og på en arabisk side med `dir="rtl"`. Hvilken værdi justerer første linje ved læseretningens start i begge retninger uden at strække linjerne?',
      },
      code: '<p class="prose">Hello world</p>\n<p class="prose" dir="rtl">مرحبا بالعالم</p>',
      language: 'html',
      options: [
        { en: '`text-align: start`', da: '`text-align: start`' },
        { en: '`text-align: left`', da: '`text-align: left`' },
        { en: '`text-align: right`', da: '`text-align: right`' },
        { en: '`text-align: justify`', da: '`text-align: justify`' },
      ],
      answer: 0,
      explanation: {
        en: '`start` follows the text direction: it means left on the English page and right on the `dir="rtl"` page. `left` and `right` are physical and work in only one direction; `justify` stretches the lines, which the task rules out.',
        da: '`start` følger tekstretningen: det betyder venstre på den engelske side og højre på `dir="rtl"`-siden. `left` og `right` er fysiske og virker kun i én retning; `justify` strækker linjerne, hvilket opgaven udelukker.',
      },
    }),
    b.single({
      slug: 'balance-short-heading',
      section: 'Alignment and wrapping',
      prompt: {
        en: 'A short hero heading wraps onto two lines and ends with one lonely word. Which declaration improves the balance?',
        da: 'En kort hero-overskrift brydes over to linjer og ender med et ensomt ord. Hvilken deklaration forbedrer balancen?',
      },
      options: [
        { en: 'text-wrap: balance', da: 'text-wrap: balance' },
        { en: 'text-wrap: nowrap', da: 'text-wrap: nowrap' },
        { en: 'overflow-wrap: anywhere', da: 'overflow-wrap: anywhere' },
        { en: 'white-space: pre', da: 'white-space: pre' },
      ],
      answer: 0,
      explanation: {
        en: 'text-wrap: balance balances short multi-line headings so the lines end more evenly. nowrap prevents wrapping, and overflow-wrap: anywhere is a fix for long unbreakable strings.',
        da: 'text-wrap: balance balancerer korte overskrifter over flere linjer, så linjerne slutter mere jævnt. nowrap forhindrer ombrydning, og overflow-wrap: anywhere er en løsning til lange ord, der ikke kan brydes.',
      },
    }),
    b.single({
      slug: 'long-url-overflow',
      section: 'Alignment and wrapping',
      prompt: {
        en: 'A long URL does not fit inside this prose column and overflows its edge. Which declaration lets the URL wrap?',
        da: 'En lang URL passer ikke i tekstkolonnen og løber ud over kanten. Hvilken deklaration lader browseren ombryde URL’en?',
      },
      code: '.prose {\n    max-width: 65ch;\n}',
      language: 'css',
      options: [
        { en: 'overflow-wrap: anywhere', da: 'overflow-wrap: anywhere' },
        { en: 'text-wrap: balance', da: 'text-wrap: balance' },
        { en: 'white-space: nowrap', da: 'white-space: nowrap' },
        { en: 'font-variant-numeric: tabular-nums', da: 'font-variant-numeric: tabular-nums' },
      ],
      answer: 0,
      explanation: {
        en: 'overflow-wrap: anywhere lets the browser break a string that otherwise would not fit on a line. text-wrap: balance redistributes text across existing break opportunities.',
        da: 'overflow-wrap: anywhere lader browseren bryde en streng, der ellers ikke kan være på linjen. text-wrap: balance fordeler teksten ved de linjeskift, der allerede er mulige.',
      },
    }),

    // Web fonts
    b.single({
      slug: 'font-url-relative-to-stylesheet',
      section: 'Web fonts',
      prompt: {
        en: 'The external stylesheet lives at css/site.css and contains this rule. Where does the browser look for the font file?',
        da: 'Det eksterne stylesheet ligger på css/site.css og indeholder denne regel. Hvor leder browseren efter fontfilen?',
      },
      code: '@font-face {\n    font-family: "Inter";\n    src: url("../fonts/inter.woff2") format("woff2");\n}',
      language: 'css',
      options: [
        { en: 'Relative to the stylesheet, so in fonts/ next to the css folder', da: 'Relativt til stylesheetet, altså i fonts/ ved siden af css-mappen' },
        { en: 'Relative to the HTML document that links the stylesheet', da: 'Relativt til det HTML-dokument, der linker stylesheetet' },
        { en: 'Always at the site root, ignoring the path', da: 'Altid i site-roden, uden hensyn til stien' },
        { en: 'In the browser’s own font folder', da: 'I browserens egen fontmappe' },
      ],
      answer: 0,
      explanation: {
        en: 'URLs inside an external stylesheet are resolved relative to that stylesheet. From css/site.css, ../fonts/inter.woff2 points to fonts/inter.woff2 beside the css folder.',
        da: 'URL’er inde i et eksternt stylesheet opløses relativt til dette stylesheet. Fra css/site.css peger ../fonts/inter.woff2 på fonts/inter.woff2 ved siden af css-mappen.',
      },
    }),
    b.tokens({
      slug: 'font-display-swap',
      section: 'Web fonts',
      prompt: {
        en: 'Choose the value with a very short text-blocking period that still lets the downloaded font replace the fallback whenever it is ready.',
        da: 'Vælg værdien, der kun skjuler teksten kortvarigt og lader den hentede skrifttype erstatte den midlertidige, når den er klar.',
      },
      language: 'css',
      code: '@font-face {\n    font-family: "Inter";\n    src: url("inter.woff2") format("woff2");\n    font-display: {{value}};\n}',
      tokens: ['swap', 'block', 'fallback', 'optional'],
      answers: { value: 0 },
      explanation: {
        en: '`font-display: swap` has a very short block period. After it, the browser shows the fallback if the font is still loading and can replace it whenever the font becomes available.',
        da: '`font-display: swap` skjuler kun teksten i et meget kort tidsrum. Derefter bruger browseren en midlertidig skrifttype, hvis den ønskede stadig hentes, og skifter, når den er klar.',
      },
    }),
    b.bug({
      slug: 'static-font-claims-variable-range',
      section: 'Web fonts',
      prompt: {
        en: 'inter-regular.woff2 is a static regular face, but the rule claims a whole weight range and the browser may fake weights. Mark the line with the bug.',
        da: 'inter-regular.woff2 er en statisk regular-vægt, men reglen påstår et helt vægtinterval, og browseren kan efterligne vægte. Markér linjen med fejlen.',
      },
      language: 'css',
      code: '@font-face {\n    font-family: "Inter";\n    src: url("inter-regular.woff2") format("woff2");\n    font-weight: 100 900;\n}',
      line: 4,
      explanation: {
        en: '100 900 advertises this face for an entire weight range. It does not create new weights in the file. Declare font-weight: 400 for this regular face so the browser can match it correctly.',
        da: '100 900 fortæller browseren, at den kan vælge denne font til et helt vægtinterval. Det skaber ikke nye vægte i filen. Angiv font-weight: 400, så browseren kan matche den faktiske vægt.',
      },
    }),
    { ...b.multi({
      slug: 'webfont-loading-advice',
      section: 'Web fonts',
      prompt: {
        en: 'Which statements about loading web fonts follow the note? Select all that apply.',
        da: 'Hvilke udsagn om indlæsning af webfonte følger noten? Vælg alle, der passer.',
      },
      options: [
        { en: 'Load only the families, styles and weights the design actually needs.', da: 'Indlæs kun de familier, stilarter og vægte, designet faktisk behøver.' },
        { en: 'The font’s licence must permit web use.', da: 'Fontens licens skal tillade brug på nettet.' },
        { en: 'Different font metrics can change line wrapping and layout.', da: 'Forskelle i skrifttypernes mål kan ændre linjeombrydning og layout.' },
        { en: 'A web font always wraps text exactly like the fallback font.', da: 'En webfont bryder altid teksten på præcis samme steder som fallback-fonten.' },
        { en: 'Any font file found online may be used freely.', da: 'Enhver fontfil, der findes på nettet, må bruges frit.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Loading only what is needed reduces download cost, the licence must permit web use, and different metrics can change wrapping and layout. The metrics may therefore differ from the fallback, and an arbitrary font file is not automatically licensed.',
        da: 'Det reducerer downloadomkostningerne kun at indlæse det nødvendige, licensen skal tillade webbrug, og forskellig metrik kan ændre linjebrydning og layout. Metrikken kan altså afvige fra fallback-fonten, og en tilfældig fontfil er ikke automatisk licenseret.',
      },
    }), retired: true },

    b.multi({
      slug: 'webfont-loading-advice.v2',
      section: 'Web fonts',
      prompt: {
        en: 'A page uses only regular and bold Inter. The team proposes the two `@font-face` rules below. Which statements about this loading plan are correct? Select all that apply.',
        da: 'En side bruger kun regular og bold Inter. Teamet foreslår de to `@font-face`-regler nedenfor. Hvilke udsagn om denne indlæsningsplan er korrekte? Vælg alle, der passer.',
      },
      code: '@font-face {\n    font-family: "Inter";\n    src: url("inter-regular.woff2") format("woff2");\n    font-weight: 400;\n}\n@font-face {\n    font-family: "Inter";\n    src: url("inter-bold.woff2") format("woff2");\n    font-weight: 700;\n}',
      language: 'css',
      options: [
        { en: 'Loading only the 400 and 700 faces avoids downloading weights the design does not use.', da: 'At indlæse kun 400- og 700-vægtene undgår at downloade vægte, designet ikke bruger.' },
        { en: 'The font files may be used only if their licence permits web use.', da: 'Fontfilerne må kun bruges, hvis deres licens tillader brug på nettet.' },
        { en: 'Different font metrics can change line wrapping when Inter replaces the fallback.', da: 'Forskellige skriftmål kan ændre linjeombrydningen, når Inter erstatter reservefonten.' },
        { en: 'Declaring two faces guarantees that Inter wraps text exactly like the fallback.', da: 'At erklære to vægte garanterer, at Inter bryder teksten præcis som reservefonten.' },
        { en: 'Any Inter file found online may be used freely.', da: 'Enhver Inter-fil, der findes på nettet, må bruges frit.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The two rules request only the 400 and 700 files, which reduces download cost. The licence must still permit web use. Inter’s metrics can differ from the fallback, so wrapping can change; two faces do not guarantee identical wrapping, and an online file is not automatically licensed.',
        da: 'De to regler henter kun 400- og 700-filerne, hvilket reducerer downloadomkostningerne. Licensen skal stadig tillade brug på nettet. Inters skriftmål kan afvige fra reservefonten, så ombrydningen kan ændre sig; to vægte garanterer ikke identisk ombrydning, og en fil på nettet er ikke automatisk licenseret.',
      },
    }),
    { ...b.multi({
      slug: 'font-stack-and-webfont-advice',
      section: 'Font families and fallbacks',
      prompt: {
        en: 'Which statements follow the note’s advice on font stacks and web fonts? Select all that apply.',
        da: 'Hvilke udsagn følger notens råd om fontstacks og webfonte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Quote family names that contain spaces.', da: 'Sæt citationstegn om familienavne, der indeholder mellemrum.' },
        { en: 'End the stack with an appropriate generic family.', da: 'Afslut stacken med en passende generisk familie.' },
        { en: 'System fonts require no font download.', da: 'Systemfonte kræver ingen download af font.' },
        { en: 'A downloaded font needs no fallback once it has been declared.', da: 'En downloadet font kræver ingen fallback, når den er erklæret.' },
        { en: 'Every font supports every weight from 1 to 1000.', da: 'Enhver font understøtter enhver vægt fra 1 til 1000.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Quote names with spaces, end with a generic family, and remember that system fonts need no download. A downloadable font still needs a usable fallback, and a font may support only selected weights.',
        da: 'Sæt citationstegn om navne med mellemrum, afslut med en generisk familie, og husk at systemfonte ikke skal downloades. En downloadbar font kræver stadig en brugbar fallback, og en font understøtter måske kun udvalgte vægte.',
      },
    }), retired: true },

    {
      ...b.multi(fontStackAdvice),
      retired: true,
      explanation: `The saved key credited the claim about spaces. ${fontStackAdvice.explanation.en}`,
      explanationDa: `Det gemte facit gav point for udsagnet om mellemrum. ${fontStackAdvice.explanation.da}`,
    },
    b.multi({
      ...fontStackAdvice,
      slug: 'font-stack-and-webfont-advice.v3',
      prompt: {
        en: 'Which claims about the family name, font download, and fallback fonts in this CSS are true? Select all that apply.',
        da: 'Hvilke udsagn om familienavnet, download af fonten og reservefonte i denne CSS er sande? Vælg alle korrekte svar.',
      },
      options: [
        { en: 'Without quotes or escaping, the final `3` is a number token, not part of a valid unquoted family name.', da: 'Uden citationstegn eller en escape-sekvens læses det sidste `3` som et tal, ikke som en gyldig del af familienavnet.' },
        ...fontStackAdvice.options.slice(1),
      ],
    }),
  ],
};
