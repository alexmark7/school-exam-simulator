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
        en: 'The positions are part of the ranking, so use ol. Typing numbers into a ul leaves the list semantically unordered, even though readers can still read the numbers as text.',
        da: 'Placeringerne er en del af rangeringen, så brug ol. Hvis du skriver tallene i en ul, er listen stadig uordnet i HTML, selv om læserne kan læse tallene som tekst.',
      },
    }),
    { ...b.multi({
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
        en: 'Use ol when the order changes the meaning, as in instructions or rankings. Use ul when the order does not matter. Both use li for each item.',
        da: 'Brug ol, når rækkefølgen ændrer betydningen, fx i en vejledning eller rangliste. Brug ul, når rækkefølgen er uden betydning. Begge bruger li til hvert punkt.',
      },
    }), retired: true },
    b.multi({
      slug: 'list-choice-statements.v2',
      section: 'Ordered lists',
      prompt: {
        en: 'The page shows a recipe step list and an ingredient list. Which statements about the two lists are correct? Select all that apply.',
        da: 'Siden viser en trinliste til en opskrift og en ingrediensliste. Hvilke udsagn om de to lister er korrekte? Vælg alle, der passer.',
      },
      code: '<ol>\n    <li>Boil the water.</li>\n    <li>Add the pasta.</li>\n</ol>\n<ul>\n    <li>Salt</li>\n    <li>Pepper</li>\n</ul>',
      language: 'html',
      options: [
        { en: 'The first list is ordered because the steps must be followed in sequence.', da: 'Den første liste er ordnet, fordi trinene skal følges i rækkefølge.' },
        { en: 'The second list is unordered because the ingredients\' order does not change the meaning.', da: 'Den anden liste er uordnet, fordi ingrediensernes rækkefølge ikke ændrer betydningen.' },
        { en: 'The second list should be an ol because its items could be numbered.', da: 'Den anden liste bør være en ol, fordi punkterne kan nummereres.' },
        { en: 'Both lists use li for their items.', da: 'Begge lister bruger li til deres punkter.' },
        { en: 'The first list should be a ul because it appears before the ingredients.', da: 'Den første liste bør være en ul, fordi den står før ingredienserne.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'The recipe steps form a sequence, so they use ol; the ingredient order is irrelevant, so they use ul. Both use li, and the ability to number an item does not make a list ordered.',
        da: 'Opskriftens trin udgør en rækkefølge og bruger derfor ol; ingrediensernes rækkefølge er uden betydning og bruger derfor ul. Begge bruger li, og muligheden for at nummerere et punkt gør ikke listen ordnet.',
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
        en: 'With reversed and no start value, counting begins at the number of items: 3, 2, 1. Bronze still appears first because reversed changes the numbering, not the item order.',
        da: 'Med reversed og uden start-værdi begynder nummereringen ved antallet af punkter: 3, 2, 1. Bronze står stadig først, fordi reversed ændrer numrene, ikke rækkefølgen.',
      },
    }),
    { ...b.matrix({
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
    }), retired: true },
    b.multi({
      slug: 'numbering-attributes.v2',
      section: 'Numbering',
      prompt: {
        en: 'The list below uses start and reversed. Which statements about the numbering are correct? Select all that apply.',
        da: 'Listen nedenfor bruger start og reversed. Hvilke udsagn om nummereringen er korrekte? Vælg alle, der passer.',
      },
      code: '<ol reversed start="5">\n    <li>Bronze</li>\n    <li>Silver</li>\n    <li>Gold</li>\n</ol>',
      language: 'html',
      options: [
        { en: 'The first item is numbered 5.', da: 'Det første punkt er nummer 5.' },
        { en: 'The second item is numbered 4.', da: 'Det andet punkt er nummer 4.' },
        { en: 'The third item is numbered 3.', da: 'Det tredje punkt er nummer 3.' },
        { en: '`type="a"` would change the list into a ul.', da: '`type="a"` ville gøre listen til en ul.' },
        { en: 'CSS `list-style-type` decides whether the list is ordered.', da: 'CSS `list-style-type` afgør, om listen er ordnet.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'start="5" sets the first number, and reversed counts down from it: 5, 4, 3. type and list-style-type change only the marker style, not whether the list is ordered.',
        da: 'start="5" sætter det første tal, og reversed tæller ned derfra: 5, 4, 3. type og list-style-type ændrer kun markørens stil, ikke om listen er ordnet.',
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
    { ...b.matrix({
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
    }), retired: true },
    b.multi({
      slug: 'nested-list-rules.v2',
      section: 'Nested lists',
      prompt: {
        en: 'The list below nests a ul inside an ol. Which statements about the structure are correct? Select all that apply.',
        da: 'Listen nedenfor indlejrer en ul i en ol. Hvilke udsagn om strukturen er korrekte? Vælg alle, der passer.',
      },
      code: '<ol>\n    <li>\n        Prepare the ingredients.\n        <ul>\n            <li>Chop the garlic.</li>\n            <li>Dice the pepper.</li>\n        </ul>\n    </li>\n    <li>Cook everything.</li>\n</ol>',
      language: 'html',
      options: [
        { en: 'The nested ul is inside the first li.', da: 'Den indlejrede ul ligger inde i det første li.' },
        { en: 'The nested ul is a sibling of the first li.', da: 'Den indlejrede ul er et søskende-element til det første li.' },
        { en: 'The nested list belongs to the “Prepare the ingredients” step.', da: 'Den indlejrede liste hører til trinnet “Prepare the ingredients”.' },
        { en: 'The nested list items should be simulated with br.', da: 'De indlejrede listepunkter bør simuleres med br.' },
        { en: 'An li may contain paragraphs as well as text.', da: 'Et li kan indeholde både afsnit og tekst.' },
      ],
      answers: [0, 2, 4],
      explanation: {
        en: 'The nested ul is content of the first li and belongs to its step. A ul placed directly between the outer li elements would be a child of the outer ol instead. br does not create list items, and an li may hold paragraphs and other content.',
        da: 'Den indlejrede ul er indhold i det første li og hører til dets trin. En ul placeret direkte mellem de ydre li-elementer ville være barn af den ydre ol i stedet. br opretter ikke listepunkter, og et li kan indeholde afsnit og andet indhold.',
      },
    }),


    // Description lists
    { ...b.match({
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
    }), retired: true },
    b.bug({
      slug: 'description-list-parts.v2',
      section: 'Description lists',
      prompt: {
        en: 'The glossary should pair each term with its definition. Mark the line that uses the wrong element.',
        da: 'Ordlisten skal knytte hver term til sin definition. Markér den linje, der bruger det forkerte element.',
      },
      code: '<dl>\n    <dt>HTML</dt>\n    <dd>Describes the structure and meaning of web content.</dd>\n    <dt>CSS</dt>\n    <dt>Controls presentation and layout.</dt>\n</dl>',
      line: 5,
      language: 'html',
      explanation: {
        en: 'dt holds the term and dd holds its description. The CSS definition on line 5 is another dt, so it is marked as a second term instead of the description of CSS. Change it to `<dd>Controls presentation and layout.</dd>`.',
        da: 'dt indeholder termen, og dd indeholder beskrivelsen. CSS-definitionen på linje 5 er endnu et dt, så den markeres som en ekstra term i stedet for som beskrivelsen af CSS. Ret den til `<dd>Controls presentation and layout.</dd>`.',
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
    { ...b.matrix({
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
    }), retired: true },
    b.multi({
      slug: 'description-grouping.v2',
      section: 'Description lists',
      prompt: {
        en: 'The glossary below uses a description list. Which statements about the groupings are correct? Select all that apply.',
        da: 'Ordlisten nedenfor bruger en beskrivelsesliste. Hvilke udsagn om grupperingerne er korrekte? Vælg alle, der passer.',
      },
      code: '<dl>\n    <dt>HTML</dt>\n    <dd>Describes the structure and meaning of web content.</dd>\n    <dd>Uses elements and attributes.</dd>\n    <dt>CSS</dt>\n    <dt>Stylesheets</dt>\n    <dd>Controls presentation and layout.</dd>\n</dl>',
      language: 'html',
      options: [
        { en: 'HTML has two descriptions.', da: 'HTML har to beskrivelser.' },
        { en: 'CSS and Stylesheets share one description.', da: 'CSS og Stylesheets deler én beskrivelse.' },
        { en: 'dl is a good way to indent arbitrary content.', da: 'dl er god til at indrykke vilkårligt indhold.' },
        { en: 'dl can replace headings for section titles.', da: 'dl kan erstatte overskrifter for afsnitstitler.' },
        { en: 'A dt can have several dd elements.', da: 'En dt kan have flere dd-elementer.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'The first dt (HTML) is followed by two dd elements, and the two dt elements CSS and Stylesheets share the final dd. A description list is for real name/value relationships, not indentation or a replacement for headings.',
        da: 'Den første dt (HTML) følges af to dd-elementer, og de to dt-elementer CSS og Stylesheets deler den sidste dd. En beskrivelsesliste er til egentlige navn/værdi-forhold, ikke indrykning eller erstatning for overskrifter.',
      },
    }),


    // Navigation and marker styling
    // Retired: duplicate nav-naming scenario; 12-document-structuring.two-nav-regions.v2 keeps it.
    { ...b.single({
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
    }), retired: true },
    // Retired: aria-current is covered by 09-links.current-page-marker and 12-document-structuring.current-page-missing.
    { ...b.single({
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
        en: 'Put aria-current="page" on the link to the current page. Use CSS to mark the same link visually. aria-label changes the accessible name without marking the link as current.',
        da: 'Sæt aria-current="page" på linket til den aktuelle side. Brug CSS til at fremhæve det samme link visuelt. aria-label ændrer det tilgængelige navn uden at markere linket som aktuelt.',
      },
    }), retired: true },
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
    { ...b.matrix({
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
    }), retired: true },
    b.multi({
      slug: 'navigation-rules.v2',
      section: 'Navigation and marker styling',
      prompt: {
        en: 'The navigation below uses the stylesheet shown with it. Which statements are correct? Select all that apply.',
        da: 'Navigationen nedenfor bruger det viste stylesheet. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<style>\n    nav ul { display: flex; gap: 1rem; margin: 0; padding: 0; list-style: none; }\n</style>\n<nav aria-label="Main">\n    <ul>\n        <li><a href="index.html" aria-current="page">Home</a></li>\n        <li><a href="hours.html">Opening hours</a></li>\n    </ul>\n</nav>',
      language: 'html',
      options: [
        { en: 'The nav has the accessible name “Main”.', da: 'Navigationen har det tilgængelige navn “Main”.' },
        { en: 'The list markers are removed.', da: 'Listens markører er fjernet.' },
        { en: 'aria-current="page" marks Home as the current page.', da: 'aria-current="page" markerer Home som den aktuelle side.' },
        { en: 'display: inline on the li elements is required for this flex layout.', da: 'display: inline på li-elementerne er nødvendig for dette flex-layout.' },
        { en: 'Removing markers always removes the list announcement in every browser.', da: 'Fjernelse af markører fjerner altid listeannonceringen i alle browsere.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'aria-label names the nav, list-style: none removes the markers, and aria-current marks Home. Flex layout does not need display: inline on the items, and marker removal affects list announcements only in some browser and assistive-technology combinations.',
        da: 'aria-label giver navigationen et navn, list-style: none fjerner markørerne, og aria-current markerer Home. Flex-layout kræver ikke display: inline på punkterne, og fjernelse af markører påvirker kun listeannonceringen i nogle kombinationer af browser og hjælpemiddel.',
      },
    }),

  ],
};
