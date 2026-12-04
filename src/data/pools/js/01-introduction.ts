import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.01-introduction';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // JavaScript and the browser
    b.single({
      slug: 'node-no-document',
      section: 'JavaScript and the browser',
      prompt: {
        en: 'A student pastes these two lines into Node.js and runs them. What happens?',
        da: 'En studerende indsætter disse to linjer i Node.js og kører dem. Hvad sker der?',
      },
      code: 'console.log(2 + 3);\nconsole.log(document.title);',
      options: [
        { en: 'The first line logs 5, then the second throws an error.', da: 'Den første linje logger 5, derefter kaster den anden en fejl.' },
        { en: 'Both lines run; Node supplies document like a browser.', da: 'Begge linjer kører; Node stiller document til rådighed som en browser.' },
        { en: 'The first line throws an error, then the second logs the title.', da: 'Den første linje kaster en fejl, derefter logger den anden titlen.' },
        { en: 'Nothing runs, because Node refuses JavaScript without a browser.', da: 'Intet kører, fordi Node nægter JavaScript uden en browser.' },
      ],
      answer: 0,
      explanation: {
        en: 'Node runs the language itself: 2 + 3 logs 5. But document is a browser interface, and Node does not provide it, so the second line fails.',
        da: 'Node kører selve sproget: 2 + 3 logger 5. Men document er en browsergrænseflade, som Node ikke stiller til rådighed, så den anden linje fejler.',
      },
    }),
    b.single({
      slug: 'log-goes-to-console',
      section: 'JavaScript and the browser',
      prompt: {
        en: 'A student runs console.log(2 + 3); in a page and looks at the screen. Where does the 5 show up?',
        da: 'En studerende kører console.log(2 + 3); på en side og ser på skærmen. Hvor vises 5?',
      },
      code: 'console.log(2 + 3);',
      options: [
        { en: 'In the developer console, not on the page itself.', da: 'I udviklerkonsollen, ikke på selve siden.' },
        { en: 'On the page, where the script tag stands.', da: 'På siden, der hvor script-tagget står.' },
        { en: 'In a popup dialog in the middle of the screen.', da: 'I en dialogboks midt på skærmen.' },
        { en: 'Nowhere; console.log only calculates.', da: 'Ingen steder; console.log beregner kun.' },
      ],
      answer: 0,
      explanation: {
        en: 'console.log() writes to the browser\'s developer console. To change the page itself you use the DOM, for example textContent.',
        da: 'console.log() skriver til browserens udviklerkonsol. Vil man ændre selve siden, bruger man DOM\'en, for eksempel textContent.',
      },
    }),
    b.categorise({
      slug: 'language-or-browser',
      section: 'JavaScript and the browser',
      prompt: {
        en: 'The language and the browser each supply their own tools. Sort each of these.',
        da: 'Sproget og browseren leverer hver sine værktøjer. Sortér hvert af disse.',
      },
      categories: [
        { en: 'Part of the JavaScript language', da: 'Del af JavaScript-sproget' },
        { en: 'Supplied by the browser', da: 'Leveres af browseren' },
      ],
      items: [
        [{ en: 'variables', da: 'variabler' }, 0],
        [{ en: 'arrays', da: 'arrays (lister)' }, 0],
        [{ en: 'functions', da: 'funktioner' }, 0],
        [{ en: 'document', da: 'document' }, 1],
        [{ en: 'events such as clicks', da: 'hændelser som klik' }, 1],
        [{ en: 'storage', da: 'storage' }, 1],
      ],
      explanation: {
        en: 'The language provides variables, functions, arrays and objects. The browser provides interfaces such as document, events and storage.',
        da: 'Sproget leverer variabler, funktioner, arrays og objekter. Browseren leverer grænseflader som document, hændelser og storage.',
      },
    }),

    // Inline scripts
    b.single({
      slug: 'inline-script-too-early',
      section: 'Inline scripts',
      prompt: {
        en: 'The paragraph stays "Waiting". Why does the script fail to change it?',
        da: 'Afsnittet bliver ved med at stå "Waiting". Hvorfor ændrer scriptet det ikke?',
      },
      code: '<script>\n    document.querySelector("#message").textContent = "Hello";\n</script>\n<p id="message">Waiting</p>',
      language: 'html',
      options: [
        { en: 'The script runs before the paragraph has been parsed, so querySelector finds nothing.', da: 'Scriptet kører, før afsnittet er blevet fortolket, så querySelector finder intet.' },
        { en: 'textContent only reads text; it can never change it.', da: 'textContent kan kun læse tekst; den kan aldrig ændre den.' },
        { en: 'Inline scripts are not allowed to use querySelector.', da: 'Inline-scripts må ikke bruge querySelector.' },
        { en: 'The id must be written with a capital M to be found.', da: 'Id\'et skal skrives med stort M for at blive fundet.' },
      ],
      answer: 0,
      explanation: {
        en: 'An inline script runs where it stands in the HTML. Placed above the paragraph, it runs before the paragraph is parsed, so #message does not exist yet. Put the script after the element it needs.',
        da: 'Et inline-script kører, der hvor det står i HTML\'en. Står det over afsnittet, kører det, før afsnittet er fortolket, så #message endnu ikke findes. Placér scriptet efter det element, det skal bruge.',
      },
    }),
    b.single({
      slug: 'inline-script-result',
      section: 'Inline scripts',
      prompt: {
        en: 'The script runs without errors. What does the paragraph show afterwards?',
        da: 'Scriptet kører uden fejl. Hvad viser afsnittet bagefter?',
      },
      code: '<p id="message">Waiting</p>\n\n<script>\n    document.querySelector("#message").textContent = "Hello";\n</script>',
      language: 'html',
      options: [
        { en: 'Hello', da: 'Hello' },
        { en: 'Waiting', da: 'Waiting' },
        { en: 'WaitingHello', da: 'WaitingHello' },
        { en: 'Nothing; the paragraph disappears from the page.', da: 'Intet; afsnittet forsvinder fra siden.' },
      ],
      answer: 0,
      explanation: {
        en: 'The script stands after the paragraph, so the paragraph is already parsed and can be selected. Setting textContent replaces "Waiting" with "Hello".',
        da: 'Scriptet står efter afsnittet, så afsnittet er allerede fortolket og kan vælges. Sættes textContent, erstattes "Waiting" med "Hello".',
      },
    }),
    b.multi({
      slug: 'inline-facts',
      section: 'Inline scripts',
      prompt: {
        en: 'Which statements about inline scripts are correct? Select all that apply.',
        da: 'Hvilke udsagn om inline-scripts er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'They sit inside a <script> element in the HTML document.', da: 'De står inde i et <script>-element i HTML-dokumentet.' },
        { en: 'They can select elements that appear earlier in the HTML.', da: 'De kan vælge elementer, der står tidligere i HTML\'en.' },
        { en: 'They need a src attribute to run.', da: 'De skal have en src-attribut for at køre.' },
        { en: 'They may contain other <script> tags.', da: 'De må indeholde andre <script>-tags.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Inline JavaScript lives directly in a <script> element and runs after everything above it has been parsed. src is for external files, and script tags inside scripts make no sense.',
        da: 'Inline-JavaScript ligger direkte i et <script>-element og kører, efter alt over det er fortolket. src bruges til eksterne filer, og script-tags inde i scripts giver ingen mening.',
      },
    }),

    // External scripts
    b.bug({
      slug: 'script-tag-in-js-file',
      section: 'External scripts',
      prompt: {
        en: 'The browser reports a syntax error when it loads script.js. Mark the line with the bug.',
        da: 'Browseren melder en syntaksfejl, når den indlæser script.js. Markér linjen med fejlen.',
      },
      code: 'console.log("Script loaded");\n<script src="helper.js"></script>\ndocument.querySelector("#status").textContent = "Ready";',
      language: 'javascript',
      line: 2,
      explanation: {
        en: 'A .js file contains only JavaScript. The <script> tag belongs in the HTML; to load helper.js, put another script tag in the HTML document.',
        da: 'En .js-fil indeholder kun JavaScript. <script>-tagget hører hjemme i HTML\'en; vil man indlæse helper.js, sætter man endnu et script-tag i HTML-dokumentet.',
      },
    }),
    b.typed({
      slug: 'external-src-attribute',
      section: 'External scripts',
      prompt: {
        en: 'The HTML document uses its own URL as its base. Complete the src attribute to load app.js from the same folder. If you quote the value, use double quotes.',
        da: 'HTML-dokumentet bruger sin egen URL som base. Udfyld src-attributten, så app.js hentes fra samme mappe. Brug dobbelte anførselstegn, hvis du sætter værdien i anførselstegn.',
      },
      code: '<script src={{answer}}></script>',
      language: 'html',
      expected: '"app.js"',
      alternatives: ['"./app.js"', 'app.js', './app.js'],
      explanation: {
        en: 'The src attribute points at the JavaScript file. A relative path such as "app.js" or "./app.js" is resolved against the HTML document\'s base URL.',
        da: 'Attributten src peger på JavaScript-filen. En relativ sti som "app.js" eller "./app.js" beregnes ud fra HTML-dokumentets base-URL.',
      },
    }),
    b.single({
      slug: 'relative-src-resolution',
      section: 'External scripts',
      prompt: {
        en: 'The page https://example.com/web1/page.html loads a script. From which URL is script.js fetched?',
        da: 'Siden https://example.com/web1/page.html indlæser et script. Fra hvilken URL hentes script.js?',
      },
      code: '<script src="script.js" defer></script>',
      language: 'html',
      options: [
        { en: 'https://example.com/web1/script.js', da: 'https://example.com/web1/script.js' },
        { en: 'https://example.com/script.js', da: 'https://example.com/script.js' },
        { en: 'https://script.js', da: 'https://script.js' },
        { en: 'The browser asks the user where the file is.', da: 'Browseren spørger brugeren, hvor filen er.' },
      ],
      answer: 0,
      explanation: {
        en: 'A relative src is resolved against the HTML document\'s base URL, so script.js is fetched next to page.html, not at the domain root.',
        da: 'En relativ src beregnes ud fra HTML-dokumentets base-URL, så script.js hentes ved siden af page.html, ikke i domænens rod.',
      },
    }),

    // `defer` and `async`
    b.matrix({
      slug: 'loading-modes-true-false',
      section: '`defer` and `async`',
      prompt: {
        en: 'Is each statement about script loading true or false?',
        da: 'Er hvert udsagn om script-indlæsning sandt eller falsk?',
      },
      rows: [
        [{ en: 'A classic script without either attribute normally pauses HTML parsing while it loads and runs.', da: 'Et klassisk script uden nogen af attributterne stopper normalt HTML-parsingen, mens det indlæses og kører.' }, 0],
        [{ en: 'A deferred script runs after parsing, in document order.', da: 'Et script med defer kører efter parsingen, i dokumentrækkefølge.' }, 0],
        [{ en: 'An async script is guaranteed to run in document order.', da: 'Et script med async er garanteret at køre i dokumentrækkefølge.' }, 1],
        [{ en: 'defer changes when an inline classic script runs.', da: 'defer ændrer, hvornår et klassisk inline-script kører.' }, 1],
      ],
      explanation: {
        en: 'defer loads alongside parsing and runs after parsing, in document order; async runs as soon as it is ready, with no order guarantee. defer has no effect on inline classic scripts.',
        da: 'defer indlæses under parsingen og kører efter parsingen, i dokumentrækkefølge; async kører, så snart den er klar, uden rækkefølgegaranti. defer har ingen effekt på klassiske inline-scripts.',
      },
    }),
    b.single({
      slug: 'choose-defer',
      section: '`defer` and `async`',
      prompt: {
        en: 'Two external scripts both need the finished DOM, and scriptB.js must never run before scriptA.js. How should they be loaded?',
        da: 'To eksterne scripts skal begge bruge den færdige DOM, og scriptB.js må aldrig køre før scriptA.js. Hvordan skal de indlæses?',
      },
      options: [
        { en: 'Both with defer, in the right order in the HTML.', da: 'Begge med defer, i den rigtige rækkefølge i HTML\'en.' },
        { en: 'Both with async.', da: 'Begge med async.' },
        { en: 'Both without any attribute.', da: 'Begge uden nogen attribut.' },
        { en: 'scriptA.js with async and scriptB.js with defer.', da: 'scriptA.js med async og scriptB.js med defer.' },
      ],
      answer: 0,
      explanation: {
        en: 'Scripts with defer run after parsing, which suits code that needs the parsed DOM, and they keep document order; so both with defer satisfies both requirements. async gives no order guarantee, and without an attribute parsing pauses.',
        da: 'Scripts med defer kører efter parsingen, hvilket passer til kode, der skal bruge den færdige DOM, og de følger dokumentrækkefølgen; så begge med defer opfylder begge krav. async giver ingen rækkefølgegaranti, og uden attribut standser parsingen.',
      },
    }),
    b.typed({
      slug: 'defer-attribute',
      section: '`defer` and `async`',
      prompt: {
        en: 'Enter the bare attribute name that makes this external classic script run after HTML parsing, in document order.',
        da: 'Skriv kun navnet på attributten, der får dette klassiske eksterne script til at køre i dokumentrækkefølge, når browseren har fortolket HTML-koden.',
      },
      code: '<script src="app.js" {{answer}}></script>',
      language: 'html',
      expected: 'defer',
      alternatives: ['defer=""'],
      explanation: {
        en: 'The defer attribute loads the script alongside parsing and runs it after parsing, in document order — the right choice for external classic scripts that need the DOM.',
        da: 'Attributten defer indlæser scriptet under parsingen og kører det efter parsingen, i dokumentrækkefølge — det rigtige valg for klassiske eksterne scripts, der skal bruge DOM\'en.',
      },
    }),
    b.match({
      slug: 'loading-mode-choice',
      section: '`defer` and `async`',
      prompt: {
        en: 'Match each situation to the right loading mode.',
        da: 'Match hver situation med den rigtige indlæsningsmåde.',
      },
      pairs: [
        [{ en: 'An external script that reads DOM elements and must run after another script', da: 'Et eksternt script, der læser DOM-elementer og skal køre efter et andet script' }, { en: 'defer', da: 'defer' }],
        [{ en: 'An independent script that may run as soon as it is ready', da: 'Et uafhængigt script, der må køre, så snart det er klar' }, { en: 'async', da: 'async' }],
        [{ en: 'A small script inline in the middle of the HTML', da: 'Et lille script inline midt i HTML\'en' }, { en: 'No defer or async — they have no effect on inline classic scripts', da: 'Hverken defer eller async — de har ingen effekt på klassiske inline-scripts' }],
      ],
      explanation: {
        en: 'Use defer for external classic scripts that need the DOM or a fixed order; use async for independent scripts; inline classic scripts ignore both attributes.',
        da: 'Brug defer til klassiske eksterne scripts, der skal bruge DOM\'en eller en fast rækkefølge; brug async til uafhængige scripts; klassiske inline-scripts ignorerer begge attributter.',
      },
    }),

    // Modules
    b.multi({
      slug: 'module-properties',
      section: 'Modules',
      prompt: {
        en: 'A page loads <script type="module" src="main.js"></script>. Which statements are correct? Select all that apply.',
        da: 'En side indlæser <script type="module" src="main.js"></script>. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'The module can use import and export.', da: 'Modulet kan bruge import og export.' },
        { en: 'The module code runs in strict mode.', da: 'Modulets kode kører i strict mode.' },
        { en: 'Top-level declarations stay out of the global scope.', da: 'Erklæringer på topniveau kommer ikke ind i det globale scope.' },
        { en: 'The module runs before the HTML is parsed.', da: 'Modulet kører, før HTML\'en er fortolket.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Modules support import and export, use strict mode and keep top-level declarations out of the global scope. They are deferred by default, so they run after parsing unless marked async.',
        da: 'Moduler understøtter import og export, kører i strict mode og holder erklæringer på topniveau ude af det globale scope. De udskydes som standard, så de kører efter parsingen, medmindre de markeres med async.',
      },
    }),
    b.single({
      slug: 'module-http-server',
      section: 'Modules',
      prompt: {
        en: 'A student opens the page directly through file:// and the module main.js fails to load. What is the fix?',
        da: 'En studerende åbner siden direkte gennem file://, og modulet main.js kan ikke indlæses. Hvad er løsningen?',
      },
      options: [
        { en: 'Serve the page from a local HTTP server instead.', da: 'Server siden fra en lokal HTTP-server i stedet.' },
        { en: 'Add the defer attribute to the script tag.', da: 'Tilføj attributten defer til script-tagget.' },
        { en: 'Remove type="module" so the file loads as a classic script.', da: 'Fjern type="module", så filen indlæses som et klassisk script.' },
        { en: 'Rename main.js to index.js.', da: 'Omdøb main.js til index.js.' },
      ],
      answer: 0,
      explanation: {
        en: 'Opening module pages directly through file:// can cause loading restrictions. Use a local HTTP server for module examples.',
        da: 'Åbnes modulsider direkte gennem file://, kan der opstå indlæsningsbegrænsninger. Brug en lokal HTTP-server til moduløvelser.',
      },
    }),
    b.single({
      slug: 'module-timing',
      section: 'Modules',
      prompt: {
        en: 'When does <script type="module" src="main.js"></script> run by default?',
        da: 'Hvornår kører <script type="module" src="main.js"></script> som standard?',
      },
      code: '<script type="module" src="main.js"></script>',
      language: 'html',
      options: [
        { en: 'After parsing, because modules are deferred by default.', da: 'Efter parsingen, fordi moduler udskydes som standard.' },
        { en: 'At once, pausing the HTML parsing while it loads and runs.', da: 'Med det samme, så HTML-parsingen standser, mens det indlæses og kører.' },
        { en: 'Only after the user interacts with the page.', da: 'Først efter, at brugeren har interageret med siden.' },
        { en: 'Before the HTML parsing starts.', da: 'Før HTML-parsingen starter.' },
      ],
      answer: 0,
      explanation: {
        en: 'Modules are deferred by default (unless marked async), so the code runs after the document has been parsed.',
        da: 'Moduler udskydes som standard (medmindre de markeres med async), så koden kører, efter dokumentet er fortolket.',
      },
    }),

    // JavaScript versus Java
    b.output({
      slug: 'dynamic-typing-output',
      section: 'JavaScript versus Java',
      code: 'let age = 20;\nage = "twenty";\nconsole.log(typeof age);',
      options: ['string', 'number', 'object', 'boolean'],
      answer: 0,
      explanation: {
        en: 'JavaScript is dynamically typed: the current value has a type, but a let binding is not restricted to one type. After age = "twenty", typeof age is "string".',
        da: 'JavaScript er dynamisk typet: den aktuelle værdi har en type, men en let-binding er ikke bundet til én type. Efter age = "twenty" er typeof age "string".',
      },
    }),
    b.single({
      slug: 'js-vs-java-relationship',
      section: 'JavaScript versus Java',
      prompt: {
        en: 'A classmate claims JavaScript is "Java for the browser". What is actually true?',
        da: 'En medstuderende hævder, at JavaScript er "Java til browseren". Hvad er reelt sandt?',
      },
      options: [
        { en: 'They are different languages with similar names and some shared syntax.', da: 'De er forskellige sprog med enslydende navne og en del fælles syntaks.' },
        { en: 'JavaScript is a simplified version of Java that browsers compile.', da: 'JavaScript er en forenklet udgave af Java, som browsere kompilerer.' },
        { en: 'They are the same language; only the runtime differs.', da: 'De er det samme sprog; kun kørselsmiljøet er forskelligt.' },
        { en: 'Java was renamed JavaScript when it moved into browsers.', da: 'Java fik navnet JavaScript, da det flyttede ind i browserne.' },
      ],
      answer: 0,
      explanation: {
        en: 'The similar names can mislead: JavaScript and Java are different languages, even though they share some syntax.',
        da: 'De enslydende navne kan vildlede: JavaScript og Java er forskellige sprog, selv om de deler noget syntaks.',
      },
    }),
    b.single({
      slug: 'dynamic-typing-meaning',
      section: 'JavaScript versus Java',
      prompt: {
        en: 'What does it mean that JavaScript variables are dynamically typed?',
        da: 'Hvad betyder det, at JavaScript-variabler er dynamisk typede?',
      },
      options: [
        { en: 'The current value has a type, but a let binding is not restricted to one type.', da: 'Den aktuelle værdi har en type, men en let-binding er ikke bundet til én type.' },
        { en: 'The type is fixed when the variable is declared, as in Java.', da: 'Typen fastlægges, når variablen erklæres, som i Java.' },
        { en: 'JavaScript converts every value to a string before use.', da: 'JavaScript konverterer hver værdi til en streng, før den bruges.' },
        { en: 'Variables have no type until they are printed.', da: 'Variabler har ingen type, før de udskrives.' },
      ],
      answer: 0,
      explanation: {
        en: 'The value carries the type, and the binding may hold different types over time. Java instead fixes the type of the variable itself.',
        da: 'Værdien bærer typen, og bindingen kan indeholde forskellige typer over tid. I Java fastlægges typen derimod for selve variablen.',
      },
    }),
  ],
};
