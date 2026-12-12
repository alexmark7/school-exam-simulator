import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.03-setup-and-file-organization';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Linking Files
    b.typed({
      slug: 'link-href-path',
      section: 'Linking Files',
      prompt: {
        en: 'In index.html at the site root, complete the tag that loads the stylesheet css/style.css.',
        da: 'I index.html på webstedets rod: udfyld tagget, der loader stylesheetet css/style.css.',
      },
      code: '<link rel="stylesheet" href="{{answer}}">',
      expected: 'css/style.css',
      alternatives: ['./css/style.css'],
      language: 'html',
      explanation: {
        en: 'From index.html the stylesheet lies one folder down, so the relative path is css/style.css. href and src are resolved against the document’s base URL.',
        da: 'Set fra index.html ligger stylesheetet én mappe nede, så den relative sti er css/style.css. href og src oversættes ud fra dokumentets base-URL.',
      },
    }),
    b.typed({
      slug: 'css-background-url',
      section: 'Linking Files',
      prompt: {
        en: 'In css/style.css, write the path to images/portrait.jpg relative to the stylesheet. The css and images folders are siblings.',
        da: 'Skriv i css/style.css stien til images/portrait.jpg relativt til stilarket. Mapperne css og images ligger i samme mappe.',
      },
      code: '.banner {\n    background-image: url("{{answer}}");\n}',
      expected: '../images/portrait.jpg',
      language: 'css',
      explanation: {
        en: 'CSS image URLs are resolved relative to the stylesheet, not the HTML document. The .. moves from css/ up to its parent folder, where images/ lives.',
        da: 'Browseren fortolker relative billedstier i CSS ud fra stilarkets placering. .. går fra css/ op til den mappe, hvor images/ ligger.',
      },
    }),
    b.match({
      slug: 'reference-targets',
      section: 'Linking Files',
      prompt: {
        en: 'The site folder contains index.html, css/style.css, js/app.js and images/portrait.jpg. Match each reference to what it points to.',
        da: 'Site-mappen indeholder index.html, css/style.css, js/app.js og images/portrait.jpg. Match hver reference med det, den peger på.',
      },
      pairs: [
        [
          { code: 'href="css/style.css"' },
          { en: 'The stylesheet, as seen from index.html', da: 'Stylesheetet, set fra index.html' },
        ],
        [
          { code: 'src="images/portrait.jpg"' },
          { en: 'The image, as seen from index.html', da: 'Billedet, set fra index.html' },
        ],
        [
          { code: 'url("../images/portrait.jpg")' },
          { en: 'The image, as seen from css/style.css', da: 'Billedet, set fra css/style.css' },
        ],
        [
          { code: 'src="js/app.js"' },
          { en: 'The script, as seen from index.html', da: 'Scriptet, set fra index.html' },
        ],
      ],
      explanation: {
        en: 'href and src in the HTML are resolved against the document’s base URL. Inside the stylesheet the URL is instead resolved from css/, so .. is needed to reach images/.',
        da: 'href og src i HTML’en oversættes ud fra dokumentets base-URL. I stylesheetet oversættes URL’en i stedet fra css/, så der skal .. til for at nå images/.',
      },
    }),
    b.single({
      slug: 'css-url-relative-to-css',
      section: 'Linking Files',
      prompt: {
        en: 'In css/style.css a student writes url("images/portrait.jpg"), but the image is in images/ at the site root. Why does the browser not find it?',
        da: 'I css/style.css skriver en student url("images/portrait.jpg"), men billedet ligger i images/ på webstedets rod. Hvorfor finder browseren det ikke?',
      },
      options: [
        {
          en: 'URLs in CSS are resolved relative to the stylesheet, so the browser looks in css/images/.',
          da: 'URLs i CSS oversættes i forhold til stylesheetet, så browseren kigger i css/images/.',
        },
        {
          en: 'URLs in CSS are resolved relative to the HTML document, so it should have worked.',
          da: 'URLs i CSS oversættes i forhold til HTML-dokumentet, så det burde have virket.',
        },
        { en: 'The browser refuses to load images that CSS references.', da: 'Browseren nægter at loade billeder, som CSS refererer til.' },
        { en: 'The file name portrait.jpg is not allowed in CSS.', da: 'Filnavnet portrait.jpg er ikke tilladt i CSS.' },
      ],
      answer: 0,
      explanation: {
        en: 'CSS image URLs are resolved relative to the stylesheet, not the HTML document, so images/portrait.jpg is looked for inside css/. The fix is ../images/portrait.jpg.',
        da: 'Billed-URLs i CSS oversættes i forhold til stylesheetet, ikke HTML-dokumentet, så images/portrait.jpg søges inde i css/. Rettelsen er ../images/portrait.jpg.',
      },
    }),
    b.tokens({
      slug: 'script-defer-attribute',
      section: 'Linking Files',
      prompt: {
        en: 'Complete the tag so the external classic script runs after the HTML has been parsed.',
        da: 'Udfyld tagget, så det eksterne klassiske script kører, efter HTML’en er blevet parset.',
      },
      code: '<script src="js/app.js" {{answer}}></script>',
      tokens: ['defer', 'async', 'charset', 'rel'],
      answers: { answer: 0 },
      language: 'html',
      explanation: {
        en: 'defer makes an external classic script run after the HTML has been parsed.',
        da: 'defer gør, at et eksternt klassisk script kører, efter HTML’en er parset.',
      },
    }),
    b.bug({
      slug: 'img-path-missing-folder',
      section: 'Linking Files',
      prompt: {
        en: 'From index.html at the site root, the image lives in images/. The page shows a broken image. Mark the line with the bug.',
        da: 'Set fra index.html på roden ligger billedet i images/. Siden viser et ødelagt billede. Markér linjen med fejlen.',
      },
      code:
        '<link rel="stylesheet" href="css/style.css">\n<script src="js/app.js" defer></script>\n<img src="portrait.jpg" alt="Alex" width="400" height="400">',
      line: 3,
      language: 'html',
      explanation: {
        en: 'Line 3 asks for portrait.jpg in the same folder as index.html. The relative path must be images/portrait.jpg.',
        da: 'Linje 3 spørger efter portrait.jpg i samme mappe som index.html. Den relative sti skal være images/portrait.jpg.',
      },
    }),
    { ...b.annotate({
      slug: 'linking-parts',
      section: 'Linking Files',
      prompt: {
        en: 'Label each marked part of the three tags.',
        da: 'Sæt den rigtige forklaring på hver markeret del af de tre tags.',
      },
      code:
        '<link rel="stylesheet" href="css/style.css">\n<script src="js/app.js" defer></script>\n<img src="images/portrait.jpg" alt="Alex" width="400" height="400">',
      language: 'html',
      targets: [
        { text: 'rel="stylesheet"', label: 'rel' },
        { text: 'defer', label: 'defer' },
        { text: 'width="400" height="400"', label: 'size' },
      ],
      annotations: [
        { en: 'Marks the linked file as a stylesheet', da: 'Markerer den linkede fil som et stylesheet' },
        { en: 'Lets the script wait until the HTML is parsed', da: 'Lader scriptet vente, til HTML’en er parset' },
        { en: 'Reserves space before the image loads', da: 'Reserverer plads, før billedet loads' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'rel="stylesheet" links the document to a stylesheet. With defer, the external classic script runs after HTML parsing. The image dimensions reserve space before the image loads.',
        da: 'rel="stylesheet" knytter et stilark til dokumentet. Med defer kører det eksterne klassiske script, efter at browseren har fortolket HTML-koden. Billedets dimensioner reserverer plads, før billedet indlæses.',
      },
    }), retired: true },
    b.annotate({
      slug: 'linking-parts.v2',
      section: 'Linking Files',
      prompt: {
        en: 'Label each marked attribute in the three tags.',
        da: 'Sæt den rigtige forklaring på hver markeret attribut i de tre tags.',
      },
      code: '<link rel="stylesheet" href="css/style.css">\n<script src="js/app.js" defer></script>\n<img src="images/portrait.jpg" alt="Alex" width="400" height="400">',
      language: 'html',
      targets: [
        { text: 'rel="stylesheet"', label: 'rel' },
        { text: 'defer', label: 'defer' },
        { text: 'width="400"', label: 'width' },
        { text: 'height="400"', label: 'height' },
      ],
      annotations: [
        { en: 'Marks the linked file as a stylesheet', da: 'Markerer den linkede fil som et stylesheet' },
        { en: 'Lets the script wait until the HTML is parsed', da: 'Lader scriptet vente, til HTML’en er parset' },
        { en: 'Reserves the image width before loading', da: 'Reserverer billedets bredde før indlæsning' },
        { en: 'Reserves the image height before loading', da: 'Reserverer billedets højde før indlæsning' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'rel="stylesheet" links the document to a stylesheet. defer makes the external classic script wait until HTML parsing is done. width and height reserve the image’s width and height before it loads.',
        da: 'rel="stylesheet" knytter dokumentet til et stylesheet. defer får det eksterne klassiske script til at vente, til HTML-parsingen er færdig. width og height reserverer billedets bredde og højde, før det indlæses.',
      },
    }),
    b.single({
      slug: 'href-resolves-against-base',
      section: 'Linking Files',
      prompt: {
        en: 'index.html contains <a href="about.html">. Against what is the path about.html resolved?',
        da: 'index.html indeholder <a href="about.html">. Hvad oversættes stien about.html i forhold til?',
      },
      options: [
        { en: 'The document’s base URL', da: 'Dokumentets base-URL' },
        { en: 'The css folder', da: 'css-mappen' },
        { en: 'The editor’s installation folder', da: 'Editorens installationsmappe' },
        { en: 'Always the domain of the web host', da: 'Altid webhostens domæne' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser resolves relative href and src values against the document’s base URL. Without a base element, about.html points to the same folder as index.html.',
        da: 'Browseren fortolker relative href- og src-værdier ud fra dokumentets basis-URL. Uden et base-element peger about.html på samme mappe som index.html.',
      },
    }),
    b.multi({
      slug: 'img-describe-and-reserve',
      section: 'Linking Files',
      prompt: {
        en: 'The img tag should describe the image and reserve its space before loading. Which attributes should be added? Select all that apply.',
        da: 'img-tagget skal beskrive billedet og reservere dets plads, før det loads. Hvilke attributter skal tilføjes? Vælg alle, der passer.',
      },
      code: '<img src="images/portrait.jpg">',
      options: [
        { en: 'alt="Alex"', da: 'alt="Alex"' },
        { en: 'width="400"', da: 'width="400"' },
        { en: 'height="400"', da: 'height="400"' },
        { en: 'defer', da: 'defer' },
      ],
      answers: [0, 1, 2],
      language: 'html',
      explanation: {
        en: 'alt describes the image, and width and height reserve the space before the image loads. defer belongs on external classic script tags, not on img.',
        da: 'alt beskriver billedet, og width og height reserverer pladsen, før billedet loads. defer hører hjemme på tags for eksterne klassiske scripts, ikke på img.',
      },
    }),

    // Filenames
    b.single({
      slug: 'case-breaks-after-hosting',
      section: 'Filenames',
      prompt: {
        en: 'A link to Photo.jpg works on the student’s own computer. After hosting, the image is missing, and the host has photo.jpg. What happened?',
        da: 'Et link til Photo.jpg virker på studentens egen computer. Efter hosting mangler billedet, og hosten har photo.jpg. Hvad er der sket?',
      },
      options: [
        {
          en: 'On the server, Photo.jpg and photo.jpg may be different files, so the capitalisation must match.',
          da: 'På serveren kan Photo.jpg og photo.jpg være forskellige filer, så store og små bogstaver skal stemme.',
        },
        { en: 'The browser changed the file name during upload.', da: 'Browseren ændrede filnavnet under upload.' },
        {
          en: 'Servers always ignore capitalisation, so the cause must be something else.',
          da: 'Servere ignorerer altid store og små bogstaver, så årsagen må være noget andet.',
        },
        {
          en: 'Capitalisation only matters for folders, never for files.',
          da: 'Store og små bogstaver betyder kun noget for mapper, aldrig for filer.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Case can matter on the server: Photo.jpg and photo.jpg may be different files. A working link on one computer does not guarantee that its capitalisation is correct for hosting.',
        da: 'Store og små bogstaver kan betyde noget på serveren: Photo.jpg og photo.jpg kan være forskellige filer. Et link, der virker på én computer, garanterer ikke, at dets store og små bogstaver stemmer med hosting.',
      },
    }),
    b.categorise({
      slug: 'filename-style',
      section: 'Filenames',
      prompt: {
        en: 'Sort each file name by whether it follows the recommended style.',
        da: 'Sortér hvert filnavn efter, om det følger den anbefalede stil.',
      },
      categories: [
        { en: 'Recommended', da: 'Anbefalet' },
        { en: 'Problematic', da: 'Problematisk' },
      ],
      items: [
        [{ en: 'about-me.html', da: 'about-me.html' }, 0],
        [{ en: 'profile-photo.jpg', da: 'profile-photo.jpg' }, 0],
        [{ en: 'kontakt.html', da: 'kontakt.html' }, 0],
        [{ en: 'My Photo.JPG', da: 'My Photo.JPG' }, 1],
        [{ en: 'page 2.html', da: 'page 2.html' }, 1],
        [{ en: 'OM-MIG.HTML', da: 'OM-MIG.HTML' }, 1],
      ],
      explanation: {
        en: 'Prefer names such as about-me.html and profile-photo.jpg: lowercase, with hyphens between words. Spaces and unpredictable capitalisation can break once the site is hosted, where case can matter.',
        da: 'Foretræk navne som about-me.html og profile-photo.jpg: små bogstaver og bindestreger mellem ordene. Mellemrum og uforudsigelig brug af store bogstaver kan gå galt, når sitet hostes, hvor store og små bogstaver kan betyde noget.',
      },
    }),
    { ...b.matrix({
      slug: 'filename-facts',
      section: 'Filenames',
      prompt: {
        en: 'Is each statement about file names true or false?',
        da: 'Er hvert udsagn om filnavne sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Names such as about-me.html are a good choice.', da: 'Navne som about-me.html er et godt valg.' },
          0,
        ],
        [
          {
            en: 'Case can matter on the server: Photo.jpg and photo.jpg may be different files.',
            da: 'Store og små bogstaver kan betyde noget på serveren: Photo.jpg og photo.jpg kan være forskellige filer.',
          },
          0,
        ],
        [
          {
            en: 'A working link on one computer guarantees that its capitalisation is correct for hosting.',
            da: 'Et link, der virker på én computer, garanterer, at dets store og små bogstaver er rigtige til hosting.',
          },
          1,
        ],
        [
          { en: 'The folder structure has no influence on the relative paths.', da: 'Mappestrukturen har ingen betydning for de relative stier.' },
          1,
        ],
      ],
      explanation: {
        en: 'Prefer lowercase names with hyphens. Case can matter on the server, so a locally working link does not guarantee correct capitalisation. The folder structure is exactly what determines the relative paths.',
        da: 'Foretræk navne med små bogstaver og bindestreger. Store og små bogstaver kan betyde noget på serveren, så et link, der virker lokalt, garanterer ikke korrekt brug af store og små bogstaver. Mappestrukturen er netop det, der bestemmer de relative stier.',
      },
    }), retired: true },
    b.matrix({
      slug: 'filename-facts.v2',
      section: 'Filenames',
      prompt: {
        en: 'The site folder is my-site/ with index.html, about-me.html, images/Portrait.jpg and css/style.css. From index.html, the image is referenced as images/Portrait.jpg and the stylesheet as css/style.css. For each statement, choose True or False.',
        da: 'Webstedsmappen er my-site/ med index.html, about-me.html, images/Portrait.jpg og css/style.css. Fra index.html refereres billedet som images/Portrait.jpg og stylesheetet som css/style.css. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'Names such as about-me.html are a good choice.', da: 'Navne som about-me.html er et godt valg.' }, 0],
        [{ en: 'Case can matter on the server: Portrait.jpg and portrait.jpg may be different files.', da: 'Store og små bogstaver kan betyde noget på serveren: Portrait.jpg og portrait.jpg kan være forskellige filer.' }, 0],
        [{ en: 'A working link on one computer guarantees that its capitalisation is correct for hosting.', da: 'Et link, der virker på én computer, garanterer, at dets store og små bogstaver er rigtige til hosting.' }, 1],
        [{ en: 'The folder structure has no influence on the relative paths.', da: 'Mappestrukturen har ingen betydning for de relative stier.' }, 1],
      ],
      explanation: {
        en: 'The folder tree places images/ beside index.html, so the reference images/Portrait.jpg is relative to index.html. Lowercase hyphenated names are the convention, case may differ on the server, and the folder tree is what determines the relative path.',
        da: 'Mappestrukturen placerer images/ ved siden af index.html, så referencen images/Portrait.jpg er relativ til index.html. Små bogstaver og bindestreger er konventionen, store og små bogstaver kan være forskellige på serveren, og mappestrukturen bestemmer den relative sti.',
      },
    }),
    { ...b.single({
      slug: 'pick-good-filename',
      section: 'Filenames',
      prompt: {
        en: 'Which file name follows the recommended style for a page about the student’s hobbies?',
        da: 'Hvilket filnavn følger den anbefalede stil for en side om studentens hobbyer?',
      },
      options: [
        { en: 'mine-hobbyer.html', da: 'mine-hobbyer.html' },
        { en: 'Mine Hobbyer.html', da: 'Mine Hobbyer.html' },
        { en: 'mine hobbyer.html', da: 'mine hobbyer.html' },
        { en: 'MineHobbyer.HTML', da: 'MineHobbyer.HTML' },
      ],
      answer: 0,
      explanation: {
        en: 'Use lowercase letters and join words with hyphens, as in mine-hobbyer.html. This convention avoids case mismatches and spaces that a URL must encode.',
        da: 'Brug små bogstaver og sæt bindestreg mellem ordene, som i mine-hobbyer.html. Så undgår du forskelle i store og små bogstaver og mellemrum, der skal kodes i en URL.',
      },
    }), retired: true },

    // Editor and Local Server
    { ...b.single({
      slug: 'open-whole-folder',
      section: 'Editor and Local Server',
      prompt: {
        en: 'Why should you open the whole site folder in the editor rather than a single file?',
        da: 'Hvorfor skal man åbne hele webstedsmappen i editoren i stedet for en enkelt fil?',
      },
      options: [
        { en: 'So relative paths and search work together across the site.', da: 'Så relative stier og søgning arbejder sammen på tværs af sitet.' },
        { en: 'Because single files cannot be saved.', da: 'Fordi enkelte filer ikke kan gemmes.' },
        { en: 'Because the browser only opens folders.', da: 'Fordi browseren kun kan åbne mapper.' },
        { en: 'Because HTML only works when it is inside a folder.', da: 'Fordi HTML kun virker, når det ligger i en mappe.' },
      ],
      answer: 0,
      explanation: {
        en: 'Open the site folder so the editor can search its files and offer path completion. The browser resolves URLs the same way regardless of what you open in the editor.',
        da: 'Åbn hele mappen, så editoren kan søge i filerne og foreslå stier. Browseren fortolker URL’er på samme måde, uanset hvad du åbner i editoren.',
      },
    }), retired: true },
    b.single({
      slug: 'open-whole-folder.v2',
      section: 'Editor and Local Server',
      prompt: {
        en: 'A student opens only pages/about.html in the editor. The editor cannot follow the link to ../images/portrait.jpg or find portrait across the site. Why should the student open the whole site folder instead?',
        da: 'En studerende åbner kun pages/about.html i editoren. Editoren kan ikke følge linket til ../images/portrait.jpg eller finde portrait på tværs af sitet. Hvorfor bør den studerende åbne hele webstedsmappen i stedet?',
      },
      options: [
        { en: 'So relative paths and search work together across the site.', da: 'Så relative stier og søgning arbejder sammen på tværs af sitet.' },
        { en: 'Because single files cannot be saved.', da: 'Fordi enkelte filer ikke kan gemmes.' },
        { en: 'Because the browser only opens folders.', da: 'Fordi browseren kun kan åbne mapper.' },
        { en: 'Because HTML only works when it is inside a folder.', da: 'Fordi HTML kun virker, når det ligger i en mappe.' },
      ],
      answer: 0,
      explanation: {
        en: 'Opening only pages/about.html hides the rest of the site from the editor, so search cannot see images/portrait.jpg and path completion has no folder context. Opening my-site/ restores both without changing how the browser resolves URLs.',
        da: 'Hvis kun pages/about.html åbnes, skjules resten af sitet for editoren, så søgningen ikke kan se images/portrait.jpg, og stiforslag mangler mappekontekst. Åbning af my-site/ giver begge dele uden at ændre, hvordan browseren fortolker URL’er.',
      },
    }),
    b.single({
      slug: 'formatting-keeps-nesting-readable',
      section: 'Editor and Local Server',
      prompt: {
        en: 'A student’s deeply nested lists are hard to review, and tags are often left unclosed. What should the student use?',
        da: 'En students dybt indlejrede lister er svære at overskue, og tags mangler ofte deres slut-tag. Hvad bør studenten bruge?',
      },
      options: [
        {
          en: 'Formatting and HTML completion, which help keep the nesting readable.',
          da: 'Formatering og HTML-completion, som hjælper med at holde indlejringen læsbar.',
        },
        {
          en: 'The browser’s developer tools, which rewrite the source file.',
          da: 'Browserens udviklerværktøjer, som omskriver kildefilen.',
        },
        {
          en: 'A local HTTP server, which adds the missing closing tags.',
          da: 'En lokal HTTP-server, som tilføjer de manglende slut-tags.',
        },
        {
          en: 'The hosting provider, which formats the files during upload.',
          da: 'Hostingudbyderen, som formaterer filerne under upload.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Formatting and HTML completion help keep nesting readable. Developer tools show the DOM, a local server serves the site, and hosting does not edit the source for you.',
        da: 'Formatering og HTML-completion hjælper med at holde indlejringen læsbar. Udviklerværktøjer viser DOM’en, en lokal server serverer sitet, og hosting redigerer ikke kildekoden for dig.',
      },
    }),
    b.single({
      slug: 'local-server-advantage',
      section: 'Editor and Local Server',
      prompt: {
        en: 'What is an advantage of opening the site through a local HTTP server, such as http://127.0.0.1:5500/index.html, instead of file:///.../index.html?',
        da: 'Hvad er en fordel ved at åbne sitet gennem en lokal HTTP-server, som http://127.0.0.1:5500/index.html, i stedet for file:///.../index.html?',
      },
      options: [
        {
          en: 'HTTP serving gives more realistic URL handling and avoids many local-file restrictions on requests and modules.',
          da: 'HTTP-servering giver mere realistisk URL-håndtering og undgår mange begrænsninger for lokale filer ved anmodninger og moduler.',
        },
        { en: 'The site becomes reachable from the internet.', da: 'Sitet bliver tilgængeligt fra internettet.' },
        { en: 'Browsers do not allow file:// addresses at all.', da: 'Browsere tillader slet ikke file://-adresser.' },
        { en: 'HTTP serving makes the HTML validate automatically.', da: 'HTTP-servering får HTML’en til at validere automatisk.' },
      ],
      answer: 0,
      explanation: {
        en: 'A local HTTP server gives the site a realistic address and avoids many local-file restrictions on requests and modules. It does not publish anything to the internet, and file:// addresses are still allowed in the browser.',
        da: 'En lokal HTTP-server giver sitet en realistisk adresse og undgår mange begrænsninger for lokale filer ved anmodninger og moduler. Den publicerer intet på internettet, og file://-adresser er stadig tilladt i browseren.',
      },
    }),
    b.match({
      slug: 'local-vs-published',
      section: 'Editor and Local Server',
      prompt: {
        en: 'Match each item to what it means in web work.',
        da: 'Match hvert led med, hvad det betyder i web-arbejdet.',
      },
      pairs: [
        [
          { code: 'http://127.0.0.1:5500/index.html' },
          { en: 'The address a local HTTP server gives the site', da: 'Adressen, som en lokal HTTP-server giver sitet' },
        ],
        [
          { code: 'file:///.../index.html' },
          { en: 'Opening the file directly from the disk', da: 'Åbning af filen direkte fra disken' },
        ],
        [
          { en: 'Saving a file', da: 'At gemme en fil' },
          { en: 'Changes the local site', da: 'Ændrer det lokale site' },
        ],
        [
          { en: 'Publishing', da: 'At publicere' },
          { en: 'Transferring or deploying the files to the host', da: 'At overføre eller deploye filerne til hosten' },
        ],
      ],
      explanation: {
        en: 'A local server serves the site at an http:// address, while file:// opens it straight from the disk. Saving changes the local site; publishing means transferring or deploying the files to the host.',
        da: 'En lokal server serverer sitet på en http://-adresse, mens file:// åbner det direkte fra disken. At gemme ændrer det lokale site; at publicere betyder at overføre eller deploye filerne til hosten.',
      },
    }),
    { ...b.matrix({
      slug: 'editor-server-facts',
      section: 'Editor and Local Server',
      prompt: {
        en: 'Is each statement about the editor and the local server true or false?',
        da: 'Er hvert udsagn om editoren og den lokale server sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A local HTTP server gives the site an address such as http://127.0.0.1:5500/index.html.',
            da: 'En lokal HTTP-server giver sitet en adresse som http://127.0.0.1:5500/index.html.',
          },
          0,
        ],
        [
          { en: 'Saving a file publishes the site to the host.', da: 'At gemme en fil publicerer sitet til hosten.' },
          1,
        ],
        [
          { en: 'Opening the whole site folder helps relative paths and search work together.', da: 'At åbne hele webstedsmappen hjælper relative stier og søgning til at arbejde sammen.' },
          0,
        ],
        [
          { en: 'file:///.../index.html opens the page directly from the disk.', da: 'file:///.../index.html åbner siden direkte fra disken.' },
          0,
        ],
      ],
      explanation: {
        en: 'The local HTTP server serves an http:// address and file:// opens the page from the disk. Saving only changes the local site; publishing requires transferring or deploying the files to the host.',
        da: 'Den lokale HTTP-server serverer sitet på en http://-adresse, og file:// åbner siden fra disken. At gemme ændrer kun det lokale site; at publicere kræver, at filerne overføres eller deployes til hosten.',
      },
    }), retired: true },
    b.matrix({
      slug: 'editor-server-facts.v2',
      section: 'Editor and Local Server',
      prompt: {
        en: 'A student opens the my-site/ folder in the editor and serves index.html at http://127.0.0.1:5500/index.html. Saving index.html changes the local file; publishing copies the folder to a host. For each statement, choose True or False.',
        da: 'En studerende åbner my-site/-mappen i editoren og serverer index.html på http://127.0.0.1:5500/index.html. Lagring af index.html ændrer den lokale fil; publicering kopierer mappen til en host. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'A local HTTP server gives the site an address such as http://127.0.0.1:5500/index.html.', da: 'En lokal HTTP-server giver sitet en adresse som http://127.0.0.1:5500/index.html.' }, 0],
        [{ en: 'Saving a file publishes the site to the host.', da: 'At gemme en fil publicerer sitet til hosten.' }, 1],
        [{ en: 'Opening the whole site folder helps relative paths and search work together.', da: 'At åbne hele webstedsmappen hjælper relative stier og søgning til at arbejde sammen.' }, 0],
        [{ en: 'file:///.../index.html opens the page directly from the disk.', da: 'file:///.../index.html åbner siden direkte fra disken.' }, 0],
      ],
      explanation: {
        en: 'The local server serves the folder at the http://127.0.0.1 address, while file:// opens a file from disk. Saving only updates the local copy; publishing is the separate transfer to the host. Opening my-site/ keeps the whole folder available for search and paths.',
        da: 'Den lokale server serverer mappen på http://127.0.0.1-adressen, mens file:// åbner en fil fra disken. Lagring opdaterer kun den lokale kopi; publicering er den separate overførsel til hosten. Åbning af my-site/ holder hele mappen tilgængelig for søgning og stier.',
      },
    }),
    b.typed({
      slug: 'script-src-path',
      section: 'Editor and Local Server',
      prompt: {
        en: 'In index.html at the site root, complete the tag that loads js/app.js.',
        da: 'I index.html på roden: udfyld tagget, der loader js/app.js.',
      },
      code: '<script src="{{answer}}" defer></script>',
      expected: 'js/app.js',
      alternatives: ['./js/app.js'],
      language: 'html',
      explanation: {
        en: 'The script sits one folder down, so the relative path is js/app.js, and defer lets it run after the HTML has been parsed.',
        da: 'Scriptet ligger én mappe nede, så den relative sti er js/app.js, og defer lader det køre, efter HTML’en er parset.',
      },
    }),
  ],
};
