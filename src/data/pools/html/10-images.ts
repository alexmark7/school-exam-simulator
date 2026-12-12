import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.10-images';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Alternative text
    b.match({
      slug: 'alt-by-purpose',
      section: 'Alternative text',
      prompt: {
        en: 'Match each kind of image with the text alternative that serves its purpose.',
        da: 'Match hver slags billede med det tekstalternativ, der tjener dets formål.',
      },
      pairs: [
        [{ en: 'An informative photograph', da: 'Et informativt fotografi' }, { en: 'Describe the information the photo contributes', da: 'Beskriv den information, fotografiet bidrager med' }],
        [{ en: 'A purely decorative flourish', da: 'En rent dekorativ udsmykning' }, { en: 'Use an empty `alt=""`', da: 'Brug en tom `alt=""`' }],
        [{ en: 'An image that is the only content of a link', da: 'Et billede, der er det eneste indhold i et link' }, { en: 'Describe the link’s destination or purpose', da: 'Beskriv linkets mål eller formål' }],
        [{ en: 'A chart', da: 'Et diagram' }, { en: 'Give a short summary and provide the detailed data nearby', da: 'Giv et kort resumé og anbring de detaljerede data i nærheden' }],
        [{ en: 'An image containing important text', da: 'Et billede med vigtig tekst' }, { en: 'Include that text; prefer real HTML text where possible', da: 'Medtag teksten; foretræk rigtig HTML-tekst, hvor det er muligt' }],
      ],
      explanation: {
        en: 'The alternative depends on the image’s purpose in context. Decorative images get an empty alt, while informative images and image-only links need text that serves the reader.',
        da: 'Alternativet afhænger af billedets formål i sammenhængen. Dekorative billeder får en tom alt, mens informative billeder og billedlinks skal have tekst, der hjælper læseren.',
      },
    }),
    b.single({
      slug: 'omitted-alt-announcement',
      section: 'Alternative text',
      prompt: {
        en: 'A screen reader reaches this image. What may it announce?',
        da: 'En skærmlæser når frem til dette billede. Hvad kan den finde på at læse op?',
      },
      code: '<img src="images/team-photo.jpg">',
      language: 'html',
      options: [
        { en: 'The filename, such as "team-photo.jpg".', da: 'Filnavnet, for eksempel "team-photo.jpg".' },
        { en: 'Nothing at all, because the image becomes invisible.', da: 'Intet, fordi billedet bliver usynligt.' },
        { en: 'The image’s width and height in pixels.', da: 'Billedets bredde og højde i pixels.' },
        { en: 'An error message saying the page is invalid.', da: 'En fejlmeddelelse om, at siden er ugyldig.' },
      ],
      answer: 0,
      explanation: {
        en: 'Omitting `alt` is not the same as an empty `alt`: the screen reader may fall back to the filename. Only `alt=""` deliberately marks an image as decorative.',
        da: 'At udelade `alt` er ikke det samme som en tom `alt`: skærmlæseren kan falde tilbage på filnavnet. Kun `alt=""` markerer med vilje et billede som dekorativt.',
      },
    }),
    b.single({
      slug: 'image-link-alt',
      section: 'Alternative text',
      prompt: {
        en: 'A library logo is the only content of a link back to the home page. Which `alt` text serves the link best?',
        da: 'Et bibliotekslogo er det eneste indhold i et link tilbage til forsiden. Hvilken `alt`-tekst hjælper linket bedst?',
      },
      options: [
        { en: '"City Library home"', da: '"City Library home"' },
        { en: '"City Library logo"', da: '"City Library logo"' },
        { en: '"" (empty)', da: '"" (tom)' },
        { en: '"logo.svg"', da: '"logo.svg"' },
      ],
      answer: 0,
      explanation: {
        en: 'The image is the link’s only content, so its `alt` becomes the link’s accessible name and should describe the destination. "City Library logo" names the picture instead of where the link goes, and an empty alt would leave the link unnamed.',
        da: 'Billedet er linkets eneste indhold, så dets `alt` bliver linkets tilgængelige navn og skal beskrive målet. "City Library logo" navngiver billedet i stedet for at sige, hvor linket fører hen, og en tom alt ville efterlade linket uden navn.',
      },
    }),
    { ...b.multi({
      slug: 'alt-text-practice',
      section: 'Alternative text',
      prompt: {
        en: 'Which of these are good practice for alternative text? Select all that apply.',
        da: 'Hvilke af disse er god praksis for tekstalternativer? Vælg alle, der passer.',
      },
      options: [
        { en: 'An empty `alt=""` marks an image as decorative.', da: 'En tom `alt=""` markerer et billede som dekorativt.' },
        { en: 'Text such as "Picture of a red bicycle" is usually unnecessary.', da: 'Tekst som "Picture of a red bicycle" er normalt unødvendig.' },
        {
          en: 'Essential information can live in the `title` attribute alone.',
          da: 'Vigtig information kan ligge alene i `title`-attributtet.',
        },
        { en: 'An informative photo’s alt describes what the photo contributes to the page.', da: 'Alt-teksten for et informativt foto beskriver, hvad fotografiet bidrager med på siden.' },
        { en: 'The filename is a good fallback when writing alt text.', da: 'Filnavnet er et godt udgangspunkt, når man skriver alt-tekst.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Empty alt is the deliberate decorative marker, “picture of” repeats the role the screen reader already announces, and informative photos describe their contribution. `title` tooltips are unreliable on touch and for keyboard users, and filenames say nothing useful.',
        da: 'Tom alt er den bevidste markering af et dekorativt billede, “picture of” gentager den rolle, skærmlæseren allerede annoncerer, og informative fotos beskriver deres bidrag. `title`-værktøjstip er upålidelige på touch og for tastaturbrugere, og filnavne siger intet brugbart.',
      },
    }), retired: true },
    b.multi({
      slug: 'alt-text-practice.v2',
      section: 'Alternative text',
      prompt: {
        en: 'The page uses the three images below. Which statements about their alternative text are correct? Select all that apply.',
        da: 'Siden bruger de tre billeder nedenfor. Hvilke udsagn om deres tekstalternativer er korrekte? Vælg alle, der passer.',
      },
      code: '<img src="images/team.jpg" alt="The 2026 support team at the help desk">\n<img src="images/divider.svg" alt="">\n<a href="index.html"><img src="images/logo.svg" alt="City Library home"></a>',
      language: 'html',
      options: [
        { en: 'The team photo\'s alt describes what the photo contributes.', da: 'Holdfotografiet\'s alt beskriver, hvad fotografiet bidrager med.' },
        { en: 'The divider\'s empty alt marks it as decorative.', da: 'Skillelinjens tomme alt markerer den som dekorativ.' },
        { en: 'The logo\'s alt describes the link\'s destination.', da: 'Logoets alt beskriver linkets destination.' },
        { en: 'The team photo should use alt="Picture of the team".', da: 'Holdfotografiet bør bruge alt="Picture of the team".' },
        { en: 'The divider should use alt="divider.svg" to identify it.', da: 'Skillelinjen bør bruge alt="divider.svg" for at identificere den.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The team photo\'s alt adds the information the photo contributes, the divider is decorative and takes alt="", and the logo supplies the link\'s destination. "Picture of" repeats the image role, and a filename does not describe the image.',
        da: 'Holdfotografiet\'s alt tilføjer den information, fotografiet bidrager med, skillelinjen er dekorativ og får alt="", og logoet angiver linkets destination. "Picture of" gentager billedrollen, og et filnavn beskriver ikke billedet.',
      },
    }),

    b.bug({
      slug: 'unnamed-icon-link',
      section: 'Alternative text',
      prompt: {
        en: 'The clock icon is the only content of this link to the opening-hours page. Mark the line where you would set the image’s text alternative so a screen reader can announce the link’s destination.',
        da: 'Urikonet er det eneste indhold i linket til siden med åbningstider. Markér linjen, hvor du ville angive billedets alternative tekst, så en skærmlæser kan læse linkets destination op.',
      },
      code: '<a href="hours.html">\n    <img src="images/clock.svg" alt="" width="48" height="48">\n</a>',
      line: 2,
      language: 'html',
      explanation: {
        en: 'The image is the link’s only content. With `alt=""`, it gives the link no accessible name. Set `alt="Opening hours"` on the image so a screen reader can tell users where the link goes.',
        da: 'Billedet er linkets eneste indhold. Med `alt=""` får linket intet tilgængeligt navn. Sæt `alt="Opening hours"` på billedet, så en skærmlæser kan fortælle, hvor linket fører hen.',
      },
    }),

    b.single({
      slug: 'img-void-replaced',
      section: 'Alternative text',
      prompt: {
        en: 'The team photo should be announced as "Our team in 2026". Why is this markup wrong?',
        da: 'Holdfotoet skal annonceres som "Our team in 2026". Hvorfor er denne markup forkert?',
      },
      code: '<img src="images/team.jpg">Our team in 2026</img>',
      language: 'html',
      options: [
        { en: '`img` is a void, replaced element: it has no closing tag and no child HTML — the text belongs in `alt`.', da: '`img` er et void- og replaced-element: det har ingen sluttag og intet børneindhold — teksten hører hjemme i `alt`.' },
        { en: 'The closing tag is fine, but the text must sit in a `<figcaption>` instead.', da: 'Sluttagget er fint, men teksten skal i stedet ligge i en `<figcaption>`.' },
        { en: '`src` must be an absolute URL; a relative path only works for links.', da: '`src` skal være en absolut URL; en relativ sti virker kun til links.' },
        { en: 'The text will simply be painted on top of the image, so nothing is missing.', da: 'Teksten bliver blot tegnet oven på billedet, så intet mangler.' },
      ],
      answer: 0,
      explanation: {
        en: 'img has no child content or closing tag. Put the wording in alt="Our team in 2026" so it becomes the text alternative for the image.',
        da: 'img har hverken underliggende indhold eller lukketag. Skriv alt="Our team in 2026", så teksten bliver billedets tekstalternativ.',
      },
    }),

    // Dimensions and aspect ratio
    b.single({
      slug: 'attributes-reserve-space',
      section: 'Dimensions and aspect ratio',
      prompt: {
        en: 'Why should the `img` include unitless `width` and `height` attributes that match the file’s proportions?',
        da: 'Hvorfor bør `img` have enhedsløse `width`- og `height`-attributter, der passer til filens proportioner?',
      },
      options: [
        { en: 'They let the browser reserve space before the image downloads, reducing layout shift.', da: 'De lader browseren reservere plads, før billedet downloades, så layoutet skifter mindre.' },
        { en: 'They make the browser download a smaller file.', da: 'De får browseren til at downloade en mindre fil.' },
        { en: 'They remove the need for any CSS on the image.', da: 'De fjerner behovet for CSS på billedet.' },
        { en: 'They convert the image to a responsive format.', da: 'De konverterer billedet til et responsivt format.' },
      ],
      answer: 0,
      explanation: {
        en: 'The attributes describe the image’s proportions, so the browser can set aside the right space before the file arrives. They do not change the download, and CSS can still override the displayed size.',
        da: 'Attributterne beskriver billedets proportioner, så browseren kan reservere den rigtige plads, før filen ankommer. De ændrer ikke downloadet, og CSS kan stadig overstyre den viste størrelse.',
      },
    }),
    b.single({
      slug: 'downscale-download',
      section: 'Dimensions and aspect ratio',
      prompt: {
        en: 'A 3000-pixel-wide JPEG is displayed at 300 pixels. What is the effect on the download?',
        da: 'En JPEG-fil, der er 3000 pixels bred, vises i 300 pixels. Hvad betyder det for downloadet?',
      },
      options: [
        { en: 'The full 3000-pixel file is still downloaded.', da: 'Den fulde fil på 3000 pixels bliver stadig downloadet.' },
        { en: 'The browser downloads only the pixels it displays.', da: 'Browseren downloader kun de pixels, den viser.' },
        { en: 'The file shrinks automatically before download.', da: 'Filen skrumper automatisk før download.' },
        { en: 'Only SVG images avoid this problem.', da: 'Kun SVG-billeder undgår dette problem.' },
      ],
      answer: 0,
      explanation: {
        en: 'Display size is a CSS decision; the browser still fetches the original file. Resize or compress the asset, or offer appropriately sized alternatives such as `srcset`.',
        da: 'Visningsstørrelsen er en CSS-beslutning; browseren henter stadig den oprindelige fil. Tilpas eller komprimer filen, eller tilbyd alternativer i passende størrelser som `srcset`.',
      },
    }),
    b.typed({
      slug: 'preserve-aspect-ratio',
      section: 'Dimensions and aspect ratio',
      prompt: {
        en: 'The width is already capped at the container width. Complete the height declaration so the image keeps its proportions as its width changes.',
        da: 'Billedets bredde er allerede begrænset til containerens bredde. Udfyld højdereglen, så billedet bevarer proportionerne, når bredden ændres.',
      },
      code: 'img {\n    display: block;\n    max-width: 100%;\n    {{answer}}\n}',
      expected: 'height: auto;',
      alternatives: ['height: auto'],
      language: 'css',
      explanation: {
        en: '`max-width: 100%` caps the width at the container, and `height: auto` lets the height follow the width so the aspect ratio is preserved. A fixed height would distort the image.',
        da: '`max-width: 100%` begrænser bredden til containeren, og `height: auto` lader højden følge bredden, så proportionerne bevares. En fast højde ville forvrænge billedet.',
      },
    }),
    b.match({
      slug: 'dimension-declarations',
      section: 'Dimensions and aspect ratio',
      prompt: {
        en: 'Match each piece of CSS or HTML with its effect on an image.',
        da: 'Match hver CSS- eller HTML-del med dens virkning på et billede.',
      },
      pairs: [
        [{ code: 'max-width: 100%;' }, { en: 'Never lets the image grow wider than its container', da: 'Lader aldrig billedet blive bredere end sin container' }],
        [{ code: 'height: auto;' }, { en: 'Keeps the aspect ratio as the width changes', da: 'Bevarer proportionerne, når bredden ændres' }],
        [{ code: 'width="600" height="400"' }, { en: 'Lets the browser reserve space before the image loads', da: 'Lader browseren reservere plads, før billedet indlæses' }],
      ],
      explanation: {
        en: '`max-width` keeps the image inside its container, and `height: auto` maintains proportions. Width and height attributes describe the proportions so the browser can reserve space early.',
        da: '`max-width` holder billedet inde i containeren, og `height: auto` bevarer proportionerne. Width- og height-attributter beskriver proportionerne, så browseren kan reservere plads tidligt.',
      },
    }),

    // Figures and captions
    { ...b.single({
      slug: 'figcaption-position',
      section: 'Figures and captions',
      prompt: {
        en: 'Where may a `figcaption` be placed inside a `figure`?',
        da: 'Hvor må en `figcaption` placeres inde i en `figure`?',
      },
      options: [
        { en: 'As the first or the last child of the `figure`.', da: 'Som det første eller det sidste barn af `figure`.' },
        { en: 'Only as the last child.', da: 'Kun som det sidste barn.' },
        { en: 'Only as the first child.', da: 'Kun som det første barn.' },
        { en: 'Anywhere between the images inside the figure.', da: 'Hvor som helst mellem billederne i figuren.' },
      ],
      answer: 0,
      explanation: {
        en: 'The optional `figcaption` goes first or last inside the figure. It is one caption for the whole figure, not a label attached to each image.',
        da: 'Den valgfrie `figcaption` står først eller sidst inde i figuren. Det er én billedtekst til hele figuren, ikke en etiket på hvert billede.',
      },
    }), retired: true },
    b.single({
      slug: 'figcaption-position.v2',
      section: 'Figures and captions',
      prompt: {
        en: 'The caption sits between two images in the figure below. Which statement describes the problem?',
        da: 'Billedteksten står mellem to billeder i figuren nedenfor. Hvilket udsagn beskriver problemet?',
      },
      code: '<figure>\n    <img src="images/before.jpg" alt="The reading room before renovation">\n    <figcaption>Before and after the renovation.</figcaption>\n    <img src="images/after.jpg" alt="The reading room after renovation">\n</figure>',
      language: 'html',
      options: [
        { en: 'A figcaption must be the first or last child of the figure, so this caption is in the wrong place.', da: 'En figcaption skal være det første eller sidste barn af figure, så billedteksten står forkert.' },
        { en: 'A figcaption may sit between images as long as it describes both.', da: 'En figcaption må gerne stå mellem billeder, så længe den beskriver begge.' },
        { en: 'The caption is valid, but it must be inside the first image.', da: 'Billedteksten er gyldig, men den skal ligge inde i det første billede.' },
        { en: 'The figure may have only one image, so the second image is the problem.', da: 'En figure må kun have ét billede, så det andet billede er problemet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The optional figcaption goes first or last inside the figure. It is one caption for the whole figure, so with two images it belongs before the first image or after the last one, not between them.',
        da: 'Den valgfrie figcaption står først eller sidst i figure. Det er én billedtekst til hele figuren, så med to billeder hører den før det første billede eller efter det sidste, ikke mellem dem.',
      },
    }),

    b.single({
      slug: 'alt-versus-caption',
      section: 'Figures and captions',
      prompt: {
        en: 'A photograph shows a stone bridge with three arches. The caption says "The bridge was restored in 2024." Which `alt` text conveys what the photo adds?',
        da: 'Et foto viser en stenbro med tre buer. Billedteksten lyder "The bridge was restored in 2024." Hvilken `alt`-tekst formidler det, billedet tilføjer?',
      },
      options: [
        { en: '"A stone bridge with three arches"', da: '"A stone bridge with three arches"' },
        { en: '"The bridge was restored in 2024"', da: '"The bridge was restored in 2024"' },
        { en: '"Photo"', da: '"Photo"' },
        { en: '"bridge.jpg"', da: '"bridge.jpg"' },
      ],
      answer: 0,
      explanation: {
        en: 'The caption already gives the visible context, so the alt describes the visual information that would otherwise be missing. Repeating the caption adds nothing, and "Photo" or the filename says nothing about the content.',
        da: 'Billedteksten giver allerede den synlige kontekst, så alt-teksten beskriver den visuelle information, der ellers ville mangle. At gentage billedteksten tilføjer intet, og "Photo" eller filnavnet siger intet om indholdet.',
      },
    }),
    { ...b.matrix({
      slug: 'figure-facts',
      section: 'Figures and captions',
      prompt: {
        en: 'Is each statement about figures true or false?',
        da: 'Er hvert udsagn om figures sandt eller falsk?',
      },
      rows: [
        [{ en: 'A figure is a self-contained unit.', da: 'En figure er en selvstændig enhed.' }, 0],
        [{ en: 'A figure can contain several images, a table or code.', da: 'En figure kan indeholde flere billeder, en tabel eller kode.' }, 0],
        [{ en: 'The caption replaces the need for alternative text on the image.', da: 'Billedteksten erstatter behovet for et tekstalternativ på billedet.' }, 1],
        [{ en: 'The `figcaption` must always be the last child.', da: '`figcaption` skal altid være det sidste barn.' }, 1],
      ],
      explanation: {
        en: 'A figure stands on its own and may hold various content. Its caption is visible context, not an alternative to `alt`, and the caption may come first or last.',
        da: 'En figure står alene og kan indeholde forskelligt indhold. Dens billedtekst er synlig kontekst, ikke et alternativ til `alt`, og billedteksten kan stå først eller sidst.',
      },
    }), retired: true },
    b.multi({
      slug: 'figure-facts.v2',
      section: 'Figures and captions',
      prompt: {
        en: 'The page uses the figure below. Which statements about it are correct? Select all that apply.',
        da: 'Siden bruger figuren nedenfor. Hvilke udsagn om den er korrekte? Vælg alle, der passer.',
      },
      code: '<figure>\n    <img src="images/bridge.jpg" alt="A stone bridge with three arches"\n         width="800" height="500">\n    <figcaption>The bridge was restored in 2024.</figcaption>\n</figure>',
      language: 'html',
      options: [
        { en: 'The figcaption is the figure\'s visible caption.', da: 'Figcaption er figurens synlige billedtekst.' },
        { en: 'The alt text repeats information already in the caption.', da: 'Alt-teksten gentager information, der allerede står i billedteksten.' },
        { en: 'The figure could contain a table or code block instead of an image.', da: 'Figuren kunne indeholde en tabel eller en kodeblok i stedet for et billede.' },
        { en: 'The figcaption could be moved before the image.', da: 'Figcaption kunne flyttes før billedet.' },
        { en: 'The caption removes the need for alt text.', da: 'Billedteksten fjerner behovet for alt-tekst.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'The caption supplies visible context, while alt describes the visual information the caption does not give. A figure is a self-contained unit and may hold images, tables or code. Its optional figcaption may be first or last, and it never replaces the image\'s text alternative.',
        da: 'Billedteksten giver synlig kontekst, mens alt beskriver den visuelle information, som billedteksten ikke giver. En figure er en selvstændig enhed og kan indeholde billeder, tabeller eller kode. Dens valgfrie figcaption kan stå først eller sidst og erstatter aldrig billedets tekstalternativ.',
      },
    }),


    // Formats and file size
    { ...b.match({
      slug: 'format-uses',
      section: 'Formats and file size',
      prompt: {
        en: 'Match each image format with its typical use.',
        da: 'Match hvert billedformat med dets typiske anvendelse.',
      },
      pairs: [
        [{ en: 'JPEG', da: 'JPEG' }, { en: 'Compressed photographs without transparency', da: 'Komprimerede fotografier uden gennemsigtighed' }],
        [{ en: 'PNG', da: 'PNG' }, { en: 'Lossless graphics and transparency', da: 'Tabsløs grafik og gennemsigtighed' }],
        [{ en: 'WebP', da: 'WebP' }, { en: 'Compressed photographs or graphics, including transparency', da: 'Komprimerede fotografier eller grafik, også med gennemsigtighed' }],
        [{ en: 'AVIF', da: 'AVIF' }, { en: 'Highly compressed photographs and graphics', da: 'Stærkt komprimerede fotografier og grafik' }],
        [{ en: 'SVG', da: 'SVG' }, { en: 'Vector icons, diagrams and logos', da: 'Vektorikoner, diagrammer og logoer' }],
      ],
      explanation: {
        en: 'JPEG and AVIF suit photographs, PNG suits lossless graphics with transparency, WebP covers both photo and graphic use, and SVG is the vector format for icons, diagrams and logos.',
        da: 'JPEG og AVIF passer til fotografier, PNG til tabsløs grafik med gennemsigtighed, WebP dækker både foto og grafik, og SVG er vektorformatet til ikoner, diagrammer og logoer.',
      },
    }), retired: true },
    b.match({
      slug: 'format-uses.v2',
      section: 'Formats and file size',
      prompt: {
        en: 'Match each choice of image format to its description.',
        da: 'Match hvert valg af billedformat med den tilhørende beskrivelse.',
      },
      pairs: [
        [{ en: 'JPEG', da: 'JPEG' }, { en: 'Common photo format with no support for transparency', da: 'Almindeligt fotoformat uden understøttelse af gennemsigtighed' }],
        [{ en: 'PNG', da: 'PNG' }, { en: 'Raster format that uses only lossless compression and supports transparency', da: 'Rasterformat, der altid komprimerer tabsløst og understøtter gennemsigtighed' }],
        [{ en: 'WebP and AVIF', da: 'WebP og AVIF' }, { en: 'Two newer raster formats that support lossy compression and transparency', da: 'To nyere rasterformater, der understøtter komprimering med tab og gennemsigtighed' }],
        [{ en: 'SVG', da: 'SVG' }, { en: 'Vector format for scalable icons, diagrams and logos', da: 'Vektorformat til skalerbare ikoner, diagrammer og logoer' }],
      ],
      explanation: {
        en: 'JPEG is common for photos and has no alpha channel. PNG compresses losslessly and supports transparency. WebP and AVIF can both use lossy compression for photos or graphics with transparency. SVG stores vector shapes, so they scale without losing sharpness.',
        da: 'JPEG bruges ofte til fotos og har ingen alfakanal. PNG komprimerer tabsløst og understøtter gennemsigtighed. WebP og AVIF kan begge bruge komprimering med tab til fotos og grafik med gennemsigtighed. SVG gemmer vektorformer, så de kan skaleres uden at miste skarphed.',
      },
    }),
    b.single({
      slug: 'svg-logo-choice',
      section: 'Formats and file size',
      prompt: {
        en: 'A logo consists of vector shapes and must stay sharp at different sizes. Which format keeps those shapes instead of storing pixels?',
        da: 'Et logo består af vektorformer og skal fremstå skarpt i forskellige størrelser. Hvilket format bevarer formerne i stedet for at gemme pixels?',
      },
      options: [
        { en: 'SVG', da: 'SVG' },
        { en: 'JPEG', da: 'JPEG' },
        { en: 'PNG', da: 'PNG' },
        { en: 'AVIF', da: 'AVIF' },
      ],
      answer: 0,
      explanation: {
        en: 'SVG is a vector format, so it scales without losing sharpness and suits logos. The other formats store pixels, so a logo would either blur when enlarged or need several files.',
        da: 'SVG er et vektorformat, så det skalerer uden at miste skarphed og passer til logoer. De andre formater gemmer pixels, så et logo ville sløres ved forstørrelse eller kræve flere filer.',
      },
    }),
    { ...b.multi({
      slug: 'responsible-image-use',
      section: 'Formats and file size',
      prompt: {
        en: 'Which of these are responsible ways to use image files? Select all that apply.',
        da: 'Hvilke af disse er ansvarlig brug af billedfiler? Vælg alle, der passer.',
      },
      options: [
        { en: 'Choose compression and dimensions for the intended display.', da: 'Vælg komprimering og dimensioner efter den tilsigtede visning.' },
        { en: 'Use descriptive filenames.', da: 'Brug beskrivende filnavne.' },
        { en: 'An image that appears in a search result may be reused freely.', da: 'Et billede, der vises i et søgeresultat, må genbruges frit.' },
        { en: 'Linking directly to another site’s image depends on its permissions and continued availability.', da: 'Direkte links til et andet sites billede afhænger af dets tilladelser og fortsatte tilgængelighed.' },
        { en: 'Use the largest available file so the image stays sharp everywhere.', da: 'Brug den største tilgængelige fil, så billedet er skarpt overalt.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Size and compression should match the display, filenames should describe the image, and hotlinked images depend on the other site. A search result is not a licence, and an oversized file costs download time without improving the display.',
        da: 'Størrelse og komprimering skal passe til visningen, filnavne skal beskrive billedet, og hotlinkede billeder afhænger af det andet site. Et søgeresultat er ikke en licens, og en for stor fil koster downloadtid uden at forbedre visningen.',
      },
    }), retired: true },
    b.multi({
      slug: 'responsible-image-use.v2',
      section: 'Formats and file size',
      prompt: {
        en: 'A student wants to use the photo below from another site. Which statements are correct? Select all that apply.',
        da: 'En studerende vil bruge billedet nedenfor fra et andet site. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<img src="https://another-site.example/photos/library.jpg"\n     alt="City Library reading room">',
      language: 'html',
      options: [
        { en: 'The image may be reused freely because it appears in a search result.', da: 'Billedet må genbruges frit, fordi det vises i et søgeresultat.' },
        { en: 'Hotlinking depends on the other site\'s permissions and continued availability.', da: 'Hotlinking afhænger af det andet sites tilladelser og fortsatte tilgængelighed.' },
        { en: 'The page should choose compression and dimensions for the intended display.', da: 'Siden bør vælge komprimering og dimensioner efter den tilsigtede visning.' },
        { en: 'A descriptive filename helps identify the asset.', da: 'Et beskrivende filnavn hjælper med at identificere filen.' },
        { en: 'The largest available file is best so the image stays sharp everywhere.', da: 'Den største tilgængelige fil er bedst, så billedet er skarpt overalt.' },
      ],
      answers: [1, 2, 3],
      explanation: {
        en: 'A search result is not a licence, and a hotlinked image depends on the other site\'s permissions and continued availability. Use compression and dimensions that fit the display, and keep filenames descriptive. An oversized file costs download time without improving the display.',
        da: 'Et søgeresultat er ikke en licens, og et hotlinket billede afhænger af det andet sites tilladelser og fortsatte tilgængelighed. Brug komprimering og dimensioner, der passer til visningen, og hold filnavnene beskrivende. En for stor fil koster downloadtid uden at forbedre visningen.',
      },
    }),


    // `srcset` and `sizes`
    b.typed({
      slug: 'width-descriptor',
      section: '`srcset` and `sizes`',
      prompt: {
        en: 'Complete the `srcset` so the 800-pixel-wide file is offered with its actual pixel width, next to the 400-pixel file.',
        da: 'Udfyld `srcset`, så filen med bredden 800 pixels tilbydes med sin faktiske bredde i pixels ved siden af filen på 400 pixels.',
      },
      code: '<img src="images/bridge-800.jpg"\n     srcset="images/bridge-400.jpg 400w, images/bridge-800.jpg {{answer}}"\n     sizes="(max-width: 600px) 100vw, 600px"\n     alt="A stone bridge with three arches" width="800" height="500">',
      expected: '800w',
      language: 'html',
      explanation: {
        en: '`srcset` lists each file with its actual pixel width using the `w` descriptor, so the 800-pixel file gets `800w`. `800px` would describe a CSS length, not the image’s intrinsic width.',
        da: '`srcset` oplister hver fil med dens faktiske bredde i pixels ved hjælp af `w`-deskriptoren, så filen på 800 pixels får `800w`. `800px` ville beskrive en CSS-længde, ikke billedets indre bredde.',
      },
    }),
    b.tokens({
      slug: 'sizes-viewport-token',
      section: '`srcset` and `sizes`',
      prompt: {
        en: 'At viewport widths of 600 px or less, CSS makes the image fill the viewport. Choose the matching value for sizes.',
        da: 'Ved viewportbredder på 600 px eller derunder får CSS billedet til at fylde hele viewporten. Vælg den tilsvarende værdi for sizes.',
      },
      code: '<img src="images/bridge-800.jpg"\n     srcset="images/bridge-400.jpg 400w, images/bridge-800.jpg 800w"\n     sizes="(max-width: 600px) {{width}}, 600px"\n     alt="A stone bridge with three arches" width="800" height="500">',
      tokens: ['100vw', '100%', '400w', '600px'],
      answers: { width: 0 },
      language: 'html',
      explanation: {
        en: '100vw is the full viewport width. In sizes, it describes the expected display width so the browser can pick a source. The CSS controls the actual width.',
        da: '100vw svarer til hele viewportens bredde. I sizes beskriver værdien den forventede visningsbredde, så browseren kan vælge en billedkilde. CSS styrer den faktiske bredde.',
      },
    }),
    b.single({
      slug: 'sizes-not-css-width',
      section: '`srcset` and `sizes`',
      prompt: {
        en: 'This markup says the image should fill the viewport below 600 pixels and be 600 pixels wide above that. But CSS makes it 300 pixels wide on desktop. What is the problem?',
        da: 'Denne markup siger, at billedet skal fylde viewporten under 600 pixels og være 600 pixels bredt derover. Men CSS gør det 300 pixels bredt på desktop. Hvad er problemet?',
      },
      code: '<img src="images/bridge-800.jpg"\n     srcset="images/bridge-400.jpg 400w, images/bridge-800.jpg 800w"\n     sizes="(max-width: 600px) 100vw, 600px"\n     alt="A stone bridge with three arches" width="800" height="500">',
      language: 'html',
      options: [
        { en: '`sizes` describes an expected width that does not match the CSS layout, so the browser may choose a file for the wrong width.', da: '`sizes` beskriver en forventet bredde, der ikke passer til CSS-layoutet, så browseren kan vælge en fil til den forkerte bredde.' },
        { en: '`sizes` sets the CSS width, so the CSS rule is simply ignored.', da: '`sizes` sætter CSS-bredden, så CSS-reglen bliver simpelthen ignoreret.' },
        { en: '`srcset` cannot be combined with `sizes` on the same image.', da: '`srcset` kan ikke kombineres med `sizes` på samme billede.' },
        { en: 'The `w` descriptors must always match the `sizes` value exactly.', da: '`w`-deskriptorerne skal altid svare præcis til værdien i `sizes`.' },
      ],
      answer: 0,
      explanation: {
        en: '`sizes` declares the expected rendered width and helps the browser pick a source; it does not set the CSS width. When the layout disagrees with it, the browser’s choice can be wrong.',
        da: '`sizes` erklærer den forventede viste bredde og hjælper browseren med at vælge en kilde; det sætter ikke CSS-bredden. Når layoutet ikke stemmer med det, kan browserens valg blive forkert.',
      },
    }),
    { ...b.matrix({
      slug: 'srcset-facts',
      section: '`srcset` and `sizes`',
      prompt: {
        en: 'An image uses width descriptors such as `400w` and `800w` in `srcset`. Which statements about `srcset` and `sizes` are true or false?',
        da: 'Et billede bruger breddeangivelser som `400w` og `800w` i `srcset`. Hvilke udsagn om `srcset` og `sizes` er sande eller falske?',
      },
      rows: [
        [{ en: '`srcset` offers files with their actual pixel widths.', da: '`srcset` tilbyder filer med deres faktiske bredde i pixels.' }, 0],
        [{ en: '`sizes` describes the expected rendered width.', da: '`sizes` beskriver den forventede viste bredde.' }, 0],
        [{ en: 'The browser may also consider device pixel density when choosing.', da: 'Browseren kan også tage hensyn til skærmens pixeltæthed, når den vælger.' }, 0],
        [{ en: '`sizes` sets the element’s CSS width.', da: '`sizes` sætter elementets CSS-bredde.' }, 1],
        [{ en: 'A browser must always download every file listed in `srcset`.', da: 'En browser skal altid downloade hver fil, der står i `srcset`.' }, 1],
      ],
      explanation: {
        en: 'The browser chooses one suitable source using the rendered width, pixel density and other factors, so it does not download them all. `sizes` is a declaration for that choice, not a CSS width.',
        da: 'Browseren vælger én passende kilde ud fra den viste bredde, pixeltætheden og andre faktorer, så den downloader ikke dem alle. `sizes` er en erklæring til det valg, ikke en CSS-bredde.',
      },
    }), retired: true },
    b.multi({
      slug: 'srcset-facts.v2',
      section: '`srcset` and `sizes`',
      prompt: {
        en: 'The image below uses width descriptors in srcset and a sizes value. Which statements are correct? Select all that apply.',
        da: 'Billedet nedenfor bruger breddeangivelser i srcset og en sizes-værdi. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<img src="images/bridge-800.jpg"\n     srcset="images/bridge-400.jpg 400w, images/bridge-800.jpg 800w"\n     sizes="(max-width: 600px) 100vw, 600px"\n     alt="A stone bridge with three arches" width="800" height="500">',
      language: 'html',
      options: [
        { en: '400w states the file\'s actual pixel width.', da: '400w angiver filens faktiske bredde i pixels.' },
        { en: 'sizes describes the expected rendered width.', da: 'sizes beskriver den forventede viste bredde.' },
        { en: 'The browser may consider device pixel density when choosing.', da: 'Browseren kan tage hensyn til skærmens pixeltæthed, når den vælger.' },
        { en: 'sizes sets the element\'s CSS width.', da: 'sizes sætter elementets CSS-bredde.' },
        { en: 'The browser must download every file in srcset.', da: 'Browseren skal downloade hver fil i srcset.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Each w descriptor gives a file\'s actual pixel width, and sizes declares the expected rendered width. The browser chooses one source using that width, pixel density and other factors, so it does not download every file. sizes does not set the CSS width.',
        da: 'Hver w-angivelse giver filens faktiske bredde i pixels, og sizes erklærer den forventede viste bredde. Browseren vælger én kilde ud fra den bredde, pixeltætheden og andre faktorer, så den downloader ikke alle filer. sizes sætter ikke CSS-bredden.',
      },
    }),


    // `picture`
    { ...b.single({
      slug: 'picture-img-required',
      section: '`picture`',
      prompt: {
        en: 'Which part of a `picture` element supplies the alternative text and the fallback image?',
        da: 'Hvilken del af et `picture`-element leverer tekstalternativet og reservebilledet?',
      },
      options: [
        { en: 'The `img` inside the `picture`.', da: '`img`-elementet inde i `picture`.' },
        { en: 'The first `source` element.', da: 'Det første `source`-element.' },
        { en: 'The `picture` element itself.', da: 'Selve `picture`-elementet.' },
        { en: 'A `figcaption` inside the `picture`.', da: 'En `figcaption` inde i `picture`.' },
      ],
      answer: 0,
      explanation: {
        en: 'The `img` is still required inside a `picture`; it carries the alt text and serves as the fallback when no source matches. `source` elements only offer candidates.',
        da: '`img` er stadig påkrævet inde i et `picture`; det bærer alt-teksten og fungerer som reserve, når ingen source passer. `source`-elementer tilbyder kun kandidater.',
      },
    }), retired: true },
    b.single({
      slug: 'picture-img-required.v2',
      section: '`picture`',
      prompt: {
        en: 'Which part of this picture element supplies the alternative text and the fallback image?',
        da: 'Hvilken del af dette picture-element leverer tekstalternativet og reservebilledet?',
      },
      code: '<picture>\n    <source media="(min-width: 800px)" srcset="images/bridge-wide.avif" type="image/avif">\n    <source media="(min-width: 800px)" srcset="images/bridge-wide.jpg" type="image/jpeg">\n    <img src="images/bridge-square.jpg" alt="A stone bridge with three arches"\n         width="600" height="600">\n</picture>',
      language: 'html',
      options: [
        { en: 'The img element inside the picture.', da: 'img-elementet inde i picture.' },
        { en: 'The first source element.', da: 'Det første source-element.' },
        { en: 'The picture element itself.', da: 'Selve picture-elementet.' },
        { en: 'A figcaption inside the picture.', da: 'En figcaption inde i picture.' },
      ],
      answer: 0,
      explanation: {
        en: 'The img is still required inside a picture. It carries the alt text and serves as the fallback when no source matches; source elements only offer candidates.',
        da: 'img er stadig påkrævet inde i et picture. Det bærer alt-teksten og fungerer som reserve, når ingen source passer; source-elementer tilbyder kun kandidater.',
      },
    }),

    { ...b.single({
      slug: 'picture-source-order',
      section: '`picture`',
      prompt: {
        en: 'A `picture` has two `source` elements and an `img`. How does the browser choose what to display?',
        da: 'Et `picture` har to `source`-elementer og et `img`. Hvordan vælger browseren, hvad der skal vises?',
      },
      options: [
        { en: 'It uses the first suitable `source` and falls back to the `img`.', da: 'Den bruger den første passende `source` og falder tilbage på `img`.' },
        { en: 'It always uses the `img`, and `source` elements are ignored.', da: 'Den bruger altid `img`, og `source`-elementerne ignoreres.' },
        { en: 'It uses the last `source`, because later rules win.', da: 'Den bruger den sidste `source`, fordi senere regler vinder.' },
        { en: 'It displays all three files side by side.', da: 'Den viser alle tre filer ved siden af hinanden.' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser takes the first `source` whose `media` and `type` fit, and falls back to the `img` when none do. So the order of the sources decides which one wins.',
        da: 'Browseren tager den første `source`, hvis `media` og `type` passer, og falder tilbage på `img`, når ingen gør. Rækkefølgen af kilderne afgør derfor, hvilken der vinder.',
      },
    }), retired: true },
    b.single({
      slug: 'picture-source-order.v2',
      section: '`picture`',
      prompt: {
        en: 'At a 600 px viewport, a browser supports AVIF, WebP and JPEG. Which source does it use?',
        da: 'Ved en viewport på 600 px understøtter browseren AVIF, WebP og JPEG. Hvilken kilde bruger den?',
      },
      code: '<picture>\n    <source media="(min-width: 800px)" srcset="images/bridge-wide.avif" type="image/avif">\n    <source media="(min-width: 500px)" srcset="images/bridge-medium.webp" type="image/webp">\n    <img src="images/bridge-small.jpg" alt="A stone bridge with three arches">\n</picture>',
      language: 'html',
      options: [
        { en: 'images/bridge-wide.avif', da: 'images/bridge-wide.avif' },
        { en: 'images/bridge-medium.webp', da: 'images/bridge-medium.webp' },
        { en: 'images/bridge-small.jpg', da: 'images/bridge-small.jpg' },
        { en: 'All three sources are displayed side by side.', da: 'Alle tre kilder vises ved siden af hinanden.' },
      ],
      answer: 1,
      explanation: {
        en: 'The browser uses the first source whose media condition matches. At 600 px the 800 px source does not match, the 500 px source does, so the WebP file is used. The img is only the fallback when no source matches.',
        da: 'Browseren bruger den første source, hvis media-betingelse passer. Ved 600 px passer 800 px-kilden ikke, men 500 px-kilden gør, så WebP-filen bruges. img er kun reserve, når ingen source passer.',
      },
    }),

    { ...b.single({
      slug: 'picture-different-ratios',
      section: '`picture`',
      prompt: {
        en: 'A `picture` shows a wide crop on large screens and a square crop on small ones, so the two sources have different aspect ratios. How should the page handle the reserved space?',
        da: 'Et `picture` viser et bredt beskæringsformat på store skærme og et kvadratisk på små, så de to kilder har forskellige proportioner. Hvordan bør siden håndtere den reserverede plads?',
      },
      options: [
        { en: 'Reserve space for the aspect ratio of the source that is actually shown.', da: 'Reservere plads til den kilde, der faktisk vises, og dens proportioner.' },
        { en: 'Always reserve space using the `img` fallback’s dimensions.', da: 'Altid reservere plads ud fra `img`-fallbackens dimensioner.' },
        { en: 'Skip `width` and `height` entirely, because they fit only one of the sources.', da: 'Spring `width` og `height` helt over, fordi de kun passer til én af kilderne.' },
        { en: 'The browser reserves no space for `picture` content, so nothing needs doing.', da: 'Browseren reserverer ingen plads til `picture`-indhold, så der skal ikke gøres noget.' },
      ],
      answer: 0,
      explanation: {
        en: 'When crops have different aspect ratios, reserve space for the selected ratio rather than assuming the fallback dimensions fit every source; otherwise one of the crops gets the wrong amount of space.',
        da: 'Når beskæringerne har forskellige proportioner, skal pladsen reserveres til det valgte proportionsforhold i stedet for at antage, at fallbackens dimensioner passer til alle kilder; ellers får én af beskæringerne den forkerte mængde plads.',
      },
    }), retired: true },
    b.single({
      slug: 'picture-different-ratios.v2',
      section: '`picture`',
      prompt: {
        en: 'The wide source and the square fallback have different aspect ratios. Which CSS keeps the reserved space correct when the wide source is shown?',
        da: 'Den brede kilde og den kvadratiske reserve har forskellige proportioner. Hvilken CSS holder den reserverede plads korrekt, når den brede kilde vises?',
      },
      code: '<style>\n    @media (min-width: 800px) {\n        picture img { width: 800px; height: auto; aspect-ratio: 2 / 1; }\n    }\n</style>\n<picture>\n    <source media="(min-width: 800px)" srcset="images/bridge-wide.jpg">\n    <img src="images/bridge-square.jpg" alt="A stone bridge with three arches"\n         width="600" height="600">\n</picture>',
      language: 'html',
      options: [
        { en: 'A media query that sets aspect-ratio: 2 / 1 on the image at wide widths.', da: 'En media query, der sætter aspect-ratio: 2 / 1 på billedet ved brede bredder.' },
        { en: 'Keep only the fallback\'s 600 x 600 dimensions because they fit every source.', da: 'Behold kun reservens 600 x 600-dimensioner, fordi de passer til alle kilder.' },
        { en: 'Omit width and height entirely so the browser can decide.', da: 'Udelad width og height helt, så browseren kan beslutte.' },
        { en: 'Set sizes="600px" on the image.', da: 'Sæt sizes="600px" på billedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'Reserve space for the ratio that is actually shown. The media query gives the wide image a 2:1 box, while the fallback keeps its 1:1 attributes. Using only the fallback dimensions reserves the wrong shape for the wide source, and sizes does not set the CSS width.',
        da: 'Reservér plads til det forhold, der faktisk vises. Media queryen giver det brede billede en 2:1-boks, mens reserven beholder sine 1:1-attributter. Hvis man kun bruger reservens dimensioner, reserveres den forkerte form til den brede kilde, og sizes sætter ikke CSS-bredden.',
      },
    }),

    b.bug({
      slug: 'jpeg-source-before-avif',
      section: '`picture`',
      prompt: {
        en: 'At 800 px and above, a browser that supports both formats should prefer the AVIF. Mark the line that makes it choose a different source first.',
        da: 'Ved 800 px og derover skal en browser, der understøtter begge formater, foretrække AVIF. Markér linjen, der får browseren til først at vælge en anden kilde.',
      },
      code: '<picture>\n    <source media="(min-width: 800px)" srcset="images/bridge-wide.jpg" type="image/jpeg">\n    <source media="(min-width: 800px)" srcset="images/bridge-wide.avif" type="image/avif">\n    <img src="images/bridge-square.jpg" alt="A stone bridge with three arches"\n         width="600" height="600">\n</picture>',
      line: 2,
      language: 'html',
      explanation: {
        en: 'The browser uses the first suitable `source`, so the JPEG on line 2 wins and the AVIF is never considered. The preferred AVIF source must come first.',
        da: 'Browseren bruger den første passende `source`, så JPEG på linje 2 vinder, og AVIF bliver aldrig overvejet. Den foretrukne AVIF-kilde skal stå først.',
      },
    }),

    // Background images
    b.single({
      slug: 'background-no-alt',
      section: 'Background images',
      prompt: {
        en: 'A photograph on a page conveys important information. Why should it not be applied as a CSS background image?',
        da: 'Et fotografi på en side formidler vigtig information. Hvorfor bør det ikke sættes som et CSS-baggrundsbillede?',
      },
      options: [
        { en: 'CSS backgrounds have no `alt` and are not conveyed as content images to screen readers.', da: 'CSS-baggrunde har ingen `alt` og formidles ikke som indholdsbilleder til skærmlæsere.' },
        { en: 'CSS backgrounds are always downloaded at full resolution.', da: 'CSS-baggrunde downloades altid i fuld opløsning.' },
        { en: 'Browsers cannot display photographs as backgrounds.', da: 'Browsere kan ikke vise fotografier som baggrunde.' },
        { en: 'A background image cannot be resized with CSS.', da: 'Et baggrundsbillede kan ikke skaleres med CSS.' },
      ],
      answer: 0,
      explanation: {
        en: 'CSS backgrounds are decoration from an accessibility point of view: there is no alt, so the information is lost to screen-reader users. Informative images belong in HTML with an appropriate alternative.',
        da: 'CSS-baggrunde er dekoration set fra et tilgængelighedsperspektiv: der er ingen alt, så informationen går tabt for skærmlæserbrugere. Informative billeder hører i HTML med et passende alternativ.',
      },
    }),
    { ...b.matrix({
      slug: 'background-image-facts',
      section: 'Background images',
      prompt: {
        en: 'Is each statement about background images true or false?',
        da: 'Er hvert udsagn om baggrundsbilleder sandt eller falsk?',
      },
      rows: [
        [{ en: 'A CSS background has no `alt` attribute.', da: 'En CSS-baggrund har ingen `alt`-attribut.' }, 0],
        [{ en: 'A decorative background is a suitable use of CSS backgrounds.', da: 'En dekorativ baggrund er en passende brug af CSS-baggrunde.' }, 0],
        [{ en: 'Screen readers announce a CSS background image as an image.', da: 'Skærmlæsere annoncerer et CSS-baggrundsbillede som et billede.' }, 1],
        [{ en: 'Information that only exists in a background image is available to every reader.', da: 'Information, der kun findes i et baggrundsbillede, er tilgængelig for alle læsere.' }, 1],
      ],
      explanation: {
        en: 'Backgrounds are decoration: they have no alt and are not conveyed as content images. Information must live in HTML with a proper alternative.',
        da: 'Baggrunde er dekoration: de har ingen alt og formidles ikke som indholdsbilleder. Information skal ligge i HTML med et passende alternativ.',
      },
    }), retired: true },
    b.multi({
      slug: 'background-image-facts.v2',
      section: 'Background images',
      prompt: {
        en: 'A page uses the CSS below for a decorative hero background. Which statements are correct? Select all that apply.',
        da: 'En side bruger nedenstående CSS til en dekorativ hero-baggrund. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '.hero {\n    background-image: url("images/library.jpg");\n    background-size: cover;\n}',
      language: 'css',
      options: [
        { en: 'The background has no alt attribute.', da: 'Baggrunden har ingen alt-attribut.' },
        { en: 'A decorative background is a suitable use of CSS backgrounds.', da: 'En dekorativ baggrund er en passende brug af CSS-baggrunde.' },
        { en: 'Screen readers announce the background image as an image.', da: 'Skærmlæsere annoncerer baggrundsbilledet som et billede.' },
        { en: 'Information that exists only in the background is available to every reader.', da: 'Information, der kun findes i baggrunden, er tilgængelig for alle læsere.' },
        { en: 'The background image is content and must carry alt text.', da: 'Baggrundsbilledet er indhold og skal have alt-tekst.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A CSS background has no alt and is not conveyed as a content image. It fits decoration, while information that readers need must live in HTML with a proper alternative.',
        da: 'En CSS-baggrund har ingen alt og formidles ikke som et indholdsbillede. Den passer til dekoration, mens information, som læserne har brug for, skal ligge i HTML med et passende alternativ.',
      },
    }),

  ],
};
