import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.09-links';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Relative and absolute URLs
    b.single({
      slug: 'parent-directory-href',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'The current page is https://example.com/library/news/index.html. Where does the link go?',
        da: 'Den aktuelle side er https://example.com/library/news/index.html. Hvor fører linket hen?',
      },
      code: '<a href="../hours.html">Opening hours</a>',
      language: 'html',
      options: [
        { en: '/library/hours.html', da: '/library/hours.html' },
        { en: '/library/news/hours.html', da: '/library/news/hours.html' },
        { en: '/hours.html', da: '/hours.html' },
        { en: 'The browser treats ../ as invalid in a URL.', da: 'Browseren betragter ../ som ugyldigt i en URL.' },
      ],
      answer: 0,
      explanation: {
        en: '.. goes up one folder from /library/news/, so the URL resolves to /library/hours.html on the same site.',
        da: '.. går én mappe op fra /library/news/, så URL\'en bliver /library/hours.html på samme websted.',
      },
    }),
    b.single({
      slug: 'root-relative-href',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'The current page is https://example.com/library/news/index.html. Where does this link go?',
        da: 'Den aktuelle side er https://example.com/library/news/index.html. Hvor fører dette link hen?',
      },
      code: '<a href="/hours.html">Opening hours</a>',
      language: 'html',
      options: [
        { en: '/hours.html at the domain root', da: '/hours.html i domæneroden' },
        { en: '/library/hours.html', da: '/library/hours.html' },
        { en: '/library/news/hours.html', da: '/library/news/hours.html' },
        { en: 'Nowhere; a leading / makes the link unusable.', da: 'Ingen steder hen; en indledende / gør linket ubrugeligt.' },
      ],
      answer: 0,
      explanation: {
        en: 'A leading / starts at the domain root, so it points to /hours.html and leaves the /library/ folder entirely.',
        da: 'En indledende / starter i domæneroden, så den peger på /hours.html og forlader mappen /library/ helt.',
      },
    }),
    b.single({
      slug: 'github-pages-root-path',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'A project is hosted at https://name.github.io/library/, and the current page sits in /library/. The link should stay within /library/, but where does it actually point?',
        da: 'Et projekt ligger på https://name.github.io/library/, og den aktuelle side ligger i /library/. Linket skal holde sig inden for /library/, men hvor peger det reelt hen?',
      },
      code: '<a href="/hours.html">Opening hours</a>',
      language: 'html',
      options: [
        { en: 'https://name.github.io/hours.html, outside /library/', da: 'https://name.github.io/hours.html, uden for /library/' },
        { en: 'https://name.github.io/library/hours.html', da: 'https://name.github.io/library/hours.html' },
        { en: 'It stays relative to the current folder automatically.', da: 'Det bliver automatisk relativt til den aktuelle mappe.' },
        { en: 'GitHub Pages rejects every absolute path, so the link fails.', da: 'GitHub Pages afviser alle absolutte stier, så linket fejler.' },
      ],
      answer: 0,
      explanation: {
        en: 'A leading / starts at the domain root, not at a repository subpath, so /hours.html points outside /library/. A plain hours.html would stay within it.',
        da: 'En indledende / starter i domæneroden, ikke i en undermappe i repositoryet, så /hours.html peger uden for /library/. En relativ hours.html ville holde sig inden for den.',
      },
    }),
    b.matrix({
      slug: 'href-resolution-table',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'The current page is https://example.com/library/news/index.html. Which destination does each href resolve to?',
        da: 'Den aktuelle side er https://example.com/library/news/index.html. Hvilken destination fører hver href til?',
      },
      rows: [
        [{ en: 'story.html', da: 'story.html' }, 0],
        [{ en: './story.html', da: './story.html' }, 0],
        [{ en: '../hours.html', da: '../hours.html' }, 1],
        [{ en: '/hours.html', da: '/hours.html' }, 2],
      ],
      columns: [
        { en: '/library/news/story.html', da: '/library/news/story.html' },
        { en: '/library/hours.html', da: '/library/hours.html' },
        { en: '/hours.html at the domain root', da: '/hours.html i domæneroden' },
      ],
      explanation: {
        en: 'Relative URLs resolve against the document\'s base URL: the current folder /library/news/ for story.html and ./story.html, one folder up for ../hours.html, and the domain root for /hours.html.',
        da: 'Relative URL\'er løses i forhold til dokumentets base-URL: den aktuelle mappe /library/news/ for story.html og ./story.html, én mappe op for ../hours.html og domæneroden for /hours.html.',
      },
    }),
    b.typed({
      slug: 'write-parent-href',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'From a page at https://example.com/library/news/index.html, write the href value that opens /library/hours.html with a relative URL.',
        da: 'Fra en side på https://example.com/library/news/index.html, skriv href-værdien, der åbner /library/hours.html med en relativ URL.',
      },
      code: '<a href="{{answer}}">Opening hours</a>',
      expected: '../hours.html',
      alternatives: ['../../library/hours.html'],
      language: 'html',
      explanation: {
        en: '.. goes up one folder from /library/news/ to /library/, where hours.html sits. ../../library/hours.html also lands on the same file.',
        da: '.. går én mappe op fra /library/news/ til /library/, hvor hours.html ligger. ../../library/hours.html ender også på samme fil.',
      },
    }),
    b.single({
      slug: 'base-element-changes-base',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'A page sets a base element in its head. Wherever the page itself lives, what does the relative href point to?',
        da: 'En side sætter et base-element i sit head. Uanset hvor siden selv ligger, hvad peger den relative href på?',
      },
      code: '<base href="/library/">\n\n<a href="hours.html">Opening hours</a>',
      language: 'html',
      options: [
        { en: '/library/hours.html', da: '/library/hours.html' },
        { en: 'hours.html next to the page itself', da: 'hours.html ved siden af selve siden' },
        { en: '/hours.html', da: '/hours.html' },
        { en: 'The base element is ignored for relative URLs.', da: 'Base-elementet ignoreres for relative URL\'er.' },
      ],
      answer: 0,
      explanation: {
        en: 'The base element makes /library/ the starting path for relative URLs. The browser resolves hours.html to /library/hours.html on the same origin.',
        da: 'base-elementet gør /library/ til udgangspunktet for relative URL’er. Browseren fortolker derfor hours.html som /library/hours.html på samme origin.',
      },
    }),
    b.single({
      slug: 'case-sensitive-server',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'On the student\'s Windows machine, hours.HTML opens fine. On the server, the same link gives 404. What is the most likely cause?',
        da: 'På den studerendes Windows-maskine åbner hours.HTML fint. På serveren giver samme link 404. Hvad er den mest sandsynlige årsag?',
      },
      options: [
        { en: 'Server paths are often case-sensitive, and the link\'s casing does not match the file.', da: 'Serverstier er ofte case-sensitive, og linkets brug af store og små bogstaver matcher ikke filnavnet.' },
        { en: 'HTML links cannot point to .HTML files.', da: 'HTML-links kan ikke pege på .HTML-filer.' },
        { en: 'The browser cached an old version of the page.', da: 'Browseren har gemt en gammel version af siden.' },
        { en: 'Relative URLs only work on Linux servers.', da: 'Relative URL\'er virker kun på Linux-servere.' },
      ],
      answer: 0,
      explanation: {
        en: 'Paths are URLs, not local filesystem locations, and server paths are often case-sensitive even when a local filesystem is not.',
        da: 'Stier er URL\'er, ikke lokale filsystemplaceringer, og serverstier er ofte case-sensitive, selv når det lokale filsystem ikke er.',
      },
    }),
    b.single({
      slug: 'folder-url-trailing-slash',
      section: 'Relative and absolute URLs',
      prompt: {
        en: 'A site serves the same page at /news and /news/, with no redirect. Why can a relative link on that page resolve differently?',
        da: 'Et websted viser samme side på /news og /news/ uden omdirigering. Hvorfor kan et relativt link på siden pege forskellige steder hen?',
      },
      options: [
        { en: 'The browser treats /news as a file and /news/ as a folder, so the base URL differs.', da: 'Browseren behandler /news som en fil og /news/ som en mappe, så base-URL\'en er forskellig.' },
        { en: 'Relative links are disabled on URLs without a trailing slash.', da: 'Relative links er deaktiveret på URL\'er uden en afsluttende skråstreg.' },
        { en: 'The server rewrites relative links only when the URL ends in a slash.', da: 'Serveren omskriver kun relative links, når URL\'en slutter med en skråstreg.' },
        { en: 'The trailing slash changes the page\'s character encoding.', da: 'Den afsluttende skråstreg ændrer sidens tegnkodning.' },
      ],
      answer: 0,
      explanation: {
        en: 'From /news, story.html resolves to /story.html. From /news/, it resolves to /news/story.html. The browser follows the URL structure even if the server returns the same page at both addresses.',
        da: 'Fra /news peger story.html på /story.html. Fra /news/ peger det på /news/story.html. Browseren følger URL-strukturen, også hvis serveren viser samme side på begge adresser.',
      },
    }),

    // Fragments
    b.single({
      slug: 'fragment-stays-local',
      section: 'Fragments',
      prompt: {
        en: 'A user clicks the link on an already loaded page. What reaches the server?',
        da: 'En bruger klikker på linket på en allerede åben side. Hvad når serveren?',
      },
      code: '<a href="#contact">Contact details</a>',
      language: 'html',
      options: [
        { en: 'Nothing; the browser finds the element with id="contact" and scrolls to it.', da: 'Intet; browseren finder elementet med id="contact" og ruller dertil.' },
        { en: 'A request for the page with #contact appended.', da: 'En anmodning om siden med #contact tilføjet.' },
        { en: 'A request for /contact.', da: 'En anmodning om /contact.' },
        { en: 'A request, but only when the id is missing.', da: 'En anmodning, men kun når id\'en mangler.' },
      ],
      answer: 0,
      explanation: {
        en: 'The fragment after # identifies an element with a matching id and is handled by the browser; it is never sent as part of the HTTP request.',
        da: 'Fragmentet efter # identificerer et element med samme id og håndteres af browseren; det sendes aldrig som del af HTTP-anmodningen.',
      },
    }),
    b.typed({
      slug: 'heading-id-for-fragment',
      section: 'Fragments',
      prompt: {
        en: 'Add a quoted ID to the heading so the fragment link #contact points to it.',
        da: 'Tilføj et id med anførselstegn om værdien, så fragmentlinket #contact peger på overskriften.',
      },
      code: '<h2 {{answer}}>Contact</h2>',
      expected: 'id="contact"',
      alternatives: ["id='contact'"],
      language: 'html',
      explanation: {
        en: 'The fragment matches an element\'s id, and ids must be unique on the page.',
        da: 'Fragmentet svarer til et elements id, og id\'er skal være unikke på siden.',
      },
    }),
    b.single({
      slug: 'fragment-on-other-page',
      section: 'Fragments',
      prompt: {
        en: 'What does this link do when activated?',
        da: 'Hvad gør dette link, når det aktiveres?',
      },
      code: '<a href="about.html#contact">Contact on the About page</a>',
      language: 'html',
      options: [
        { en: 'Loads about.html and scrolls to the element with id="contact".', da: 'Åbner about.html og ruller til elementet med id="contact".' },
        { en: 'Loads about.html and scrolls to the text "contact".', da: 'Åbner about.html og ruller til teksten "contact".' },
        { en: 'Loads the contact page directly.', da: 'Åbner kontaktsiden direkte.' },
        { en: 'Loads about.html; the fragment is ignored.', da: 'Åbner about.html; fragmentet ignoreres.' },
      ],
      answer: 0,
      explanation: {
        en: 'The URL names the page and the fragment names the target on it, so the browser loads about.html and then scrolls to the element with id="contact".',
        da: 'URL\'en navngiver siden, og fragmentet navngiver målet på den, så browseren åbner about.html og ruller bagefter til elementet med id="contact".',
      },
    }),

    // Link content and accessible names
    b.single({
      slug: 'dialog-needs-button',
      section: 'Link content and accessible names',
      prompt: {
        en: 'A footer needs a control that opens a cookie dialog. Which implementation is appropriate?',
        da: 'En sidefod skal have en kontrol, der åbner en cookie-dialog. Hvilken implementering er passende?',
      },
      options: [
        { en: '<button> with a click handler', da: 'Et button-element med en klikhandler' },
        { en: '<a href="#">Open settings</a>', da: '<a href="#">Open settings</a>' },
        { en: '<a href="javascript:openDialog()">Open settings</a>', da: '<a href="javascript:openDialog()">Open settings</a>' },
        { en: '<a href="#dialog">Open settings</a>', da: '<a href="#dialog">Open settings</a>' },
      ],
      answer: 0,
      explanation: {
        en: 'Opening a dialog is an action, so use a button. A fragment link such as href="#dialog" navigates to a target on the page and does not open a closed dialog by itself.',
        da: 'Brug en knap til handlingen. Et fragmentlink som href="#dialog" navigerer til et mål på siden og åbner ikke i sig selv en lukket dialog.',
      },
    }),

    { ...b.multi({
      slug: 'link-content-rules',
      section: 'Link content and accessible names',
      prompt: {
        en: 'Assume these links get their accessible names from their contents. Which of these are good link practices? Select all that apply.',
        da: 'Antag, at linkene får deres tilgængelige navne fra deres indhold. Hvilke af disse er god linkpraksis? Vælg alle, der passer.',
      },
      options: [
        { en: 'An anchor may wrap a heading and an image.', da: 'Et a-element må omgive en overskrift og et billede.' },
        { en: 'A link may contain another link to save space.', da: 'Et link må indeholde et andet link for at spare plads.' },
        { en: 'An image-only link needs alt text describing its destination or purpose.', da: 'Et link, der kun består af et billede, skal have alt-tekst, der beskriver destinationen eller formålet.' },
        { en: 'File type and size belong in visible text, not only in a title tooltip.', da: 'Filtype og filstørrelse hører hjemme i synlig tekst, ikke kun i en title-tooltip.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'An anchor can wrap text, images and headings. It cannot contain another link. When an image supplies a link’s name, its `alt` describes the destination or purpose. Important details such as file type and size belong in visible text.',
        da: 'Et a-element kan omgive tekst, billeder og overskrifter. Det må ikke indeholde et andet link. Når et billede giver linket dets navn, beskriver billedets `alt` destinationen eller formålet. Vigtige detaljer som filtype og størrelse hører hjemme i den synlige tekst.',
      },
    }), retired: true },
    b.multi({
      slug: 'link-content-rules.v2',
      section: 'Link content and accessible names',
      prompt: {
        en: 'The card below is one link to the exhibition page. Which statements about it are correct? Select all that apply.',
        da: 'Kortet nedenfor er ét link til udstillingssiden. Hvilke udsagn om det er korrekte? Vælg alle, der passer.',
      },
      code: '<a href="exhibition.html">\n    <img src="images/exhibition.jpg" alt="" width="400" height="250">\n    <h2>Summer exhibition</h2>\n</a>',
      language: 'html',
      options: [
        { en: 'The empty alt is appropriate because the visible heading already names the link.', da: 'Den tomme alt er passende, fordi den synlige overskrift allerede navngiver linket.' },
        { en: 'An anchor may contain a heading and an image, but not another link or button.', da: 'Et a-element må indeholde en overskrift og et billede, men ikke et andet link eller en knap.' },
        { en: 'The heading must be outside the anchor because headings are not allowed inside links.', da: 'Overskriften skal stå uden for a-elementet, fordi overskrifter ikke må ligge i links.' },
        { en: 'An image-only link could use alt="" because the image is decorative.', da: 'Et link med kun et billede kan bruge alt="", fordi billedet er dekorativt.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The heading supplies the card link\'s name, so the poster is decorative and alt="" is right. An anchor may wrap headings and images, but it must not contain another link or button. If the image were the link\'s only content, empty alt would leave the link unnamed; the alt would then describe the destination or purpose.',
        da: 'Overskriften giver kortets link sit navn, så plakaten er dekorativ, og alt="" er rigtigt. Et a-element må omgive overskrifter og billeder, men må ikke indeholde et andet link eller en knap. Hvis billedet var linkets eneste indhold, ville tom alt efterlade linket uden navn; så skulle alt beskrive destinationen eller formålet.',
      },
    }),

    b.single({
      slug: 'decorative-image-in-link',
      section: 'Link content and accessible names',
      prompt: {
        en: 'The poster adds decoration but no information beyond the heading. Both are in one link. What belongs in the image’s alt attribute?',
        da: 'Plakaten pynter, men tilføjer ingen oplysninger ud over overskriften. Begge ligger i samme link. Hvad skal billedets alt-attribut indeholde?',
      },
      code: '<a href="exhibition.html">\n    <img src="images/exhibition.jpg" width="400" height="250">\n    <h2>Summer exhibition</h2>\n</a>',
      language: 'html',
      options: [
        { en: 'Empty alternative text, because the visible heading names the link.', da: 'Tom alternativtekst, fordi den synlige overskrift navngiver linket.' },
        { en: 'A full description of the poster.', da: 'En fuld beskrivelse af plakaten.' },
        { en: 'The word "image".', da: 'Ordet "billede".' },
        { en: 'The URL of exhibition.html.', da: 'URL\'en på exhibition.html.' },
      ],
      answer: 0,
      explanation: {
        en: 'The visible heading names this link, so the accompanying image is decorative and can use empty alternative text.',
        da: 'Den synlige overskrift navngiver linket, så det medfølgende billede er dekorativt og kan bruge tom alternativtekst.',
      },
    }),
    b.single({
      slug: 'link-text-out-of-context',
      section: 'Link content and accessible names',
      prompt: {
        en: 'A navigation list is read aloud link by link, out of context. Which link text survives that best?',
        da: 'En navigationsliste læses op link for link, uden kontekst. Hvilken linktekst fungerer bedst?',
      },
      options: [
        { en: 'Opening hours', da: 'Åbningstider' },
        { en: 'Click here', da: 'Klik her' },
        { en: 'More', da: 'Mere' },
        { en: 'This page', da: 'Denne side' },
      ],
      answer: 0,
      explanation: {
        en: 'Links are often read out of context, so use descriptive wording such as "Opening hours" rather than "Click here".',
        da: 'Links læses ofte op uden kontekst, så brug beskrivende ord som "Åbningstider" i stedet for "Klik her".',
      },
    }),
    b.bug({
      slug: 'nested-interactive-control',
      section: 'Link content and accessible names',
      prompt: {
        en: 'The card should be one link to the exhibition page, but a control is nested inside it. Mark the line with the bug.',
        da: 'Kortet skal være ét link til udstillingssiden, men en kontrol ligger indeni. Markér linjen med fejlen.',
      },
      code: '<a href="exhibition.html">\n    <h2>Summer exhibition</h2>\n    <p>Read more at <a href="https://museum.example">the museum</a>.</p>\n</a>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'An anchor must not nest another link, button or other interactive control inside itself; move the museum link out of the card link.',
        da: 'Et a-element må ikke indeholde et andet link, en button eller en anden interaktiv kontrol; flyt museets link ud af kortets link.',
      },
    }),

    // Email and telephone links
    b.single({
      slug: 'mailto-opens-handler',
      section: 'Email and telephone links',
      prompt: {
        en: 'A visitor clicks this link. What does the link itself do?',
        da: 'En besøgende klikker på dette link. Hvad gør linket selv?',
      },
      code: '<a href="mailto:hello@example.com">Email the library</a>',
      language: 'html',
      options: [
        { en: 'It asks the device to open an email handler; nothing is sent by itself.', da: 'Det får enheden til at åbne et e-mailprogram; der sendes intet af sig selv.' },
        { en: 'It sends an empty email to hello@example.com.', da: 'Det sender en tom e-mail til hello@example.com.' },
        { en: 'It shows the address as plain text when no handler exists.', da: 'Det viser adressen som almindelig tekst, når der ikke er et program.' },
        { en: 'It always opens a new browser tab.', da: 'Det åbner altid en ny fane i browseren.' },
      ],
      answer: 0,
      explanation: {
        en: 'mailto: asks the device to open a configured email handler and does not itself send a message; availability depends on the user\'s device and configuration.',
        da: 'mailto: får enheden til at åbne et konfigureret e-mailprogram og sender ikke selv en besked; tilgængeligheden afhænger af brugerens enhed og opsætning.',
      },
    }),
    b.typed({
      slug: 'write-tel-href',
      section: 'Email and telephone links',
      prompt: {
        en: 'Write the href value for a phone link to +45 12 34 56 78. Keep the leading + and omit separators.',
        da: 'Skriv href-værdien for et telefonlink til +45 12 34 56 78. Behold plusset først, og udelad skilletegn og mellemrum.',
      },
      code: '<a href="{{answer}}">Call +45 12 34 56 78</a>',
      expected: 'tel:+4512345678',
      language: 'html',
      explanation: {
        en: 'Write tel: followed by the international number. The link passes the number to a calling app if the device has one configured.',
        da: 'Skriv tel: efterfulgt af det internationale nummer. Linket sender nummeret til en opkaldsapp, hvis enheden har en tilknyttet app.',
      },
    }),
    b.single({
      slug: 'ampersand-in-query',
      section: 'Email and telephone links',
      prompt: {
        en: 'The space is already encoded as %20. Which change should the HTML source make to follow correct authoring practice for the query parameters?',
        da: 'Mellemrummet er allerede kodet som %20. Hvilken ændring bør HTML-kilden lave for at følge god skik for query-parametrene?',
      },
      code: '<a href="mailto:hello@example.com?subject=Opening%20hours&cc=office@example.com">\n    Email about opening hours\n</a>',
      language: 'html',
      options: [
        { en: 'The & between query parameters should be written as &amp; in the HTML source.', da: '&-tegnet mellem query-parametrene bør skrives som &amp; i HTML-kilden.' },
        { en: 'The @ must be written as &#064;.', da: '@-tegnet skal skrives som &#064;.' },
        { en: 'mailto: cannot carry query parameters at all.', da: 'mailto: kan slet ikke bære query-parametre.' },
        { en: 'The ? must be written as %3F.', da: '?-tegnet skal skrives som %3F.' },
      ],
      answer: 0,
      explanation: {
        en: 'Browsers often accept a literal & here, but HTML authoring practice writes it as &amp; so the source is unambiguous. Spaces in parameter values are percent-encoded.',
        da: 'Browsere accepterer ofte et & direkte her, men god HTML-skik skriver det som &amp;, så kilden er entydig. Mellemrum i parameterværdier procentkodes.',
      },
    }),

    // Downloads and new tabs
    { ...b.multi({
      slug: 'download-and-rel-facts',
      section: 'Downloads and new tabs',
      prompt: {
        en: 'Which statements are right? Select all that apply.',
        da: 'Hvilke udsagn passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'download can also supply a filename for the saved file.', da: 'download kan også angive et filnavn for den gemte fil.' },
        { en: 'The download attribute generally applies to same-origin URLs and blob: or data: URLs.', da: 'download-attributten gælder generelt for URL\'er på samme origin og for blob:- eller data:-URL\'er.' },
        { en: 'target="_blank" alone guarantees protection against window.opener access in every browser.', da: 'target="_blank" alene garanterer beskyttelse mod window.opener-adgang i alle browsere.' },
        { en: 'noreferrer additionally suppresses referrer information.', da: 'noreferrer undertrykker derudover oplysninger om referrer.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'download can suggest a filename and normally works for same-origin, blob: and data: URLs. Modern browsers imply noopener for target="_blank", but older browsers may not. noreferrer also suppresses the referrer.',
        da: 'download kan foreslå et filnavn og virker normalt for URL’er på samme origin og for blob:- og data:-URL’er. Moderne browsere bruger implicit noopener ved target="_blank", men ældre browsere gør det ikke nødvendigvis. noreferrer skjuler også referrer-oplysningerne.',
      },
    }), retired: true },
    b.multi({
      slug: 'download-and-rel-facts.v2',
      section: 'Downloads and new tabs',
      prompt: {
        en: 'The page has the two links below. Which statements about them are correct? Select all that apply.',
        da: 'Siden har de to links nedenfor. Hvilke udsagn om dem er korrekte? Vælg alle, der passer.',
      },
      code: '<a href="files/opening-hours.pdf" download="library-hours.pdf">\n    Download opening hours (PDF, 120 KB)\n</a>\n<a href="https://partner.example" target="_blank" rel="noopener noreferrer">\n    Partner library (opens in a new tab)\n</a>',
      language: 'html',
      options: [
        { en: 'The first link suggests library-hours.pdf as the saved filename.', da: 'Det første link foreslår library-hours.pdf som navnet på den gemte fil.' },
        { en: 'download renames the file on the server.', da: 'download omdøber filen på serveren.' },
        { en: 'The second link opens a new browsing context, and noopener prevents window.opener access.', da: 'Det andet link åbner en ny browsing context, og noopener forhindrer adgang via window.opener.' },
        { en: 'noreferrer also suppresses referrer information.', da: 'noreferrer undertrykker også referrer-oplysninger.' },
        { en: 'target="_blank" alone guarantees noopener in every browser.', da: 'target="_blank" alene garanterer noopener i alle browsere.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'download suggests a filename for the saved copy and does not touch the server. target="_blank" opens a new browsing context; noopener prevents window.opener access, and noreferrer also suppresses the referrer. Modern browsers imply noopener for _blank, but that is not a guarantee in every browser.',
        da: 'download foreslår et filnavn til den gemte kopi og rører ikke serveren. target="_blank" åbner en ny browsing context; noopener forhindrer adgang via window.opener, og noreferrer undertrykker også referrer-oplysningerne. Moderne browsere bruger implicit noopener ved _blank, men det er ikke en garanti i alle browsere.',
      },
    }),

    b.single({
      slug: 'download-filename',
      section: 'Downloads and new tabs',
      prompt: {
        en: 'The code offers a PDF. What does the download attribute\'s value do?',
        da: 'Koden tilbyder en PDF. Hvad gør download-attributtens værdi?',
      },
      code: '<a href="files/opening-hours.pdf" download="library-hours.pdf">\n    Download opening hours (PDF, 120 KB)\n</a>',
      language: 'html',
      options: [
        { en: 'Suggests "library-hours.pdf" as the saved file\'s name.', da: 'Forslår "library-hours.pdf" som navn på den gemte fil.' },
        { en: 'Renames the file on the server.', da: 'Omdøber filen på serveren.' },
        { en: 'Links to a second file called library-hours.pdf.', da: 'Linker til en anden fil ved navn library-hours.pdf.' },
        { en: 'Forces the PDF to open in a new tab.', da: 'Tvinger PDF\'en til at åbne i en ny fane.' },
      ],
      answer: 0,
      explanation: {
        en: 'download suggests downloading and optionally supplies a filename for the saved copy; it does not touch the server or the link target.',
        da: 'download foreslår download og angiver evt. et filnavn til den gemte kopi; den rører ikke serveren eller linkmålet.',
      },
    }),
    b.single({
      slug: 'new-tab-etiquette',
      section: 'Downloads and new tabs',
      prompt: {
        en: 'A page links to a partner library with target="_blank". Which practice is recommended?',
        da: 'En side linker til et partnerbibliotek med target="_blank". Hvilken praksis anbefales?',
      },
      options: [
        { en: 'Tell users the link opens in a new tab, and only use new tabs where it helps.', da: 'Fortæl brugerne, at linket åbner i en ny fane, og brug kun nye faner, hvor det hjælper.' },
        { en: 'Use target="_blank" on every external link so users never leave the site.', da: 'Brug target="_blank" på alle eksterne links, så brugerne aldrig forlader sitet.' },
        { en: 'Leave out any mention of the new tab to keep the text short.', da: 'Undlad at nævne den nye fane for at holde teksten kort.' },
        { en: 'Open new tabs only with JavaScript, never with target.', da: 'Åbn kun nye faner med JavaScript, aldrig med target.' },
      ],
      answer: 0,
      explanation: {
        en: 'Let users know when behaviour is unexpected, such as a new tab, and avoid forcing every link into a new tab.',
        da: 'Lad brugerne vide, når adfærden er uventet, som en ny fane, og undgå at tvinge alle links ind i nye faner.',
      },
    }),

    // Link states
    b.match({
      slug: 'link-state-selectors',
      section: 'Link states',
      prompt: {
        en: 'Match each selector with the state it styles.',
        da: 'Match hver selektor med den tilstand, den styler.',
      },
      pairs: [
        [{ code: 'a:link' }, { en: 'An unvisited link', da: 'Et ubesøgt link' }],
        [{ code: 'a:visited' }, { en: 'A link the user has already visited', da: 'Et link, brugeren allerede har besøgt' }],
        [{ code: 'a:hover' }, { en: 'The pointer rests on the link', da: 'Markøren hviler på linket' }],
        [{ code: 'a:focus-visible' }, { en: 'The link has keyboard focus', da: 'Linket har tastaturfokus' }],
        [{ code: 'a:active' }, { en: 'The link is being activated right now', da: 'Linket aktiveres lige nu' }],
      ],
      explanation: {
        en: ':link and :visited describe the link\'s history with privacy restrictions on :visited, while :hover, :focus-visible and :active describe interaction states that can overlap.',
        da: ':link og :visited beskriver linkets historie med privatlivsbegrænsninger på :visited, mens :hover, :focus-visible og :active beskriver interaktionstilstande, der kan overlappe.',
      },
    }),
    { ...b.matrix({
      slug: 'link-state-facts',
      section: 'Link states',
      prompt: {
        en: 'Are the statements about link states true or false?',
        da: 'Er udsagnene om linktilstande sande eller falske?',
      },
      rows: [
        [{ en: 'Styling of :visited is restricted for privacy reasons.', da: 'Styling af :visited er begrænset af hensyn til privatliv.' }, 0],
        [{ en: ':hover, :focus-visible and :active can apply at the same time.', da: ':hover, :focus-visible og :active kan gælde på samme tid.' }, 0],
        [{ en: 'A link may drop its visible keyboard-focus indicator if its colour already stands out.', da: 'Et link må fjerne sin synlige tastaturfokusindikator, hvis farven allerede stikker ud.' }, 1],
        [{ en: 'Links need a non-colour cue, such as an underline, beyond colour alone.', da: 'Links skal have et ikke-farvebaseret signal, fx en understregning, ud over farven alene.' }, 0],
      ],
      explanation: {
        en: 'Keep a visible keyboard-focus indicator and a non-colour cue such as an underline; the interaction states can overlap, and :visited styling is limited for privacy.',
        da: 'Behold en synlig tastaturfokusindikator og et signal, der ikke kun er farve, fx en understregning; interaktionstilstandene kan overlappe, og :visited-styling er begrænset af privatliv.',
      },
    }), retired: true },
    b.multi({
      slug: 'link-state-facts.v2',
      section: 'Link states',
      prompt: {
        en: 'A stylesheet contains the link-state rules below. Which statements about those states are correct? Select all that apply.',
        da: 'Et stylesheet indeholder nedenstående regler for linktilstande. Hvilke udsagn om tilstandene er korrekte? Vælg alle, der passer.',
      },
      code: 'a:link { color: #0b57d0; }\na:visited { color: #6a1b9a; }\na:hover { text-decoration-thickness: 2px; }\na:focus-visible { outline: 3px solid #005fcc; }\na:active { color: #b00020; }',
      language: 'css',
      options: [
        { en: ':visited styling is restricted for privacy reasons.', da: ':visited-styling er begrænset af hensyn til privatliv.' },
        { en: ':hover, :focus-visible and :active can apply at the same time.', da: ':hover, :focus-visible og :active kan gælde på samme tid.' },
        { en: 'A link may drop its visible keyboard focus indicator if its colour already stands out.', da: 'Et link må fjerne sin synlige tastaturfokusindikator, hvis farven allerede stikker ud.' },
        { en: 'Links need a non-colour cue such as an underline.', da: 'Links skal have et signal, der ikke kun er farve, fx en understregning.' },
        { en: ':link matches a link the user has already visited.', da: ':link matcher et link, brugeren allerede har besøgt.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: ':visited styling is limited for privacy, the interaction states can overlap, and a non-colour cue such as an underline keeps links distinguishable. Keep a visible keyboard focus indicator, and remember that :link matches unvisited links while :visited matches visited ones.',
        da: ':visited-styling er begrænset af hensyn til privatliv, interaktionstilstandene kan overlappe, og et signal ud over farven, fx en understregning, gør links tydelige. Behold en synlig tastaturfokusindikator, og husk at :link matcher ubesøgte links, mens :visited matcher besøgte.',
      },
    }),

    b.single({
      slug: 'current-page-marker',
      section: 'Link states',
      prompt: {
        en: 'How should the current page\'s link be marked in the site\'s main navigation?',
        da: 'Hvordan skal den aktuelle sides link markeres i sitets hovednavigation?',
      },
      options: [
        { en: 'With aria-current="page" and an appropriate visible style.', da: 'Med aria-current="page" og en passende synlig stil.' },
        { en: 'With href="#" so it cannot be clicked.', da: 'Med href="#" så det ikke kan klikkes.' },
        { en: 'With rel="noopener".', da: 'Med rel="noopener".' },
        { en: 'With target="_self".', da: 'Med target="_self".' },
      ],
      answer: 0,
      explanation: {
        en: 'Major navigation can group links in nav, and the current page is identified with aria-current="page" plus a visible style.',
        da: 'Hovednavigation kan samle links i nav, og den aktuelle side markeres med aria-current="page" plus en synlig stil.',
      },
    }),
  ],
};
