import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.14-accessible-links-and-images';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Link Purpose
    b.single({
      slug: 'repeated-click-here',
      section: 'Link Purpose',
      prompt: {
        en: 'A page repeats the link `<a href="report-2025.pdf">Click here</a>` under five different report descriptions. What is the accessibility problem?',
        da: 'En side gentager linket `<a href="report-2025.pdf">Click here</a>` under fem forskellige rapportbeskrivelser. Hvad er tilgængelighedsproblemet?',
      },
      options: [
        {
          en: 'Every link has the same accessible name, so its destination is unclear when it is read out of context.',
          da: 'Hvert link har samme tilgængelige navn, så destinationen er uklar, når linket læses uden kontekst.',
        },
        { en: 'PDF files cannot be opened by screen readers.', da: 'PDF-filer kan ikke åbnes af skærmlæsere.' },
        { en: 'The href must be an absolute URL.', da: 'href skal være en absolut URL.' },
        { en: 'The link needs a title attribute instead of link text.', da: 'Linket har brug for en title-attribut i stedet for linktekst.' },
      ],
      answer: 0,
      explanation: {
        en: 'The link text supplies the accessible name. A repeated "Click here" does not say where the link goes; a name such as "Download the 2025 report (PDF)" does. A title attribute does not replace meaningful link text.',
        da: 'Linkteksten udgør det tilgængelige navn. Et gentaget "Click here" siger ikke, hvor linket fører hen; et navn som "Hent 2025-rapporten (PDF)" gør. En title-attribut erstatter ikke en meningsfuld linktekst.',
      },
    }),
    b.single({
      slug: 'span-that-saves',
      section: 'Link Purpose',
      prompt: {
        en: 'A span is styled to look like a button and saves a draft when it is clicked. Which element should perform the action?',
        da: 'En span er stylet som en knap og gemmer et udkast, når man klikker på den. Hvilket element skal udføre handlingen?',
      },
      options: [
        { en: '<button type="button">Save draft</button>', da: '<button type="button">Save draft</button>' },
        { en: '<a href="#">Save draft</a>', da: '<a href="#">Save draft</a>' },
        { en: '<span class="button">Save draft</span>', da: '<span class="button">Save draft</span>' },
        { en: '<a href="/save">Save draft</a>', da: '<a href="/save">Save draft</a>' },
      ],
      answer: 0,
      explanation: {
        en: 'A link navigates somewhere, while a button performs an action. Styling does not change that distinction, so saving a draft belongs on a button, not on a span or an anchor.',
        da: 'Et link navigerer et sted hen, mens en knap udfører en handling. Styling ændrer ikke den forskel, så en gemmehandling hører til på en knap og ikke på en span eller et anchor.',
      },
    }),
    { ...b.multi({
      slug: 'self-explanatory-link-texts',
      section: 'Link Purpose',
      prompt: {
        en: 'Which link texts communicate their purpose when read without the surrounding page? Select all that apply.',
        da: 'Hvilke linktekster formidler deres formål, når de læses uden kontekst fra den omgivende side? Vælg alle, der passer.',
      },
      options: [
        { en: 'Download the 2025 timetable (PDF)', da: 'Hent 2025-skemaet (PDF)' },
        { en: 'About our team', da: 'Om vores team' },
        { en: 'Read more', da: 'Læs mere' },
        { en: 'Click here', da: 'Klik her' },
        { en: 'Download', da: 'Hent' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The first two links identify their destination without the surrounding page. The other three leave the reader guessing which page or file will open.',
        da: 'De to første links fortæller, hvor de fører hen, også når de læses i en linkliste. De tre sidste fortæller hverken, hvilken side der åbner, eller hvilken fil der hentes.',
      },
    }), retired: true },
    b.multi({
      slug: 'self-explanatory-link-texts.v2',
      section: 'Link Purpose',
      prompt: {
        en: 'Which links in the page below communicate their purpose when read without the surrounding page? Select all that apply.',
        da: 'Hvilke links på siden nedenfor formidler deres formål, når de læses uden kontekst fra den omgivende side? Vælg alle, der passer.',
      },
      code: '<a href="timetable-2025.pdf">Download the 2025 timetable (PDF)</a>\n<a href="team.html">About our team</a>\n<a href="news.html">Read more</a>\n<a href="contact.html">Click here</a>\n<a href="files.html">Download</a>',
      language: 'html',
      options: [
        { en: 'Download the 2025 timetable (PDF)', da: 'Hent 2025-skemaet (PDF)' },
        { en: 'About our team', da: 'Om vores team' },
        { en: 'Read more', da: 'Læs mere' },
        { en: 'Click here', da: 'Klik her' },
        { en: 'Download', da: 'Hent' },
      ],
      answers: [0, 1],
      explanation: {
        en: '“Download the 2025 timetable (PDF)” and “About our team” name their destinations. “Read more”, “Click here” and “Download” do not say which page or file will open.',
        da: '“Hent 2025-skemaet (PDF)” og “Om vores team” navngiver deres destinationer. “Læs mere”, “Klik her” og “Hent” siger ikke, hvilken side eller fil der åbner.',
      },
    }),
    b.typed({
      slug: 'write-pdf-link',
      section: 'Link Purpose',
      prompt: {
        en: 'Write a link to cv.pdf whose link text is exactly "Download Alex\'s CV (PDF)".',
        da: 'Skriv et link til cv.pdf, hvis linktekst præcis er "Download Alex\'s CV (PDF)".',
      },
      code: '{{answer}}',
      language: 'html',
      expected: '<a href="cv.pdf">Download Alex\'s CV (PDF)</a>',
      alternatives: ["<a href='cv.pdf'>Download Alex's CV (PDF)</a>", "<a href=cv.pdf>Download Alex's CV (PDF)</a>"],
      explanation: {
        en: 'Write the full a element with href pointing to cv.pdf and the given text between the tags. The file format hint in the text helps users predict what will open.',
        da: 'Skriv hele a-elementet med href til cv.pdf og den angivne tekst mellem taggene. Vinket om filformatet hjælper brugeren med at forudse, hvad der åbnes.',
      },
    }),
    { ...b.matrix({
      slug: 'link-purpose-facts',
      section: 'Link Purpose',
      prompt: {
        en: 'Is each statement about link purpose true or false?',
        da: 'Er hvert udsagn om linkets formål sandt eller falsk?',
      },
      rows: [
        [{ en: 'A link’s text supplies its accessible name.', da: 'Et links tekst udgør dets tilgængelige navn.' }, 0],
        [
          { en: 'A link and a button mean the same thing once they look alike.', da: 'Et link og en knap betyder det samme, når blot de ser ens ud.' },
          1,
        ],
        [
          { en: 'Mentioning the file format can help users predict what will open.', da: 'Hvis man nævner filformatet, kan brugeren bedre forudse, hvad der åbnes.' },
          0,
        ],
        [
          { en: 'Repeated "Read more" links are clear when read out of context.', da: 'Gentagne "Læs mere"-links er tydelige, når de læses uden kontekst.' },
          1,
        ],
      ],
      explanation: {
        en: 'Link text is the accessible name and should state the destination. Appearance does not turn a link into a button, and a vague repeated name stays vague. A format hint can be useful.',
        da: 'Linkteksten er det tilgængelige navn og skal angive destinationen. Udseendet gør ikke et link til en knap, og et vagt gentaget navn forbliver vagt. Et vink om filformatet kan være nyttigt.',
      },
    }), retired: true },
    b.matrix({
      slug: 'link-purpose-facts.v2',
      section: 'Link Purpose',
      prompt: {
        en: 'A page has `<a href="report.pdf">Download</a>`, several `<a href="news.html">Read more</a>` links, and `<a href="about.html">About our team</a>`. Is each statement true or false?',
        da: 'En side har `<a href="report.pdf">Download</a>`, flere `<a href="news.html">Læs mere</a>`-links og `<a href="about.html">Om vores team</a>`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The “About our team” link supplies its own accessible name.', da: 'Linket “Om vores team” giver sit eget tilgængelige navn.' }, 0],
        [
          { en: 'The “Download” link and a button look alike, so they mean the same thing.', da: 'Linket “Download” og en knap ser ens ud, så de betyder det samme.' },
          1,
        ],
        [
          { en: 'Adding “(PDF)” to the report link can help users predict what will open.', da: 'At tilføje “(PDF)” til rapportlinket kan hjælpe brugeren med at forudse, hvad der åbnes.' },
          0,
        ],
        [
          { en: 'The repeated “Read more” links are clear when read out of context.', da: 'De gentagne “Læs mere”-links er tydelige, når de læses uden kontekst.' },
          1,
        ],
      ],
      explanation: {
        en: 'The “About our team” text is the link’s accessible name. A link and a button remain different even when styled alike, “(PDF)” is a useful format hint, and repeated “Read more” names stay vague out of context.',
        da: 'Teksten “Om vores team” er linkets tilgængelige navn. Et link og en knap forbliver forskellige, selv når de styles ens, “(PDF)” er et nyttigt formatvink, og gentagne “Læs mere”-navne forbliver vage uden kontekst.',
      },
    }),

    // Images with Meaning
    b.single({
      slug: 'sales-chart-alt',
      section: 'Images with Meaning',
      prompt: {
        en: 'A sales chart shows that sales rose from 20 to 35 units between May and June. Which alt text serves the image’s purpose?',
        da: 'Et salgsdiagram viser, at salget steg fra 20 til 35 enheder mellem maj og juni. Hvilken alternativ tekst tjener billedets formål?',
      },
      options: [
        { en: 'Sales rose from 20 to 35 units between May and June', da: 'Salget steg fra 20 til 35 enheder mellem maj og juni' },
        { en: 'chart.png', da: 'chart.png' },
        { en: 'A colourful line chart', da: 'Et farverigt kurvediagram' },
        { en: 'An empty alt attribute', da: 'En tom alt-attribut' },
      ],
      answer: 0,
      explanation: {
        en: 'The alternative should carry the information that matters here: the rise from 20 to 35 units. A filename or a description of the colours does not convey that, and an empty alt would mark the chart as decorative.',
        da: 'Den alternative tekst skal formidle den information, der betyder noget her: stigningen fra 20 til 35 enheder. Et filnavn eller en beskrivelse af farverne formidler ikke det, og en tom alt ville markere diagrammet som dekorativt.',
      },
    }),
    { ...b.multi({
      slug: 'complex-chart-support',
      section: 'Images with Meaning',
      prompt: {
        en: 'A detailed quarterly chart cannot be summarised accurately in one short sentence. What should the page do? Select all that apply.',
        da: 'Et detaljeret kvartalsdiagram kan ikke beskrives præcist i én kort sætning. Hvad skal siden gøre? Vælg alle, der passer.',
      },
      options: [
        { en: 'Give a concise alt text that states the main takeaway.', da: 'Give en kort alternativ tekst, der angiver hovedpointen.' },
        { en: 'Provide a nearby explanation or data table with the figures.', da: 'Tilbyd en forklaring eller datatabel med tallene i nærheden.' },
        { en: 'Use alt="" because the chart is complex.', da: 'Brug alt="" fordi diagrammet er komplekst.' },
        { en: 'Repeat the visible caption word for word in the alt text.', da: 'Gentag den synlige billedtekst ord for ord i den alternative tekst.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A complex image may need a short alternative plus a nearby explanation or data table. An empty alt hides the information, and repeating the caption rarely adds anything unless that repetition is genuinely needed.',
        da: 'Et komplekst billede kan have brug for en kort alternativ tekst plus en forklaring eller datatabel i nærheden. En tom alt skjuler informationen, og en gentaget billedtekst tilføjer sjældent noget, medmindre gentagelsen er nødvendig.',
      },
    }), retired: true },
    b.multi({
      slug: 'complex-chart-support.v2',
      section: 'Images with Meaning',
      prompt: {
        en: 'The chart below cannot be summarised accurately in one short sentence. Which features of the markup make it accessible? Select all that apply.',
        da: 'Diagrammet nedenfor kan ikke beskrives præcist i én kort sætning. Hvilke træk ved markupen gør det tilgængeligt? Vælg alle, der passer.',
      },
      code: '<figure>\n    <img src="quarterly-sales.png" alt="Quarterly sales rose overall, with a dip in Q3">\n    <figcaption>Quarterly sales</figcaption>\n</figure>\n<table>\n    <caption>Quarterly sales in units</caption>\n    <tr><th>Quarter</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr>\n    <tr><th>Units</th><td>20</td><td>28</td><td>24</td><td>35</td></tr>\n</table>',
      language: 'html',
      options: [
        { en: 'The concise alt states the main takeaway.', da: 'Den korte alt angiver hovedpointen.' },
        { en: 'The nearby data table supplies the figures.', da: 'Den nærliggende datatabel leverer tallene.' },
        { en: 'The alt is empty because the chart is complex.', da: 'Alten er tom, fordi diagrammet er komplekst.' },
        { en: 'The alt repeats the visible caption word for word.', da: 'Alten gentager den synlige billedtekst ord for ord.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The short alt gives the main takeaway, and the data table supplies the figures the summary leaves out. An empty alt would hide the chart, and repeating the caption adds no new information.',
        da: 'Den korte alt giver hovedpointen, og datatabellen leverer de tal, som opsummeringen udelader. En tom alt ville skjule diagrammet, og en gentaget billedtekst tilføjer ingen ny information.',
      },
    }),
    { ...b.bug({
      slug: 'missing-chart-alt',
      section: 'Images with Meaning',
      prompt: {
        en: 'The chart shows that revenue rose every quarter. Mark the line where you would add that information as the chart’s text alternative.',
        da: 'Diagrammet viser, at omsætningen steg hvert kvartal. Markér linjen, hvor du ville tilføje den oplysning som diagrammets alternative tekst.',
      },
      code: '<figure>\n    <img src="revenue.png">\n    <figcaption>Revenue by quarter</figcaption>\n</figure>',
      language: 'html',
      line: 2,
      explanation: {
        en: 'Line 2 has no alt attribute, so assistive technology may fall back to the file name. The informative image needs an alt that states its message, such as "Revenue rose every quarter".',
        da: 'Linje 2 har ingen alt-attribut, så hjælpemidler kan falde tilbage på filnavnet. Det informative billede har brug for en alt, der angiver budskabet, for eksempel "Omsætningen steg hvert kvartal".',
      },
    }), retired: true },
    b.annotate({
      slug: 'missing-chart-alt.v2',
      section: 'Images with Meaning',
      prompt: {
        en: 'The chart shows that revenue rose every quarter. Mark the line where the chart’s text alternative belongs.',
        da: 'Diagrammet viser, at omsætningen steg hvert kvartal. Markér den linje, hvor diagrammets alternative tekst hører til.',
      },
      code: '<figure>\n    <img src="revenue.png">\n    <figcaption>Revenue by quarter</figcaption>\n</figure>',
      language: 'html',
      targets: [{ text: '<img src="revenue.png">', label: 'the image line' }],
      annotations: [
        { en: 'Add the alt text here', da: 'Tilføj den alternative tekst her' },
      ],
      answers: [0],
      explanation: {
        en: 'The image line needs an alt attribute such as "Revenue rose every quarter". Without it, assistive technology may fall back to the file name instead of the chart’s message.',
        da: 'Billedlinjen har brug for en alt-attribut som "Omsætningen steg hvert kvartal". Uden den kan hjælpemidler falde tilbage på filnavnet i stedet for diagrammets budskab.',
      },
    }),
    b.single({
      slug: 'caption-word-for-word',
      section: 'Images with Meaning',
      prompt: {
        en: 'A photo is followed by `<figcaption>The harbour at sunset</figcaption>`. The photo also shows fishing boats moored along the west quay. Which alt text avoids repeating the caption while still conveying the image’s information?',
        da: 'Et foto er efterfulgt af `<figcaption>The harbour at sunset</figcaption>`. Fotoet viser også fiskerbåde, der ligger fortøjet langs den vestlige kaj. Hvilken alternativ tekst undgår at gentage billedteksten og formidler stadig billedets information?',
      },
      options: [
        { en: 'Fishing boats moored along the west quay', da: 'Fiskerbåde fortøjet langs den vestlige kaj' },
        { en: 'The harbour at sunset', da: 'Havnen ved solnedgang' },
        { en: 'harbour.jpg', da: 'harbour.jpg' },
        { en: 'A photo', da: 'Et foto' },
      ],
      answer: 0,
      explanation: {
        en: 'The alt should add the information the caption does not already give, so the boats along the west quay are the useful content. Repeating the caption word for word is unnecessary unless that repetition is genuinely needed.',
        da: 'Den alternative tekst skal tilføje den information, billedteksten ikke allerede giver, så bådene langs den vestlige kaj er det nyttige indhold. At gentage billedteksten ord for ord er unødvendigt, medmindre gentagelsen er nødvendig.',
      },
    }),
    { ...b.categorise({
      slug: 'alt-text-roles',
      section: 'Images with Meaning',
      prompt: {
        en: 'Sort each alt text by what it does for its image.',
        da: 'Sortér hver alternativ tekst efter, hvad den gør for sit billede.',
      },
      categories: [
        { en: 'Informative alternative', da: 'Informativ alternativ tekst' },
        { en: 'Marks a decorative image', da: 'Markerer et dekorativt billede' },
        { en: 'Not accessible', da: 'Ikke tilgængeligt' },
      ],
      items: [
        [{ en: 'alt="Sales rose from 20 to 35 units between May and June"', da: 'alt="Salget steg fra 20 til 35 enheder mellem maj og juni"' }, 0],
        [{ en: 'alt="" on a divider', da: 'alt="" på en skillelinje' }, 1],
        [{ en: 'alt="divider.svg" on a divider', da: 'alt="divider.svg" på en skillelinje' }, 2],
        [{ en: 'omitted alt on a meaningful chart', da: 'udeladt alt på et meningsfuldt diagram' }, 2],
        [{ en: 'alt="Invoice total: 1,250 DKK" on a receipt image', da: 'alt="Invoice total: 1,250 DKK" på et billede af en kvittering' }, 0],
        [{ en: 'alt="" on the only image of a product', da: 'alt="" på det eneste billede af et produkt' }, 2],
      ],
      explanation: {
        en: 'A meaningful alt states the information that matters. An empty alt marks decoration. A filename, a missing alt on an informative image, or an empty alt on the only product image leaves the information unavailable.',
        da: 'En meningsfuld alt angiver den information, der betyder noget. En tom alt markerer dekoration. Et filnavn, en manglende alt på et informativt billede eller en tom alt på det eneste produktbillede gør informationen utilgængelig.',
      },
    }), retired: true },
    b.categorise({
      slug: 'alt-text-roles.v2',
      section: 'Images with Meaning',
      prompt: {
        en: 'A page contains a sales chart, a decorative divider, a receipt image and a product photo. Sort each alternative by what it does for its image.',
        da: 'En side indeholder et salgsdiagram, en dekorativ skillelinje, et kvitteringsbillede og et produktbillede. Sortér hver alternativ tekst efter, hvad den gør for sit billede.',
      },
      categories: [
        { en: 'Meaningful alternative', da: 'Meningsfuld alternativ tekst' },
        { en: 'Marks a decorative image', da: 'Markerer et dekorativt billede' },
        { en: 'Missing or unhelpful alternative', da: 'Manglende eller ubruglig alternativ tekst' },
      ],
      items: [
        [{ en: 'alt="Sales rose from 20 to 35 units between May and June" on the sales chart', da: 'alt="Salget steg fra 20 til 35 enheder mellem maj og juni" på salgsdiagrammet' }, 0],
        [{ en: 'alt="" on the divider', da: 'alt="" på skillelinjen' }, 1],
        [{ en: 'alt="divider.svg" on the divider', da: 'alt="divider.svg" på skillelinjen' }, 2],
        [{ en: 'omitted alt on the sales chart', da: 'udeladt alt på salgsdiagrammet' }, 2],
        [{ en: 'alt="Invoice total: 1,250 DKK" on the receipt image', da: 'alt="Invoice total: 1,250 DKK" på kvitteringsbilledet' }, 0],
        [{ en: 'alt="" on the only product photo', da: 'alt="" på det eneste produktbillede' }, 2],
      ],
      explanation: {
        en: 'A meaningful alternative states the information that matters. An empty alt marks decoration. A filename, a missing alt on an informative chart, or an empty alt on the only product photo leaves the information unavailable or noisy.',
        da: 'En meningsfuld alternativ tekst angiver den information, der betyder noget. En tom alt markerer dekoration. Et filnavn, en manglende alt på et informativt diagram eller en tom alt på det eneste produktbillede gør informationen utilgængelig eller støjende.',
      },
    }),

    // Decorative Images
    b.single({
      slug: 'empty-alt-divider',
      section: 'Decorative Images',
      prompt: {
        en: 'A purely decorative divider image should be ignored by assistive technology. Which markup marks it correctly?',
        da: 'En rent dekorativ skillelinje skal ignoreres af hjælpemidler. Hvilken markup markerer den korrekt?',
      },
      options: [
        { en: '<img src="divider.svg" alt="">', da: '<img src="divider.svg" alt="">' },
        { en: '<img src="divider.svg">', da: '<img src="divider.svg">' },
        { en: '<img src="divider.svg" alt="divider">', da: '<img src="divider.svg" alt="divider">' },
        { en: '<img src="divider.svg" alt="decorative">', da: '<img src="divider.svg" alt="decorative">' },
      ],
      answer: 0,
      explanation: {
        en: 'An empty alt tells assistive technology that the image is decorative. Omitting alt is different: a screen reader may announce the file name. Describing the divider as "divider" or "decorative" adds noise without meaning.',
        da: 'En tom alt fortæller hjælpemidler, at billedet er dekorativt. At udelade alt er noget andet: en skærmlæser kan læse filnavnet. At beskrive skillelinjen som "divider" eller "decorative" tilføjer støj uden betydning.',
      },
    }),
    { ...b.matrix({
      slug: 'decorative-alt-facts',
      section: 'Decorative Images',
      prompt: {
        en: 'Is each statement about decorative images true or false?',
        da: 'Er hvert udsagn om dekorative billeder sandt eller falsk?',
      },
      rows: [
        [{ en: 'An empty alt attribute marks an image as decorative.', da: 'En tom alt-attribut markerer et billede som dekorativt.' }, 0],
        [{ en: 'Omitting alt has the same effect as alt="".', da: 'At udelade alt har samme effekt som alt="".' }, 1],
        [{ en: 'A screen reader may announce the file name when alt is missing.', da: 'En skærmlæser kan læse filnavnet, når alt mangler.' }, 0],
        [{ en: 'A decorative image needs a description of its appearance.', da: 'Et dekorativt billede har brug for en beskrivelse af sit udseende.' }, 1],
      ],
      explanation: {
        en: 'An explicit empty alt tells assistive technology to skip the image. A missing alt does not make that statement, and some screen readers then announce the filename. Describing pure decoration only distracts.',
        da: 'En udtrykkelig tom alt fortæller hjælpemidlerne, at billedet skal springes over. En manglende alt siger ikke det samme, og nogle skærmlæsere læser derfor filnavnet. At beskrive ren dekoration skaber kun forstyrrelse.',
      },
    }), retired: true },
    b.matrix({
      slug: 'decorative-alt-facts.v2',
      section: 'Decorative Images',
      prompt: {
        en: 'A page uses `<img src="divider.svg" alt="">` for a divider and a product photo with no `alt` attribute. Is each statement true or false for these images?',
        da: 'En side bruger `<img src="divider.svg" alt="">` til en skillelinje og et produktbillede uden `alt`-attribut. Er hvert udsagn sandt eller falsk for disse billeder?',
      },
      rows: [
        [{ en: 'The divider’s empty alt marks it as decorative.', da: 'Skillelinjens tomme alt markerer den som dekorativ.' }, 0],
        [{ en: 'Omitting alt on the product photo has the same effect as alt="".', da: 'At udelade alt på produktbilledet har samme effekt som alt="".' }, 1],
        [{ en: 'A screen reader may announce the product photo’s file name because alt is missing.', da: 'En skærmlæser kan læse produktbilledets filnavn, fordi alt mangler.' }, 0],
        [{ en: 'The divider needs a description of its appearance.', da: 'Skillelinjen har brug for en beskrivelse af sit udseende.' }, 1],
      ],
      explanation: {
        en: 'The explicit empty alt on the divider tells assistive technology to skip it. The product photo has no alt, so a screen reader may announce the filename; that is not the same as alt="". Pure decoration needs no description.',
        da: 'Den udtrykkelige tomme alt på skillelinjen fortæller hjælpemidlerne at springe den over. Produktbilledet har ingen alt, så en skærmlæser kan læse filnavnet; det er ikke det samme som alt="". Ren dekoration har ikke brug for en beskrivelse.',
      },
    }),
    b.typed({
      slug: 'write-decorative-image',
      section: 'Decorative Images',
      prompt: {
        en: 'Write the img tag for the decorative file divider.svg with an empty alt attribute. Use the attribute order src, then alt.',
        da: 'Skriv img-tagget til den dekorative fil divider.svg med en tom alt-attribut. Brug attributrækkefølgen src og derefter alt.',
      },
      code: '{{answer}}',
      language: 'html',
      expected: '<img src="divider.svg" alt="">',
      alternatives: ["<img src='divider.svg' alt=''>", "<img src='divider.svg' alt=\"\">"],
      explanation: {
        en: 'The empty alt is deliberate and must be present: it tells assistive technology the image carries no information. Leaving alt out may make a screen reader announce the filename instead.',
        da: 'Den tomme alt er bevidst og skal være der: den fortæller hjælpemidlerne, at billedet ikke bærer information. Udelader man alt, kan en skærmlæser i stedet læse filnavnet.',
      },
    }),

    // Linked Images
    { ...b.single({
      slug: 'linked-logo-alt',
      section: 'Linked Images',
      prompt: {
        en: 'The logo is the only content of a link to the home page. The accessible name must name the company and say that the link goes to the home page. Which alt text does that?',
        da: 'Logoet er det eneste indhold i et link til forsiden. Det tilgængelige navn skal både nævne virksomheden og sige, at linket går til forsiden. Hvilken alternativ tekst gør det?',
      },
      code: '<a href="index.html">\n    <img src="logo.svg" alt="...">\n</a>',
      options: [
        { en: 'Example Company home', da: 'Example Company forside' },
        { en: 'logo.svg', da: 'logo.svg' },
        { en: 'Example Company', da: 'Example Company' },
        { en: 'An empty alt attribute', da: 'En tom alt-attribut' },
      ],
      answer: 0,
      explanation: {
        en: 'When an image is the only link content, its alternative supplies the link’s purpose. "Example Company home" names both the company and the destination; the filename and the empty alt give no purpose, and the company name alone does not say where the link goes.',
        da: 'Når et billede er linkets eneste indhold, leverer dets alternative tekst linkets formål. "Example Company forside" navngiver både virksomheden og destinationen; filnavnet og den tomme alt giver intet formål, og virksomhedsnavnet alene siger ikke, hvor linket fører hen.',
      },
    }), retired: true },
    b.single({
      slug: 'linked-logo-alt.v2',
      section: 'Linked Images',
      prompt: {
        en: 'The logo is the only content of the home link. Which alt text gives the link a name that identifies both the company and the destination?',
        da: 'Logoet er det eneste indhold i linket til forsiden. Hvilken alternativ tekst giver linket et navn, der både identificerer virksomheden og destinationen?',
      },
      code: '<a href="index.html">\n    <img src="logo.svg" alt="...">\n</a>',
      language: 'html',
      options: [
        { en: 'Example Company home', da: 'Example Company forside' },
        { en: 'logo.svg', da: 'logo.svg' },
        { en: 'Example Company', da: 'Example Company' },
        { en: 'An empty alt attribute', da: 'En tom alt-attribut' },
      ],
      answer: 0,
      explanation: {
        en: 'The image is the only link content, so its alt supplies the link’s accessible name. “Example Company home” names the company and the destination; the filename and empty alt give no purpose, and the company name alone does not say where the link goes.',
        da: 'Billedet er linkets eneste indhold, så dets alt giver linkets tilgængelige navn. “Example Company forside” navngiver virksomheden og destinationen; filnavnet og den tomme alt giver intet formål, og virksomhedsnavnet alene siger ikke, hvor linket fører hen.',
      },
    }),
    b.single({
      slug: 'icon-in-text-link',
      section: 'Linked Images',
      prompt: {
        en: 'A link already contains the visible text "View opening hours" and a small clock icon. How should the icon be marked so the link’s name is not repeated?',
        da: 'Et link indeholder allerede den synlige tekst "View opening hours" og et lille ur-ikon. Hvordan skal ikonet markeres, så linkets navn ikke gentages?',
      },
      options: [
        { en: '<img src="clock.svg" alt="">', da: '<img src="clock.svg" alt="">' },
        { en: '<img src="clock.svg" alt="clock">', da: '<img src="clock.svg" alt="clock">' },
        { en: '<img src="clock.svg" alt="View opening hours">', da: '<img src="clock.svg" alt="View opening hours">' },
        { en: '<img src="clock.svg">', da: '<img src="clock.svg">' },
      ],
      answer: 0,
      explanation: {
        en: 'The visible link text already names the destination, so the icon can be decorative with alt="". Repeating "View opening hours" in the alt would make the accessible name say it twice, and alt="clock" adds nothing useful.',
        da: 'Den synlige linktekst navngiver allerede destinationen, så ikonet kan være dekorativt med alt="". At gentage "View opening hours" i alt-attributten ville få det tilgængelige navn til at sige det to gange, og alt="clock" tilføjer intet nyttigt.',
      },
    }),
    { ...b.matrix({
      slug: 'linked-image-facts',
      section: 'Linked Images',
      prompt: {
        en: 'These links get their accessible names from their contents. Is each statement about their images true or false?',
        da: 'Linkene får deres tilgængelige navne fra deres indhold. Er hvert udsagn om billederne i linkene sandt eller falsk?',
      },
      rows: [
        [
          { en: 'When an image is the only link content, its alternative supplies the link purpose.', da: 'Når et billede er linkets eneste indhold, leverer dets alternative tekst linkets formål.' },
          0,
        ],
        [
          { en: 'A decorative image inside a link that already has descriptive text can use alt="".', da: 'Et dekorativt billede i et link, der allerede har beskrivende tekst, kan bruge alt="".' },
          0,
        ],
        [{ en: 'A linked image’s alt text is ignored by screen readers.', da: 'Et billedlinks alternative tekst ignoreres af skærmlæsere.' }, 1],
        [
          { en: 'Repeating the visible link text in the image’s alt always improves clarity.', da: 'At gentage den synlige linktekst i billedets alt gør altid linket tydeligere.' },
          1,
        ],
      ],
      explanation: {
        en: 'When a link gets its name from an image alone, the image’s `alt` should describe where the link goes. If visible link text already names the destination, a decorative icon can use `alt=""` to avoid repeating that text.',
        da: 'Når et link kun får sit navn fra et billede, skal billedets `alt` beskrive, hvor linket fører hen. Hvis den synlige linktekst allerede angiver destinationen, kan et dekorativt ikon bruge `alt=""`, så teksten ikke gentages.',
      },
    }), retired: true },
    b.matrix({
      slug: 'linked-image-facts.v2',
      section: 'Linked Images',
      prompt: {
        en: 'Three links are on a page: an image-only logo link with `alt="Example Company home"`, a link with visible text “View opening hours” plus a clock icon, and an image-only report link with `alt="Download the 2025 report (PDF)"`. Is each statement true or false?',
        da: 'Tre links er på en side: et logolink med kun et billede og `alt="Example Company forside"`, et link med den synlige tekst “View opening hours” plus et ur-ikon, og et rapportlink med kun et billede og `alt="Download the 2025 report (PDF)"`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [
          { en: 'The first link’s accessible name comes from its image alt.', da: 'Det første links tilgængelige navn kommer fra dets billede-alt.' },
          0,
        ],
        [
          { en: 'The clock icon in the second link can use alt="" because the visible text already names the destination.', da: 'Ur-ikonet i det andet link kan bruge alt="", fordi den synlige tekst allerede navngiver destinationen.' },
          0,
        ],
        [
          { en: 'The third link’s alt text is ignored because the link has an href.', da: 'Det tredje links alt-tekst ignoreres, fordi linket har en href.' },
          1,
        ],
        [
          { en: 'Repeating “View opening hours” in the clock icon’s alt would make the second link’s name clearer.', da: 'At gentage “View opening hours” i ur-ikonets alt ville gøre det andet links navn tydeligere.' },
          1,
        ],
      ],
      explanation: {
        en: 'The first link is image-only, so its alt supplies the name. The second link already has visible text, so the decorative icon can use alt="". The third link is also image-only, so its alt is not ignored. Repeating the text in the icon would duplicate the name.',
        da: 'Det første link er kun et billede, så dets alt giver navnet. Det andet link har allerede synlig tekst, så det dekorative ikon kan bruge alt="". Det tredje link er også kun et billede, så dets alt ignoreres ikke. At gentage teksten i ikonet ville duplikere navnet.',
      },
    }),

    // Icons and SVG
    b.single({
      slug: 'icon-button-missing-name',
      section: 'Icons and SVG',
      prompt: {
        en: 'A button contains only a search icon and no text. What is missing for screen-reader users?',
        da: 'En knap indeholder kun et søgeikon og ingen tekst. Hvad mangler der for skærmlæserbrugere?',
      },
      code: '<button type="button">\n    <svg width="20" height="20" viewBox="0 0 20 20">\n        <circle cx="8" cy="8" r="5" fill="none" stroke="currentColor"></circle>\n        <path d="M12 12L18 18" stroke="currentColor"></path>\n    </svg>\n</button>',
      language: 'html',
      options: [
        { en: 'An accessible name on the button, for example aria-label="Search".', da: 'Et tilgængeligt navn på knappen, for eksempel aria-label="Search".' },
        { en: 'A longer SVG path.', da: 'En længere SVG-path.' },
        { en: 'An alt attribute on the svg element.', da: 'En alt-attribut på svg-elementet.' },
        { en: 'A title element inside the circle.', da: 'Et title-element inde i circle.' },
      ],
      answer: 0,
      explanation: {
        en: 'The button has no text, so it has no accessible name; screen-reader users would hear only "button". The name belongs on the button, for example with aria-label="Search". The SVG shapes are not a text alternative, and alt is not the way to name inline SVG.',
        da: 'Knappen har ingen tekst og dermed intet tilgængeligt navn; skærmlæserbrugere hører kun "knap". Navnet hører til på knappen, for eksempel med aria-label="Search". SVG-formerne er ikke en alternativ tekst, og alt er ikke måden at navngive inline SVG på.',
      },
    }),
    b.annotate({
      slug: 'icon-button-parts',
      section: 'Icons and SVG',
      prompt: {
        en: 'Label each marked part of the button code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af knapkoden.',
      },
      code: '<button type="button" aria-label="Search">\n    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">\n        <circle cx="8" cy="8" r="5" fill="none" stroke="currentColor"></circle>\n        <path d="M12 12L18 18" stroke="currentColor"></path>\n    </svg>\n</button>',
      language: 'html',
      targets: [
        { text: 'aria-label="Search"', label: 'the button name' },
        { text: 'aria-hidden="true"', label: 'the icon visibility' },
        { text: 'type="button"', label: 'the button type' },
      ],
      annotations: [
        { en: 'Gives the button its accessible name', da: 'Giver knappen dens tilgængelige navn' },
        { en: 'Keeps the decorative SVG out of the accessibility tree', da: 'Holder den dekorative SVG ude af tilgængelighedstræet' },
        { en: 'Stops the button from submitting a form', da: 'Forhindrer knappen i at indsende en formular' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The button is named once through aria-label, the decorative SVG is hidden from assistive technology, and type="button" keeps the control from submitting a form.',
        da: 'Knappen navngives én gang via aria-label, den dekorative SVG skjules for hjælpemidlerne, og type="button" forhindrer kontrollen i at indsende en formular.',
      },
    }),
    { ...b.multi({
      slug: 'icon-svg-claims',
      section: 'Icons and SVG',
      prompt: {
        en: 'Which statements about icons and SVG are correct? Select all that apply.',
        da: 'Hvilke udsagn om ikoner og SVG er korrekte? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'An icon-only button needs an accessible name, for example with aria-label.',
          da: 'En knap med kun et ikon har brug for et tilgængeligt navn, for eksempel med aria-label.',
        },
        {
          en: 'A decorative SVG inside a named button can be hidden with aria-hidden="true".',
          da: 'En dekorativ SVG inde i en navngivet knap kan skjules med aria-hidden="true".',
        },
        {
          en: 'A standalone informative SVG needs its own accessible naming approach.',
          da: 'En selvstændig informativ SVG har brug for sin egen måde at få et tilgængeligt navn på.',
        },
        { en: 'The circle element’s coordinates are announced as the button name.', da: 'Circle-elementets koordinater læses som knappens navn.' },
        { en: 'The SVG must repeat the button’s aria-label as visible text.', da: 'SVG’en skal gentage knappens aria-label som synlig tekst.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Name the button, hide the decorative SVG so it is not announced separately, and give an informative standalone SVG its own name. Coordinates are not a name, and visible repetition is not required.',
        da: 'Navngiv knappen, skjul den dekorative SVG, så den ikke læses separat, og giv en informativ selvstændig SVG sit eget navn. Koordinater er ikke et navn, og synlig gentagelse er ikke påkrævet.',
      },
    }), retired: true },
    b.multi({
      slug: 'icon-svg-claims.v2',
      section: 'Icons and SVG',
      prompt: {
        en: 'The button below uses an icon and inline SVG. Which statements about it are correct? Select all that apply.',
        da: 'Knappen nedenfor bruger et ikon og inline SVG. Hvilke udsagn om den er korrekte? Vælg alle, der passer.',
      },
      code: '<button type="button" aria-label="Search">\n    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">\n        <circle cx="8" cy="8" r="5" fill="none" stroke="currentColor"></circle>\n        <path d="M12 12L18 18" stroke="currentColor"></path>\n    </svg>\n</button>',
      language: 'html',
      options: [
        {
          en: 'The button gets its accessible name from aria-label.',
          da: 'Knappen får sit tilgængelige navn fra aria-label.',
        },
        {
          en: 'The decorative SVG is hidden from the accessibility tree with aria-hidden="true".',
          da: 'Den dekorative SVG skjules fra tilgængelighedstræet med aria-hidden="true".',
        },
        {
          en: 'An informative standalone SVG would need its own accessible name.',
          da: 'En informativ selvstændig SVG ville have brug for sit eget tilgængelige navn.',
        },
        { en: 'The circle coordinates are announced as the button name.', da: 'Circle-koordinaterne læses som knappens navn.' },
        { en: 'The SVG must repeat aria-label as visible text.', da: 'SVG’en skal gentage aria-label som synlig tekst.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'aria-label names the button, and aria-hidden="true" keeps the decorative SVG out of the accessibility tree. A standalone informative SVG needs its own name; coordinates are not a name, and visible repetition is not required.',
        da: 'aria-label navngiver knappen, og aria-hidden="true" holder den dekorative SVG ude af tilgængelighedstræet. En selvstændig informativ SVG har brug for sit eget navn; koordinater er ikke et navn, og synlig gentagelse er ikke påkrævet.',
      },
    }),
    b.single({
      slug: 'standalone-svg-name',
      section: 'Icons and SVG',
      prompt: {
        en: 'An informative diagram is an SVG that stands alone in the page, outside any button. How should it be made accessible?',
        da: 'Et informativt diagram er en SVG, der står alene på siden uden for en knap. Hvordan gøres den tilgængelig?',
      },
      options: [
        { en: 'Give the SVG its own accessible name, for example with a title or aria-label.', da: 'Giv SVG’en sit eget tilgængelige navn, for eksempel med et title eller aria-label.' },
        { en: 'Add aria-hidden="true" to the SVG.', da: 'Tilføj aria-hidden="true" til SVG’en.' },
        { en: 'Do nothing, because SVG content is never announced.', da: 'Gør ingenting, fordi SVG-indhold aldrig læses op.' },
        { en: 'Add an alt attribute to the SVG element.', da: 'Tilføj en alt-attribut til SVG-elementet.' },
      ],
      answer: 0,
      explanation: {
        en: 'A standalone informative SVG needs its own accessible naming approach so its message is available. aria-hidden would remove it entirely, and inline SVG is not named with the img alt attribute.',
        da: 'En selvstændig informativ SVG har brug for sin egen måde at få et tilgængeligt navn på, så budskabet er tilgængeligt. aria-hidden ville fjerne den helt, og inline SVG navngives ikke med img-elementets alt-attribut.',
      },
    }),
  ],
};
