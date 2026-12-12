import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.16-skip-links';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Showing It on Focus
    b.single({
      slug: 'skip-link-purpose',
      section: 'Showing It on Focus',
      prompt: {
        en: 'Every page has a long navigation menu. Why does the page start with a skip link?',
        da: 'Hver side har en lang navigationsmenu. Hvorfor starter den med et skip link?',
      },
      options: [
        {
          en: 'So keyboard users can bypass the repeated navigation and go straight to the main content.',
          da: 'Så tastaturbrugere kan springe den gentagne navigation over og gå direkte til hovedindholdet.',
        },
        { en: 'So screen readers read the navigation menu faster.', da: 'Så skærmlæsere læser navigationsmenuen hurtigere.' },
        { en: 'So the page loads before the navigation is downloaded.', da: 'Så siden indlæses, før navigationen er hentet.' },
        { en: 'So search engines can index the main content first.', da: 'Så søgemaskiner kan indeksere hovedindholdet først.' },
      ],
      answer: 0,
      explanation: {
        en: 'A skip link lets a keyboard user move directly to the main content instead of tabbing through every repeated navigation link. It is about navigation effort, not download speed or search indexing.',
        da: 'Et skip link lader en tastaturbruger gå direkte til hovedindholdet i stedet for at gå gennem hvert gentaget navigationslink. Det handler om navigationsarbejde, ikke downloadhastighed eller søgeindeksering.',
      },
    }),
    { ...b.single({
      slug: 'skip-link-dom-position',
      section: 'Showing It on Focus',
      prompt: {
        en: 'Where does the skip link belong in the document?',
        da: 'Hvor i dokumentet hører skip linket til?',
      },
      options: [
        { en: 'Before the navigation in DOM order, so it is reached first.', da: 'Før navigationen i DOM-rækkefølgen, så det nås først.' },
        { en: 'Inside the navigation, as its first link.', da: 'Inde i navigationen som dens første link.' },
        { en: 'After the main content, as a return link.', da: 'Efter hovedindholdet som et returlink.' },
        { en: 'In the footer, next to the copyright notice.', da: 'I footeren ved siden af copyright-noten.' },
      ],
      answer: 0,
      explanation: {
        en: 'Put the link before the repeated menu so keyboard users reach it first. Moving it visually with CSS does not change the usual Tab order.',
        da: 'Placér genvejslinket før den gentagne menu, så tastaturbrugere når det først. At flytte linket visuelt med CSS ændrer ikke den normale Tab-rækkefølge.',
      },
    }), retired: true },
    b.typed({
      slug: 'reveal-on-focus-declaration',
      section: 'Showing It on Focus',
      prompt: {
        en: 'The skip link is moved out of view with `transform: translateY(-200%)`. Write the declaration in `.skip-link:focus` that moves it back into view.',
        da: 'Skip linket er flyttet ud af syne med `transform: translateY(-200%)`. Skriv deklarationen i `.skip-link:focus`, der flytter det tilbage i syne.',
      },
      code: '.skip-link {\n    position: absolute;\n    transform: translateY(-200%);\n}\n\n.skip-link:focus {\n    {{answer}}\n}',
      language: 'css',
      expected: 'transform: translateY(0);',
      alternatives: ['transform: translateY(0)', 'transform: translateY(0%);', 'transform: none;', 'transform: none'],
      explanation: {
        en: 'Use `transform: translateY(0);` when the link gets focus. Moving it off-screen keeps it reachable with Tab; `display: none` would remove it from the Tab order.',
        da: 'Brug `transform: translateY(0);`, når linket får fokus. Når det flyttes uden for skærmen, kan det stadig nås med Tab. `display: none` ville fjerne det fra Tab-rækkefølgen.',
      },
    }),
    b.bug({
      slug: 'display-none-skip-link',
      section: 'Showing It on Focus',
      prompt: {
        en: 'Keyboard users can never reach the skip link. Mark the line with the bug.',
        da: 'Tastaturbrugere kan aldrig nå skip linket. Markér linjen med fejlen.',
      },
      code: '.skip-link {\n    position: absolute;\n    display: none;\n    padding: 0.75rem 1rem;\n}\n\n.skip-link:focus {\n    transform: translateY(0);\n}',
      language: 'css',
      line: 3,
      explanation: {
        en: '`display: none` removes the link from the page entirely, so it cannot receive focus and the `:focus` rule never applies. Move it off-screen instead, for example with `transform: translateY(-200%)`, so it stays focusable.',
        da: '`display: none` fjerner linket helt fra siden, så det ikke kan få fokus, og `:focus`-reglen aldrig slår til. Flyt det i stedet ud af skærmen, for eksempel med `transform: translateY(-200%)`, så det forbliver fokuserbart.',
      },
    }),
    { ...b.matrix({
      slug: 'skip-link-behaviour',
      section: 'Showing It on Focus',
      prompt: {
        en: 'Is each statement about the skip link’s behaviour true or false?',
        da: 'Er hvert udsagn om skip linkets adfærd sandt eller falsk?',
      },
      rows: [
        [{ en: 'Pressing Tab reveals the skip link and gives it focus.', da: 'Et tryk på Tab afslører skip linket og giver det fokus.' }, 0],
        [
          { en: 'Activating the skip link moves to the main content instead of traversing every navigation link.', da: 'Når skip linket aktiveres, går man til hovedindholdet i stedet for gennem hvert navigationslink.' },
          0,
        ],
        [{ en: 'The link must stay focusable while it is visually hidden.', da: 'Linket skal forblive fokuserbart, mens det er visuelt skjult.' }, 0],
        [{ en: 'A skip link replaces the need for headings and landmarks.', da: 'Et skip link erstatter behovet for overskrifter og landmarks.' }, 1],
        [
          { en: 'The skip link is visible at all times.', da: 'Skip linket er synligt hele tiden.' },
          1,
        ],
      ],
      explanation: {
        en: 'The link waits outside the visible area, appears on Tab, and stays focusable. It complements headings and landmarks rather than replacing them.',
        da: 'Linket venter uden for det synlige område, vises ved Tab og forbliver fokuserbart. Det supplerer overskrifter og landmarks i stedet for at erstatte dem.',
      },
    }), retired: true },
    b.typed({
      slug: 'skip-link-opening-tag',
      section: 'Showing It on Focus',
      prompt: {
        en: 'Write the opening tag of a skip link: an a element with class "skip-link" and an href to the element whose id is main-content. The link text is written separately.',
        da: 'Skriv åbningstagget til et skip link: et a-element med class "skip-link" og en href til elementet med id main-content. Linkteksten skrives separat.',
      },
      code: '{{answer}}\nSkip to content\n</a>',
      language: 'html',
      expected: '<a class="skip-link" href="#main-content">',
      alternatives: ['<a href="#main-content" class="skip-link">', "<a class='skip-link' href='#main-content'>", '<a class=skip-link href=#main-content>'],
      explanation: {
        en: 'The href fragment must match the target’s id exactly, and the class supplies the styling hook that hides and reveals the link. The order of the two attributes does not matter.',
        da: 'href-fragmentet skal matche målets id præcist, og class leverer det styling-hook, der skjuler og viser linket. Rækkefølgen af de to attributter er ligegyldig.',
      },
    }),
    b.categorise({
      slug: 'working-or-broken-skip-link',
      section: 'Showing It on Focus',
      prompt: {
        en: 'Sort each situation by whether it keeps the skip link working or breaks it.',
        da: 'Sortér hver situation efter, om den holder skip linket fungerende eller ødelægger det.',
      },
      categories: [
        { en: 'Keeps it working', da: 'Holder det fungerende' },
        { en: 'Breaks it', da: 'Ødelægger det' },
      ],
      items: [
        [{ en: 'The link is the first focusable element in the DOM.', da: 'Linket er det første fokuserbare element i DOM’en.' }, 0],
        [{ en: 'The href points to the main region’s id.', da: 'href peger på hovedområdets id.' }, 0],
        [{ en: 'The link is hidden with display: none.', da: 'Linket skjules med display: none.' }, 1],
        [{ en: 'The link sits after all the navigation links.', da: 'Linket står efter alle navigationslinkene.' }, 1],
        [{ en: 'The target element has no id.', da: 'Målelementet har intet id.' }, 1],
        [{ en: 'The target has tabindex="-1".', da: 'Målet har tabindex="-1".' }, 0],
      ],
      explanation: {
        en: 'A working skip link comes first, points at an existing id, stays focusable while hidden, and targets an element that can receive focus. Breaking any of those stops the shortcut.',
        da: 'Et fungerende skip link kommer først, peger på et eksisterende id, forbliver fokuserbart, mens det er skjult, og rammer et element, der kan få fokus. Brydes et af leddene, virker genvejen ikke.',
      },
    }),

    // The Target's `tabindex`
    { ...b.single({
      slug: 'tabindex-minus-one-effect',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'The main element has `tabindex="-1"`. What does that allow?',
        da: 'Main-elementet har `tabindex="-1"`. Hvad muliggør det?',
      },
      code: '<main id="main-content" tabindex="-1">\n    <h1>About us</h1>\n</main>',
      language: 'html',
      options: [
        {
          en: 'It can receive focus without becoming an extra stop in normal tab navigation.',
          da: 'Det kan få fokus uden at blive et ekstra stop i den normale tab-navigation.',
        },
        { en: 'It is skipped by the Tab key and can never be focused.', da: 'Det springes over af Tab-tasten og kan aldrig fokuseres.' },
        { en: 'It becomes the first stop every time the user presses Tab.', da: 'Det bliver det første stop, hver gang brugeren trykker Tab.' },
        { en: 'It hides its contents from screen readers.', da: 'Det skjuler sit indhold for skærmlæsere.' },
      ],
      answer: 0,
      explanation: {
        en: 'tabindex="-1" makes an element focusable by script or by a fragment link without adding it to the normal tab order. That is why the skip link can move focus to main without turning main into an extra Tab stop.',
        da: 'tabindex="-1" gør et element fokuserbart via script eller et fragmentlink uden at tilføje det til den normale tab-rækkefølge. Derfor kan skip linket flytte fokus til main uden at gøre main til et ekstra Tab-stop.',
      },
    }), retired: true },
    { ...b.single({
      slug: 'why-tabindex-on-target',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'Without `tabindex="-1"`, activating the skip link may only scroll the page. Why does the target need tabindex?',
        da: 'Uden `tabindex="-1"` kan aktivering af skip linket kun rulle siden. Hvorfor har målet brug for tabindex?',
      },
      options: [
        { en: 'So focus moves to the target, not just the scroll position.', da: 'Så fokus flytter til målet og ikke blot rullepositionen.' },
        { en: 'So the target becomes the first item in the tab order.', da: 'Så målet bliver det første element i tab-rækkefølgen.' },
        { en: 'So the target gets a visible border.', da: 'Så målet får en synlig ramme.' },
        { en: 'So the link is removed from the tab order.', da: 'Så linket fjernes fra tab-rækkefølgen.' },
      ],
      answer: 0,
      explanation: {
        en: 'tabindex="-1" lets the target receive focus, which moves the user’s interaction position as well as the view. It does not add an extra stop to normal tab navigation.',
        da: 'tabindex="-1" lader målet få fokus, hvilket flytter brugerens interaktionsposition og ikke kun visningen. Det tilføjer ikke et ekstra stop til den normale tab-navigation.',
      },
    }), retired: true },
    b.typed({
      slug: 'main-target-tag',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'Write the opening main tag for the skip link target: an id of "main-content" and the attribute that lets it receive focus without entering the tab order.',
        da: 'Skriv åbningstagget for main, som er skip linkets mål: et id "main-content" og den attribut, der lader det få fokus uden at indgå i tab-rækkefølgen.',
      },
      code: '{{answer}}\n    <h1>About us</h1>\n</main>',
      language: 'html',
      expected: '<main id="main-content" tabindex="-1">',
      alternatives: ['<main tabindex="-1" id="main-content">', "<main id='main-content' tabindex='-1'>", '<main id=main-content tabindex=-1>'],
      explanation: {
        en: 'The id gives the fragment something to point at, and tabindex="-1" lets the element receive focus without becoming an extra tab stop. The attribute order is free.',
        da: 'Id’et giver fragmentet noget at pege på, og tabindex="-1" lader elementet få fokus uden at blive et ekstra tab-stop. Attributrækkefølgen er fri.',
      },
    }),
    { ...b.matrix({
      slug: 'tabindex-target-facts',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'Is each statement about the skip link target true or false?',
        da: 'Er hvert udsagn om skip linkets mål sandt eller falsk?',
      },
      rows: [
        [{ en: 'tabindex="-1" allows the target to receive focus.', da: 'tabindex="-1" lader målet få fokus.' }, 0],
        [
          { en: 'tabindex="-1" makes the target an extra stop during normal tab navigation.', da: 'tabindex="-1" gør målet til et ekstra stop i den normale tab-navigation.' },
          1,
        ],
        [
          { en: 'tabindex="-1" helps the link move the interaction position, not only scroll the page.', da: 'tabindex="-1" hjælper linket med at flytte interaktionspositionen og ikke kun rulle siden.' },
          0,
        ],
        [
          { en: 'Without tabindex, activating the link may only scroll the page instead of moving focus.', da: 'Uden tabindex kan aktivering af linket kun rulle siden i stedet for at flytte fokus.' },
          0,
        ],
        [
          { en: 'A skip link is still useful alongside headings and landmarks.', da: 'Et skip link er stadig nyttigt sammen med overskrifter og landmarks.' },
          0,
        ],
      ],
      explanation: {
        en: 'tabindex="-1" makes the target focusable without adding a tab stop, so activation can move focus and the user continues from the main content. A fragment link to a non-focusable element may only scroll the page, which is why the tabindex helps.',
        da: 'tabindex="-1" gør målet fokuserbart uden at tilføje et tab-stop, så aktiveringen kan flytte fokus, og brugeren fortsætter fra hovedindholdet. Et fragmentlink til et ikke-fokuserbart element kan nøjes med at rulle siden, og derfor hjælper tabindex.',
      },
    }), retired: true },
    b.matrix({
      slug: 'tabindex-target-facts.v2',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'A skip link points to `<main id="main-content" tabindex="-1">`, which contains the page’s `<h1>`. Is each statement true or false?',
        da: 'Et skip link peger på `<main id="main-content" tabindex="-1">`, som indeholder sidens `<h1>`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'tabindex="-1" allows the main element to receive focus.', da: 'tabindex="-1" lader main-elementet få fokus.' }, 0],
        [
          { en: 'tabindex="-1" makes main an extra stop during normal tab navigation.', da: 'tabindex="-1" gør main til et ekstra stop i den normale tab-navigation.' },
          1,
        ],
        [
          { en: 'tabindex="-1" helps the link move the interaction position, not only scroll the page.', da: 'tabindex="-1" hjælper linket med at flytte interaktionspositionen og ikke kun rulle siden.' },
          0,
        ],
        [
          { en: 'Without tabindex, activating the link may only scroll the page instead of moving focus.', da: 'Uden tabindex kan aktivering af linket kun rulle siden i stedet for at flytte fokus.' },
          0,
        ],
        [
          { en: 'The skip link is still useful alongside the page’s headings and landmarks.', da: 'Skip linket er stadig nyttigt sammen med sidens overskrifter og landmarks.' },
          0,
        ],
      ],
      explanation: {
        en: 'The tabindex="-1" on main lets the fragment move focus there without adding a tab stop. Without it, the link may only scroll; the skip link still complements the h1 and the page landmarks.',
        da: 'tabindex="-1" på main lader fragmentet flytte fokus dertil uden at tilføje et tab-stop. Uden det kan linket kun rulle; skip linket supplerer stadig h1 og sidens landmarks.',
      },
    }),
    { ...b.annotate({
      slug: 'skip-link-anatomy',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'Label each marked part of the skip link example.',
        da: 'Sæt den rigtige forklaring på hver markeret del af skip-link-eksemplet.',
      },
      code: '<a class="skip-link" href="#main-content">Skip to content</a>\n\n<nav aria-label="Main">\n    <a href="index.html">Home</a>\n</nav>\n\n<main id="main-content" tabindex="-1">\n    <h1>About us</h1>\n</main>',
      language: 'html',
      targets: [
        { text: 'class="skip-link"', label: 'the styling hook' },
        { text: 'href="#main-content"', label: 'the fragment' },
        { text: 'tabindex="-1"', label: 'the focus rule' },
        { text: 'aria-label="Main"', label: 'the landmark name' },
      ],
      annotations: [
        { en: 'Hides and reveals the link through CSS', da: 'Skjuler og viser linket via CSS' },
        { en: 'Points at the main region’s id', da: 'Peger på hovedområdets id' },
        { en: 'Lets the target take focus without an extra tab stop', da: 'Lader målet få fokus uden et ekstra tab-stop' },
        { en: 'Gives the navigation landmark a name', da: 'Giver navigations-landmarket et navn' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'The class is the CSS hook, the fragment targets main-content, tabindex makes that target focusable without a tab stop, and aria-label names the nav landmark.',
        da: 'Klassen er CSS-krogen, fragmentet peger på main-content, tabindex gør målet fokuserbart uden et tab-stop, og aria-label navngiver nav-landmarket.',
      },
    }), retired: true },
    b.annotate({
      slug: 'skip-link-anatomy.v2',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'Label each marked part of the skip-link example by its job.',
        da: 'Sæt den rigtige forklaring på hver markeret del af skip-link-eksemplet ud fra dens opgave.',
      },
      code: '<style>\n    .skip-link { position: absolute; transform: translateY(-200%); }\n    .skip-link:focus { transform: translateY(0); }\n</style>\n<a class="skip-link" href="#main-content">Skip to content</a>\n\n<nav aria-label="Main">\n    <a href="index.html">Home</a>\n</nav>\n\n<main id="main-content" tabindex="-1">\n    <h1>About us</h1>\n</main>',
      language: 'html',
      targets: [
        { text: 'class="skip-link"', label: 'the styling hook' },
        { text: 'href="#main-content"', label: 'the fragment' },
        { text: 'tabindex="-1"', label: 'the tabindex' },
        { text: '.skip-link:focus', label: 'the focus rule' },
      ],
      annotations: [
        { en: 'Hooks the link to the CSS that hides and reveals it', da: 'Forbinder linket med den CSS, der skjuler og viser det' },
        { en: 'Points at the main region’s id', da: 'Peger på hovedområdets id' },
        { en: 'Lets the target take focus without an extra tab stop', da: 'Lader målet få fokus uden et ekstra tab-stop' },
        { en: 'Reveals the link when it receives focus', da: 'Viser linket, når det får fokus' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'The class connects the link to the CSS, the fragment targets main-content, tabindex lets main receive focus without a tab stop, and :focus reveals the link.',
        da: 'Klassen forbinder linket med CSS’en, fragmentet peger på main-content, tabindex lader main få fokus uden et tab-stop, og :focus viser linket.',
      },
    }),
    { ...b.match({
      slug: 'skip-link-pieces',
      section: "The Target's `tabindex`",
      prompt: {
        en: 'Match each piece of the skip link to its job.',
        da: 'Match hver del af skip linket med dens opgave.',
      },
      pairs: [
        [{ code: 'href="#main-content"' }, { en: 'Points at the main region', da: 'Peger på hovedområdet' }],
        [{ code: 'transform: translateY(-200%)' }, { en: 'Moves the link outside the visible area', da: 'Flytter linket ud af det synlige område' }],
        [{ code: '.skip-link:focus' }, { en: 'Reveals the link when it receives focus', da: 'Viser linket, når det får fokus' }],
        [{ code: 'tabindex="-1"' }, { en: 'Focusable without entering the tab order', da: 'Fokuserbart uden at indgå i tab-rækkefølgen' }],
      ],
      explanation: {
        en: 'The fragment names the destination, the transform hides the link, :focus reveals it, and tabindex makes the target focusable without an extra tab stop.',
        da: 'Fragmentet angiver destinationen, transform skjuler linket, :focus viser det, og tabindex gør målet fokuserbart uden et ekstra tab-stop.',
      },
    }), retired: true },
  ],
};
