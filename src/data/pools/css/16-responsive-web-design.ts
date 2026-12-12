import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.16-responsive-web-design';
const b = poolBuilder('web1', noteId, ['web1.responsive-design']);

export const pool: NotePool = {
  noteId,
  questions: [
    // The layout viewport
    b.single({
      slug: 'missing-viewport-meta',
      section: 'The layout viewport',
      prompt: {
        en: 'A page has width media queries but no viewport meta tag. On a phone the text looks tiny and the queries behave as on a much wider screen. What is missing?',
        da: 'En side har bredde-media queries, men ingen viewport-meta. På en telefon ser teksten lille ud, og queries opfører sig som på en meget bredere skærm. Hvad mangler?',
      },
      options: [
        {
          en: '`<meta name="viewport" content="width=device-width, initial-scale=1">`',
          da: '`<meta name="viewport" content="width=device-width, initial-scale=1">`',
        },
        { en: '`box-sizing: border-box` on all elements', da: '`box-sizing: border-box` på alle elementer' },
        { en: '`max-width: 100%` on all images', da: '`max-width: 100%` på alle billeder' },
        { en: 'A `prefers-color-scheme` media query', da: 'En `prefers-color-scheme`-media query' },
      ],
      answer: 0,
      explanation: {
        en: 'Without the viewport declaration, a mobile browser can use a wide virtual viewport and shrink the page to fit. The declaration makes the layout viewport follow the device width in CSS pixels.',
        da: 'Uden viewport-deklarationen kan en mobilbrowser bruge en bred virtuel viewport og krympe siden for at få den til at passe. Deklarationen lader layout-viewporten følge enhedens bredde i CSS-pixel.',
      },
    }),
    b.typed({
      slug: 'write-viewport-meta',
      section: 'The layout viewport',
      prompt: {
        en: 'Write the viewport meta tag that uses the device width and an initial zoom of 1.',
        da: 'Skriv viewport-meta-tagget, der bruger enhedens bredde og en indledende zoom på 1.',
      },
      code: '<head>\n    {{answer}}\n</head>',
      expected: '<meta name="viewport" content="width=device-width, initial-scale=1">',
      alternatives: [
        '<meta name="viewport" content="width=device-width, initial-scale=1" />',
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '<meta content="width=device-width, initial-scale=1" name="viewport">',
        '<meta content="width=device-width, initial-scale=1.0" name="viewport">',
        '<meta name="viewport" content="initial-scale=1, width=device-width">',
      ],
      language: 'html',
      explanation: {
        en: 'The meta tag belongs in the document head. `width=device-width` makes the layout viewport match the device in CSS pixels, and `initial-scale=1` sets the starting zoom.',
        da: 'Meta-tagget hører til i dokumentets head. `width=device-width` får layout-viewporten til at matche enheden i CSS-pixel, og `initial-scale=1` sætter startzoom.',
      },
    }),
    b.multi({
      slug: 'viewport-facts',
      section: 'The layout viewport',
      prompt: {
        en: 'Which statements about the viewport declaration are correct? Select all that apply.',
        da: 'Hvilke udsagn om viewport-deklarationen er korrekte? Vælg alle, der passer.',
      },
      options: [
        {
          en: '`width=device-width` uses the device’s viewport width in CSS pixels.',
          da: '`width=device-width` bruger enhedens viewport-bredde i CSS-pixel.',
        },
        { en: '`initial-scale=1` sets the initial zoom.', da: '`initial-scale=1` sætter den indledende zoom.' },
        {
          en: 'Without the declaration, width media queries can match a wide virtual viewport.',
          da: 'Uden deklarationen kan bredde-media queries matche en bred virtuel viewport.',
        },
        {
          en: '`initial-scale=1` should be combined with `user-scalable=no` to keep text readable.',
          da: '`initial-scale=1` bør kombineres med `user-scalable=no` for at holde teksten læsbar.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The declaration controls the layout viewport and the initial zoom. Restrictions that prevent the user from zooming should not accompany it.',
        da: 'Deklarationen styrer layout-viewporten og den indledende zoom. Begrænsninger, der forhindrer brugeren i at zoome, bør ikke ledsage den.',
      },
    }),

    // Flexible widths and constraints
    b.single({
      slug: 'container-min-width',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'Assume its containing block is 1600px wide and `1rem` is 16px. How wide is the container?',
        da: 'Antag, at dens containing block er 1600px bred, og at `1rem` er 16px. Hvor bred er containeren?',
      },
      code: '.container {\n    width: min(100% - 2rem, 75rem);\n    margin-inline: auto;\n}',
      language: 'css',
      options: [
        { en: '75rem, centred with space at the sides', da: '75rem, centreret med plads til siderne' },
        { en: '1600px, because `100%` is always the larger value', da: '1600px, fordi `100%` altid er den største værdi' },
        { en: '100% - 2rem, because `min()` always picks the first argument', da: '100% - 2rem, fordi `min()` altid vælger det første argument' },
        { en: 'The width of the widest child element', da: 'Bredden af det bredeste underordnede element' },
      ],
      answer: 0,
      explanation: {
        en: '`min()` chooses the smaller value. On a wide viewport, 75rem is smaller than the available width minus 2rem, so the container stops growing at 75rem.',
        da: '`min()` vælger den mindste værdi. På en bred viewport er 75rem mindre end den tilgængelige bredde minus 2rem, så containeren stopper med at vokse ved 75rem.',
      },
    }),
    b.single({
      slug: 'max-width-not-fixed-width',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'Why use `max-width` on the article instead of `width: 65rem`?',
        da: 'Hvorfor bruge `max-width` på artiklen i stedet for `width: 65rem`?',
      },
      code: 'main {\n    max-width: 65rem;\n    margin-inline: auto;\n    padding-inline: 1rem;\n}',
      language: 'css',
      options: [
        {
          en: 'It limits wide layouts without requiring 65rem on smaller screens.',
          da: 'Den begrænser brede layouts uden at kræve 65rem på mindre skærme.',
        },
        { en: 'It makes the article grow beyond 65rem when there is room.', da: 'Den får artiklen til at vokse ud over 65rem, når der er plads.' },
        { en: 'It prevents the article from shrinking below 65rem.', da: 'Den forhindrer artiklen i at krympe under 65rem.' },
        { en: 'It turns the article into a flex container.', da: 'Den gør artiklen til en flex-container.' },
      ],
      answer: 0,
      explanation: {
        en: 'A block with automatic width already shrinks with its containing block. `max-width` caps how wide it may become without forcing that width on a phone.',
        da: 'En blok med automatisk bredde krymper allerede med sit containing block. `max-width` begrænser, hvor bred den må blive, uden at tvinge den bredde på en telefon.',
      },
    }),
    // Retired: box-sizing arithmetic was inline-only; replaced by border-box-width.v2.
    { ...b.single({
      slug: 'border-box-width',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'Two boxes both specify `width: 300px; padding: 20px; border: 5px solid`. One uses `box-sizing: border-box`, the other `content-box`. Which box is exactly 300px wide on the outside?',
        da: 'To bokse angiver begge `width: 300px; padding: 20px; border: 5px solid`. Den ene bruger `box-sizing: border-box`, den anden `content-box`. Hvilken boks er præcis 300px bred udvendigt?',
      },
      options: [
        { en: 'The `border-box` box', da: '`border-box`-boksen' },
        { en: 'The `content-box` box', da: '`content-box`-boksen' },
        { en: 'Both, because padding and border never affect width', da: 'Begge, fordi padding og border aldrig påvirker bredden' },
        { en: 'Neither, because a border makes the width automatic', da: 'Ingen af dem, fordi en border gør bredden automatisk' },
      ],
      answer: 0,
      explanation: {
        en: 'With `border-box`, padding and border are counted inside the specified width. With `content-box` they are added outside it, so that box becomes 350px wide.',
        da: 'Med `border-box` tælles padding og border inden i den angivne bredde. Med `content-box` lægges de udenpå, så den boks bliver 350px bred.',
      },
    }), retired: true },
    b.single({
      slug: 'border-box-width.v2',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'Both boxes below have the same width, padding and border; only `box-sizing` differs. Which box is exactly 300px wide on the outside?',
        da: 'Begge bokse nedenfor har samme bredde, padding og border; kun `box-sizing` er forskellig. Hvilken boks er præcis 300px bred udvendigt?',
      },
      code: '.border-box {\n    box-sizing: border-box;\n    width: 300px;\n    padding: 20px;\n    border: 5px solid;\n}\n\n.content-box {\n    box-sizing: content-box;\n    width: 300px;\n    padding: 20px;\n    border: 5px solid;\n}',
      language: 'css',
      options: [
        { en: 'The `border-box` box', da: '`border-box`-boksen' },
        { en: 'The `content-box` box', da: '`content-box`-boksen' },
        { en: 'Both, because padding and border never affect width', da: 'Begge, fordi padding og border aldrig påvirker bredden' },
        { en: 'Neither, because a border makes the width automatic', da: 'Ingen af dem, fordi en border gør bredden automatisk' },
      ],
      answer: 0,
      explanation: {
        en: 'With `border-box`, padding and border are counted inside the specified width, so the outer width is 300px. With `content-box` they are added outside it, so that box becomes 350px wide.',
        da: 'Med `border-box` tælles padding og border inden i den angivne bredde, så den udvendige bredde er 300px. Med `content-box` lægges de udenpå, så den boks bliver 350px bred.',
      },
    }),
    // Retired: the fixed-height rule was prose-only; replaced by fixed-height-clips.v2.
    { ...b.single({
      slug: 'fixed-height-clips',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'A card uses a fixed height with `overflow: hidden`, and its text is translated into a longer language. What is the likely result, and what is the better choice?',
        da: 'Et kort bruger en fast højde med `overflow: hidden`, og teksten oversættes til et sprog med længere ord. Hvad er det sandsynlige resultat, og hvad er det bedre valg?',
      },
      options: [
        {
          en: 'The text is clipped; let the height follow the content instead.',
          da: 'Teksten bliver klippet; lad i stedet højden følge indholdet.',
        },
        { en: 'The card grows automatically; keep the fixed height.', da: 'Kortet vokser automatisk; behold den faste højde.' },
        { en: 'The browser shrinks the font until it fits; no change is needed.', da: 'Browseren krymper skriften, til den passer; ingen ændring er nødvendig.' },
        { en: 'The padding doubles; set `overflow: hidden`.', da: 'Padding fordobles; sæt `overflow: hidden`.' },
      ],
      answer: 0,
      explanation: {
        en: 'With `overflow: hidden`, the longer translated text is clipped by the fixed height. Prose and forms should use content-driven height so they can grow.',
        da: 'Med `overflow: hidden` klippes den længere oversatte tekst af den faste højde. Prosa og formularer bør have en indholdsstyret højde, så de kan vokse.',
      },
    }), retired: true },
    b.single({
      slug: 'fixed-height-clips.v2',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'The card below has a fixed height and `overflow: hidden`. Its text is translated into a longer language and needs more than 140px. What is the likely result, and what is the better choice?',
        da: 'Kortet nedenfor har en fast højde og `overflow: hidden`. Dets tekst oversættes til et sprog med længere ord og har brug for mere end 140px. Hvad er det sandsynlige resultat, og hvad er det bedre valg?',
      },
      code: '.card {\n    height: 140px;\n    overflow: hidden;\n    padding: 1rem;\n}',
      language: 'css',
      options: [
        {
          en: 'The text is clipped; let the height follow the content instead.',
          da: 'Teksten bliver klippet; lad i stedet højden følge indholdet.',
        },
        { en: 'The card grows automatically; keep the fixed height.', da: 'Kortet vokser automatisk; behold den faste højde.' },
        { en: 'The browser shrinks the font until it fits; no change is needed.', da: 'Browseren krymper skriften, til den passer; ingen ændring er nødvendig.' },
        { en: 'The padding doubles; set `overflow: hidden`.', da: 'Padding fordobles; sæt `overflow: hidden`.' },
      ],
      answer: 0,
      explanation: {
        en: 'With `overflow: hidden`, the longer translated text is clipped by the 140px height. Prose and forms should use content-driven height, such as `height: auto`, so they can grow.',
        da: 'Med `overflow: hidden` klippes den længere oversatte tekst af højden på 140px. Prosa og formularer bør have en indholdsstyret højde, for eksempel `height: auto`, så de kan vokse.',
      },
    }),
    { ...b.typed({
      slug: 'write-container-width',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'Write the `width` declaration for a container that leaves 2rem in total at the sides and never grows beyond 75rem.',
        da: 'Skriv `width`-deklarationen til en container, der efterlader 2rem i alt til siderne og aldrig vokser ud over 75rem.',
      },
      code: '.container {\n{{answer}}\n    margin-inline: auto;\n}',
      expected: 'width: min(100% - 2rem, 75rem);',
      alternatives: [
        'width: min(100% - 2rem, 75rem)',
        'width: min(75rem, 100% - 2rem);',
        'width: min(75rem, 100% - 2rem)',
        'width:min(100% - 2rem, 75rem);',
      ],
      language: 'css',
      explanation: {
        en: '`min()` picks the smaller of the available width minus the side space and the 75rem cap. On narrow screens the percentage wins; on wide screens the cap does.',
        da: '`min()` vælger den mindste af den tilgængelige bredde minus sidepladsen og loftet på 75rem. På smalle skærme vinder procenten; på brede skærme vinder loftet.',
      },
    }), retired: true },
    b.typed({
      slug: 'centered-container-width-bound',
      section: 'Flexible widths and constraints',
      prompt: {
        en: 'Complete the second argument to min(). The centered container should be at most 75rem wide and leave at least 2rem of total side space when its containing block is at least 2rem wide.',
        da: 'Udfyld det andet argument til min(). Den centrerede container skal højst være 75rem bred og efterlade mindst 2rem i alt ved siderne, når dens containing block er mindst 2rem bred.',
      },
      code: '.container {\n    width: min(100% - 2rem, {{answer}});\n    margin-inline: auto;\n}',
      expected: '75rem',
      language: 'css',
      explanation: {
        en: 'The first argument reserves the side space. The second caps the width at 75rem. min() chooses the smaller value.',
        da: 'Det første argument reserverer plads ved siderne. Det andet sætter den øvre grænse til 75rem. min() vælger den mindste værdi.',
      },
    }),

    // Fluid images and video
    { ...b.multi({
      slug: 'fluid-media-rules',
      section: 'Fluid images and video',
      prompt: {
        en: 'What is true about these declarations for images and video? Select all that apply.',
        da: 'Hvad er sandt om disse deklarationer til billeder og video? Vælg alle, der passer.',
      },
      code: 'img,\nvideo {\n    display: block;\n    max-width: 100%;\n    height: auto;\n}',
      language: 'css',
      options: [
        {
          en: '`max-width: 100%` lets large media shrink but does not necessarily enlarge a small source.',
          da: '`max-width: 100%` lader store medier krympe, men forstørrer ikke nødvendigvis en lille kilde.',
        },
        {
          en: '`height: auto` preserves the intrinsic aspect ratio when the width changes.',
          da: '`height: auto` bevarer det indbyggede højde-bredde-forhold, når bredden ændres.',
        },
        {
          en: '`display: block` removes the baseline space that appears below inline images.',
          da: '`display: block` fjerner den baseline-plads, der vises under inline-billeder.',
        },
        {
          en: '`max-width: 100%` also prevents small images from being enlarged.',
          da: '`max-width: 100%` forhindrer også små billeder i at blive forstørret.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`max-width` allows shrinking without forcing enlargement, `height: auto` keeps the ratio, and `display: block` removes the inline baseline gap. A small image is not enlarged by `max-width` alone, so the last statement is wrong.',
        da: '`max-width` tillader krympning uden at tvinge forstørrelse, `height: auto` bevarer forholdet, og `display: block` fjerner inline-baselineafstanden. Et lille billede forstørres ikke af `max-width` alene, så det sidste udsagn er forkert.',
      },
    }), retired: true },
    b.multi({
      slug: 'fluid-media-rules-v2',
      section: 'Fluid images and video',
      prompt: {
        en: 'These declarations size images and video. Which statements about them are true? Select all that apply.',
        da: 'Disse deklarationer styrer størrelsen af billeder og video. Hvilke udsagn om dem er sande? Vælg alle, der passer.',
      },
      code: 'img,\nvideo {\n    display: block;\n    max-width: 100%;\n    height: auto;\n}',
      language: 'css',
      options: [
        {
          en: '`max-width: 100%` allows a large image to shrink to fit its container.',
          da: '`max-width: 100%` lader et stort billede krympe til sin container.',
        },
        {
          en: '`height: auto` preserves the intrinsic aspect ratio when the width changes.',
          da: '`height: auto` bevarer det indbyggede højde-bredde-forhold, når bredden ændres.',
        },
        {
          en: '`display: block` removes the baseline space that appears below inline images.',
          da: '`display: block` fjerner den baseline-plads, der vises under inline-billeder.',
        },
        {
          en: '`max-width: 100%` forces a small image to fill its container.',
          da: '`max-width: 100%` tvinger et lille billede til at fylde sin container.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`max-width: 100%` allows large media to shrink but does not force a small image to fill the container — that would need `width: 100%`. `height: auto` keeps the ratio, and `display: block` removes the inline baseline gap.',
        da: '`max-width: 100%` lader store medier krympe, men tvinger ikke et lille billede til at fylde containeren — det kræver `width: 100%`. `height: auto` bevarer forholdet, og `display: block` fjerner inline-baselineafstanden.',
      },
    }),
    b.match({
      slug: 'media-roles',
      section: 'Fluid images and video',
      prompt: {
        en: 'Match each technique to the part of responsive media it handles.',
        da: 'Match hver teknik med den del af responsive medier, den håndterer.',
      },
      pairs: [
        [
          { code: 'max-width: 100%; height: auto' },
          { en: 'Changes the rendered size while keeping the ratio', da: 'Ændrer den viste størrelse og bevarer forholdet' },
        ],
        [
          { code: '<img width="800" height="600">' },
          { en: 'Reserves the aspect ratio before the image loads', da: 'Reserverer højde-bredde-forholdet, før billedet indlæses' },
        ],
        [
          { code: 'srcset and sizes' },
          { en: 'Chooses a source resolution for the displayed size', da: 'Vælger en kildes opløsning til den viste størrelse' },
        ],
        [
          { code: '<picture>' },
          { en: 'Supplies different crops or formats', da: 'Leverer forskellige udsnit eller formater' },
        ],
      ],
      explanation: {
        en: 'CSS sizing and source selection solve different parts. CSS changes the rendered box, HTML attributes reserve space, `srcset`/`sizes` choose resolution, and `<picture>` can change the crop or format.',
        da: 'CSS-størrelse og kildevalg løser forskellige dele. CSS ændrer den viste boks, HTML-attributter reserverer plads, `srcset`/`sizes` vælger opløsning, og `<picture>` kan skifte udsnit eller format.',
      },
    }),

    // Intrinsic layouts
    b.single({
      slug: 'auto-fit-minimum',
      section: 'Intrinsic layouts',
      prompt: {
        en: 'Why is the minimum written as `min(100%, 15rem)` instead of just `15rem`?',
        da: 'Hvorfor er minimum skrevet som `min(100%, 15rem)` i stedet for bare `15rem`?',
      },
      code: '.cards {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));\n    gap: 1rem;\n}',
      language: 'css',
      options: [
        {
          en: 'On a very narrow screen the minimum can shrink below 15rem, so a column does not overflow.',
          da: 'På en meget smal skærm kan minimum krympe under 15rem, så en kolonne ikke overløber.',
        },
        { en: 'It forces every column to be exactly 15rem wide.', da: 'Det tvinger hver kolonne til at være præcis 15rem bred.' },
        { en: 'It keeps the grid at exactly one column at every width.', da: 'Det holder gridet på præcis én kolonne ved enhver bredde.' },
        { en: 'It makes the grid ignore the gap between columns.', da: 'Det får gridet til at ignorere gap mellem kolonnerne.' },
      ],
      answer: 0,
      explanation: {
        en: '`auto-fit` fits as many columns as the container allows, and `min(100%, 15rem)` lets the track minimum fall below 15rem when the screen is narrower than that.',
        da: '`auto-fit` tilpasser så mange kolonner, som containeren tillader, og `min(100%, 15rem)` lader sporets minimum falde under 15rem, når skærmen er smallere end det.',
      },
    }),
    b.matrix({
      slug: 'grid-vs-flex-intrinsic',
      section: 'Intrinsic layouts',
      prompt: {
        en: 'Is each statement about intrinsic Grid and Flexbox layouts true or false?',
        da: 'Er hvert udsagn om intrinsiske Grid- og Flexbox-layouts sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A grid with `auto-fit` fits as many columns as the container allows.',
            da: 'Et grid med `auto-fit` tilpasser så mange kolonner, som containeren tillader.',
          },
          0,
        ],
        [
          { en: 'A flex row with `flex-wrap: wrap` wraps according to its items’ sizes.', da: 'En flex-række med `flex-wrap: wrap` ombryder efter elementernes størrelser.' },
          0,
        ],
        [{ en: 'Grid coordinates both rows and columns at once.', da: 'Grid koordinerer både rækker og kolonner på én gang.' }, 0],
        [{ en: 'Intrinsic layouts need a separate media query for every width.', da: 'Intrinsiske layouts kræver en separat media query for hver bredde.' }, 1],
      ],
      explanation: {
        en: 'Intrinsic layouts adapt from content and available space. Grid coordinates two axes, while Flexbox works one main axis at a time and can wrap by item size.',
        da: 'Intrinsiske layouts tilpasser sig efter indhold og tilgængelig plads. Grid koordinerer to akser, mens Flexbox arbejder med én hovedakse ad gangen og kan ombryde efter elementstørrelse.',
      },
    }),

    // Structural breakpoints
    b.single({
      slug: 'mobile-first-breakpoint',
      section: 'Structural breakpoints',
      prompt: {
        en: 'Assuming the base layout is one column, what happens at 48rem and wider, and what is this approach called?',
        da: 'Hvis grundlayoutet antages at have én kolonne, hvad sker der ved 48rem og derover, og hvad kaldes denne fremgangsmåde?',
      },
      code: '.layout {\n    display: grid;\n    gap: 1.5rem;\n}\n\n@media (min-width: 48rem) {\n    .layout {\n        grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);\n    }\n}',
      language: 'css',
      options: [
        {
          en: 'Two columns in a 1:2 ratio; mobile-first, because the narrow layout is the default.',
          da: 'To kolonner i forholdet 1:2; mobile-first, fordi det smalle layout er standarden.',
        },
        { en: 'One column; desktop-first, because the query adds narrow rules.', da: 'Én kolonne; desktop-first, fordi queryen tilføjer smalle regler.' },
        { en: 'Three equal columns; a device breakpoint.', da: 'Tre lige store kolonner; et enhedsbreakpoint.' },
        { en: 'Two equal columns; an intrinsic layout without a breakpoint.', da: 'To lige store kolonner; et intrinsisk layout uden breakpoint.' },
      ],
      answer: 0,
      explanation: {
        en: 'With the assumed one-column base, the `min-width` query adds a wider two-column layout in a 1:2 ratio. Adding wider-screen rules to a narrow default is the mobile-first approach.',
        da: 'Med det antagne grundlayout på én kolonne tilføjer `min-width`-queryen et bredere layout med to kolonner i forholdet 1:2. At tilføje regler for bredere skærme til en smal standard er mobile-first-tilgangen.',
      },
    }),
    // Retired: redundant with media-queries.content-driven-breakpoints.
    { ...b.single({
      slug: 'choose-breakpoint-content',
      section: 'Structural breakpoints',
      prompt: {
        en: 'Where should a breakpoint be placed?',
        da: 'Hvor skal et breakpoint placeres?',
      },
      options: [
        {
          en: 'Where the content needs a different arrangement, such as a sidebar starting to squeeze the article or navigation no longer fitting.',
          da: 'Hvor indholdet har brug for en anden opstilling, fx når en sidebar begynder at presse artiklen, eller navigationen ikke længere passer.',
        },
        { en: 'At the exact widths of popular phone and tablet models.', da: 'Ved de præcise bredder på populære telefon- og tabletmodeller.' },
        { en: 'Only at 48rem, because that is the standard for every layout.', da: 'Kun ved 48rem, fordi det er standarden for ethvert layout.' },
        { en: 'At every 100px so the page always has a rule for the current width.', da: 'For hver 100px, så siden altid har en regel til den aktuelle bredde.' },
      ],
      answer: 0,
      explanation: {
        en: 'Breakpoints should follow content needs. Device names do not define permanent requirements, and a fixed standard width does not fit every design.',
        da: 'Breakpoints bør følge indholdets behov. Enhedsnavne definerer ikke permanente krav, og en fast standardbredde passer ikke til ethvert design.',
      },
    }), retired: true },
    b.matrix({
      slug: 'breakpoint-practice',
      section: 'Structural breakpoints',
      prompt: {
        en: 'Is each statement about breakpoints true or false?',
        da: 'Er hvert udsagn om breakpoints sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Mobile-first adds wider-screen rules to a narrow default.', da: 'Mobile-first tilføjer regler for bredere skærme til en smal standard.' },
          0,
        ],
        [
          { en: 'Starting wide and applying `max-width` queries is also valid.', da: 'At starte bredt og bruge `max-width`-queries er også gyldigt.' },
          0,
        ],
        [
          { en: 'Breakpoints should be chosen from device names rather than content.', da: 'Breakpoints bør vælges ud fra enhedsnavne i stedet for indhold.' },
          1,
        ],
        [
          { en: 'A sidebar squeezing the article is a reason to introduce a breakpoint.', da: 'En sidebar, der presser artiklen, er en grund til at indføre et breakpoint.' },
          0,
        ],
      ],
      explanation: {
        en: 'Both mobile-first and desktop-first are valid strategies. What matters is that the arrangement changes where the content needs it, not at device names.',
        da: 'Både mobile-first og desktop-first er gyldige strategier. Det afgørende er, at opstillingen ændres, hvor indholdet har brug for det, ikke ved enhedsnavne.',
      },
    }),

    // Fluid text and spacing
    b.single({
      slug: 'clamp-bounds',
      section: 'Fluid text and spacing',
      prompt: {
        en: 'How does the font size behave as the viewport grows?',
        da: 'Hvordan opfører skriftstørrelsen sig, når viewporten vokser?',
      },
      code: 'h1 {\n    font-size: clamp(2rem, 1.4rem + 3vw, 4rem);\n}',
      language: 'css',
      options: [
        { en: 'It grows continuously between 2rem and 4rem.', da: 'Den vokser gradvist mellem 2rem og 4rem.' },
        { en: 'It jumps from 2rem to 4rem at a single breakpoint.', da: 'Den springer fra 2rem til 4rem ved et enkelt breakpoint.' },
        { en: 'It stays at 1.4rem and ignores the viewport.', da: 'Den bliver på 1.4rem og ignorerer viewporten.' },
        { en: 'It grows without an upper limit.', da: 'Den vokser uden øvre grænse.' },
      ],
      answer: 0,
      explanation: {
        en: '`clamp(minimum, preferred, maximum)` keeps the value between the bounds. Here the middle expression grows with the viewport until it reaches 4rem.',
        da: '`clamp(minimum, foretrukket, maksimum)` holder værdien mellem grænserne. Her vokser det midterste udtryk med viewporten, indtil det når 4rem.',
      },
    }),
    b.matrix({
      slug: 'fluid-text-limits',
      section: 'Fluid text and spacing',
      prompt: {
        en: 'Is each statement about fluid text true or false?',
        da: 'Er hvert udsagn om flydende tekst sandt eller falsk?',
      },
      rows: [
        [{ en: '`clamp()` changes the size continuously between two bounds.', da: '`clamp()` ændrer størrelsen gradvist mellem to grænser.' }, 0],
        [
          {
            en: 'Pure viewport sizing can counteract zoom enlargement.',
            da: 'Ren viewport-størrelse kan modvirke forstørrelse ved zoom.',
          },
          0,
        ],
        [
          { en: '`clamp()` alone guarantees accessible text scaling.', da: '`clamp()` alene garanterer tilgængelig tekstskalering.' },
          1,
        ],
        [
          {
            en: 'Root-relative text terms can follow default font preferences when the root is not fixed in pixels.',
            da: 'Rodrelative tekstværdier kan følge brugerens standardvalg for skrift, når roden ikke er fastsat i pixel.',
          },
          0,
        ],
      ],
      explanation: {
        en: '`clamp()` gives fluid bounds but does not make scaling accessible by itself. Viewport-only sizing can fight zoom, while root-relative terms can respect font preferences.',
        da: '`clamp()` giver flydende grænser, men gør ikke skaleringen tilgængelig i sig selv. Ren viewport-størrelse kan modvirke zoom, mens rodrelative værdier kan respektere skriftpræferencer.',
      },
    }),

    // Overflow and reflow
    b.single({
      slug: 'long-word-wrap',
      section: 'Overflow and reflow',
      prompt: {
        en: 'A long unbroken URL makes the prose column wider than its container. Which declaration lets the text wrap instead?',
        da: 'En lang, ubrydelig URL gør prosa-kolonnen bredere end sin container. Hvilken deklaration lader teksten ombryde i stedet?',
      },
      options: [
        { en: '`overflow-wrap: anywhere`', da: '`overflow-wrap: anywhere`' },
        { en: '`white-space: nowrap`', da: '`white-space: nowrap`' },
        { en: '`overflow: hidden`', da: '`overflow: hidden`' },
        { en: '`word-spacing: 0`', da: '`word-spacing: 0`' },
      ],
      answer: 0,
      explanation: {
        en: '`overflow-wrap: anywhere` allows long unbroken text to wrap. `nowrap` makes the problem worse, and `overflow: hidden` would hide content rather than reflow it.',
        da: '`overflow-wrap: anywhere` lader lang, ubrydelig tekst ombryde. `nowrap` gør problemet værre, og `overflow: hidden` ville skjule indhold i stedet for at ombryde det.',
      },
    }),
    b.single({
      slug: 'table-local-scroll',
      section: 'Overflow and reflow',
      prompt: {
        en: 'A wide two-dimensional table overflows a phone screen. Which change lets users reach the whole table without making the page itself scroll sideways or hiding table content?',
        da: 'En bred todimensionel tabel overløber en telefonskærm. Hvilken ændring giver brugerne adgang til hele tabellen, uden at hele siden ruller sidelæns, og uden at tabelindholdet skjules?',
      },
      options: [
        { en: 'Put the table in a wrapper with `overflow-x: auto`.', da: 'Sæt tabellen i en wrapper med `overflow-x: auto`.' },
        { en: 'Set `overflow: hidden` on the page.', da: 'Sæt `overflow: hidden` på siden.' },
        { en: 'Give the table `width: 100%` and smaller text only.', da: 'Giv tabellen `width: 100%` og kun mindre tekst.' },
        { en: 'Hide the table below 48rem.', da: 'Skjul tabellen under 48rem.' },
      ],
      answer: 0,
      explanation: {
        en: 'A genuinely two-dimensional table may need its own local scrolling region. Hiding the whole page overflow or the table would remove access instead of reflowing it.',
        da: 'En ægte todimensionel tabel kan have brug for sit eget lokale rulleområde. At skjule sidens overflow eller tabellen ville fjerne adgang i stedet for at ombryde.',
      },
    }),
    b.single({
      slug: 'min-width-zero-reflow',
      section: 'Overflow and reflow',
      prompt: {
        en: 'A flex or grid item with long unbroken content refuses to shrink. Which declaration sets its minimum width to zero without changing how its text wraps?',
        da: 'Et flex- eller grid-element med langt, ubrudt indhold bliver ikke smallere. Hvilken deklaration sætter dets minimumsbredde til nul uden at ændre tekstens ombrydning?',
      },
      options: [
        { en: '`min-width: 0` on the item', da: '`min-width: 0` på elementet' },
        { en: '`min-height: 0` on the item', da: '`min-height: 0` på elementet' },
        { en: '`width: 100%` on the item', da: '`width: 100%` på elementet' },
        { en: '`overflow-wrap: anywhere` on the page', da: '`overflow-wrap: anywhere` på siden' },
      ],
      answer: 0,
      explanation: {
        en: 'The item’s automatic minimum content size prevents shrinking. `min-width: 0` lets the item itself shrink; the long token may still need `overflow-wrap: anywhere` to wrap.',
        da: 'Elementets automatiske minimumsindholdsbredde forhindrer krympning. `min-width: 0` lader selve elementet krympe; det lange token kan stadig kræve `overflow-wrap: anywhere` for at blive ombrudt.',
      },
    }),
    b.single({
      slug: 'hiding-is-not-reflow',
      section: 'Overflow and reflow',
      prompt: {
        en: 'At 400px a sidebar squeezes the article, so the team hides the sidebar with `display: none`. Why is that not responsive by itself?',
        da: 'Ved 400px presser en sidebar artiklen, så teamet skjuler sidebaren med `display: none`. Hvorfor er det ikke responsivt i sig selv?',
      },
      options: [
        {
          en: 'It removes essential content instead of reflowing it into a different arrangement.',
          da: 'Det fjerner væsentligt indhold i stedet for at ombryde det til en anden opstilling.',
        },
        { en: 'It keeps the sidebar visible but smaller, so nothing changes.', da: 'Det beholder sidebaren synlig, men mindre, så intet ændres.' },
        { en: 'It changes the DOM order of the article.', da: 'Det ændrer artiklens DOM-rækkefølge.' },
        { en: 'It prevents the page from scrolling at all.', da: 'Det forhindrer siden i at rulle overhovedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'Responsiveness means keeping content usable in another arrangement. Hiding essential content makes it unavailable, which is not reflow.',
        da: 'Responsivitet betyder at holde indholdet brugbart i en anden opstilling. At skjule væsentligt indhold gør det utilgængeligt, hvilket ikke er ombrydning.',
      },
    }),
    b.bug({
      slug: 'image-forced-full-width',
      section: 'Overflow and reflow',
      prompt: {
        en: 'A small logo is stretched to the full width of the article. Mark the line with the bug.',
        da: 'Et lille logo bliver strakt til artiklens fulde bredde. Markér linjen med fejlen.',
      },
      code: 'img {\n    display: block;\n    width: 100%;\n    height: auto;\n}',
      line: 3,
      language: 'css',
      explanation: {
        en: '`width: 100%` forces even a small image to fill the column. `max-width: 100%` lets a large image shrink without enlarging a small source.',
        da: '`width: 100%` tvinger selv et lille billede til at fylde kolonnen. `max-width: 100%` lader et stort billede krympe uden at forstørre en lille kilde.',
      },
    }),
    { ...b.typed({
      slug: 'write-overflow-wrap',
      section: 'Overflow and reflow',
      prompt: {
        en: 'Write the declaration that lets long unbroken words wrap inside `.prose`.',
        da: 'Skriv deklarationen, der lader lange, ubrydelige ord ombryde inde i `.prose`.',
      },
      code: '.prose {\n{{answer}}\n}',
      expected: 'overflow-wrap: anywhere;',
      alternatives: ['overflow-wrap: anywhere', 'overflow-wrap:anywhere;', 'overflow-wrap:anywhere', 'word-wrap: anywhere;', 'word-wrap: anywhere', 'overflow-wrap: break-word;', 'overflow-wrap: break-word'],
      language: 'css',
      explanation: {
        en: '`overflow-wrap: anywhere` allows a long unbroken string to break and wrap instead of forcing the prose column wider.',
        da: '`overflow-wrap: anywhere` lader en lang, ubrydelig streng bryde og ombryde i stedet for at tvinge prosa-kolonnen bredere.',
      },
    }), retired: true },
    b.typed({
      slug: 'overflow-wrap-min-content',
      section: 'Overflow and reflow',
      prompt: {
        en: 'Fill in the overflow-wrap value that lets an unbroken word wrap as needed and counts those break points toward min-content size.',
        da: 'Udfyld overflow-wrap med den værdi, der tillader ombrydning af et ubrudt ord ved behov og medregner de nye brudmuligheder i min-content-størrelsen.',
      },
      code: '.prose {\n    overflow-wrap: {{answer}};\n}',
      expected: 'anywhere',
      language: 'css',
      explanation: {
        en: 'anywhere introduces break opportunities that count when calculating min-content size. break-word wraps as needed too, but its extra break opportunities do not count for that size.',
        da: 'anywhere tilføjer brudmuligheder, som medregnes i min-content-størrelsen. break-word tillader også ombrydning ved behov, men de ekstra brudmuligheder medregnes ikke.',
      },
    }),
  ],
};
