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
        en: 'What does the browser do with this markup?',
        da: 'Hvad gør browseren med denne markering?',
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
        en: 'The parser can close the paragraph early, so a heading may not sit inside a p. Links and other phrasing content are allowed inside a paragraph.',
        da: 'Parseren kan afslutte afsnittet for tidligt, så en overskrift må ikke ligge i et p-element. Links og andet inline-indhold må gerne ligge i et afsnit.',
      },
    }),
    b.matrix({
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
        da: 'em markerer betoning, der ændrer sætningens nyance; strong ville markere vigtighed, og i eller b markerer ingen af delene.',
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
        en: 'Importance, seriousness or urgency is strong\'s job; em marks stress emphasis that changes nuance. Nothing here is being stressed — it is a warning that must stand out.',
        da: 'Vigtighed, alvor eller hastende information er strongs opgave; em markerer betoning, der ændrer nyancen. Intet her er betonet — det er en advarsel, der skal stikke ud.',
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
        [{ code: '<em>Tuesday</em>' }, { en: 'Stress emphasis that changes the sentence\'s nuance', da: 'Betoning, der ændrer sætningens nyance' }],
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
    b.multi({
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
    }),

    // Quotations and citations
    b.matrix({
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
        da: 'Entiteterne &lt; og &gt; vises som < og >, så elementets navn kommer til at stå som tekst. Rå markering ville i stedet lave et rigtigt afsnit.',
      },
    }),
    b.typed({
      slug: 'escape-paragraph-name',
      section: 'Code, input, and output',
      prompt: {
        en: 'Complete the code sample so the browser shows the paragraph element\'s name instead of creating a paragraph.',
        da: 'Udfyld kodeeksemplet, så browseren viser afsnitselementets navn i stedet for at lave et afsnit.',
      },
      code: '<p>Use <code>{{answer}}</code> for a paragraph.</p>',
      expected: '&lt;p&gt;',
      alternatives: ['&#60;p&#62;'],
      language: 'html',
      explanation: {
        en: 'The < character in an HTML code sample must be written as &lt;, so &lt;p&gt; displays as <p>.',
        da: 'Tegnet < i et HTML-kodeeksempel skal skrives som &lt;, så &lt;p&gt; vises som <p>.',
      },
    }),
    b.bug({
      slug: 'unescaped-br-sample',
      section: 'Code, input, and output',
      prompt: {
        en: 'The page should show the line-break element\'s name as text, but the markup breaks instead. Mark the line with the bug.',
        da: 'Siden skal vise linjeskift-elementets navn som tekst, men markeringen bryder i stedet. Markér linjen med fejlen.',
      },
      code: '<h1>HTML tips</h1>\n<p>Use <code>&lt;p&gt;</code> for a paragraph.</p>\n<p>Use <code><br></code> for a line break.</p>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'The < character in a code sample must be written as &lt;, so line 3 needs <code>&lt;br&gt;</code>. The first paragraph does it right.',
        da: 'Tegnet < i et kodeeksempel skal skrives som &lt;, så linje 3 behøver <code>&lt;br&gt;</code>. Første afsnit gør det rigtigt.',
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
        en: 'The two sentences in the last paragraph should have normal spacing between them. Mark the line with the bug.',
        da: 'De to sætninger i sidste afsnit skal have normal afstand imellem sig. Markér linjen med fejlen.',
      },
      code: '<h1>Opening hours</h1>\n<p>City Library<br>12 Market Street</p>\n<p>Doors open at 10.<br><br><br>Lunch break at 12.</p>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'Repeated br elements create layout spacing; use CSS margins or padding instead. The single br in the address is a legitimate content line break.',
        da: 'Gentagne br-elementer skaber afstand i layoutet; brug i stedet CSS margins eller padding. Det enkelte br i adressen er et legitimt linjeskift i indholdet.',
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
        en: 'Complete the markup so the 2 in H2O sits low and the 2 in 10 m2 sits high.',
        da: 'Udfyld markeringen, så 2\'eren i H2O står sænket og 2\'eren i 10 m2 hævet.',
      },
      code: '<p>Water: H<{{sub}}>2</{{sub}}>O. Area: 10 m<{{sup}}>2</{{sup}}>.</p>',
      tokens: ['sub', 'sup', 'del', 'small'],
      answers: { sub: 0, sup: 1 },
      language: 'html',
      explanation: {
        en: 'sub marks subscripts and sup marks superscripts; del and small do not change a character\'s position.',
        da: 'sub markerer sænket skrift og sup markerer hævet skrift; del og small ændrer ikke et tegns placering.',
      },
    }),
    b.categorise({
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
    }),
  ],
};
