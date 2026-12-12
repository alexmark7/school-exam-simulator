import { poolBuilder } from '../builders';
import type { NotePool } from '../types';
import type { Question } from '../../../domain/types';

const noteId = 'web.js.22-dom';
const b = poolBuilder('web1', noteId, ['web1.dom-manipulation']);
const retire = (question: Question): Question => ({ ...question, retired: true });

export const pool: NotePool = {
  noteId,
  questions: [
    // Nodes and elements
    retire(b.single({
      slug: 'document-element',
      section: 'Nodes and elements',
      prompt: {
        en: 'Which property gives the <html> element of the document?',
        da: 'Hvilken egenskab giver dokumentets <html>-element?',
      },
      options: [
        { en: 'document.documentElement', da: 'document.documentElement' },
        { en: 'document.body', da: 'document.body' },
        { en: 'document.head', da: 'document.head' },
        { en: 'document.root', da: 'document.root' },
      ],
      answer: 0,
      explanation: {
        en: 'document.documentElement is the root <html> element. document.body is the body inside it, and document.root does not exist.',
        da: 'document.documentElement er rod-elementet <html>. document.body er body inde i det, og document.root findes ikke.',
      },
    })),
    b.single({
      slug: 'document-element-output',
      section: 'Nodes and elements',
      prompt: {
        en: 'The script runs after the page body has been parsed. What do the two console.log calls log, in order?',
        da: 'Scriptet kører, efter at sidens body er parset. Hvad logger de to console.log-kald, i rækkefølge?',
      },
      code: 'console.log(document.documentElement.tagName);\nconsole.log(document.body.tagName);',
      language: 'javascript',
      options: [
        { en: 'HTML\nBODY', da: 'HTML\nBODY' },
        { en: 'BODY\nHTML', da: 'BODY\nHTML' },
        { en: 'HTML\nHEAD', da: 'HTML\nHEAD' },
        { en: 'undefined\nBODY', da: 'undefined\nBODY' },
      ],
      answer: 0,
      explanation: {
        en: '`document.documentElement` is the root `<html>` element, so its `tagName` is `HTML`. `document.body` is the `<body>` element inside it, so its `tagName` is `BODY`. `HEAD` is a sibling of `body`, not the body itself.',
        da: '`document.documentElement` er rod-elementet `<html>`, så dets `tagName` er `HTML`. `document.body` er `<body>`-elementet inde i det, så dets `tagName` er `BODY`. `HEAD` er et søskende-element til `body`, ikke `body` selv.',
      },
    }),
    b.matrix({
      slug: 'node-tree-facts',
      section: 'Nodes and elements',
      prompt: {
        en: 'The markup is <p>Hello <strong>Alex</strong></p>. Is each statement true or false?',
        da: 'Markupen er <p>Hello <strong>Alex</strong></p>. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The paragraph is an element node.', da: 'Afsnittet er en elementnode.' }, 0],
        [{ en: 'The text "Hello " is a text node child of the paragraph.', da: 'Teksten "Hello " er en tekstnode, der er barn af afsnittet.' }, 0],
        [{ en: 'The strong element is a child of the paragraph.', da: 'strong-elementet er et barn af afsnittet.' }, 0],
        [{ en: 'Text nodes and comments are elements.', da: 'Tekstnoder og kommentarer er elementer.' }, 1],
      ],
      explanation: {
        en: 'The DOM tree contains several node types. Elements such as `p` and `strong` are element nodes, while text and comments are separate node types.',
        da: 'DOM-træet indeholder flere slags noder. Elementer som `p` og `strong` er elementnoder, mens tekst og kommentarer er andre nodetyper.',
      },
    }),

    // Selecting elements
    b.single({
      slug: 'queryselector-no-match',
      section: 'Selecting elements',
      prompt: {
        en: 'No element matches the selector. What does querySelector return?',
        da: 'Intet element matcher selektoren. Hvad returnerer querySelector?',
      },
      code: 'const banner = document.querySelector("#banner");',
      options: [
        { en: 'null', da: 'null' },
        { en: 'undefined', da: 'undefined' },
        { en: 'An empty array', da: 'Et tomt array' },
        { en: 'An empty NodeList', da: 'En tom NodeList' },
      ],
      answer: 0,
      explanation: {
        en: 'querySelector returns the first matching element, or null when nothing matches. querySelectorAll always returns a NodeList — never null — which is empty when nothing matches, and neither method returns undefined.',
        da: 'querySelector returnerer det første matchende element eller null, hvis intet matcher. querySelectorAll returnerer altid en NodeList — aldrig null — som er tom, hvis intet matcher, og ingen af metoderne returnerer undefined.',
      },
    }),
    b.multi({
      slug: 'queryselectorall-facts',
      section: 'Selecting elements',
      prompt: {
        en: 'Which statements about document.querySelectorAll(".card") are true? Select all that apply.',
        da: 'Hvilke udsagn om document.querySelectorAll(".card") er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'It returns a static NodeList.', da: 'Den returnerer en statisk NodeList.' },
        { en: 'The result can be empty.', da: 'Resultatet kan være tomt.' },
        { en: 'It does not automatically include cards added later.', da: 'Den medtager ikke automatisk elementer, der tilføjes senere.' },
        { en: 'It returns only the first matching card.', da: 'Den returnerer kun det første matchende element.' },
        { en: 'It accepts an id without a # prefix.', da: 'Den accepterer et id uden # foran.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'querySelectorAll uses a CSS selector and returns a static NodeList of all matches, which may be empty. It does not update when the page changes, and it returns every match rather than only the first. Because it takes a CSS selector, an id needs the # prefix.',
        da: 'querySelectorAll bruger en CSS-selektor og returnerer en statisk NodeList med alle match, som kan være tom. Den opdateres ikke, når siden ændres, og den returnerer alle match i stedet for kun det første. Fordi den tager en CSS-selektor, skal et id have # foran.',
      },
    }),
    b.typed({
      slug: 'select-title-by-id',
      section: 'Selecting elements',
      prompt: {
        en: 'Complete the line that selects the element with id "title" and stores it in title. Use a method on document.',
        da: 'Fuldfør linjen, der vælger elementet med id "title" og gemmer det i title. Brug en metode på document.',
      },
      code: 'const title = {{answer}};',
      expected: 'document.querySelector("#title")',
      alternatives: [
        'document.getElementById("title")',
        "document.querySelector('#title')",
        "document.getElementById('title')",
      ],
      codeCheck:
        'const titleElement = { id: "title", textContent: "Waiting" };\nconst document = {\n  querySelector: (selector) => selector === "#title" ? titleElement : null,\n  getElementById: (id) => id === "title" ? titleElement : null,\n};\nconst title = {{answer}};\nif (title !== titleElement) throw new Error("wrong element");\nif (title.textContent !== "Waiting") throw new Error("element lost");',
      explanation: {
        en: 'querySelector("#title") and getElementById("title") both select by id. querySelector needs the # prefix because it takes a CSS selector.',
        da: 'querySelector("#title") og getElementById("title") vælger begge efter id. querySelector kræver # foran, fordi den tager en CSS-selektor.',
      },
    }),
    b.bug({
      slug: 'getelementbyid-with-hash',
      section: 'Selecting elements',
      prompt: {
        en: 'The paragraph has id "title". The code throws a TypeError. Mark the line that passes an id with a leading #.',
        da: 'Afsnittet har id "title". Koden kaster en TypeError. Markér linjen, der sender et id med et indledende #.',
      },
      code: 'const title = document.getElementById("#title");\ntitle.textContent = "Details";',
      line: 1,
      explanation: {
        en: 'getElementById takes the bare id "title", without #. With "#title" it finds nothing, returns null, and line 2 fails when it tries to write textContent on null.',
        da: 'getElementById tager det rene id "title" uden #. Med "#title" finder den intet, returnerer null, og linje 2 fejler, når den forsøger at skrive textContent på null.',
      },
    }),

    // Text and HTML
    b.output({
      slug: 'textcontent-literal-markup',
      section: 'Text and HTML',
      code: 'const message = document.createElement("p");\nmessage.textContent = "<strong>Hello</strong>";\nconsole.log(message.textContent);',
      options: ['<strong>Hello</strong>', 'Hello', 'Hello</strong>', '<p><strong>Hello</strong></p>'],
      answer: 0,
      run: 'const document = { createElement: () => ({ textContent: "" }) };\nconst message = document.createElement("p");\nmessage.textContent = "<strong>Hello</strong>";\nconsole.log(message.textContent);',
      explanation: {
        en: 'textContent inserts text, so the angle brackets are kept as literal characters and no strong element is created.',
        da: 'textContent indsætter tekst, så vinkelparenteserne bevares som almindelige tegn, og der oprettes ikke noget strong-element.',
      },
    }),
    retire(b.single({
      slug: 'innerhtml-parses-markup',
      section: 'Text and HTML',
      prompt: {
        en: 'Which property parses its string as HTML and replaces the element’s contents with the resulting elements?',
        da: 'Hvilken egenskab parser sin streng som HTML og erstatter elementets indhold med de resulterende elementer?',
      },
      options: [
        { en: 'innerHTML', da: 'innerHTML' },
        { en: 'textContent', da: 'textContent' },
        { en: 'innerText', da: 'innerText' },
        { en: 'value', da: 'value' },
      ],
      answer: 0,
      explanation: {
        en: 'innerHTML parses markup. textContent and innerText insert text, and value belongs to form controls.',
        da: 'innerHTML parser markup. textContent og innerText indsætter tekst, og value hører til formularfelter.',
      },
    })),
    b.single({
      slug: 'innerhtml-parsed-output',
      section: 'Text and HTML',
      prompt: {
        en: 'What do the two console.log calls log, in order?',
        da: 'Hvad logger de to console.log-kald, i rækkefølge?',
      },
      code: 'const box = document.createElement("div");\nbox.innerHTML = "<strong>Hello</strong>";\n\nconsole.log(box.children.length);\nconsole.log(box.textContent);',
      language: 'javascript',
      options: [
        { en: '1\nHello', da: '1\nHello' },
        { en: '0\n<strong>Hello</strong>', da: '0\n<strong>Hello</strong>' },
        { en: '1\n<strong>Hello</strong>', da: '1\n<strong>Hello</strong>' },
        { en: '2\nHello', da: '2\nHello' },
      ],
      answer: 0,
      explanation: {
        en: 'innerHTML parses the string as HTML, so the div gets one strong element child; children.length is 1. textContent returns the text without markup, so the second log is Hello, not the tags.',
        da: 'innerHTML parser strengen som HTML, så div-elementet får ét strong-underelement; children.length er 1. textContent returnerer teksten uden markup, så den anden log er Hello, ikke taggene.',
      },
    }),
    b.single({
      slug: 'untrusted-text-property',
      section: 'Text and HTML',
      prompt: {
        en: 'A comment from an API should be shown on the page. Which approach is safe and appropriate?',
        da: 'En kommentar fra en API skal vises på siden. Hvilken fremgangsmåde er sikker og passende?',
      },
      options: [
        { en: 'Set textContent to the comment text.', da: 'Sæt textContent til kommentarens tekst.' },
        { en: 'Set innerHTML to the comment text.', da: 'Sæt innerHTML til kommentarens tekst.' },
        { en: 'Insert the comment into an HTML string and assign it to innerHTML.', da: 'Indsæt kommentaren i en HTML-streng, og tildel den til innerHTML.' },
        { en: 'Set innerText to an HTML string built from the comment.', da: 'Sæt innerText til en HTML-streng bygget af kommentaren.' },
      ],
      answer: 0,
      explanation: {
        en: 'Untrusted text must go through textContent so any tags are displayed as text. innerHTML would parse attacker-controlled markup.',
        da: 'Utroværdig tekst skal gennem textContent, så eventuelle tags vises som tekst. innerHTML ville parse markup, som angriberen kontrollerer.',
      },
    }),
    b.single({
      slug: 'innertext-depends-on-layout',
      section: 'Text and HTML',
      prompt: {
        en: 'A script needs the plain text of an element in a simple, predictable update. Why is `textContent` usually preferred over `innerText`?',
        da: 'Et script skal bruge den rene tekst i et element i en enkel og forudsigelig opdatering. Hvorfor foretrækkes `textContent` normalt frem for `innerText`?',
      },
      options: [
        { en: 'innerText reflects rendered text and can depend on layout.', da: 'innerText afspejler den gengivne tekst og kan afhænge af layout.' },
        { en: 'innerText parses HTML, while textContent does not.', da: 'innerText parser HTML, mens textContent ikke gør.' },
        { en: 'textContent returns a NodeList of text nodes.', da: 'textContent returnerer en NodeList af tekstnoder.' },
        { en: 'innerText can only be read, never assigned.', da: 'innerText kan kun læses, aldrig tildeles.' },
      ],
      answer: 0,
      explanation: {
        en: '`innerText` is concerned with rendered text and layout, so it is less predictable. `textContent` gives the text content directly and is usually the right choice for updates.',
        da: '`innerText` handler om gengivet tekst og layout og er derfor mindre forudsigelig. `textContent` giver tekstindholdet direkte og er normalt det rigtige valg ved opdateringer.',
      },
    }),

    // Attributes and properties
    b.single({
      slug: 'input-value-versus-attribute',
      section: 'Attributes and properties',
      prompt: {
        en: 'The markup is <input id="name" value="Alex">. The user then types Sam. What do the property and the attribute hold?',
        da: 'Markupen er <input id="name" value="Alex">. Brugeren skriver derefter Sam. Hvad indeholder egenskaben og attributten?',
      },
      options: [
        { en: 'input.value is "Sam", and getAttribute("value") is "Alex".', da: 'input.value er "Sam", og getAttribute("value") er "Alex".' },
        { en: 'Both are "Sam".', da: 'Begge er "Sam".' },
        { en: 'Both are "Alex".', da: 'Begge er "Alex".' },
        { en: 'input.value is "Alex", and getAttribute("value") is "Sam".', da: 'input.value er "Alex", og getAttribute("value") er "Sam".' },
      ],
      answer: 0,
      explanation: {
        en: '`.value` reads the current state, which the user changed to `Sam`. The `value` attribute still represents the initial/default value `Alex`.',
        da: '`.value` læser den aktuelle tilstand, som brugeren ændrede til `Sam`. Attributten `value` repræsenterer stadig den oprindelige/standardværdi `Alex`.',
      },
    }),
    b.typed({
      slug: 'set-href-attribute',
      section: 'Attributes and properties',
      prompt: {
        en: 'Write the statement that sets the href attribute of link to "/details". Use setAttribute.',
        da: 'Skriv sætningen, der sætter href-attributten på link til "/details". Brug setAttribute.',
      },
      code: '{{answer}}\nconsole.log(link.getAttribute("href"));',
      expected: 'link.setAttribute("href", "/details");',
      alternatives: ["link.setAttribute('href', '/details');", 'link.setAttribute("href", "/details")', "link.setAttribute('href', '/details')"],
      codeCheck:
        'const attributes = {};\nconst link = {\n  setAttribute: (name, value) => { attributes[name] = value; },\n  getAttribute: (name) => attributes[name] ?? null,\n};\n{{answer}}\nif (attributes.href !== "/details") throw new Error("href attribute not set");',
      explanation: {
        en: 'Both `link.setAttribute("href", "/details")` and `link.href = "/details"` write the attribute value `/details`. Reading `link.href` resolves it to an absolute URL, while `link.getAttribute("href")` returns `/details`.',
        da: 'Både `link.setAttribute("href", "/details")` og `link.href = "/details"` skriver attributværdien `/details`. Når du læser `link.href`, får du en absolut URL. `link.getAttribute("href")` returnerer `/details`.',
      },
    }),
    b.matrix({
      slug: 'attribute-versus-property',
      section: 'Attributes and properties',
      prompt: {
        en: 'Is each statement about attributes and properties true or false?',
        da: 'Er hvert udsagn om attributter og egenskaber sandt eller falsk?',
      },
      rows: [
        [{ en: 'Attributes describe markup.', da: 'Attributter beskriver markup.' }, 0],
        [{ en: 'DOM properties expose current state.', da: 'DOM-egenskaber viser den aktuelle tilstand.' }, 0],
        [{ en: 'setAttribute changes an attribute.', da: 'setAttribute ændrer en attribut.' }, 0],
        [{ en: 'Typing in an input updates its value attribute automatically.', da: 'Når man skriver i et inputfelt, opdateres dets value-attribut automatisk.' }, 1],
      ],
      explanation: {
        en: 'Attributes and properties are related but not the same. Typing changes the .value property, while the value attribute keeps the initial value.',
        da: 'Attributter og egenskaber hænger sammen, men er ikke det samme. Når man skriver, ændres .value-egenskaben, mens value-attributten beholder den oprindelige værdi.',
      },
    }),

    // Classes and styles
    b.typed({
      slug: 'add-visible-class',
      section: 'Classes and styles',
      prompt: {
        en: 'Write the statement that adds the class "visible" to card using classList.',
        da: 'Skriv sætningen, der tilføjer klassen "visible" til card ved hjælp af classList.',
      },
      code: '{{answer}}',
      expected: 'card.classList.add("visible");',
      alternatives: ["card.classList.add('visible');", 'card.classList.add("visible")', "card.classList.add('visible')"],
      codeCheck:
        'const added = [];\nconst card = { classList: { add: (...names) => added.push(...names) } };\n{{answer}}\nif (added.length !== 1 || added[0] !== "visible") throw new Error("class not added");',
      explanation: {
        en: 'classList.add adds the class without touching the other classes. Setting className would replace the whole class list.',
        da: 'classList.add tilføjer klassen uden at røre de andre klasser. At sætte className ville erstatte hele klasselisten.',
      },
    }),
    b.single({
      slug: 'toggle-return-value',
      section: 'Classes and styles',
      prompt: {
        en: 'Assume `panel` is an existing element. It does not have the class `"selected"` at first. What do the two `console.log` statements print, in order?',
        da: 'Antag, at `panel` er et eksisterende element. Det har først ikke klassen `"selected"`. Hvad udskriver de to `console.log`-kald, i rækkefølge?',
      },
      code: 'panel.classList.toggle("selected");\nconsole.log(panel.classList.contains("selected"));\npanel.classList.toggle("selected");\nconsole.log(panel.classList.contains("selected"));',
      options: [
        { en: 'true, then false', da: 'true og derefter false' },
        { en: 'false, then true', da: 'false og derefter true' },
        { en: 'true, then true', da: 'true og derefter true' },
        { en: 'false, then false', da: 'false og derefter false' },
      ],
      answer: 0,
      explanation: {
        en: 'The first toggle adds the missing class, the second removes it. A second contains() therefore reports false.',
        da: 'Den første toggle tilføjer den manglende klasse, den anden fjerner den. Et andet contains()-kald rapporterer derfor false.',
      },
    }),
    b.single({
      slug: 'inline-style-versus-computed',
      section: 'Classes and styles',
      prompt: {
        en: 'Assume `panel` is an existing element and the stylesheet is loaded. A stylesheet sets a background colour, and the code has not set an inline style. Which call reads the colour that the cascade actually applied?',
        da: 'Antag, at `panel` er et eksisterende element, og at stylesheetet er indlæst. Et stylesheet sætter en baggrundsfarve, og koden har ikke sat en inline style. Hvilket kald læser den farve, som cascaden faktisk anvendte?',
      },
      options: [
        { en: 'getComputedStyle(panel).backgroundColor', da: 'getComputedStyle(panel).backgroundColor' },
        { en: 'panel.style.backgroundColor', da: 'panel.style.backgroundColor' },
        { en: 'panel.classList.contains("background")', da: 'panel.classList.contains("background")' },
        { en: 'panel.getAttribute("background")', da: 'panel.getAttribute("background")' },
      ],
      answer: 0,
      explanation: {
        en: 'getComputedStyle reads the styles after the cascade. panel.style contains only inline styles, so it would be empty here.',
        da: 'getComputedStyle læser stilarterne efter cascaden. panel.style indeholder kun inline-stile, så den ville være tom her.',
      },
    }),

    // Creating and removing elements
    b.output({
      slug: 'prepend-and-append-order',
      section: 'Creating and removing elements',
      code: 'const list = document.createElement("ul");\nconst book = document.createElement("li");\nbook.textContent = "Book";\nconst pen = document.createElement("li");\npen.textContent = "Pen";\nlist.append(book);\nlist.prepend(pen);\nconsole.log(list.textContent);',
      options: ['PenBook', 'BookPen', 'Pen,Book', 'Book'],
      answer: 0,
      run: 'const document = { createElement: () => ({ textContent: "", children: [], append(child) { this.children.push(child); }, prepend(child) { this.children.unshift(child); } }) };\nconst list = document.createElement("ul");\nconst book = document.createElement("li");\nbook.textContent = "Book";\nconst pen = document.createElement("li");\npen.textContent = "Pen";\nlist.append(book);\nlist.prepend(pen);\nconsole.log(list.children.map((child) => child.textContent).join(""));',
      explanation: {
        en: '`append` adds `book` at the end, and `prepend` puts `pen` before it. The list text is therefore `Pen` followed by `Book`, with no separator.',
        da: '`append` tilføjer `book` sidst, og `prepend` sætter `pen` foran. Listens tekst er derfor `Pen` efterfulgt af `Book` uden separator.',
      },
    }),
    b.bug({
      slug: 'append-moves-instead-of-copy',
      section: 'Creating and removing elements',
      prompt: {
        en: '`item` is an existing element in the first list, and `secondList` is an existing list. The code should add a copy of `item` to `secondList`, but `item` disappears from the first list. Mark the line that should create a copy instead of reusing the same node.',
        da: '`item` er et eksisterende element i den første liste, og `secondList` er en eksisterende liste. Koden skal tilføje en kopi af `item` til `secondList`, men `item` forsvinder fra den første liste. Markér linjen, der skulle oprette en kopi i stedet for at genbruge den samme node.',
      },
      code: 'const copy = item;\nsecondList.append(copy);',
      line: 1,
      explanation: {
        en: 'Line 1 copies only the reference, and appending an existing node moves it. Use item.cloneNode(true) to create a real copy of the subtree.',
        da: 'Linje 1 kopierer kun referencen, og tilføjelse af en eksisterende node flytter den. Brug item.cloneNode(true) for at oprette en rigtig kopi af undertræet.',
      },
    }),
    b.single({
      slug: 'clonenode-listeners',
      section: 'Creating and removing elements',
      prompt: {
        en: 'A button has a click listener added with `addEventListener`. The code clones it with `cloneNode(true)`. What does the clone have?',
        da: 'En knap har en click-listener tilføjet med `addEventListener`. Koden kloner den med `cloneNode(true)`. Hvad har klonen?',
      },
      options: [
        { en: 'The same markup subtree, but not the listener', da: 'Det samme markup-undertræ, men ikke listeneren' },
        { en: 'The same markup subtree and the same listener', da: 'Det samme markup-undertræ og den samme listener' },
        { en: 'Only an empty element, because true is invalid', da: 'Kun et tomt element, fordi true er ugyldigt' },
        { en: 'A reference to the original button', da: 'En reference til den oprindelige knap' },
      ],
      answer: 0,
      explanation: {
        en: '`cloneNode(true)` copies the element and its descendants, but listeners registered with `addEventListener` are not copied.',
        da: '`cloneNode(true)` kopierer elementet og dets efterkommere, men lyttere tilføjet med `addEventListener` kopieres ikke.',
      },
    }),
    b.match({
      slug: 'insertion-methods',
      section: 'Creating and removing elements',
      prompt: {
        en: 'Match each method with where it puts the element.',
        da: 'Match hver metode med, hvor den placerer elementet.',
      },
      pairs: [
        [{ code: 'parent.append(child)' }, { en: 'As the last child', da: 'Som det sidste barn' }],
        [{ code: 'parent.prepend(child)' }, { en: 'As the first child', da: 'Som det første barn' }],
        [{ code: 'element.before(other)' }, { en: 'As the previous sibling', da: 'Som det foregående søskende' }],
        [{ code: 'element.after(other)' }, { en: 'As the next sibling', da: 'Som det næste søskende' }],
        [{ code: 'element.remove()' }, { en: 'Removes the element from the tree', da: 'Fjerner elementet fra træet' }],
      ],
      explanation: {
        en: 'append and prepend work inside a parent, before and after work between siblings, and remove takes the element out of the tree.',
        da: 'append og prepend arbejder inde i en forælder, before og after arbejder mellem søskende, og remove tager elementet ud af træet.',
      },
    }),

    // Traversal
    b.match({
      slug: 'traversal-properties',
      section: 'Traversal',
      prompt: {
        en: 'Match each traversal property or method with its meaning.',
        da: 'Match hver egenskab eller metode til at bevæge sig i DOM-træet med dens betydning.',
      },
      pairs: [
        [{ code: 'element.parentElement' }, { en: 'The parent element, or null', da: 'Forældreelementet eller null' }],
        [{ code: 'element.children' }, { en: 'A live collection of child elements', da: 'En live-samling af barnelementer' }],
        [{ code: 'element.childNodes' }, { en: 'A live collection including text and comments', da: 'En live-samling med tekst og kommentarer' }],
        [{ code: 'element.nextElementSibling' }, { en: 'The following sibling element, or null', da: 'Det følgende søskende-element eller null' }],
        [{ code: 'element.closest(selector)' }, { en: 'The nearest matching element, including itself', da: 'Det nærmeste matchende element, inklusive sig selv' }],
      ],
      explanation: {
        en: 'parentElement returns the parent element or null; children is a live collection of child elements; childNodes is a live collection including text and comment nodes; nextElementSibling returns the following sibling element or null; closest checks the element itself first and then walks up to the nearest matching ancestor.',
        da: 'parentElement returnerer forældreelementet eller null; children er en live-samling af barnelementer; childNodes er en live-samling med tekst- og kommentarnoder; nextElementSibling returnerer det følgende søskende-element eller null; closest undersøger først elementet selv og går derefter op til den nærmeste matchende forfader.',
      },
    }),
    { ...b.single({
      slug: 'closest-on-a-button',
      section: 'Traversal',
      prompt: {
        en: 'A click happens on the button. What does the call return?',
        da: 'Et klik sker på knappen. Hvad returnerer kaldet?',
      },
      code: '<div class="card">\n    <button class="delete">Delete</button>\n</div>\n\n// In the click handler:\nconst card = event.target.closest(".card");',
      options: [
        { en: 'The div with class card', da: 'Div-elementet med klassen card' },
        { en: 'The button', da: 'Knappen' },
        { en: 'null, because the button is not a card', da: 'null, fordi knappen ikke er et card' },
        { en: 'The document', da: 'Dokumentet' },
      ],
      answer: 0,
      explanation: {
        en: 'closest starts at the element itself and walks up until it finds a match. The button is not a card, but its parent div is.',
        da: 'closest starter ved elementet selv og går op, indtil den finder et match. Knappen er ikke et card, men dens forælder-div er.',
      },
    }), retired: true },
    b.single({
      slug: 'closest-on-a-button-in-handler',
      section: 'Traversal',
      prompt: {
        en: 'When the user clicks Delete, which element does `closest(".card")` return?',
        da: 'Når brugeren klikker på Delete, hvilket element returnerer `closest(".card")`?',
      },
      language: 'html',
      code: `<div class="card">
    <button class="delete">Delete</button>
</div>

<script>
    const button = document.querySelector(".delete");
    button.addEventListener("click", (event) => {
        const card = event.target.closest(".card");
    });
</script>`,
      options: [
        { en: 'The div with class card', da: 'Div-elementet med klassen card' },
        { en: 'The button', da: 'Knappen' },
        { en: 'null, because the button is not a card', da: 'null, fordi knappen ikke er et card' },
        { en: 'The document', da: 'Dokumentet' },
      ],
      answer: 0,
      explanation: {
        en: '`closest()` tests the clicked button first and then its ancestors. The parent `div` is the first element with the `card` class.',
        da: '`closest()` undersøger først den knap, der blev klikket på, og derefter dens forfædre. Det omgivende `div`-element er det første med klassen `card`.',
      },
    }),
    b.single({
      slug: 'children-versus-childnodes',
      section: 'Traversal',
      prompt: {
        en: 'An element contains two child elements and whitespace text between them. Which statement is correct?',
        da: 'Et element indeholder to barnelementer og mellemrumstekst imellem dem. Hvilket udsagn er korrekt?',
      },
      options: [
        { en: 'children has two entries; childNodes also includes the text nodes.', da: 'children har to poster; childNodes inkluderer også tekstnoderne.' },
        { en: 'children and childNodes both have exactly two entries.', da: 'children og childNodes har begge præcis to poster.' },
        { en: 'childNodes has two entries; children includes the text nodes.', da: 'childNodes har to poster; children inkluderer tekstnoderne.' },
        { en: 'Both collections ignore whitespace but keep comments.', da: 'Begge samlinger ignorerer mellemrum men beholder kommentarer.' },
      ],
      answer: 0,
      explanation: {
        en: 'children is a live collection of child elements only. childNodes is a live collection of all child nodes, so text and comments count too.',
        da: 'children er en live-samling med kun barnelementer. childNodes er en live-samling med alle børnenoder, så tekst og kommentarer tæller også med.',
      },
    }),

    // Script timing
    b.single({
      slug: 'script-in-head-too-early',
      section: 'Script timing',
      prompt: {
        en: 'A classic external script is loaded with `<script src="page.js">` in `<head>`. It runs before the paragraph exists, so `querySelector()` returns `null`. Which change fixes the timing?',
        da: 'Et klassisk eksternt script indlæses med `<script src="page.js">` i `<head>`. Det kører, før afsnittet findes, så `querySelector()` returnerer `null`. Hvilken ændring retter tidspunktet?',
      },
      options: [
        { en: 'Load the script with defer, or move it after the paragraph.', da: 'Indlæs scriptet med defer, eller flyt det efter afsnittet.' },
        { en: 'Call querySelector twice so the second call finds the element.', da: 'Kald querySelector to gange, så det andet kald finder elementet.' },
        { en: 'Use querySelectorAll instead of querySelector.', da: 'Brug querySelectorAll i stedet for querySelector.' },
        { en: 'Add a # prefix to the id selector.', da: 'Tilføj et # foran id-selektoren.' },
      ],
      answer: 0,
      explanation: {
        en: 'With `defer`, the browser runs this external script after parsing the HTML. Putting the script after the paragraph also works because the browser has already created the element.',
        da: 'Med `defer` kører browseren det eksterne script efter at have læst HTML-koden. Det virker også at sætte scriptet efter afsnittet, fordi browseren da allerede har oprettet elementet.',
      },
    }),
    b.matrix({
      slug: 'script-placement-works',
      section: 'Script timing',
      prompt: {
        en: 'Compare these different page setups. Assume scripts are inserted by the HTML parser without async. Does the query run late enough to find the element?',
        da: 'Sammenlign de forskellige sideopsætninger. Antag, at HTML-fortolkeren indsætter scripts uden async. Kører søgningen sent nok til at finde elementet?',
      },
      rows: [
        [{ en: 'An external script in <head> with defer', da: 'Et eksternt script i <head> med defer' }, 0],
        [{ en: 'A module script', da: 'Et module-script' }, 0],
        [{ en: 'A script placed after the markup', da: 'Et script placeret efter markupen' }, 0],
        [{ en: 'A plain inline script in <head> without defer', da: 'Et almindeligt inline-script i <head> uden defer' }, 1],
        [{ en: 'Code inside a DOMContentLoaded listener', da: 'Kode inde i en DOMContentLoaded-listener' }, 0],
      ],
      columns: [
        { en: 'Finds the element', da: 'Finder elementet' },
        { en: 'Runs too early', da: 'Kører for tidligt' },
      ],
      explanation: {
        en: '`defer`, module scripts, a position after the markup and `DOMContentLoaded` all wait until the element exists. A plain script in `head` runs immediately.',
        da: '`defer`, module-scripts, en placering efter markupen og `DOMContentLoaded` venter alle, indtil elementet findes. Et almindeligt script i `head` kører med det samme.',
      },
    }),
    b.single({
      slug: 'null-has-two-causes',
      section: 'Script timing',
      prompt: {
        en: '`querySelector(".card")` returns `null`. Which two explanations should be checked?',
        da: '`querySelector(".card")` returnerer `null`. Hvilke to forklaringer skal undersøges?',
      },
      options: [
        { en: 'The selector is wrong, or the code ran before the element was parsed.', da: 'Selektoren er forkert, eller koden kørte før elementet blev parset.' },
        { en: 'The selector is wrong, or the element has no id.', da: 'Selektoren er forkert, eller elementet har intet id.' },
        { en: 'The page has too many cards, or the browser is offline.', da: 'Siden har for mange card-elementer, eller browseren er offline.' },
        { en: 'The element is hidden, or the CSS file failed to load.', da: 'Elementet er skjult, eller CSS-filen blev ikke indlæst.' },
      ],
      answer: 0,
      explanation: {
        en: 'A `null` result can mean a wrong selector or code that ran too early. Check the selector and the script’s timing before changing anything else.',
        da: 'Et `null`-resultat kan betyde en forkert selektor eller kode, der kørte for tidligt. Kontrollér selektoren og hvornår scriptet kører, før noget andet ændres.',
      },
    }),
    b.typed({
      slug: 'add-defer',
      section: 'Script timing',
      prompt: {
        en: 'Enter the bare attribute name that makes this external classic script run after the browser finishes parsing the HTML.',
        da: 'Skriv kun navnet på attributten, der får dette klassiske eksterne script til at køre, når browseren har fortolket hele HTML-dokumentet.',
      },
      code: '<script {{answer}} src="app.js"></script>',
      expected: 'defer',
      alternatives: ['defer=""'],
      language: 'html',
      explanation: {
        en: 'The `defer` attribute tells the browser to download the script and run it after parsing, before `DOMContentLoaded`. A module script has similar timing.',
        da: 'Attributten `defer` fortæller browseren at hente scriptet og køre det efter parsing, før `DOMContentLoaded`. Et module-script kører på samme måde.',
      },
    }),
  ],
};
