import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.02-browser-developer-tools';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Elements and Styles
    retire(b.multi({
      slug: 'open-devtools',
      section: 'Elements and Styles',
      prompt: {
        en: 'In Chrome or Edge on Windows, which of these can open the developer tools? Select all that apply.',
        da: 'Hvilke af disse kan åbne udviklerværktøjerne i Chrome eller Edge på Windows? Vælg alle, der passer.',
      },
      options: [
        { en: 'F12', da: 'F12' },
        { en: 'Ctrl+Shift+I', da: 'Ctrl+Shift+I' },
        { en: 'The browser Inspect command', da: 'Browserens Inspect-kommando' },
        { en: 'Ctrl+U', da: 'Ctrl+U' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'F12, Ctrl+Shift+I and the Inspect command open the developer tools. Ctrl+U shows the page source instead.',
        da: 'F12, Ctrl+Shift+I og Inspect-kommandoen åbner developer tools. Ctrl+U viser i stedet sidens kildekode.',
      },
    })),
    retire(b.single({
      slug: 'elements-panel-content',
      section: 'Elements and Styles',
      prompt: {
        en: 'What does the Elements panel show for a paragraph?',
        da: 'Hvad viser Elements-panelet for et afsnit?',
      },
      options: [
        {
          en: 'The parsed DOM node, including changes made by scripts',
          da: 'Den parsede DOM-node, inklusive ændringer lavet af scripts',
        },
        {
          en: 'The original HTML file exactly as saved on disk',
          da: 'Den oprindelige HTML-fil præcis som gemt på disken',
        },
        {
          en: 'Only the CSS rules that match the whole page',
          da: 'Kun de CSS-regler, der matcher hele siden',
        },
        {
          en: 'The network requests the page made',
          da: 'De netværksanmodninger, siden har lavet',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Elements shows the parsed, possibly modified DOM. The original file on disk is not what the panel displays.',
        da: 'Elements viser den parsede, muligvis ændrede DOM – ikke den oprindelige fil på disken.',
      },
    })),
    b.single({
      slug: 'crossed-out-declaration',
      section: 'Elements and Styles',
      prompt: {
        en: 'A declaration in the Styles panel is crossed out. What does that normally mean?',
        da: 'En deklaration i Styles-panelet er streget over. Hvad betyder det normalt?',
      },
      options: [
        {
          en: 'Another rule won the cascade and overrides it',
          da: 'En anden regel vandt i cascaden og overskriver den',
        },
        {
          en: 'The property is invalid in every browser',
          da: 'Egenskaben er ugyldig i alle browsere',
        },
        {
          en: 'The declaration was deleted from the CSS file',
          da: 'Deklarationen er slettet fra CSS-filen',
        },
        {
          en: 'The browser did not load the stylesheet',
          da: 'Browseren indlæste ikke stylesheetet',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A crossed-out declaration often lost the cascade to another rule. The file itself is unchanged, and the property may still be valid.',
        da: 'En deklaration, der er streget over, tabte ofte i cascaden til en anden regel. Selve filen er uændret, og egenskaben kan stadig være gyldig.',
      },
    }),
    b.single({
      slug: 'styles-edit-refresh',
      section: 'Elements and Styles',
      prompt: {
        en: 'You make a temporary color edit in the Styles panel, then refresh. What happens?',
        da: 'Du ændrer midlertidigt en farve i Styles-panelet og genindlæser siden. Hvad sker der?',
      },
      options: [
        {
          en: 'The change disappears because it was only applied to the current page',
          da: 'Ændringen forsvinder, fordi den kun blev anvendt på den aktuelle side',
        },
        {
          en: 'The CSS file is updated, so the change stays',
          da: 'CSS-filen opdateres, så ændringen bliver',
        },
        {
          en: 'The browser saves the change in local storage',
          da: 'Browseren gemmer ændringen i local storage',
        },
        {
          en: 'The change stays until the browser restarts',
          da: 'Ændringen bliver, indtil browseren genstartes',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The edit changes the current page. When you refresh, the browser uses the original CSS again.',
        da: 'Ændringen gælder den aktuelle side. Når du genindlæser, bruger browseren den oprindelige CSS igen.',
      },
    }),
    retire(b.single({
      slug: 'computed-view',
      section: 'Elements and Styles',
      prompt: {
        en: 'Which view shows the value a property ended up with after the cascade?',
        da: 'Hvilken visning viser den værdi, en egenskab endte med efter cascaden?',
      },
      options: [
        { en: 'Computed', da: 'Computed' },
        { en: 'Styles', da: 'Styles' },
        { en: 'Elements', da: 'Elements' },
        { en: 'Network', da: 'Network' },
      ],
      answer: 0,
      explanation: {
        en: 'Styles lists the rules that match the element. Computed shows the resolved value, including any inheritance or unit conversion.',
        da: 'Styles viser de regler, der matcher elementet. Computed viser den beregnede værdi efter eventuel nedarvning eller omregning af enheder.',
      },
    })),
    retire(b.single({
      slug: 'box-model-parts',
      section: 'Elements and Styles',
      prompt: {
        en: 'The box model in the Elements panel shows the dimensions of which parts?',
        da: 'Boxmodellen i Elements-panelet viser målene for hvilke dele?',
      },
      options: [
        {
          en: 'Content, padding, border, and margin',
          da: 'Content, padding, border og margin',
        },
        { en: 'Content and border only', da: 'Kun content og border' },
        { en: 'Margin and outline only', da: 'Kun margin og outline' },
        { en: 'The viewport and the scrollbar', da: 'Viewport og scrollbar' },
      ],
      answer: 0,
      explanation: {
        en: 'The box model visualises content, padding, border, and margin. Outline is drawn outside the box and is not one of its four layers.',
        da: 'Boxmodellen viser content, padding, border og margin. Outline tegnes uden for boksen og er ikke et af dens fire lag.',
      },
    })),
    b.matrix({
      slug: 'styles-panel-facts',
      section: 'Elements and Styles',
      prompt: {
        en: 'Are these statements about the Styles panel true or false?',
        da: 'Er disse udsagn om Styles-panelet sande eller falske?',
      },
      rows: [
        [
          { en: 'Editing a declaration changes the current page.', da: 'At redigere en deklaration ændrer den aktuelle side.' },
          0,
        ],
        [
          { en: 'Editing a declaration changes the CSS file on disk.', da: 'At redigere en deklaration ændrer CSS-filen på disken.' },
          1,
        ],
        [
          { en: 'A crossed-out declaration often lost the cascade.', da: 'En deklaration, der er streget over, tabte ofte i cascaden.' },
          0,
        ],
        [
          { en: 'Refreshing normally keeps temporary Styles edits.', da: 'Genindlæsning beholder normalt midlertidige ændringer i Styles.' },
          1,
        ],
      ],
      explanation: {
        en: 'The panel edits the live page only, so refreshing discards them. A crossed-out declaration may have been overridden by a rule that won the cascade, or it may be invalid or inactive.',
        da: 'Panelet ændrer kun den aktuelle side, så genindlæsning kaster ændringerne væk. En deklaration, der er streget over, kan være blevet overskrevet af en regel, der vandt i cascaden, eller den kan være ugyldig eller inaktiv.',
      },
    }),
    b.match({
      slug: 'panel-jobs',
      section: 'Elements and Styles',
      prompt: {
        en: 'Match each panel with the job it is used for.',
        da: 'Match hvert panel med den opgave, det bruges til.',
      },
      pairs: [
        [
          { code: 'Elements' },
          { en: 'Inspect a DOM node and its box dimensions', da: 'Undersøg en DOM-node og dens boxmål' },
        ],
        [
          { code: 'Sources' },
          { en: 'Pause on a line and inspect the call stack', da: 'Sæt pause på en linje og undersøg kaldstakken' },
        ],
        [
          { code: 'Network' },
          { en: 'See request status codes and timing', da: 'Se statuskoder og timing for anmodninger' },
        ],
        [
          { code: 'Application' },
          { en: 'Inspect cookies and local storage', da: 'Undersøg cookies og local storage' },
        ],
      ],
      explanation: {
        en: 'Elements works on the DOM and layout, Sources on paused JavaScript, Network on requests, and Application on stored browser data.',
        da: 'Elements arbejder med DOM og layout, Sources med JavaScript på pause, Network med anmodninger og Application med gemte browserdata.',
      },
    }),

    // Console
    b.single({
      slug: 'console-page-title',
      section: 'Console',
      prompt: {
        en: 'The page title is "Shop". What does the Console show?',
        da: 'Sidens titel er "Shop". Hvad viser Console?',
      },
      code: 'console.log(document.title);',
      options: [
        { en: 'Shop', da: 'Shop' },
        { en: 'undefined', da: 'undefined' },
        { en: '<title>Shop</title>', da: '<title>Shop</title>' },
        { en: 'document.title', da: 'document.title' },
      ],
      answer: 0,
      explanation: {
        en: 'document.title holds the page title text, so the Console shows Shop. It does not print the expression or the title element markup.',
        da: 'document.title indeholder sidens titeltekst, så Console viser Shop. Den udskriver ikke udtrykket eller selve title-elementets markup.',
      },
    }),
    b.single({
      slug: 'console-error-click',
      section: 'Console',
      prompt: {
        en: 'An error appears in the Console. What happens when you click its file and line?',
        da: 'En fejl vises i Console. Hvad sker der, når du klikker på dens fil og linje?',
      },
      options: [
        {
          en: 'The relevant source location opens in the Sources panel',
          da: 'Det relevante sted i kilden åbnes i Sources-panelet',
        },
        { en: 'The error is fixed automatically', da: 'Fejlen rettes automatisk' },
        {
          en: 'The Network panel filters to that file',
          da: 'Network-panelet filtrerer til den fil',
        },
        {
          en: 'The page reloads without the script',
          da: 'Siden genindlæses uden scriptet',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The file and line link jumps to the source location in Sources, where you can inspect the code. It does not repair or reload anything.',
        da: 'Linket med fil og linje springer til kildeplaceringen i Sources, hvor du kan undersøge koden. Det reparerer eller genindlæser ikke noget.',
      },
    }),
    retire(b.multi({
      slug: 'console-content',
      section: 'Console',
      prompt: {
        en: 'Which of these does the Console normally show from the running page without you entering commands? Select all that apply.',
        da: 'Hvilke af disse oplysninger viser Console normalt fra den kørende side, uden at du selv indtaster kommandoer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Values written with console.log', da: 'Værdier skrevet med console.log' },
        { en: 'Errors thrown by the page scripts', da: 'Fejl kastet af sidens scripts' },
        { en: 'The CSS rules that match an element', da: 'De CSS-regler, der matcher et element' },
        { en: 'The response headers of a request', da: 'Svarheadere for en anmodning' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The Console shows logged values and uncaught errors. To inspect an element’s CSS rules or a response’s headers directly, use Styles or Network, respectively.',
        da: 'Console viser loggede værdier og fejl, der ikke bliver fanget. Brug Styles til at se et elements CSS-regler og Network til at se et svars headere.',
      },
    })),

    // Sources
    retire(b.single({
      slug: 'breakpoint-purpose',
      section: 'Sources',
      prompt: {
        en: 'What does a breakpoint do in the Sources panel?',
        da: 'Hvad gør et breakpoint i Sources-panelet?',
      },
      options: [
        {
          en: 'Pauses execution at a line so variables and the call stack can be inspected',
          da: 'Sætter udførelsen på pause på en linje, så variabler og kaldstakken kan undersøges',
        },
        {
          en: 'Deletes the line from the running script',
          da: 'Sletter linjen fra det kørende script',
        },
        {
          en: 'Logs every variable in the file to the Console',
          da: 'Logger hver variabel i filen til Console',
        },
        { en: 'Reloads the page at that line', da: 'Genindlæser siden ved den linje' },
      ],
      answer: 0,
      explanation: {
        en: 'A breakpoint pauses the program at a chosen line and exposes the current variables and call stack. It does not edit or reload the file.',
        da: 'Et breakpoint sætter programmet på pause ved en valgt linje og viser de aktuelle variabler og kaldstakken. Det ændrer eller genindlæser ikke filen.',
      },
    })),
    b.single({
      slug: 'paused-variables',
      section: 'Sources',
      prompt: {
        en: 'Execution is paused at a breakpoint. Where do you see the current values of the local variables?',
        da: 'Udførelsen er sat på pause ved et breakpoint. Hvor ser du de aktuelle værdier af de lokale variabler?',
      },
      options: [
        { en: 'In the debugger scope or variables view', da: 'I debuggerens scope- eller variables-visning' },
        { en: 'In the box model in Elements', da: 'I boxmodellen i Elements' },
        { en: 'In the timing tab in Network', da: 'I timing-fanen i Network' },
        { en: 'In the CSS file for the page', da: 'I sidens CSS-fil' },
      ],
      answer: 0,
      explanation: {
        en: 'While paused, the debugger shows the current scope and its local variables. The box model and the Network timing tab describe layout and requests, not variables.',
        da: 'Mens programmet er på pause, viser debuggeren det aktuelle scope og dets lokale variabler. Boxmodellen og timing-fanen i Network beskriver layout og anmodninger, ikke variabler.',
      },
    }),
    { ...b.matrix({
      slug: 'sources-facts',
      section: 'Sources',
      prompt: {
        en: 'Are these statements about debugging in Sources true or false?',
        da: 'Er disse udsagn om fejlfinding i Sources sande eller falske?',
      },
      rows: [
        [
          {
            en: 'A breakpoint pauses execution before the marked line runs.',
            da: 'Et breakpoint sætter udførelsen på pause, før den markerede linje kører.',
          },
          0,
        ],
        [
          { en: 'Step over enters the called function.', da: 'Step over går ind i den kaldte funktion.' },
          1,
        ],
        [
          { en: 'A paused program exposes its call stack.', da: 'Et program på pause viser sin kaldstak.' },
          0,
        ],
        [
          {
            en: 'Stepping advances execution one operation at a time.',
            da: 'Stepping flytter udførelsen ét skridt ad gangen.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Step over runs a call without entering it; step into follows the call. A breakpoint pauses before the line and exposes the call stack.',
        da: 'Step over kører et kald uden at gå ind i det; step into følger kaldet. Et breakpoint sætter udførelsen på pause før linjen og viser kaldstakken.',
      },
    }), retired: true },
    b.matrix({
      slug: 'sources-facts-debugger-steps',
      section: 'Sources',
      prompt: {
        en: 'Which statements describe how the Sources debugger pauses and steps through code?',
        da: 'Hvilke udsagn beskriver, hvordan debuggeren i Sources sætter koden på pause og går videre trin for trin?',
      },
      rows: [
        [{ en: 'A line breakpoint pauses before its executable statement runs.', da: 'Et breakpoint på en linje sætter koden på pause, før sætningen på linjen kører.' }, 0],
        [{ en: 'Step over enters the called function.', da: 'Step over går ind i den kaldte funktion.' }, 1],
        [{ en: 'A paused program exposes its call stack.', da: 'Når programmet er på pause, kan du se kaldstakken.' }, 0],
        [{ en: 'Stepping runs the code until the debugger reaches the next stop for that command.', da: 'Koden kører frem til det næste stop, som den valgte trinkommando bestemmer.' }, 0],
      ],
      explanation: {
        en: 'A breakpoint lets you inspect the call stack before continuing. Step over can run an entire function call before pausing again. Step into can pause inside the called function.',
        da: 'Et breakpoint lader dig se kaldstakken, før du fortsætter. Step over kan køre et helt funktionskald, før koden sættes på pause igen. Step into kan stoppe inde i den kaldte funktion.',
      },
    }),

    // Network
    b.single({
      slug: 'network-missing-stylesheet',
      section: 'Network',
      prompt: {
        en: 'The page requests a stylesheet at a URL where the server cannot find it. What status does Network usually show?',
        da: 'Siden anmoder om et stylesheet på en URL, hvor serveren ikke kan finde det. Hvilken status viser Network normalt?',
      },
      options: [
        { en: 'Status 404', da: 'Status 404' },
        { en: 'Status 200', da: 'Status 200' },
        { en: 'Status 301', da: 'Status 301' },
        { en: 'No request at all', da: 'Ingen anmodning overhovedet' },
      ],
      answer: 0,
      explanation: {
        en: '404 means Not Found: the server could not find a resource at the requested URL.',
        da: '404 betyder Not Found: Serveren kunne ikke finde en ressource på den URL, siden bad om.',
      },
    }),
    b.single({
      slug: 'network-wrong-content',
      section: 'Network',
      prompt: {
        en: 'A request returns 200, but the page still looks wrong. What should you check in the Network panel?',
        da: 'En anmodning returnerer 200, men siden ser stadig forkert ud. Hvad bør du undersøge i Network-panelet?',
      },
      options: [
        { en: 'The response body and its Content-Type', da: 'Svarets body og dets Content-Type' },
        {
          en: 'Only the status code, because 200 means the content is correct',
          da: 'Kun statuskoden, fordi 200 betyder, at indholdet er korrekt',
        },
        { en: 'The CSS specificity of the page rules', da: 'CSS-specificiteten af sidens regler' },
        {
          en: 'The JavaScript call stack during the request',
          da: 'JavaScript-kaldstakken under anmodningen',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A successful request can still return the wrong content, so the body and Content-Type matter. A 200 only says the request succeeded.',
        da: 'En vellykket anmodning kan stadig returnere forkert indhold, så body og Content-Type er vigtige. En 200 siger kun, at anmodningen lykkedes.',
      },
    }),
    retire(b.multi({
      slug: 'network-recorded-details',
      section: 'Network',
      prompt: {
        en: 'Which details does the Network panel record for a request? Select all that apply.',
        da: 'Hvilke oplysninger registrerer Network-panelet for en anmodning? Vælg alle, der passer.',
      },
      options: [
        { en: 'Its URL', da: 'Dens URL' },
        { en: 'Its status code', da: 'Dens statuskode' },
        { en: 'Its response body', da: 'Dens svarindhold' },
        { en: 'The CSS box model of the page', da: 'Sidens CSS-boxmodel' },
        { en: 'The local variable values in the script', da: 'De lokale variabelværdier i scriptet' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Network records requests with their URLs, status codes, headers, bodies, and timing. Box dimensions and local variables live in other panels.',
        da: 'Network registrerer anmodninger med URL, statuskode, headere, svarindhold og timing. Boxmål og lokale variabler findes i andre paneler.',
      },
    })),
    b.categorise({
      slug: 'stepping-actions',
      section: 'Sources',
      prompt: {
        en: 'Sort each action under the stepping command that fits it.',
        da: 'Sortér hver handling under den stepping-kommando, der passer.',
      },
      categories: [
        { en: 'Step over', da: 'Step over' },
        { en: 'Step into', da: 'Step into' },
      ],
      items: [
        [
          { en: 'Run the whole call and stop at the next line', da: 'Kør hele kaldet og stop ved næste linje' },
          0,
        ],
        [
          { en: 'Follow execution into the called function', da: 'Følg udførelsen ind i den kaldte funktion' },
          1,
        ],
        [
          { en: 'Inspect the called function\'s own variables', da: 'Undersøg den kaldte funktions egne variabler' },
          1,
        ],
        [
          {
            en: 'Keep the debugger at the current level while the call finishes',
            da: 'Behold debuggeren på det aktuelle niveau, mens kaldet færdiggøres',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Step over runs a call without entering it, so the debugger stays at the current level. Step into follows the call and lets you inspect the function\'s own variables.',
        da: 'Step over kører et kald uden at gå ind i det, så debuggeren bliver på det aktuelle niveau. Step into følger kaldet og lader dig undersøge funktionens egne variabler.',
      },
    }),

    // Device Toolbar and Storage
    b.single({
      slug: 'device-toolbar-limits',
      section: 'Device Toolbar and Storage',
      prompt: {
        en: 'A layout looks fine in the device toolbar but breaks on a real phone. What is the best explanation?',
        da: 'Et layout ser fint ud i device-toolbar\'en, men går i stykker på en rigtig telefon. Hvad er den bedste forklaring?',
      },
      options: [
        {
          en: 'The toolbar changes the viewport and emulates some features, but it is not a real phone',
          da: 'Toolbar\'en ændrer viewport og emulerer nogle funktioner, men den er ikke en rigtig telefon',
        },
        { en: 'The toolbar always shows the page without CSS', da: 'Toolbar\'en viser altid siden uden CSS' },
        {
          en: 'A real phone ignores the viewport meta tag',
          da: 'En rigtig telefon ignorerer viewport-meta-tagget',
        },
        { en: 'The toolbar only works for desktop sites', da: 'Toolbar\'en virker kun til desktop-sider' },
      ],
      answer: 0,
      explanation: {
        en: 'The device toolbar changes the viewport and emulates some device features, but it does not reproduce every behaviour of a real phone.',
        da: 'Device-toolbar\'en ændrer viewport og emulerer nogle enhedsfunktioner, men den gengiver ikke enhver adfærd fra en rigtig telefon.',
      },
    }),
    retire(b.single({
      slug: 'storage-panel',
      section: 'Device Toolbar and Storage',
      prompt: {
        en: 'Where do you inspect and change a site\'s cookies, local storage, and session storage?',
        da: 'Hvor undersøger og ændrer du et websteds cookies, local storage og session storage?',
      },
      options: [
        { en: 'The Application or Storage panel', da: 'Application- eller Storage-panelet' },
        { en: 'The Console', da: 'Console' },
        { en: 'The Sources panel', da: 'Sources-panelet' },
        { en: 'The Network panel', da: 'Network-panelet' },
      ],
      answer: 0,
      explanation: {
        en: 'The Application or Storage panel shows cookies, local storage, and session storage for the selected site, and changes there affect that site\'s data.',
        da: 'Application- eller Storage-panelet viser cookies, local storage og session storage for det valgte websted, og ændringer påvirker det websteds data.',
      },
    })),
    b.matrix({
      slug: 'device-storage-facts',
      section: 'Device Toolbar and Storage',
      prompt: {
        en: 'Are these statements about the device toolbar and storage true or false?',
        da: 'Er disse udsagn om device-toolbar\'en og lagring sande eller falske?',
      },
      rows: [
        [
          { en: 'The device toolbar changes the viewport.', da: 'Device-toolbar\'en ændrer viewport.' },
          0,
        ],
        [
          {
            en: 'The device toolbar reproduces every behaviour of a real phone.',
            da: 'Device-toolbar\'en gengiver enhver adfærd fra en rigtig telefon.',
          },
          1,
        ],
        [
          { en: 'The Application panel shows cookies and local storage.', da: 'Application-panelet viser cookies og local storage.' },
          0,
        ],
        [
          {
            en: 'A change in the Application panel affects another site\'s data.',
            da: 'En ændring i Application-panelet påvirker et andet websteds data.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The toolbar emulates a viewport and some features, not an entire phone. Storage changes apply to the selected site, not to other sites.',
        da: 'Toolbar\'en emulerer en viewport og nogle funktioner, ikke en hel telefon. Ændringer i Storage gælder det valgte websted, ikke andre websteder.',
      },
    }),
    b.single({
      slug: 'box-model-width',
      section: 'Elements and Styles',
      prompt: {
        en: 'The rule above applies to `.card`. In the Elements box model, what is the total border-box width?',
        da: 'Reglen ovenfor gælder for `.card`. Hvad er den samlede border-box-bredde i Elements\' boxmodel?',
      },
      code: '<style>\n  .card {\n    width: 100px;\n    padding: 10px;\n    border: 5px solid #333;\n    box-sizing: content-box;\n  }\n</style>\n\n<div class="card">Total</div>',
      language: 'html',
      options: [
        { en: '100px', da: '100px' },
        { en: '120px', da: '120px' },
        { en: '130px', da: '130px' },
        { en: '150px', da: '150px' },
      ],
      answer: 2,
      explanation: {
        en: 'With content-box, width is the content layer. Padding adds 10px on each side (20px) and the border adds 5px on each side (10px), so the border box is 100 + 20 + 10 = 130px.',
        da: 'Med content-box er width indholdslaget. Padding lægger 10px til på hver side (20px), og border lægger 5px til på hver side (10px), så border-boxen er 100 + 20 + 10 = 130px.',
      },
    }),
    b.single({
      slug: 'breakpoint-paused-values',
      section: 'Sources',
      prompt: {
        en: 'A breakpoint is set on the return line. When execution pauses there, which statement is true?',
        da: 'Der er sat et breakpoint på return-linjen. Når udførelsen stopper der, hvilket udsagn er så sandt?',
      },
      code: 'function finalPrice(price) {\n    const discount = 0.2;\n    return price * (1 - discount);\n}\n\nconst total = finalPrice(100);\nconsole.log(total);',
      options: [
        { en: 'discount is 0.2 and the call stack shows finalPrice called from the top-level script', da: 'discount er 0,2, og kaldstakken viser finalPrice kaldt fra topniveauet' },
        { en: 'discount is undefined because the const is not initialized until after the return', da: 'discount er undefined, fordi const ikke initialiseres før efter return' },
        { en: 'The breakpoint runs the function and logs 80 without pausing', da: 'Breakpointet kører funktionen og logger 80 uden at stoppe' },
        { en: 'price is 80 because the argument has already been multiplied', da: 'price er 80, fordi argumentet allerede er blevet ganget' },
      ],
      answer: 0,
      explanation: {
        en: 'A line breakpoint pauses before the return statement runs. discount is already 0.2, price is still 100, and the call stack shows the call from the top-level script. The multiplication happens when execution resumes.',
        da: 'Et breakpoint på linjen stopper, før return-sætningen kører. discount er allerede 0,2, price er stadig 100, og kaldstakken viser kaldet fra topniveauet. Multiplikationen sker, når udførelsen fortsætter.',
      },
    }),
    b.single({
      slug: 'computed-view-resolved-colour',
      section: 'Elements and Styles',
      prompt: {
        en: 'Both rules match the paragraph. Which view reports the final text colour, and what is it?',
        da: 'Begge regler matcher afsnittet. Hvilken visning rapporterer den endelige tekstfarve, og hvilken er den?',
      },
      code: '<style>\n  .message { color: rebeccapurple; }\n  #intro { color: black; }\n</style>\n\n<p id="intro" class="message">Hello</p>',
      language: 'html',
      options: [
        { en: 'Computed — black', da: 'Computed — sort' },
        { en: 'Styles — rebeccapurple', da: 'Styles — rebeccapurple' },
        { en: 'Computed — rebeccapurple', da: 'Computed — rebeccapurple' },
        { en: 'Elements — black', da: 'Elements — sort' },
      ],
      answer: 0,
      explanation: {
        en: 'The ID selector #intro wins specificity, so the resolved colour is black. Computed shows the value after the cascade; Styles lists the matching rules instead.',
        da: 'ID-selektoren #intro vinder i specificitet, så den endelige farve er sort. Computed viser værdien efter cascaden; Styles viser i stedet de matchende regler.',
      },
    }),
    b.single({
      slug: 'console-output-and-error',
      section: 'Console',
      prompt: {
        en: 'The page has no element matching `#missing`. It runs this script. Without typing commands, what does the Console show?',
        da: 'Siden har intet element, der matcher `#missing`. Den kører dette script. Uden at indtaste kommandoer, hvad viser Console så?',
      },
      code: 'const status = document.querySelector("#missing");\nconsole.log(2 + 3);\nstatus.textContent = "Ready";',
      options: [
        { en: '5, then a TypeError because status is null', da: '5 og derefter en TypeError, fordi status er null' },
        { en: '5 only', da: 'Kun 5' },
        { en: 'A TypeError only', da: 'Kun en TypeError' },
        { en: 'Nothing', da: 'Intet' },
      ],
      answer: 0,
      explanation: {
        en: 'The first line logs 5. querySelector finds no element and returns null, so setting textContent on null throws a TypeError.',
        da: 'Den første linje logger 5. querySelector finder intet element og returnerer null, så det kaster en TypeError at sætte textContent på null.',
      },
    }),
    b.single({
      slug: 'elements-panel-live-dom',
      section: 'Elements and Styles',
      prompt: {
        en: 'A script changes the paragraph. Which panel shows the new text, and what is it?',
        da: 'Et script ændrer afsnittet. Hvilket panel viser den nye tekst, og hvad er den?',
      },
      code: '<p id="status">Waiting</p>\n<script>\n    document.querySelector("#status").textContent = "Ready";\n</script>',
      language: 'html',
      options: [
        { en: 'Elements — Ready', da: 'Elements — Ready' },
        { en: 'Sources — Waiting', da: 'Sources — Waiting' },
        { en: 'Network — Ready', da: 'Network — Ready' },
        { en: 'Console — Waiting', da: 'Console — Waiting' },
      ],
      answer: 0,
      explanation: {
        en: 'Elements shows the parsed DOM, including changes made by scripts. The script has replaced Waiting with Ready, while Sources still shows the original file.',
        da: 'Elements viser den parsede DOM, inklusive ændringer lavet af scripts. Scriptet har erstattet Waiting med Ready, mens Sources stadig viser den oprindelige fil.',
      },
    }),
    b.single({
      slug: 'network-request-row',
      section: 'Network',
      prompt: {
        en: 'The page looks unstyled. Network shows a request for styles.css with status 404, type stylesheet, size 0 B. Which detail identifies the problem?',
        da: 'Siden ser ustylet ud. Network viser en anmodning om styles.css med status 404, type stylesheet og størrelse 0 B. Hvilken detalje identificerer problemet?',
      },
      options: [
        { en: 'Status 404', da: 'Status 404' },
        { en: 'The file name styles.css', da: 'Filnavnet styles.css' },
        { en: 'The type stylesheet', da: 'Typen stylesheet' },
        { en: 'The size 0 B', da: 'Størrelsen 0 B' },
      ],
      answer: 0,
      explanation: {
        en: '404 means Not Found: the server could not find styles.css at that URL. The 0 B size is a consequence of the missing response, not the cause.',
        da: '404 betyder Not Found: serveren kunne ikke finde styles.css på den URL. Størrelsen 0 B er en konsekvens af det manglende svar, ikke årsagen.',
      },
    }),
  ],
};
