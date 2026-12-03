import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.15-media-queries';
const b = poolBuilder('web1', noteId, ['web1.responsive-design']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Query syntax
    b.single({
      slug: 'omitted-media-type',
      section: 'Query syntax',
      prompt: {
        en: 'A media query is written `@media (min-width: 48rem) { ... }` with no media type. Which output does it apply to?',
        da: 'En media query er skrevet `@media (min-width: 48rem) { ... }` uden en media type. Hvilket output gælder den for?',
      },
      options: [
        { en: 'All media — omitting the type normally means all.', da: 'Alle medier — udelades media-typen, betyder den normalt all.' },
        { en: 'Only screens; screen is always implied.', da: 'Kun skærme; screen er altid underforstået.' },
        { en: 'Only mobile devices.', da: 'Kun mobile enheder.' },
        { en: 'Only printers.', da: 'Kun printere.' },
      ],
      answer: 0,
      explanation: {
        en: 'Omitting the media type normally means all. Writing screen would restrict the query to screens and exclude print.',
        da: 'Udelades media-typen, betyder den normalt all. Skrives screen, begrænses queryen til skærme og print udelukkes.',
      },
    }),
    b.single({
      slug: 'viewport-meta-needed',
      section: 'Query syntax',
      prompt: {
        en: 'A responsive page is missing `<meta name="viewport" content="width=device-width, initial-scale=1">`. What happens to its width-based media queries on a phone?',
        da: 'En responsiv side mangler `<meta name="viewport" content="width=device-width, initial-scale=1">`. Hvad sker der med dens breddebaserede media queries på en telefon?',
      },
      options: [
        {
          en: 'The layout viewport stays a wide virtual desktop viewport, so the phone does not match the narrow-width conditions.',
          da: 'Layout-viewporten forbliver en bred virtuel desktop-viewport, så telefonen matcher ikke de smalle breddebetingelser.',
        },
        { en: 'The queries still work; the meta tag only affects JavaScript.', da: 'Queriesne virker stadig; meta-tagget påvirker kun JavaScript.' },
        { en: 'The browser ignores all media queries on phones.', da: 'Browseren ignorerer alle media queries på telefoner.' },
        { en: 'The phone emulates a tablet viewport instead.', da: 'Telefonen emulerer en tablet-viewport i stedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The viewport declaration makes the layout viewport correspond to the device width instead of a wide virtual desktop viewport. Without it, the narrow-width conditions do not match as intended.',
        da: 'Viewport-deklarationen får layout-viewporten til at svare til enhedens bredde i stedet for en bred virtuel desktop-viewport. Uden den matcher de smalle breddebetingelser ikke, som tilsigtet.',
      },
    }),
    b.match({
      slug: 'query-parts',
      section: 'Query syntax',
      prompt: {
        en: 'Match each part of the query to its role.',
        da: 'Match hver del af queryen med dens rolle.',
      },
      pairs: [
        [{ code: '@media' }, { en: 'Starts the conditional rule', da: 'Starter den betingede regel' }],
        [{ code: 'screen' }, { en: 'The media type', da: 'Media-typen' }],
        [{ code: '(min-width: 48rem)' }, { en: 'A media feature condition', da: 'En betingelse om en medieegenskab (media feature)' }],
        [{ code: 'and' }, { en: 'Requires both conditions to match', da: 'Kræver, at begge betingelser matcher' }],
      ],
      explanation: {
        en: '@media opens the conditional rule, screen is the media type, (min-width: 48rem) is a media feature condition, and and joins conditions that must all match.',
        da: '@media åbner den betingede regel, screen er media-typen, (min-width: 48rem) er en betingelse om en medieegenskab, og and forbinder betingelser, der alle skal matche.',
      },
    }),

    // Width ranges and units
    b.single({
      slug: 'boundary-included',
      section: 'Width ranges and units',
      prompt: {
        en: 'A tablet viewport is exactly 768px wide, and the browser\'s initial font size is 16px. Does `@media (min-width: 48rem)` match, and does `@media (max-width: 48rem)` match?',
        da: 'En tablet-viewport er præcis 768px bred, og browserens initial-skriftstørrelse er 16px. Matcher `@media (min-width: 48rem)`, og matcher `@media (max-width: 48rem)`?',
      },
      options: [
        {
          en: 'Both match — min-width and max-width include their boundary.',
          da: 'Begge matcher — min-width og max-width inkluderer deres grænse.',
        },
        { en: 'Only min-width matches; max-width excludes the boundary.', da: 'Kun min-width matcher; max-width udelukker grænsen.' },
        { en: 'Only max-width matches.', da: 'Kun max-width matcher.' },
        { en: 'Neither; the width must lie strictly inside the range.', da: 'Ingen af dem; bredden skal ligge strengt inden for intervallet.' },
      ],
      answer: 0,
      explanation: {
        en: '48rem is 768px at an initial size of 16px, and both min-width and max-width include their boundary — so both queries match at exactly that width. Range syntax can express adjacent ranges without this double match.',
        da: '48rem er 768px ved en initial størrelse på 16px, og både min-width og max-width inkluderer deres grænse — så begge queries matcher ved netop den bredde. Range-syntax kan udtrykke nabointervaller uden denne dobbeltmatch.',
      },
    }),
    b.single({
      slug: 'rem-uses-initial-size',
      section: 'Width ranges and units',
      prompt: {
        en: 'The browser’s initial font size is 16px. Does `html { font-size: 20px; }` move a `(min-width: 48rem)` breakpoint from 768px to 960px?',
        da: 'Browserens initiale skriftstørrelse er 16px. Flytter `html { font-size: 20px; }` et breakpoint ved `(min-width: 48rem)` fra 768px til 960px?',
      },
      options: [
        {
          en: 'No — media queries use the browser\'s initial font size, not the authored root size, so the breakpoint stays at 768px.',
          da: 'Nej — media queries bruger browserens initial-skriftstørrelse, ikke den skrevne root-størrelse, så breakpointet forbliver ved 768px.',
        },
        { en: 'Yes — rem in queries always follows the current root font size.', da: 'Ja — rem i queries følger altid den aktuelle root-skriftstørrelse.' },
        { en: 'Yes, but only in em-based queries.', da: 'Ja, men kun i em-baserede queries.' },
        { en: 'No — breakpoints must be written in px to work at all.', da: 'Nej — breakpoints skal skrives i px for at virke overhovedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'In media-query conditions, both em and rem use the browser\'s initial font size, which can reflect the user\'s default text-size preference. An authored html font size does not move the breakpoint; a different initial size does.',
        da: 'I media query-betingelser bruger både em og rem browserens initial-skriftstørrelse, som kan afspejle brugerens standardindstilling for tekststørrelse. En skrevet html-skriftstørrelse flytter ikke breakpointet; en anden initial størrelse gør.',
      },
    }),
    b.typed({
      slug: 'range-syntax',
      section: 'Width ranges and units',
      prompt: {
        en: 'Write the media condition that matches viewports from 30rem wide up to but not including 60rem, using the modern range syntax.',
        da: 'Skriv media-betingelsen, der matcher viewports fra 30rem i bredden op til men ikke med 60rem, med den moderne range-syntax.',
      },
      code: '@media {{answer}} {\n    .layout {\n        grid-template-columns: 1fr;\n    }\n}',
      expected: '(30rem <= width < 60rem)',
      alternatives: ['(width >= 30rem) and (width < 60rem)', '(30rem <= width) and (width < 60rem)'],
      language: 'css',
      explanation: {
        en: 'The half-open range (30rem <= width < 60rem) includes 30rem and excludes 60rem, expressing adjacent ranges without overlap or an artificial one-pixel gap. The and-form is equivalent.',
        da: 'Det halvåbne interval (30rem <= width < 60rem) inkluderer 30rem og udelukker 60rem og udtrykker nabointervaller uden overlap eller et opfundet hul på én pixel. and-formen er ækvivalent.',
      },
    }),

    // Combining conditions
    b.single({
      slug: 'comma-means-or',
      section: 'Combining conditions',
      prompt: {
        en: 'What does the comma in `@media (width < 30rem), (orientation: portrait) { ... }` mean?',
        da: 'Hvad betyder kommaet i `@media (width < 30rem), (orientation: portrait) { ... }`?',
      },
      options: [
        {
          en: 'The rules apply when either condition matches — the queries are alternatives.',
          da: 'Reglerne gælder, når enten den ene eller den anden betingelse matcher — queriesne er alternativer.',
        },
        { en: 'Both conditions must match.', da: 'Begge betingelser skal matche.' },
        { en: 'The second condition overrides the first.', da: 'Den anden betingelse tilsidesætter den første.' },
        { en: 'The query is invalid; conditions must be joined with and.', da: 'Queryen er ugyldig; betingelser skal forbindes med and.' },
      ],
      answer: 0,
      explanation: {
        en: 'Comma-separated queries are alternatives: one matching is enough. and instead requires all connected conditions, and modern syntax also has or and not.',
        da: 'Kommaseparerede queries er alternativer: det er nok, at én matcher. and kræver derimod alle de forbundne betingelser, og moderne syntax har også or og not.',
      },
    }),
    b.single({
      slug: 'orientation-compares-dimensions',
      section: 'Combining conditions',
      prompt: {
        en: 'What does `(orientation: portrait)` actually compare?',
        da: 'Hvad sammenligner `(orientation: portrait)` faktisk?',
      },
      options: [
        {
          en: 'The viewport\'s dimensions — not a reliable label for a device or its physical rotation.',
          da: 'Viewportens dimensioner — ikke en pålidelig etiket for en enhed eller dens fysiske rotation.',
        },
        { en: 'The device\'s physical rotation sensor.', da: 'Enhedens fysiske rotationssensor.' },
        { en: 'The content\'s aspect ratio.', da: 'Indholdets aspektforhold.' },
        { en: 'The user\'s system-wide display setting.', da: 'Brugerens indstilling for skærm i systemet.' },
      ],
      answer: 0,
      explanation: {
        en: 'orientation compares the viewport\'s dimensions. A rotated phone or an unusual window changes the match, so it does not reliably identify a device.',
        da: 'orientation sammenligner viewportens dimensioner. En roteret telefon eller et usædvanligt vindue ændrer matchet, så det identificerer ikke pålideligt en enhed.',
      },
    }),
    b.matrix({
      slug: 'combining-rules',
      section: 'Combining conditions',
      prompt: {
        en: 'Is each statement about combining conditions true or false?',
        da: 'Er hvert udsagn om at kombinere betingelser sandt eller falsk?',
      },
      rows: [
        [
          { en: 'and requires all connected conditions to match.', da: 'and kræver, at alle forbundne betingelser matcher.' },
          0,
        ],
        [
          { en: 'Comma-separated queries act as alternatives (or).', da: 'Kommaseparerede queries fungerer som alternativer (or).' },
          0,
        ],
        [
          {
            en: 'Modern condition syntax supports or and not, with parentheses to group combinations.',
            da: 'Moderne betingelsessyntax understøtter or og not, med parenteser til at gruppere kombinationer.',
          },
          0,
        ],
        [
          { en: 'or and not must be written as commas instead.', da: 'or og not skal i stedet skrives som kommaer.' },
          1,
        ],
      ],
      explanation: {
        en: 'and chains requirements, commas separate alternative queries, and modern syntax adds or and not with grouping parentheses.',
        da: 'and kæder kravene sammen, kommaer adskiller alternative queries, og moderne syntax tilføjer or og not med grupperingsparenteser.',
      },
    }),
    b.tokens({
      slug: 'and-both-dimensions',
      section: 'Combining conditions',
      prompt: {
        en: 'Both the viewport being at least 50em wide and at least 30em tall must hold before the article gets two columns. Which token completes the query?',
        da: 'Både at viewporten er mindst 50em bred og mindst 30em høj skal gælde, før artiklen får to kolonner. Hvilket token fuldender queryen?',
      },
      code: '@media (min-width: 50em) {{join}} (min-height: 30em) {\n    article {\n        column-count: 2;\n    }\n}',
      tokens: ['and', 'or', 'not', ','],
      answers: { join: 0 },
      language: 'css',
      explanation: {
        en: 'and requires all connected conditions. or — or a comma — would apply the two-column layout when either condition alone matches.',
        da: 'and kræver alle de forbundne betingelser. or — eller et komma — ville anvende to-kolonne-layoutet, når én betingelse alene matcher.',
      },
    }),

    // Breakpoints and rule order
    b.single({
      slug: 'content-driven-breakpoints',
      section: 'Breakpoints and rule order',
      prompt: {
        en: 'A teammate proposes placing breakpoints at popular device widths. What is the better guide for choosing breakpoints?',
        da: 'En kollega foreslår at placere breakpoints ved populære enhedsbredder. Hvad er den bedre rettesnor til at vælge breakpoints?',
      },
      options: [
        {
          en: 'The content: where a sidebar gets cramped, the navigation no longer fits, or lines become too long.',
          da: 'Indholdet: hvor sidebjælken bliver trang, navigationen ikke længere passer, eller linjerne bliver for lange.',
        },
        { en: 'A fixed list of current device widths.', da: 'En fast liste over aktuelle enhedsbredder.' },
        { en: 'Round numbers of pixels, for tidier code.', da: 'Runde tal i pixels, for ryddigere kode.' },
        { en: 'One breakpoint only, at 1024px.', da: 'Ét enkelt breakpoint, ved 1024px.' },
      ],
      answer: 0,
      explanation: {
        en: 'A breakpoint is a condition where the layout changes, and it is chosen from the content\'s needs — not from device names, which multiply and age quickly.',
        da: 'Et breakpoint er en betingelse, hvor layoutet ændres, og det vælges ud fra indholdets behov — ikke fra enhedsnavne, der mangfoldiggøres og hurtigt bliver forældede.',
      },
    }),
    b.single({
      slug: 'later-rule-wins',
      section: 'Breakpoints and rule order',
      prompt: {
        en: 'At a viewport of 70rem, both queries below match. How many columns do the cards get?',
        da: 'Ved en viewport på 70rem matcher begge queries nedenfor. Hvor mange kolonner får kortene?',
      },
      code: '@media (min-width: 48rem) {\n    .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n@media (min-width: 64rem) {\n    .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}',
      language: 'css',
      options: [
        { en: '3 — the later rule wins when both match with equal precedence.', da: '3 — den senere regel vinder, når begge matcher med lige forrang.' },
        { en: '2 — the first matching query keeps control.', da: '2 — den først matchende query beholder kontrollen.' },
        {
          en: '3 — the later rule wins because media queries add specificity.',
          da: '3 — den senere regel vinder, fordi media queries tilføjer specificitet.',
        },
        { en: '2 — the narrowest matching query wins.', da: '2 — den smalleste matchende query vinder.' },
      ],
      answer: 0,
      explanation: {
        en: 'Both queries match at wide widths, and with equal cascade precedence the later declaration supplies the columns — which is why narrow-first styles place min-width queries in increasing order.',
        da: 'Ved brede bredder matcher begge queries, og med lige kaskadeforrang giver den senere deklaration kolonnerne — derfor placerer narrow-first-styles deres min-width-queries i stigende rækkefølge.',
      },
    }),
    b.single({
      slug: 'max-width-order',
      section: 'Breakpoints and rule order',
      prompt: {
        en: 'A stylesheet builds its layout with max-width queries. In which order should they generally be written?',
        da: 'Et stylesheet bygger sit layout med max-width-queries. I hvilken rækkefølge bør de generelt skrives?',
      },
      options: [
        { en: 'Decreasing — widest condition first.', da: 'Faldende — den bredeste betingelse først.' },
        { en: 'Increasing — narrowest condition first.', da: 'Stigende — den smalleste betingelse først.' },
        { en: 'Alphabetically by feature name.', da: 'Alfabetisk efter egenskabsnavn.' },
        { en: 'Any order; media queries ignore source order in the cascade.', da: 'Vilkårlig rækkefølge; media queries ignorerer kilderækkefølge i kaskaden.' },
      ],
      answer: 0,
      explanation: {
        en: 'Wide-first styles place max-width queries in decreasing order, mirroring how narrow-first styles place increasing min-width queries. Source order still decides between otherwise equal rules.',
        da: 'Wide-first-styles placerer max-width-queries i faldende rækkefølge, som spejler, hvordan narrow-first-styles placerer min-width-queries i stigende rækkefølge. Kilderækkefølgen afgør stadig mellem ellers lige regler.',
      },
    }),

    // User preferences
    b.single({
      slug: 'prefers-color-scheme',
      section: 'User preferences',
      prompt: {
        en: 'What does this query respond to?',
        da: 'Hvad reagerer denne query på?',
      },
      code: '@media (prefers-color-scheme: dark) {\n    :root {\n        --surface: #111827;\n        --ink: #f9fafb;\n    }\n}',
      language: 'css',
      options: [
        { en: 'The user\'s preference for a light or dark presentation.', da: 'Brugerens præference for en lys eller mørk præsentation.' },
        { en: 'The page\'s own background colour.', da: 'Sidens egen baggrundsfarve.' },
        { en: 'The time of day on the user\'s device.', da: 'Tidspunktet på brugerens enhed.' },
        { en: 'The user\'s preferred contrast level.', da: 'Brugerens foretrukne kontrastniveau.' },
      ],
      answer: 0,
      explanation: {
        en: 'prefers-color-scheme exposes the user\'s light or dark preference; the custom properties then switch the surface and ink colours inside the query.',
        da: 'prefers-color-scheme eksponerer brugerens præference for lys eller mørk præsentation; de brugerdefinerede variabler skifter derefter overflade- og tekstfarver inde i queryen.',
      },
    }),
    b.multi({
      slug: 'reduced-motion-actions',
      section: 'User preferences',
      prompt: {
        en: 'The page animates a decorative notice, and the user has set prefers-reduced-motion: reduce. Which actions follow from good practice? Select all that apply.',
        da: 'Siden animerer en dekorativ notice, og brugeren har sat prefers-reduced-motion: reduce. Hvilke handlinger følger af god praksis? Vælg alle, der passer.',
      },
      options: [
        { en: 'Set animation: none on the animated notice.', da: 'Sæt animation: none på den animerede notice.' },
        { en: 'Remove the animated error feedback too, since all movement is off-limits.', da: 'Fjern også den animerede fejlfeedback, da al bevægelse er bandlyst.' },
        {
          en: 'Target the animated component instead of switching off every animation on the page.',
          da: 'Ret indsatsen mod det animerede element i stedet for at slå alle animationer på siden fra.',
        },
        { en: 'Keep the notice\'s content available without the movement.', da: 'Behold noticeens indhold tilgængeligt uden bevægelsen.' },
        { en: 'Ignore the preference; it only applies to native apps.', da: 'Ignorér præferencen; den gælder kun native apps.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'prefers-reduced-motion allows nonessential movement to be removed or reduced without removing content or functionality, honoured by targeting the animated component rather than the whole page.',
        da: 'prefers-reduced-motion tillader, at ikke-nødvendig bevægelse fjernes eller reduceres uden at fjerne indhold eller funktionalitet, og det imødekommes ved at ramme det animerede element i stedet for hele siden.',
      },
    }),

    // Pointer and hover capabilities
    b.single({
      slug: 'primary-input-capabilities',
      section: 'Pointer and hover capabilities',
      prompt: {
        en: 'What do `hover` and `pointer` describe in `(hover: hover) and (pointer: fine)`?',
        da: 'Hvad beskriver `hover` og `pointer` i `(hover: hover) and (pointer: fine)`?',
      },
      options: [
        {
          en: 'The primary pointing input\'s capabilities — not simply "desktop" versus "mobile".',
          da: 'Den primære pegeinputs egenskaber — ikke blot "desktop" over for "mobil".',
        },
        { en: 'Whether the operating system is a desktop variant.', da: 'Om operativsystemet er en desktop-variant.' },
        { en: 'Whether a mouse has ever been connected.', da: 'Om en mus nogensinde har været tilsluttet.' },
        { en: 'The screen\'s touch support at manufacture time.', da: 'Skærmens touch-understøttelse fra fabrikken.' },
      ],
      answer: 0,
      explanation: {
        en: 'hover and pointer describe the primary pointing input\'s capabilities. A device can have several input methods; any-hover and any-pointer ask about any available pointer.',
        da: 'hover og pointer beskriver den primære pegeinputs egenskaber. En enhed kan have flere inputmetoder; any-hover og any-pointer spørger til enhver tilgængelig peger.',
      },
    }),
    b.single({
      slug: 'hover-only-submenu',
      section: 'Pointer and hover capabilities',
      prompt: {
        en: 'A navigation submenu opens only through `:hover`, styled inside `@media (hover: hover) and (pointer: fine)`. A touch tablet has no hover. What is wrong with this design?',
        da: 'En navigationsundermenu åbner kun gennem `:hover`, stylet inde i `@media (hover: hover) and (pointer: fine)`. En touch-tablet har ingen hover. Hvad er galt med dette design?',
      },
      options: [
        {
          en: 'Essential controls must remain available without hover, so the submenu needs a hover-free way to open.',
          da: 'Væsentlige kontrolelementer skal forblive tilgængelige uden hover, så undermenuen skal kunne åbnes uden hover.',
        },
        { en: 'Nothing; the tablet matches pointer: fine anyway.', da: 'Ingenting; tabletten matcher pointer: fine alligevel.' },
        { en: 'Only a visual effect is lost, which is acceptable for navigation.', da: 'Kun en visuel effekt går tabt, hvilket er acceptabelt for navigation.' },
        { en: 'The tablet should emulate hover events automatically.', da: 'Tabletten burde automatisk emulere hover-hændelser.' },
      ],
      answer: 0,
      explanation: {
        en: 'The query correctly keeps the hover styling off devices without hover, but the submenu itself is essential: it must also open by tap or keyboard, without hover.',
        da: 'Queryen holder med rette hover-styling fra enheder uden hover, men undermenuen i sig selv er væsentlig: den skal også kunne åbnes ved tryk eller med tastaturet, uden hover.',
      },
    }),

    // Print styles
    b.matrix({
      slug: 'print-facts',
      section: 'Print styles',
      prompt: {
        en: 'Is each statement about print styles true or false?',
        da: 'Er hvert udsagn om print-styles sandt eller falsk?',
      },
      rows: [
        [
          { en: '@media print applies to printing and print preview.', da: '@media print gælder ved udskrivning og forhåndsvisning af udskrift.' },
          0,
        ],
        [
          {
            en: 'A separate stylesheet can be attached with <link rel="stylesheet" media="print">.',
            da: 'Et separat stylesheet kan tilknyttes med <link rel="stylesheet" media="print">.',
          },
          0,
        ],
        [
          { en: 'Rules inside @media print also change the screen view.', da: 'Regler inde i @media print ændrer også skærmvisningen.' },
          1,
        ],
        [
          { en: 'Hiding the navigation is a typical print rule.', da: 'At skjule navigationen er en typisk print-regel.' },
          0,
        ],
      ],
      explanation: {
        en: 'Print rules apply only when printing or previewing a print; on screen they stay inert. Hiding the navigation and forcing black on white are typical examples.',
        da: 'Print-regler gælder kun ved udskrivning eller forhåndsvisning; på skærmen forbliver de virkningsløse. At skjule navigationen og tvinge sort på hvid er typiske eksempler.',
      },
    }),
    b.match({
      slug: 'print-snippets',
      section: 'Print styles',
      prompt: {
        en: 'Match each snippet to its effect.',
        da: 'Match hvert kodestykke med dets effekt.',
      },
      pairs: [
        [
          { code: '@media print { nav { display: none; } }' },
          { en: 'Hides the navigation when printing', da: 'Skjuler navigationen ved udskrivning' },
        ],
        [
          { code: '<link rel="stylesheet" href="css/print.css" media="print">' },
          { en: 'Loads a stylesheet only for print', da: 'Indlæser et stylesheet kun til print' },
        ],
        [
          { code: 'body { color: black; background: white; } /* inside @media print */' },
          {
            en: 'Forces economical black-on-white text for paper',
            da: 'Tvinger økonomisk sort-på-hvid tekst frem til papiret',
          },
        ],
      ],
      explanation: {
        en: 'A print block can hide parts and recolour the page for paper, and the same rules can instead live in a separate stylesheet loaded with media="print".',
        da: 'En print-blok kan skjule dele og farve siden om til papir, og de samme regler kan i stedet ligge i et separat stylesheet, der indlæses med media="print".',
      },
    }),
  ],
};
