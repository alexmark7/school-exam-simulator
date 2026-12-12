import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.10-flexbox';
const b = poolBuilder('web1', noteId, ['web1.responsive-design']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Main and cross axes
    b.single({
      slug: 'flex-items-are-direct-children',
      section: 'Main and cross axes',
      prompt: {
        en: 'In the markup below, `.tags` is given `display: flex`. Which elements become flex items?',
        da: 'I HTML-koden nedenfor får `.tags` `display: flex`. Hvilke elementer bliver flex-elementer?',
      },
      code: '<div class="tags">\n    <span>HTML</span>\n    <span>CSS</span>\n    <span>JavaScript</span>\n</div>',
      language: 'html',
      options: [
        { en: 'The direct children of `.tags`', da: 'De direkte børn af `.tags`' },
        { en: 'Every descendant of `.tags`', da: 'Alle efterkommere af `.tags`' },
        { en: 'Only the `span` elements, because they are inline', da: 'Kun `span`-elementerne, fordi de er inline' },
        { en: '`.tags` itself', da: '`.tags` selv' },
      ],
      answer: 0,
      explanation: {
        en: 'Only the direct children of a flex container become flex items. A deeper descendant is laid out by its own parent, not by the container.',
        da: 'Kun de direkte børn af en flex-container bliver flex-elementer. En dybere efterkommer bliver layoutet af sin egen forælder, ikke af containeren.',
      },
    }),
    b.single({
      slug: 'column-axes',
      section: 'Main and cross axes',
      prompt: {
        en: 'Assuming the default horizontal writing mode, which description of the axes is correct for this stack?',
        da: 'Når dokumentet bruger standardindstillingen for vandret skriveretning, hvilken beskrivelse af akserne er korrekt for denne stak?',
      },
      code: '.stack {\n    display: flex;\n    flex-direction: column;\n}',
      language: 'css',
      options: [
        {
          en: 'The main axis is vertical, in the block direction; the cross axis is horizontal.',
          da: 'Hovedaksen er lodret i blokretningen; tværaksen er vandret.',
        },
        {
          en: 'The main axis is horizontal, in the inline direction; the cross axis is vertical.',
          da: 'Hovedaksen er vandret i inline-retningen; tværaksen er lodret.',
        },
        {
          en: 'Both axes are vertical, because flex is a one-dimensional layout model.',
          da: 'Begge akser er lodrette, fordi flex er en endimensionel layoutmodel.',
        },
        {
          en: 'The axes swap only when the items wrap onto a new line.',
          da: 'Akserne bytter kun, når elementerne ombrydes til en ny linje.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'In the default horizontal writing mode, the block direction is vertical. `flex-direction: column` follows that direction for the main axis, and the cross axis is perpendicular.',
        da: 'Med standardindstillingen for vandret skriveretning er blokretningen lodret. `flex-direction: column` følger den retning på hovedaksen, og tværaksen står vinkelret på den.',
      },
    }),
    { ...b.matrix({
      slug: 'axis-facts',
      section: 'Main and cross axes',
      prompt: {
        en: 'Is each statement about flex axes true or false?',
        da: 'Er hvert udsagn om flex-akser sandt eller falsk?',
      },
      rows: [
        [
          { en: '`justify-content` distributes space along the main axis.', da: '`justify-content` fordeler plads langs hovedaksen.' },
          0,
        ],
        [
          { en: '`align-items` aligns items along the main axis.', da: '`align-items` justerer elementer langs hovedaksen.' },
          1,
        ],
        [
          {
            en: '`row` always runs left to right, whatever the writing mode or text direction.',
            da: '`row` løber altid fra venstre mod højre, uanset writing mode og tekstretning.',
          },
          1,
        ],
        [
          { en: 'The cross axis is perpendicular to the main axis.', da: 'Tværaksen står vinkelret på hovedaksen.' },
          0,
        ],
      ],
      explanation: {
        en: '`justify-content` works on the main axis and `align-items` on the cross axis. `row` follows the inline direction, which can be right to left in some writing modes.',
        da: '`justify-content` virker på hovedaksen, og `align-items` virker på tværaksen. `row` følger inline-retningen, som i nogle writing modes kan være højre mod venstre.',
      },
    }), retired: true },

    b.matrix({
      slug: 'axis-facts.v2',
      section: 'Main and cross axes',
      prompt: {
        en: 'A toolbar uses `display: flex; flex-direction: column; justify-content: space-between; align-items: center; height: 12rem;` and has three buttons. Classify each statement about this container.',
        da: 'En værktøjslinje bruger `display: flex; flex-direction: column; justify-content: space-between; align-items: center; height: 12rem;` og har tre knapper. Klassificér hvert udsagn om denne container.',
      },
      rows: [
        [{ en: 'The main axis runs vertically.', da: 'Hovedaksen løber lodret.' }, 0],
        [{ en: '`justify-content` distributes the buttons along the vertical axis.', da: '`justify-content` fordeler knapperne langs den lodrette akse.' }, 0],
        [{ en: '`align-items: center` centres the buttons on the horizontal axis.', da: '`align-items: center` centrerer knapperne på den vandrette akse.' }, 0],
        [{ en: 'The cross axis is vertical.', da: 'Tværaksen er lodret.' }, 1],
      ],
      explanation: {
        en: '`flex-direction: column` makes the block direction the main axis, so the main axis is vertical and the cross axis is horizontal. `justify-content` works on the main axis and `align-items` on the cross axis. With `space-between`, the first and last buttons sit at the vertical ends and the free height is divided between them; `center` centres each button horizontally.',
        da: '`flex-direction: column` gør blokretningen til hovedaksen, så hovedaksen er lodret og tværaksen vandret. `justify-content` virker på hovedaksen, og `align-items` virker på tværaksen. Med `space-between` står første og sidste knap ved de lodrette ender, og den ledige højde fordeles mellem dem; `center` centrerer hver knap vandret.',
      },
    }),
    b.tokens({
      slug: 'flow-shorthand',
      section: 'Main and cross axes',
      prompt: {
        en: 'Complete the shorthand so the items form a vertical stack and may continue on several lines.',
        da: 'Udfyld shorthand-egenskaben, så elementerne danner en lodret stak og må fortsætte på flere linjer.',
      },
      code: '.stack {\n    display: flex;\n    flex-flow: {{direction}} {{wrap}};\n}',
      tokens: ['row', 'column', 'wrap', 'nowrap'],
      answers: { direction: 1, wrap: 2 },
      language: 'css',
      explanation: {
        en: '`flex-flow` is the shorthand for `flex-direction` and `flex-wrap`, so `column wrap` stacks the items and lets them wrap.',
        da: '`flex-flow` er shorthand for `flex-direction` og `flex-wrap`, så `column wrap` stabler elementerne og lader dem ombryde.',
      },
    }),

    // Wrapping and gaps
    b.single({
      slug: 'nowrap-default',
      section: 'Wrapping and gaps',
      prompt: {
        en: 'A flex row uses `flex-wrap: nowrap`. The cards are too wide at their starting sizes, but they can shrink to fit. What happens?',
        da: 'En flex-række bruger `flex-wrap: nowrap`. Kortene er for brede i deres udgangsstørrelse, men kan krympe, så de passer. Hvad sker der?',
      },
      options: [
        {
          en: 'The cards stay on one line and shrink when they can.',
          da: 'Kortene bliver på én linje og krymper, når de kan.',
        },
        {
          en: 'The cards move onto new lines.',
          da: 'Kortene flytter over på nye linjer.',
        },
        {
          en: 'The container widens until every card fits.',
          da: 'Containeren bliver bredere, indtil alle kort passer.',
        },
        {
          en: 'Every card keeps its natural width and the line overflows.',
          da: 'Hvert kort beholder sin naturlige bredde, og linjen overløber.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`nowrap` keeps every card on one line. The cards shrink if their flex-shrink and minimum sizes allow it. If they still cannot fit, the line overflows.',
        da: '`nowrap` holder alle kort på én linje. Kortene bliver smallere, hvis flex-shrink og deres minimumsstørrelser tillader det. Hvis de stadig ikke kan være der, rager linjen ud over containeren.',
      },
    }),
    b.single({
      slug: 'two-gap-values',
      section: 'Wrapping and gaps',
      prompt: {
        en: 'What do the two values in this `gap` declaration mean?',
        da: 'Hvad betyder de to værdier i denne `gap`-deklaration?',
      },
      code: '.cards {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 1rem 1.5rem;\n}',
      language: 'css',
      options: [
        {
          en: '1rem between rows and 1.5rem between columns',
          da: '1rem mellem rækker og 1.5rem mellem kolonner',
        },
        {
          en: '1rem between columns and 1.5rem between rows',
          da: '1rem mellem kolonner og 1.5rem mellem rækker',
        },
        {
          en: '1rem inside each item and 1.5rem between items',
          da: '1rem inde i hvert element og 1.5rem mellem elementerne',
        },
        {
          en: '1rem at the container edges and 1.5rem between the lines',
          da: '1rem ved containerens kanter og 1.5rem mellem linjerne',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The first value is the row gap and the second is the column gap. Gaps only separate items and lines, never the container from its surroundings.',
        da: 'Den første værdi er rækkeafstanden, og den anden er kolonneafstanden. Gap adskiller kun elementer og linjer, aldrig containeren fra omgivelserne.',
      },
    }),
    b.single({
      slug: 'gap-outer-edge',
      section: 'Wrapping and gaps',
      prompt: {
        en: 'A row of tags wraps correctly, but the tags touch the container’s left and right edges. Which change adds space at those outer edges?',
        da: 'En række tags ombryder korrekt, men tagsene rører containerens venstre og højre kant. Hvilken ændring tilføjer plads ved de ydre kanter?',
      },
      options: [
        { en: 'Add padding to the flex container.', da: 'Tilføj padding til flex-containeren.' },
        { en: 'Increase the gap between the tags.', da: 'Øg gap mellem tagsene.' },
        { en: 'Add `align-items: center` to the container.', da: 'Tilføj `align-items: center` til containeren.' },
        { en: 'Give every tag `flex-grow: 1`.', da: 'Giv hvert tag `flex-grow: 1`.' },
      ],
      answer: 0,
      explanation: {
        en: 'Gap separates items from each other, not from the container edge. Padding on the container provides the outer inset.',
        da: 'Gap adskiller elementer fra hinanden, ikke fra containerens kant. Padding på containeren giver den ydre afstand.',
      },
    }),
    { ...b.matrix({
      slug: 'wrap-facts',
      section: 'Wrapping and gaps',
      prompt: {
        en: 'Is each statement about wrapping and gaps true or false?',
        da: 'Er hvert udsagn om ombrydning og gap sandt eller falsk?',
      },
      rows: [
        [
          {
            en: '`wrap-reverse` reverses the cross-axis direction in which lines accumulate.',
            da: '`wrap-reverse` vender tværaksens retning, som linjerne samler sig i.',
          },
          0,
        ],
        [
          {
            en: 'Each wrapped flex line distributes its free space independently of the other lines.',
            da: 'Hver ombrudt flex-linje fordeler sin frie plads uafhængigt af de andre linjer.',
          },
          0,
        ],
        [{ en: 'Gaps also add space along the container’s outer edges.', da: 'Gap tilføjer også plads langs containerens ydre kanter.' }, 1],
        [
          {
            en: '`flex-wrap: nowrap` lets items shrink but never move onto a new line.',
            da: '`flex-wrap: nowrap` lader elementer krympe, men flytter dem aldrig til en ny linje.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Wrapped lines share space only within themselves, and gaps are internal. `nowrap` permits shrinking but keeps the single line.',
        da: 'Ombrudte linjer deler kun plads internt, og gap er intern afstand. `nowrap` tillader krympning, men beholder den ene linje.',
      },
    }), retired: true },

    b.matrix({
      slug: 'wrap-facts.v2',
      section: 'Wrapping and gaps',
      prompt: {
        en: 'A tag container uses `display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; padding: 0.5rem;` and its tags wrap onto two lines. Classify each statement about this layout.',
        da: 'En tag-container bruger `display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; padding: 0.5rem;`, og dens tags ombrydes til to linjer. Klassificér hvert udsagn om dette layout.',
      },
      rows: [
        [{ en: '`gap: 0.5rem 1rem` puts 0.5rem between rows and 1rem between columns.', da: '`gap: 0.5rem 1rem` giver 0,5rem mellem rækker og 1rem mellem kolonner.' }, 0],
        [{ en: 'Each wrapped line distributes its free space independently of the other line.', da: 'Hver ombrudt linje fordeler sin frie plads uafhængigt af den anden linje.' }, 0],
        [{ en: 'The gap also adds 1rem outside the container’s left and right edges.', da: 'Gap tilføjer også 1rem uden for containerens venstre og højre kant.' }, 1],
        [{ en: '`padding: 0.5rem` adds an outer inset that `gap` does not.', da: '`padding: 0.5rem` tilføjer en ydre afstand, som `gap` ikke giver.' }, 0],
      ],
      explanation: {
        en: 'The first gap value is the row gap (0.5rem) and the second is the column gap (1rem). Wrapped lines distribute their own free space, and gap is internal: it does not add space at the container edges. The 0.5rem padding supplies that outer inset.',
        da: 'Den første gap-værdi er rækkeafstanden (0,5rem), og den anden er kolonneafstanden (1rem). Ombrudte linjer fordeler deres egen frie plads, og gap er intern: det tilføjer ikke plads ved containerens kanter. Padding på 0,5rem giver den ydre afstand.',
      },
    }),

    // Alignment
    b.single({
      slug: 'toolbar-space-between',
      section: 'Alignment',
      prompt: {
        en: 'A horizontal toolbar has three buttons and free space left over after sizing them. How are the buttons arranged?',
        da: 'En vandret værktøjslinje har tre knapper og ledig plads tilbage, efter at knappernes bredder er beregnet. Hvordan placeres knapperne?',
      },
      code: '.toolbar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}',
      language: 'css',
      options: [
        {
          en: 'The first button sits at the start, the last at the end, and the free space is divided between them; all are vertically centred.',
          da: 'Den første knap står i starten, den sidste i slutningen, og den frie plads fordeles mellem dem; alle er lodret centreret.',
        },
        {
          en: 'All three buttons are packed at the start and vertically stretched.',
          da: 'Alle tre knapper er samlet i starten og lodret strakt ud.',
        },
        {
          en: 'The buttons are centred horizontally with equal space on both sides of each.',
          da: 'Knapperne er vandret centreret med lige stor plads på begge sider af hver.',
        },
        {
          en: 'The buttons are spread along the cross axis and aligned at the main-axis start.',
          da: 'Knapperne fordeles langs tværaksen og justeres ved hovedaksens start.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`space-between` pushes the outer items to the edges and divides the remaining space between the items. `align-items: center` centres them on the cross axis.',
        da: '`space-between` skubber de yderste elementer til kanterne og deler den resterende plads mellem elementerne. `align-items: center` centrerer dem på tværaksen.',
      },
    }),
    b.categorise({
      slug: 'axis-properties',
      section: 'Alignment',
      prompt: {
        en: 'Sort each property by the axis it works on in a flex container.',
        da: 'Sortér hver egenskab efter den akse, den virker på i en flex-container.',
      },
      categories: [
        { en: 'Main axis', da: 'Hovedaksen' },
        { en: 'Cross axis', da: 'Tværaksen' },
      ],
      items: [
        [{ en: 'justify-content', da: 'justify-content' }, 0],
        [{ en: 'align-items', da: 'align-items' }, 1],
        [{ en: 'align-self', da: 'align-self' }, 1],
        [{ en: 'align-content', da: 'align-content' }, 1],
      ],
      explanation: {
        en: '`justify-content` distributes space on the main axis. The three `align-*` properties work on the cross axis; `align-self` overrides one item and `align-content` arranges whole lines.',
        da: '`justify-content` fordeler plads på hovedaksen. De tre `align-*`-egenskaber virker på tværaksen; `align-self` tilsidesætter ét element, og `align-content` arrangerer hele linjer.',
      },
    }),
    b.single({
      slug: 'align-content-nowrap',
      section: 'Alignment',
      prompt: {
        en: 'A flex container does not wrap and has extra cross-axis space. The author adds `align-content: center`. What is the visible result?',
        da: 'En flex-container ombryder ikke og har ekstra plads på tværaksen. Forfatteren tilføjer `align-content: center`. Hvad er det synlige resultat?',
      },
      options: [
        {
          en: 'Nothing changes, because `align-content` only distributes flex lines in a wrapping container.',
          da: 'Intet ændrer sig, fordi `align-content` kun fordeler flex-linjer i en container, der ombryder.',
        },
        {
          en: 'The single line of items moves to the centre of the cross axis.',
          da: 'Den ene linje af elementer flytter til midten af tværaksen.',
        },
        {
          en: 'Each item is centred individually on the cross axis.',
          da: 'Hvert element bliver centreret individuelt på tværaksen.',
        },
        {
          en: 'The declaration is invalid without `flex-wrap: wrap`.',
          da: 'Deklarationen er ugyldig uden `flex-wrap: wrap`.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`align-content` distributes the flex lines themselves and has no effect in a `nowrap` container. Use `align-items` to centre the items in the single line.',
        da: '`align-content` fordeler selve flex-linjerne og har ingen effekt i en `nowrap`-container. Brug `align-items` til at centrere elementerne på den ene linje.',
      },
    }),
    b.match({
      slug: 'justify-values',
      section: 'Alignment',
      prompt: {
        en: 'Match each `justify-content` value to the space it creates.',
        da: 'Match hver `justify-content`-værdi med den plads, den skaber.',
      },
      pairs: [
        [
          { code: 'space-between' },
          {
            en: 'First and last items touch the container edges; free space is divided between the items.',
            da: 'Første og sidste element rører containerens kanter; den frie plads fordeles mellem elementerne.',
          },
        ],
        [
          { code: 'space-around' },
          {
            en: 'Each item gets equal space on both sides, so the outer edges receive half-size spaces.',
            da: 'Hvert element får lige meget plads på begge sider, så de ydre kanter får halvt så store mellemrum.',
          },
        ],
        [
          { code: 'space-evenly' },
          {
            en: 'Every gap, including before the first and after the last item, is equal.',
            da: 'Hvert mellemrum, også før det første og efter det sidste element, er lige stort.',
          },
        ],
      ],
      explanation: {
        en: '`space-between` has no outer space, `space-around` has half-size outer spaces, and `space-evenly` makes all spaces equal. All three need free space to distribute.',
        da: '`space-between` har ingen ydre plads, `space-around` har halvt så store ydre mellemrum, og `space-evenly` gør alle mellemrum lige store. Alle tre kræver fri plads at fordele.',
      },
    }),

    // Growing, shrinking, and basis
    b.single({
      slug: 'flex-basis-meaning',
      section: 'Growing, shrinking, and basis',
      prompt: {
        en: 'In this shorthand, what does `15rem` describe?',
        da: 'I denne shorthand, hvad beskriver `15rem`?',
      },
      code: '.card {\n    flex: 1 1 15rem;\n}',
      language: 'css',
      options: [
        {
          en: 'The initial main-axis size used when free space is distributed',
          da: 'Den oprindelige størrelse på hovedaksen, som bruges ved fordeling af fri plads',
        },
        { en: 'The final width the card can never exceed', da: 'Den endelige bredde, som kortet aldrig kan overstige' },
        { en: 'A minimum width that prevents all shrinking', da: 'En minimumsbredde, der forhindrer al krympning' },
        { en: 'The card’s cross-axis size', da: 'Kortets størrelse på tværaksen' },
      ],
      answer: 0,
      explanation: {
        en: 'The third value is `flex-basis`: the starting main size. The two `1`s let the card grow into free space and shrink when the line is too tight.',
        da: 'Den tredje værdi er `flex-basis`: startstørrelsen på hovedaksen. De to `1`-tal lader kortet vokse ind i fri plads og krympe, når linjen er for stram.',
      },
    }),
    b.single({
      slug: 'grow-shares-extra-space',
      section: 'Growing, shrinking, and basis',
      prompt: {
        en: 'Two items sit in a 60rem row with no gaps, margins, padding or borders, and neither hits a minimum-size constraint. Their `flex-basis` values are 10rem and 20rem, and both have `flex-grow: 1`. What are their final widths?',
        da: 'To elementer ligger i en række på 60rem uden gap, margin, padding eller kanter, og ingen af dem rammer en minimumsstørrelse. Deres `flex-basis` er 10rem og 20rem, og begge har `flex-grow: 1`. Hvad bliver deres endelige bredder?',
      },
      options: [
        { en: '25rem and 35rem', da: '25rem og 35rem' },
        { en: '30rem and 30rem', da: '30rem og 30rem' },
        { en: '20rem and 40rem', da: '20rem og 40rem' },
        { en: '15rem and 45rem', da: '15rem og 45rem' },
      ],
      answer: 0,
      explanation: {
        en: 'The bases use 30rem, leaving 30rem of extra space. Each grow factor gets half of that extra space, so the items become 10 + 15 = 25rem and 20 + 15 = 35rem, not equal widths.',
        da: 'Basisstørrelserne bruger 30rem og efterlader 30rem fri plads. Hver grow-faktor får halvdelen af den frie plads, så elementerne bliver 10 + 15 = 25rem og 20 + 15 = 35rem, ikke lige brede.',
      },
    }),
    b.match({
      slug: 'flex-shorthands',
      section: 'Growing, shrinking, and basis',
      prompt: {
        en: 'Match each shorthand to its expansion and behaviour.',
        da: 'Match hver shorthand med dens udvidelse og opførsel.',
      },
      pairs: [
        [
          { code: 'flex: initial' },
          { en: '`0 1 auto`: can shrink but does not grow', da: '`0 1 auto`: kan krympe, men vokser ikke' },
        ],
        [
          { code: 'flex: auto' },
          { en: '`1 1 auto`: grows and shrinks from an automatic basis', da: '`1 1 auto`: vokser og krymper ud fra en automatisk basis' },
        ],
        [
          { code: 'flex: none' },
          { en: '`0 0 auto`: neither grows nor shrinks', da: '`0 0 auto`: hverken vokser eller krymper' },
        ],
        [
          { code: 'flex: 1' },
          { en: 'Usually `1 1 0%`: shares space from a zero basis', da: 'Normalt `1 1 0%`: deler plads ud fra en basis på nul' },
        ],
      ],
      explanation: {
        en: '`initial` is the default that only shrinks, `auto` grows from the item’s natural size, `none` is rigid, and `flex: 1` commonly becomes `1 1 0%` in browsers.',
        da: '`initial` er standarden, som kun krymper, `auto` vokser ud fra elementets naturlige størrelse, `none` er stiv, og `flex: 1` bliver almindeligvis `1 1 0%` i browsere.',
      },
    }),
    b.single({
      slug: 'auto-basis-source',
      section: 'Growing, shrinking, and basis',
      prompt: {
        en: 'In a row, an item has `flex-basis: auto`. Where does its base main size come from?',
        da: 'I en række har et element `flex-basis: auto`. Hvor kommer dets basisstørrelse på hovedaksen fra?',
      },
      options: [
        {
          en: 'From `width` when it is set; otherwise from content sizing',
          da: 'Fra `width`, når den er sat; ellers fra indholdets størrelse',
        },
        { en: 'Always from the content, even when `width` is set', da: 'Altid fra indholdet, også når `width` er sat' },
        { en: 'Always from a size of zero', da: 'Altid fra en størrelse på nul' },
        { en: 'Always from the containing block’s full width', da: 'Altid fra containing blockets fulde bredde' },
      ],
      answer: 0,
      explanation: {
        en: 'An `auto` basis consults the main-size property, such as `width` in a row. If that is also `auto`, the item is sized by its content.',
        da: 'En `auto`-basis læser hovedstørrelsens egenskab, fx `width` i en række. Er den også `auto`, bliver elementet dimensioneret efter sit indhold.',
      },
    }),

    // Minimum size and long content
    { ...b.typed({
      slug: 'shrink-below-title',
      section: 'Minimum size and long content',
      prompt: {
        en: 'Write the declaration that lets this row item become narrower than its long unbroken title, so the ellipsis can appear.',
        da: 'Skriv deklarationen, der lader dette rækkeelement blive smallere end sin lange, ubrydelige titel, så ellipsen kan vises.',
      },
      code: '.title {\n    flex: 1;\n{{answer}}\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}',
      expected: 'min-width: 0;',
      alternatives: ['min-width: 0', 'min-width: 0px;', 'min-width: 0px'],
      language: 'css',
      explanation: {
        en: 'Because `overflow: hidden` is on the flex item itself, its automatic minimum width is already zero, so `min-width: 0` is redundant here. When the title sits inside the flex item, the outer item needs `min-width: 0` to let the inner title truncate.',
        da: 'Fordi `overflow: hidden` står på selve flex-elementet, er dets automatiske minimumsbredde allerede nul, så `min-width: 0` er overflødigt her. Når titlen ligger inde i flex-elementet, har det ydre element brug for `min-width: 0` for at lade den indre titel forkorte.',
      },
    }), retired: true },
    b.typed({
      slug: 'shrink-outer-item-below-title',
      section: 'Minimum size and long content',
      prompt: {
        en: 'In this Flexbox row, card is the flex item and title is its child. Fill in the min-width value that removes the automatic minimum so the long title can show an ellipsis. Use a unitless value.',
        da: 'I denne Flexbox-række er card flex-elementet, og title er dets barn. Udfyld min-width med et tal uden enhed, så den automatiske minimumsbredde fjernes, og den lange titel kan vises med udeladelsesprikker.',
      },
      code: '.row { display: flex; width: 10rem; }\n.card {\n    flex: 1;\n    min-width: {{answer}};\n}\n.card > .title {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}',
      expected: '0',
      language: 'css',
      explanation: {
        en: 'Set min-width to 0 on the flex item so it can shrink below the width of its child. The title’s own overflow and text rules then display the ellipsis.',
        da: 'Sæt min-width til 0 på flex-elementet, så det kan blive smallere end sit barn. Titlens egne regler for overløb og tekst viser derefter udeladelsesprikkerne.',
      },
    }),
    b.single({
      slug: 'min-height-column',
      section: 'Minimum size and long content',
      prompt: {
        en: 'A flex item in a column must be allowed to shrink below its tall content, just as `min-width: 0` does for a row. Which declaration fits?',
        da: 'Et flex-element i en kolonne skal kunne krympe under sit høje indhold, ligesom `min-width: 0` gør for en række. Hvilken deklaration passer?',
      },
      options: [
        { en: 'min-height: 0', da: 'min-height: 0' },
        { en: 'max-height: 0', da: 'max-height: 0' },
        { en: 'height: auto', da: 'height: auto' },
        { en: 'flex-shrink: 0', da: 'flex-shrink: 0' },
      ],
      answer: 0,
      explanation: {
        en: 'In a column the main axis is vertical, so the automatic minimum applies to height. `min-height: 0` removes it; `flex-shrink: 0` would prevent shrinking altogether.',
        da: 'I en kolonne er hovedaksen lodret, så det automatiske minimum gælder højden. `min-height: 0` fjerner det; `flex-shrink: 0` ville forhindre krympning helt.',
      },
    }),
    { ...b.bug({
      slug: 'ellipsis-min-width-auto',
      section: 'Minimum size and long content',
      prompt: {
        en: 'The long title keeps pushing the row wider instead of showing an ellipsis. Mark the line with the bug.',
        da: 'Den lange titel bliver ved med at gøre rækken bredere i stedet for at vise en ellipse. Markér linjen med fejlen.',
      },
      code: '.title {\n    flex: 1;\n    min-width: auto;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}',
      line: 3,
      language: 'css',
      explanation: {
        en: 'The stored key for this item points to line 3, but `min-width: auto` is valid here: because `overflow: hidden` is on the flex item itself, the automatic minimum already allows it to shrink below the content width. Saved attempts keep their original score.',
        da: 'Det gemte facit for dette spørgsmål peger på linje 3, men `min-width: auto` er gyldig her: fordi `overflow: hidden` står på selve flex-elementet, tillader det automatiske minimum allerede, at det bliver smallere end indholdets bredde. Gemte forsøg beholder deres oprindelige score.',
      },
    }), retired: true },
    b.bug({
      slug: 'ellipsis-outer-minimum-width',
      section: 'Minimum size and long content',
      prompt: {
        en: 'The flex item stays as wide as its long title, so the title never truncates. Which line keeps the item’s automatic minimum width?',
        da: 'Flex-elementet forbliver lige så bredt som sin lange titel, så titlen aldrig forkortes. Hvilken linje bevarer elementets automatiske minimumsbredde?',
      },
      code: '.row { display: flex; width: 10rem; }\n.card {\n    flex: 1;\n    min-width: auto;\n}\n.card > .title {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}',
      line: 4,
      language: 'css',
      explanation: {
        en: 'min-width: auto lets the title set the flex item’s automatic minimum. Set min-width: 0 on the flex item to allow its child to truncate.',
        da: 'Med min-width: auto bestemmer titlen flex-elementets automatiske minimumsbredde. Sæt min-width: 0 på flex-elementet, så titlen kan forkortes.',
      },
    }),

    // Automatic margins
    b.single({
      slug: 'auto-margin-pushes-account',
      section: 'Automatic margins',
      prompt: {
        en: 'In a left-to-right row with free space, what does this declaration do to `.account`?',
        da: 'I en venstre-til-højre-række med fri plads, hvad gør denne deklaration ved `.account`?',
      },
      code: '.toolbar .account {\n    margin-inline-start: auto;\n}',
      language: 'css',
      options: [
        {
          en: 'It absorbs the free space before the item, pushing `.account` towards the right-hand end.',
          da: 'Den optager den frie plads før elementet og skubber `.account` mod højre ende.',
        },
        {
          en: 'It centres `.account` between the other toolbar items.',
          da: 'Den centrerer `.account` mellem de andre elementer i værktøjslinjen.',
        },
        {
          en: 'It adds the same padding to both sides of `.account`.',
          da: 'Den tilføjer samme padding på begge sider af `.account`.',
        },
        {
          en: 'It has no effect unless the container also uses `justify-content: space-between`.',
          da: 'Den har ingen effekt, medmindre containeren også bruger `justify-content: space-between`.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An automatic main-axis margin eats the free space before `justify-content` would distribute it. In this row it pushes the account to the end.',
        da: 'En automatisk margin på hovedaksen spiser den fri plads, før `justify-content` ville fordele den. I denne række skubber den kontoen til slutningen.',
      },
    }),
    b.single({
      slug: 'auto-margin-before-justify',
      section: 'Automatic margins',
      prompt: {
        en: 'A flex row has `justify-content: center` and free space. Only the last item has `margin-inline-start: auto`. Which rule determines where that item sits?',
        da: 'En flex-række har `justify-content: center` og ledig plads. Kun det sidste element har `margin-inline-start: auto`. Hvilken regel afgør, hvor det ender?',
      },
      options: [
        {
          en: 'The automatic margin absorbs the free space first, so the item is pushed to the end.',
          da: 'Den automatiske margin optager den frie plads først, så elementet skubbes til slutningen.',
        },
        {
          en: '`justify-content` wins, so everything is centred and the margin is ignored.',
          da: '`justify-content` vinder, så alt centreres, og marginen ignoreres.',
        },
        {
          en: 'The free space is split equally between the margin and `justify-content`.',
          da: 'Den frie plads deles ligeligt mellem marginen og `justify-content`.',
        },
        {
          en: 'The two declarations make the item’s width collapse to zero.',
          da: 'De to deklarationer får elementets bredde til at kollapse til nul.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Automatic margins take available space before `justify-content` distributes it. The item therefore moves to the end instead of staying centred.',
        da: 'Automatiske marginer tager den tilgængelige plads, før `justify-content` fordeler den. Elementet flytter derfor til slutningen i stedet for at forblive centreret.',
      },
    }),
    b.typed({
      slug: 'account-auto-margin',
      section: 'Automatic margins',
      prompt: {
        en: '`.account` is the last item in a left-to-right flex toolbar with free space. Write the logical margin declaration on `.account` that absorbs the space before it.',
        da: '`.account` er det sidste element på en flex-værktøjslinje fra venstre mod højre med ledig plads. Skriv den logiske margin-deklaration på `.account`, som bruger pladsen foran det.',
      },
      code: '.toolbar .account {\n{{answer}}\n}',
      expected: 'margin-inline-start: auto;',
      alternatives: ['margin-inline-start: auto'],
      language: 'css',
      explanation: {
        en: 'An automatic start margin absorbs the free space and pushes the account to the end. `margin-left` works in a left-to-right row, but the logical property follows the writing direction.',
        da: 'En automatisk startmargin optager den frie plads og skubber kontoen til slutningen. `margin-left` virker i en venstre-til-højre-række, men den logiske egenskab følger skriveretningen.',
      },
    }),

    // Visual order
    b.single({
      slug: 'order-negative',
      section: 'Visual order',
      prompt: {
        en: 'What does this declaration do to `.featured`?',
        da: 'Hvad gør denne deklaration ved `.featured`?',
      },
      code: '.featured {\n    order: -1;\n}',
      language: 'css',
      options: [
        {
          en: 'It appears before items with the default order, while DOM and keyboard order stay unchanged.',
          da: 'Det vises før elementer med standardrækkefølgen, mens DOM- og tastaturrækkefølgen er uændret.',
        },
        {
          en: 'It moves to the first position in the DOM as well.',
          da: 'Det flytter også til den første position i DOM’en.',
        },
        {
          en: 'It is removed from the flex line and placed above the container.',
          da: 'Det fjernes fra flex-linjen og placeres over containeren.',
        },
        {
          en: 'It only works when the container uses `flex-direction: column`.',
          da: 'Det virker kun, når containeren bruger `flex-direction: column`.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Lower `order` values are painted first, but `order` changes only the visual arrangement. The DOM, reading order and keyboard order are untouched.',
        da: 'Lavere `order`-værdier vises først, men `order` ændrer kun den visuelle placering. DOM, læserækkefølge og tastaturrækkefølge er urørte.',
      },
    }),
    { ...b.matrix({
      slug: 'order-facts',
      section: 'Visual order',
      prompt: {
        en: 'Is each statement about `order` true or false?',
        da: 'Er hvert udsagn om `order` sandt eller falsk?',
      },
      rows: [
        [{ en: 'The default `order` value is 0.', da: 'Standardværdien for `order` er 0.' }, 0],
        [{ en: 'Items with lower values appear first.', da: 'Elementer med lavere værdier vises først.' }, 0],
        [{ en: 'Items with equal values keep their source order.', da: 'Elementer med lige store værdier beholder deres kildeorden.' }, 0],
        [
          {
            en: '`order` also changes the order in which keyboard focus moves through the items.',
            da: '`order` ændrer også den rækkefølge, tastaturfokus bevæger sig gennem elementerne i.',
          },
          1,
        ],
      ],
      explanation: {
        en: '`order` sorts the visual boxes only. Focus and screen-reader reading follow the DOM, so meaningful order belongs in the HTML.',
        da: '`order` sorterer kun de visuelle bokse. Fokus og skærmlæserens læsning følger DOM’en, så meningsfuld rækkefølge hører i HTML’en.',
      },
    }), retired: true },

    b.matrix({
      slug: 'order-facts.v2',
      section: 'Visual order',
      prompt: {
        en: 'A navigation lists One, Two and Three in that source order. Two has `order: -1`, and the container uses `display: flex`. Classify each statement about the result.',
        da: 'En navigation viser One, Two og Three i den rækkefølge i kilden. Two har `order: -1`, og containeren bruger `display: flex`. Klassificér hvert udsagn om resultatet.',
      },
      rows: [
        [{ en: 'Two is painted before One.', da: 'Two tegnes før One.' }, 0],
        [{ en: 'The DOM order remains One, Two, Three.', da: 'DOM-rækkefølgen forbliver One, Two, Three.' }, 0],
        [{ en: 'Keyboard focus still moves One, Two, Three.', da: 'Tastaturfokus bevæger sig stadig One, Two, Three.' }, 0],
        [{ en: '`order` changes the source order.', da: '`order` ændrer kildeordenen.' }, 1],
      ],
      explanation: {
        en: '`order: -1` moves Two before the default `0` items only in painting order. The DOM and source order stay One, Two, Three, and keyboard focus follows that DOM order. `order` is a visual rearrangement, not a source rewrite.',
        da: '`order: -1` flytter Two før elementerne med standardværdien `0`, men kun i tegnerækkefølgen. DOM- og kildeordenen forbliver One, Two, Three, og tastaturfokus følger den DOM-rækkefølge. `order` er en visuel omarrangering, ikke en ændring af kilden.',
      },
    }),
    b.single({
      slug: 'order-breaks-reading-order',
      section: 'Visual order',
      prompt: {
        en: 'A form has “Continue” last in the HTML, but `order: -1` places it first visually. What is the problem?',
        da: 'En formular har “Fortsæt” sidst i HTML’en, men `order: -1` placerer den først visuelt. Hvad er problemet?',
      },
      options: [
        {
          en: 'Visual order and DOM order now differ, so keyboard and screen-reader users meet the button last; reorder the HTML instead.',
          da: 'Visuel rækkefølge og DOM-rækkefølge er nu forskellige, så tastatur- og skærmlæserbrugere møder knappen sidst; omarrangér i stedet HTML’en.',
        },
        {
          en: '`order` is invalid on form controls and is ignored by browsers.',
          da: '`order` er ugyldig på formularfelter og ignoreres af browsere.',
        },
        {
          en: 'The button needs a higher `z-index` to become clickable.',
          da: 'Knappen skal have en højere `z-index` for at blive klikbar.',
        },
        {
          en: 'The trick only works when the form is a grid container.',
          da: 'Tricket virker kun, når formularen er en grid-container.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`order` changes only painting, not DOM or focus order. When order carries meaning, put it in the HTML so every user encounters the same sequence.',
        da: '`order` ændrer kun den visuelle tegning, ikke DOM- eller fokusorden. Når rækkefølgen betyder noget, skal den stå i HTML’en, så alle brugere møder samme sekvens.',
      },
    }),
  ],
};
