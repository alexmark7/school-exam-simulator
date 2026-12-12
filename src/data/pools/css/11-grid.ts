import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.11-grid';
const b = poolBuilder('web1', noteId, ['web1.css-grid']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Lines, tracks, and areas
    b.single({
      slug: 'column-line-count',
      section: 'Lines, tracks, and areas',
      prompt: {
        en: 'A grid defines three explicit columns. How many column lines bound those three tracks?',
        da: 'Et grid definerer tre eksplicitte kolonner. Hvor mange kolonnelinjer afgrænser de tre kolonner?',
      },
      options: [
        { en: '3', da: '3' },
        { en: '4', da: '4' },
        { en: '5', da: '5' },
        { en: '6', da: '6' },
      ],
      answer: 1,
      explanation: {
        en: 'N columns have N + 1 column lines: one before each column and one after the last. Three columns therefore have four lines, numbered 1 to 4.',
        da: 'N kolonner har N + 1 kolonnelinjer: én før hver kolonne og én efter den sidste. Tre kolonner har altså fire linjer, nummereret 1 til 4.',
      },
    }),
    b.match({
      slug: 'grid-terms',
      section: 'Lines, tracks, and areas',
      prompt: {
        en: 'Match each grid term to its definition.',
        da: 'Match hvert grid-udtryk med dets definition.',
      },
      pairs: [
        [{ en: 'Grid line', da: 'Grid-linje' }, { en: 'A boundary between rows or columns', da: 'En grænse mellem rækker eller kolonner' }],
        [{ en: 'Track', da: 'Track' }, { en: 'One row or column between adjacent lines', da: 'Én række eller kolonne mellem to nabolinjer' }],
        [{ en: 'Cell', da: 'Celle' }, { en: 'The intersection of one row and one column', da: 'Skæringspunktet mellem én række og én kolonne' }],
        [{ en: 'Area', da: 'Område' }, { en: 'A rectangle of one or more cells', da: 'Et rektangel af en eller flere celler' }],
      ],
      explanation: {
        en: 'Lines are the boundaries, tracks sit between two adjacent lines, a cell is where a row and a column cross, and an area is a rectangle of one or more cells.',
        da: 'Linjer er grænserne, tracks ligger mellem to nabolinjer, en celle er, hvor en række og en kolonne krydser, og et område er et rektangel af en eller flere celler.',
      },
    }),
    { ...b.matrix({
      slug: 'line-numbering',
      section: 'Lines, tracks, and areas',
      prompt: {
        en: 'Is each statement about grid line numbers true or false?',
        da: 'Er hvert udsagn om grid-linjenumre sandt eller falsk?',
      },
      rows: [
        [{ en: 'Positive line numbers start at 1.', da: 'Positive linjenumre starter ved 1.' }, 0],
        [
          { en: '-1 names the last line of the explicit grid.', da: '-1 navngiver den sidste linje i det eksplicitte grid.' },
          0,
        ],
        [
          { en: 'Negative line numbers count back from the end of the explicit grid.', da: 'Negative linjenumre tæller baglæns fra det eksplicitte grids slutning.' },
          0,
        ],
        [{ en: 'Positive line numbers start at 0.', da: 'Positive linjenumre starter ved 0.' }, 1],
      ],
      explanation: {
        en: 'Numbering starts at 1, and negative numbers count back from the end of the explicit grid, so -1 names its last line.',
        da: 'Nummereringen starter ved 1, og negative tal tæller baglæns fra det eksplicitte grids slutning, så -1 navngiver dets sidste linje.',
      },
    }), retired: true },

    b.matrix({
      slug: 'line-numbering.v2',
      section: 'Lines, tracks, and areas',
      prompt: {
        en: 'A grid uses `display: grid; grid-template-columns: repeat(3, 1fr);`. Classify each statement about its column lines.',
        da: 'Et grid bruger `display: grid; grid-template-columns: repeat(3, 1fr);`. Klassificér hvert udsagn om dets kolonnelinjer.',
      },
      rows: [
        [{ en: 'The first column starts at column line 1.', da: 'Den første kolonne starter ved kolonnelinje 1.' }, 0],
        [{ en: 'The third column ends at column line 4.', da: 'Den tredje kolonne slutter ved kolonnelinje 4.' }, 0],
        [{ en: '`grid-column: 2 / 4` covers columns 2 and 3.', da: '`grid-column: 2 / 4` dækker kolonne 2 og 3.' }, 0],
        [{ en: 'Positive line numbers start at 0.', da: 'Positive linjenumre starter ved 0.' }, 1],
      ],
      explanation: {
        en: 'Three columns have four column lines: line 1 bounds the start of column 1, and line 4 bounds the end of column 3. A range from line 2 to line 4 covers columns 2 and 3. Positive line numbers start at 1, not 0.',
        da: 'Tre kolonner har fire kolonnelinjer: linje 1 afgrænser starten af kolonne 1, og linje 4 afgrænser slutningen af kolonne 3. Et interval fra linje 2 til linje 4 dækker kolonne 2 og 3. Positive linjenumre starter ved 1, ikke 0.',
      },
    }),

    // Defining tracks
    b.single({
      slug: 'fr-ratio',
      section: 'Defining tracks',
      prompt: {
        en: 'In `.grid { display: grid; grid-template-columns: 12rem 1fr 2fr; gap: 1rem; }`, what do `1fr 2fr` do with the space left after the fixed 12rem column and the gap?',
        da: 'I `.grid { display: grid; grid-template-columns: 12rem 1fr 2fr; gap: 1rem; }`, hvad gør `1fr 2fr` med den plads, der er tilbage efter den faste kolonne på 12rem og gapet?',
      },
      options: [
        {
          en: 'They divide it in a 1:2 ratio, subject to the columns\' minimum sizes.',
          da: 'De deler den i forholdet 1:2, under hensyn til kolonnernes minimumsstørrelser.',
        },
        { en: 'They give both columns the same width.', da: 'De giver begge kolonner samme bredde.' },
        { en: 'They make the second column twice 12rem wide.', da: 'De gør den anden kolonne dobbelt så bred som 12rem.' },
        { en: 'They reserve the space; unused space becomes empty tracks.', da: 'De reserverer pladsen; ubrugt plads bliver til tomme tracks.' },
      ],
      answer: 0,
      explanation: {
        en: 'fr units are flexible shares: the remaining space after the fixed track and the gap is split 1:2, bounded by each track\'s minimum size.',
        da: 'fr-enheder er fleksible andele: restpladsen efter det faste track og gapet fordeles 1:2, begrænset af minimumsstørrelsen for hvert track.',
      },
    }),
    b.single({
      slug: 'automatic-minimum',
      section: 'Defining tracks',
      prompt: {
        en: 'A card grid has `grid-template-columns: 1fr 1fr`. Each of two cards contains an unbreakable element 400px wide, and the container is 500px wide. What happens?',
        da: 'Et kortgrid har `grid-template-columns: 1fr 1fr`. Hvert af de to kort indeholder et ubrydeligt element på 400px i bredden, og containeren er 500px bred. Hvad sker der?',
      },
      options: [
        {
          en: 'The 1fr tracks keep their automatic content minimum, so each element stays 400px wide and the grid overflows the container.',
          da: '1fr-trackerne beholder deres automatiske indholdsminimum, så hvert element forbliver 400px bredt, og gridet løber ud over containeren.',
        },
        { en: 'The browser wraps the element across several lines automatically.', da: 'Browseren deler elementet automatisk op over flere linjer.' },
        { en: 'The grid ignores the element and shrinks both columns to 250px.', da: 'Gridet ignorerer elementet og formindskiller begge kolonner til 250px.' },
        { en: 'The grid switches to a single column by itself.', da: 'Gridet skifter af sig selv til én kolonne.' },
      ],
      answer: 0,
      explanation: {
        en: 'A lone 1fr has an automatic minimum that preserves wide content. Two 400px elements need 800px of track space in a 500px container, so the grid overflows. minmax(0, 1fr) would let the columns shrink below that, with wrapping or overflow handled explicitly.',
        da: 'En enslig 1fr har et automatisk minimum, der bevarer bredt indhold. To 400px-elementer kræver 800px trackplads i en 500px-container, så gridet løber ud over containeren. minmax(0, 1fr) ville tillade, at kolonnerne formindskedes under det, med eksplicit håndtering af brydning eller overløb.',
      },
    }),
    b.categorise({
      slug: 'track-value-kinds',
      section: 'Defining tracks',
      prompt: {
        en: 'Sort each track value by how it sizes a track.',
        da: 'Sortér hver track-værdi efter, hvordan den sætter størrelse på et track.',
      },
      categories: [
        { en: 'A fixed length', da: 'En fast længde' },
        { en: 'Content-based sizing', da: 'Indholdsbaseret størrelse' },
        { en: 'A flexible share of space', da: 'En fleksibel andel af pladsen' },
      ],
      items: [
        [{ en: '12rem', da: '12rem' }, 0],
        [{ en: 'auto', da: 'auto' }, 1],
        [{ en: 'min-content', da: 'min-content' }, 1],
        [{ en: 'max-content', da: 'max-content' }, 1],
        [{ en: '1fr', da: '1fr' }, 2],
        [{ en: '2fr', da: '2fr' }, 2],
      ],
      explanation: {
        en: 'Lengths fix the track size. `auto`, `min-content` and `max-content` use the content in their sizing. An `auto` track can also stretch into extra space. `fr` tracks divide the remaining space according to their fractions.',
        da: 'Længder fastsætter sporets størrelse. `auto`, `min-content` og `max-content` bruger indholdet til at finde størrelsen. Et spor med `auto` kan også strækkes, hvis der er ekstra plads. `fr`-spor deler den resterende plads efter deres brøkdele.',
      },
    }),
    b.single({
      slug: 'minmax-floor-flexible-max',
      section: 'Defining tracks',
      prompt: {
        en: 'What does `grid-template-columns: minmax(12rem, 1fr)` do to the track?',
        da: 'Hvad gør `grid-template-columns: minmax(12rem, 1fr)` ved tracket?',
      },
      options: [
        {
          en: 'A 12rem minimum with a flexible 1fr maximum.',
          da: 'Et minimum på 12rem med et fleksibelt 1fr-maksimum.',
        },
        { en: 'Exactly 12rem, with no flexibility.', da: 'Præcis 12rem, uden fleksibilitet.' },
        { en: 'Exactly one twelfth of the container.', da: 'Præcis en tolvtedel af containeren.' },
        { en: 'Exactly 1fr, with 12rem as a fallback.', da: 'Præcis 1fr med 12rem som fallback.' },
      ],
      answer: 0,
      explanation: {
        en: 'minmax(min, max) sets a floor and a maximum: 12rem is the minimum and 1fr is the flexible maximum. The track can grow with the available space but never below 12rem.',
        da: 'minmax(min, max) sætter en nedre grænse og et maksimum: 12rem er minimum, og 1fr er det fleksible maksimum. Tracket kan vokse med den tilgængelige plads, men aldrig under 12rem.',
      },
    }),

    // Repeated and responsive columns
    b.single({
      slug: 'repeat-meaning',
      section: 'Repeated and responsive columns',
      prompt: {
        en: 'What does `grid-template-columns: repeat(3, minmax(0, 1fr))` create?',
        da: 'Hvad skaber `grid-template-columns: repeat(3, minmax(0, 1fr))`?',
      },
      options: [
        {
          en: 'Three equal flexible columns that may shrink below their content size.',
          da: 'Tre ens fleksible kolonner, der kan formindskes under deres indholdsstørrelse.',
        },
        { en: 'Three columns of exactly 1rem.', da: 'Tre kolonner på præcis 1rem.' },
        { en: 'Three rows instead of columns.', da: 'Tre rækker i stedet for kolonner.' },
        { en: 'As many columns as fit, up to three.', da: 'Så mange kolonner, som der er plads til, højst tre.' },
      ],
      answer: 0,
      explanation: {
        en: 'repeat(3, ...) repeats the same track definition three times, and minmax(0, 1fr) makes each an equal share that may go below the content minimum.',
        da: 'repeat(3, ...) gentager samme track-definition tre gange, og minmax(0, 1fr) gør hver til en ens andel, der kan gå under indholdsminimummet.',
      },
    }),
    b.single({
      slug: 'auto-fit-empty-tracks',
      section: 'Repeated and responsive columns',
      prompt: {
        en: 'A card grid uses `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`. Only two cards exist, but the container fits four 15rem columns. How does auto-fit behave?',
        da: 'Et kortgrid bruger `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`. Der findes kun to kort, men containeren har plads til fire kolonner på 15rem. Hvordan opfører auto-fit sig?',
      },
      options: [
        { en: 'It collapses the empty tracks, so the two occupied ones can expand.', da: 'Den kollapser de tomme tracks, så de to besatte kan udvide sig.' },
        { en: 'It keeps all four tracks, leaving two empty.', da: 'Den beholder alle fire tracks og lader to stå tomme.' },
        { en: 'It repeats the two cards to fill the row.', da: 'Den gentager de to kort for at fylde rækken.' },
        {
          en: 'It leaves both cards at their 15rem minimum instead of expanding them.',
          da: 'Den lader begge kort blive på deres minimum på 15rem i stedet for at udvide dem.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'auto-fit fits as many repeated tracks as fit, then collapses the empty ones so occupied tracks can expand. auto-fill would have kept the empty tracks.',
        da: 'auto-fit indpasser så mange gentagne tracks, som der er plads til, og kollapser derefter de tomme, så de besatte tracks kan udvide sig. auto-fill ville have beholdt de tomme tracks.',
      },
    }),
    { ...b.matrix({
      slug: 'auto-fit-vs-fill',
      section: 'Repeated and responsive columns',
      prompt: {
        en: 'Is each statement about auto-fit and auto-fill true or false?',
        da: 'Er hvert udsagn om auto-fit og auto-fill sandt eller falsk?',
      },
      rows: [
        [{ en: 'auto-fit collapses empty repeated tracks.', da: 'auto-fit kollapser tomme gentagne tracks.' }, 0],
        [{ en: 'auto-fill retains empty repeated tracks.', da: 'auto-fill beholder tomme gentagne tracks.' }, 0],
        [
          { en: 'auto-fit needs JavaScript to count the items.', da: 'auto-fit kræver JavaScript for at tælle elementerne.' },
          1,
        ],
        [
          {
            en: 'With enough items to fill the available tracks, auto-fit and auto-fill look identical.',
            da: 'Med nok elementer til at fylde de tilgængelige tracks ser auto-fit og auto-fill ens ud.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'The two keywords differ only in what happens to empty tracks, and neither needs JavaScript. When items fill every track, they render the same.',
        da: 'De to nøgleord adskiller sig kun i, hvad der sker med tomme tracks, og ingen af dem kræver JavaScript. Når elementerne fylder hvert track, render de ens.',
      },
    }), retired: true },

    b.matrix({
      slug: 'auto-fit-vs-fill.v2',
      section: 'Repeated and responsive columns',
      prompt: {
        en: 'A 55rem container uses `grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1rem;` and holds two cards. Four 12rem tracks plus the three gaps fit in the container. Classify each statement.',
        da: 'En container på 55rem bruger `grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1rem;` og indeholder to kort. Fire tracks på 12rem plus de tre gaps passer i containeren. Klassificér hvert udsagn.',
      },
      rows: [
        [{ en: 'The grid initially creates four tracks.', da: 'Gridet opretter først fire tracks.' }, 0],
        [{ en: 'Because only two cards exist, `auto-fit` collapses the two empty tracks.', da: 'Fordi der kun findes to kort, kollapser `auto-fit` de to tomme tracks.' }, 0],
        [{ en: 'The two occupied tracks expand to share the free space.', da: 'De to besatte tracks udvider sig og deler den frie plads.' }, 0],
        [{ en: '`auto-fill` would collapse the empty tracks the same way.', da: '`auto-fill` ville kollapse de tomme tracks på samme måde.' }, 1],
      ],
      explanation: {
        en: '`auto-fit` fits four 12rem tracks, then collapses the empty ones; the two cards’ tracks expand into the freed space. `auto-fill` keeps the empty tracks, so the cards stay at their minimum and the empty space remains. That is the difference the last statement gets wrong.',
        da: '`auto-fit` indpasser fire tracks på 12rem og kollapser derefter de tomme; de to korts tracks udvider sig i den frigjorte plads. `auto-fill` beholder de tomme tracks, så kortene bliver på deres minimum, og den tomme plads bliver tilbage. Det er forskellen, som det sidste udsagn tager fejl af.',
      },
    }),

    // Placing items
    b.single({
      slug: 'line-range-meaning',
      section: 'Placing items',
      prompt: {
        en: 'What does `grid-column: 1 / 3` do?',
        da: 'Hvad gør `grid-column: 1 / 3`?',
      },
      options: [
        { en: 'Places the item from line 1 to line 3, covering two columns.', da: 'Placerer elementet fra linje 1 til linje 3 og dækker to kolonner.' },
        { en: 'Places the item in the third column.', da: 'Placerer elementet i tredje kolonne.' },
        { en: 'Spans three columns.', da: 'Spænder over tre kolonner.' },
        { en: 'Places the item at line 3 only.', da: 'Placerer elementet kun ved linje 3.' },
      ],
      answer: 0,
      explanation: {
        en: 'The two values are start and end grid lines, so 1 / 3 spans the tracks between lines 1 and 3 — two columns.',
        da: 'De to værdier er start- og slut-grid-linjer, så 1 / 3 spænder over trackene mellem linje 1 og 3 — to kolonner.',
      },
    }),
    b.single({
      slug: 'span-two-no-start',
      section: 'Placing items',
      prompt: {
        en: 'What does `grid-column: span 2` do?',
        da: 'Hvad gør `grid-column: span 2`?',
      },
      options: [
        {
          en: 'It asks for two tracks without fixing the start line.',
          da: 'Det beder om to tracks uden at fastlægge startlinjen.',
        },
        { en: 'It places the item in the second column.', da: 'Det placerer elementet i den anden kolonne.' },
        { en: 'It starts at line 2 and spans one track.', da: 'Det starter ved linje 2 og spænder over ét track.' },
        { en: 'It spans two rows instead of two columns.', da: 'Det spænder over to rækker i stedet for to kolonner.' },
      ],
      answer: 0,
      explanation: {
        en: 'span 2 requests two tracks from wherever auto-placement puts the item; it does not fix the start line. 1 / 3, by contrast, fixes both lines.',
        da: 'span 2 beder om to tracks fra det sted, auto-placering anbringer elementet; det fastlægger ikke startlinjen. 1 / 3 fastlægger derimod begge linjer.',
      },
    }),
    b.single({
      slug: 'placement-beyond-grid',
      section: 'Placing items',
      prompt: {
        en: 'A grid has `grid-template-columns: 1fr 1fr 1fr`. An item is placed with `grid-column: 5 / 6`. What happens?',
        da: 'Et grid har `grid-template-columns: 1fr 1fr 1fr`. Et element placeres med `grid-column: 5 / 6`. Hvad sker der?',
      },
      options: [
        { en: 'The declaration creates implicit tracks to hold the item.', da: 'Deklarationen skaber implicitte tracks til elementet.' },
        { en: 'The declaration is rejected as invalid.', da: 'Deklarationen afvises som ugyldig.' },
        { en: 'The item is clamped into the third column.', da: 'Elementet presses ind i tredje kolonne.' },
        { en: 'The item is placed in the first column.', da: 'Elementet placeres i første kolonne.' },
      ],
      answer: 0,
      explanation: {
        en: 'Line-based placement beyond the explicit grid does not fail; it creates additional implicit tracks, sized by grid-auto-columns.',
        da: 'Linjebaseret placering ud over det eksplicitte grid fejler ikke; den skaber yderligere implicitte tracks, som grid-auto-columns sætter størrelse på.',
      },
    }),
    b.typed({
      slug: 'span-whole-grid',
      section: 'Placing items',
      prompt: {
        en: 'Write the grid-column value as two line numbers: the first explicit line, then a negative number for the last explicit line. The grid has four columns today, but the value must still work if more are added.',
        da: 'Skriv grid-column-værdien som to linjenumre: først den første eksplicitte linje, så et negativt tal for den sidste eksplicitte linje. Gridet har fire kolonner nu, men værdien skal også virke, hvis der kommer flere.',
      },
      code: '.banner {\n    grid-column: {{answer}};\n}',
      expected: '1 / -1',
      language: 'css',
      explanation: {
        en: 'Negative line numbers count back from the explicit grid, so 1 / -1 always spans it, even if columns are added later. 1 / 5 would break at five columns.',
        da: 'Negative linjenumre tæller baglæns fra det eksplicitte grid, så 1 / -1 spænder altid over det, selv hvis der senere tilføjes kolonner. 1 / 5 ville gå i stykker ved fem kolonner.',
      },
    }),

    // Named areas
    b.single({
      slug: 'dot-is-empty-cell',
      section: 'Named areas',
      prompt: {
        en: 'In this grid-template-areas, what does the `.` cell in the middle row mean?',
        da: 'I dette grid-template-areas, hvad betyder `.`-cellen i midterrækken?',
      },
      code: '.page {\n    display: grid;\n    grid-template-areas:\n        "head  head"\n        "side  ."\n        "foot  foot";\n}',
      language: 'css',
      options: [
        { en: 'An empty cell that no named area covers.', da: 'En tom celle, som intet navngivet område dækker.' },
        { en: 'A cell that repeats the previous row.', da: 'En celle, der gentager foregående række.' },
        { en: 'A required placeholder for an item named dot.', da: 'En påkrævet pladsholder til et element kaldet dot.' },
        { en: 'A comment the grid ignores entirely.', da: 'En kommentar, som gridet helt ignorerer.' },
      ],
      answer: 0,
      explanation: {
        en: 'A dot marks an empty cell: no area name is assigned there. Repeating a name across cells is what forms a rectangular area.',
        da: 'Et punktum markerer en tom celle: dér knyttes intet områdenavn. At gentage et navn over flere celler er det, der danner et rektangulært område.',
      },
    }),
    b.single({
      slug: 'areas-not-reading-order',
      section: 'Named areas',
      prompt: {
        en: 'At a breakpoint, the stylesheet swaps grid-template-areas so the sidebar appears below main. What does that change — and not change?',
        da: 'Ved et breakpoint bytter stylesheetet grid-template-areas, så sidebjælken vises under main. Hvad ændrer det — og hvad ændrer det ikke?',
      },
      options: [
        {
          en: 'It changes the visual placement, but reading and keyboard order still follow the HTML.',
          da: 'Det ændrer den visuelle placering, men læse- og tastaturrækkefølgen følger stadig HTML\'en.',
        },
        { en: 'It changes the DOM order to match the new layout.', da: 'Det ændrer DOM-rækkefølgen, så den passer til det nye layout.' },
        { en: 'It changes nothing; areas cannot move at a breakpoint.', da: 'Det ændrer ingenting; områder kan ikke flyttes ved et breakpoint.' },
        { en: 'It changes the tab order to match the visual order.', da: 'Det ændrer tab-rækkefølgen, så den passer til den visuelle rækkefølge.' },
      ],
      answer: 0,
      explanation: {
        en: 'Named areas can change at a breakpoint without touching the HTML, but placement is only visual: screen readers and keyboard navigation follow the source order.',
        da: 'Navngivne områder kan ændres ved et breakpoint uden at røre HTML\'en, men placeringen er kun visuel: skærmlæsere og tastaturnavigation følger kilderækkefølgen.',
      },
    }),

    // Alignment
    b.match({
      slug: 'alignment-properties',
      section: 'Alignment',
      prompt: {
        en: 'Match each alignment declaration to what it aligns.',
        da: 'Match hver alignment-deklaration med det, den justerer.',
      },
      pairs: [
        [
          { code: 'justify-items: center;' },
          { en: 'Items within their areas on the inline axis', da: 'Elementer inden for deres områder på den inline akse' },
        ],
        [
          { code: 'align-items: start;' },
          { en: 'Items within their areas on the block axis', da: 'Elementer inden for deres områder på block-aksen' },
        ],
        [
          { code: 'place-items: center;' },
          {
            en: 'Both axes at once (align-items and justify-items)',
            da: 'Begge akser på én gang (align-items og justify-items)',
          },
        ],
        [
          { code: 'justify-content: space-between;' },
          {
            en: 'The whole set of tracks when the container has spare space',
            da: 'Hele sættet af tracks, når containeren har ekstra plads',
          },
        ],
      ],
      explanation: {
        en: 'justify-* works on the inline axis and align-* on the block axis; place-items is the two-item shorthand. justify-content and align-content distribute the tracks themselves when there is spare space.',
        da: 'justify-* virker på den inline akse og align-* på block-aksen; place-items er den korte form for begge. justify-content og align-content fordeler selve trackene, når der er ekstra plads.',
      },
    }),
    b.single({
      slug: 'gap-no-outer-space',
      section: 'Alignment',
      prompt: {
        en: 'A grid has `gap: 1rem`, and its edges sit flush with the container\'s padding. Why is there no extra 1rem outside the grid\'s outermost tracks?',
        da: 'Et grid har `gap: 1rem`, og dets kanter ligger flugtende med containerens padding. Hvorfor kommer der ikke ekstra 1rem uden for gridets yderste tracks?',
      },
      options: [
        {
          en: 'gap separates tracks; it adds no space around the grid\'s outside edges.',
          da: 'gap adskiller tracks; det tilføjer ingen plads uden for gridets yderkanter.',
        },
        { en: 'The outer gap collapses into the container\'s padding.', da: 'Det yderste gap kollapser ind i containerens padding.' },
        { en: 'gap only works between rows, not between columns.', da: 'gap virker kun mellem rækker, ikke mellem kolonner.' },
        { en: 'The first and last tracks absorb the outer gap.', da: 'Det første og det sidste track absorberer det ydre gap.' },
      ],
      answer: 0,
      explanation: {
        en: 'gap only places space between adjacent tracks. Space at the grid\'s outer edge would need padding or margin on the container.',
        da: 'gap placerer kun mellemrum mellem nabotracks. Plads ved gridets yderkant kræver padding eller margin på containeren.',
      },
    }),

    // Implicit tracks and auto-placement
    b.single({
      slug: 'implicit-fifth-row',
      section: 'Implicit tracks and auto-placement',
      prompt: {
        en: 'Five items are placed in this grid. Where does the fifth item go, and how is its row sized?',
        da: 'Fem elementer placeres i dette grid. Hvor havner det femte element, og hvor stort bliver dets række?',
      },
      code: '.list {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    grid-template-rows: auto auto;\n    grid-auto-rows: minmax(8rem, auto);\n}',
      language: 'css',
      options: [
        {
          en: 'In an implicit third row, sized by grid-auto-rows to at least 8rem.',
          da: 'I en implicit tredje række, som grid-auto-rows sætter størrelse på til mindst 8rem.',
        },
        { en: 'In the first row, replacing the first item.', da: 'I første række, hvor det erstatter det første element.' },
        { en: 'Nowhere; the item is dropped because the grid is full.', da: 'Ingen steder; elementet kasseres, fordi gridet er fuldt.' },
        {
          en: 'In an implicit row of height 0, because only two rows were defined.',
          da: 'I en implicit række med højden 0, fordi kun to rækker var defineret.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The fifth item starts a third row because the first two rows have only four cells. This new row is implicit, so minmax(8rem, auto) gives it a minimum height of 8rem.',
        da: 'Det femte element starter en tredje række, fordi de første to rækker kun har fire celler. Den nye række er implicit, så minmax(8rem, auto) giver den en minimumshøjde på 8rem.',
      },
    }),
    b.single({
      slug: 'dense-not-reading-order',
      section: 'Implicit tracks and auto-placement',
      prompt: {
        en: 'A teammate adds `grid-auto-flow: dense` to fix the reading order of a news grid whose items sit in a scrambled DOM order. Why is that the wrong tool?',
        da: 'En kollega tilføjer `grid-auto-flow: dense` for at reparere læserækkefølgen i et nyhedsgrid, hvis elementer står i vilkårlig rækkefølge i DOM\'en. Hvorfor er det det forkerte værktøj?',
      },
      options: [
        {
          en: 'dense only backfills visual holes; visual order then differs from DOM order, so the reading sequence stays scrambled.',
          da: 'dense udfylder kun visuelle huller; den visuelle rækkefølge afviger derefter fra DOM-rækkefølgen, så læserækkefølgen forbliver vilkårlig.',
        },
        { en: 'dense reorders the DOM to match the layout.', da: 'dense omstiller DOM\'en, så den passer til layoutet.' },
        { en: 'dense is ignored unless every track has a name.', da: 'dense ignoreres, medmindre hvert track har et navn.' },
        {
          en: 'dense assigns each item an explicit row, which fixes the reading order.',
          da: 'dense tildeler hvert element en eksplicit række, hvilket retter læserækkefølgen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'dense lets later items backfill earlier holes, which can make visual order diverge from DOM order. It should not be used to repair a meaningful reading sequence — fix the DOM order instead.',
        da: 'dense lader senere elementer udfylde tidligere huller, hvilket kan få den visuelle rækkefølge til at afvige fra DOM-rækkefølgen. Den bør ikke bruges til at reparere en meningsfuld læserækkefølge — ret i stedet DOM-rækkefølgen.',
      },
    }),

    // Overlap and subgrid
    // Retired: the original answer incorrectly said the item's own context limits its z-index.
    {
      ...b.single({
        slug: 'grid-item-z-index',
        section: 'Overlap and subgrid',
        prompt: {
          en: 'Two grid items are placed in the same area, and one must paint above the other. What is true?',
          da: 'To grid-elementer er placeret i samme område, og ét skal males over det andet. Hvad er rigtigt?',
        },
        options: [
          {
            en: 'A grid item can use z-index without being positioned, though its own stacking context still limits the value.',
            da: 'Et grid-element kan bruge z-index uden at være positioneret, selv om dets egen stacking context stadig begrænser værdien.',
          },
          { en: 'z-index only works on grid items that also have position: absolute.', da: 'z-index virker kun på grid-elementer, der også har position: absolute.' },
          {
            en: 'Overlapping areas are impossible; the second item is pushed to the next row.',
            da: 'Overlappende områder er umulige; det andet element skubbes til næste række.',
          },
          { en: 'A z-index above 100 is ignored on grid items.', da: 'En z-index over 100 ignoreres på grid-elementer.' },
        ],
        answer: 0,
        explanation: {
          en: 'Items may occupy the same area, and z-index works on grid items without any positioning — but a value can still be capped by a stacking context the item itself sits in.',
          da: 'Elementer må optage samme område, og z-index virker på grid-elementer uden nogen positionering — men en værdi kan stadig begrænses af en stacking context, elementet selv ligger i.',
        },
      }),
      retired: true,
    },
    { ...b.single({
      slug: 'grid-item-z-index-ancestor-context',
      section: 'Overlap and subgrid',
      prompt: {
        en: 'A grid item has `z-index: 9999` but remains below a neighboring panel because its ancestor stacking context has a lower level. Which statement explains this?',
        da: 'Et grid-element har `z-index: 9999`, men forbliver under et nabopanel, fordi dets forfaders stacking context har et lavere niveau. Hvilket udsagn forklarer det?',
      },
      options: [
        {
          en: 'A grid item can use z-index without being positioned, but its ancestor stacking context limits its position relative to outside content.',
          da: 'Et grid-element kan bruge z-index uden at være positioneret, men forfaderens stacking context begrænser dets placering i forhold til indhold uden for den.',
        },
        { en: 'z-index only works on grid items that also have position: absolute.', da: 'z-index virker kun på grid-elementer, der også har position: absolute.' },
        {
          en: 'Overlapping areas are impossible; the second item is pushed to the next row.',
          da: 'Overlappende områder er umulige; det andet element skubbes til næste række.',
        },
        { en: 'A z-index above 100 is ignored on grid items.', da: 'En z-index over 100 ignoreres på grid-elementer.' },
      ],
      answer: 0,
      explanation: {
        en: 'Grid items accept z-index without positioning. The item is nevertheless stacked within its ancestor context, which is compared with the neighboring panel’s context.',
        da: 'Grid-elementer kan bruge z-index uden positionering. Elementet stables dog inden for forfaderens context, som sammenlignes med nabopanelets context.',
      },
    }), retired: true },
    b.single({
      slug: 'subgrid-parent-tracks',
      section: 'Overlap and subgrid',
      prompt: {
        en: 'A section has display: grid and spans all four columns of the outer grid. Which declaration aligns its children with those columns?',
        da: 'En sektion har display: grid og spænder over alle fire kolonner i det ydre grid. Hvilken deklaration får børnene til at flugte med de kolonner?',
      },
      options: [
        {
          en: 'grid-template-columns: subgrid — the children align to the parent tracks the section spans.',
          da: 'grid-template-columns: subgrid — børnene justeres efter de tracks fra forældregridet, som sektionen spænder over.',
        },
        { en: 'grid-template-columns: inherit — the section copies its parent\'s declarations.', da: 'grid-template-columns: inherit — sektionen kopierer forældreelementets deklarationer.' },
        { en: 'Nothing extra; a nested grid always shares the parent\'s tracks.', da: 'Intet ekstra; et indlejret grid deler altid forældregridets tracks.' },
        {
          en: 'grid-template-columns: repeat(4, 1fr) — the section repeats the parent\'s four columns.',
          da: 'grid-template-columns: repeat(4, 1fr) — sektionen gentager forældregridets fire kolonner.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'subgrid makes the nested grid use the parent tracks it spans. Without subgrid, a nested grid defines its own independent tracks.',
        da: 'subgrid får det indlejrede grid til at bruge de tracks fra forældregridet, som det spænder over. Uden subgrid definerer et indlejret grid sine egne uafhængige tracks.',
      },
    }),
  ],
};
