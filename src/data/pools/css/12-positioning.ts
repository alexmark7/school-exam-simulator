import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.12-positioning';
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // static
    b.single({
      slug: 'static-offsets-ignored',
      section: '`static`',
      prompt: {
        en: 'The `.label` element uses the rule below. Where does it appear, and what happens to the space it occupies?',
        da: 'Elementet `.label` bruger reglen nedenfor. Hvor vises det, og hvad sker der med den plads, det optager?',
      },
      code: '.label {\n    position: static;\n    top: 2rem;\n    left: 3rem;\n}',
      language: 'css',
      options: [
        {
          en: 'In its normal flow position; the offsets do nothing and the space is unchanged.',
          da: 'På sin normale plads i flowet; forskydningerne gør intet, og pladsen er uændret.',
        },
        {
          en: 'Two rem lower and three rem right of its normal position, with the original space kept.',
          da: 'To rem længere nede og tre rem til højre for sin normale plads, med den oprindelige plads bevaret.',
        },
        {
          en: 'Two rem lower and three rem right, with the original space removed.',
          da: 'To rem længere nede og tre rem til højre, med den oprindelige plads fjernet.',
        },
        {
          en: 'At the top-left corner of the nearest positioned ancestor.',
          da: 'I øverste venstre hjørne af den nærmeste positionerede forfader.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`static` is the default. Offsets such as `top` and `left` do not apply, so `.label` stays exactly where normal flow puts it and keeps its original space.',
        da: '`static` er standarden. Forskydninger som `top` og `left` gælder ikke, så `.label` bliver præcis, hvor normalflowet placerer den, og beholder sin oprindelige plads.',
      },
    }),
    { ...b.matrix({
      slug: 'static-z-index',
      section: '`static`',
      prompt: {
        en: 'Is each statement about static boxes true or false?',
        da: 'Er hvert udsagn om statiske bokse sandt eller falsk?',
      },
      rows: [
        [{ en: 'A static box can be moved with `top` and `left`.', da: 'En statisk boks kan flyttes med `top` og `left`.' }, 1],
        [{ en: '`z-index` normally has no effect on a static box.', da: '`z-index` har normalt ingen effekt på en statisk boks.' }, 0],
        [
          {
            en: 'A static box that is a flex or grid item can still use `z-index`.',
            da: 'En statisk boks, der er flex- eller grid-element, kan stadig bruge `z-index`.',
          },
          0,
        ],
        [
          {
            en: 'Static boxes are left out of painting order unless they have a `z-index`.',
            da: 'Statiske bokse udelades af painting order, medmindre de har en `z-index`.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Static boxes ignore offsets and normally ignore `z-index`, but flex and grid items are exceptions. They still take part in painting order.',
        da: 'Statiske bokse ignorerer forskydninger og normalt også `z-index`, men flex- og grid-elementer er undtagelser. De indgår stadig i painting order.',
      },
    }), retired: true },

    b.matrix({
      slug: 'static-z-index.v2',
      section: '`static`',
      prompt: {
        en: 'A page uses `.box { position: static; z-index: 10; }`, `.row { display: flex; }` and `.card { position: static; z-index: 5; }`; `.card` is a child of `.row`. Classify each statement about stacking and painting.',
        da: 'En side bruger `.box { position: static; z-index: 10; }`, `.row { display: flex; }` og `.card { position: static; z-index: 5; }`; `.card` er et barn af `.row`. Klassificér hvert udsagn om stacking og painting.',
      },
      rows: [
        [{ en: '`z-index: 10` on `.box` does not raise it above a positioned sibling.', da: '`z-index: 10` på `.box` hæver den ikke over en positioneret søskende.' }, 0],
        [{ en: '`.card` is a flex item, so its `z-index: 5` participates in stacking.', da: '`.card` er et flex-element, så dens `z-index: 5` deltager i stacking.' }, 0],
        [{ en: 'Static boxes still participate in painting order.', da: 'Statiske bokse deltager stadig i painting order.' }, 0],
        [{ en: 'A static box is removed from painting order unless it has `z-index`.', da: 'En statisk boks fjernes fra painting order, medmindre den har `z-index`.' }, 1],
      ],
      explanation: {
        en: '`.box` is an ordinary static box, not a flex or grid item, so `z-index: 10` has no stacking effect. `.card` is a flex item, which is an exception: `z-index` works without positioning. Static boxes are still painted in normal flow order; they are not removed from painting.',
        da: '`.box` er en almindelig statisk boks, ikke et flex- eller grid-element, så `z-index: 10` har ingen stacking-effekt. `.card` er et flex-element, hvilket er en undtagelse: `z-index` virker uden positionering. Statiske bokse tegnes stadig i normalflowets rækkefølge; de fjernes ikke fra painting.',
      },
    }),

    // relative
    b.single({
      slug: 'relative-neighbours',
      section: '`relative`',
      prompt: {
        en: '`.label` is moved two rem down and one rem right by the rule below. What happens to the sibling boxes that follow it?',
        da: '`.label` flyttes to rem ned og én rem til højre af reglen nedenfor. Hvad sker der med de søskendebokse, der følger efter den?',
      },
      code: '.label {\n    position: relative;\n    top: 2rem;\n    left: 1rem;\n}',
      language: 'css',
      options: [
        {
          en: 'They stay where normal flow put them; the label keeps its original space and may overlap them.',
          da: 'De bliver, hvor normalflowet placerede dem; labelen beholder sin oprindelige plads og kan overlappe dem.',
        },
        {
          en: 'They move down two rem and one rem right, following the label.',
          da: 'De flytter to rem ned og én rem til højre og følger labelen.',
        },
        {
          en: 'They move up two rem to close the gap the label left behind.',
          da: 'De flytter to rem op for at lukke hullet, som labelen efterlod.',
        },
        {
          en: 'They leave normal flow because the label became a positioned box.',
          da: 'De forlader normalflowet, fordi labelen blev en positioneret boks.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A relatively positioned box keeps its place in flow, and its offsets move only the painted box. The following siblings stay where normal flow put them, so `.label` can overlap them.',
        da: 'En relativt positioneret boks beholder sin plads i flowet, og forskydningerne flytter kun den tegnede boks. De følgende søskende bliver, hvor normalflowet placerede dem, så `.label` kan overlappe dem.',
      },
    }),
    b.single({
      slug: 'relative-containing-block',
      section: '`relative`',
      prompt: {
        en: 'Why add `position: relative` to `.card` when the badge inside is absolutely positioned?',
        da: 'Hvorfor tilføje `position: relative` til `.card`, når badge-elementet indeni er absolut positioneret?',
      },
      code: '.card {\n    position: relative;\n}\n\n.badge {\n    position: absolute;\n    top: 0.5rem;\n    right: 0.5rem;\n}',
      language: 'css',
      options: [
        {
          en: 'It makes the card the badge’s containing block, so the badge is placed against the card.',
          da: 'Den gør kortet til badge-elementets containing block, så badge-elementet placeres i forhold til kortet.',
        },
        {
          en: 'It moves the badge out of the card’s flow.',
          da: 'Den flytter badge-elementet ud af kortets flow.',
        },
        {
          en: 'It gives the card a stacking context that the badge needs in order to be visible.',
          da: 'Den giver kortet en stacking context, som badge-elementet har brug for for at være synligt.',
        },
        {
          en: 'It prevents the badge from overlapping the card’s text.',
          da: 'Den forhindrer badge-elementet i at overlappe kortets tekst.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An absolutely positioned box is placed against the nearest ancestor that establishes its containing block. Here `position: relative` on the card supplies that ancestor without moving the card itself; a transformed ancestor can take precedence elsewhere.',
        da: 'En absolut positioneret boks placeres i forhold til den nærmeste forfader, der etablerer dens containing block. Her giver `position: relative` på kortet den forfader uden at flytte kortet selv; en transformeret forfader kan have forrang andre steder.',
      },
    }),
    b.typed({
      slug: 'move-label-down',
      section: '`relative`',
      prompt: {
        en: 'Write a top declaration that moves this relatively positioned label 0.5rem down from its normal position.',
        da: 'Skriv en top-deklaration, der flytter denne relativt positionerede label 0.5rem ned fra sin normale plads.',
      },
      code: '.label {\n    position: relative;\n    left: 1rem;\n{{answer}}\n}',
      expected: 'top: 0.5rem;',
      alternatives: ['top: 0.5rem', 'top: .5rem;', 'top: .5rem'],
      language: 'css',
      explanation: {
        en: 'For a relative box, a positive `top` moves the painted box downward from its normal position. It does not add layout space for the neighbours.',
        da: 'For en relativ boks flytter en positiv `top` den tegnede boks ned fra dens normale plads. Den tilføjer ikke layoutplads til naboerne.',
      },
    }),

    // absolute and containing blocks
    b.single({
      slug: 'absolute-out-of-flow',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'An overlay uses `position: absolute; inset: 0`. How do its siblings and parent treat it?',
        da: 'Et overlay bruger `position: absolute; inset: 0`. Hvordan behandler dets søskende og forælder det?',
      },
      code: '.card {\n    position: relative;\n}\n\n.card__overlay {\n    position: absolute;\n    inset: 0;\n}',
      language: 'css',
      options: [
        {
          en: 'It leaves normal flow; siblings do not reserve a place for it and it can cover them.',
          da: 'Det forlader normalflowet; søskende reserverer ikke plads til det, og det kan dække dem.',
        },
        {
          en: 'It stays in flow but is painted last, on top of its siblings.',
          da: 'Det bliver i flowet, men tegnes sidst, oven på sine søskende.',
        },
        {
          en: 'It stays in flow and takes up the full card height, pushing siblings down.',
          da: 'Det bliver i flowet og optager kortets fulde højde, så søskende skubbes ned.',
        },
        {
          en: 'It is removed from the DOM and rendered as a background.',
          da: 'Det fjernes fra DOM’en og gengives som en baggrund.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An absolutely positioned box is taken out of normal flow, so siblings lay out as if it were not there. `inset: 0` stretches it over the card.',
        da: 'En absolut positioneret boks tages ud af normalflowet, så søskende lægger sig, som om den ikke var der. `inset: 0` strækker den over kortet.',
      },
    }),
    b.single({
      slug: 'nearest-positioned-ancestor',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'Both `.panel` and `.card` have `position: relative`. `.badge` is absolutely positioned inside `.card`. Which box is its containing block?',
        da: 'Både `.panel` og `.card` har `position: relative`. `.badge` er absolut positioneret inde i `.card`. Hvilken boks er dens containing block?',
      },
      code: '<div class="panel">\n    <div class="card">\n        <span class="badge">New</span>\n    </div>\n</div>',
      language: 'html',
      options: [
        { en: '`.card`, the nearest positioned ancestor', da: '`.card`, den nærmeste positionerede forfader' },
        { en: '`.panel`, the outermost positioned ancestor', da: '`.panel`, den yderste positionerede forfader' },
        { en: 'The initial containing block, because `.badge` has no positioned parent with a transform', da: 'Det initiale containing block, fordi `.badge` ikke har en positioneret forælder med transform' },
        { en: '`<body>`, because it contains every element on the page', da: '`<body>`, fordi den indeholder alle elementer på siden' },
      ],
      answer: 0,
      explanation: {
        en: 'The badge uses `.card` as its containing block. Both ancestors establish one through position: relative, but `.card` is closer to the badge.',
        da: 'Mærket bruger `.card` som containing block. Begge forfædre etablerer et containing block med position: relative, men `.card` er tættest på mærket.',
      },
    }),
    { ...b.single({
      slug: 'padding-box-reference',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'A positioned block ancestor has `padding: 2rem`. Which box do its absolutely positioned children use as the percentage reference?',
        da: 'En positioneret blokforfader har `padding: 2rem`. Hvilken boks bruger dens absolut positionerede børn som reference for procenter?',
      },
      options: [
        { en: 'The padding box', da: 'Padding-boksen' },
        { en: 'The content box', da: 'Indholdsboksen' },
        { en: 'The border box plus the margins', da: 'Border-boksen plus marginerne' },
        { en: 'The viewport', da: 'Viewporten' },
      ],
      answer: 0,
      explanation: {
        en: 'For a block ancestor the containing block is formed by its padding box, so padding is included in the reference. The content box would exclude the padding.',
        da: 'For en blokforfader dannes containing blocket af dens padding-boks, så padding er med i referencen. Indholdsboksen ville udelukke padding.',
      },
    }), retired: true },

    b.single({
      slug: 'padding-box-reference.v2',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'The card’s padding box is 20rem wide. The badge is absolutely positioned with `right: 10%`. From which box is the 10% measured, and how far is the badge’s right edge from that box’s right edge?',
        da: 'Kortets padding-boks er 20rem bred. Badge-elementet er absolut positioneret med `right: 10%`. Fra hvilken boks måles de 10%, og hvor langt er badge-elementets højre kant fra den boks’ højre kant?',
      },
      code: '.card {\n    position: relative;\n    padding: 2rem;\n}\n.badge {\n    position: absolute;\n    top: 0;\n    right: 10%;\n}',
      language: 'css',
      options: [
        { en: 'The padding box; 2rem inside its right edge.', da: 'Padding-boksen; 2rem inden for dens højre kant.' },
        { en: 'The content box; 1.6rem inside its right edge.', da: 'Indholdsboksen; 1,6rem inden for dens højre kant.' },
        { en: 'The viewport; 10% of the viewport width from the viewport edge.', da: 'Viewporten; 10% af viewportens bredde fra viewportens kant.' },
        { en: 'The badge’s own box; 10% of the badge width from its own right edge.', da: 'Badge-elementets egen boks; 10% af badge-bredden fra dens egen højre kant.' },
      ],
      answer: 0,
      explanation: {
        en: 'For an absolutely positioned child of a block ancestor, the containing block is the ancestor’s padding box. 10% of the 20rem padding box is 2rem, measured inward from the padding-box right edge; the 2rem padding is part of that reference, not subtracted from it.',
        da: 'For et absolut positioneret barn af en blokforfader er containing blocket forfaderens padding-boks. 10% af padding-boksen på 20rem er 2rem, målt indad fra padding-boksens højre kant; paddingen på 2rem er en del af referencen og trækkes ikke fra.',
      },
    }),
    { ...b.single({
      slug: 'no-positioned-ancestor',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'No ancestor of an absolutely positioned box is positioned or establishes a containing block. What does the box use?',
        da: 'Ingen forfader til en absolut positioneret boks er positioneret eller etablerer et containing block. Hvad bruger boksen?',
      },
      options: [
        {
          en: 'The initial containing block: a viewport-sized block at the document origin that scrolls with the page.',
          da: 'Det initiale containing block: en boks på viewportens størrelse ved dokumentets oprindelse, som ruller med siden.',
        },
        {
          en: 'The fixed viewport, so the box stays still while the page scrolls.',
          da: 'Den faste viewport, så boksen står stille, mens siden ruller.',
        },
        {
          en: 'Its nearest block-level sibling.',
          da: 'Sit nærmeste blokniveau-søskende.',
        },
        {
          en: 'Nothing; the box is not rendered until a positioned ancestor exists.',
          da: 'Ingenting; boksen vises ikke, før en positioneret forfader findes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Without a containing block ancestor, the box uses the initial containing block, which scrolls with the document. That differs from `fixed`, which normally tracks the viewport.',
        da: 'Uden en forfader som containing block bruger boksen det initiale containing block, som ruller med dokumentet. Det adskiller sig fra `fixed`, der normalt følger viewporten.',
      },
    }), retired: true },

    b.single({
      slug: 'no-positioned-ancestor.v2',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'In the markup below, no ancestor of `.badge` is positioned or establishes a containing block. Where is the badge placed, and how does it scroll?',
        da: 'I markupen nedenfor er ingen forfader til `.badge` positioneret eller etablerer et containing block. Hvor placeres badge-elementet, og hvordan ruller det?',
      },
      code: '<body>\n    <main>\n        <span class="badge">New</span>\n    </main>\n</body>\n\n<style>\n    .badge {\n        position: absolute;\n        top: 0;\n        left: 0;\n    }\n</style>',
      language: 'html',
      options: [
        { en: 'Against the initial containing block at the document origin; it scrolls with the page.', da: 'Mod det initiale containing block ved dokumentets oprindelse; det ruller med siden.' },
        { en: 'Against the viewport, so it stays fixed while the page scrolls.', da: 'Mod viewporten, så det står stille, mens siden ruller.' },
        { en: 'Against `<main>` because it is the nearest block ancestor.', da: 'Mod `<main>`, fordi det er den nærmeste blokforfader.' },
        { en: 'Nowhere; it is not rendered until an ancestor is positioned.', da: 'Ingen steder; det vises ikke, før en forfader er positioneret.' },
      ],
      answer: 0,
      explanation: {
        en: 'With no positioned or containing-block ancestor, the box uses the initial containing block at the document origin, which scrolls with the document. That differs from `position: fixed`, which normally tracks the viewport. A plain block ancestor such as `<main>` is not a containing block for this box.',
        da: 'Uden en positioneret forfader eller en forfader, der etablerer et containing block, bruger boksen det initiale containing block ved dokumentets oprindelse, som ruller med dokumentet. Det adskiller sig fra `position: fixed`, der normalt følger viewporten. En almindelig blokforfader som `<main>` er ikke et containing block for denne boks.',
      },
    }),
    b.matrix({
      slug: 'containing-block-triggers',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'Can each property make an ancestor the containing block for an absolutely positioned child?',
        da: 'Kan hver egenskab gøre en forfader til containing block for et absolut positioneret barn?',
      },
      rows: [
        [{ en: '`position: relative`', da: '`position: relative`' }, 0],
        [{ en: '`transform: rotate(2deg)`', da: '`transform: rotate(2deg)`' }, 0],
        [{ en: '`filter: blur(2px)`', da: '`filter: blur(2px)`' }, 0],
        [{ en: '`color: red`', da: '`color: red`' }, 1],
      ],
      columns: [
        { en: 'Can establish it', da: 'Kan etablere det' },
        { en: 'Cannot establish it', da: 'Kan ikke etablere det' },
      ],
      explanation: {
        en: 'A positioned ancestor is the usual case, but transforms, filters, perspective and containment settings can also establish a containing block. A normal inherited property such as `color` cannot.',
        da: 'En positioneret forfader er det sædvanlige tilfælde, men transforms, filtre, perspective og containment-indstillinger kan også etablere et containing block. En almindelig nedarvet egenskab som `color` kan ikke.',
      },
    }),
    b.single({
      slug: 'inset-stretch-condition',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'An overlay uses `position: absolute; inset: 0` but does not fill the card; it is only about 40px tall. What is the most likely cause?',
        da: 'Et overlay bruger `position: absolute; inset: 0`, men fylder ikke kortet; det er kun cirka 40px højt. Hvad er den mest sandsynlige årsag?',
      },
      options: [
        {
          en: 'The overlay has an explicit height or a conflicting constraint, so the opposing insets are not resolved as a stretch.',
          da: 'Overlayet har en fast højde eller en modstridende begrænsning, så de modsatte insets ikke strækker det ud.',
        },
        {
          en: '`inset` only sets `top`, so the height must always be written by hand.',
          da: '`inset` sætter kun `top`, så højden skal altid skrives manuelt.',
        },
        {
          en: '`inset: 0` works only on `position: fixed` elements.',
          da: '`inset: 0` virker kun på `position: fixed`-elementer.',
        },
        {
          en: 'The card needs `overflow: hidden` before the overlay can stretch.',
          da: 'Kortet skal have `overflow: hidden`, før overlayet kan strække sig.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`inset: 0` stretches a box only when its dimensions are automatic and no other constraint conflicts. A set height keeps the box at that height.',
        da: '`inset: 0` strækker kun en boks, når dens dimensioner er automatiske, og ingen anden begrænsning er i konflikt. En fast højde holder boksen på den højde.',
      },
    }),
    b.tokens({
      slug: 'inset-shorthand',
      section: '`absolute` and containing blocks',
      prompt: {
        en: 'Complete the overlay so it is pinned to all four edges of its containing block.',
        da: 'Udfyld overlayet, så det fastgøres til alle fire kanter af sit containing block.',
      },
      code: '.card__overlay {\n    position: absolute;\n    {{inset}}: 0;\n}',
      tokens: ['inset', 'margin', 'padding', 'border'],
      answers: { inset: 0 },
      language: 'css',
      explanation: {
        en: '`inset` is the shorthand for `top`, `right`, `bottom` and `left`. With automatic dimensions, `inset: 0` stretches the box to those edges.',
        da: '`inset` er shorthand for `top`, `right`, `bottom` og `left`. Med automatiske dimensioner strækker `inset: 0` boksen ud til de kanter.',
      },
    }),

    // Percentage offsets and transforms
    b.single({
      slug: 'tooltip-centring',
      section: 'Percentage offsets and transforms',
      prompt: {
        en: 'Assume `.tooltip` is a child of `.trigger`, which has `position: relative`. Why does the tooltip end up horizontally centred above the trigger?',
        da: 'Antag, at `.tooltip` er et barn af `.trigger`, som har `position: relative`. Hvorfor ender værktøjstippet vandret centreret over udløseren?',
      },
      code: '.tooltip {\n    position: absolute;\n    bottom: calc(100% + 0.5rem);\n    left: 50%;\n    translate: -50% 0;\n}',
      language: 'css',
      options: [
        {
          en: '`left: 50%` puts its left edge at the midpoint; `translate: -50%` then shifts it back by half its own width.',
          da: '`left: 50%` sætter dens venstre kant ved midtpunktet; `translate: -50%` flytter den derefter tilbage med halvdelen af sin egen bredde.',
        },
        {
          en: 'Both percentages refer to the trigger, so the tooltip shrinks to half the trigger’s width.',
          da: 'Begge procenter refererer til udløseren, så værktøjstippet krymper til halvdelen af udløserens bredde.',
        },
        {
          en: '`translate` moves the tooltip left by half the trigger’s width, which centres it.',
          da: '`translate` flytter værktøjstippet til venstre med halvdelen af udløserens bredde, hvilket centrerer det.',
        },
        {
          en: '`bottom: calc(100% + 0.5rem)` also centres the tooltip horizontally.',
          da: '`bottom: calc(100% + 0.5rem)` centrerer også værktøjstippet vandret.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`left: 50%` puts the tooltip’s left edge halfway across the trigger. `translate` moves it back by half its own width, centring it. The `bottom` value leaves the 0.5rem gap above the trigger.',
        da: '`left: 50%` placerer værktøjstippets venstre kant midt på udløseren. `translate` flytter det en halv egen bredde tilbage, så det ligger midt over udløseren. `bottom` giver en afstand på 0.5rem over udløseren.',
      },
    }),
    { ...b.single({
      slug: 'percentage-reference-differs',
      section: 'Percentage offsets and transforms',
      prompt: {
        en: 'Percentages in CSS are property-specific. What does that mean?',
        da: 'Procenter i CSS er egenskabsspecifikke. Hvad betyder det?',
      },
      options: [
        {
          en: 'The same `50%` can refer to different boxes in `left` and in `translate`.',
          da: 'Den samme `50%` kan referere til forskellige bokse i `left` og i `translate`.',
        },
        {
          en: 'A percentage is always half of the viewport, whatever the property.',
          da: 'En procent er altid halvdelen af viewporten, uanset egenskaben.',
        },
        {
          en: 'Percentages are only valid in `left` and `right`, never in `top` and `bottom`.',
          da: 'Procenter er kun gyldige i `left` og `right`, aldrig i `top` og `bottom`.',
        },
        {
          en: 'Percentages in `top` and `bottom` are measured against the element’s font size.',
          da: 'Procenter i `top` og `bottom` måles mod elementets skriftstørrelse.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A percentage offset resolves against the containing block, whereas a translate percentage resolves against the element’s own transform reference box. The same number therefore measures different things.',
        da: 'En procentforskydning løses mod containing blocket, mens en translate-procent løses mod elementets egen transform-referenceboks. Det samme tal måler derfor forskellige ting.',
      },
    }), retired: true },

    b.single({
      slug: 'percentage-reference-differs.v2',
      section: 'Percentage offsets and transforms',
      prompt: {
        en: 'The tooltip is 8rem wide and the trigger is 20rem wide. What do the two `50%` values measure, and where does the tooltip end up?',
        da: 'Værktøjstippet er 8rem bredt, og udløseren er 20rem bred. Hvad måler de to `50%`-værdier, og hvor ender værktøjstippet?',
      },
      code: '.trigger {\n    position: relative;\n}\n.tooltip {\n    position: absolute;\n    left: 50%;\n    translate: -50% 0;\n}',
      language: 'css',
      options: [
        { en: '`left: 50%` is 10rem from the trigger’s left edge; `translate: -50%` moves 4rem left, centring the tooltip.', da: '`left: 50%` er 10rem fra udløserens venstre kant; `translate: -50%` flytter 4rem til venstre og centrerer værktøjstippet.' },
        { en: 'Both are 10rem; the tooltip’s left edge ends at the trigger’s midpoint.', da: 'Begge er 10rem; værktøjstippets venstre kant ender ved udløserens midtpunkt.' },
        { en: 'Both are 4rem; the tooltip shrinks to half its width.', da: 'Begge er 4rem; værktøjstippet krymper til halv bredde.' },
        { en: '`left: 50%` is 4rem from the tooltip’s left edge; `translate` is 10rem.', da: '`left: 50%` er 4rem fra værktøjstippets venstre kant; `translate` er 10rem.' },
      ],
      answer: 0,
      explanation: {
        en: 'A percentage offset resolves against the containing block: 50% of the 20rem trigger is 10rem. A translate percentage resolves against the element’s own box: 50% of the 8rem tooltip is 4rem, so the tooltip’s left edge moves back to 6rem and the 8rem tooltip is centred over the trigger.',
        da: 'En procentforskydning løses mod containing blocket: 50% af udløseren på 20rem er 10rem. En translate-procent løses mod elementets egen boks: 50% af værktøjstippet på 8rem er 4rem, så værktøjstippets venstre kant flyttes tilbage til 6rem, og det 8rem brede tip er centreret over udløseren.',
      },
    }),
    b.single({
      slug: 'tooltip-gap-above',
      section: 'Percentage offsets and transforms',
      prompt: {
        en: 'The tooltip is 4rem tall and its containing block is 10rem tall. Which value of `bottom` places the tooltip fully above the containing block?',
        da: 'Værktøjstippet er 4rem højt, og dets containing block er 10rem højt. Hvilken værdi af `bottom` placerer værktøjstippet helt over containing blocket?',
      },
      options: [
        { en: '100%', da: '100%' },
        { en: '0', da: '0' },
        { en: '4rem', da: '4rem' },
        { en: '50%', da: '50%' },
      ],
      answer: 0,
      explanation: {
        en: '`bottom: 100%` puts the tooltip’s bottom edge at the containing block’s top edge, so the whole tooltip sits above it. A length such as `4rem` would place it inside instead.',
        da: '`bottom: 100%` sætter værktøjstippets nederste kant ved containing blockets øverste kant, så hele tipset ligger over det. En længde som `4rem` ville placere det indeni i stedet.',
      },
    }),

    // fixed
    b.single({
      slug: 'fixed-floating-button',
      section: '`fixed`',
      prompt: {
        en: 'With no ancestor establishing a fixed-position containing block, a “back to top” button uses `position: fixed; right: 1rem; bottom: 1rem`. How does it behave while the page scrolls?',
        da: 'Når ingen forfader etablerer et containing block for fixed positionering, bruger en “til top”-knap `position: fixed; right: 1rem; bottom: 1rem`. Hvordan opfører den sig, mens siden ruller?',
      },
      options: [
        {
          en: 'It stays 1rem from the viewport’s right and bottom edges and is removed from normal flow.',
          da: 'Den bliver 1rem fra viewportens højre og nederste kant og er fjernet fra normalflowet.',
        },
        {
          en: 'It scrolls with the page, staying 1rem from the document’s corners.',
          da: 'Den ruller med siden og bliver 1rem fra dokumentets hjørner.',
        },
        {
          en: 'It stays in flow but is painted above other content.',
          da: 'Den bliver i flowet, men tegnes oven over andet indhold.',
        },
        {
          en: 'It stays fixed until the user stops scrolling, then returns to flow.',
          da: 'Den forbliver fast, indtil brugeren stopper med at rulle, og vender derefter tilbage til flowet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A fixed box is out of flow and normally positioned against the viewport, so it does not move as the document scrolls its content.',
        da: 'En fixed boks er ude af flowet og placeres normalt i forhold til viewporten, så den flytter sig ikke, når dokumentets indhold ruller.',
      },
    }),
    b.single({
      slug: 'fixed-transform-ancestor',
      section: '`fixed`',
      prompt: {
        en: 'A `.floating-button` uses `position: fixed`, yet it scrolls away with its parent instead of staying at the viewport corner. What is the likely cause?',
        da: 'En `.floating-button` bruger `position: fixed`, men ruller væk med sin forælder i stedet for at blive ved viewportens hjørne. Hvad er den sandsynlige årsag?',
      },
      options: [
        {
          en: 'An ancestor has a transform or another property that makes it the fixed box’s containing block.',
          da: 'En forfader har en transform eller en anden egenskab, der gør den til den fixed bokses containing block.',
        },
        {
          en: '`position: fixed` always follows the nearest scrolling element, so an `overflow: auto` parent is the only possible cause.',
          da: '`position: fixed` følger altid det nærmeste rullende element, så en forælder med `overflow: auto` er den eneste mulige årsag.',
        },
        {
          en: 'The button lacks a `z-index`, so the browser falls back to absolute positioning.',
          da: 'Knappen mangler `z-index`, så browseren falder tilbage til absolut positionering.',
        },
        {
          en: 'Fixed positioning only works on `<body>` and its direct children.',
          da: 'Fixed positionering virker kun på `<body>` og dens direkte børn.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A transform, filter or similar trigger on an ancestor makes that ancestor the reference for a fixed box, so the box scrolls with it. This is a common trap, not a fallback behaviour.',
        da: 'En transform, filter eller lignende udløser på en forfader gør den forfader til reference for en fixed boks, så boksen ruller med den. Det er en almindelig fælde, ikke en fallback-adfærd.',
      },
    }),
    b.single({
      slug: 'fixed-header-room',
      section: '`fixed`',
      prompt: {
        en: 'A fixed header covers the first lines of the article. What is the best fix?',
        da: 'En fast header dækker de første linjer af artiklen. Hvad er den bedste rettelse?',
      },
      options: [
        {
          en: 'Leave room for the header in the page layout, for example with padding or spacing at the top.',
          da: 'Efterlad plads til headeren i sidelayoutet, for eksempel med padding eller afstand i toppen.',
        },
        {
          en: 'Give the article `position: absolute` so it starts below the header.',
          da: 'Giv artiklen `position: absolute`, så den starter under headeren.',
        },
        {
          en: 'Set `z-index: -1` on the header so it goes behind the article.',
          da: 'Sæt `z-index: -1` på headeren, så den går bag artiklen.',
        },
        {
          en: 'Add `overflow: hidden` to the article so the header is clipped.',
          da: 'Tilføj `overflow: hidden` til artiklen, så headeren klippes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A fixed box is out of flow, so the layout must deliberately reserve its space. Grid or flex page structure is usually better than positioning every region with fixed coordinates.',
        da: 'En fixed boks er ude af flowet, så layoutet skal bevidst reservere dens plads. Grid- eller flex-sidelayout er normalt bedre end at placere hver region med faste koordinater.',
      },
    }),

    // sticky
    b.single({
      slug: 'sticky-stays-in-flow',
      section: '`sticky`',
      prompt: {
        en: 'A table of contents uses `position: sticky; top: 1rem`. What is true while the page has not scrolled past it?',
        da: 'En indholdsfortegnelse bruger `position: sticky; top: 1rem`. Hvad er sandt, mens siden ikke er rullet forbi den?',
      },
      code: '.toc {\n    position: sticky;\n    top: 1rem;\n    align-self: start;\n}',
      language: 'css',
      options: [
        {
          en: 'It remains in normal flow and occupies its usual space.',
          da: 'Den forbliver i normalflowet og optager sin sædvanlige plads.',
        },
        {
          en: 'It is removed from flow like a fixed box.',
          da: 'Den fjernes fra flowet som en fixed boks.',
        },
        {
          en: 'It occupies no space until the user scrolls.',
          da: 'Den optager ingen plads, før brugeren ruller.',
        },
        {
          en: 'It is positioned against the viewport on both axes from the start.',
          da: 'Den placeres i forhold til viewporten på begge akser fra starten.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A sticky box stays in flow and only has its position adjusted against the nearest scrollport once scrolling reaches the inset. It is not taken out of flow.',
        da: 'En sticky boks bliver i flowet og får først justeret sin position mod den nærmeste scrollport, når rulningen når inset-værdien. Den tages ikke ud af flowet.',
      },
    }),
    b.bug({
      slug: 'sticky-missing-inset',
      section: '`sticky`',
      prompt: {
        en: 'The table of contents never sticks; it simply scrolls past. Mark the line with the bug.',
        da: 'Indholdsfortegnelsen sætter sig aldrig fast; den ruller bare forbi. Markér linjen med fejlen.',
      },
      code: '.toc {\n    position: sticky;\n    top: auto;\n    align-self: start;\n}',
      line: 3,
      language: 'css',
      explanation: {
        en: 'A sticky box needs at least one non-`auto` inset on the desired axis, such as `top: 1rem`. With `top: auto` there is no threshold at which sticking begins.',
        da: 'En sticky boks skal have mindst én inset, der ikke er `auto`, på den ønskede akse, fx `top: 1rem`. Med `top: auto` findes ingen grænse, hvor fastsætningen begynder.',
      },
    }),
    b.single({
      slug: 'sticky-travel-space',
      section: '`sticky`',
      prompt: {
        en: 'A sticky item fills its parent’s full height. The parent has no extra height. What happens as the page scrolls?',
        da: 'Et sticky-element fylder sin forælders fulde højde. Forælderen har ingen ekstra højde. Hvad sker der, når siden ruller?',
      },
      options: [
        {
          en: 'It has little or no room to travel, so it barely sticks before its containing block ends.',
          da: 'Det har lille eller ingen plads at bevæge sig på, så det sætter sig næsten ikke, før dets containing block slutter.',
        },
        {
          en: 'It sticks to the viewport indefinitely, because sticky ignores its parent.',
          da: 'Det sætter sig fast til viewporten på ubestemt tid, fordi sticky ignorerer sin forælder.',
        },
        {
          en: 'It turns into a fixed box automatically once it reaches the top.',
          da: 'Det bliver automatisk til en fixed boks, når det når toppen.',
        },
        {
          en: 'It scrolls in the opposite direction to compensate.',
          da: 'Det ruller i den modsatte retning for at kompensere.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A sticky box is constrained by its containing block and needs room to move within it. An item as tall as its parent has almost no travel.',
        da: 'En sticky boks er begrænset af sit containing block og skal have plads at bevæge sig på indeni. Et element, der er lige så højt som sin forælder, har næsten ingen bevægelsesplads.',
      },
    }),
    { ...b.matrix({
      slug: 'sticky-scroll-container',
      section: '`sticky`',
      prompt: {
        en: 'Is each statement about sticky and scroll containers true or false?',
        da: 'Er hvert udsagn om sticky og scroll-containere sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'An ancestor with `overflow: auto` can become the scroll container even if it never visibly scrolls.',
            da: 'En forfader med `overflow: auto` kan blive scroll-containeren, selv om den aldrig ruller synligt.',
          },
          0,
        ],
        [
          { en: '`overflow: clip` creates a scroll container for sticky purposes.', da: '`overflow: clip` opretter en scroll-container for sticky.' },
          1,
        ],
        [
          { en: 'A sticky box always escapes its parent’s bounds and sticks to the viewport.', da: 'En sticky boks undslipper altid sin forælders grænser og sætter sig fast til viewporten.' },
          1,
        ],
        [
          { en: 'Viewport scrolling can be the reference with no extra scrolling ancestor.', da: 'Viewport-rulning kan være referencen uden en ekstra rullende forfader.' },
          0,
        ],
      ],
      explanation: {
        en: '`overflow: auto`, `scroll` and `hidden` can establish the scroll container, but `clip` does not. Sticky stays within its containing block, and the viewport works without an extra ancestor.',
        da: '`overflow: auto`, `scroll` og `hidden` kan etablere scroll-containeren, men `clip` gør det ikke. Sticky bliver inden for sit containing block, og viewporten virker uden en ekstra forfader.',
      },
    }), retired: true },

    b.matrix({
      slug: 'sticky-scroll-container.v2',
      section: '`sticky`',
      prompt: {
        en: 'A table of contents uses `position: sticky; top: 1rem;` and sits inside `.panel { height: 20rem; overflow: auto; }`. Classify each statement about its sticky behaviour.',
        da: 'En indholdsfortegnelse bruger `position: sticky; top: 1rem;` og ligger inde i `.panel { height: 20rem; overflow: auto; }`. Klassificér hvert udsagn om dens sticky-adfærd.',
      },
      rows: [
        [{ en: '`.panel` becomes the scroll container even if it never visibly scrolls.', da: '`.panel` bliver scroll-containeren, selv om den aldrig ruller synligt.' }, 0],
        [{ en: 'The sticky box is constrained by `.panel`’s bounds.', da: 'Den sticky boks er begrænset af `.panel`s grænser.' }, 0],
        [{ en: 'Changing `.panel` to `overflow: clip` would also create a scroll container.', da: 'Ændring af `.panel` til `overflow: clip` ville også oprette en scroll-container.' }, 1],
        [{ en: 'With no extra scrolling ancestor, viewport scrolling can be the reference.', da: 'Uden en ekstra rullende forfader kan viewport-rulning være referencen.' }, 0],
      ],
      explanation: {
        en: '`overflow: auto` makes `.panel` a scroll container even when it never visibly scrolls, and the sticky box stays within that container’s bounds. `overflow: clip` does not create a scroll container. If no ancestor scrolls, the viewport can be the reference.',
        da: '`overflow: auto` gør `.panel` til en scroll-container, selv når den aldrig ruller synligt, og den sticky boks bliver inden for containerens grænser. `overflow: clip` opretter ikke en scroll-container. Hvis ingen forfader ruller, kan viewporten være referencen.',
      },
    }),

    // Stacking and anchor spacing
    b.bug({
      slug: 'z-index-length',
      section: 'Stacking and anchor spacing',
      prompt: {
        en: 'The author intends this sticky header to have stack level 10, but that value is not applied. Mark the invalid declaration.',
        da: 'Forfatteren vil give denne sticky header stacking-niveau 10, men værdien anvendes ikke. Markér den ugyldige deklaration.',
      },
      code: '.site-header {\n    position: sticky;\n    top: 0;\n    z-index: 10px;\n    background-color: white;\n}',
      line: 4,
      language: 'css',
      explanation: {
        en: '`z-index` takes an integer, not a length. `10px` is invalid, so the declaration is dropped and does not give the header level 10. Sticky still creates a stacking context; its automatic level may paint below other contexts.',
        da: '`z-index` tager et heltal, ikke en længde. `10px` er ugyldigt, så deklarationen forkastes og giver ikke headeren niveau 10. Sticky opretter stadig en stacking context; dens automatiske niveau kan blive malet under andre contexts.',
      },
    }),
    b.single({
      slug: 'z-index-context-local',
      section: 'Stacking and anchor spacing',
      prompt: {
        en: 'A card sits inside a stacking context with `z-index: 1`. The card itself gets `z-index: 9999`, but it still paints below a neighbouring panel with `z-index: 2`. Why?',
        da: 'Et kort ligger inde i en stacking context med `z-index: 1`. Kortet får selv `z-index: 9999`, men tegnes stadig under et nabopanel med `z-index: 2`. Hvorfor?',
      },
      options: [
        {
          en: '`z-index` sorts only within the relevant context, and a descendant cannot escape its ancestor’s context with a larger number.',
          da: '`z-index` sorterer kun inden for den relevante context, og en efterkommer kan ikke undslippe sin forfaders context med et større tal.',
        },
        {
          en: '`z-index` only accepts values up to 10, so 9999 is clamped to 10.',
          da: '`z-index` accepterer kun værdier op til 10, så 9999 begrænses til 10.',
        },
        {
          en: 'A card cannot have a `z-index` unless it is `position: fixed`.',
          da: 'Et kort kan ikke have `z-index`, medmindre det er `position: fixed`.',
        },
        {
          en: 'The panel has a higher specificity, which overrides the card’s `z-index`.',
          da: 'Panelet har højere specificitet, hvilket tilsidesætter kortets `z-index`.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Stacking levels are compared inside one context. The card’s 9999 is used inside the parent context, whose own level of 1 competes with the panel’s 2.',
        da: 'Stacking-niveauer sammenlignes inden for én context. Kortets 9999 bruges inde i forældrenes context, hvis eget niveau 1 konkurrerer med panelets 2.',
      },
    }),
    b.single({
      slug: 'scroll-margin-anchor',
      section: 'Stacking and anchor spacing',
      prompt: {
        en: 'A 4rem-tall sticky header hides h2 headings when a fragment link jumps to them. Which declaration gives each target a 5rem scroll offset without changing the header?',
        da: 'En 4rem høj sticky header skjuler h2-overskrifter, når et fragmentlink fører til dem. Hvilken deklaration giver hvert mål en rulleafstand på 5rem uden at ændre headeren?',
      },
      code: '.site-header {\n    position: sticky;\n    top: 0;\n    z-index: 10;\n    background-color: white;\n}',
      language: 'css',
      options: [
        { en: '`h2[id] { scroll-margin-top: 5rem; }`', da: '`h2[id] { scroll-margin-top: 5rem; }`' },
        { en: '`h2[id] { margin-top: -5rem; }`', da: '`h2[id] { margin-top: -5rem; }`' },
        { en: '`h2[id] { position: fixed; top: 0; }`', da: '`h2[id] { position: fixed; top: 0; }`' },
        { en: '`h2[id] { z-index: 11; }`', da: '`h2[id] { z-index: 11; }`' },
      ],
      answer: 0,
      explanation: {
        en: '`scroll-margin-top` leaves extra room above the anchor target when the browser scrolls to it, so the sticky header no longer covers the heading.',
        da: '`scroll-margin-top` efterlader ekstra plads over ankerets mål, når browseren ruller til det, så den sticky header ikke længere dækker overskriften.',
      },
    }),
    b.match({
      slug: 'position-roles',
      section: 'Stacking and anchor spacing',
      prompt: {
        en: 'Match each `position` value to its defining behaviour.',
        da: 'Match hver `position`-værdi med dens afgørende opførsel.',
      },
      pairs: [
        [
          { code: 'static' },
          { en: 'Normal flow; offsets are ignored', da: 'Normalt flow; forskydninger ignoreres' },
        ],
        [
          { code: 'relative' },
          { en: 'Keeps its flow space; offsets move only the painted box', da: 'Beholder sin plads i flowet; forskydninger flytter kun den tegnede boks' },
        ],
        [
          { code: 'absolute' },
          { en: 'Out of flow; positioned against the nearest containing block', da: 'Ude af flowet; placeres i forhold til det nærmeste containing block' },
        ],
        [
          { code: 'fixed' },
          { en: 'Out of flow; normally anchored to the viewport while scrolling', da: 'Ude af flowet; normalt forankret til viewporten under rulning' },
        ],
        [
          { code: 'sticky' },
          { en: 'Stays in flow; sticks within its containing block at a scroll threshold', da: 'Bliver i flowet; sætter sig fast i sit containing block ved en rullegrænse' },
        ],
      ],
      explanation: {
        en: 'The values differ mainly in whether the box keeps its flow space and what it is positioned against: nothing, its normal position, a containing block, the viewport or a scrollport.',
        da: 'Værdierne adskiller sig især i, om boksen beholder sin plads i flowet, og hvad den placeres i forhold til: intet, sin normale position, et containing block, viewporten eller en scrollport.',
      },
    }),
  ],
};
