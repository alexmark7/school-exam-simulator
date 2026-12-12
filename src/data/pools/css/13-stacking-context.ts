import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.13-stacking-context';
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `z-index`
    b.single({
      slug: 'sibling-context-trap',
      section: '`z-index`',
      prompt: {
        en: '.back and .front are siblings in the same parent stacking context, and .popup sits inside .back. Which paints on top?',
        da: '.back og .front er søskende i samme forældre-stacking context, og .popup ligger inde i .back. Hvad males øverst?',
      },
      code: '.back {\n    position: relative;\n    z-index: 1;\n}\n.back .popup {\n    position: absolute;\n    z-index: 999;\n}\n.front {\n    position: relative;\n    z-index: 2;\n}',
      language: 'css',
      options: [
        {
          en: '.front — its context level 2 beats the whole .back group at level 1.',
          da: '.front — dets kontekstniveau 2 slår hele .back-gruppen på niveau 1.',
        },
        { en: '.popup — 999 is the highest z-index on the page.', da: '.popup — 999 er den højeste z-index på siden.' },
        { en: '.back — it comes first in the DOM.', da: '.back — den kommer først i DOM\'en.' },
        { en: 'They paint in DOM order, so z-index plays no role.', da: 'De males i DOM-rækkefølge, så z-index spiller ingen rolle.' },
      ],
      answer: 0,
      explanation: {
        en: 'The popup\'s 999 only orders it inside `.back`. Between siblings, the parent context compares the level 1 of `.back` with the level 2 of `.front`, so the entire `.back` group — popup included — paints below `.front`.',
        da: 'Popupens 999 bestemmer kun dens rækkefølge inde i `.back`. Mellem søskende sammenligner forælderkontekstens niveau 1 for `.back` med niveau 2 for `.front`, så hele `.back`-gruppen — også popup\'en — males under `.front`.',
      },
    }),
    b.single({
      slug: 'static-z-index-ignored',
      section: '`z-index`',
      prompt: {
        en: 'A plain div in normal flow gets `z-index: 100`. It is not positioned and is not a flex or grid item. What effect does the declaration have?',
        da: 'En almindelig div i normal flow får `z-index: 100`. Den er ikke positioneret og ikke et flex- eller grid-element. Hvilken effekt har deklarationen?',
      },
      options: [
        {
          en: 'None: a static box that is not a flex or grid item gains no stacking priority from z-index.',
          da: 'Ingen: en statisk boks, der ikke er flex- eller grid-element, får ingen stacking-prioritet af z-index.',
        },
        { en: 'It lifts the div above every positioned sibling.', da: 'Den løfter div\'en over alle positionerede søskende.' },
        { en: 'It creates a stacking context with level 100.', da: 'Den skaber en stacking context på niveau 100.' },
        { en: 'It makes the div position: relative automatically.', da: 'Den gør div\'en position: relative automatisk.' },
      ],
      answer: 0,
      explanation: {
        en: 'z-index controls stacking levels for positioned boxes and for flex or grid items. An ordinary static box gains nothing from it — not even a stacking context.',
        da: 'z-index styrer stackingsniveauer for positionerede bokse og for flex- eller grid-elementer. En almindelig statisk boks får intet ud af den — heller ikke en stacking context.',
      },
    }),
    b.matrix({
      slug: 'z-index-rules',
      section: '`z-index`',
      prompt: {
        en: 'Is each statement about z-index true or false?',
        da: 'Er hvert udsagn om z-index sandt eller falsk?',
      },
      rows: [
        [{ en: 'z-index accepts negative integers.', da: 'z-index accepterer negative heltal.' }, 0],
        [
          { en: 'z-index: auto assigns an explicit integer level.', da: 'z-index: auto tildeler et eksplicit heltalsniveau.' },
          1,
        ],
        [
          {
            en: 'Larger levels paint above smaller levels within the relevant context.',
            da: 'Større niveauer males over mindre niveauer i den relevante kontekst.',
          },
          0,
        ],
        [
          {
            en: 'Equal levels normally follow the applicable painting or source order.',
            da: 'Ens niveauer følger normalt den gældende male- eller kilderækkefølge.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Negative integers are allowed and place the box behind the zero/auto level. auto assigns no explicit level. Within one context, higher integers paint above lower ones, and ties fall back to painting or source order.',
        da: 'Negative heltal er tilladt og placerer boksen bag nul-/auto-niveauet. auto tildeler intet eksplicit niveau. Inden for én kontekst males højere heltal over lavere, og ligestillede falder tilbage på male- eller kilderækkefølgen.',
      },
    }),
    b.typed({
      slug: 'position-for-z-index',
      section: '`z-index`',
      prompt: {
        en: 'The overlay is static, so its z-index does nothing. Complete the first declaration so z-index takes effect on it.',
        da: 'Overlayet er statisk, så dets z-index gør ingenting. Udfyld den første deklaration, så z-index får effekt på det.',
      },
      code: '.overlay {\n    position: {{answer}};\n    z-index: 1;\n}',
      expected: 'absolute',
      alternatives: ['relative', 'fixed', 'sticky'],
      language: 'css',
      explanation: {
        en: 'z-index applies to positioned boxes and to flex or grid items. absolute, relative, fixed and sticky all make it count — and fixed or sticky also always creates a stacking context.',
        da: 'z-index gælder for positionerede bokse og for flex- eller grid-elementer. absolute, relative, fixed og sticky får det alle til at tælle — og fixed eller sticky skaber desuden altid en stacking context.',
      },
    }),
    b.tokens({
      slug: 'beat-sibling-level',
      section: '`z-index`',
      prompt: {
        en: 'Both elements are in the same parent stacking context. Pick the smallest available z-index value that guarantees .front paints above all of .back, regardless of source order.',
        da: 'Begge elementer er i samme overordnede stacking context. Vælg den mindste viste z-index-værdi, der placerer .front over hele .back uanset kilderækkefølgen.',
      },
      code: '.back {\n    position: relative;\n    z-index: 1;\n}\n.front {\n    position: relative;\n    z-index: {{level}};\n}',
      tokens: ['2', '999', '0', 'auto'],
      answers: { level: 0 },
      language: 'css',
      explanation: {
        en: 'Within the same parent context, .front only needs a level above .back\'s 1, so 2 is the smallest sufficient value. 999 would also paint above .back here, but it is unnecessarily large; 0 and auto would not beat level 1.',
        da: 'Inden for samme forælderkontekst behøver .front kun et niveau over .backs 1, så 2 er den mindste tilstrækkelige værdi. 999 ville også male over .back her, men den er unødvendigt stor; 0 og auto slår ikke niveau 1.',
      },
    }),

    // Creating a context
    { ...b.categorise({
      slug: 'context-creators',
      section: 'Creating a context',
      prompt: {
        en: 'Sort each declaration by whether it creates a stacking context.',
        da: 'Sortér hver deklaration efter, om den skaber en stacking context.',
      },
      categories: [
        { en: 'Creates a stacking context', da: 'Skaber en stacking context' },
        { en: 'Does not, by itself', da: 'Gør det ikke i sig selv' },
      ],
      items: [
        [{ en: 'opacity: 0.8', da: 'opacity: 0.8' }, 0],
        [{ en: 'transform: translateY(4px)', da: 'transform: translateY(4px)' }, 0],
        [{ en: 'isolation: isolate', da: 'isolation: isolate' }, 0],
        [{ en: 'position: absolute; z-index: auto', da: 'position: absolute; z-index: auto' }, 1],
        [{ en: 'position: relative; z-index: 0', da: 'position: relative; z-index: 0' }, 0],
        [{ en: 'filter: blur(2px)', da: 'filter: blur(2px)' }, 0],
        [{ en: 'mix-blend-mode: multiply', da: 'mix-blend-mode: multiply' }, 0],
        [{ en: 'position: static; z-index: 5', da: 'position: static; z-index: 5' }, 1],
      ],
      explanation: {
        en: 'A static box normally gains nothing from `z-index`, but a static flex or grid item with a non-auto `z-index` does create a stacking context. Fixed and sticky boxes also create one with `z-index: auto`.',
        da: 'En statisk boks får normalt intet ud af `z-index`, men et statisk flex- eller grid-element med en ikke-auto `z-index` danner faktisk en stacking context. Fixed- og sticky-bokse danner også en kontekst med `z-index: auto`.',
      },
    }), retired: true },
    b.categorise({
      slug: 'context-creators-position-exceptions',
      section: 'Creating a context',
      prompt: {
        en: 'Sort each declaration by whether it creates a stacking context, including positioned and static boxes.',
        da: 'Sortér hver deklaration efter, om den skaber en stacking context, også for positionerede og statiske bokse.',
      },
      categories: [
        { en: 'Creates a stacking context', da: 'Skaber en stacking context' },
        { en: 'Does not, by itself', da: 'Gør det ikke i sig selv' },
      ],
      items: [
        [{ en: 'opacity: 0.8', da: 'opacity: 0.8' }, 0],
        [{ en: 'transform: translateY(4px)', da: 'transform: translateY(4px)' }, 0],
        [{ en: 'isolation: isolate', da: 'isolation: isolate' }, 0],
        [{ en: 'position: absolute; z-index: auto', da: 'position: absolute; z-index: auto' }, 1],
        [{ en: 'position: relative; z-index: 0', da: 'position: relative; z-index: 0' }, 0],
        [{ en: 'filter: blur(2px)', da: 'filter: blur(2px)' }, 0],
        [{ en: 'mix-blend-mode: multiply', da: 'mix-blend-mode: multiply' }, 0],
        [
          {
            en: 'position: static; z-index: 5 on an ordinary block that is not a flex or grid item',
            da: 'position: static; z-index: 5 på en almindelig blok, som ikke er et flex- eller grid-element',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Relative and absolute boxes establish a stacking context with non-auto z-index; fixed and sticky boxes do so even with auto. A static box normally gains nothing from z-index, but a static flex or grid item does create a context when its z-index is non-auto. opacity below 1, transforms, filters, blend modes and isolation all create contexts.',
        da: 'Relativt og absolut positionerede bokse danner en stacking context, når z-index ikke er auto; fixed- og sticky-bokse gør det også med auto. En statisk boks får normalt intet ud af z-index, men et statisk flex- eller grid-element danner faktisk en kontekst, når dets z-index ikke er auto. Opacity under 1, transforms, filtre, blend modes og isolation skaber alle kontekster.',
      },
    }),
    b.single({
      slug: 'opacity-traps-z-index',
      section: 'Creating a context',
      prompt: {
        en: 'A drawer fades in, and `opacity: 0.999` is left on the element. Its close button inside has `position: absolute; z-index: 50`, yet later page content still paints above it. Why?',
        da: 'En drawer fader ind, og `opacity: 0.999` bliver stående på elementet. Dens lukkeknap indeni har `position: absolute; z-index: 50`, men sideindhold, der males senere, ligger stadig over den. Hvorfor?',
      },
      options: [
        {
          en: 'Opacity below 1 creates a stacking context, so the button\'s 50 only counts inside the drawer.',
          da: 'Opacity under 1 skaber en stacking context, så knappens 50 kun tæller inde i draweren.',
        },
        { en: 'z-index only works when the value is at least 100.', da: 'z-index virker kun, når værdien er mindst 100.' },
        { en: 'The button needs z-index: auto to escape the drawer.', da: 'Knappen har brug for z-index: auto for at slippe ud af draweren.' },
        {
          en: 'The button\'s z-index 50 is compared directly with the later page content.',
          da: 'Knappens z-index 50 sammenlignes direkte med det senere sideindhold.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Any opacity below 1 — even 0.999 — creates a stacking context. The drawer then competes as one group among its siblings, and the button cannot rise above that group.',
        da: 'Enhver opacity under 1 — også 0,999 — skaber en stacking context. Draweren konkurrerer derefter som én gruppe blandt sine søskende, og knappen kan ikke stige over den gruppe.',
      },
    }),
    b.single({
      slug: 'context-not-containing-block',
      section: 'Creating a context',
      prompt: {
        en: 'An unpositioned wrapper gets `opacity: 0.9` and contains an absolutely positioned child. The wrapper’s parent is relatively positioned. No other properties affect positioning. Which containing block does the child use?',
        da: 'En ikke-positioneret wrapper får `opacity: 0.9` og indeholder et absolut positioneret barn. Wrapperens forælder er relativt positioneret. Ingen andre egenskaber påvirker positioneringen. Hvilket containing block bruger barnet?',
      },
      options: [
        {
          en: 'The nearest positioned ancestor — the opacity creates a stacking context, but not a containing block.',
          da: 'Den nærmeste positionerede forfader — opacityen skaber en stacking context, men ikke en containing block.',
        },
        { en: 'The wrapper, because a stacking context is always also a containing block.', da: 'Wrapperen, fordi en stacking context altid også er en containing block.' },
        { en: 'The viewport, because opacity makes the wrapper static.', da: 'Viewporten, fordi opacity gør wrapperen statisk.' },
        {
          en: 'The nearest ancestor with a z-index, even if it is not positioned.',
          da: 'Den nærmeste forfader med en z-index, selv om den ikke er positioneret.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The child uses the relatively positioned ancestor as its containing block. Opacity groups the wrapper and its contents for painting, but does not change the child’s positioning reference.',
        da: 'Barnet bruger den relativt positionerede forfader som containing block. Opacity samler wrapperen og dens indhold, når browseren tegner dem, men ændrer ikke barnets reference for positionering.',
      },
    }),
    { ...b.match({
      slug: 'context-snippets',
      section: 'Creating a context',
      prompt: {
        en: 'Match each snippet to its effect on stacking.',
        da: 'Match hvert kodestykke med dets effekt på stacking.',
      },
      pairs: [
        [
          { code: 'position: fixed;' },
          {
            en: 'Creates a stacking context — fixed and sticky boxes always do',
            da: 'Skaber en stacking context — det gør fixed og sticky altid',
          },
        ],
        [
          { code: 'z-index: 0; /* on a relative box */' },
          {
            en: 'Creates a stacking context, unlike the auto it replaces',
            da: 'Skaber en stacking context, i modsætning til den auto, den erstatter',
          },
        ],
        [
          { code: 'isolation: isolate;' },
          {
            en: 'Creates a local context without changing the box\'s appearance',
            da: 'Skaber en lokal kontekst uden at ændre boksens udseende',
          },
        ],
        [
          { code: 'z-index: 9999; /* on a static box */' },
          { en: 'Changes nothing about the static box\'s stacking', da: 'Ændrer intet ved den statiske boks\' stacking' },
        ],
      ],
      explanation: {
        en: 'Fixed and sticky always create a context; a relative box does so with any non-auto z-index, including 0. isolation: isolate adds a context purely for stacking, and z-index does nothing on a static box.',
        da: 'Fixed og sticky skaber altid en kontekst; en relative boks gør det med enhver z-index forskellig fra auto, også 0. isolation: isolate tilføjer en kontekst udelukkende til stacking, og z-index gør ingenting på en statisk boks.',
      },
    }), retired: true },
    b.match({
      slug: 'context-snippets-position-exceptions',
      section: 'Creating a context',
      prompt: {
        en: 'Match each snippet to its effect on stacking, including static blocks.',
        da: 'Match hvert kodestykke med dets effekt på stacking, også statiske blokke.',
      },
      pairs: [
        [
          { code: 'position: fixed;' },
          {
            en: 'Creates a stacking context — fixed and sticky boxes always do',
            da: 'Skaber en stacking context — det gør fixed og sticky altid',
          },
        ],
        [
          { code: 'z-index: 0; /* on a relative box */' },
          {
            en: 'Creates a stacking context, unlike the auto it replaces',
            da: 'Skaber en stacking context, i modsætning til den auto, den erstatter',
          },
        ],
        [
          { code: 'isolation: isolate;' },
          {
            en: 'Creates a local stacking context, which can also affect blending and painting',
            da: 'Skaber en lokal stacking context, som også kan påvirke blending og tegning',
          },
        ],
        [
          {
            code: 'z-index: 9999; /* on a static block that is not a flex or grid item */',
          },
          { en: 'Changes nothing about the ordinary block\'s stacking', da: 'Ændrer intet ved den almindelige bloks stacking' },
        ],
      ],
      explanation: {
        en: 'Fixed and sticky always create a context; a relative box does so with any non-auto z-index, including 0. isolation: isolate adds a context and can change blending or painting. z-index does nothing on a static box unless the box is a flex or grid item.',
        da: 'Fixed og sticky skaber altid en kontekst; en relative boks gør det med enhver z-index forskellig fra auto, også 0. isolation: isolate tilføjer en kontekst og kan ændre blending eller tegning. z-index gør ingenting på en statisk boks, medmindre boksen er et flex- eller grid-element.',
      },
    }),

    // Painting order
    b.single({
      slug: 'negative-above-own-background',
      section: 'Painting order',
      prompt: {
        en: 'A positioned wrapper with z-index: 1 contains a positioned child with z-index: -1. Where does the child paint?',
        da: 'En positioneret wrapper med z-index: 1 indeholder et positioneret barn med z-index: -1. Hvor males barnet?',
      },
      options: [
        {
          en: 'Above the wrapper\'s own background, but below the wrapper\'s normal-flow content.',
          da: 'Over wrapperens egen baggrund, men under wrapperens indhold i normal flow.',
        },
        { en: 'Below the wrapper\'s own background, so it disappears.', da: 'Under wrapperens egen baggrund, så det forsvinder.' },
        { en: 'Above everything inside the wrapper, because negatives climb up.', da: 'Over alt inde i wrapperen, fordi negative værdier kravler opad.' },
        {
          en: 'In the parent stacking context, behind the wrapper\'s background.',
          da: 'I forælder-stacking contexten, bag wrapperens baggrund.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Inside a stacking context, negative-level descendants paint after the context element\'s own background and border but before normal-flow blocks. Without a local context, that negative child could instead sink behind other backgrounds in an ancestor context.',
        da: 'Inde i en stacking context males negative niveauer efter kontekstelementets egen baggrund og kant, men før blokke i normal flow. Uden en lokal kontekst kunne det negative barn i stedet synke bag andre baggrunde i en forælderkontekst.',
      },
    }),
    b.single({
      slug: 'float-vs-inline-content',
      section: 'Painting order',
      prompt: {
        en: 'A floated image overlaps the text of an in-flow paragraph slightly. Which paints on top within the same stacking context?',
        da: 'Et floatet billede overlapper let teksten i et afsnit i normal flow. Hvad males øverst inden for samme stacking context?',
      },
      options: [
        { en: 'The in-flow inline content — the paragraph text.', da: 'Inline-indholdet i normal flow — afsnitsteksten.' },
        { en: 'The float, because floats paint last.', da: 'Floatet, fordi floats males sidst.' },
        { en: 'Whichever comes later in the DOM.', da: 'Det, der kommer senest i DOM\'en.' },
        { en: 'They never overlap; floats reserve their space.', da: 'De overlapper aldrig; floats reserverer deres plads.' },
      ],
      answer: 0,
      explanation: {
        en: 'In the simplified order, in-flow non-positioned blocks paint first, then floats, then in-flow inline content — so the text sits above the float.',
        da: 'I den forenklede rækkefølge males blokke i normal flow først, derefter floats, derefter inline-indhold i normal flow — så teksten ligger over floatet.',
      },
    }),
    b.matrix({
      slug: 'painting-order-claims',
      section: 'Painting order',
      prompt: {
        en: 'Is each statement about painting order true or false?',
        da: 'Er hvert udsagn om malerækkefølgen sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Each nested context is painted as one group within its parent.', da: 'Hver indlejret kontekst males som én gruppe inden for sit forældreelement.' },
          0,
        ],
        [
          {
            en: 'A negative-level descendant paints below its own stacking-context element\'s background.',
            da: 'Et negativt niveau males under baggrunden på dets eget stacking context-element.',
          },
          1,
        ],
        [{ en: 'Positive-level contexts paint last.', da: 'Kontekster på positive niveauer males til sidst.' }, 0],
        [{ en: 'Floats paint above in-flow inline content.', da: 'Floats males over inline-indhold i normal flow.' }, 1],
      ],
      explanation: {
        en: 'A context paints as one group in its parent; negative levels come after the context\'s own background, and positive contexts come last. Inline content paints after floats.',
        da: 'En kontekst males som én gruppe i sit forældreelement; negative niveauer kommer efter kontekstens egen baggrund, og positive kontekster kommer til sidst. Inline-indhold males efter floats.',
      },
    }),

    // Overlapping grid items
    b.single({
      slug: 'grid-area-stack-z-index',
      section: 'Overlapping grid items',
      prompt: {
        en: 'In .media, the image and the .tags list both occupy grid area "stack". Why does `z-index: 1` lift the tags without any positioning?',
        da: 'I .media optager billedet og .tags-listen begge grid-området "stack". Hvorfor løfter `z-index: 1` taggene uden nogen positionering?',
      },
      code: '.media {\n    display: grid;\n    grid-template-areas: "stack";\n    isolation: isolate;\n}\n.media > img,\n.media > .tags {\n    grid-area: stack;\n}\n.media > .tags {\n    z-index: 1;\n}',
      language: 'css',
      options: [
        { en: 'Grid items may use z-index without being positioned.', da: 'Grid-elementer må bruge z-index uden at være positioneret.' },
        { en: 'isolation: isolate makes z-index apply to all descendants.', da: 'isolation: isolate får z-index til at gælde alle efterkommere.' },
        { en: 'The shared area merges both items into one box.', da: 'Det delte område smelter de to elementer sammen til én boks.' },
        { en: 'z-index: 1 is the default for every grid item.', da: 'z-index: 1 er standardværdien for alle grid-elementer.' },
      ],
      answer: 0,
      explanation: {
        en: 'Grid items are stacking participants, so z-index works on them without position: absolute. isolation: isolate additionally keeps the tags\' level local to .media.',
        da: 'Grid-elementer deltager i stacking, så z-index virker på dem uden position: absolute. isolation: isolate holder desuden niveauet for taggene lokalt i .media.',
      },
    }),
    // Retired: the stem referred to a pattern the item did not show; replaced by isolation-purpose.v2.
    { ...b.single({
      slug: 'isolation-purpose',
      section: 'Overlapping grid items',
      prompt: {
        en: 'Why does .media use `isolation: isolate` in the stacked-area pattern?',
        da: 'Hvorfor bruger .media `isolation: isolate` i mønsteret med det stablede område?',
      },
      options: [
        {
          en: 'It creates a local stacking context, so the tags\' level stays local instead of competing with unrelated page elements.',
          da: 'Det skaber en lokal stacking context, så niveauet for taggene forbliver lokalt i stedet for at konkurrere med urelaterede sideelementer.',
        },
        { en: 'It hides the image until the tags load.', da: 'Det skjuler billedet, indtil taggene er indlæst.' },
        { en: 'It separates the items so they can never overlap.', da: 'Det adskiller elementerne, så de aldrig kan overlappe.' },
        { en: 'It makes the grid ignore the tags\' z-index.', da: 'Det får gridet til at ignorere z-index på taggene.' },
      ],
      answer: 0,
      explanation: {
        en: '`isolation: isolate` makes `.media` a stacking context. The tags\' `z-index` sorts them within `.media`. Outside it, the browser stacks the whole `.media` group together.',
        da: '`isolation: isolate` gør `.media` til en stacking context. Taggenes `z-index` bestemmer deres rækkefølge inde i `.media`. Uden for den placerer browseren hele `.media` som én gruppe.',
      },
    }), retired: true },
    b.single({
      slug: 'isolation-purpose.v2',
      section: 'Overlapping grid items',
      prompt: {
        en: 'The image and `.tags` share the grid area `stack` in `.media`. Why is `isolation: isolate` useful on `.media`?',
        da: 'Billedet og `.tags` deler grid-området `stack` i `.media`. Hvorfor er `isolation: isolate` nyttig på `.media`?',
      },
      code: '.media {\n    display: grid;\n    grid-template-areas: "stack";\n    isolation: isolate;\n}\n.media > img,\n.media > .tags {\n    grid-area: stack;\n}\n.media > .tags {\n    z-index: 1;\n}',
      language: 'css',
      options: [
        {
          en: 'It creates a local stacking context, so the tags\' level stays local instead of competing with unrelated page elements.',
          da: 'Det skaber en lokal stacking context, så niveauet for taggene forbliver lokalt i stedet for at konkurrere med urelaterede sideelementer.',
        },
        { en: 'It hides the image until the tags load.', da: 'Det skjuler billedet, indtil taggene er indlæst.' },
        { en: 'It separates the items so they can never overlap.', da: 'Det adskiller elementerne, så de aldrig kan overlappe.' },
        { en: 'It makes the grid ignore the tags\' z-index.', da: 'Det får gridet til at ignorere z-index på taggene.' },
      ],
      answer: 0,
      explanation: {
        en: 'isolation: isolate makes .media a stacking context. The tags\' z-index is resolved inside .media, and the whole .media group is then stacked once among its siblings. It does not hide, separate or disable the items.',
        da: 'isolation: isolate gør .media til en stacking context. Taggenes z-index afgøres inde i .media, og hele .media-gruppen stables derefter én gang blandt sine søskende. Det skjuler, adskiller eller deaktiverer ikke elementerne.',
      },
    }),
    // Retired: rows 3-4 tested subgrid from CSS Grid, not stacking; replaced by grid-stacking-claims.v2.
    { ...b.matrix({
      slug: 'grid-stacking-claims',
      section: 'Overlapping grid items',
      prompt: {
        en: 'Is each statement about overlapping grid items true or false?',
        da: 'Er hvert udsagn om overlappende grid-elementer sandt eller falsk?',
      },
      rows: [
        [{ en: 'Grid items may occupy the same area.', da: 'Grid-elementer må optage samme område.' }, 0],
        [
          {
            en: 'A grid item needs position: absolute before z-index applies to it.',
            da: 'Et grid-element kræver position: absolute, før z-index gælder det.',
          },
          1,
        ],
        [
          { en: 'Without subgrid, a nested grid defines its own independent tracks.', da: 'Uden subgrid definerer et indlejret grid sine egne uafhængige tracks.' },
          0,
        ],
        [
          { en: 'subgrid lets a nested grid\'s children align to the parent\'s columns.', da: 'subgrid lader et indlejret grids børn justere efter forældregridets kolonner.' },
          0,
        ],
      ],
      explanation: {
        en: 'Shared areas and positionless z-index are both allowed for grid items. subgrid shares the parent tracks; without it the nested grid lays out independently.',
        da: 'Delte områder og z-index uden positionering er begge tilladt for grid-elementer. subgrid deler forældregridets tracks; uden det fastlægger det indlejrede grid sine egne tracks.',
      },
    }), retired: true },
    b.matrix({
      slug: 'grid-stacking-claims.v2',
      section: 'Overlapping grid items',
      prompt: {
        en: 'In a grid, `img` and `.tags` both use `grid-area: stack`, and `.media` has `isolation: isolate`. Is each statement true or false?',
        da: 'I et grid bruger `img` og `.tags` begge `grid-area: stack`, og `.media` har `isolation: isolate`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The two items can occupy the same grid area.', da: 'De to elementer kan optage samme grid-område.' }, 0],
        [
          {
            en: '`.tags` needs `position: absolute` before `z-index` applies to it.',
            da: '`.tags` kræver `position: absolute`, før `z-index` gælder det.',
          },
          1,
        ],
        [
          {
            en: 'A grid item with a non-auto `z-index` creates a stacking context even when it is static.',
            da: 'Et grid-element med en ikke-auto `z-index` skaber en stacking context, selv når det er statisk.',
          },
          0,
        ],
        [
          {
            en: '`isolation: isolate` on `.media` keeps a child\'s `z-index` local to `.media`.',
            da: '`isolation: isolate` på `.media` holder et barns `z-index` lokalt i `.media`.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Grid items may share an area and participate in stacking without positioning. A non-auto z-index on a grid item creates a context; isolation on the container makes that context local.',
        da: 'Grid-elementer må dele et område og deltager i stacking uden positionering. En ikke-auto z-index på et grid-element skaber en kontekst; isolation på containeren gør konteksten lokal.',
      },
    }),

    // Stacking and clipping
    b.bug({
      slug: 'overflow-clips-popup',
      section: 'Stacking and clipping',
      prompt: {
        en: 'The dropdown menu has the highest z-index in the component, yet its lower half is cut off. Mark the line with the bug.',
        da: 'Dropdown-menuen har den højeste z-index i komponenten, men dens nederste halvdel klippes af. Markér linjen med fejlen.',
      },
      code: '.tabs {\n    position: relative;\n    display: flex;\n    overflow: hidden;\n}\n.tabs .menu {\n    position: absolute;\n    z-index: 999;\n}',
      line: 4,
      language: 'css',
      explanation: {
        en: 'Stacking order does not remove clipping: the ancestor\'s `overflow: hidden` clips the menu no matter how high its `z-index` is. The popup needs an ancestor without the clipping, or the clipping must go.',
        da: 'Stackingrækkefølgen fjerner ikke klipning: forfaderens `overflow: hidden` klipper menuen, uanset hvor høj dens `z-index` er. Popup\'en skal have en forfader uden klipning, eller klipningen skal fjernes.',
      },
    }),
    b.single({
      slug: 'compare-ancestor-contexts',
      section: 'Stacking and clipping',
      prompt: {
        en: 'A modal has `z-index: 10` inside a card whose context sits at level 1. A toast has `z-index: 100` outside that card, in a sibling context at level 2. The toast paints above the modal. What is the most useful comparison when debugging the order?',
        da: 'En modal har `z-index: 10` inde i et kort, hvis kontekst ligger på niveau 1. En toast har `z-index: 100` uden for kortet, i en søskendekontekst på niveau 2. Toasten males over modalen. Hvilken sammenligning er mest nyttig, når man fejlfinder rækkefølgen?',
      },
      options: [
        {
          en: 'Their ancestor stacking contexts at the first shared level, not their own numeric z-index values.',
          da: 'Deres forælder-stacking contexts ved det første fælles niveau, ikke deres egne numeriske z-index-værdier.',
        },
        { en: 'Only their own z-index values, however deep they sit.', da: 'Kun deres egne z-index-værdier, uanset hvor dybt de ligger.' },
        {
          en: 'The z-index of their nearest positioned ancestors only.',
          da: 'Kun z-index på deres nærmeste positionerede forfædre.',
        },
        { en: 'Their DOM order alone, in every case.', da: 'Kun deres DOM-rækkefølge, i alle tilfælde.' },
      ],
      answer: 0,
      explanation: {
        en: 'The modal\'s 10 only orders it inside the card. At the first shared level, the card\'s context (1) is compared with the toast\'s context (2), so the toast group paints above the modal. Compare those ancestor contexts, not the descendants\' numeric values.',
        da: 'Modalens 10 bestemmer kun rækkefølgen inde i kortet. På det første fælles niveau sammenlignes kortets kontekst (1) med toastens kontekst (2), så toast-gruppen males over modalen. Sammenlign de forfaderkontekster, ikke efterkommernes numeriske værdier.',
      },
    }),
    b.multi({
      slug: 'clipping-and-input',
      section: 'Stacking and clipping',
      prompt: {
        en: 'Which statements about stacking, clipping and input are right? Select all that apply.',
        da: 'Hvilke udsagn om stacking, klipning og input er rigtige? Vælg alle, der passer.',
      },
      options: [
        { en: 'Stacking order removes the effect of an ancestor\'s clipping.', da: 'Stackingrækkefølgen fjerner effekten af en forfaders klipning.' },
        { en: 'An invisible box above a button can still intercept its pointer input.', da: 'En usynlig boks over en knap kan stadig opsnappe dens pegeinput.' },
        { en: 'A popup with the highest local z-index can still be clipped by an ancestor.', da: 'En popup med den højeste lokale z-index kan stadig klippes af en forfader.' },
        { en: 'Browser developer tools can show which properties create stacking contexts.', da: 'Browserens udviklerværktøjer kan vise, hvilke egenskaber der skaber stacking contexts.' },
        { en: 'Clipping only affects static, unpositioned boxes.', da: 'Klipning påvirker kun statiske, upositionerede bokse.' },
      ],
      answers: [1, 2, 3],
      explanation: {
        en: 'Clipping applies regardless of stacking, and transparency does not make a box click-through. DevTools expose the context-creating properties, which is what to look for when order goes wrong.',
        da: 'Klipning gælder uanset stacking, og gennemsigtighed gør ikke en boks gennemklikbar. Udviklerværktøjerne viser de kontekstskabende egenskaber, og det er dem, man skal lede efter, når rækkefølgen går galt.',
      },
    }),
  ],
};
