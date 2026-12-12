import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.05-document-structure';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Doctype and root element
    { ...b.single({
      slug: 'doctype-purpose',
      section: 'Doctype and root element',
      prompt: {
        en: 'What does <!doctype html> do for the page?',
        da: 'Hvad gør <!doctype html> for siden?',
      },
      options: [
        { en: 'It asks the browser to use standards mode.', da: 'Den beder browseren om at bruge standardtilstand.' },
        { en: 'It creates the root html element.', da: 'Den opretter rodelementet html.' },
        { en: 'It loads the page’s CSS.', da: 'Den loader sidens CSS.' },
        { en: 'It sets the document’s language.', da: 'Den sætter dokumentets sprog.' },
      ],
      answer: 0,
      explanation: {
        en: 'The doctype is a declaration, not an element: it has no closing tag and requests standards mode. The html element, with lang, is the root element.',
        da: 'Doctypen er en erklæring, ikke et element: Den har intet slut-tag og beder om standardtilstand. Elementet html med lang er rodelementet.',
      },
    }), retired: true },
    b.single({
      slug: 'doctype-purpose.v2',
      section: 'Doctype and root element',
      prompt: {
        en: 'Which line in the document requests standards mode?',
        da: 'Hvilken linje i dokumentet anmoder om standardtilstand?',
      },
      code: '<!doctype html>\n<html lang="en">\n<head>\n  <title>About</title>\n</head>\n<body>\n  <h1>About</h1>\n</body>\n</html>',
      language: 'html',
      options: [
        { en: '<!doctype html>', da: '<!doctype html>' },
        { en: '<html lang="en">', da: '<html lang="en">' },
        { en: '<head>', da: '<head>' },
        { en: '<title>About</title>', da: '<title>About</title>' },
      ],
      answer: 0,
      explanation: {
        en: 'The first line, `<!doctype html>`, is a declaration that requests standards mode. It is not an element and has no closing tag. html is the root element, lang sets the document language, and title names the page in the tab.',
        da: 'Den første linje, `<!doctype html>`, er en erklæring, der anmoder om standardtilstand. Den er ikke et element og har intet slut-tag. html er rodelementet, lang angiver dokumentsproget, og title navngiver siden i fanen.',
      },
    }),
    { ...b.matrix({
      slug: 'doctype-root-facts',
      section: 'Doctype and root element',
      prompt: {
        en: 'Is each statement about the doctype and the root element true or false?',
        da: 'Er hvert udsagn om doctypen og rodelementet sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The doctype is a declaration, not an element, and has no closing tag.',
            da: 'Doctypen er en erklæring, ikke et element, og har intet slut-tag.',
          },
          0,
        ],
        [
          { en: 'html is the root element containing head and body.', da: 'html er rodelementet, der indeholder head og body.' },
          0,
        ],
        [
          {
            en: 'lang="en" identifies the document’s language for language-aware tools.',
            da: 'lang="en" identificerer dokumentets sprog for sprogbevidste værktøjer.',
          },
          0,
        ],
        [
          { en: 'The doctype is a child element of html.', da: 'Doctypen er et barn-element af html.' },
          1,
        ],
      ],
      explanation: {
        en: 'The doctype sits before html and is a document-level declaration, not a child element. html is the root element wrapping head and body, and lang names the document’s language.',
        da: 'Doctypen står før html og er en erklæring på dokumentniveau, ikke et barn-element. html er rodelementet omkring head og body, og lang angiver dokumentets sprog.',
      },
    }), retired: true },
    b.matrix({
      slug: 'doctype-root-facts.v2',
      section: 'Doctype and root element',
      prompt: {
        en: 'A document starts with `<!doctype html>`, followed by `<html lang="en">` with `<head>` and `<body>` inside. For each statement, choose True or False.',
        da: 'Et dokument starter med `<!doctype html>`, efterfulgt af `<html lang="en">` med `<head>` og `<body>` indeni. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'The doctype is a declaration, not an element, and has no closing tag.', da: 'Doctypen er en erklæring, ikke et element, og har intet slut-tag.' }, 0],
        [{ en: 'html is the root element containing head and body.', da: 'html er rodelementet, der indeholder head og body.' }, 0],
        [{ en: 'lang="en" identifies the document’s language for language-aware tools.', da: 'lang="en" identificerer dokumentets sprog for sprogbevidste værktøjer.' }, 0],
        [{ en: 'The doctype is a child element of html.', da: 'Doctypen er et barn-element af html.' }, 1],
      ],
      explanation: {
        en: 'The doctype comes before html and is a document-level declaration. html wraps head and body, lang="en" names the language, and the doctype is not a child of html.',
        da: 'Doctypen står før html og er en erklæring på dokumentniveau. html omslutter head og body, lang="en" angiver sproget, og doctypen er ikke et barn af html.',
      },
    }),
    b.typed({
      slug: 'lang-on-span',
      section: 'Doctype and root element',
      prompt: {
        en: 'Complete the span so the word Bonjour is marked as French for pronunciation and translation tools.',
        da: 'Udfyld span’et, så ordet Bonjour markeres som fransk for udtale- og oversættelsesværktøjer.',
      },
      code: '<p>French greeting: <span {{answer}}>Bonjour</span>.</p>',
      expected: 'lang="fr"',
      alternatives: ["lang='fr'", 'lang=fr'],
      language: 'html',
      explanation: {
        en: 'A passage in another language can override the document language with lang on the element, using a valid language tag such as fr.',
        da: 'Et afsnit på et andet sprog kan tilsidesætte dokumentsproget med lang på elementet og et gyldigt sprogtag som fr.',
      },
    }),
    b.categorise({
      slug: 'valid-language-tags',
      section: 'Doctype and root element',
      prompt: {
        en: 'Which values are valid language tags for the HTML `lang` attribute?',
        da: 'Hvilke værdier er gyldige sprogtags til HTML-attributten `lang`?',
      },
      categories: [
        { en: 'Valid language tag', da: 'Gyldigt sprogtag' },
        { en: 'Not a valid tag', da: 'Ikke et gyldigt tag' },
      ],
      items: [
        [{ en: 'en', da: 'en' }, 0],
        [{ en: 'da', da: 'da' }, 0],
        [{ en: 'en-GB', da: 'en-GB' }, 0],
        [{ en: 'english', da: 'english' }, 1],
        [{ en: 'Danish', da: 'Danish' }, 1],
        [{ en: 'fr', da: 'fr' }, 0],
      ],
      explanation: {
        en: '`en`, `da` and `fr` are language subtags for English, Danish and French. `en-GB` adds the region subtag `GB` for the United Kingdom. `english` and `Danish` are names, not BCP 47 language tags.',
        da: '`en`, `da` og `fr` er sprogsubtags for engelsk, dansk og fransk. `en-GB` tilføjer regionsubtagget `GB` for Storbritannien. `english` og `Danish` er navne, ikke BCP 47-sprogtags.',
      },
    }),

    // Character encoding and viewport
    b.single({
      slug: 'missing-charset',
      section: 'Character encoding and viewport',
      prompt: {
        en: 'A page saved as UTF-8 displays “æ” and “ø” incorrectly. The server does not declare an encoding. What should the HTML declare?',
        da: 'En side gemt som UTF-8 viser “æ” og “ø” forkert. Serveren angiver ingen tegnkodning. Hvad skal HTML-koden angive?',
      },
      options: [
        { en: 'The encoding declaration <meta charset="utf-8"> early in head.', da: 'Tegnkodningserklæringen <meta charset="utf-8"> tidligt i head.' },
        { en: 'A <title> with Danish letters.', da: 'En <title> med danske bogstaver.' },
        { en: 'The viewport meta tag.', da: 'Viewport-metatagget.' },
        { en: 'A link to a Danish stylesheet.', da: 'Et link til et dansk stylesheet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The encoding declaration tells the browser how to interpret the bytes; place it early in head. UTF-8 supports text across languages, so æ and ø work once the encoding matches.',
        da: 'Tegnkodningserklæringen fortæller browseren, hvordan bytes skal tolkes; placér den tidligt i head. UTF-8 understøtter tekst på tværs af sprog, så æ og ø virker, når kodningen passer.',
      },
    }),
    b.single({
      slug: 'viewport-effect',
      section: 'Character encoding and viewport',
      prompt: {
        en: 'On a phone, what does `<meta name="viewport" content="width=device-width, initial-scale=1">` change?',
        da: 'Hvad ændrer `<meta name="viewport" content="width=device-width, initial-scale=1">` på en telefon?',
      },
      options: [
        {
          en: 'The layout viewport follows the device’s width instead of a desktop-sized default.',
          da: 'Layout-viewporten følger enhedens bredde i stedet for en standardstørrelse for desktop.',
        },
        { en: 'The page rearranges itself into a responsive layout.', da: 'Siden arrangerer sig selv i et responsivt layout.' },
        { en: 'The text is translated to the device’s language.', da: 'Teksten oversættes til enhedens sprog.' },
        {
          en: 'The browser keeps a desktop-sized layout viewport and scales the page down.',
          da: 'Browseren beholder en layout-viewport i desktop-størrelse og skalerer siden ned.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The declaration makes the layout viewport follow the device width instead of the desktop-sized default. Responsive layout still requires CSS; the declaration alone does not rearrange the page.',
        da: 'Erklæringen får layout-viewporten til at følge enhedens bredde i stedet for standardstørrelsen for desktop. Responsivt layout kræver stadig CSS; erklæringen alene arrangerer ikke siden.',
      },
    }),
    { ...b.matrix({
      slug: 'encoding-viewport-facts',
      section: 'Character encoding and viewport',
      prompt: {
        en: 'Is each statement about encoding and viewport true or false?',
        da: 'Er hvert udsagn om tegnkodning og viewport sandt eller falsk?',
      },
      rows: [
        [
          { en: 'UTF-8 supports text across languages.', da: 'UTF-8 understøtter tekst på tværs af sprog.' },
          0,
        ],
        [
          {
            en: 'The viewport declaration alone rearranges the page into a responsive layout.',
            da: 'Viewport-erklæringen alene arrangerer siden i et responsivt layout.',
          },
          1,
        ],
        [
          { en: 'The encoding declaration belongs early in head.', da: 'Tegnkodningserklæringen hører hjemme tidligt i head.' },
          0,
        ],
        [
          {
            en: 'width=device-width makes the layout viewport follow the device width.',
            da: 'width=device-width får layout-viewporten til at følge enhedens bredde.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'UTF-8 covers text in many languages and the encoding declaration sits early in head. The viewport declaration sets the viewport; building a responsive layout is CSS work.',
        da: 'UTF-8 dækker tekst på mange sprog, og tegnkodningserklæringen står tidligt i head. Viewport-erklæringen sætter viewporten; at bygge et responsivt layout er CSS-arbejde.',
      },
    }), retired: true },
    b.matrix({
      slug: 'encoding-viewport-facts.v2',
      section: 'Character encoding and viewport',
      prompt: {
        en: 'A page head contains `<meta charset="utf-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1">`. On a phone, the layout viewport follows the device width. For each statement, choose True or False.',
        da: 'En sides head indeholder `<meta charset="utf-8">` og `<meta name="viewport" content="width=device-width, initial-scale=1">`. På en telefon følger layout-viewporten enhedens bredde. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'UTF-8 supports text across languages.', da: 'UTF-8 understøtter tekst på tværs af sprog.' }, 0],
        [{ en: 'The viewport declaration alone rearranges the page into a responsive layout.', da: 'Viewport-erklæringen alene arrangerer siden i et responsivt layout.' }, 1],
        [{ en: 'The encoding declaration belongs early in head.', da: 'Tegnkodningserklæringen hører hjemme tidligt i head.' }, 0],
        [{ en: 'width=device-width makes the layout viewport follow the device width.', da: 'width=device-width får layout-viewporten til at følge enhedens bredde.' }, 0],
      ],
      explanation: {
        en: 'The charset declaration tells the browser how to decode UTF-8 text and belongs early in head. The viewport declaration makes the layout viewport follow the device width; it does not by itself create a responsive layout, which still needs CSS.',
        da: 'Charset-erklæringen fortæller browseren, hvordan UTF-8-tekst skal afkodes, og hører tidligt i head. Viewport-erklæringen får layout-viewporten til at følge enhedens bredde; den skaber ikke i sig selv et responsivt layout, som stadig kræver CSS.',
      },
    }),
    b.tokens({
      slug: 'viewport-tag-content',
      section: 'Character encoding and viewport',
      prompt: {
        en: 'Complete the viewport declaration.',
        da: 'Udfyld viewport-erklæringen.',
      },
      code: '<meta name="viewport" content="{{slot1}}, initial-scale={{slot2}}">',
      tokens: ['width=device-width', 'charset=utf-8', '1', 'device-width'],
      answers: { slot1: 0, slot2: 2 },
      language: 'html',
      explanation: {
        en: 'The viewport meta tag uses content="width=device-width, initial-scale=1", so the layout viewport follows the device width.',
        da: 'Viewport-metatagget bruger content="width=device-width, initial-scale=1", så layout-viewporten følger enhedens bredde.',
      },
    }),

    // Title and metadata
    b.single({
      slug: 'title-where-shown',
      section: 'Title and metadata',
      prompt: {
        en: 'The document contains <title>Opening hours | City Library</title>. Where does the browser show that text?',
        da: 'Dokumentet indeholder <title>Opening hours | City Library</title>. Hvor viser browseren den tekst?',
      },
      options: [
        { en: 'In the tab, and in bookmarks and history', da: 'I fanen, og i bogmærker og historik' },
        { en: 'As the largest heading on the page', da: 'Som sidens største overskrift' },
        { en: 'In the address bar as the site’s domain', da: 'I adresselinjen som sitets domæne' },
        { en: 'In a pop-up when the page opens', da: 'I en pop-up, når siden åbner' },
      ],
      answer: 0,
      explanation: {
        en: 'The title names the document in tabs, bookmarks and history. It is metadata in head, not a heading on the page.',
        da: 'Titlen navngiver dokumentet i faner, bogmærker og historik. Den er metadata i head, ikke en overskrift på siden.',
      },
    }),
    { ...b.single({
      slug: 'title-vs-h1',
      section: 'Title and metadata',
      prompt: {
        en: 'What are the roles of <title> and <h1> when they contain the same words?',
        da: 'Hvilke roller har <title> og <h1>, når de indeholder de samme ord?',
      },
      options: [
        {
          en: 'title names the document in tabs, bookmarks and history; h1 is a visible content heading.',
          da: 'title navngiver dokumentet i faner, bogmærker og historik; h1 er en synlig indholdsoverskrift.',
        },
        { en: 'They are interchangeable; one of them is enough.', da: 'De kan bruges i stedet for hinanden; én af dem er nok.' },
        { en: 'h1 shows in the tab, and title shows in the content.', da: 'h1 vises i fanen, og title vises i indholdet.' },
        { en: 'title is only for search engines, and h1 only for screen readers.', da: 'title er kun til søgemaskiner, og h1 kun til skærmlæsere.' },
      ],
      answer: 0,
      explanation: {
        en: 'title is metadata that names the document; h1 is a visible heading in the content. One is not a replacement for the other.',
        da: 'title er metadata, der navngiver dokumentet; h1 er en synlig overskrift i indholdet. Den ene er ikke en erstatning for den anden.',
      },
    }), retired: true },
    b.single({
      slug: 'title-vs-h1.v2',
      section: 'Title and metadata',
      prompt: {
        en: 'The document contains the title and heading below. Which description of their roles is correct?',
        da: 'Dokumentet indeholder titlen og overskriften nedenfor. Hvilken beskrivelse af deres roller er korrekt?',
      },
      code: '<head>\n  <title>Opening hours | City Library</title>\n</head>\n<body>\n  <h1>Opening hours</h1>\n</body>',
      language: 'html',
      options: [
        { en: 'title names the document in tabs, bookmarks and history; h1 is a visible content heading.', da: 'title navngiver dokumentet i faner, bogmærker og historik; h1 er en synlig indholdsoverskrift.' },
        { en: 'They are interchangeable; one of them is enough.', da: 'De kan bruges i stedet for hinanden; én af dem er nok.' },
        { en: 'h1 shows in the tab, and title shows in the content.', da: 'h1 vises i fanen, og title vises i indholdet.' },
        { en: 'title is only for search engines, and h1 only for screen readers.', da: 'title er kun til søgemaskiner, og h1 kun til skærmlæsere.' },
      ],
      answer: 0,
      explanation: {
        en: 'The title text appears in the tab, bookmarks and history, not as page content. The h1 appears as the visible heading in the body. They serve different roles and one does not replace the other.',
        da: 'Titelteksten vises i fanen, bogmærker og historik, ikke som sideindhold. h1 vises som den synlige overskrift i body. De har forskellige roller, og den ene erstatter ikke den anden.',
      },
    }),
    { ...b.match({
      slug: 'head-elements-roles',
      section: 'Title and metadata',
      prompt: {
        en: 'Match each head element to what it does.',
        da: 'Match hvert head-element med, hvad det gør.',
      },
      pairs: [
        [
          { code: '<title>Opening hours | City Library</title>' },
          { en: 'Names the document in tabs, bookmarks and history', da: 'Navngiver dokumentet i faner, bogmærker og historik' },
        ],
        [
          { code: '<meta name="description" content="Opening hours and contact details.">' },
          { en: 'May be used in search-result snippets', da: 'Kan bruges i tekstuddrag i søgeresultater' },
        ],
        [
          { code: '<link rel="icon" href="images/favicon.png">' },
          { en: 'The small icon associated with the page', da: 'Det lille ikon, der hører til siden' },
        ],
        [
          { code: '<meta name="author" content="City Library">' },
          { en: 'Informational metadata; no visible content', da: 'Metadata til information; intet synligt indhold' },
        ],
      ],
      explanation: {
        en: 'The title names the document, a description may feed search-result snippets, the link with rel="icon" is the favicon, and author metadata is informational only.',
        da: 'Titlen navngiver dokumentet, en beskrivelse kan bruges i tekstuddrag i søgeresultater, linket med rel="icon" er favicon’en, og author-metadata er kun til information.',
      },
    }), retired: true },
    b.match({
      slug: 'head-elements-roles.v2',
      section: 'Title and metadata',
      prompt: {
        en: 'Match each element in `<head>` to its purpose.',
        da: 'Match hvert element i `<head>` med dets formål.',
      },
      pairs: [
        [
          { code: '<title>Opening hours | City Library</title>' },
          { en: 'Names the document in tabs, bookmarks and history', da: 'Navngiver dokumentet i faner, bogmærker og historik' },
        ],
        [
          { code: '<meta name="description" content="Opening hours and contact details.">' },
          { en: 'Summarizes the page for tools such as search engines', da: 'Opsummerer siden for værktøjer som søgemaskiner' },
        ],
        [
          { code: '<link rel="icon" href="images/favicon.png">' },
          { en: 'The small icon associated with the page', da: 'Det lille ikon, der hører til siden' },
        ],
        [
          { code: '<meta name="author" content="City Library">' },
          { en: 'Identifies the page’s author', da: 'Angiver sidens forfatter' },
        ],
      ],
      explanation: {
        en: '`<title>` names the document, and `rel="icon"` points to its favicon. `name="description"` provides a summary that search engines may use in a result snippet. `name="author"` identifies the author, City Library in this example.',
        da: '`<title>` navngiver dokumentet, og `rel="icon"` henviser til sidens favicon. `name="description"` giver et kort resumé, som søgemaskiner kan bruge i søgeresultater. `name="author"` angiver forfatteren, her City Library.',
      },
    }),
    b.single({
      slug: 'keywords-ignored',
      section: 'Title and metadata',
      prompt: {
        en: 'A colleague adds `<meta name="keywords" content="library, books, opening hours">` to rank higher in search engines. What does it achieve?',
        da: 'En kollega tilføjer `<meta name="keywords" content="library, books, opening hours">` for at ranke højere i søgemaskiner. Hvad opnår det?',
      },
      options: [
        { en: 'Nothing; major search engines ignore the keywords meta tag.', da: 'Ingenting; de store søgemaskiner ignorerer keywords-metatagget.' },
        { en: 'A guaranteed first place in the results.', da: 'En garanteret førsteplads i resultaterne.' },
        { en: 'A replacement for the title element.', da: 'En erstatning for title-elementet.' },
        { en: 'A visible keyword list on the page.', da: 'En synlig nøgleordsliste på siden.' },
      ],
      answer: 0,
      explanation: {
        en: 'The old keywords meta tag is ignored by major search engines, so it achieves nothing. Metadata in head is not visible page content either.',
        da: 'Det gamle keywords-metatag ignoreres af de store søgemaskiner, så det opnår ingenting. Metadata i head er heller ikke synligt sideindhold.',
      },
    }),
    { ...b.multi({
      slug: 'metadata-facts',
      section: 'Title and metadata',
      prompt: {
        en: 'Which statements are correct? Select all that apply.',
        da: 'Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Open Graph metadata can supply titles and images for social link previews.',
          da: 'Open Graph-metadata kan levere titler og billeder til forhåndsvisninger af links på sociale medier.',
        },
        {
          en: 'A description may be used in search-result snippets; search engines can choose other text.',
          da: 'En beskrivelse kan bruges i tekstuddrag i søgeresultater; søgemaskiner kan vælge anden tekst.',
        },
        { en: 'The author metadata creates visible content on the page.', da: 'Author-metadataen skaber synligt indhold på siden.' },
        {
          en: 'A document may have several title elements to be found more often.',
          da: 'Et dokument må have flere title-elementer for at blive fundet oftere.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Open Graph supplies metadata for social previews. Search engines may use the page description or choose other text. `name="author"` records who authored the page, and each document can have only one `<title>` element.',
        da: 'Open Graph kan levere metadata til forhåndsvisninger på sociale medier. Søgemaskiner kan bruge sidens beskrivelse eller vælge en anden tekst. `name="author"` angiver sidens forfatter, og hvert dokument kan kun have ét `<title>`-element.',
      },
    }), retired: true },
    b.multi({
      slug: 'metadata-facts.v2',
      section: 'Title and metadata',
      prompt: {
        en: 'The page uses the head snippet below. Which statements are correct? Select all that apply.',
        da: 'Siden bruger head-snippet nedenfor. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<head>\n  <title>Opening hours | City Library</title>\n  <meta name="description" content="Opening hours and contact details.">\n  <meta name="author" content="City Library">\n  <meta property="og:title" content="City Library opening hours">\n</head>',
      language: 'html',
      options: [
        { en: 'Open Graph metadata can supply titles and images for social link previews.', da: 'Open Graph-metadata kan levere titler og billeder til forhåndsvisninger af links på sociale medier.' },
        { en: 'A description may be used in search-result snippets; search engines can choose other text.', da: 'En beskrivelse kan bruges i tekstuddrag i søgeresultater; søgemaskiner kan vælge anden tekst.' },
        { en: 'The author metadata creates visible content on the page.', da: 'Author-metadataen skaber synligt indhold på siden.' },
        { en: 'A document may have several title elements to be found more often.', da: 'Et dokument må have flere title-elementer for at blive fundet oftere.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The og:title meta tag can feed a social preview, and the description can feed a search snippet, though search engines may choose other text. The author meta is not visible page content, and the document has one title element.',
        da: 'og:title-metatagget kan levere en forhåndsvisning på sociale medier, og beskrivelsen kan bruges i et søgeresultat, men søgemaskiner kan vælge anden tekst. Author-metadata er ikke synligt sideindhold, og dokumentet har ét title-element.',
      },
    }),

    // Stylesheets and scripts
    { ...b.single({
      slug: 'defer-timing',
      section: 'Stylesheets and scripts',
      prompt: {
        en: 'When does an external classic script with defer run?',
        da: 'Hvornår kører et eksternt klassisk script med defer?',
      },
      options: [
        {
          en: 'After the HTML has been parsed, in document order, before DOMContentLoaded',
          da: 'Efter HTML’en er parset, i dokumentrækkefølge, før DOMContentLoaded',
        },
        { en: 'At once, blocking the parsing of the rest of the page', da: 'Med det samme, mens det blokerer parsingen af resten af siden' },
        { en: 'Only after the user has interacted with the page', da: 'Først efter, at brugeren har interageret med siden' },
        { en: 'In whichever order the downloads finish', da: 'I den rækkefølge, downloadene bliver færdige' },
      ],
      answer: 0,
      explanation: {
        en: 'defer lets parsing continue during the download and executes the script after parsing, in document order, before DOMContentLoaded.',
        da: 'defer lader parsingen fortsætte under download og kører scriptet efter parsing, i dokumentrækkefølge, før DOMContentLoaded.',
      },
    }), retired: true },
    b.single({
      slug: 'defer-timing.v2',
      section: 'Stylesheets and scripts',
      prompt: {
        en: 'When does js/menu.js run in this page?',
        da: 'Hvornår kører js/menu.js i denne side?',
      },
      code: '<body>\n  <h1>Menu</h1>\n  <script src="js/menu.js" defer></script>\n  <nav>Menu</nav>\n</body>',
      language: 'html',
      options: [
        { en: 'After the HTML has been parsed, in document order, before DOMContentLoaded', da: 'Efter HTML’en er parset, i dokumentrækkefølge, før DOMContentLoaded' },
        { en: 'At once, blocking the parsing of the rest of the page', da: 'Med det samme, mens det blokerer parsingen af resten af siden' },
        { en: 'Only after the user has interacted with the page', da: 'Først efter, at brugeren har interageret med siden' },
        { en: 'In whichever order the downloads finish', da: 'I den rækkefølge, downloadene bliver færdige' },
      ],
      answer: 0,
      explanation: {
        en: 'The defer attribute lets the browser keep parsing while js/menu.js downloads. The script runs after parsing, in document order, before DOMContentLoaded, so nav exists when it executes.',
        da: 'Defer-attributten lader browseren fortsætte parsingen, mens js/menu.js downloades. Scriptet kører efter parsingen, i dokumentrækkefølge, før DOMContentLoaded, så nav findes, når det kører.',
      },
    }),
    b.single({
      slug: 'blocking-script-order',
      section: 'Stylesheets and scripts',
      prompt: {
        en: 'In this page, js/menu.js has no defer or async and tries to use the nav element. What can happen?',
        da: 'I denne side har js/menu.js hverken defer eller async og forsøger at bruge nav-elementet. Hvad kan der ske?',
      },
      code: '<body>\n    <script src="js/menu.js"></script>\n    <nav>Menu</nav>\n</body>',
      language: 'html',
      options: [
        { en: 'The script can run before the nav element exists and find nothing.', da: 'Scriptet kan køre, før nav-elementet findes, og finde ingenting.' },
        { en: 'The browser waits for the stylesheet before running the script.', da: 'Browseren venter på stylesheetet, før scriptet kører.' },
        { en: 'The script always runs last, after all elements are parsed.', da: 'Scriptet kører altid til sidst, efter alle elementer er parset.' },
        { en: 'Nothing; browsers move scripts to the end of body.', da: 'Intet; browsere flytter scripts til slutningen af body.' },
      ],
      answer: 0,
      explanation: {
        en: 'A classic script without defer or async can block parsing and run before later elements exist, so menu.js may run while nav is not there yet.',
        da: 'Et klassisk script uden defer eller async kan blokere parsingen og køre, før senere elementer findes, så menu.js kan køre, mens nav endnu ikke er der.',
      },
    }),
    { ...b.matrix({
      slug: 'script-facts',
      section: 'Stylesheets and scripts',
      prompt: {
        en: 'Is each statement about stylesheets and scripts true or false?',
        da: 'Er hvert udsagn om stylesheets og scripts sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Module scripts (type="module") defer by default.', da: 'Module-scripts (type="module") udskydes som standard.' },
          0,
        ],
        [
          { en: 'An inline classic script gains deferred execution from a defer attribute.', da: 'Et inline klassisk script opnår udskudt kørsel med en defer-attribut.' },
          1,
        ],
        [
          { en: 'The href and src values are URLs, not local filesystem paths.', da: 'href- og src-værdierne er URL’er, ikke lokale filstier.' },
          0,
        ],
        [
          {
            en: 'Deferred classic scripts execute in document order, before DOMContentLoaded.',
            da: 'Klassiske scripts med defer kører i dokumentrækkefølge, før DOMContentLoaded.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Module scripts defer by default; an inline classic script cannot be deferred with defer. href and src hold URLs, and deferred classic scripts run in document order before DOMContentLoaded.',
        da: 'Module-scripts udskydes som standard; et inline klassisk script kan ikke udskydes med defer. href og src indeholder URL’er, og klassiske scripts med defer kører i dokumentrækkefølge før DOMContentLoaded.',
      },
    }), retired: true },
    b.matrix({
      slug: 'script-facts.v2',
      section: 'Stylesheets and scripts',
      prompt: {
        en: 'The head contains `<script src="js/classic.js" defer></script>` and `<script type="module" src="js/module.js"></script>`. The body contains `<script>console.log("inline")</script>`. For each statement, choose True or False.',
        da: 'Head indeholder `<script src="js/classic.js" defer></script>` og `<script type="module" src="js/module.js"></script>`. Body indeholder `<script>console.log("inline")</script>`. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'Module scripts (type="module") defer by default.', da: 'Module-scripts (type="module") udskydes som standard.' }, 0],
        [{ en: 'An inline classic script gains deferred execution from a defer attribute.', da: 'Et inline klassisk script opnår udskudt kørsel med en defer-attribut.' }, 1],
        [{ en: 'The script src values are URLs, not local filesystem paths.', da: 'Scriptets src-værdier er URL’er, ikke lokale filstier.' }, 0],
        [{ en: 'Deferred classic scripts execute in document order, before DOMContentLoaded.', da: 'Klassiske scripts med defer kører i dokumentrækkefølge, før DOMContentLoaded.' }, 0],
      ],
      explanation: {
        en: 'The module script defers by default, the classic script uses defer, and the inline classic script gets no deferred execution from a defer attribute. The script src values are URLs, and deferred classic scripts run in document order before DOMContentLoaded.',
        da: 'Module-scriptet udskydes som standard, det klassiske script bruger defer, og det inline klassiske script får ingen udskudt kørsel af en defer-attribut. Scriptets src-værdier er URL’er, og klassiske scripts med defer kører i dokumentrækkefølge før DOMContentLoaded.',
      },
    }),
    b.bug({
      slug: 'script-missing-defer',
      section: 'Stylesheets and scripts',
      prompt: {
        en: 'The script should download while parsing continues and run after the HTML has been parsed. The page still blocks while the script downloads. Mark the line with the bug.',
        da: 'Scriptet skal downloade, mens parsingen fortsætter, og køre efter, at HTML’en er parset. Siden blokerer stadig, mens scriptet downloader. Markér linjen med fejlen.',
      },
      code:
        '<head>\n    <meta charset="utf-8">\n    <title>Home</title>\n    <script src="js/main.js"></script>\n</head>',
      line: 4,
      language: 'html',
      explanation: {
        en: 'Add defer to the script tag on line 4. The browser can then keep parsing HTML while it downloads the script and run the script after parsing.',
        da: 'Tilføj defer til script-tagget på linje 4. Så kan browseren fortsætte med at fortolke HTML-koden under hentningen og køre scriptet bagefter.',
      },
    }),

    // Body and document tree
    { ...b.single({
      slug: 'what-is-the-dom',
      section: 'Body and document tree',
      prompt: {
        en: 'What does the browser build from the source HTML, which CSS and JavaScript then work with?',
        da: 'Hvad bygger browseren ud fra HTML-kilden, som CSS og JavaScript derefter arbejder med?',
      },
      options: [
        { en: 'The DOM tree', da: 'DOM-træet' },
        { en: 'The folder tree of the site', da: 'Sitets mappetræ' },
        { en: 'A new HTML file', da: 'En ny HTML-fil' },
        { en: 'The server’s database', da: 'Serverens database' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser parses the source HTML into a DOM tree, which CSS and JavaScript work with.',
        da: 'Browseren parser HTML-kilden til et DOM-træ, som CSS og JavaScript arbejder med.',
      },
    }), retired: true },
    b.single({
      slug: 'what-is-the-dom.v2',
      section: 'Body and document tree',
      prompt: {
        en: 'The browser parses this source. What does it build from it?',
        da: 'Browseren parser denne kilde. Hvad bygger den ud fra den?',
      },
      code: '<body>\n  <h1>About</h1>\n  <p>We make websites.</p>\n</body>',
      language: 'html',
      options: [
        { en: 'The DOM tree', da: 'DOM-træet' },
        { en: 'The folder tree of the site', da: 'Sitets mappetræ' },
        { en: 'A new HTML file', da: 'En ny HTML-fil' },
        { en: 'The server’s database', da: 'Serverens database' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser parses the source into a DOM tree: body contains an h1 and a p. CSS and JavaScript then work with that tree; it is not the folder tree, a new file, or the server database.',
        da: 'Browseren parser kilden til et DOM-træ: body indeholder et h1 og et p. CSS og JavaScript arbejder derefter med træet; det er ikke mappetræet, en ny fil eller serverens database.',
      },
    }),
    b.single({
      slug: 'implied-elements-in-devtools',
      section: 'Body and document tree',
      prompt: {
        en: 'In the developer tools, an element appears that is not in your source file, and the file has not changed. What explains this?',
        da: 'I udviklerværktøjerne vises et element, der ikke står i din kildefil, og filen er ikke ændret. Hvad forklarer det?',
      },
      options: [
        {
          en: 'The browser can insert implied elements and repair some malformed markup.',
          da: 'Browseren kan indsætte underforståede elementer og reparere en del fejlbehæftet opmærkning.',
        },
        { en: 'The editor adds elements when it saves.', da: 'Editoren tilføjer elementer, når den gemmer.' },
        { en: 'The hosting company rewrites every HTML file.', da: 'Hostingfirmaet omskriver hver HTML-fil.' },
        { en: 'CSS can create new elements in the DOM tree.', da: 'CSS kan oprette nye elementer i DOM-træet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser can insert implied elements and repair some malformed markup, so the DOM in the developer tools can differ from the source file without the file changing.',
        da: 'Browseren kan indsætte underforståede elementer og reparere en del fejlbehæftet opmærkning, så DOM’en i udviklerværktøjerne kan afvige fra kildefilen, uden at filen er ændret.',
      },
    }),
    b.match({
      slug: 'document-tree-places',
      section: 'Body and document tree',
      prompt: {
        en: 'Match each part of the document to its place in the tree.',
        da: 'Match hver del af dokumentet med sin plads i træet.',
      },
      pairs: [
        [
          { code: 'html' },
          { en: 'The root element containing head and body', da: 'Rodelementet, der indeholder head og body' },
        ],
        [
          { code: 'head' },
          { en: 'Contains metadata such as title and meta', da: 'Indeholder metadata som title og meta' },
        ],
        [
          { code: 'body' },
          { en: 'Contains the page’s content', da: 'Indeholder sidens indhold' },
        ],
        [
          { code: '<!doctype html>' },
          { en: 'A document-level node, not a child of html', da: 'En node på dokumentniveau, ikke et barn af html' },
        ],
      ],
      explanation: {
        en: 'html is the root element with head (metadata) and body (content) as children. The doctype is a document-level node, not a child of html.',
        da: 'html er rodelementet med head (metadata) og body (indhold) som børn. Doctypen er en node på dokumentniveau, ikke et barn af html.',
      },
    }),
    { ...b.single({
      slug: 'semantic-regions-in-body',
      section: 'Body and document tree',
      prompt: {
        en: 'Where do semantic regions such as nav and main belong?',
        da: 'Hvor hører semantiske regioner som nav og main hjemme?',
      },
      options: [
        { en: 'Inside body, organising the page’s content', da: 'Inde i body, hvor de organiserer sidens indhold' },
        { en: 'Inside head, next to the metadata', da: 'Inde i head, ved siden af metadataene' },
        { en: 'Outside html, before the doctype', da: 'Uden for html, før doctypen' },
        { en: 'Only in a separate JavaScript file', da: 'Kun i en separat JavaScript-fil' },
      ],
      answer: 0,
      explanation: {
        en: 'Semantic regions organise content inside the body; head holds metadata rather than ordinary visible content.',
        da: 'Semantiske regioner organiserer indholdet inde i body; head holder metadata i stedet for almindeligt synligt indhold.',
      },
    }), retired: true },
    b.single({
      slug: 'semantic-regions-in-body.v2',
      section: 'Body and document tree',
      prompt: {
        en: 'In the snippet, where do the nav and main elements belong?',
        da: 'I snippet, hvor hører nav- og main-elementerne hjemme?',
      },
      code: '<body>\n  <nav><a href="index.html">Home</a></nav>\n  <main><h1>About</h1></main>\n</body>',
      language: 'html',
      options: [
        { en: 'Inside body, organising the page’s content', da: 'Inde i body, hvor de organiserer sidens indhold' },
        { en: 'Inside head, next to the metadata', da: 'Inde i head, ved siden af metadataene' },
        { en: 'Outside html, before the doctype', da: 'Uden for html, før doctypen' },
        { en: 'Only in a separate JavaScript file', da: 'Kun i en separat JavaScript-fil' },
      ],
      answer: 0,
      explanation: {
        en: 'nav and main are visible page regions inside body: nav groups the navigation and main holds the main content. head contains metadata, and the regions do not belong outside html or in a JavaScript file.',
        da: 'nav og main er synlige sideområder inde i body: nav grupperer navigationen, og main indeholder hovedindholdet. head indeholder metadata, og områderne hører ikke uden for html eller i en JavaScript-fil.',
      },
    }),
  ],
};
