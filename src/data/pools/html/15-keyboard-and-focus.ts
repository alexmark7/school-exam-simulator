import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.15-keyboard-and-focus';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Keyboard Behaviour
    b.match({
      slug: 'key-actions',
      section: 'Keyboard Behaviour',
      prompt: {
        en: 'Match each key to what it does in normal keyboard navigation.',
        da: 'Sæt hver tast sammen med, hvad den gør i normal tastaturnavigation.',
      },
      pairs: [
        [
          { code: 'Tab' },
          { en: 'Moves to the next focusable control', da: 'Går til den næste fokuserbare kontrol' },
        ],
        [
          { code: 'Shift+Tab' },
          { en: 'Moves to the previous control', da: 'Går til den forrige kontrol' },
        ],
        [
          { code: 'Enter' },
          { en: 'Activates a link or button', da: 'Aktiverer et link eller en knap' },
        ],
        [
          { code: 'Space' },
          { en: 'Activates a focused button or toggles a checkbox', da: 'Aktiverer en fokuseret knap eller skifter en checkbox' },
        ],
        [
          { code: 'Arrow keys' },
          { en: 'Move within controls such as radio groups and selects', da: 'Flytter inden for kontroller som radiogrupper og select-elementer' },
        ],
      ],
      explanation: {
        en: 'Tab and Shift+Tab walk through the controls, Enter activates links and buttons, Space activates buttons and toggles checkboxes, and the arrow keys move inside radio groups and selects.',
        da: 'Tab og Shift+Tab går gennem kontrollerne, Enter aktiverer links og knapper, mellemrumstasten aktiverer knapper og skifter checkboxer, og piletasterne flytter inden for radiogrupper og select-elementer.',
      },
    }),
    b.single({
      slug: 'focus-target',
      section: 'Keyboard Behaviour',
      prompt: {
        en: 'A keyboard user presses Tab and a focus ring appears on the next button. What is the browser identifying?',
        da: 'En tastaturbruger trykker Tab, og der vises en fokusring på den næste knap. Hvad identificerer browseren?',
      },
      options: [
        {
          en: 'The element currently receiving keyboard input.',
          da: 'Det element, der i øjeblikket modtager tastaturinput.',
        },
        {
          en: 'The element the mouse pointer is hovering over.',
          da: 'Det element, musemarkøren holder over.',
        },
        {
          en: 'The most recently clicked element.',
          da: 'Det senest klikkede element.',
        },
        {
          en: 'The element with the highest tabindex.',
          da: 'Det element, der har den højeste tabindex.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The focus ring shows that the button currently receives keyboard input — not the hover position, the click history or the highest tabindex.',
        da: 'Fokusringen viser, at knappen i øjeblikket modtager tastaturinput — ikke musens position, klikhistorikken eller den højeste tabindex.',
      },
    }),
    b.single({
      slug: 'custom-widget-keys',
      section: 'Keyboard Behaviour',
      prompt: {
        en: 'A team builds a dropdown menu from divs with ARIA roles and their own key handling. What does it have to get right?',
        da: 'Et team bygger en dropdown-menu af div’er med ARIA-roller og egen tastaturhåndtering. Hvad skal de have helt rigtigt?',
      },
      options: [
        {
          en: 'It must implement the behaviour its semantics promise.',
          da: 'Den skal implementere den adfærd, som dens semantik lover.',
        },
        {
          en: 'It must be hidden from the Tab key.',
          da: 'Den skal skjules for Tab-tasten.',
        },
        {
          en: 'ARIA roles alone make the expected keyboard behaviour work.',
          da: 'ARIA-roller alene får den forventede tastaturadfærd til at virke.',
        },
        {
          en: 'It only needs Enter; every other key is optional.',
          da: 'Den behøver kun Enter; alle andre taster er valgfrie.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'ARIA roles tell assistive technology what a widget is; they do not make keys work. The team must script the keys the role promises.',
        da: 'ARIA-roller fortæller hjælpemidler, hvad en widget er; de får ikke taster til at virke. Teamet skal kode de taster, som rollen lover.',
      },
    }),
    { ...b.single({
      slug: 'native-focusability',
      section: 'Keyboard Behaviour',
      prompt: {
        en: 'Why can a team rely on `<a href>`, `<button>` and `<input>` without writing their own key handlers?',
        da: 'Hvorfor kan et team stole på `<a href>`, `<button>` og `<input>` uden at skrive egne tastaturhåndteringer?',
      },
      options: [
        {
          en: 'Native interactive elements participate in normal keyboard navigation.',
          da: 'Native interaktive elementer deltager i den normale tastaturnavigation.',
        },
        {
          en: 'The browser adds tabindex="0" to them automatically.',
          da: 'Browseren tilføjer automatisk tabindex="0" til dem.',
        },
        {
          en: 'They need a click handler to become focusable.',
          da: 'De behøver en klikhandler for at blive fokuserbare.',
        },
        {
          en: 'They only become focusable after tabindex="0" is added.',
          da: 'De bliver først fokuserbare, når tabindex="0" tilføjes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Native interactive elements already take part in normal keyboard navigation, so the standard keys work without extra code or tabindex.',
        da: 'Native interaktive elementer deltager allerede i den normale tastaturnavigation, så standardtasterne virker uden ekstra kode eller tabindex.',
      },
    }), retired: true },
    b.single({
      slug: 'native-focusability.v2',
      section: 'Keyboard Behaviour',
      prompt: {
        en: 'The page below uses these three native controls. Why can the team rely on them without writing their own key handlers?',
        da: 'Siden nedenfor bruger disse tre native kontroller. Hvorfor kan teamet stole på dem uden at skrive egne tastaturhåndteringer?',
      },
      code: '<a href="about.html">About</a>\n<button type="button">Save</button>\n<input type="text" aria-label="Search">',
      language: 'html',
      options: [
        {
          en: 'Native interactive elements participate in normal keyboard navigation.',
          da: 'Native interaktive elementer deltager i den normale tastaturnavigation.',
        },
        {
          en: 'The browser adds tabindex="0" to them automatically.',
          da: 'Browseren tilføjer automatisk tabindex="0" til dem.',
        },
        {
          en: 'They need a click handler to become focusable.',
          da: 'De behøver en klikhandler for at blive fokuserbare.',
        },
        {
          en: 'They only become focusable after tabindex="0" is added.',
          da: 'De bliver først fokuserbare, når tabindex="0" tilføjes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The link, button and input are native interactive elements, so they already take part in normal keyboard navigation. The standard keys work without extra code or tabindex.',
        da: 'Linket, knappen og inputfeltet er native interaktive elementer, så de deltager allerede i den normale tastaturnavigation. Standardtasterne virker uden ekstra kode eller tabindex.',
      },
    }),

    // Focus Order
    { ...b.single({
      slug: 'dom-order',
      section: 'Focus Order',
      prompt: {
        en: 'What generally determines the normal focus order of a page?',
        da: 'Hvad afgør normalt fokusrækkefølgen på en side?',
      },
      options: [
        { en: 'The DOM order.', da: 'DOM-rækkefølgen.' },
        { en: 'The visual order created by CSS.', da: 'Den visuelle rækkefølge, som CSS skaber.' },
        { en: 'The alphabetical order of the ids.', da: 'Den alfabetiske rækkefølge af id’erne.' },
        { en: 'The order in which the stylesheets load.', da: 'Den rækkefølge, stylesheets indlæses i.' },
      ],
      answer: 0,
      explanation: {
        en: 'Normal focus order generally follows DOM order; rearranging things visually with CSS does not change it.',
        da: 'Normal fokusrækkefølge følger generelt DOM-rækkefølgen; visuel omstokning med CSS ændrer den ikke.',
      },
    }), retired: true },
    b.single({
      slug: 'dom-order.v2',
      section: 'Focus Order',
      prompt: {
        en: 'The HTML lists main before aside, but the CSS places aside first visually. What generally determines the normal focus order?',
        da: 'HTML’en lister main før aside, men CSS placerer aside først visuelt. Hvad afgør normalt den normale fokusrækkefølge?',
      },
      code: '<style>\n    body { display: grid; grid-template-columns: 200px 1fr; }\n    aside { grid-column: 1; grid-row: 1; }\n    main { grid-column: 2; grid-row: 1; }\n</style>\n<main>...</main>\n<aside>...</aside>',
      language: 'html',
      options: [
        { en: 'The DOM order.', da: 'DOM-rækkefølgen.' },
        { en: 'The visual order created by CSS.', da: 'Den visuelle rækkefølge, som CSS skaber.' },
        { en: 'The alphabetical order of the ids.', da: 'Den alfabetiske rækkefølge af id’erne.' },
        { en: 'The order in which the stylesheets load.', da: 'Den rækkefølge, stylesheets indlæses i.' },
      ],
      answer: 0,
      explanation: {
        en: 'Tab order follows the DOM, so main comes before aside even though grid placement shows aside first. CSS changes the visual order, not the normal focus order.',
        da: 'Tab-rækkefølgen følger DOM’en, så main kommer før aside, selv om grid-placeringen viser aside først. CSS ændrer den visuelle rækkefølge, ikke den normale fokusrækkefølge.',
      },
    }),
    b.single({
      slug: 'css-order-trap',
      section: 'Focus Order',
      prompt: {
        en: 'In the HTML the Cancel button comes before Save. With this CSS, which button does Tab reach first?',
        da: 'I HTML’en kommer Annuller-knappen før Gem. Hvilken knap når Tab først med denne CSS?',
      },
      code: '.actions {\n    display: flex;\n}\n.actions .cancel { order: 2; }\n.actions .save { order: 1; }',
      language: 'css',
      options: [
        {
          en: 'Cancel — the focus order follows the DOM, not the visual order.',
          da: 'Annuller — fokusrækkefølgen følger DOM’en, ikke den visuelle rækkefølge.',
        },
        {
          en: 'Save — CSS order reorders keyboard focus too.',
          da: 'Gem — CSS order omstokker også tastaturfokus.',
        },
        {
          en: 'Neither — the buttons lose focusability when order is set.',
          da: 'Ingen af dem — med order sat kan knapperne ikke længere få fokus.',
        },
        {
          en: 'Both at once, because they share a row.',
          da: 'Begge på én gang, fordi de deler række.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'CSS order and grid placement change the visual order without changing keyboard order, so Tab still follows the DOM: Cancel first.',
        da: 'CSS order og grid-placering ændrer den visuelle rækkefølge uden at ændre tastaturrækkefølgen, så Tab følger stadig DOM’en: Annuller først.',
      },
    }),
    b.typed({
      slug: 'tabindex-zero',
      section: 'Focus Order',
      prompt: {
        en: 'Complete the attribute so the custom element joins normal tab navigation.',
        da: 'Udfyld attributten, så det brugerdefinerede element kommer med i normal tab-navigation.',
      },
      code: '<div class="card" {{answer}}>Focusable custom element</div>',
      expected: 'tabindex="0"',
      alternatives: ["tabindex='0'", 'tabindex=0'],
      language: 'html',
      explanation: {
        en: 'tabindex="0" adds an otherwise nonfocusable element to normal tab navigation.',
        da: 'tabindex="0" føjer et element, som ellers ikke kan fokuseres, til normal tab-navigation.',
      },
    }),
    b.typed({
      slug: 'tabindex-minus-one',
      section: 'Focus Order',
      prompt: {
        en: 'Complete the attribute so the heading can be focused by a script but is skipped by Tab.',
        da: 'Udfyld attributten, så overskriften kan fokuseres af et script, men springes over af Tab.',
      },
      code: '<h2 id="results" {{answer}}>Results</h2>',
      expected: 'tabindex="-1"',
      alternatives: ["tabindex='-1'", 'tabindex=-1'],
      language: 'html',
      explanation: {
        en: 'tabindex="-1" permits programmatic focus without adding a normal tab stop.',
        da: 'tabindex="-1" tillader programmatisk fokus uden at tilføje et normalt tabstop.',
      },
    }),
    b.single({
      slug: 'positive-tabindex-order',
      section: 'Focus Order',
      prompt: {
        en: 'A colleague sets `tabindex="7"` on a sidebar to decide exactly where it lands in the tab sequence. Why is that usually unnecessary?',
        da: 'En kollega sætter `tabindex="7"` på en sidebar for at bestemme præcis, hvor den lander i tab-rækkefølgen. Hvorfor er det normalt unødvendigt?',
      },
      options: [
        {
          en: 'Positive values create a separate priority order instead of using the normal one.',
          da: 'Positive værdier skaber en separat prioriteret rækkefølge i stedet for den normale.',
        },
        {
          en: 'The high number makes it the last stop on the page.',
          da: 'Det høje tal gør den til det sidste stop på siden.',
        },
        {
          en: 'Positive values only work on links.',
          da: 'Positive værdier virker kun på links.',
        },
        {
          en: 'The value must match the element’s position in the DOM.',
          da: 'Værdien skal svare til elementets position i DOM’en.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Positive tabindex values form a separate sequence that runs before the normal DOM order. That quickly becomes hard to maintain. Rely on DOM order instead.',
        da: 'Positive tabindex-værdier danner en separat sekvens, der køres igennem før den normale DOM-rækkefølge. Det er hurtigt svært at vedligeholde. Brug DOM-rækkefølgen i stedet.',
      },
    }),

    // Visible Focus
    b.single({
      slug: 'indicator-meaning',
      section: 'Visible Focus',
      prompt: {
        en: 'A keyboard user tabs to a button and sees a focus ring around it. What does the ring tell them?',
        da: 'En tastaturbruger tabber til en knap og ser en fokusring omkring den. Hvad fortæller ringen brugeren?',
      },
      options: [
        { en: 'Where the next keyboard action will go.', da: 'Hvor den næste tastaturhandling vil lande.' },
        { en: 'Which links have already been visited.', da: 'Hvilke links, der allerede er besøgt.' },
        { en: 'That the element has been selected.', da: 'At elementet er blevet valgt.' },
        { en: 'Which element the mouse will click.', da: 'Hvilket element, musen vil klikke på.' },
      ],
      answer: 0,
      explanation: {
        en: 'The ring shows where the next keyboard action will go; without it, keyboard users lose their place in the page.',
        da: 'Ringen viser, hvor den næste tastaturhandling vil lande; uden den mister tastaturbrugere deres sted på siden.',
      },
    }),
    b.typed({
      slug: 'outline-offset',
      section: 'Visible Focus',
      prompt: {
        en: 'Complete the declaration that moves the outline 3px away from the button’s edge.',
        da: 'Udfyld erklæringen, der flytter outline’en 3px væk fra knappens kant.',
      },
      code: 'button:focus-visible {\n    outline: 3px solid #1d4ed8;\n    {{answer}}\n}',
      expected: 'outline-offset: 3px;',
      alternatives: ['outline-offset: 3px', 'outline-offset:3px;'],
      language: 'css',
      explanation: {
        en: 'outline-offset pushes the visible indicator away from the element, so it is easier to see against the surroundings.',
        da: 'outline-offset skubber den synlige indikator væk fra elementet, så den er lettere at se mod omgivelserne.',
      },
    }),
    b.single({
      slug: 'focus-visible-behaviour',
      section: 'Visible Focus',
      prompt: {
        en: 'A developer says: "`:focus-visible` is just an alias for keyboard-only focus." What is wrong with that claim?',
        da: 'En udvikler siger: "`:focus-visible` er bare et alias for ren tastaturfokus." Hvad er der galt med det udsagn?',
      },
      options: [
        {
          en: 'The browser decides when a focus indicator is appropriate; it is not simply keyboard-only.',
          da: 'Browseren beslutter, hvornår en fokusindikator er passende; det er ikke ensbetydende med ren tastaturfokus.',
        },
        {
          en: 'It also fires on every mouse click.',
          da: 'Den udløses også ved hvert museklik.',
        },
        {
          en: 'It only matches links, not buttons.',
          da: 'Den matcher kun links, ikke knapper.',
        },
        {
          en: 'It behaves exactly like `:focus`.',
          da: 'Den opfører sig præcis som `:focus`.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`:focus-visible` uses the browser’s decision about when a focus indicator is appropriate — it is not the same as `:focus`, which applies to every focus, and it is not limited to links or dependent on JavaScript.',
        da: '`:focus-visible` bruger browserens beslutning om, hvornår en fokusindikator er passende — det er ikke det samme som `:focus`, som gælder ved al fokus, og det er ikke begrænset til links eller afhængigt af JavaScript.',
      },
    }),
    b.single({
      slug: 'outline-none-harm',
      section: 'Visible Focus',
      prompt: {
        en: 'A stylesheet removes the outline on focused links and buttons and adds nothing in its place. Which problem follows for keyboard users?',
        da: 'Et stylesheet fjerner outline’en på fokuserede links og knapper og tilføjer intet i stedet. Hvilket problem opstår for tastaturbrugere?',
      },
      code: 'a:focus,\nbutton:focus {\n    outline: none;\n}',
      language: 'css',
      options: [
        {
          en: 'They can no longer see which control the next keyboard action will go to.',
          da: 'De kan ikke længere se, hvilken kontrol den næste tastaturhandling vil lande på.',
        },
        {
          en: 'Tab stops working entirely.',
          da: 'Tab holder helt op med at virke.',
        },
        {
          en: 'The controls stop responding to Enter.',
          da: 'Kontrollerne reagerer ikke længere på Enter.',
        },
        {
          en: 'The browser moves focus back to the top of the page.',
          da: 'Browseren flytter fokus tilbage til sidens top.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The indicator shows where the next keyboard action will go; removing it without a replacement leaves keyboard users without their place.',
        da: 'Indikatoren viser, hvor den næste tastaturhandling vil lande; at fjerne den uden erstatning efterlader tastaturbrugere uden deres sted.',
      },
    }),

    // Moving Focus
    b.single({
      slug: 'when-to-move-focus',
      section: 'Moving Focus',
      prompt: {
        en: 'A script opens a dialog after the user activates a button. When should the script move focus?',
        da: 'Et script åbner en dialog, efter at brugeren har aktiveret en knap. Hvornår bør scriptet flytte fokus?',
      },
      options: [
        {
          en: 'After a meaningful context change, such as opening a dialog or navigating to a new view.',
          da: 'Efter en meningsfuld kontekstændring, for eksempel når en dialog åbnes, eller man navigerer til et nyt view.',
        },
        {
          en: 'On every small DOM update, to keep the user oriented.',
          da: 'Ved hver lille DOM-opdatering, for at holde brugeren orienteret.',
        },
        {
          en: 'Every time the user scrolls.',
          da: 'Hver gang brugeren scroller.',
        },
        {
          en: 'Never — focus may only move with Tab.',
          da: 'Aldrig — fokus må kun flyttes med Tab.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Programmatic focus belongs after a meaningful context change such as opening this dialog; moving it on every small update would interrupt the user’s position.',
        da: 'Programmatisk fokus hører hjemme efter en meningsfuld kontekstændring som at åbne denne dialog; at flytte det ved hver lille opdatering ville afbryde brugerens position.',
      },
    }),
    b.single({
      slug: 'dialog-focus-return',
      section: 'Moving Focus',
      prompt: {
        en: 'A dialog has just closed. Where should focus normally be?',
        da: 'En dialog er netop lukket. Hvor bør fokus normalt være?',
      },
      options: [
        { en: 'On the control that opened the dialog.', da: 'På den kontrol, der åbnede dialogen.' },
        { en: 'On the first heading of the page.', da: 'På sidens første overskrift.' },
        { en: 'On the first focusable control on the page.', da: 'På sidens første fokuserbare kontrol.' },
        { en: 'On the page’s main landmark.', da: 'På sidens main-landmark.' },
      ],
      answer: 0,
      explanation: {
        en: 'When a dialog closes, focus normally returns to the control that opened it, not to the first heading, first focusable control or main landmark, so the user keeps their place.',
        da: 'Når en dialog lukker, vender fokus normalt tilbage til den kontrol, der åbnede den, ikke til den første overskrift, første fokuserbare kontrol eller main-landmarket, så brugeren beholder sit sted.',
      },
    }),
    { ...b.multi({
      slug: 'modal-requirements',
      section: 'Moving Focus',
      prompt: {
        en: 'A modal dialog is about to be built. Which of these are required for it to work for keyboard users? Select all that apply.',
        da: 'En modal dialog er ved at blive bygget. Hvilke af disse kræves for at få modalen til at virke for tastaturbrugere? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Focus belongs inside the dialog when it opens.',
          da: 'Fokus hører inde i dialogen, når den åbnes.',
        },
        {
          en: 'The modal needs a reliable way to close.',
          da: 'Modalen behøver en pålidelig måde at lukke på.',
        },
        {
          en: 'The modal must not leave the user trapped.',
          da: 'Modalen må ikke efterlade brugeren fanget.',
        },
        {
          en: 'Focus should move on every small update inside the dialog.',
          da: 'Fokus bør flyttes ved hver lille opdatering inde i dialogen.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Focus goes inside when the dialog opens, the modal needs a reliable way to close and must not trap the user. Moving focus on every small update is an interruption, not a requirement.',
        da: 'Fokus flytter ind i dialogen, når den åbnes; modalen behøver en pålidelig måde at lukke på og må ikke fange brugeren. At flytte fokus ved hver lille opdatering er en afbrydelse, ikke et krav.',
      },
    }), retired: true },
    b.multi({
      slug: 'modal-requirements.v2',
      section: 'Moving Focus',
      prompt: {
        en: 'A modal dialog is built with the markup below. Which requirements must the script still meet for keyboard users? Select all that apply.',
        da: 'En modal dialog bygges med markupen nedenfor. Hvilke krav skal scriptet stadig opfylde for tastaturbrugere? Vælg alle, der passer.',
      },
      code: '<button id="open">Open settings</button>\n<div id="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">\n    <h2 id="dialog-title">Settings</h2>\n    <button id="close">Close</button>\n</div>',
      language: 'html',
      options: [
        {
          en: 'Focus must move inside the dialog when it opens.',
          da: 'Fokus skal flytte ind i dialogen, når den åbnes.',
        },
        {
          en: 'The dialog needs a reliable way to close.',
          da: 'Dialogen behøver en pålidelig måde at lukke på.',
        },
        {
          en: 'The dialog must not leave the user trapped.',
          da: 'Dialogen må ikke efterlade brugeren fanget.',
        },
        {
          en: 'Focus should move on every small update inside the dialog.',
          da: 'Fokus bør flyttes ved hver lille opdatering inde i dialogen.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The markup names the dialog and provides a Close button, but the script must move focus inside on open, return it to #open on close, and keep a reliable escape. Moving focus on every small update would interrupt the user.',
        da: 'Markupen navngiver dialogen og giver en Close-knap, men scriptet skal flytte fokus ind ved åbning, returnere det til #open ved lukning og sikre en pålidelig vej ud. At flytte fokus ved hver lille opdatering ville afbryde brugeren.',
      },
    }),
    { ...b.bug({
      slug: 'input-focus-move',
      section: 'Moving Focus',
      prompt: {
        en: 'As the user types, the counter updates — but their focus is disturbed too. Mark the line with the bug.',
        da: 'Mens brugeren taster, opdateres tælleren — men brugerens fokus forstyrres også. Markér linjen med fejlen.',
      },
      code: 'const input = document.querySelector("#search");\nconst count = document.querySelector("#count");\n\ninput.addEventListener("input", () => {\n    count.textContent = input.value.length;\n    document.querySelector("#search").focus();\n});',
      line: 6,
      explanation: {
        en: 'Line 6 moves focus on every small update, which interrupts the user’s position. The count update on line 5 is fine; focus should only move after a meaningful context change.',
        da: 'Linje 6 flytter fokus ved hver lille opdatering, hvilket afbryder brugerens position. Tælleropdateringen på linje 5 er fin; fokus bør kun flyttes efter en meningsfuld kontekstændring.',
      },
    }), retired: true },
    b.bug({
      slug: 'input-focus-move.v2',
      section: 'Moving Focus',
      prompt: {
        en: 'A search field updates its character count as the user types, but after the first character the field loses focus. Mark the line that steals focus.',
        da: 'Et søgefelt opdaterer sin tegntælling, mens brugeren taster, men efter det første tegn mister feltet fokus. Markér den linje, der stjæler fokus.',
      },
      code: 'const input = document.querySelector("#search");\nconst count = document.querySelector("#count");\n\ninput.addEventListener("input", () => {\n    count.textContent = `${input.value.length} characters`;\n    document.querySelector("#results").focus();\n});',
      line: 6,
      explanation: {
        en: 'Line 6 moves focus to the results heading on every input event, so the search field loses focus after the first character. Updating the count on line 5 is fine; focus should move only after a meaningful view change.',
        da: 'Linje 6 flytter fokus til resultatoverskriften ved hver inputhændelse, så søgefeltet mister fokus efter det første tegn. Opdateringen af tælleren på linje 5 er fin; fokus bør kun flyttes efter en meningsfuld visningsændring.',
      },
    }),
    b.single({
      slug: 'focus-programmatic',
      section: 'Moving Focus',
      prompt: {
        en: 'The script moves focus to the results heading after a view change. What lets `.focus()` work on that heading?',
        da: 'Scriptet flytter fokus til resultatoverskriften efter et visningsskifte. Hvad gør, at `.focus()` virker på den overskrift?',
      },
      code: '// The heading has tabindex="-1".\ndocument.querySelector("#results").focus();',
      options: [
        {
          en: 'tabindex="-1" permits programmatic focus without a normal tab stop.',
          da: 'tabindex="-1" tillader programmatisk fokus uden et normalt tabstop.',
        },
        {
          en: 'The heading is a link.',
          da: 'Overskriften er et link.',
        },
        {
          en: 'The browser focuses the first heading by default.',
          da: 'Browseren fokuserer den første overskrift som standard.',
        },
        {
          en: 'Any element can be focused as long as it has an id.',
          da: 'Ethvert element kan få fokus, så længe det har et id.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'tabindex="-1" makes the heading reachable by programmatic focus without adding it to normal tab navigation; an id alone does not make an element focusable.',
        da: 'tabindex="-1" gør overskriften tilgængelig for programmatisk fokus uden at føje den til normal tab-navigation; et id alene gør ikke et element fokuserbart.',
      },
    }),
  ],
};
