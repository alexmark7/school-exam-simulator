import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });
const noteId = 'web.css.20-navigation-bar';
const b = poolBuilder('web1', noteId, ['web1.responsive-design']);

export const pool: NotePool = {
  noteId,
  questions: [
    // List layout
    b.single({
      slug: 'wrap-links',
      section: 'List layout',
      prompt: {
        en: 'The links in a navigation bar are laid out in a row. Which declaration lets another line appear when the links no longer fit?',
        da: 'Linkene i en navigationsbjælke er placeret på en række. Hvilken deklaration lader en ny linje opstå, når linkene ikke længere har plads?',
      },
      code: 'nav ul {\n    display: flex;\n    /* ... */\n}',
      language: 'css',
      options: [
        { en: 'flex-direction: column', da: 'flex-direction: column' },
        { en: 'flex-wrap: wrap', da: 'flex-wrap: wrap' },
        { en: 'justify-content: center', da: 'justify-content: center' },
        { en: 'display: inline', da: 'display: inline' },
      ],
      answer: 1,
      explanation: {
        en: '`flex-wrap: wrap` allows the items to continue on another line. `flex-direction: column` stacks them in one column instead, and `justify-content` only distributes spare space.',
        da: '`flex-wrap: wrap` lader elementerne fortsætte på en ny linje. `flex-direction: column` stabler dem i én kolonne i stedet, og `justify-content` fordeler kun overskydende plads.',
      },
    }),
    b.single({
      slug: 'why-reset-list-spacing',
      section: 'List layout',
      prompt: {
        en: 'Why does the navigation rule set `margin: 0`, `padding: 0` and `list-style: none` on the list?',
        da: 'Hvorfor sætter navigationsreglen `margin: 0`, `padding: 0` og `list-style: none` på listen?',
      },
      code: 'nav ul {\n    display: flex;\n    gap: 0.25rem;\n    margin: 0;\n    padding: 0;\n    list-style: none;\n}',
      language: 'css',
      options: [
        {
          en: 'To remove the browser’s usual list spacing and markers.',
          da: 'For at fjerne browserens sædvanlige listafstand og markører.',
        },
        {
          en: 'To make the links open in a new tab.',
          da: 'For at få linkene til at åbne i en ny fane.',
        },
        {
          en: 'To turn the list items into headings.',
          da: 'For at gøre listeelementerne til overskrifter.',
        },
        {
          en: 'To make the list scroll with the page.',
          da: 'For at få listen til at rulle med siden.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Browsers give lists default spacing and markers. The reset removes both while the HTML stays a list.',
        da: 'Browsere giver lister standardafstand og markører. Nulstillingen fjerner begge dele, mens HTML’en stadig er en liste.',
      },
    }),
    b.categorise({
      slug: 'declaration-jobs',
      section: 'List layout',
      prompt: {
        en: 'Sort each declaration by the job it does in a navigation bar.',
        da: 'Sortér hver deklaration efter den opgave, den løser i en navigationsbjælke.',
      },
      categories: [
        { en: 'Arranges and spaces the row', da: 'Arrangerer og fordeler rækken' },
        { en: 'Removes browser list styling', da: 'Fjerner browserens listestyling' },
        { en: 'Styles the link boxes', da: 'Styler linkboksene' },
      ],
      items: [
        [{ en: 'display: flex', da: 'display: flex' }, 0],
        [{ en: 'flex-wrap: wrap', da: 'flex-wrap: wrap' }, 0],
        [{ en: 'gap: 0.25rem', da: 'gap: 0.25rem' }, 0],
        [{ en: 'margin: 0', da: 'margin: 0' }, 1],
        [{ en: 'padding: 0', da: 'padding: 0' }, 1],
        [{ en: 'list-style: none', da: 'list-style: none' }, 1],
        [{ en: 'border-radius: 0.5rem', da: 'border-radius: 0.5rem' }, 2],
        [{ en: 'text-decoration: none', da: 'text-decoration: none' }, 2],
      ],
      explanation: {
        en: 'Flexbox declarations arrange the row, the reset removes default list spacing and markers, and border-radius and text-decoration belong to the link boxes.',
        da: 'Flexbox-deklarationerne arrangerer rækken, nulstillingen fjerner standardafstand og markører, og border-radius og text-decoration hører til linkboksene.',
      },
    }),
    { ...b.matrix({
      slug: 'list-layout-claims',
      section: 'List layout',
      prompt: {
        en: 'Are these statements about the navigation list layout true or false?',
        da: 'Er hvert udsagn om layoutet af navigationslisten sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'flex-wrap: wrap allows another line when the links do not fit.',
            da: 'flex-wrap: wrap tillader en ny linje, når linkene ikke har plads.',
          },
          0,
        ],
        [
          {
            en: 'margin: 0, padding: 0 and list-style: none remove the browser’s usual list spacing and markers.',
            da: 'margin: 0, padding: 0 og list-style: none fjerner browserens sædvanlige listafstand og markører.',
          },
          0,
        ],
        [
          {
            en: 'justify-content: center centres the group when the row has spare space.',
            da: 'justify-content: center centrerer gruppen, når rækken har plads til overs.',
          },
          0,
        ],
        [
          {
            en: 'Changing the list items’ display also removes their marker boxes.',
            da: 'At ændre listeelementernes display fjerner også deres punktmarkører.',
          },
          0,
        ],
        [
          {
            en: 'display: flex changes the HTML from a list into div elements.',
            da: 'display: flex ændrer HTML’en fra en liste til div-elementer.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Flexbox changes the layout, not the HTML: it remains a list, while giving the items another display removes their marker boxes. Wrapping, centring and the reset behave as described in the other rows.',
        da: 'Flexbox ændrer layoutet, ikke HTML’en: den forbliver en liste, mens en anden display på elementerne fjerner deres punktmarkører. Wrapping, centrering og nulstilling virker som beskrevet i de øvrige rækker.',
      },
    }), retired: true },
    retire(b.matrix({
      slug: 'list-display-marker-claims',
      section: 'List layout',
      prompt: {
        en: 'Are these statements about list markers and the navigation layout true or false?',
        da: 'Er disse udsagn om listemarkører og navigationslayoutet sande eller falske?',
      },
      rows: [
        [
          {
            en: 'flex-wrap: wrap allows another line when the links do not fit.',
            da: 'flex-wrap: wrap tillader en ny linje, når linkene ikke har plads.',
          },
          0,
        ],
        [
          {
            en: 'margin: 0, padding: 0 and list-style: none remove the browser’s usual list spacing and markers.',
            da: 'margin: 0, padding: 0 og list-style: none fjerner browserens sædvanlige listafstand og markører.',
          },
          0,
        ],
        [
          {
            en: 'justify-content: center centres the group when the row has spare space.',
            da: 'justify-content: center centrerer gruppen, når rækken har plads til overs.',
          },
          0,
        ],
        [
          {
            en: 'Changing the list items from display: list-item to display: block removes their marker boxes.',
            da: 'Hvis listeelementernes display ændres fra list-item til block, fjernes deres markørbokse.',
          },
          0,
        ],
        [
          {
            en: 'display: flex changes the HTML from a list into div elements.',
            da: 'display: flex ændrer HTML’en fra en liste til div-elementer.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Marker boxes are generated by display: list-item, so changing the items to block removes them; not every display change does. Flexbox changes the layout, not the HTML: it remains a list. Wrapping, centring and the reset behave as described in the other rows.',
        da: 'Markørbokse genereres af display: list-item, så en ændring af elementerne til block fjerner dem; ikke enhver display-ændring gør det. Flexbox ændrer layoutet, ikke HTML’en: den forbliver en liste. Wrapping, centrering og nulstilling virker som beskrevet i de øvrige rækker.',
      },
    })),
    { ...b.typed({
      slug: 'row-layout-declaration',
      section: 'List layout',
      prompt: {
        en: 'Complete the rule so the list items are arranged in a row by Flexbox.',
        da: 'Fuldfør reglen, så listeelementerne bliver arrangeret på en række med Flexbox.',
      },
      code: 'nav ul {\n    {{answer}}\n    flex-wrap: wrap;\n    gap: 0.25rem;\n}',
      expected: 'display: flex;',
      alternatives: ['display:flex;', 'display: flex', 'display:flex'],
      language: 'css',
      explanation: {
        en: 'display: flex turns the list into a flex container, and its items are placed in a row by default.',
        da: 'display: flex gør listen til en flex-container, og dens elementer placeres på en række som standard.',
      },
    }), retired: true },
    b.typed({
      slug: 'block-flex-display-value',
      section: 'List layout',
      prompt: {
        en: 'Fill in the display value that makes the list a block-level flex container.',
        da: 'Udfyld display med den værdi, der gør listen til en flex-container på blokniveau.',
      },
      code: 'nav ul {\n    display: {{answer}};\n    flex-wrap: wrap;\n    gap: 0.25rem;\n}',
      expected: 'flex',
      alternatives: ['block flex'],
      language: 'css',
      explanation: {
        en: 'display: flex gives the list a block outer display type and a flex inner display type. The default flex direction is row.',
        da: 'display: flex gør listen til en blok udadtil og bruger flex-layout til indholdet. Standardretningen i Flexbox er row.',
      },
    }),

    // Link boxes
    retire(b.single({
      slug: 'padding-on-link',
      section: 'Link boxes',
      prompt: {
        en: 'A navigation link should have a padded, clickable rectangle around its text. Where should the padding be applied?',
        da: 'Et navigationslink skal have et polstret, klikbart rektangel omkring sin tekst. Hvor skal padding sættes?',
      },
      code: 'nav a {\n    display: block;\n    padding: 0.875rem 1rem;\n    border-radius: 0.5rem;\n    color: white;\n}',
      language: 'css',
      options: [
        {
          en: 'On the link itself, so the padding belongs to the clickable area.',
          da: 'På linket selv, så padding hører til det klikbare område.',
        },
        {
          en: 'On the surrounding list item, so the padding is easier to see.',
          da: 'På det omkringliggende listeelement, så padding er lettere at se.',
        },
        {
          en: 'On the nav element, so all links share one large target.',
          da: 'På nav-elementet, så alle links deler ét stort mål.',
        },
        {
          en: 'On the list, so the padding is inherited by the links.',
          da: 'På listen, så padding nedarves af linkene.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The link itself must own the padding. Padding on the li adds space around the link but does not enlarge its clickable area.',
        da: 'Linket selv skal eje padding. Padding på li tilføjer plads omkring linket, men gør ikke dets klikbare område større.',
      },
    })),
    b.single({
      slug: 'link-hit-area-v2',
      section: 'Link boxes',
      prompt: {
        en: 'A mouse user clicks the dark space just left of “Home”, inside the link row. The click does nothing. Which change makes that padded space part of the link’s clickable area?',
        da: 'En musebruger klikker på det mørke område lige til venstre for “Home”, inde i linkrækken. Klikket gør ingenting. Hvilken ændring gør det polstrede område til en del af linkets klikbare område?',
      },
      code: '<nav aria-label="Main">\n  <ul>\n    <li><a href="index.html">Home</a></li>\n    <li><a href="about.html">About</a></li>\n  </ul>\n</nav>\n\n<style>\nnav ul {\n  display: flex;\n  gap: 0.25rem;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\nnav li {\n  padding: 0.875rem 1rem;\n  background: #0f172a;\n}\n\nnav a {\n  color: white;\n  text-decoration: none;\n}\n</style>',
      language: 'html',
      options: [
        {
          en: 'Move padding from nav li to nav a, and add display: block to nav a.',
          da: 'Flyt padding fra nav li til nav a, og tilføj display: block til nav a.',
        },
        {
          en: 'Move padding from nav li to nav ul.',
          da: 'Flyt padding fra nav li til nav ul.',
        },
        {
          en: 'Add display: inline to nav li.',
          da: 'Tilføj display: inline til nav li.',
        },
        {
          en: 'Add pointer-events: none to nav li.',
          da: 'Tilføj pointer-events: none til nav li.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Padding enlarges the hit area only when it belongs to the anchor’s box. On nav a, display: block lets the anchor fill the list item’s width, so the padding sits inside the link. Padding on ul/li remains outside the anchor, and pointer-events: none would remove the list item from hit testing.',
        da: 'Padding forstørrer kun hit-området, når det hører til linkets boks. På nav a lader display: block linket fylde listeelementets bredde, så padding ligger inde i linket. Padding på ul/li ligger uden for linket, og pointer-events: none ville fjerne listeelementet fra hit-testing.',
      },
    }),
    retire(b.single({
      slug: 'comfortable-target',
      section: 'Link boxes',
      prompt: {
        en: 'What is a useful comfortable target size for a navigation link, especially for touch input?',
        da: 'Hvad er en nyttig og behagelig målstørrelse for et navigationslink, især til berøringsinput?',
      },
      options: [
        { en: 'About 144 × 144 CSS pixels', da: 'Cirka 144 × 144 CSS-pixels' },
        { en: 'About 4 × 4 CSS pixels', da: 'Cirka 4 × 4 CSS-pixels' },
        { en: 'About 44 × 44 CSS pixels', da: 'Cirka 44 × 44 CSS-pixels' },
        { en: 'Exactly the width of the text', da: 'Præcis tekstens bredde' },
      ],
      answer: 2,
      explanation: {
        en: 'Roughly 44 × 44 CSS pixels is described as a comfortable target, especially for touch. A target the size of the letters alone is hard to hit.',
        da: 'Cirka 44 × 44 CSS-pixels beskrives som et behageligt mål, især til berøring. Et mål på størrelse med bogstaverne alene er svært at ramme.',
      },
    })),
    b.single({
      slug: 'comfortable-target-v2',
      section: 'Link boxes',
      prompt: {
        en: 'The link text is 16px, and the link currently has only 0.25rem vertical padding. Which padding makes the link about 44px tall, a comfortable touch target?',
        da: 'Linkteksten er 16px, og linket har i øjeblikket kun 0.25rem lodret padding. Hvilken padding gør linket cirka 44px højt, et behageligt berøringsmål?',
      },
      code: 'nav a {\n  display: inline-block;\n  font-size: 1rem;\n  padding: 0.25rem 0.5rem;\n}',
      language: 'css',
      options: [
        { en: 'padding: 0.875rem 1rem;', da: 'padding: 0.875rem 1rem;' },
        { en: 'padding: 0.25rem 0.5rem;', da: 'padding: 0.25rem 0.5rem;' },
        { en: 'padding: 4rem;', da: 'padding: 4rem;' },
        { en: 'padding: 0;', da: 'padding: 0;' },
      ],
      answer: 0,
      explanation: {
        en: 'About 44px is 16px of text plus roughly 14px above and below, so 0.875rem vertical padding reaches the target. 0.25rem is too small, 4rem is excessive, and zero leaves only the text.',
        da: 'Cirka 44px er 16px tekst plus cirka 14px over og under, så 0.875rem lodret padding når målet. 0.25rem er for lidt, 4rem er for meget, og nul efterlader kun teksten.',
      },
    }),
    b.bug({
      slug: 'padding-in-wrong-place',
      section: 'Link boxes',
      prompt: {
        en: 'The links should have padded, clickable hit areas, but the space around each text is not part of the link. Mark the line with the bug.',
        da: 'Linkene skal have polstrede, klikbare områder, men pladsen omkring hver tekst er ikke en del af linket. Markér linjen med fejlen.',
      },
      code: 'nav a {\n    display: block;\n    color: white;\n}\n\nnav li {\n    padding: 0.875rem 1rem;\n}',
      language: 'css',
      line: 7,
      explanation: {
        en: 'Line 7 puts the padding on the list item. It belongs on nav a, so the padded area is clickable.',
        da: 'Linje 7 sætter padding på listeelementet. Den hører på nav a, så det polstrede område er klikbart.',
      },
    }),
    retire(b.matrix({
      slug: 'link-box-claims',
      section: 'Link boxes',
      prompt: {
        en: 'Are these statements about link boxes true or false?',
        da: 'Er hvert udsagn om linkbokse sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Padding on the link makes the padded area clickable.',
            da: 'Padding på linket gør det polstrede område klikbart.',
          },
          0,
        ],
        [
          {
            en: 'Padding only on the li makes that space part of the link.',
            da: 'Padding kun på li gør den plads til en del af linket.',
          },
          1,
        ],
        [
          {
            en: 'About 44 × 44 CSS pixels is a useful comfortable target size.',
            da: 'Cirka 44 × 44 CSS-pixels er en nyttig og behagelig målstørrelse.',
          },
          0,
        ],
        [
          {
            en: 'The older inline arrangement follows text alignment and whitespace rules rather than Flexbox gaps.',
            da: 'Den ældre inline-opsætning følger tekstjustering og whitespace-regler frem for Flexbox-gaps.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'The link owns its padding, so the whole padded rectangle is clickable; padding on the li does not enlarge the link. The inline arrangement follows text alignment and whitespace rules instead of Flexbox gaps.',
        da: 'Linket ejer sin padding, så hele det polstrede rektangel er klikbart; padding på li gør ikke linket større. Inline-opsætningen følger tekstjustering og whitespace-regler i stedet for Flexbox-gaps.',
      },
    })),

    // Hover, focus, and the current page
    b.single({
      slug: 'static-current-link',
      section: 'Hover, focus, and the current page',
      prompt: {
        en: 'On a static site, how is the current page’s link normally marked in a navigation set?',
        da: 'Hvordan markeres linket til den aktuelle side normalt i et navigationssæt på et statisk site?',
      },
      options: [
        {
          en: 'Directly in each page’s HTML, for example with aria-current="page".',
          da: 'Direkte i hver sides HTML, for eksempel med aria-current="page".',
        },
        {
          en: 'By the :hover rule, because the pointer is near the link.',
          da: 'Af hover-reglen, fordi pegepinden er tæt på linket.',
        },
        {
          en: 'Automatically by the browser, which compares the URLs.',
          da: 'Automatisk af browseren, som sammenligner URL’erne.',
        },
        {
          en: 'By the :active rule while the link is being clicked.',
          da: 'Af active-reglen, mens der klikkes på linket.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A static site can set the current marker in each page’s HTML; templates or JavaScript can set it dynamically. :hover and :active describe interaction states, not which page is open.',
        da: 'Et statisk site kan sætte markeringen i hver sides HTML; skabeloner eller JavaScript kan sætte den dynamisk. :hover og :active beskriver interaktionstilstande, ikke hvilken side der er åben.',
      },
    }),
    b.single({
      slug: 'focus-visible-keyboard',
      section: 'Hover, focus, and the current page',
      prompt: {
        en: 'A keyboard user presses Tab until a navigation link receives an outline. Which state is the link in?',
        da: 'En tastaturbruger trykker Tab, indtil et navigationslink får en synlig ramme. Hvilken tilstand er linket i?',
      },
      options: [
        { en: 'Hover', da: 'Hover (pegepind over)' },
        { en: 'Focus', da: 'Fokus' },
        { en: 'Current page', da: 'Den aktuelle side' },
        { en: 'Visited', da: 'Besøgt' },
      ],
      answer: 1,
      explanation: {
        en: 'Focus means the link is the current interaction target, often reached by keyboard. Hover needs a pointer, and the current-page state marks the page being viewed.',
        da: 'Focus betyder, at linket er det aktuelle interaktionsmål, ofte nået med tastaturet. Hover kræver en pegepind, og tilstanden for den aktuelle side markerer den side, der vises.',
      },
    }),
    { ...b.match({
      slug: 'state-selectors',
      section: 'Hover, focus, and the current page',
      prompt: {
        en: 'Match each selector with the state it describes.',
        da: 'Match hver selektor med den tilstand, den beskriver.',
      },
      pairs: [
        [
          { code: 'nav a:hover' },
          { en: 'A pointer is over the link.', da: 'En pegepind er over linket.' },
        ],
        [
          { code: 'nav a:focus-visible' },
          { en: 'The link has keyboard focus and shows an outline.', da: 'Linket har tastaturfokus og viser en ramme.' },
        ],
        [
          { code: 'nav a[aria-current="page"]' },
          { en: 'The link points to the page being viewed.', da: 'Linket peger på den side, der vises.' },
        ],
        [
          { code: 'nav a:active' },
          { en: 'The link is being activated.', da: 'Linket bliver aktiveret.' },
        ],
      ],
      explanation: {
        en: 'Hover, keyboard focus, activation and the current page are four different states. :active describes activation, not the page currently open.',
        da: 'Hover, tastaturfokus, aktivering og den aktuelle side er fire forskellige tilstande. :active beskriver aktivering, ikke den side, der er åben.',
      },
    }), retired: true },
    b.match({
      slug: 'state-selectors-focus-visible',
      section: 'Hover, focus, and the current page',
      prompt: {
        en: 'Match each selector with the state it describes, including the browser’s focus-visible heuristic.',
        da: 'Match hver selektor med den tilstand, den beskriver, også browserens focus-visible-vurdering.',
      },
      pairs: [
        [
          { code: 'nav a:hover' },
          { en: 'A pointer is over the link.', da: 'En pegepind er over linket.' },
        ],
        [
          { code: 'nav a:focus-visible' },
          {
            en: 'The link has focus and the browser determines that a visible focus indicator is appropriate.',
            da: 'Linket har fokus, og browseren vurderer, at det bør have en synlig fokusindikator.',
          },
        ],
        [
          { code: 'nav a[aria-current="page"]' },
          { en: 'The link points to the page being viewed.', da: 'Linket peger på den side, der vises.' },
        ],
        [
          { code: 'nav a:active' },
          { en: 'The link is being activated.', da: 'Linket bliver aktiveret.' },
        ],
      ],
      explanation: {
        en: 'Hover, focus, activation and the current page are four different states. :focus-visible matches when the browser judges a visible focus indicator appropriate; the indicator need not be an outline. :active describes activation, not the page currently open.',
        da: 'Hover, fokus, aktivering og den aktuelle side er fire forskellige tilstande. :focus-visible matcher, når browseren vurderer, at en synlig fokusindikator er passende; indikatoren behøver ikke være en ramme. :active beskriver aktivering, ikke den side, der er åben.',
      },
    }),
    b.typed({
      slug: 'current-page-selector',
      section: 'Hover, focus, and the current page',
      prompt: {
        en: 'Complete the selector so the link for the current page is styled. Use the attribute that identifies the current page to assistive technology and gives CSS a styling hook.',
        da: 'Fuldfør selektoren, så linket til den aktuelle side bliver stylet. Brug den attribut, der identificerer den aktuelle side for hjælpemidler og som CSS kan bruge til at style den.',
      },
      code: 'nav a{{answer}} {\n    background-color: #1e40af;\n    font-weight: 700;\n    text-decoration: underline;\n}',
      expected: '[aria-current="page"]',
      alternatives: ['[aria-current=page]'],
      language: 'css',
      explanation: {
        en: 'aria-current="page" identifies the current page to assistive technology and gives CSS a styling hook. A class alone would carry only the meaning the stylesheet gives it.',
        da: 'aria-current="page" identificerer den aktuelle side for hjælpemidler og giver CSS en direkte måde at style den på. En klasse alene ville kun have den betydning, stylesheetet giver den.',
      },
    }),
    b.bug({
      slug: 'active-instead-of-current',
      section: 'Hover, focus, and the current page',
      prompt: {
        en: 'Only the link for the page being viewed should get the current-page style. This selector styles a link only while it is being activated. Mark the line with the bug.',
        da: 'Kun linket til den side, der vises, skal have stilen for den aktuelle side. Denne selektor styler kun et link, mens det bliver aktiveret. Markér linjen med fejlen.',
      },
      code: 'nav a:hover {\n    background-color: #334155;\n}\n\nnav a:active {\n    background-color: #1e40af;\n    font-weight: 700;\n}',
      language: 'css',
      line: 5,
      explanation: {
        en: ':active means activation, not the page currently open. Line 5 should select `nav a[aria-current="page"]`.',
        da: ':active betyder aktivering, ikke den side, der er åben. Linje 5 skal vælge `nav a[aria-current="page"]`.',
      },
    }),

    // Responsive arrangement
    b.single({
      slug: 'stack-on-narrow-screen',
      section: 'Responsive arrangement',
      prompt: {
        en: 'On a narrow screen the navigation links should stack vertically instead of staying in a row. Which rule does that?',
        da: 'På en smal skærm skal navigationslinkene stables lodret i stedet for at blive på en række. Hvilken regel gør det?',
      },
      code: '@media (max-width: 30rem) {\n    nav ul {\n        /* missing declaration */\n    }\n}',
      language: 'css',
      options: [
        { en: 'flex-direction: column', da: 'flex-direction: column' },
        { en: 'flex-wrap: wrap', da: 'flex-wrap: wrap' },
        { en: 'justify-content: center', da: 'justify-content: center' },
        { en: 'display: inline', da: 'display: inline' },
      ],
      answer: 0,
      explanation: {
        en: '`flex-direction: column` changes the main axis so the links stack. `flex-wrap` only allows extra lines, and centring does not stack anything.',
        da: '`flex-direction: column` ændrer hovedaksen, så linkene stables. `flex-wrap` tillader kun ekstra linjer, og centrering stabler ikke noget.',
      },
    }),
    { ...b.typed({
      slug: 'narrow-layout-declaration',
      section: 'Responsive arrangement',
      prompt: {
        en: 'Complete the media query so the links are arranged vertically on narrow screens.',
        da: 'Fuldfør media queryen, så linkene bliver arrangeret lodret på smalle skærme.',
      },
      code: '@media (max-width: 30rem) {\n    nav ul {\n        {{answer}}\n    }\n}',
      expected: 'flex-direction: column;',
      alternatives: ['flex-direction:column;', 'flex-direction: column', 'flex-direction:column'],
      language: 'css',
      explanation: {
        en: 'The narrow layout stacks the links by changing the flex direction to column. Wrapping alone may be sufficient at some widths but does not stack them.',
        da: 'Det smalle layout stabler linkene ved at ændre flex-retningen til column. Wrapping alene kan være nok ved visse bredder, men stabler dem ikke.',
      },
    }), retired: true },
    b.typed({
      slug: 'narrow-nav-flex-direction',
      section: 'Responsive arrangement',
      prompt: {
        en: 'Fill in flex-direction so the links stack from top to bottom in their original order on narrow screens.',
        da: 'Udfyld flex-direction, så linkene står fra top til bund i deres oprindelige rækkefølge på smalle skærme.',
      },
      code: 'nav ul { display: flex; }\n@media (max-width: 30rem) {\n    nav ul {\n        flex-direction: {{answer}};\n    }\n}',
      expected: 'column',
      language: 'css',
      explanation: {
        en: 'In this horizontal writing mode, column changes the flex main axis from horizontal to vertical and preserves the item order.',
        da: 'Ved vandret skriveretning ændrer column flex-hovedaksen fra vandret til lodret og bevarer elementernes rækkefølge.',
      },
    }),
    b.single({
      slug: 'collapsible-menu-needs',
      section: 'Responsive arrangement',
      prompt: {
        en: 'A team hides the navigation links behind a decorative menu icon on small screens. What is missing for this to work as a collapsible menu?',
        da: 'Et team skjuler navigationslinkene bag et dekorativt menuikon på små skærme. Hvad mangler der, for at det virker som en sammenklappelig menu?',
      },
      options: [
        {
          en: 'A larger decorative icon and a stronger colour.',
          da: 'Et større dekorativt ikon og en stærkere farve.',
        },
        {
          en: 'An actual toggle control, an exposed expansion state and appropriate focus behaviour.',
          da: 'En rigtig skifteknap, en tilstand, der viser, om menuen er udvidet, og passende fokusadfærd.',
        },
        {
          en: 'Another media query with the same breakpoint.',
          da: 'Endnu en media query med samme breakpoint.',
        },
        {
          en: 'A list-style declaration on the nav.',
          da: 'En list-style-deklaration på nav.',
        },
      ],
      answer: 1,
      explanation: {
        en: 'A decorative icon alone does not supply interaction. The menu needs a real toggle, an expansion state that assistive technology can read, and sensible focus handling.',
        da: 'Et dekorativt ikon alene giver ingen interaktion. Menuen kræver en rigtig skifteknap, en udvidelsestilstand som hjælpemidler kan læse, og fornuftig fokusadfærd.',
      },
    }),
    b.matrix({
      slug: 'responsive-claims',
      section: 'Responsive arrangement',
      prompt: {
        en: 'Are these statements about the responsive navigation true or false?',
        da: 'Er hvert udsagn om den responsive navigation sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Wrapping the links may be sufficient without stacking them.',
            da: 'At lade linkene wrappe kan være nok uden at stable dem.',
          },
          0,
        ],
        [
          {
            en: 'Visual reordering also changes ordinary reading and keyboard order.',
            da: 'Visuel omrokering ændrer også den almindelige læse- og tastaturrækkefølge.',
          },
          1,
        ],
        [
          {
            en: 'A decorative icon without a toggle control can replace a collapsible menu.',
            da: 'Et dekorativt ikon uden skifteknap kan erstatte en sammenklappelig menu.',
          },
          1,
        ],
        [
          {
            en: 'A collapsible menu should expose whether it is expanded.',
            da: 'En sammenklappelig menu bør vise, om den er udvidet.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Wrapping can be enough on its own, and source order should stay meaningful because visual order does not change keyboard order. Hiding links behind a decorative icon does not provide a toggle or an expansion state.',
        da: 'Wrapping kan være nok i sig selv, og kildeordenen bør forblive meningsfuld, fordi visuel rækkefølge ikke ændrer tastaturrækkefølgen. At skjule links bag et dekorativt ikon giver hverken skifteknap eller udvidelsestilstand.',
      },
    }),

    // Sticky navigation
    b.single({
      slug: 'sticky-stays-in-flow',
      section: 'Sticky navigation',
      prompt: {
        en: 'A developer gives a navigation bar sticky positioning with a zero top offset on a page that scrolls. What happens to the bar as the page scrolls?',
        da: 'En udvikler giver en navigationsbjælke sticky-positionering med nul topforskydning på en side, der kan rulles. Hvad sker der med bjælken, når siden rulles?',
      },
      options: [
        {
          en: 'It is removed from flow and overlays the page like a fixed bar.',
          da: 'Den fjernes fra flowet og lægger sig over siden som en fixed bjælke.',
        },
        {
          en: 'It scrolls away with the page and ignores top.',
          da: 'Den ruller væk med siden og ignorerer top.',
        },
        {
          en: 'It remains in flow and sticks at the top of its nearest scrollport.',
          da: 'Den forbliver i flowet og hænger fast i toppen af sin nærmeste scrollport.',
        },
        {
          en: 'It becomes the page’s only scroll container.',
          da: 'Den bliver sidens eneste scroll-container.',
        },
      ],
      answer: 2,
      explanation: {
        en: 'The bar stays in normal flow and keeps its space in the layout. When its top reaches the top of the nearest scrollport, it sticks there while its containing block remains in view; it is not removed from flow like a fixed bar.',
        da: 'Bjælken forbliver i det normale flow og beholder sin plads i layoutet. Når dens top når toppen af den nærmeste scrollport, hænger den fast der, mens dens containing block er synligt; den fjernes ikke fra flowet som en fixed bjælke.',
      },
    }),
    b.single({
      slug: 'scroll-margin-purpose',
      section: 'Sticky navigation',
      prompt: {
        en: 'A sticky navigation bar covers section headings when a link scrolls to them. Which declaration leaves room for the bar?',
        da: 'En sticky navigationsbjælke dækker sektionsoverskrifter, når der rulles hen til dem via et link. Hvilken deklaration giver plads til bjælken?',
      },
      options: [
        { en: 'z-index on the nav', da: 'z-index på nav' },
        { en: 'list-style: none on the ul', da: 'list-style: none på ul' },
        { en: 'padding on the nav links', da: 'padding på navigationslinkene' },
        { en: 'scroll-margin-top on the section', da: 'scroll-margin-top på sektionen' },
      ],
      answer: 3,
      explanation: {
        en: '`scroll-margin-top` leaves space above the section when it is scrolled into view, so the sticky bar does not cover the heading. `z-index` only controls stacking.',
        da: '`scroll-margin-top` efterlader plads over sektionen, når der rulles hen til den, så den sticky bjælke ikke dækker overskriften. `z-index` styrer kun lagdelingen.',
      },
    }),
    b.bug({
      slug: 'no-scroll-room',
      section: 'Sticky navigation',
      prompt: {
        en: 'Clicking a section link scrolls the heading underneath the sticky bar. Mark the line with the bug.',
        da: 'Når man klikker på et sektionslink, ruller overskriften ind under den sticky bjælke. Markér linjen med fejlen.',
      },
      code: 'nav {\n    position: sticky;\n    top: 0;\n    z-index: 10;\n}\n\nsection[id] {\n    scroll-margin-top: 0;\n}',
      language: 'css',
      line: 8,
      explanation: {
        en: '`scroll-margin-top: 0` leaves no room, so the heading lands under the bar. It should reflect the navigation’s actual height, for example 5rem.',
        da: '`scroll-margin-top: 0` giver ingen plads, så overskriften ender under bjælken. Den skal afspejle navigationens faktiske højde, for eksempel 5rem.',
      },
    }),
    b.matrix({
      slug: 'sticky-claims',
      section: 'Sticky navigation',
      prompt: {
        en: 'Are these statements about sticky navigation true or false?',
        da: 'Er hvert udsagn om sticky navigation sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A sticky bar remains in normal flow.',
            da: 'En sticky bjælke forbliver i det normale flow.',
          },
          0,
        ],
        [
          {
            en: 'An ancestor’s overflow can change which scroll container matters.',
            da: 'En forfaders overflow kan ændre, hvilken scroll-container der har betydning.',
          },
          0,
        ],
        [
          {
            en: 'A transparent background is fine because text underneath never shows through.',
            da: 'En gennemsigtig baggrund er fin, fordi tekst nedenunder aldrig skinner igennem.',
          },
          1,
        ],
        [
          {
            en: 'The scroll-margin should reflect the navigation’s actual size, including wrapping.',
            da: 'scroll-margin skal afspejle navigationens faktiske størrelse, inklusive wrapping.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Sticky bars stay in flow and are constrained by their containing block; ancestor overflow can move the scrollport. An opaque background is needed because content scrolls underneath, and the scroll margin must match the bar’s real height.',
        da: 'Sticky bjælker forbliver i flowet og begrænses af deres containing block; overflow på en forfader kan flytte scrollporten. Der kræves en uigennemsigtig baggrund, fordi indhold ruller ind under, og scroll-margin skal passe til bjælkens faktiske højde.',
      },
    }),
  ],
};
