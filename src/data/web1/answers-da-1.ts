import type { DanishOverlay } from '../danish-overlay';

/** Danish for WEB1 bank questions written before the bilingual builders (part 1). */
export const web1AnswersDa1: DanishOverlay = {
  // ── web1.gen.p01.q04 (single-select)
  // Prompt: Which markup gives a column header to the data cells beneath it?
  "web1.gen.p01.q04": {
    // EN: A th cell is a header. scope="col" identifies the cells in its column.
    "explanationDa": 'En th-celle er en overskriftscelle. scope="col" identificerer cellerne i dens kolonne.',
    // EN: <label>Price</label>
    "options.opt-3634334373": '<label>Price</label>',
    // EN: <th scope="row">Price</th>
    "options.opt-2843359334": '<th scope="row">Price</th>',
    // EN: <th scope="col">Price</th>
    "options.opt-2826341620": '<th scope="col">Price</th>',
    // EN: <td scope="col">Price</td>
    "options.opt-612245748": '<td scope="col">Price</td>',
  },
  // ── web1.gen.p01.q05 (single-select)
  // Prompt: From /courses/web1/index.html, which href links to /courses/assets/guide.pdf without starting at the site root?
  "web1.gen.p01.q05": {
    // EN: The first .. moves from /courses/web1/ to /courses/. The remaining segments select the PDF.
    "explanationDa": '`..` går ét niveau op, fra `/courses/web1/` til `/courses/`. Derefter peger `assets/guide.pdf` på PDF-filen.',
    // EN: ../../assets/guide.pdf
    "options.opt-1413469565": '../../assets/guide.pdf',
    // EN: ./assets/guide.pdf
    "options.opt-1348318008": './assets/guide.pdf',
    // EN: ../assets/guide.pdf
    "options.opt-3166950260": '../assets/guide.pdf',
    // EN: courses/assets/guide.pdf
    "options.opt-1521957496": 'courses/assets/guide.pdf',
  },
  // ── web1.gen.p02.q02 (single-select)
  // Prompt: The stylesheet styles paragraphs but never sets a width on them. Which property, set on a parent element, is inherited by child elements that have no rule of their own?
  "web1.gen.p02.q02": {
    // EN: color
    "options.opt-color": 'color',
    // EN: width
    "options.opt-width": 'width',
    // EN: padding
    "options.opt-padding": 'padding',
    // EN: border
    "options.opt-border": 'border',
  },
  // ── web1.gen.p02.q04 (single-select)
  // Prompt: A box has width: 200px, padding: 12px, border: 2px solid, and box-sizing: border-box. How wide is its content area?
  "web1.gen.p02.q04": {
    // EN: Both horizontal paddings and both borders are included in the declared 200px. The content has 200 − 24 − 4 = 172px.
    "explanationDa": 'Begge vandrette padding-værdier og begge border-værdier er inkluderet i de angivne 200px. Indholdet har 200 − 24 − 4 = 172px.',
    // EN: 200px
    "options.opt-3452433533": '200px',
    // EN: 176px
    "options.opt-882577781": '176px',
    // EN: 224px
    "options.opt-531330339": '224px',
    // EN: 172px
    "options.opt-2014417769": '172px',
  },
  // ── web1.gen.p02.q05 (single-select)
  // Prompt: These selectors all match the same element. With equal origin, importance and layer, which selector has the highest specificity?
  "web1.gen.p02.q05": {
    // EN: An ID beats any number of classes, attributes, and type selectors when comparing specificity.
    "explanationDa": 'En id-selektor slår et vilkårligt antal klasse-, attribut- og typeselektorer, når specificiteten sammenlignes.',
    // EN: main article p
    "options.opt-259032690": 'main article p',
    // EN: #cart p
    "options.opt-2932005064": '#cart p',
    // EN: .panel .active p
    "options.opt-3393972369": '.panel .active p',
    // EN: [data-open] .active
    "options.opt-3084931048": '[data-open] .active',
  },
  // ── web1.gen.p03.q02 (single-select)
  // Prompt: A photo gallery uses the CSS below. What happens when the items no longer fit on one line?
  //   | .gallery {
  //   |     display: flex;
  //   |     flex-wrap: wrap;
  //   | }
  "web1.gen.p03.q02": {
    // EN: The items stack vertically like block elements
    "options.opt-stack-like-blocks": 'Elementerne stables lodret som block-elementer',
    // EN: The items wrap onto new lines
    "options.opt-wrap-new-lines": 'Elementerne ombrydes til nye linjer',
    // EN: The items overflow the container on a single line
    "options.opt-overflow-one-line": 'Elementerne flyder ud over containeren på én linje',
    // EN: The items shrink until they disappear
    "options.opt-shrink-to-zero": 'Elementerne formindskes, indtil de forsvinder',
  },
  // ── web1.gen.p04.q03 (single-select)
  // Prompt: A grid has three explicit columns. Which declaration places an item across the second and third columns?
  "web1.gen.p04.q03": {
    // EN: The three columns are bounded by lines 1 through 4. Lines 2 and 4 enclose columns 2 and 3.
    "explanationDa": 'De tre kolonner afgrænses af linjerne 1 til 4. Linjerne 2 og 4 omslutter kolonnerne 2 og 3.',
    // EN: grid-column: 2 / 4
    "options.opt-1660124279": 'grid-column: 2 / 4',
    // EN: grid-column: 3 / 4
    "options.opt-2050566516": 'grid-column: 3 / 4',
    // EN: grid-column: 2 / 3
    "options.opt-1609791422": 'grid-column: 2 / 3',
    // EN: grid-column: 1 / 3
    "options.opt-516474939": 'grid-column: 1 / 3',
  },
  // ── web1.gen.p04.q04 (single-select)
  // Prompt: What does row-gap: 12px add to a CSS grid?
  "web1.gen.p04.q04": {
    // EN: A row gap is a gutter between rows. The grid container’s outer spacing is controlled separately.
    "explanationDa": 'Et row gap er et mellemrum mellem rækker. Grid-containerens ydre afstand styres separat.',
    // EN: 12px of padding inside every grid item
    "options.opt-977284310": '12px padding indeni hvert grid-element',
    // EN: 12px before the first row and after the last
    "options.opt-2261684324": '12px før den første række og efter den sidste',
    // EN: 12px between adjacent columns
    "options.opt-328475371": '12px mellem tilstødende kolonner',
    // EN: 12px between adjacent rows
    "options.opt-1217730693": '12px mellem tilstødende rækker',
  },
  // ── web1.gen.p05.q03 (single-select)
  // Prompt: Two radio buttons in the same form should submit one delivery choice named delivery. How should their name and value attributes be set?
  "web1.gen.p05.q03": {
    // EN: Radio buttons sharing a name in the same form are a group. The selected radio contributes its value under that name.
    "explanationDa": 'Radioknapper med samme name-værdi i samme formular udgør en gruppe. Formularen sender værdien for den valgte radioknap under gruppens navn.',
    // EN: Use the same id and distinct names
    "options.opt-783196707": 'Brug det samme id og forskellige name-værdier',
    // EN: Use distinct names and the same value
    "options.opt-928354657": 'Brug forskellige name-værdier og samme værdi',
    // EN: Use the same name and distinct values
    "options.opt-1156142245": 'Brug samme name og forskellige værdier',
    // EN: Omit both names and use distinct values
    "options.opt-2788972795": 'Udelad begge name-attributter og brug forskellige værdier',
  },
  // ── web1.gen.p05.q04 (single-select)
  // Prompt: A form contains a named, disabled input whose current value is Ada. What does native form submission include for this input?
  "web1.gen.p05.q04": {
    // EN: Disabled controls are excluded when the browser constructs the form data.
    "explanationDa": 'Deaktiverede felter medtages ikke, når browseren samler formulardataene.',
    // EN: No entry
    "options.opt-2659770390": 'Ingen post',
    // EN: The value Ada
    "options.opt-4105460201": 'Værdien Ada',
    // EN: An entry with an empty value
    "options.opt-3246578137": 'En post med en tom værdi',
    // EN: An entry with the value disabled
    "options.opt-4274473860": 'En post med værdien disabled',
  },
  // ── web1.gen.p06.q02 (single-select)
  // Prompt: Which of these elements is focusable and activatable with the keyboard by default, without any extra attributes or scripts?
  "web1.gen.p06.q02": {
    // EN: <div>
    "options.opt-div": '<div>',
    // EN: <button>
    "options.opt-button": '<button>',
    // EN: <h2>
    "options.opt-h2": '<h2>',
    // EN: <span>
    "options.opt-span": '<span>',
  },
  // ── web1.gen.p06.q03 (single-select)
  // Prompt: An icon-only button opens the shopping cart. What supplies a usable accessible name for the button?
  "web1.gen.p06.q03": {
    // EN: An aria-label gives the button a name assistive technology can announce. Focusability and CSS classes do not supply that name.
    "explanationDa": 'En aria-label giver knappen et navn, som hjælpeteknologien kan oplæse. Fokuserbarhed og CSS-klasser giver ikke det navn.',
    // EN: aria-label="Open cart" on the button
    "options.opt-3531695986": 'aria-label="Open cart" på knappen',
    // EN: class="open-cart" on the button
    "options.opt-2866811215": 'class="open-cart" på knappen',
    // EN: tabindex="0" on the button
    "options.opt-800684831": 'tabindex="0" på knappen',
    // EN: aria-hidden="true" on the button
    "options.opt-4090412320": 'aria-hidden="true" på knappen',
  },
  // ── web1.gen.p07.q02 (single-select)
  // Prompt: Inside a function, var total = 2 is declared inside an if block that runs. What can code after that block, inside the same function, read from total?
  "web1.gen.p07.q02": {
    // EN: A var declaration is scoped to the function. Once its assignment executes, the value is also readable after the block.
    "explanationDa": 'En var-deklaration i en funktion har funktionsscope. Når tildelingen udføres, kan værdien også læses efter blokken.',
    // EN: 2
    "options.opt-923577301": '2',
    // EN: undefined
    "options.opt-2606869827": 'undefined',
    // EN: The outer global total is required
    "options.opt-1193888557": 'Den ydre globale variabel total kræves',
    // EN: A ReferenceError occurs
    "options.opt-1584292854": 'Der opstår en ReferenceError',
  },
  // ── web1.gen.p08.q02 (single-select)
  // Prompt: After const cart = { count: 1 }, which line is valid and sets the stored count to 2?
  "web1.gen.p08.q02": {
    // EN: const prevents reassignment of the variable. The ordinary object it refers to still permits changes to its properties.
    "explanationDa": 'const forhindrer omtildeling af variablen. Det almindelige objekt, den refererer til, tillader stadig ændringer af dets egenskaber.',
    // EN: cart = 2;
    "options.opt-1177336087": 'cart = 2;',
    // EN: cart = { count: 2 };
    "options.opt-3947967850": 'cart = { count: 2 };',
    // EN: cart.count = 2;
    "options.opt-1340352008": 'cart.count = 2;',
    // EN: const cart = { count: 2 };
    "options.opt-2044701143": 'const cart = { count: 2 };',
  },
  // ── web1.gen.p09.q03 (single-select)
  // Prompt: What does a JavaScript function call evaluate to when execution reaches the end without a return statement?
  "web1.gen.p09.q03": {
    // EN: JavaScript returns undefined when execution reaches the end of an ordinary function without an explicit return value.
    "explanationDa": 'JavaScript returnerer undefined, når udførelsen når til slutningen af en almindelig funktion uden en eksplicit returværdi.',
    // EN: undefined
    "options.opt-2606869827": 'undefined',
    // EN: false
    "options.opt-184981848": 'false',
    // EN: The value of the last expression
    "options.opt-2035604755": 'Værdien af det sidste udtryk',
    // EN: null
    "options.opt-1996966820": 'null',
  },
  // ── web1.gen.p10.q02 (single-select)
  // Prompt: A script writes learner-supplied text into a paragraph. Which element property shows the text as plain text and never parses embedded tags?
  "web1.gen.p10.q02": {
    // EN: value
    "options.opt-value": 'value',
    // EN: outerHTML
    "options.opt-outerhtml": 'outerHTML',
    // EN: textContent
    "options.opt-textcontent": 'textContent',
    // EN: innerHTML
    "options.opt-innerhtml": 'innerHTML',
  },
  // ── web1.gen.p11.q02 (single-select)
  // Prompt: The click handler should stop running when the user leaves the page section. Which method removes a handler that was registered with addEventListener()?
  "web1.gen.p11.q02": {
    // EN: off()
    "options.opt-off": 'off()',
    // EN: removeEventListener()
    "options.opt-removeeventlistener": 'removeEventListener()',
    // EN: detachEvent()
    "options.opt-detachevent": 'detachEvent()',
    // EN: unbind()
    "options.opt-unbind": 'unbind()',
  },
  // ── web1.gen.p11.q03 (single-select)
  // Prompt: Inside a submit event listener on a form, what prevents the browser’s default form submission while allowing other listeners to run?
  "web1.gen.p11.q03": {
    // EN: Preventing the default action and stopping event propagation are separate operations.
    "explanationDa": 'At forhindre standardhandlingen og at stoppe hændelsespropageringen er to separate operationer.',
    // EN: event.target.blur()
    "options.opt-146765798": 'event.target.blur()',
    // EN: event.stopImmediatePropagation()
    "options.opt-2449750061": 'event.stopImmediatePropagation()',
    // EN: event.stopPropagation()
    "options.opt-2090101004": 'event.stopPropagation()',
    // EN: event.preventDefault()
    "options.opt-609496767": 'event.preventDefault()',
  },
  // ── web1.gen.p12.q02 (single-select)
  // Prompt: The fetch call finishes, but the server answers 404 Not Found. The promise is not rejected. What must the code check to detect this?
  "web1.gen.p12.q02": {
    // EN: response.ok
    "options.opt-response-ok": 'response.ok',
    // EN: promise.status
    "options.opt-promise-status": 'promise.status',
    // EN: Nothing: .catch already covers HTTP errors
    "options.opt-catch-covers-http": 'Intet: .catch dækker allerede HTTP-fejl',
    // EN: response.rejected
    "options.opt-response-rejected": 'response.rejected',
  },
  // ── web1.gen.p12.q03 (single-select)
  // Prompt: Which rewrite of the .then(response => response.json()) chain behaves the same way inside an async function?
  "web1.gen.p12.q03": {
    // EN: const response = await fetch("products.json"); const data = await response.json();
    "options.opt-await-both": 'const response = await fetch("products.json");\nconst data = await response.json();',
    // EN: const data = await response.json();
    "options.opt-await-json-only": 'const data = await response.json();',
    // EN: const data = response.json();
    "options.opt-no-await": 'const data = response.json();',
    // EN: const data = await fetch("products.json");
    "options.opt-await-fetch-only": 'const data = await fetch("products.json");',
  },
  // ── web1.gen.p12.q04 (single-select)
  // Prompt: Which string is valid JSON for an object with a boolean property named active?
  "web1.gen.p12.q04": {
    // EN: JSON object keys use double quotes, and the boolean literals are lowercase true and false.
    "explanationDa": 'Nøgler i et JSON-objekt skrives med dobbelte anførselstegn, og de booleske literaler er true og false med små bogstaver.',
    // EN: {'active':true}
    "options.opt-2947264319": '{\'active\':true}',
    // EN: {"active":True}
    "options.opt-3017693197": '{"active":True}',
    // EN: {"active":true}
    "options.opt-237168237": '{"active":true}',
    // EN: {active:true}
    "options.opt-444489097": '{active:true}',
  },
  // ── web1.gen.p12.q05 (single-select)
  // Prompt: Which expression reads and parses the JSON response body when response is a Fetch Response?
  "web1.gen.p12.q05": {
    // EN: Response.json() consumes the body asynchronously and parses its JSON text into a JavaScript value.
    "explanationDa": 'Response.json() læser svarindholdet asynkront og fortolker JSON-teksten som en JavaScript-værdi.',
    // EN: await JSON.parse(response)
    "options.opt-927188338": 'await JSON.parse(response)',
    // EN: await response.headers.json()
    "options.opt-3266972219": 'await response.headers.json()',
    // EN: await response.json()
    "options.opt-2647964299": 'await response.json()',
    // EN: await JSON.stringify(response)
    "options.opt-1889829884": 'await JSON.stringify(response)',
  },
  // ── web1.p01.q01 (categorisation)
  // Prompt: Classify the following HTML elements as semantic or non-semantic.
  "web1.p01.q01": {
    // EN: <nav>, <main>, <header>, and <section> describe the meaning of their content, so they are semantic. <div> and <span> are generic containers without meaning, so they are non-semantic.
    "explanationDa": '<nav>, <main>, <header> og <section> beskriver betydningen af deres indhold og er derfor semantiske. <div> og <span> er generiske containere uden betydning og er derfor ikke-semantiske.',
    // EN: <div>
    "tiles.tile-div": '<div>',
    // EN: <nav>
    "tiles.tile-nav": '<nav>',
    // EN: <span>
    "tiles.tile-span": '<span>',
    // EN: <main>
    "tiles.tile-main": '<main>',
    // EN: <header>
    "tiles.tile-header": '<header>',
    // EN: <section>
    "tiles.tile-section": '<section>',
    // EN: Semantic
    "categories.category-semantic": 'Semantisk',
    // EN: Non-semantic
    "categories.category-non-semantic": 'Ikke-semantisk',
  },
  // ── web1.p01.q02 (matching)
  // Prompt: Match each HTML <a> element with what happens when it is clicked.
  "web1.p01.q02": {
    // EN: schedule.html is a relative URL to another page on the same website. A mailto: link opens the default email application. href="#registration" jumps to the element with that id on the same page. An absolute https: URL with target="_blank" opens a new browser tab.
    "explanationDa": 'Med sidens URL som base fører schedule.html til en anden side på samme websted, og href="#registration" fører til elementet med det id. Et mailto:-link bruger den konfigurerede mailhåndtering. target="_blank" beder browseren om at åbne linket i en ny fane eller et nyt vindue.',
    // EN: href="schedule.html"
    "fragments.frag-schedule": 'href="schedule.html"',
    // EN: href="mailto:info@webdevsummit.com"
    "fragments.frag-mailto": 'href="mailto:info@webdevsummit.com"',
    // EN: href="#registration"
    "fragments.frag-registration": 'href="#registration"',
    // EN: href="https://www.webdevsummit.com" target="_blank"
    "fragments.frag-external": 'href="https://www.webdevsummit.com" target="_blank"',
    // EN: Opens a new browser tab
    "targets.target-new-tab": 'Åbner en ny fane eller et nyt vindue',
    // EN: Navigates to a section on the same page
    "targets.target-section": 'Navigerer til en sektion på samme side',
    // EN: Opens the default email application
    "targets.target-email": 'Bruger den konfigurerede mailhåndtering',
    // EN: Navigates to another page on the same website
    "targets.target-page": 'Navigerer til en anden side på det samme websted',
  },
  // ── web1.p01.q03 (matrix)
  // Prompt: Classify the following statement as true or false.
  "web1.p01.q03": {
    // EN: "schedule.html" is relative to the current page, so A and D are true. A relative URL never needs the full server path, so B is false. An absolute URL always includes the protocol and full address, so C is true.
    "explanationDa": 'schedule.html er en relativ URL og behøver ikke begynde ved serverens rod. Browseren fortolker relative URL’er ud fra dokumentets base-URL, normalt sidens egen URL. En absolut web-URL indeholder selv et skema som https:.',
    // EN: The URL "schedule.html" is an example of a relative URL.
    "rows.row-a": 'URL\'en "schedule.html" er et eksempel på en relativ URL.',
    // EN: A relative URL must always include the full file path from the server root.
    "rows.row-b": 'En relativ URL skal altid indeholde den fulde filsti fra serverens rod.',
    // EN: An absolute URL includes the full web address including protocol.
    "rows.row-c": 'En absolut URL indeholder den fulde webadresse inklusive protokol.',
    // EN: A relative URL depends on the current page’s location.
    "rows.row-d": 'En relativ URL afhænger af dokumentets base-URL, som normalt er sidens egen URL.',
    // EN: true
    "columns.true": 'Sandt',
    // EN: false
    "columns.false": 'Falsk',
  },
  // ── web1.p01.q04 (code-completion)
  // Prompt: Arrange the HTML tags so that they are nested correctly. The text "Registration closes on 1 October." should be bold, italic, and underlined.
  //   | <p>
  //   |     {{open-1}}{{open-2}}{{open-3}}Registration closes on 1 October.{{close-1}}{{close-2}}{{close-3}}
  //   | </p>
  "web1.p01.q04": {
    // EN: The three opening tags may be nested in any order, but the closing tags must appear in the reverse order so each element closes before the elements that contain it. All six opening permutations are accepted.
    "explanationDa": 'De tre starttags kan indlejres i vilkårlig rækkefølge, men sluttaggene skal optræde i omvendt rækkefølge, så hvert element afsluttes, inden de elementer, der indeholder det, afsluttes. Alle seks permutationer af starttags accepteres.',
  },
  // ── web1.p01.q05 (code-completion)
  // Prompt: You have to add a table to the website with some information about the schedule. Complete the HTML code below by selecting and drag and drop the correct tags into the empty containers. The completed code should create a 2 × 2 table where text in the first row is bold and centered.
  //   | {{slot-01}}
  //   |     {{slot-02}}
  //   |         {{slot-03}}Time{{slot-04}}
  //   |         {{slot-05}}Event{{slot-06}}
  //   |     {{slot-07}}
  //   |     {{slot-08}}
  //   |         {{slot-09}}9:00 AM{{slot-10}}
  //   |         {{slot-11}}Welcome Reception{{slot-12}}
  //   |     {{slot-13}}
  //   | {{slot-14}}
  "web1.p01.q05": {
    // EN: A table opens with <table>, each row with <tr>, and each cell with <td>. Header cells use <th>, which renders bold and centered, matching the first row of the 2 × 2 schedule. Closing tags mirror the opening order, and the reused row, header, and data tags require token reuse.
    "explanationDa": 'En tabel åbnes med <table>, hver række med <tr> og hver celle med <td>. Overskriftsceller bruger <th>, som gengives med fed skrift og centreret, svarende til den første række i 2 × 2-skemaet. Sluttaggene spejler rækkefølgen af starttags, og de genbrugte række-, overskrifts- og datatags kræver token-genbrug.',
  },
  // ── web1.p02.q01 (single-select)
  // Prompt: The website is using external CSS. What is the advantage of external CSS?
  "web1.p02.q01": {
    // EN: External CSS lives in its own file and can be linked from every page of a site, so one stylesheet is reused across multiple pages. It does not override other styles by itself, it is not written inside the HTML, and it can target more than one element.
    "explanationDa": 'Ekstern CSS ligger i sin egen fil og kan linkes fra alle sider på et websted, så ét stylesheet genbruges på tværs af flere sider. Det tilsidesætter ikke andre styles af sig selv, det skrives ikke inde i HTML-koden, og det kan ramme mere end ét element.',
    // EN: It overrides all other styles.
    "options.opt-overrides": 'Det tilsidesætter alle andre styles.',
    // EN: It can be reused across multiple pages.
    "options.opt-reusable": 'Det kan genbruges på tværs af flere sider.',
    // EN: It must be written inside HTML.
    "options.opt-inside-html": 'Det skal skrives inde i HTML-koden.',
    // EN: It only affects one element.
    "options.opt-one-element": 'Det påvirker kun ét element.',
  },
  // ── web1.p02.q02 (matching)
  // Prompt: The website uses different CSS selectors. Match the selector with its specificity level.
  "web1.p02.q02": {
    // EN: Specificity rises from element selectors (div) through class selectors (.content) and id selectors (#awesomeProducts) to inline styles (style=""), so the four selectors map to lowest, medium, high, and highest specificity.
    "explanationDa": 'Blandt selektorerne stiger specificiteten fra div over .content til #awesomeProducts. style="" er en tom liste af inline-deklarationer, ikke en selektor. En deklaration i style-attributten har forrang for en deklaration med samme vigtighed i webstedets stilark.',
    // EN: div
    "fragments.frag-element": 'div',
    // EN: style=""
    "fragments.frag-inline": 'style=""',
    // EN: #awesomeProducts
    "fragments.frag-id": '#awesomeProducts',
    // EN: .content
    "fragments.frag-class": '.content',
    // EN: Lowest specificity
    "targets.target-lowest": 'Lavest specificitet',
    // EN: Medium specificity
    "targets.target-medium": 'Middel specificitet',
    // EN: High specificity
    "targets.target-high": 'Høj specificitet',
    // EN: Highest specificity
    "targets.target-highest": 'Højest specificitet',
  },
  // ── web1.p02.q03 (single-select)
  // Prompt: What color will the text inside the <p> elements be?
  "web1.p02.q03": {
    // EN: The paragraph inside #awesomeProducts carries the inline style color: red, and inline styles beat the p { color: blue } stylesheet rule. The paragraph inside #mission has no inline style, so the stylesheet rule applies and the text is blue.
    "explanationDa": 'Afsnittet inde i #awesomeProducts har inline-stylen color: red, og inline-styles slår stylesheet-reglen p { color: blue }. Afsnittet inde i #mission har ingen inline-style, så stylesheet-reglen gælder, og teksten er blå.',
    // EN: #awesomeProducts = black / #mission p = black
    "options.opt-black-black": '#awesomeProducts = sort / #mission p = sort',
    // EN: #awesomeProducts = blue / #mission p = blue
    "options.opt-blue-blue": '#awesomeProducts = blå / #mission p = blå',
    // EN: #awesomeProducts = red / #mission p = red
    "options.opt-red-red": '#awesomeProducts = rød / #mission p = rød',
    // EN: #awesomeProducts = red / #mission p = blue
    "options.opt-red-blue": '#awesomeProducts = rød / #mission p = blå',
    // EN: #awesomeProducts = red / #mission p = black
    "options.opt-red-black": '#awesomeProducts = rød / #mission p = sort',
  },
  // ── web1.p02.q04 (single-select)
  // Prompt: What is the total width of the <div> elements?
  "web1.p02.q04": {
    // EN: With box-sizing: content-box the div renders at 100px of content width plus 10px of padding on both sides and a 5px border on both sides: 100 + 20 + 20 = 130px.
    "explanationDa": 'Med box-sizing: content-box er indholdet 100 px bredt. Læg 10 px padding og 5 px kant til på hver side: 100 + 20 + 10 = 130 px.',
    // EN: 100px
    "options.opt-100px": '100px',
    // EN: 120px
    "options.opt-120px": '120px',
    // EN: 130px
    "options.opt-130px": '130px',
    // EN: 150px
    "options.opt-150px": '150px',
    // EN: 100% of the browser window width.
    "options.opt-window-width": '100% af browserens vinduesbredde.',
  },
};
