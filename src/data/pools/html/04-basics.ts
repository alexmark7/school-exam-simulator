import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.04-basics';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Elements and tags
    { ...b.single({
      slug: 'html-describes-structure',
      section: 'Elements and tags',
      prompt: {
        en: 'What does HTML describe on a web page?',
        da: 'Hvad beskriver HTML på en webside?',
      },
      options: [
        { en: 'The structure and meaning of the content', da: 'Indholdets struktur og betydning' },
        { en: 'The colours, spacing, and visual appearance', da: 'Farver, afstande og det visuelle udseende' },
        { en: 'The behaviour that runs in the browser', da: 'Den adfærd, der kører i browseren' },
        { en: 'The addresses that DNS looks up', da: 'De adresser, som DNS slår op' },
      ],
      answer: 0,
      explanation: {
        en: 'HTML describes structure and meaning with elements. CSS controls appearance, and JavaScript can add behaviour.',
        da: 'HTML beskriver struktur og betydning med elementer. CSS styrer udseendet, og JavaScript kan tilføje adfærd.',
      },
    }), retired: true },
    b.single({
      slug: 'html-describes-structure.v2',
      section: 'Elements and tags',
      prompt: {
        en: 'Both versions can be styled to look identical. What does Version B lose?',
        da: 'Begge versioner kan styles, så de ser ens ud. Hvad mister Version B?',
      },
      code: '<!-- Version A -->\n<h2>Opening hours</h2>\n<p>The <strong>library</strong> opens at 9.</p>\n\n<!-- Version B -->\n<p><strong>Opening hours</strong></p>\n<p>The <strong>library</strong> opens at 9.</p>',
      language: 'html',
      options: [
        { en: 'The heading’s structural and semantic role', da: 'Overskriftens strukturelle og semantiske rolle' },
        { en: 'The ability to make “Opening hours” bold', da: 'Muligheden for at gøre “Opening hours” fed' },
        { en: 'The paragraph’s line break', da: 'Afbrydelsen mellem afsnittene' },
        { en: 'The page’s DNS name', da: 'Sidens DNS-navn' },
      ],
      answer: 0,
      explanation: {
        en: 'Version A uses h2, so tools and assistive technology receive a level-2 heading. Version B only looks like a heading; it is a paragraph with bold text, so the document structure and meaning are lost.',
        da: 'Version A bruger h2, så værktøjer og hjælpeteknologi får en overskrift på niveau 2. Version B ser kun ud som en overskrift; den er et afsnit med fed tekst, så dokumentets struktur og betydning går tabt.',
      },
    }),
    b.match({
      slug: 'element-parts',
      section: 'Elements and tags',
      prompt: {
        en: 'Match each part of the snippet `<p class="intro">Hello, web!</p>` to its name.',
        da: 'Match hver del af snippet `<p class="intro">Hello, web!</p>` med dens navn.',
      },
      pairs: [
        [{ code: '<p class="intro">' }, { en: 'Opening tag', da: 'Åbningstag' }],
        [{ code: 'class="intro"' }, { en: 'Attribute', da: 'Attribut' }],
        [{ code: 'Hello, web!' }, { en: 'Text content', da: 'Tekstindhold' }],
        [{ code: '</p>' }, { en: 'Closing tag', da: 'Lukketag' }],
      ],
      explanation: {
        en: 'The opening tag starts the element, the attribute supplies extra information, the text is the content, and the closing tag ends the element. Together they form the element.',
        da: 'Åbningstagget starter elementet, attributten giver ekstra oplysninger, teksten er indholdet, og lukketagget afslutter elementet. Sammen udgør de elementet.',
      },
    }),
    { ...b.matrix({
      slug: 'element-statements',
      section: 'Elements and tags',
      prompt: {
        en: 'Is each statement about elements and tags true or false?',
        da: 'Er hvert udsagn om elementer og tags sandt eller falsk?',
      },
      rows: [
        [{ en: 'HTML tag names are case-sensitive.', da: 'HTML-tagnavne skelner mellem store og små bogstaver.' }, 1],
        [{ en: 'Lowercase tag names are the convention in HTML.', da: 'Små bogstaver i tagnavne er konventionen i HTML.' }, 0],
        [{ en: 'An element consists of its tags and their content.', da: 'Et element består af dets tags og deres indhold.' }, 0],
        [{ en: 'class="intro" is the text content of the paragraph.', da: 'class="intro" er p-elementets tekstindhold.' }, 1],
        [{ en: 'HTML is a programming language.', da: 'HTML er et programmeringssprog.' }, 1],
      ],
      explanation: {
        en: 'HTML tag names are case-insensitive; lowercase is conventional. In a paragraph, the tags enclose the content, and class="intro" is an attribute on the opening tag. HTML is a markup language.',
        da: 'HTML-tagnavne skelner ikke mellem store og små bogstaver; små bogstaver er konventionen. Et p-elements tags omslutter indholdet, og class="intro" er en attribut i åbningstagget. HTML er et opmærkningssprog.',
      },
    }), retired: true },
    b.matrix({
      slug: 'element-statements.v2',
      section: 'Elements and tags',
      prompt: {
        en: 'The page contains `<p class="intro">Hello, <strong>web</strong>!</p>`. For each statement, choose True or False.',
        da: 'Siden indeholder `<p class="intro">Hello, <strong>web</strong>!</p>`. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'HTML tag names are case-sensitive.', da: 'HTML-tagnavne skelner mellem store og små bogstaver.' }, 1],
        [{ en: 'Lowercase tag names are the convention in HTML.', da: 'Små bogstaver i tagnavne er konventionen i HTML.' }, 0],
        [{ en: 'An element consists of its tags and their content.', da: 'Et element består af dets tags og deres indhold.' }, 0],
        [{ en: 'class="intro" is the text content of the paragraph.', da: 'class="intro" er p-elementets tekstindhold.' }, 1],
        [{ en: 'HTML is a programming language.', da: 'HTML er et programmeringssprog.' }, 1],
      ],
      explanation: {
        en: 'In the snippet, p and strong are elements built from opening tags, content and closing tags. class="intro" is an attribute on p, not its text. Tag names are case-insensitive, lowercase is conventional, and HTML is a markup language.',
        da: 'I snippet er p og strong elementer bygget af åbningstag, indhold og lukketag. class="intro" er en attribut på p, ikke dens tekst. Tagnavne skelner ikke mellem store og små bogstaver, små bogstaver er konventionen, og HTML er et opmærkningssprog.',
      },
    }),
    b.single({
      slug: 'strong-semantics',
      section: 'Elements and tags',
      prompt: {
        en: 'What does the strong element mark in this paragraph?',
        da: 'Hvad markerer strong-elementet i dette afsnit?',
      },
      code: '<p>The water is <strong>very hot</strong>.</p>',
      language: 'html',
      options: [
        { en: 'Important text, normally shown in bold', da: 'Vigtig tekst, som normalt vises med fed' },
        { en: 'A link to another page', da: 'Et link til en anden side' },
        { en: 'Text that the browser must not display', da: 'Tekst som browseren ikke må vise' },
        { en: 'A line break before the next word', da: 'Et linjeskift før det næste ord' },
      ],
      answer: 0,
      explanation: {
        en: 'strong marks important text and is normally displayed in bold. It is not a link, hidden text, or a line break.',
        da: 'strong markerer vigtig tekst og vises normalt med fed. Det er ikke et link, skjult tekst eller et linjeskift.',
      },
    }),
    b.single({
      slug: 'tag-name-case',
      section: 'Elements and tags',
      prompt: {
        en: 'A colleague writes <P>Hello</P> instead of <p>Hello</p>. How does the browser treat the tag names?',
        da: 'En kollega skriver <P>Hello</P> i stedet for <p>Hello</p>. Hvordan behandler browseren tagnavnene?',
      },
      options: [
        { en: 'As the same paragraph element, because tag names are case-insensitive.', da: 'Som det samme p-element, fordi tagnavne ikke skelner mellem store og små bogstaver.' },
        { en: 'As a new, unknown element that the browser ignores.', da: 'Som et nyt, ukendt element, som browseren ignorerer.' },
        { en: 'As an error that stops the page from loading.', da: 'Som en fejl, der forhindrer siden i at indlæse.' },
        { en: 'As a heading, because uppercase means heading.', da: 'Som en overskrift, fordi store bogstaver betyder overskrift.' },
      ],
      answer: 0,
      explanation: {
        en: 'HTML tag names are case-insensitive, so <P> is the same element as <p>. Lowercase is still the conventional style.',
        da: 'HTML-tagnavne skelner ikke mellem store og små bogstaver, så <P> er det samme element som <p>. Små bogstaver er stadig den konventionelle stil.',
      },
    }),

    // Nesting
    b.single({
      slug: 'parent-of-em',
      section: 'Nesting',
      prompt: {
        en: 'In this paragraph, which element is the parent of em?',
        da: 'I dette afsnit: hvilket element er forælder til em?',
      },
      code: '<p>I am learning <em>HTML</em> today.</p>',
      language: 'html',
      options: [
        { en: 'p', da: 'p' },
        { en: 'em', da: 'em' },
        { en: 'today', da: 'today' },
        { en: 'The document has no parent here.', da: 'Dokumentet har ingen forælder her.' },
      ],
      answer: 0,
      explanation: {
        en: 'em sits inside p, so p is its parent and em is a child of p. The text “today” is content, not an element.',
        da: 'em ligger inde i p, så p er dens forælder, og em er et barn af p. Teksten “today” er indhold, ikke et element.',
      },
    }),
    b.bug({
      slug: 'overlapping-tags',
      section: 'Nesting',
      prompt: {
        en: 'In the second paragraph the tags overlap instead of closing the inner element first. Mark the line with the bug.',
        da: 'I det andet afsnit overlapper taggene, i stedet for at det indre element lukkes først. Markér linjen med fejlen.',
      },
      code: '<p>I am learning <em>HTML</em> today.</p>\n<p>I am learning <em>HTML</p></em> today.',
      line: 2,
      language: 'html',
      explanation: {
        en: 'On line 2, put </em> after HTML and </p> after today. Close the inner element first and keep the full sentence in the paragraph.',
        da: 'Sæt </em> efter HTML og </p> efter today på linje 2. Luk det inderste element først, og behold hele sætningen i afsnittet.',
      },
    }),
    { ...b.matrix({
      slug: 'nesting-rules',
      section: 'Nesting',
      prompt: {
        en: 'Is each statement about nesting and content rules true or false?',
        da: 'Er hvert udsagn om nesting og indholdsregler sandt eller falsk?',
      },
      rows: [
        [
          { en: 'In <p>I am learning <em>HTML</em> today.</p>, em is a child of p.', da: 'I <p>I am learning <em>HTML</em> today.</p> er em et barn af p.' },
          0,
        ],
        [{ en: 'An inner element must close before the outer element.', da: 'Et indre element skal lukkes før det ydre element.' }, 0],
        [{ en: '<p><em>HTML</p></em> is valid nesting.', da: '<p><em>HTML</p></em> er gyldig nesting.' }, 1],
        [{ en: 'A paragraph may contain a heading.', da: 'Et p-element må indeholde en overskrift.' }, 1],
        [
          { en: 'Browser error recovery makes malformed source correct.', da: 'Browserens fejlretning gør fejlbehæftet kildekode korrekt.' },
          1,
        ],
      ],
      explanation: {
        en: 'Inner elements close first, and em inside p is a child of p. A paragraph cannot contain a heading or another paragraph, and browser repair does not make malformed source correct.',
        da: 'Indre elementer lukkes først, og em inde i p er et barn af p. Et p-element må ikke indeholde en overskrift eller et andet p-element, og browserens reparation gør ikke fejlbehæftet kildekode korrekt.',
      },
    }), retired: true },
    b.matrix({
      slug: 'nesting-rules.v2',
      section: 'Nesting',
      prompt: {
        en: 'The source contains `<p>I am learning <em>HTML</em> today.</p>` and the malformed `<p><em>HTML</p></em>`. For each statement, choose True or False.',
        da: 'Kildekoden indeholder `<p>I am learning <em>HTML</em> today.</p>` og den fejlbehæftede `<p><em>HTML</p></em>`. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'In the first snippet, em is a child of p.', da: 'I det første snippet er em et barn af p.' }, 0],
        [{ en: 'An inner element must close before the outer element.', da: 'Et indre element skal lukkes før det ydre element.' }, 0],
        [{ en: 'The second snippet uses valid nesting.', da: 'Det andet snippet bruger gyldig nesting.' }, 1],
        [{ en: 'A paragraph may contain a heading.', da: 'Et p-element må indeholde en overskrift.' }, 1],
        [{ en: 'Browser error recovery makes malformed source correct.', da: 'Browserens fejlretning gør fejlbehæftet kildekode korrekt.' }, 1],
      ],
      explanation: {
        en: 'In the first snippet em is inside p and closes first. In the second, </p> closes the outer element before </em> closes the inner one, so the tags overlap. A paragraph cannot contain a heading, and browser repair does not make the source valid.',
        da: 'I det første snippet ligger em inde i p og lukkes først. I det andet lukker </p> det ydre element, før </em> lukker det indre, så taggene overlapper. Et p-element må ikke indeholde en overskrift, og browserens reparation gør ikke kilden gyldig.',
      },
    }),
    b.single({
      slug: 'paragraph-auto-close',
      section: 'Nesting',
      prompt: {
        en: 'A paragraph contains a heading: <p>Intro <h2>Details</h2></p>. What may the browser do?',
        da: 'Et p-element indeholder en overskrift: <p>Intro <h2>Details</h2></p>. Hvad kan browseren gøre?',
      },
      options: [
        {
          en: 'Close the paragraph before the heading, so the DOM differs from the source.',
          da: 'Lukke p-elementet før overskriften, så DOM’en afviger fra kildekoden.',
        },
        { en: 'Keep the heading inside the paragraph as written.', da: 'Beholde overskriften inde i p-elementet som skrevet.' },
        { en: 'Reject the whole document and display nothing.', da: 'Afvise hele dokumentet og vise intet.' },
        { en: 'Turn the heading into ordinary paragraph text.', da: 'Lave overskriften om til almindelig tekst.' },
      ],
      answer: 0,
      explanation: {
        en: 'A paragraph cannot contain a heading, so the browser may close the first paragraph automatically. The source remains malformed even though error recovery produced a DOM.',
        da: 'Et p-element må ikke indeholde en overskrift, så browseren kan lukke det første p-element automatisk. Kildekoden er stadig fejlbehæftet, selv om fejlretningen gav en DOM.',
      },
    }),

    // Void elements
    { ...b.multi({
      slug: 'void-element-list',
      section: 'Void elements',
      prompt: {
        en: 'Which of these are void elements? Select all that apply.',
        da: 'Hvilke af disse er void-elementer? Vælg alle, der passer.',
      },
      options: [
        { en: 'br', da: 'br' },
        { en: 'img', da: 'img' },
        { en: 'input', da: 'input' },
        { en: 'div', da: 'div' },
        { en: 'script', da: 'script' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'br, img, and input have no child content and no closing tag. div and script are ordinary elements that need closing tags.',
        da: 'br, img og input har intet underliggende indhold og intet lukketag. div og script er almindelige elementer, der skal have lukketags.',
      },
    }), retired: true },
    { ...b.categorise({
      slug: 'void-or-closing-tag',
      section: 'Void elements',
      prompt: {
        en: 'Sort each element by whether it is void or takes a closing tag when both tags are written out.',
        da: 'Sortér elementerne efter, om de er void-elementer eller har et lukketag, når man skriver begge tags helt ud.',
      },
      categories: [
        { en: 'Void: no closing tag', da: 'Void: intet lukketag' },
        { en: 'Needs a closing tag', da: 'Skal have et lukketag' },
      ],
      items: [
        [{ en: 'br', da: 'br' }, 0],
        [{ en: 'img', da: 'img' }, 0],
        [{ en: 'input', da: 'input' }, 0],
        [{ en: 'hr', da: 'hr' }, 0],
        [{ en: 'meta', da: 'meta' }, 0],
        [{ en: 'link', da: 'link' }, 0],
        [{ en: 'p', da: 'p' }, 1],
        [{ en: 'script', da: 'script' }, 1],
      ],
      explanation: {
        en: 'Void elements have no child content or closing tag. p and script are non-void. You can omit </p> in certain contexts, but a script element needs </script>.',
        da: 'Void-elementer har hverken underliggende indhold eller lukketag. p og script er ikke void-elementer. I visse sammenhænge må du udelade </p>, men et script-element kræver </script>.',
      },
    }), retired: true },
    b.multi({
      slug: 'void-or-closing-tag.v2',
      section: 'Void elements',
      prompt: {
        en: 'Which elements in the snippet are void elements? Select all that apply.',
        da: 'Hvilke elementer i snippet er void-elementer? Vælg alle, der passer.',
      },
      code: '<p>Opening <br> hours</p>\n<img src="logo.png" alt="Library logo">\n<input type="search" name="q">\n<div class="hours">9–17</div>',
      language: 'html',
      options: [
        { en: 'p', da: 'p' },
        { en: 'br', da: 'br' },
        { en: 'img', da: 'img' },
        { en: 'input', da: 'input' },
        { en: 'div', da: 'div' },
      ],
      answers: [1, 2, 3],
      explanation: {
        en: 'br, img and input have no child content and no closing tag. p and div enclose content and are not void elements. The snippet shows br inside p, img and input as standalone void elements, and div with text content.',
        da: 'br, img og input har intet underliggende indhold og intet lukketag. p og div omslutter indhold og er ikke void-elementer. Snippet viser br inde i p, img og input som selvstændige void-elementer og div med tekstindhold.',
      },
    }),
    b.single({
      slug: 'script-self-closing',
      section: 'Void elements',
      prompt: {
        en: 'A developer writes <script src="app.js" /> and expects the script element to be closed. What happens in HTML?',
        da: 'En udvikler skriver <script src="app.js" /> og forventer, at script-elementet er lukket. Hvad sker der i HTML?',
      },
      options: [
        {
          en: 'The trailing slash does not close an ordinary element; a </script> end tag is still needed.',
          da: 'Den afsluttende skråstreg lukker ikke et almindeligt element; der kræves stadig et </script>-sluttag.',
        },
        {
          en: 'The trailing slash makes the script self-closing, so no end tag is needed.',
          da: 'Den afsluttende skråstreg gør scriptet selv-lukkende, så der ikke kræves et sluttag.',
        },
        {
          en: 'The browser treats script as a void element and ignores its content.',
          da: 'Browseren behandler script som et void-element og ignorerer dets indhold.',
        },
        {
          en: 'The page fails to load because self-closing syntax is forbidden.',
          da: 'Siden kan ikke indlæses, fordi selv-lukkende syntaks er forbudt.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A trailing slash is optional on void elements, but it does not make an ordinary element self-closing. A script element still needs </script>.',
        da: 'En afsluttende skråstreg er valgfri på void-elementer, men den gør ikke et almindeligt element selv-lukkende. Et script-element skal stadig have </script>.',
      },
    }),

    // Attributes
    b.annotate({
      slug: 'attribute-roles',
      section: 'Attributes',
      prompt: {
        en: 'Label each marked attribute by its role.',
        da: 'Sæt den rigtige forklaring på hver markeret attribut.',
      },
      code: '<a href="about.html" class="menu-link active">About</a>\n<button type="button" disabled>Save</button>',
      language: 'html',
      targets: [
        { text: 'href="about.html"', label: 'the destination' },
        { text: 'class="menu-link active"', label: 'the class list' },
        { text: 'disabled', label: 'the boolean attribute' },
      ],
      annotations: [
        { en: 'Supplies the link destination', da: 'Angiver linkets destination' },
        { en: 'Holds space-separated names used by CSS and JavaScript', da: 'Indeholder navne adskilt med mellemrum, som CSS og JavaScript bruger' },
        { en: 'True because the attribute is present', da: 'Sand, fordi attributten er til stede' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'href gives the link destination, class holds space-separated names, and a boolean attribute such as disabled is true when present.',
        da: 'href angiver linkets destination, class indeholder mellemrumsadskilte navne, og en boolean-attribut som disabled er sand, når den er til stede.',
      },
    }),
    { ...b.single({
      slug: 'id-unique',
      section: 'Attributes',
      prompt: {
        en: 'Which attribute identifies one element and must be unique in the document?',
        da: 'Hvilken attribut identificerer ét element og skal være unik i dokumentet?',
      },
      options: [
        { en: 'id', da: 'id' },
        { en: 'class', da: 'class' },
        { en: 'href', da: 'href' },
        { en: 'type', da: 'type' },
      ],
      answer: 0,
      explanation: {
        en: 'id identifies one element and must be unique. class may be reused on many elements and holds space-separated names.',
        da: 'id identificerer ét element og skal være unik. class kan genbruges på mange elementer og indeholder mellemrumsadskilte navne.',
      },
    }), retired: true },
    b.single({
      slug: 'id-unique.v2',
      section: 'Attributes',
      prompt: {
        en: 'The snippet uses several attributes. Which attribute identifies one element and must be unique in the document?',
        da: 'Snippet bruger flere attributter. Hvilken attribut identificerer ét element og skal være unik i dokumentet?',
      },
      code: '<a href="about.html" class="menu-link" id="about-link">About</a>\n<p class="intro" id="intro">Welcome</p>',
      language: 'html',
      options: [
        { en: 'id', da: 'id' },
        { en: 'class', da: 'class' },
        { en: 'href', da: 'href' },
        { en: 'type', da: 'type' },
      ],
      answer: 0,
      explanation: {
        en: 'id="about-link" and id="intro" identify one element each and must be unique. class can be reused, href gives the link destination, and type selects a control type.',
        da: 'id="about-link" og id="intro" identificerer hvert sit element og skal være unikke. class kan genbruges, href angiver linkets destination, og type vælger en kontroltype.',
      },
    }),
    b.single({
      slug: 'disabled-false',
      section: 'Attributes',
      prompt: {
        en: 'This button has disabled="false". How does the browser treat it?',
        da: 'Denne knap har disabled="false". Hvordan behandler browseren den?',
      },
      code: '<button type="button" disabled="false">Save</button>',
      language: 'html',
      options: [
        { en: 'It stays disabled, because the attribute is present.', da: 'Den forbliver deaktiveret, fordi attributten er til stede.' },
        { en: 'It becomes enabled, because the value is false.', da: 'Den bliver aktiv, fordi værdien er false.' },
        { en: 'It becomes enabled, because boolean attributes must be written without a value.', da: 'Den bliver aktiv, fordi boolean-attributter skal skrives uden en værdi.' },
        { en: 'The page is invalid and the button is removed.', da: 'Siden er ugyldig, og knappen fjernes.' },
      ],
      answer: 0,
      explanation: {
        en: 'A boolean attribute is true when it is present, regardless of its value. disabled="false" still disables the button because disabled is present; remove the attribute to enable it.',
        da: 'En boolean-attribut er sand, når den er til stede, uanset værdien. disabled="false" deaktiverer stadig knappen, fordi disabled er til stede; fjern attributten for at aktivere den.',
      },
    }),
    b.bug({
      slug: 'unquoted-class',
      section: 'Attributes',
      prompt: {
        en: 'The link should have both class names menu-link and active, but the browser only treats menu-link as the class. Mark the line with the bug.',
        da: 'Linket skal have begge klassenavne menu-link og active, men browseren behandler kun menu-link som klassen. Markér linjen med fejlen.',
      },
      code: '<p>Choose a page:</p>\n<a href="about.html" class=menu-link active>About</a>',
      line: 2,
      language: 'html',
      explanation: {
        en: 'The class value is not quoted, so it ends at the space and active becomes a separate, invalid attribute. Quote values that contain spaces: class="menu-link active".',
        da: 'Klasseværdien er ikke i anførselstegn, så den slutter ved mellemrummet, og active bliver en separat, ugyldig attribut. Sæt værdier med mellemrum i anførselstegn: class="menu-link active".',
      },
    }),
    b.single({
      slug: 'quoted-title-value',
      section: 'Attributes',
      prompt: {
        en: 'What text does the browser read from the title attribute after decoding the HTML character references?',
        da: 'Hvilken tekst får browseren fra title-attributten, når den har afkodet HTML-kodens tegnreferencer?',
      },
      code: '<p title="An &quot;important&quot; message">Read this.</p>',
      language: 'html',
      options: [
        { en: 'An "important" message', da: 'An "important" message' },
        { en: 'An &quot;important&quot; message', da: 'An &quot;important&quot; message' },
        { en: 'An important message', da: 'An important message' },
        { en: "An 'important' message", da: "An 'important' message" },
      ],
      answer: 0,
      explanation: {
        en: 'Each &quot; becomes a double quote, so the title text is An "important" message.',
        da: 'Browseren erstatter hver &quot; med et dobbelt anførselstegn, så title-attributtens værdi bliver An "important" message.',
      },
    }),
    b.typed({
      slug: 'write-opening-tag',
      section: 'Attributes',
      prompt: {
        en: 'Write the opening tag for a paragraph with the class intro. Put the attribute value in quotes.',
        da: 'Skriv åbningstagget til et p-element med klassen intro. Sæt attributværdien i anførselstegn.',
      },
      code: '{{answer}}\nHello, web!\n</p>',
      expected: '<p class="intro">',
      alternatives: ["<p class='intro'>"],
      language: 'html',
      explanation: {
        en: 'The opening tag names the element and carries its attribute: <p class="intro">. Single quotes would also be valid, but double quotes are conventional.',
        da: 'Åbningstagget angiver elementet og har dets attribut: <p class="intro">. Enkelte citationstegn ville også være gyldige, men dobbelte er konventionen.',
      },
    }),

    // Whitespace and character references
    b.single({
      slug: 'whitespace-collapse',
      section: 'Whitespace and character references',
      prompt: {
        en: 'How is this paragraph displayed under normal CSS whitespace rules?',
        da: 'Hvordan vises dette p-element under normale CSS-regler for whitespace?',
      },
      code: '<p>Hello,\n    web!</p>',
      language: 'html',
      options: [
        { en: 'Hello, web!', da: 'Hello, web!' },
        { en: 'Hello,\n    web!', da: 'Hello,\n    web!' },
        { en: 'Hello,     web!', da: 'Hello,     web!' },
        { en: 'Hello,web!', da: 'Hello,web!' },
      ],
      answer: 0,
      explanation: {
        en: 'A run of spaces, tabs, and newlines collapses into one space. The indentation before web does not create visual spacing.',
        da: 'En sekvens af mellemrum, tabulatorer og linjeskift kollapser til ét mellemrum. Indrykningen før web skaber ikke visuel afstand.',
      },
    }),
    { ...b.single({
      slug: 'pre-preserves-whitespace',
      section: 'Whitespace and character references',
      prompt: {
        en: 'Which element preserves whitespace instead of collapsing it?',
        da: 'Hvilket element bevarer whitespace i stedet for at kollapse det?',
      },
      options: [
        { en: 'pre', da: 'pre' },
        { en: 'p', da: 'p' },
        { en: 'strong', da: 'strong' },
        { en: 'br', da: 'br' },
      ],
      answer: 0,
      explanation: {
        en: 'pre preserves the whitespace in its content. p uses normal collapsing rules, strong only marks importance, and br inserts a line break.',
        da: 'pre bevarer whitespace i indholdet. p bruger de normale kollapsregler, strong markerer kun vigtighed, og br indsætter et linjeskift.',
      },
    }), retired: true },
    b.single({
      slug: 'pre-preserves-whitespace.v2',
      section: 'Whitespace and character references',
      prompt: {
        en: 'The browser renders these two elements differently. Which element preserves the line break and indentation?',
        da: 'Browseren viser disse to elementer forskelligt. Hvilket element bevarer linjeskiftet og indrykningen?',
      },
      code: '<p>Hello,\n    web!</p>\n<pre>Hello,\n    web!</pre>',
      language: 'html',
      options: [
        { en: 'pre', da: 'pre' },
        { en: 'p', da: 'p' },
        { en: 'strong', da: 'strong' },
        { en: 'br', da: 'br' },
      ],
      answer: 0,
      explanation: {
        en: 'pre preserves the line break and the spaces before web, so the text keeps its layout. p collapses the run of whitespace to one space, strong only marks importance, and br inserts a single line break.',
        da: 'pre bevarer linjeskiftet og mellemrummene før web, så teksten beholder sit layout. p kollapser mellemrummene til ét mellemrum, strong markerer kun vigtighed, og br indsætter et enkelt linjeskift.',
      },
    }),
    { ...b.single({
      slug: 'ampersand-reference',
      section: 'Whitespace and character references',
      prompt: {
        en: 'Which character reference displays an ampersand (&)?',
        da: 'Hvilken tegnreference viser et ampersand (&)?',
      },
      options: [
        { en: '&amp;', da: '&amp;' },
        { en: '&lt;', da: '&lt;' },
        { en: '&gt;', da: '&gt;' },
        { en: '&quot;', da: '&quot;' },
      ],
      answer: 0,
      explanation: {
        en: '&amp; displays &. &lt; and &gt; display the angle brackets, and &quot; displays a double quote.',
        da: '&amp; viser &. &lt; og &gt; viser vinkelparenteserne, og &quot; viser et dobbelt citationstegn.',
      },
    }), retired: true },
    b.single({
      slug: 'ampersand-reference.v2',
      section: 'Whitespace and character references',
      prompt: {
        en: 'The browser renders this paragraph. Which text does it display?',
        da: 'Browseren viser dette afsnit. Hvilken tekst vises?',
      },
      code: '<p>Use &lt;p&gt; for a paragraph &amp; &lt;em&gt; for emphasis.</p>',
      language: 'html',
      options: [
        { en: 'Use <p> for a paragraph & <em> for emphasis.', da: 'Use <p> for a paragraph & <em> for emphasis.' },
        { en: 'Use &lt;p&gt; for a paragraph &amp; &lt;em&gt; for emphasis.', da: 'Use &lt;p&gt; for a paragraph &amp; &lt;em&gt; for emphasis.' },
        { en: 'Use <p> for a paragraph &amp; <em> for emphasis.', da: 'Use <p> for a paragraph &amp; <em> for emphasis.' },
        { en: 'Use &lt;p&gt; for a paragraph & <em> for emphasis.', da: 'Use &lt;p&gt; for a paragraph & <em> for emphasis.' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser decodes &lt; to <, &gt; to >, and &amp; to &. The rendered text is “Use <p> for a paragraph & <em> for emphasis.” The references themselves are not displayed.',
        da: 'Browseren afkoder &lt; til <, &gt; til > og &amp; til &. Den viste tekst er “Use <p> for a paragraph & <em> for emphasis.” Selve referencerne vises ikke.',
      },
    }),
    { ...b.single({
      slug: 'nbsp-purpose',
      section: 'Whitespace and character references',
      prompt: {
        en: 'What is a non-breaking space (&nbsp;) for?',
        da: 'Hvad bruges et non-breaking space (&nbsp;) til?',
      },
      options: [
        { en: 'Preventing a line break between the words around it', da: 'At forhindre et linjeskift mellem ordene omkring det' },
        { en: 'Adding a fixed margin around an element', da: 'At tilføje en fast margen omkring et element' },
        { en: 'Creating a paragraph break', da: 'At skabe et afsnitsbrud' },
        { en: 'Preserving every space in the whole document', da: 'At bevare alle mellemrum i hele dokumentet' },
      ],
      answer: 0,
      explanation: {
        en: '&nbsp; prevents a line break between the words around it. It is not a substitute for margins or padding, which belong in CSS.',
        da: '&nbsp; forhindrer et linjeskift mellem ordene omkring det. Det er ikke en erstatning for margen eller padding, som hører til i CSS.',
      },
    }), retired: true },
    b.single({
      slug: 'nbsp-purpose.v2',
      section: 'Whitespace and character references',
      prompt: {
        en: 'A price is written in a narrow table cell as shown. The browser must not put 100 and kr. on separate lines. What does &nbsp; do here?',
        da: 'En pris står i en smal tabelcelle som vist. Browseren må ikke sætte 100 og kr. på hver sin linje. Hvad gør &nbsp; her?',
      },
      code: '<td>100&nbsp;kr.</td>',
      language: 'html',
      options: [
        { en: 'Preventing a line break between the words around it', da: 'At forhindre et linjeskift mellem ordene omkring det' },
        { en: 'Adding a fixed margin around an element', da: 'At tilføje en fast margen omkring et element' },
        { en: 'Creating a paragraph break', da: 'At skabe et afsnitsbrud' },
        { en: 'Preserving every space in the whole document', da: 'At bevare alle mellemrum i hele dokumentet' },
      ],
      answer: 0,
      explanation: {
        en: 'The non-breaking space keeps 100 and kr. together, so the browser cannot break the line between them. It does not add a margin, create a paragraph, or preserve every space in the document.',
        da: 'Det ikke-brydende mellemrum holder 100 og kr. sammen, så browseren ikke kan bryde linjen mellem dem. Det tilføjer ikke en margen, skaber ikke et afsnit og bevarer ikke alle mellemrum i dokumentet.',
      },
    }),

    // Comments
    { ...b.multi({
      slug: 'comment-facts',
      section: 'Comments',
      prompt: {
        en: 'Which statements about HTML comments are true? Select all that apply.',
        da: 'Hvilke udsagn om HTML-kommentarer er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'A comment does not appear in the rendered page.', da: 'En kommentar vises ikke på den renderede side.' },
        { en: 'A comment remains readable in the page source.', da: 'En kommentar kan læses i sidens kildekode.' },
        { en: 'A comment must not contain secrets.', da: 'En kommentar må ikke indeholde hemmeligheder.' },
        { en: 'A comment is displayed as visible text on the page.', da: 'En kommentar vises som synlig tekst på siden.' },
        { en: 'A comment changes how CSS styles the next element.', da: 'En kommentar ændrer, hvordan CSS styler det næste element.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Comments are invisible in the rendered page but readable in the source, so they must not hold secrets. They do not affect how CSS styles the page.',
        da: 'Kommentarer er usynlige på den renderede side, men kan læses i kildekoden, så de må ikke indeholde hemmeligheder. De påvirker ikke, hvordan CSS styler siden.',
      },
    }), retired: true },
    b.multi({
      slug: 'comment-facts.v2',
      section: 'Comments',
      prompt: {
        en: 'The page source contains this comment. Which statements are true? Select all that apply.',
        da: 'Sidens kildekode indeholder denne kommentar. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: '<!-- TODO: replace the temporary logo before launch. -->\n<img src="images/logo-temp.png" alt="Library logo">',
      language: 'html',
      options: [
        { en: 'A comment does not appear in the rendered page.', da: 'En kommentar vises ikke på den renderede side.' },
        { en: 'A comment remains readable in the page source.', da: 'En kommentar kan læses i sidens kildekode.' },
        { en: 'A comment must not contain secrets.', da: 'En kommentar må ikke indeholde hemmeligheder.' },
        { en: 'A comment is displayed as visible text on the page.', da: 'En kommentar vises som synlig tekst på siden.' },
        { en: 'A comment changes how CSS styles the next element.', da: 'En kommentar ændrer, hvordan CSS styler det næste element.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The TODO comment stays in the source and is readable there, but it is not rendered, so it must not hold secrets. It does not change the styling of the img element.',
        da: 'TODO-kommentaren bliver i kildekoden og kan læses der, men den vises ikke, så den må ikke indeholde hemmeligheder. Den ændrer ikke stylingen af img-elementet.',
      },
    }),
    b.tokens({
      slug: 'comment-markers',
      section: 'Comments',
      prompt: {
        en: 'Complete the HTML comment so the note is not shown on the rendered page.',
        da: 'Fuldend HTML-kommentaren, så noten ikke vises på den renderede side.',
      },
      code: '{{start}}TODO: add prices.{{end}}\n<p>Prices.</p>',
      tokens: ['<!--', '-->', '</p>', '<br>'],
      answers: { start: 0, end: 1 },
      language: 'html',
      explanation: {
        en: 'An HTML comment starts with `<!--` and ends with `-->`, so the note stays in the source but is not rendered. `</p>` and `<br>` are tag markers, not comment markers.',
        da: 'En HTML-kommentar starter med `<!--` og slutter med `-->`, så noten bliver i kildekoden, men vises ikke. `</p>` og `<br>` er tagmarkører, ikke kommentarmarkører.',
      },
    }),
  ],
};
