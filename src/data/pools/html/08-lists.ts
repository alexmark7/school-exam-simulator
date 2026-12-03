import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.08-lists';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Ordered lists
    b.categorise({
      slug: 'order-carries-meaning',
      section: 'Ordered lists',
      prompt: {
        en: 'Does the order of the items carry meaning? Sort each list by the element it needs.',
        da: 'Har rækkefølgen af punkterne betydning? Sortér hver liste efter det element, den skal bruge.',
      },
      categories: [
        { en: 'Ordered list (`ol`)', da: 'Ordnet liste (`ol`)' },
        { en: 'Unordered list (`ul`)', da: 'Uordnet liste (`ul`)' },
      ],
      items: [
        [{ en: 'The steps of a recipe, in the order they are performed', da: 'Trinene i en opskrift, i den rækkefølge de udføres' }, 0],
        [{ en: 'The ingredients for a cake', da: 'Ingredienserne til en kage' }, 1],
        [{ en: 'The three fastest runners, from first to third place', da: 'De tre hurtigste løbere, fra første- til tredjepladsen' }, 0],
        [{ en: 'The tools kept in a workshop', da: 'Værktøjerne i et værksted' }, 1],
        [{ en: 'The assembly instructions for a shelf', da: 'Samlevejledningen til en reol' }, 0],
        [{ en: 'The office supplies on a shopping list', da: 'Kontorartiklerne på en indkøbsliste' }, 1],
      ],
      explanation: {
        en: 'An ordered list carries sequence or ranking. An unordered list is right when reordering the items would not change the meaning, as with ingredients or supplies.',
        da: 'En ordnet liste bærer en rækkefølge eller rangering. En uordnet liste er rigtig, når en ændret rækkefølge ikke ville ændre betydningen, som med ingredienser eller kontorartikler.',
      },
    }),
    b.single({
      slug: 'race-ranking',
      section: 'Ordered lists',
      prompt: {
        en: 'A game’s leaderboard shows the five best players of the week, from first to fifth place. Which element is correct?',
        da: 'Et spils top-5-liste viser ugens fem bedste spillere, fra første- til femtepladsen. Hvilket element er korrekt?',
      },
      options: [
        { en: '`<ol>`', da: '`<ol>`' },
        { en: '`<ul>`', da: '`<ul>`' },
        { en: '`<dl>`', da: '`<dl>`' },
        { en: 'A `<ul>` with the places typed into each item, such as "1. Ada"', da: 'En `<ul>`, hvor placeringerne er skrevet ind i hvert punkt, for eksempel "1. Ada"' },
      ],
      answer: 0,
      explanation: {
        en: 'A ranking depends on sequence, so the list is ordered. Typing the numbers into a `ul` imitates the look but hides the order from assistive technology, and `dl` is for term and description pairs.',
        da: 'En rangering afhænger af rækkefølgen, så listen skal være ordnet. At skrive tallene ind i en `ul` efterligner udseendet men skjuler rækkefølgen for hjælpemidler, og `dl` er til term- og beskrivelsespar.',
      },
    }),
    b.multi({
      slug: 'list-choice-statements',
      section: 'Ordered lists',
      prompt: {
        en: 'Which statements about choosing between `ul` and `ol` are correct? Select all that apply.',
        da: 'Hvilke udsagn om valget mellem `ul` og `ol` er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Use `ol` when sequence or ranking matters.', da: 'Brug `ol`, når rækkefølge eller rangering betyder noget.' },
        { en: 'Use `ul` when changing the order would not change the meaning.', da: 'Brug `ul`, når en ændret rækkefølge ikke ville ændre betydningen.' },
        {
          en: 'Use `ol` whenever the items could be numbered, even when their order is irrelevant.',
          da: 'Brug `ol`, så snart punkterne kan nummereres, også når deres rækkefølge er ligegyldig.',
        },
        { en: 'Use `ul` for steps that must be followed in a fixed order.', da: 'Brug `ul` til trin, der skal følges i en bestemt rækkefølge.' },
        { en: 'Both `ul` and `ol` mark each item with `li`.', da: 'Både `ul` og `ol` markerer hvert punkt med `li`.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'Numbers are not the reason to choose `ol`; a real sequence is. The third option confuses “can be numbered” with “order matters”, and the fourth reverses the rule. Both lists mark items with `li`.',
        da: 'Tal er ikke grunden til at vælge `ol`; det er en egentlig rækkefølge. Det tredje udsagn forveksler “kan nummereres” med “rækkefølgen betyder noget”, og det fjerde vender reglen om. Begge lister markerer punkter med `li`.',
      },
    }),

    // Numbering
    b.single({
      slug: 'start-offset',
      section: 'Numbering',
      prompt: {
        en: 'How are the two items numbered?',
        da: 'Hvordan nummereres de to punkter?',
      },
      code: '<ol start="3">\n    <li>Third item</li>\n    <li>Fourth item</li>\n</ol>',
      language: 'html',
      options: [
        { en: '3 and 4', da: '3 og 4' },
        { en: '1 and 2', da: '1 og 2' },
        { en: '3 and 2', da: '3 og 2' },
        { en: '4 and 5', da: '4 og 5' },
      ],
      answer: 0,
      explanation: {
        en: '`start="3"` supplies the first number, and the following items count up from it: 3, then 4. Without `start`, the list would begin at 1.',
        da: '`start="3"` sætter det første tal, og de følgende punkter tæller videre derfra: 3 og derefter 4. Uden `start` ville listen begynde ved 1.',
      },
    }),
    b.single({
      slug: 'reversed-order',
      section: 'Numbering',
      prompt: {
        en: 'Which numbers does the browser show beside the items?',
        da: 'Hvilke tal viser browseren ved punkterne?',
      },
      code: '<ol reversed>\n    <li>Bronze</li>\n    <li>Silver</li>\n    <li>Gold</li>\n</ol>',
      language: 'html',
      options: [
        { en: '3, 2, 1', da: '3, 2, 1' },
        { en: '1, 2, 3', da: '1, 2, 3' },
        { en: '3, 3, 3', da: '3, 3, 3' },
        { en: '0, -1, -2', da: '0, -1, -2' },
      ],
      answer: 0,
      explanation: {
        en: '`reversed` makes the list count down from the number of items, so the markers are 3, 2 and 1. The content stays in source order: Bronze is still the first item.',
        da: '`reversed` får listen til at tælle ned fra antallet af punkter, så markørerne er 3, 2 og 1. Indholdet bliver i kildeordenen: Bronze er stadig det første punkt.',
      },
    }),
    b.matrix({
      slug: 'numbering-attributes',
      section: 'Numbering',
      prompt: {
        en: 'Is each statement about list numbering true or false?',
        da: 'Er hvert udsagn om nummerering af lister sandt eller falsk?',
      },
      rows: [
        [{ en: '`start="3"` makes the first item number 3.', da: '`start="3"` gør det første punkt til nummer 3.' }, 0],
        [{ en: '`reversed` makes the list count down.', da: '`reversed` får listen til at tælle nedad.' }, 0],
        [{ en: '`value` on an `li` can reset numbering from that item.', da: '`value` på et `li` kan nulstille nummereringen fra det punkt.' }, 0],
        [{ en: '`type="a"` turns the ordered list into an unordered list.', da: '`type="a"` gør den ordnede liste uordnet.' }, 1],
        [{ en: 'CSS `list-style-type` decides whether the list is ordered.', da: 'CSS `list-style-type` afgør, om listen er ordnet.' }, 1],
      ],
      explanation: {
        en: '`start`, `reversed` and `value` all affect numbering. `type` changes only the marker style, such as letters or Roman numerals, and CSS `list-style-type` only presents the marker; neither changes the list into a `ul`.',
        da: '`start`, `reversed` og `value` påvirker alle nummereringen. `type` ændrer kun markørens stil, for eksempel bogstaver eller romertal, og CSS `list-style-type` styrer kun markørens udseende; ingen af dem gør listen til en `ul`.',
      },
    }),
    b.typed({
      slug: 'value-resets-numbering',
      section: 'Numbering',
      prompt: {
        en: 'The race is the third step, but it must be numbered 10, and the next step must continue from 11. Complete the `li` start tag with the attribute that sets this.',
        da: 'Løbet er det tredje trin, men det skal nummereres 10, og det næste trin skal fortsætte fra 11. Udfyld `li`-starttaggen med den attribut, der sætter dette.',
      },
      code: '<ol>\n    <li>Warm up</li>\n    <li>Register</li>\n    <li {{answer}}>Race</li>\n    <li>Cool down</li>\n</ol>',
      expected: 'value="10"',
      alternatives: ["value='10'", 'value=10'],
      language: 'html',
      explanation: {
        en: '`value` on an individual `li` resets the numbering at that item, so Race becomes 10 and Cool down continues at 11. `start` would have to sit on the `ol` and would renumber every item from the beginning.',
        da: '`value` på et enkelt `li` nulstiller nummereringen ved det punkt, så Race bliver 10, og Cool down fortsætter ved 11. `start` skulle stå på `ol` og ville omnummerere alle punkter fra begyndelsen.',
      },
    }),

    // Nested lists
    b.single({
      slug: 'nested-list-position',
      section: 'Nested lists',
      prompt: {
        en: 'A step has two sub-steps. Where does the nested `ul` belong?',
        da: 'Et trin har to deltrin. Hvor hører den indlejrede `ul` hjemme?',
      },
      options: [
        { en: 'Inside the parent `li`, after the step’s text.', da: 'Inde i det overordnede `li`, efter trinnets tekst.' },
        { en: 'Directly between two `li` elements of the outer list.', da: 'Direkte mellem to `li`-elementer i den ydre liste.' },
        { en: 'Inside the `ol`, before the first `li`.', da: 'Inde i `ol`, før det første `li`.' },
        { en: 'In a `p` element after the outer list.', da: 'I et `p`-element efter den ydre liste.' },
      ],
      answer: 0,
      explanation: {
        en: 'The nested list is part of the step it belongs to, so it goes inside that step’s `li`. Placed between `li` elements it becomes a child of the outer `ol`, not of any step.',
        da: 'Den indlejrede liste er en del af det trin, den hører til, så den skal ligge inde i trinnets `li`. Placeret mellem `li`-elementer bliver den et barn af den ydre `ol` og ikke af noget trin.',
      },
    }),
    b.bug({
      slug: 'items-simulated-with-br',
      section: 'Nested lists',
      prompt: {
        en: 'The three groceries should each be a separate list item, but they appear as one item with line breaks. Mark the line with the bug.',
        da: 'De tre dagligvarer skal hver være et selvstændigt listepunkt, men de vises som ét punkt med linjeskift. Markér linjen med fejlen.',
      },
      code: '<ul>\n    <li>Apples<br>Bread<br>Milk</li>\n</ul>',
      line: 2,
      language: 'html',
      explanation: {
        en: 'Separate items are separate `li` elements, not `br` inside one item. Line 2 must become three `li` elements so each grocery is its own list item.',
        da: 'Separate punkter er separate `li`-elementer, ikke `br` inde i ét punkt. Linje 2 skal blive til tre `li`-elementer, så hver dagligvare er sit eget listepunkt.',
      },
    }),
    b.matrix({
      slug: 'nested-list-rules',
      section: 'Nested lists',
      prompt: {
        en: 'Is each statement about nested lists true or false?',
        da: 'Er hvert udsagn om indlejrede lister sandt eller falsk?',
      },
      rows: [
        [{ en: 'A nested list belongs inside its parent `li`.', da: 'En indlejret liste hører inde i det overordnede `li`.' }, 0],
        [{ en: 'An `li` can contain paragraphs as well as text.', da: 'Et `li` kan indeholde både tekst og afsnit.' }, 0],
        [{ en: 'Separate list items should be simulated with `br`.', da: 'Separate listepunkter bør simuleres med `br`.' }, 1],
        [{ en: 'A `ul` may sit directly between two `li` elements of an `ol`.', da: 'En `ul` kan stå direkte mellem to `li`-elementer i en `ol`.' }, 1],
      ],
      explanation: {
        en: 'A nested list is content of its parent item, and an item may hold paragraphs and other content. `br` does not create list items, and a list placed between items is outside every item.',
        da: 'En indlejret liste er indhold i sit overordnede punkt, og et punkt kan indeholde afsnit og andet indhold. `br` opretter ikke listepunkter, og en liste mellem punkterne står uden for alle punkter.',
      },
    }),

    // Description lists
    b.match({
      slug: 'description-list-parts',
      section: 'Description lists',
      prompt: {
        en: 'Match each element with its role in a description list.',
        da: 'Match hvert element med dets rolle i en beskrivelsesliste.',
      },
      pairs: [
        [{ code: '<dl>' }, { en: 'The description list itself', da: 'Selve beskrivelseslisten' }],
        [{ code: '<dt>' }, { en: 'A term or name', da: 'En term eller et navn' }],
        [{ code: '<dd>' }, { en: 'The description or value that belongs to the term', da: 'Beskrivelsen eller værdien, der hører til termen' }],
      ],
      explanation: {
        en: '`dl` wraps the whole description list, `dt` holds the term or name, and `dd` holds its description or value.',
        da: '`dl` omslutter hele beskrivelseslisten, `dt` indeholder termen eller navnet, og `dd` indeholder dens beskrivelse eller værdi.',
      },
    }),
    b.single({
      slug: 'glossary-choice',
      section: 'Description lists',
      prompt: {
        en: 'A page explains ten technical terms, each with a definition. Which element fits best?',
        da: 'En side forklarer ti fagtermer, hver med en definition. Hvilket element passer bedst?',
      },
      options: [
        { en: '`<dl>`', da: '`<dl>`' },
        { en: '`<ul>`', da: '`<ul>`' },
        { en: '`<ol>`', da: '`<ol>`' },
        { en: '`<p>`', da: '`<p>`' },
      ],
      answer: 0,
      explanation: {
        en: 'A glossary is a genuine name/value relationship, which is exactly what `dl` expresses. `ul` and `ol` only group items, and `p` does not connect a term to its definition.',
        da: 'En ordliste er et egentligt navn/værdi-forhold, og det er netop, hvad `dl` udtrykker. `ul` og `ol` grupperer blot punkter, og `p` forbinder ikke en term med dens definition.',
      },
    }),
    b.matrix({
      slug: 'description-grouping',
      section: 'Description lists',
      prompt: {
        en: 'Is each statement about description lists true or false?',
        da: 'Er hvert udsagn om beskrivelseslister sandt eller falsk?',
      },
      rows: [
        [{ en: 'One `dt` can have several `dd` elements.', da: 'En `dt` kan have flere `dd`-elementer.' }, 0],
        [{ en: 'Several `dt` elements can share one `dd`.', da: 'Flere `dt`-elementer kan dele én `dd`.' }, 0],
        [{ en: '`dl` is a good way to indent arbitrary content.', da: '`dl` er god til at indrykke vilkårligt indhold.' }, 1],
        [{ en: '`dl` can replace headings for section titles.', da: '`dl` kan erstatte overskrifter for afsnitstitler.' }, 1],
      ],
      explanation: {
        en: 'A term may have several descriptions, and several terms may share one. `dl` is for real name/value relationships, not for indentation or as a substitute for headings.',
        da: 'En term kan have flere beskrivelser, og flere termer kan dele én. `dl` er til egentlige navn/værdi-forhold, ikke til indrykning eller som erstatning for overskrifter.',
      },
    }),

    // Navigation and marker styling
    b.single({
      slug: 'distinct-nav-names',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'A page has a main navigation and a smaller navigation with legal links. Both are `nav` elements, so a screen reader lists two regions both called “navigation”. What should you add?',
        da: 'En side har en hovednavigation og en mindre navigation med juridiske links. Begge er `nav`-elementer, så en skærmlæser oplister to områder, der begge hedder “navigation”. Hvad skal du tilføje?',
      },
      options: [
        { en: 'A distinct `aria-label` on each `nav`, such as "Main" and "Legal".', da: 'En forskellig `aria-label` på hver `nav`, for eksempel "Main" og "Legal".' },
        { en: '`aria-current="page"` on each `nav`.', da: '`aria-current="page"` på hver `nav`.' },
        { en: '`role="navigation"` on each `nav`.', da: '`role="navigation"` på hver `nav`.' },
        { en: 'A `title` attribute on each link.', da: 'En `title`-attribut på hvert link.' },
      ],
      answer: 0,
      explanation: {
        en: 'Different navigation regions need distinct accessible names, which `aria-label` supplies. `nav` already has the navigation role, and `aria-current` marks the current page rather than naming a region.',
        da: 'Forskellige navigationsområder skal have forskellige tilgængelige navne, og det giver `aria-label`. `nav` har allerede navigation-rollen, og `aria-current` markerer den aktuelle side frem for at navngive et område.',
      },
    }),
    b.single({
      slug: 'current-page-attribute',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'In the main navigation, the link to the page being viewed should be identifiable to assistive technology. Which attribute goes on that link?',
        da: 'I hovednavigationen skal linket til den side, brugeren står på, kunne genkendes af hjælpemidler. Hvilken attribut sættes på linket?',
      },
      options: [
        { en: '`aria-current="page"`', da: '`aria-current="page"`' },
        { en: '`aria-label="page"`', da: '`aria-label="page"`' },
        { en: '`role="current"`', da: '`role="current"`' },
        { en: '`selected="page"`', da: '`selected="page"`' },
      ],
      answer: 0,
      explanation: {
        en: '`aria-current="page"` identifies the current page in a set of links, and CSS can also give it a visible active style. `aria-label` would replace the link text, and the other two attributes do not exist for this purpose.',
        da: '`aria-current="page"` angiver den aktuelle side i en samling links, og CSS kan samtidig give den en synlig aktiv stil. `aria-label` ville erstatte linkteksten, og de to andre attributter findes ikke til formålet.',
      },
    }),
    b.single({
      slug: 'reset-list-decoration',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'Which declaration block removes both the bullets and the default indentation from the navigation list?',
        da: 'Hvilken deklarationsblok fjerner både punkttegnene og den standardindrykning, navigationslisten får?',
      },
      options: [
        { en: '`list-style: none; margin: 0; padding: 0;`', da: '`list-style: none; margin: 0; padding: 0;`' },
        { en: '`list-style: none;`', da: '`list-style: none;`' },
        { en: '`display: inline; list-style: none;`', da: '`display: inline; list-style: none;`' },
        { en: '`list-style-type: none; text-decoration: none;`', da: '`list-style-type: none; text-decoration: none;`' },
      ],
      answer: 0,
      explanation: {
        en: '`list-style: none` removes the markers, and `margin: 0; padding: 0` removes the indentation the list would otherwise keep. Marker removal alone leaves the indent, and `text-decoration` affects link underlines rather than list markers.',
        da: '`list-style: none` fjerner markørerne, og `margin: 0; padding: 0` fjerner den indrykning, listen ellers beholder. Det er ikke nok kun at fjerne markørerne, og `text-decoration` påvirker linkets understregning frem for listemarkører.',
      },
    }),
    b.typed({
      slug: 'remove-list-markers',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'Complete the rule so the navigation list shows no markers. Use the property that removes the marker.',
        da: 'Udfyld reglen, så navigationslisten ikke viser punkttegn. Brug den egenskab, der fjerner markøren.',
      },
      code: 'nav ul {\n    {{answer}}\n    margin: 0;\n    padding: 0;\n}',
      expected: 'list-style: none;',
      alternatives: ['list-style-type: none;', 'list-style: none', 'list-style-type: none'],
      language: 'css',
      explanation: {
        en: '`list-style: none` (or `list-style-type: none`) removes the marker; the margin and padding declarations then remove the list’s default indentation.',
        da: '`list-style: none` (eller `list-style-type: none`) fjerner markøren; margin- og padding-deklarationerne fjerner derefter listens standardindrykning.',
      },
    }),
    b.single({
      slug: 'link-padding-area',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'The stylesheet gives each navigation link `display: block; padding: 0.75rem 1rem;`. Why is the padding applied to the link rather than only to the list item?',
        da: 'Stylesheetet giver hvert navigationslink `display: block; padding: 0.75rem 1rem;`. Hvorfor lægges padding på linket og ikke kun på listepunktet?',
      },
      options: [
        { en: 'It enlarges the clickable area of the link.', da: 'Det gør linkets klikbare område større.' },
        { en: 'It removes the list item’s marker.', da: 'Det fjerner listepunktets markør.' },
        { en: 'It makes the link open in a new tab.', da: 'Det får linket til at åbne i en ny fane.' },
        { en: 'It turns the link into a button.', da: 'Det gør linket til en knap.' },
      ],
      answer: 0,
      explanation: {
        en: 'Padding on the link itself enlarges the area that responds to a click or tap. It has no effect on markers, new tabs or the element’s role.',
        da: 'Padding på selve linket gør det område større, der reagerer på et klik eller tryk. Det påvirker ikke markører, nye faner eller elementets rolle.',
      },
    }),
    b.single({
      slug: 'role-list-announcement',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'A stylesheet removes the markers with `list-style: none`. In some browser and screen-reader combinations the list is then no longer announced as a list. What can restore the announcement?',
        da: 'Et stylesheet fjerner markørerne med `list-style: none`. I nogle kombinationer af browser og skærmlæser bliver listen derefter ikke annonceret som en liste. Hvad kan genskabe annonceringen?',
      },
      options: [
        { en: 'Putting `role="list"` on the `ul`.', da: 'At sætte `role="list"` på `ul`.' },
        { en: 'Putting `role="listitem"` on every `li`.', da: 'At sætte `role="listitem"` på hvert `li`.' },
        { en: 'Setting `display: inline` on the `li` elements.', da: 'At sætte `display: inline` på `li`-elementerne.' },
        { en: 'Putting `aria-current="page"` on the first `li`.', da: 'At sætte `aria-current="page"` på det første `li`.' },
      ],
      answer: 0,
      explanation: {
        en: '`role="list"` can restore list semantics where removing the markers also removes the announcement. `display: inline` removes marker rendering too, and `listitem` roles on their own do not recreate the list.',
        da: '`role="list"` kan genskabe listesemantikken, når fjernelsen af markører også fjerner annonceringen. `display: inline` fjerner også markørernes visning, og `listitem`-roller alene genskaber ikke listen.',
      },
    }),
    b.matrix({
      slug: 'navigation-rules',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'Is each statement about navigation and list markers true or false?',
        da: 'Er hvert udsagn om navigation og listemarkører sandt eller falsk?',
      },
      rows: [
        [{ en: 'A navigation region can contain links without a list.', da: 'Et navigationsområde kan indeholde links uden en liste.' }, 0],
        [{ en: 'List markup is useful when the links form a collection.', da: 'Listemarkup er nyttig, når linkene udgør en samling.' }, 0],
        [{ en: 'Marker removal can affect list announcements in some browser and assistive-technology combinations.', da: 'Fjernelse af markører kan påvirke listeannonceringen i nogle kombinationer af browser og hjælpemiddel.' }, 0],
        [{ en: '`display: inline` on list items keeps their normal marker rendering.', da: '`display: inline` på listepunkter bevarer deres normale markørvisning.' }, 1],
        [{ en: 'Flex layout needs the same `display: inline` workaround as marker removal.', da: 'Flex-layout kræver samme `display: inline`-workaround som fjernelse af markører.' }, 1],
      ],
      explanation: {
        en: 'A `nav` may hold links directly, and a list helps when they form a collection. Removing markers can hide the list announcement, which `role="list"` can restore. `display: inline` removes marker rendering, and flex layout avoids that workaround.',
        da: 'En `nav` kan indeholde links direkte, og en liste hjælper, når de udgør en samling. Fjernelse af markører kan skjule listeannonceringen, som `role="list"` kan genskabe. `display: inline` fjerner markørvisningen, og flex-layout undgår det trick.',
      },
    }),
  ],
};
