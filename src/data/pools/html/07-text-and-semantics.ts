import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.07-text-and-semantics';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Headings and paragraphs
    b.single({
      slug: 'heading-level-skip',
      section: 'Headings and paragraphs',
      prompt: {
        en: 'A student lists every heading of a library page in order. What is wrong with the hierarchy?',
        da: 'En studerende skriver alle overskrifterne på en biblioteksside i rækkefølge. Hvad er der galt med hierarkiet?',
      },
      code: '<h1>Library services</h1>\n<h2>Borrowing</h2>\n<h3>Renewals</h3>\n<h5>Renewals by post</h5>',
      language: 'html',
      options: [
        { en: 'Opening a subsection with h5 skips the levels between h3 and h5.', da: 'At åbne et underafsnit med h5 springer niveauerne mellem h3 og h5 over.' },
        { en: 'A page may use each heading level only once.', da: 'En side må kun bruge hvert overskriftsniveau én gang.' },
        { en: 'An h3 must always be followed by another h3.', da: 'En h3 skal altid følges af endnu en h3.' },
        { en: 'h5 is not a valid heading element.', da: 'h5 er ikke et gyldigt overskriftselement.' },
      ],
      answer: 0,
      explanation: {
        en: 'Do not skip levels when opening a subsection: h5 after h3 leaves h4 out. Returning from h3 to h2, on the other hand, is normal.',
        da: 'Spring ikke niveauer over, når du åbner et underafsnit: h5 efter h3 udelader h4. At vende tilbage fra h3 til h2 er derimod normalt.',
      },
    }),
    b.single({
      slug: 'paragraph-closed-early',
      section: 'Headings and paragraphs',
      prompt: {
        en: 'Which statement describes what the parser does with this markup?',
        da: 'Hvilket udsagn beskriver, hvad parseren gør med denne markup?',
      },
      code: '<p>Services available to all members. <h2>Printing</h2> Prices are low.</p>',
      language: 'html',
      options: [
        { en: 'The heading ends the paragraph; "Prices are low." is no longer inside the p element.', da: 'Overskriften afslutter afsnittet; "Prices are low." står ikke længere inde i p-elementet.' },
        { en: 'The heading becomes a child of the paragraph, exactly as written.', da: 'Overskriften bliver barn af afsnittet, præcis som skrevet.' },
        { en: 'The whole paragraph is dropped, and only the heading is shown.', da: 'Hele afsnittet fjernes, og kun overskriften vises.' },
        { en: 'The browser refuses to render the page and reports an error.', da: 'Browseren nægter at gengive siden og melder en fejl.' },
      ],
      answer: 0,
      explanation: {
        en: 'A p element cannot contain a heading. When the browser reads <h2>, it closes the paragraph, so “Prices are low.” is outside the original paragraph.',
        da: 'Et p-element må ikke indeholde en overskrift. Når browseren læser <h2>, afslutter den afsnittet, så “Prices are low.” står uden for det oprindelige afsnit.',
      },
    }),
    { ...b.matrix({
      slug: 'heading-hierarchy-facts',
      section: 'Headings and paragraphs',
      prompt: {
        en: 'Are the statements about headings true or false?',
        da: 'Er udsagnene om overskrifter sande eller falske?',
      },
      rows: [
        [{ en: 'h1–h6 express heading levels, not font sizes.', da: 'h1–h6 udtrykker overskriftsniveauer, ikke skriftstørrelser.' }, 0],
        [{ en: 'Screen readers can navigate a page by its headings.', da: 'Skærmlæsere kan navigere en side efter dens overskrifter.' }, 0],
        [{ en: 'Headings are themselves ARIA landmarks.', da: 'Overskrifter er selv ARIA-landmarks.' }, 1],
        [{ en: 'Going back from an h3 to an h2 is normal.', da: 'Det er normalt at gå tilbage fra en h3 til en h2.' }, 0],
        [{ en: 'Normally a page uses one h1 for its subject.', da: 'Normalt bruger en side én h1 til sit emne.' }, 0],
      ],
      explanation: {
        en: 'Headings carry level and structure, and screen reader users can jump between them, but headings are not ARIA landmarks. Normally one h1 names the page\'s subject; returning one level up is normal, while opening a subsection should not skip levels.',
        da: 'Overskrifter bærer niveau og struktur, og skærmlæsebrugere kan hoppe mellem dem, men overskrifter er ikke ARIA-landmarks. Normalt navngiver én h1 sidens emne; at gå et niveau tilbage er normalt, mens man ikke bør springe niveauer over, når man åbner et underafsnit.',
      },
    }), retired: true },
    b.multi({
      slug: 'heading-hierarchy-facts.v2',
      section: 'Headings and paragraphs',
      prompt: {
        en: 'A library page uses the outline below. Which statements about the hierarchy are correct? Select all that apply.',
        da: 'En biblioteksside bruger overskriftsstrukturen nedenfor. Hvilke udsagn om hierarkiet er korrekte? Vælg alle, der passer.',
      },
      code: '<h1>City Library</h1>\n<h2>Borrowing</h2>\n<h3>Renewals</h3>\n<h4>Renewals by post</h4>\n<h2>Printing</h2>',
      language: 'html',
      options: [
        { en: 'The outline skips a level between Renewals and Renewals by post.', da: 'Strukturen springer et niveau over mellem Renewals og Renewals by post.' },
        { en: 'Printing is a main section at the same level as Borrowing.', da: 'Printing er et hovedafsnit på samme niveau som Borrowing.' },
        { en: 'Renewals by post is nested under Renewals.', da: 'Renewals by post er et underafsnit til Renewals.' },
        { en: 'The page has two h2 headings.', da: 'Siden har to h2-overskrifter.' },
        { en: 'An h4 may only appear after an h3 with the same text.', da: 'En h4 må kun stå efter en h3 med samme tekst.' },
      ],
      answers: [1, 2, 3],
      explanation: {
        en: 'The outline goes h1, h2 Borrowing, h3 Renewals, h4 Renewals by post, then back to h2 Printing. No level is skipped; the two h2 headings are main sections and the h4 is a subsection of Renewals.',
        da: 'Strukturen går h1, h2 Borrowing, h3 Renewals, h4 Renewals by post og derefter tilbage til h2 Printing. Der springes intet niveau over; de to h2-overskrifter er hovedafsnit, og h4 er et underafsnit til Renewals.',
      },
    }),

    b.typed({
      slug: 'section-heading-tag',
      section: 'Headings and paragraphs',
      prompt: {
        en: 'After the Renewals subsection the page gets a new main section about printing. Write the opening tag that keeps the hierarchy right.',
        da: 'Efter underafsnittet Renewals får siden et nyt hovedafsnit om udskrivning. Skriv start-tagget, der holder hierarkiet på plads.',
      },
      code: '<h1>Library services</h1>\n<h2>Borrowing</h2>\n<h3>Renewals</h3>\n{{answer}}Printing</h2>',
      expected: '<h2>',
      alternatives: ['<H2>'],
      language: 'html',
      explanation: {
        en: 'Printing is a main section like Borrowing, so it takes an h2 under the page\'s h1.',
        da: 'Printing er et hovedafsnit ligesom Borrowing, så det får en h2 under sidens h1.',
      },
    }),

    // Emphasis and importance
    b.tokens({
      slug: 'stress-emphasis-token',
      section: 'Emphasis and importance',
      prompt: {
        en: 'Complete the sentence so Tuesday gets stress emphasis that changes what the speaker means, not added importance.',
        da: 'Udfyld sætningen, så Tuesday får betoning, der ændrer, hvad der menes, uden at tilføje vigtighed.',
      },
      code: '<p>I said <{{em}}>Tuesday</{{em}}>, not Thursday.</p>',
      tokens: ['em', 'strong', 'i', 'b'],
      answers: { em: 0 },
      language: 'html',
      explanation: {
        en: 'em marks stress that changes a sentence\'s nuance; strong would mark importance, and i or b mark neither.',
        da: 'em markerer betoning, der ændrer sætningens nuance; strong ville markere vigtighed, og i eller b markerer ingen af delene.',
      },
    }),
    b.bug({
      slug: 'importance-marked-with-em',
      section: 'Emphasis and importance',
      prompt: {
        en: 'The warning should be marked as important and urgent. Mark the line with the bug.',
        da: 'Advarslen skal markeres som vigtig og hastende. Markér linjen med fejlen.',
      },
      code: '<h1>Notices</h1>\n<p>Normal opening hours apply on other days.</p>\n<p><em>Do not enter</em> during maintenance.</p>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'Use strong around “Do not enter” to mark the warning as important. em marks stress on words that change how you read the sentence.',
        da: 'Sæt strong om “Do not enter” for at markere advarslen som vigtig. em lægger tryk på ord, så sætningen får en anden nuance.',
      },
    }),
    b.match({
      slug: 'emphasis-element-roles',
      section: 'Emphasis and importance',
      prompt: {
        en: 'Match each element with what it marks.',
        da: 'Match hvert element med det, det markerer.',
      },
      pairs: [
        [{ code: '<em>Tuesday</em>' }, { en: 'Stress emphasis that changes the sentence\'s nuance', da: 'Betoning, der ændrer sætningens nuance' }],
        [{ code: '<strong>Do not enter</strong>' }, { en: 'Importance, seriousness or urgency', da: 'Vigtighed, alvor eller hastende information' }],
        [{ code: '<i lang="la">in situ</i>' }, { en: 'An alternative voice, such as a foreign phrase', da: 'En alternativ stemme, fx en fremmed frase' }],
        [{ code: '<b>Keyword</b>' }, { en: 'Attention without importance, such as a keyword in a summary', da: 'Opmærksomhed uden vigtighed, fx et nøgleord i et resumé' }],
        [{ code: '<u>recieve</u>' }, { en: 'An annotation, such as a misspelling', da: 'En anmærkning, fx en stavefejl' }],
      ],
      explanation: {
        en: 'The five elements look like italic, bold and underline, but each marks a distinct meaning; choose CSS when only the appearance should change.',
        da: 'De fem elementer ligner kursiv, fed og understregning, men hvert af dem markerer en særegen betydning; vælg CSS, når kun udseendet skal ændres.',
      },
    }),
    { ...b.multi({
      slug: 'emphasis-advice',
      section: 'Emphasis and importance',
      prompt: {
        en: 'A page needs visual emphasis. Which statements are right? Select all that apply.',
        da: 'En side skal have visuel fremhævning. Hvilke udsagn passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Use CSS when only the appearance should change.', da: 'Brug CSS, når kun udseendet skal ændres.' },
        { en: 'Choose em or strong for their meaning, not just to get italics or bold.', da: 'Vælg em eller strong efter deres betydning, ikke bare for at få kursiv eller fed.' },
        { en: 'Underlining non-links can confuse readers.', da: 'Understregning af ikke-links kan forvirre læserne.' },
        { en: 'Use u for any text the author wants underlined.', da: 'Brug u til al tekst, forfatteren vil have understreget.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The elements carry meaning, so choose them for meaning and use CSS for appearance alone; underlining non-links can make them look like links. u marks an annotation such as a misspelling, not generic underlining.',
        da: 'Elementerne bærer betydning, så vælg dem efter betydningen og brug CSS til rent udseende; understregning af ikke-links kan få dem til at ligne links. u markerer en anmærkning som en stavefejl, ikke vilkårlig understregning.',
      },
    }), retired: true },
    b.multi({
      slug: 'emphasis-advice.v2',
      section: 'Emphasis and importance',
      prompt: {
        en: 'The sentence below uses em and strong. Which statements about the marked words are correct? Select all that apply.',
        da: 'Sætningen nedenfor bruger em og strong. Hvilke udsagn om de markerede ord er korrekte? Vælg alle, der passer.',
      },
      code: '<p>The <em>library</em> is closed on <strong>Monday</strong>.</p>',
      language: 'html',
      options: [
        { en: 'em marks stress that changes how the sentence is read.', da: 'em markerer betoning, der ændrer, hvordan sætningen læses.' },
        { en: 'strong marks Monday as important.', da: 'strong markerer, at Monday er vigtigt.' },
        { en: 'b would mark the same importance as strong.', da: 'b ville markere samme vigtighed som strong.' },
        { en: 'u is the right element for importance.', da: 'u er det rigtige element til vigtighed.' },
        { en: 'CSS is the right choice when only the appearance should change.', da: 'CSS er det rigtige valg, når kun udseendet skal ændres.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'em marks stress on “library”, while strong marks “Monday” as important. b draws attention without importance, u marks an annotation, and CSS belongs to appearance-only changes.',
        da: 'em markerer betoning af “library”, mens strong markerer “Monday” som vigtigt. b skaber opmærksomhed uden vigtighed, u markerer en anmærkning, og CSS hører til ændringer af udseendet alene.',
      },
    }),


    // Quotations and citations
    { ...b.matrix({
      slug: 'quotation-facts',
      section: 'Quotations and citations',
      prompt: {
        en: 'Are the statements about quotations true or false?',
        da: 'Er udsagnene om citater sande eller falske?',
      },
      rows: [
        [{ en: 'blockquote marks an extended quotation.', da: 'blockquote markerer et længere citat.' }, 0],
        [{ en: 'blockquote is mainly an indentation effect.', da: 'blockquote er primært en indrykningseffekt.' }, 1],
        [{ en: 'q marks an inline quotation and normally supplies quotation marks.', da: 'q markerer et citat i løbende tekst og giver normalt selv citationstegn.' }, 0],
        [{ en: 'The cite element names a work\'s title.', da: 'cite-elementet angiver et værks titel.' }, 0],
      ],
      explanation: {
        en: 'blockquote marks an extended quotation, not indentation. The cite attribute only stores the source URL as metadata; add a visible link if readers need one. The cite element identifies the work, and q marks an inline quotation.',
        da: 'blockquote markerer et længere citat, ikke en indrykning. cite-attributten gemmer kun kilde-URL\'en som metadata; tilføj et synligt link, hvis læserne skal bruge et. cite-elementet angiver værket, og q markerer et citat i løbende tekst.',
      },
    }), retired: true },
    b.multi({
      slug: 'quotation-facts.v2',
      section: 'Quotations and citations',
      prompt: {
        en: 'The page uses the quotation markup below. Which statements are correct? Select all that apply.',
        da: 'Siden bruger nedenstående citatmarkup. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<blockquote cite="https://example.com/essay">\n    <p>Clear structure makes information easier to find.</p>\n</blockquote>\n<p>From <cite>An Essay on Structure</cite>.</p>\n<p>She called it <q>a useful improvement</q>.</p>',
      language: 'html',
      options: [
        { en: 'blockquote marks an extended quotation.', da: 'blockquote markerer et længere citat.' },
        { en: 'The cite attribute creates a visible link to the essay.', da: 'cite-attributten skaber et synligt link til essayet.' },
        { en: 'The cite element names the essay\'s title.', da: 'cite-elementet angiver essayets titel.' },
        { en: 'q marks an inline quotation.', da: 'q markerer et citat i løbende tekst.' },
        { en: 'blockquote is mainly an indentation effect.', da: 'blockquote er primært en indrykningseffekt.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'blockquote marks the extended quotation, cite names the work, and q marks the inline quotation. The cite attribute only stores a source URL as metadata, so it does not create a visible link, and blockquote is not an indentation tool.',
        da: 'blockquote markerer det længere citat, cite angiver værket, og q markerer citatet i løbende tekst. cite-attributten gemmer kun en kilde-URL som metadata og skaber derfor ikke et synligt link, og blockquote er ikke et indrykningsværktøj.',
      },
    }),

    b.single({
      slug: 'quote-source-link',
      section: 'Quotations and citations',
      prompt: {
        en: 'A student wants readers to open the essay behind a blockquote. The markup shows what they wrote. What is missing?',
        da: 'En studerende vil have læserne til at åbne essayet bag citatet. Markeringen viser, hvad der er skrevet. Hvad mangler?',
      },
      code: '<blockquote cite="https://example.com/essay">\n    <p>Clear structure makes information easier to find.</p>\n</blockquote>',
      language: 'html',
      options: [
        { en: 'A visible link to the source; cite is metadata only.', da: 'Et synligt link til kilden; cite er kun metadata.' },
        { en: 'A q element inside the blockquote.', da: 'Et q-element inde i blockquoten.' },
        { en: 'An href attribute instead of cite.', da: 'En href-attribut i stedet for cite.' },
        { en: 'Nothing; browsers show the cite value under the quote.', da: 'Intet; browsere viser cite-værdien under citatet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The cite attribute supplies a source URL as metadata; it does not create a visible citation or link. Add a normal link when readers need one.',
        da: 'cite-attributten giver kilde-URL\'en som metadata; den skaber hverken synlig kildeangivelse eller link. Tilføj et almindeligt link, når læserne skal bruge ét.',
      },
    }),
    b.bug({
      slug: 'cite-holds-person',
      section: 'Quotations and citations',
      prompt: {
        en: 'The page names the essay\'s author, but one element is used wrongly. Mark the line with the bug.',
        da: 'Siden nævner essayets forfatter, men ét element bruges forkert. Markér linjen med fejlen.',
      },
      code: '<p>From <cite>An Essay on Structure</cite> (2024).</p>\n<p>Written by <cite>Anna Larsen</cite>.</p>\n<p>She called it <q>a useful improvement</q>.</p>',
      line: 2,
      language: 'html',
      explanation: {
        en: 'cite identifies a work\'s title, not a person; the author\'s name belongs as plain text.',
        da: 'cite angiver et værks titel, ikke en person; forfatterens navn skal være almindelig tekst.',
      },
    }),

    // Code, input, and output
    b.single({
      slug: 'escaped-entity-render',
      section: 'Code, input, and output',
      prompt: {
        en: 'What does the browser display in the paragraph?',
        da: 'Hvad viser browseren i afsnittet?',
      },
      code: '<p>Use <code>&lt;p&gt;</code> for a paragraph.</p>',
      language: 'html',
      options: [
        { en: 'Use <p> for a paragraph.', da: 'Use <p> for a paragraph.' },
        { en: 'Use &lt;p&gt; for a paragraph.', da: 'Use &lt;p&gt; for a paragraph.' },
        { en: 'Use for a paragraph.', da: 'Use for a paragraph.' },
        { en: 'Use <code><p></code> for a paragraph.', da: 'Use <code><p></code> for a paragraph.' },
      ],
      answer: 0,
      explanation: {
        en: 'The entities &lt; and &gt; are displayed as < and >, so the element\'s name appears as text. Raw markup would instead create a real paragraph.',
        da: 'Browseren viser &lt; og &gt; som < og >, så tagget vises som tekst. Skriver du <p> direkte i HTML-koden, fortolker browseren det som starten på et afsnit.',
      },
    }),
    b.typed({
      slug: 'escape-paragraph-name',
      section: 'Code, input, and output',
      prompt: {
        en: 'Complete the sample so it shows the opening tag <p> as text. Use character references with semicolons for both angle brackets.',
        da: 'Udfyld eksemplet, så det viser åbningstagget <p> som tekst. Brug tegnreferencer med semikolon til begge vinkelparenteser.',
      },
      code: '<p>Use <code>{{answer}}</code> for a paragraph.</p>',
      expected: '&lt;p&gt;',
      alternatives: ['&#60;p&#62;'],
      language: 'html',
      explanation: {
        en: 'Write &lt;p&gt; to display <p>. The browser decodes both references as text, so it displays the tag instead of opening a paragraph.',
        da: 'Skriv &lt;p&gt; for at vise <p>. Browseren læser tegnreferencerne som tekst og viser derfor tagget i stedet for at åbne et afsnit.',
      },
    }),
    b.bug({
      slug: 'unescaped-br-sample',
      section: 'Code, input, and output',
      prompt: {
        en: 'The page should show `<br>` as text, but the browser inserts a line break. Mark the line that causes it.',
        da: 'Siden skal vise `<br>` som tekst, men browseren indsætter et linjeskift. Markér linjen, der giver linjeskiftet.',
      },
      code: '<h1>HTML tips</h1>\n<p>Use <code>&lt;p&gt;</code> for a paragraph.</p>\n<p>Use <code><br></code> for a line break.</p>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'Write `&lt;br&gt;` on line 3 so the browser displays `<br>` as text instead of inserting a line break. The first paragraph uses the same technique.',
        da: 'Skriv `&lt;br&gt;` på linje 3, så browseren viser `<br>` som tekst i stedet for at indsætte et linjeskift. Det første afsnit bruger samme teknik.',
      },
    }),
    b.match({
      slug: 'code-input-output-roles',
      section: 'Code, input, and output',
      prompt: {
        en: 'Match each element with its role.',
        da: 'Match hvert element med dets rolle.',
      },
      pairs: [
        [{ code: '<code>name</code>' }, { en: 'Identifies code', da: 'Identificerer kode' }],
        [{ code: '<pre>...</pre>' }, { en: 'Preserves whitespace and line breaks', da: 'Bevarer mellemrum og linjeskift' }],
        [{ code: '<kbd>Ctrl</kbd>' }, { en: 'Identifies user input, such as a key', da: 'Identificerer brugerinput, fx en tast' }],
        [{ code: '<samp>Hello, Ada!</samp>' }, { en: 'Identifies sample program output', da: 'Identificerer eksempel på programoutput' }],
      ],
      explanation: {
        en: 'pre is often placed around a code block, because it keeps the source\'s spacing; kbd and samp separate the user\'s keys from the program\'s reply.',
        da: 'pre ligger ofte omkring en kodeblok, fordi den bevarer kildens mellemrum; kbd og samp adskiller brugerens taster fra programmets svar.',
      },
    }),

    // Abbreviations, definitions, and dates
    b.annotate({
      slug: 'abbr-dfn-time-parts',
      section: 'Abbreviations, definitions, and dates',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: '<p><abbr title="HyperText Markup Language">HTML</abbr> describes web content.</p>\n<p>A <dfn>landmark</dfn> is an identifiable region of a page.</p>\n<p>Reopens <time datetime="2026-11-12">12 November 2026</time>.</p>',
      targets: [
        { text: 'title="HyperText Markup Language"', label: 'the title attribute' },
        { text: '<dfn>landmark</dfn>', label: 'the dfn element' },
        { text: 'datetime="2026-11-12"', label: 'the datetime attribute' },
      ],
      annotations: [
        { en: 'Supplies the abbreviation\'s expansion as metadata', da: 'Giver forkortelsens udfoldelse som metadata' },
        { en: 'Marks the term being defined in the surrounding content', da: 'Markerer ordet, der defineres i det omgivende indhold' },
        { en: 'Provides a machine-readable date', da: 'Giver en maskinlæsbar dato' },
      ],
      answers: [0, 1, 2],
      language: 'html',
      explanation: {
        en: 'abbr can carry the expansion in title, dfn marks the defined term, and time keeps a human-readable text plus a machine-readable datetime.',
        da: 'abbr kan bære udfoldelsen i title, dfn markerer det definerede ord, og time holder en læsbar tekst plus en maskinlæsbar datetime.',
      },
    }),
    b.single({
      slug: 'visible-expansion-reason',
      section: 'Abbreviations, definitions, and dates',
      prompt: {
        en: 'Why should an unfamiliar abbreviation also be expanded visibly in the text at first use, instead of relying on the title tooltip?',
        da: 'Hvorfor skal en ukendt forkortelse også udfoldes synligt i teksten ved første brug i stedet for kun at bruge title-tooltippen?',
      },
      options: [
        { en: 'A hover tooltip is not reliably available to everyone.', da: 'En hover-tooltip er ikke pålideligt tilgængelig for alle.' },
        { en: 'abbr without visible expansion is invalid HTML.', da: 'abbr uden synlig udfoldelse er ugyldig HTML.' },
        { en: 'The title attribute is removed by every HTML validator.', da: 'title-attributten fjernes af alle HTML-validatorer.' },
        { en: 'Browsers hide the abbreviation text when title is present.', da: 'Browsere skjuler forkortelsesteksten, når title er til stede.' },
      ],
      answer: 0,
      explanation: {
        en: 'A hover tooltip is not reliably available to everyone, so the expansion should be visible on first use.',
        da: 'En hover-tooltip er ikke pålideligt tilgængelig for alle, så udfoldelsen skal være synlig ved første brug.',
      },
    }),

    // Line breaks and thematic breaks
    b.single({
      slug: 'br-versus-hr-choice',
      section: 'Line breaks and thematic breaks',
      prompt: {
        en: 'A page shows the library\'s address under its name, and later a scene change to "Later that evening". Which combination fits?',
        da: 'En side viser bibliotekets adresse under dets navn og senere et sceneskift til "Later that evening". Hvilken kombination passer?',
      },
      options: [
        { en: 'br for the address lines, hr for the change of scene.', da: 'br til adresselinjerne, hr til sceneskiftet.' },
        { en: 'hr for the address lines, br for the change of scene.', da: 'hr til adresselinjerne, br til sceneskiftet.' },
        { en: 'Both need new p elements; br and hr are deprecated.', da: 'Begge kræver nye p-elementer; br og hr er forældede.' },
        { en: 'br twice for both cases; hr is only for printed pages.', da: 'br to gange i begge tilfælde; hr er kun til udskrevne sider.' },
      ],
      answer: 0,
      explanation: {
        en: 'br marks a content line break, as in an address or poem, and hr marks a thematic change. Neither element is deprecated.',
        da: 'br markerer et linjeskift i indholdet, som i en adresse eller et digt, og hr markerer et tematisk skift. Ingen af elementerne er forældede.',
      },
    }),
    b.bug({
      slug: 'repeated-br-spacing',
      section: 'Line breaks and thematic breaks',
      prompt: {
        en: 'The opening hours should appear as one paragraph without manual line breaks. Mark the line with the bug.',
        da: 'Åbningstiderne skal vises i ét afsnit uden manuelle linjeskift. Markér linjen med fejlen.',
      },
      code: '<h1>Opening hours</h1>\n<p>City Library<br>12 Market Street</p>\n<p>Doors open at 10.<br><br><br>Lunch break at 12.</p>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'Replace the three br tags with a space so the browser wraps the two sentences normally. Keep the br in the address, where the line break is part of the content.',
        da: 'Erstat de tre br-tags med et mellemrum, så browseren kan ombryde de to sætninger normalt. Behold br i adressen, hvor linjeskiftet hører til indholdet.',
      },
    }),

    // Editorial text
    b.match({
      slug: 'editorial-element-roles',
      section: 'Editorial text',
      prompt: {
        en: 'A shop page shows prices and stock notes. Match each element with what it marks there.',
        da: 'En butiksside viser priser og lagerbemærkninger. Match hvert element med det, det markerer på siden.',
      },
      pairs: [
        [{ code: '<del>30 kr.</del>' }, { en: 'Text removed by an edit', da: 'Tekst fjernet ved en redigering' }],
        [{ code: '<ins>25 kr.</ins>' }, { en: 'Text added by an edit', da: 'Tekst tilføjet ved en redigering' }],
        [{ code: '<mark>library</mark>' }, { en: 'Relevance in the current context, as in a search result', da: 'Relevans i den aktuelle kontekst, fx i et søgeresultat' }],
        [{ code: '<s>Out of stock</s>' }, { en: 'Text that is no longer accurate or relevant', da: 'Tekst, der ikke længere er korrekt eller relevant' }],
        [{ code: '<small>Prices include tax.</small>' }, { en: 'A side comment or fine print', da: 'En bikommentar eller småtryk' }],
      ],
      explanation: {
        en: 's marks text that is no longer accurate, not an editorial deletion; del and ins record edits, and small is for fine print, not body text made smaller.',
        da: 's markerer tekst, der ikke længere er korrekt, ikke en redaktionel fjernelse; del og ins registrerer redigeringer, og small er til småtryk, ikke brødtekst gjort mindre.',
      },
    }),
    b.single({
      slug: 'fine-print-small',
      section: 'Editorial text',
      prompt: {
        en: 'A shop shows a legal note in fine print under its prices. Which element marks the note as a side comment?',
        da: 'En butik viser en juridisk note med småt under sine priser. Hvilket element markerer noten som en sidekommentar?',
      },
      options: [
        { en: '<small>', da: '<small>' },
        { en: '<s>', da: '<s>' },
        { en: '<mark>', da: '<mark>' },
        { en: '<del>', da: '<del>' },
      ],
      answer: 0,
      explanation: {
        en: 'small marks side comments and fine print; it is not for making arbitrary body text smaller. s marks text that is no longer accurate.',
        da: 'small markerer sidekommentarer og småtryk; det er ikke til at gøre vilkårlig brødtekst mindre. s markerer tekst, der ikke længere er korrekt.',
      },
    }),
    b.tokens({
      slug: 'sub-and-sup-marks',
      section: 'Editorial text',
      prompt: {
        en: 'Complete the HTML so the browser displays H₂O and 10 m².',
        da: 'Udfyld felterne i HTML-koden, så resultatet vises som H₂O og 10 m².',
      },
      code: '<p>Water: H<{{sub}}>2</{{sub}}>O. Area: 10 m<{{sup}}>2</{{sup}}>.</p>',
      tokens: ['sub', 'sup', 'del', 'small'],
      answers: { sub: 0, sup: 1 },
      language: 'html',
      explanation: {
        en: 'Use <sub>2</sub> in H₂O to lower the 2 and <sup>2</sup> in 10 m² to raise it.',
        da: 'Brug <sub>2</sub> i H₂O til at sænke 2-tallet og <sup>2</sup> i 10 m² til at hæve det.',
      },
    }),
    { ...b.categorise({
      slug: 'editorial-element-groups',
      section: 'Editorial text',
      prompt: {
        en: 'Sort each element into its group.',
        da: 'Sortér hvert element i sin gruppe.',
      },
      categories: [
        { en: 'Editorial change (del / ins)', da: 'Redaktionel ændring (del / ins)' },
        { en: 'Relevance, fine print or expired text', da: 'Relevans, småtryk eller udløbet tekst' },
      ],
      items: [
        [{ en: '<del>', da: '<del>' }, 0],
        [{ en: '<ins>', da: '<ins>' }, 0],
        [{ en: '<mark>', da: '<mark>' }, 1],
        [{ en: '<small>', da: '<small>' }, 1],
        [{ en: '<s>', da: '<s>' }, 1],
      ],
      explanation: {
        en: 'del and ins record edits; mark highlights relevance, small marks fine print, and s marks expired text.',
        da: 'del og ins registrerer redigeringer; mark fremhæver relevans, small markerer småtryk, og s markerer udløbet tekst.',
      },
    }), retired: true },
    b.categorise({
      slug: 'editorial-element-groups.v2',
      section: 'Editorial text',
      prompt: {
        en: 'A shop page shows a price change, a search match, a legal note and an expired stock label. Sort each element by the job it does.',
        da: 'En butiksside viser en prisændring, et søgeresultat, en juridisk note og en udløbet lagerstatus. Sortér hvert element efter den opgave, det løser.',
      },
      categories: [
        { en: 'Editorial deletion or insertion (`del` / `ins`)', da: 'Redaktionel sletning eller indsættelse (`del` / `ins`)' },
        { en: 'Relevance in the current context (`mark`)', da: 'Relevans i den aktuelle kontekst (`mark`)' },
        { en: 'Fine print (`small`)', da: 'Småtryk (`small`)' },
        { en: 'Text that is no longer accurate (`s`)', da: 'Tekst, der ikke længere er korrekt (`s`)' },
      ],
      items: [
        [{ en: '<del>30 kr.</del>', da: '<del>30 kr.</del>' }, 0],
        [{ en: '<ins>25 kr.</ins>', da: '<ins>25 kr.</ins>' }, 0],
        [{ en: '<mark>library</mark>', da: '<mark>library</mark>' }, 1],
        [{ en: '<small>Prices include tax.</small>', da: '<small>Priser inkluderer moms.</small>' }, 2],
        [{ en: '<s>Out of stock</s>', da: '<s>Udsolgt</s>' }, 3],
      ],
      explanation: {
        en: 'del and ins record the price edit, mark highlights the search match, small marks the legal fine print, and s marks the stock label that is no longer accurate.',
        da: 'del og ins registrerer prisændringen, mark fremhæver søgeresultatet, small markerer det juridiske småtryk, og s markerer lagerstatusen, der ikke længere er korrekt.',
      },
    }),

  ],
};
