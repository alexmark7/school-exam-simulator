import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.css.01-basics';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Rules and declarations
    retire(b.annotate({
      slug: 'rule-parts',
      section: 'Rules and declarations',
      prompt: {
        en: 'Label each marked part of the CSS rule.',
        da: 'Sæt den rigtige forklaring på hver markeret del af CSS-reglen.',
      },
      code: 'p {\n    font-size: 1.25rem;\n    line-height: 1.6;\n}',
      targets: [
        { text: 'p', label: 'the selector' },
        { text: 'font-size: 1.25rem;', label: 'a declaration' },
        { text: '1.6', label: 'a value' },
      ],
      annotations: [
        { en: 'Selects the elements this rule styles', da: 'Udvælger de elementer, reglen gælder for' },
        { en: 'One declaration: a property with a value', da: 'Én erklæring: en egenskab med en værdi' },
        {
          en: 'A plain number is fine here; not every value needs a unit',
          da: 'Et rent tal er fint her; ikke alle værdier skal have en enhed',
        },
      ],
      answers: [0, 1, 2],
      language: 'css',
      explanation: {
        en: 'A rule is a selector plus a block of declarations. Each declaration pairs a property with a value; line-height: 1.6 shows that some values need no unit.',
        da: 'En regel består af en selektor og en blok af erklæringer. Hver erklæring kobler en egenskab med en værdi; line-height: 1.6 viser, at nogle værdier ikke behøver en enhed.',
      },
    })),
    b.annotate({
      slug: 'rule-parts.v2',
      section: 'Rules and declarations',
      prompt: {
        en: 'The rule below styles every paragraph on the page. Label each marked part with the role it plays.',
        da: 'Reglen nedenfor styler hvert afsnit på siden. Sæt den rigtige rolle på hver markeret del.',
      },
      code: 'p {\n    font-size: 1.25rem;\n    line-height: 1.6;\n}',
      targets: [
        { text: 'p', label: 'marked part 1' },
        { text: 'font-size: 1.25rem;', label: 'marked part 2' },
        { text: '1.6', label: 'marked part 3' },
      ],
      annotations: [
        { en: 'Selects the elements this rule styles', da: 'Udvælger de elementer, reglen gælder for' },
        { en: 'One declaration: a property with a value', da: 'Én erklæring: en egenskab med en værdi' },
        {
          en: 'A plain number is fine here; not every value needs a unit',
          da: 'Et rent tal er fint her; ikke alle værdier skal have en enhed',
        },
      ],
      answers: [0, 1, 2],
      language: 'css',
      explanation: {
        en: 'The selector p chooses every paragraph. The middle mark is one declaration—the property font-size with the value 1.25rem. The final mark is the value 1.6; a plain number is valid for line-height.',
        da: 'Selektoren p vælger hvert afsnit. Den midterste markering er én erklæring—egenskaben font-size med værdien 1.25rem. Den sidste markering er værdien 1.6; et rent tal er gyldigt for line-height.',
      },
    }),
    b.typed({
      slug: 'missing-unit',
      section: 'Rules and declarations',
      prompt: {
        en: 'This rule was written with font-size: 16, which is invalid. Complete the rule with a valid declaration for 16 pixels.',
        da: 'Denne regel var skrevet med font-size: 16, hvilket er ugyldigt. Udfyld reglen med en gyldig erklæring for 16 pixels.',
      },
      code: 'p {\n    {{answer}}\n}',
      expected: 'font-size: 16px;',
      alternatives: ['font-size: 16px'],
      language: 'css',
      explanation: {
        en: 'Most nonzero lengths need a unit: font-size: 16px is valid, font-size: 16 is not. The semicolon ends the declaration.',
        da: 'De fleste længder forskellige fra nul skal have en enhed: font-size: 16px er gyldigt, font-size: 16 er ikke. Semikolonet afslutter erklæringen.',
      },
    }),
    retire(b.matrix({
      slug: 'rule-facts',
      section: 'Rules and declarations',
      prompt: {
        en: 'Is each statement about CSS rules true or false?',
        da: 'Er hvert udsagn om CSS-regler sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Braces enclose the declarations of a rule.', da: 'Klammerne omslutter en regels erklæringer.' },
          0,
        ],
        [
          { en: 'Semicolons separate the declarations from each other.', da: 'Semikoloner adskiller erklæringerne fra hinanden.' },
          0,
        ],
        [
          { en: 'Every CSS value must end with a unit such as px or rem.', da: 'Alle CSS-værdier skal slutte med en enhed som px eller rem.' },
          1,
        ],
        [
          { en: 'The selector states which elements the rule applies to.', da: 'Selektoren angiver, hvilke elementer reglen gælder for.' },
          0,
        ],
      ],
      explanation: {
        en: 'Braces and semicolons structure the rule and the selector picks the elements. Values such as line-height: 1.6 or colour names need no unit.',
        da: 'Klammerne og semikolonerne strukturerer reglen, og selektoren udvælger elementerne. Værdier som line-height: 1.6 eller farvenavne behøver ingen enhed.',
      },
    })),
    b.multi({
      slug: 'rule-facts.v2',
      section: 'Rules and declarations',
      prompt: {
        en: 'The rule below is the only CSS for the page. Which statements are true? Select all that apply.',
        da: 'Reglen nedenfor er den eneste CSS på siden. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: 'p {\n    font-size: 1.25rem;\n    line-height: 1.6;\n}',
      language: 'css',
      options: [
        { en: 'p selects every paragraph element.', da: 'p vælger hvert afsnitselement.' },
        { en: 'The block contains two declarations.', da: 'Blokken indeholder to erklæringer.' },
        { en: 'line-height: 1.6 is invalid because it has no unit.', da: 'line-height: 1.6 er ugyldig, fordi den ikke har en enhed.' },
        { en: 'The semicolon after 1.25rem separates the two declarations.', da: 'Semikolonet efter 1.25rem adskiller de to erklæringer.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'The type selector p matches every paragraph. The block contains two declarations, and the semicolon after the first separates them. A unitless line-height is a multiplier, so 1.6 is valid.',
        da: 'Typesektoren p matcher hvert afsnit. Blokken indeholder to erklæringer, og semikolonet efter den første adskiller dem. En enhedsløs line-height er en faktor, så 1.6 er gyldig.',
      },
    }),

    // External stylesheets
    b.single({
      slug: 'link-stylesheet',
      section: 'External stylesheets',
      prompt: {
        en: 'Which element links an external stylesheet at css/styles.css into a page?',
        da: 'Hvilket element linker et eksternt stylesheet på css/styles.css ind i en side?',
      },
      options: [
        { en: '<link rel="stylesheet" href="css/styles.css">', da: '<link rel="stylesheet" href="css/styles.css">' },
        { en: '<style src="css/styles.css"></style>', da: '<style src="css/styles.css"></style>' },
        { en: '<css href="css/styles.css"></css>', da: '<css href="css/styles.css"></css>' },
        { en: '<a rel="stylesheet" href="css/styles.css">Styles</a>', da: '<a rel="stylesheet" href="css/styles.css">Styles</a>' },
      ],
      answer: 0,
      explanation: {
        en: 'Use <link rel="stylesheet"> in the head to load a .css file. A <style> element holds CSS in the HTML document itself. Inline CSS goes in an element’s style attribute.',
        da: 'Brug <link rel="stylesheet"> i head til at indlæse en .css-fil. Et <style>-element indeholder CSS i selve HTML-dokumentet. Inline-CSS står i elementets style-attribut.',
      },
    }),
    { ...b.multi({
      slug: 'external-benefits',
      section: 'External stylesheets',
      prompt: {
        en: 'Which statements about an external stylesheet are true? Select all that apply.',
        da: 'Hvilke udsagn om et eksternt stylesheet passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Several pages can share the same file.', da: 'Flere sider kan dele samme fil.' },
        { en: 'The browser can cache the stylesheet between pages.', da: 'Browseren kan cache stylesheetet på tværs af sider.' },
        {
          en: 'The .css file must wrap its rules in a <style> element.',
          da: '.css-filen skal pakke sine regler ind i et <style>-element.',
        },
        {
          en: 'The href is resolved relative to the HTML document\u2019s URL.',
          da: 'href fortolkes i forhold til HTML-dokumentets URL.',
        },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Pages can share a .css file, and the browser can cache it. The original answer about href assumes a relative URL and no <base href>. With <base href>, a relative href resolves against the base URL instead.',
        da: 'Flere sider kan dele en .css-fil, og browseren kan gemme den i sin cache. Det oprindelige svar om href forudsætter en relativ URL og intet <base href>. Med <base href> fortolkes en relativ href i stedet ud fra basis-URL’en.',
      },
    }), retired: true },
    retire(b.multi({
      slug: 'external-href-base-url',
      section: 'External stylesheets',
      prompt: {
        en: 'Which statements about an external stylesheet and its link URLs are true? Select all that apply.',
        da: 'Hvilke udsagn om et eksternt stylesheet og dets link-URL’er passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Several pages can share the same file.', da: 'Flere sider kan dele samme fil.' },
        { en: 'The browser can cache the stylesheet between pages.', da: 'Browseren kan cache stylesheetet på tværs af sider.' },
        {
          en: 'The .css file must wrap its rules in a <style> element.',
          da: '.css-filen skal pakke sine regler ind i et <style>-element.',
        },
        {
          en: 'Without a <base href>, a relative href resolves against the document\u2019s URL.',
          da: 'Uden <base href> opløses en relativ href ud fra dokumentets URL.',
        },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Pages can share a .css file, and the browser can cache it. Write CSS rules directly in the file, without a <style> element. A relative href uses the document’s base URL: normally the document’s own URL, unless <base href> changes it.',
        da: 'Flere sider kan dele en .css-fil, og browseren kan gemme den i sin cache. Skriv CSS-reglerne direkte i filen uden et <style>-element. En relativ href bruger dokumentets basis-URL: normalt dets egen URL, medmindre <base href> ændrer den.',
      },
    })),
    b.multi({
      slug: 'external-href-base-url.v2',
      section: 'External stylesheets',
      prompt: {
        en: 'A page at https://example.com/site/products.html links css/styles.css. The stylesheet contains a background image. Which statements about these relative URLs are true? Select all that apply.',
        da: 'En side på https://example.com/site/products.html linker css/styles.css. Stylesheetet indeholder et baggrundsbillede. Hvilke udsagn om disse relative URL’er er sande? Vælg alle, der passer.',
      },
      code: '<!-- Page: https://example.com/site/products.html -->\n<link rel="stylesheet" href="css/styles.css">\n\n/* css/styles.css */\n.hero {\n    background-image: url("../img/hero.jpg");\n}',
      language: 'html',
      options: [
        {
          en: 'The link loads https://example.com/site/css/styles.css.',
          da: 'Linket indlæser https://example.com/site/css/styles.css.',
        },
        {
          en: 'The background image loads https://example.com/site/img/hero.jpg.',
          da: 'Baggrundsbilledet indlæses fra https://example.com/site/img/hero.jpg.',
        },
        {
          en: 'Both relative URLs resolve against the HTML page URL.',
          da: 'Begge relative URL’er opløses ud fra HTML-sidens URL.',
        },
        {
          en: 'A url() inside the stylesheet resolves against the stylesheet’s own URL.',
          da: 'En url() inde i stylesheetet opløses ud fra stylesheetets egen URL.',
        },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'The HTML link is resolved against the page URL, so css/styles.css becomes /site/css/styles.css. Inside that stylesheet, ../img/hero.jpg is resolved against /site/css/, giving /site/img/hero.jpg. CSS URLs do not use the page URL as their base.',
        da: 'HTML-linket opløses ud fra sidens URL, så css/styles.css bliver /site/css/styles.css. Inde i stylesheetet opløses ../img/hero.jpg ud fra /site/css/ og giver /site/img/hero.jpg. CSS-URL’er bruger ikke sidens URL som basis.',
      },
    }),
    b.typed({
      slug: 'link-element',
      section: 'External stylesheets',
      prompt: {
        en: 'Type the complete element that links the stylesheet css/styles.css from the document\u2019s head.',
        da: 'Skriv det komplette element, der indlæser stylesheetet css/styles.css fra dokumentets head.',
      },
      code: '<head>\n    <meta charset="utf-8">\n    {{answer}}\n</head>',
      expected: '<link rel="stylesheet" href="css/styles.css">',
      alternatives: [
        '<link href="css/styles.css" rel="stylesheet">',
        '<link rel="stylesheet" href="css/styles.css" />',
        '<link href="css/styles.css" rel="stylesheet" />',
      ],
      language: 'html',
      explanation: {
        en: 'An external stylesheet is linked with <link rel="stylesheet" href="...">. The attribute order does not matter.',
        da: 'Et eksternt stylesheet linkes med <link rel="stylesheet" href="...">. Rækkefølgen af attributterne er ligegyldig.',
      },
    }),

    // Internal and inline styles
    b.categorise({
      slug: 'style-locations',
      section: 'Internal and inline styles',
      prompt: {
        en: 'Sort each description into external, internal or inline styling. “Rules at the top of a single HTML document” means CSS inside that document’s `<style>` element.',
        da: 'Sortér hver beskrivelse som ekstern, intern eller inline-styling. “Regler i toppen af ét enkelt HTML-dokument” betyder CSS i dokumentets `<style>`-element.',
      },
      categories: [
        { en: 'External', da: 'Ekstern' },
        { en: 'Internal', da: 'Intern' },
        { en: 'Inline', da: 'Inline' },
      ],
      items: [
        [{ en: 'A <link> element in the head', da: 'Et <link>-element i head' }, 0],
        [{ en: 'A <style> element in the head', da: 'Et <style>-element i head' }, 1],
        [{ en: 'A style attribute on one element', da: 'En style-attribut på ét element' }, 2],
        [{ en: 'A separate .css file shared by several pages', da: 'En separat .css-fil, som flere sider deler' }, 0],
        [{ en: 'Declarations written inside an element\u2019s start tag', da: 'Erklæringer skrevet inde i et elements starttag' }, 2],
        [{ en: 'Rules at the top of a single HTML document', da: 'Regler i toppen af ét enkelt HTML-dokument' }, 1],
      ],
      explanation: {
        en: 'External CSS lives in its own file and is linked; internal CSS sits in a <style> element in the head; inline CSS is a style attribute on one element.',
        da: 'Ekstern CSS ligger i sin egen fil og linkes; intern CSS ligger i et <style>-element i head; inline CSS er en style-attribut på ét element.',
      },
    }),
    b.single({
      slug: 'inline-precedence',
      section: 'Internal and inline styles',
      prompt: {
        en: 'A teammate says: \u201cAn inline style always wins because it is simply the most specific selector.\u201d What is wrong with that claim?',
        da: 'En kollega siger: \u201cEn inline-stil vinder altid, fordi den blot er den mest specifikke selektor.\u201d Hvad er der galt med påstanden?',
      },
      options: [
        {
          en: 'Inline declarations have their own precedence in the cascade; they are not just a more specific selector.',
          da: 'Inline-erklæringer har deres egen plads i kaskaden; de er ikke blot en mere specifik selektor.',
        },
        {
          en: 'Nothing \u2014 an inline style counts exactly like an ID selector.',
          da: 'Intet \u2014 en inline-stil tæller præcis som en ID-selektor.',
        },
        {
          en: 'Inline styles are outside the cascade and ignore !important.',
          da: 'Inline-stile er uden for kaskaden og ignorerer !important.',
        },
        {
          en: 'Inline styles only apply when the element has no class or id.',
          da: 'Inline-stile gælder kun, når elementet ikke har klasse eller id.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An inline declaration applies directly to the element and has no selector. It outranks normal site stylesheet rules, but a site rule marked !important can override a normal inline declaration.',
        da: 'En inline-deklaration gælder direkte for elementet og har ingen selektor. Den har forrang over normale regler i webstedets stylesheet, men en regel med !important kan tilsidesætte en normal inline-deklaration.',
      },
    }),
    b.single({
      slug: 'shared-styling-home',
      section: 'Internal and inline styles',
      prompt: {
        en: 'The same button style is used on 40 pages of a site. Where should the declarations live?',
        da: 'Samme knapstil bruges på 40 sider af et site. Hvor bør erklæringerne ligge?',
      },
      options: [
        {
          en: 'In one external stylesheet linked from every page',
          da: 'I ét eksternt stylesheet, som alle sider linker til',
        },
        { en: 'In a style attribute on every button', da: 'I en style-attribut på hver knap' },
        { en: 'In a <style> block copied into each page', da: 'I en <style>-blok, der kopieres ind på hver side' },
        {
          en: 'In one external stylesheet linked only from the home page',
          da: 'I ét eksternt stylesheet, som kun forsiden linker til',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Shared stylesheets keep repeated styling separate from content: change the rule once and every page updates, and the browser can cache the file.',
        da: 'Delte stylesheets holder gentagen styling adskilt fra indholdet: ret reglen én gang, og alle sider opdateres \u2014 og browseren kan cache filen.',
      },
    }),

    // Inheritance
    retire(b.categorise({
      slug: 'inherit-or-not',
      section: 'Inheritance',
      prompt: {
        en: 'Sort each property by whether children normally inherit it.',
        da: 'Sortér hver egenskab efter, om børnene normalt arver den.',
      },
      categories: [
        { en: 'Inherited by children', da: 'Arves af børnene' },
        { en: 'Not inherited', da: 'Arves ikke' },
      ],
      items: [
        [{ en: 'color', da: 'color' }, 0],
        [{ en: 'font-family', da: 'font-family' }, 0],
        [{ en: 'border', da: 'border' }, 1],
        [{ en: 'margin', da: 'margin' }, 1],
        [{ en: 'padding', da: 'padding' }, 1],
        [{ en: 'background-color', da: 'background-color' }, 1],
        [{ en: 'width', da: 'width' }, 1],
      ],
      explanation: {
        en: 'Text styling such as colour and font family flows down to children. Borders, margins, padding, backgrounds and widths do not normally inherit.',
        da: 'Tekststil som farve og skriftfamilie flyder ned til børnene. Kanter, marginer, padding, baggrunde og bredder arves normalt ikke.',
      },
    })),
    b.multi({
      slug: 'inherit-or-not.v2',
      section: 'Inheritance',
      prompt: {
        en: 'The child paragraph has no declarations of its own. Which properties does it inherit from .parent? Select all that apply.',
        da: 'Barnets afsnit har ingen egne erklæringer. Hvilke egenskaber arver det fra .parent? Vælg alle, der passer.',
      },
      code: '<div class="parent">\n    Parent text\n    <p class="child">Child text</p>\n</div>\n\n.parent {\n    color: teal;\n    font-family: Georgia, serif;\n    border: 2px solid #334155;\n    margin: 1rem;\n    padding: 1rem;\n    background-color: #f1f5f9;\n    width: 20rem;\n}',
      language: 'css',
      options: [
        { en: 'color', da: 'color' },
        { en: 'font-family', da: 'font-family' },
        { en: 'border', da: 'border' },
        { en: 'margin', da: 'margin' },
        { en: 'padding', da: 'padding' },
        { en: 'background-color', da: 'background-color' },
        { en: 'width', da: 'width' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The child inherits the text properties color and font-family. Border, margin, padding, background-color and width are not inherited, so the child keeps its own initial values for them.',
        da: 'Barnet arver tekstegenskaberne color og font-family. Border, margin, padding, background-color og width arves ikke, så barnet beholder sine egne begyndelsesværdier for dem.',
      },
    }),
    b.single({
      slug: 'em-inherits',
      section: 'Inheritance',
      prompt: {
        en: 'No rule targets <em> directly. What does the text inside an <em> in a paragraph get?',
        da: 'Ingen regel rammer <em> direkte. Hvad får teksten inde i et <em> i et afsnit?',
      },
      code: 'body {\n    color: #1f2937;\n    font-family: Georgia, serif;\n}',
      language: 'css',
      options: [
        {
          en: 'The body element\u2019s colour and font, through inheritance',
          da: 'Body-elementets farve og skrifttype, gennem arv',
        },
        {
          en: 'The browser\u2019s default colour and font, because <em> is unstyled',
          da: 'Browserens standardfarve og -skrift, fordi <em> ikke er stylet',
        },
        { en: 'No colour at all \u2014 the text turns invisible', da: 'Ingen farve \u2014 teksten bliver usynlig' },
        {
          en: 'The body element\u2019s font but not its colour',
          da: 'Body-elementets skrifttype, men ikke dets farve',
        },
      ],
      answer: 0,
      explanation: {
        en: 'When no declaration supplies a value on the child, inherited properties such as color and font-family take the parent\u2019s value.',
        da: 'Når ingen erklæring giver børneelementet en værdi, tager arvede egenskaber som color og font-family forælderens værdi.',
      },
    }),
    b.match({
      slug: 'css-wide-keywords',
      section: 'Inheritance',
      prompt: {
        en: 'Match each CSS-wide keyword to what it does.',
        da: 'Match hvert globalt CSS-nøgleord med dets virkning.',
      },
      pairs: [
        [
          { code: 'inherit' },
          {
            en: 'Use the parent\u2019s computed value',
            da: 'Brug forælderens beregnede værdi',
          },
        ],
        [
          { code: 'initial' },
          {
            en: 'Use the property\u2019s initial value',
            da: 'Brug egenskabens begyndelsesværdi',
          },
        ],
        [
          { code: 'unset' },
          {
            en: 'Inherit an inherited property; otherwise use its initial value',
            da: 'Arv, hvis egenskaben normalt arver; ellers begyndelsesværdien',
          },
        ],
        [
          { code: 'revert' },
          {
            en: 'Roll back declarations from the current origin',
            da: 'Rul erklæringer fra den nuværende oprindelse tilbage',
          },
        ],
      ],
      explanation: {
        en: 'inherit forces inheritance, initial resets to the specification\u2019s starting value, unset behaves per property, and revert rolls back the current origin\u2019s declarations.',
        da: 'inherit gennemtvinger arv, initial nulstiller til specifikationens startværdi, unset opfører sig efter egenskaben, og revert ruller den nuværende oprindelses erklæringer tilbage.',
      },
    }),
    retire(b.single({
      slug: 'child-beats-inherited',
      section: 'Inheritance',
      prompt: {
        en: 'A paragraph gets a green colour from a rule. A separate rule colours links blue. Why does a link inside the paragraph stay blue?',
        da: 'Et afsnit får en grøn farve fra en regel. En anden regel farver links blå. Hvorfor forbliver et link i afsnittet blåt?',
      },
      options: [
        {
          en: 'The link has its own colour declaration, and a declaration on the element itself is considered before inheritance.',
          da: 'Linket har sin egen farveerklæring, og en erklæring på elementet selv vejes, før arv.',
        },
        {
          en: 'The link selector happens to have higher specificity than the paragraph\u2019s selector.',
          da: 'Link-selektoren har tilfældigvis højere specificitet end afsnittets selektor.',
        },
        { en: 'Inheritance only applies to background colours.', da: 'Arv gælder kun for baggrundsfarver.' },
        { en: 'Green cannot inherit into links.', da: 'Grøn kan ikke arves ind i links.' },
      ],
      answer: 0,
      explanation: {
        en: 'Inheritance only fills properties no declaration supplies. The blue rule matches the link itself, so no comparison of the two selectors\u2019 specificity is needed.',
        da: 'Arv udfylder kun egenskaber, ingen erklæring giver. Den blå regel rammer linket selv, så der behøves ingen sammenligning af de to selektorers specificitet.',
      },
    })),

    // Shorthand properties
    b.single({
      slug: 'padding-two-values',
      section: 'Shorthand properties',
      prompt: {
        en: 'What spacing does this shorthand property give the card?',
        da: 'Hvilken afstand giver denne shorthand-egenskab kortet?',
      },
      code: '.card {\n    padding: 1rem 2rem;\n}',
      language: 'css',
      options: [
        { en: '1rem above and below, 2rem left and right', da: '1rem over og under, 2rem venstre og højre' },
        { en: '2rem above and below, 1rem left and right', da: '2rem over og under, 1rem venstre og højre' },
        { en: '1rem at the top, 2rem at the right, nothing else', da: '1rem i toppen, 2rem til højre, intet andet' },
        { en: '2rem on all four sides', da: '2rem på alle fire sider' },
      ],
      answer: 0,
      explanation: {
        en: 'Two values mean vertical, then horizontal. Four values would run top, right, bottom, left.',
        da: 'To værdier betyder lodret, derefter vandret. Fire værdier betyder top, højre, bund, venstre.',
      },
    }),
    b.single({
      slug: 'shorthand-resets',
      section: 'Shorthand properties',
      prompt: {
        en: 'An element has both classes. What does `background: red` do to the hero image?',
        da: 'Et element har begge klasser. Hvad gør `background: red` ved hero-billedet?',
      },
      code: '.hero {\n    background-image: url("hero.jpg");\n}\n\n.hero.compact {\n    background: red;\n}',
      language: 'css',
      options: [
        {
          en: 'Removes it \u2014 the shorthand resets the sub-properties it does not mention',
          da: 'Fjerner det \u2014 `shorthand`-egenskaben nulstiller de underegenskaber, den ikke nævner',
        },
        { en: 'Keeps it \u2014 only the colour changes', da: 'Beholder det \u2014 kun farven ændres' },
        { en: 'Tints the image red', da: 'Farver billedet rødt' },
        { en: 'Nothing \u2014 background and background-image cannot mix', da: 'Intet \u2014 `background` og `background-image` kan ikke blandes' },
      ],
      answer: 0,
      explanation: {
        en: '`background: red` sets `background-color` but also resets every omitted sub-property, including `background-image`. `background-color: red` would have kept the image.',
        da: '`background: red` sætter `background-color`, men nulstiller også alle udeladte underegenskaber, herunder `background-image`. `background-color: red` havde bevaret billedet.',
      },
    }),
    b.typed({
      slug: 'padding-short-typed',
      section: 'Shorthand properties',
      prompt: {
        en: 'Complete the shorthand property: no padding at the top and bottom, 1rem at the left and right.',
        da: 'Udfyld shorthand-egenskaben: ingen padding over og under, 1rem til venstre og højre.',
      },
      code: '.pill {\n    padding: {{answer}};\n}',
      expected: '0 1rem',
      alternatives: ['0px 1rem', '0rem 1rem', '0 1rem 0', '0 1rem 0 1rem'],
      language: 'css',
      explanation: {
        en: 'Two values run vertical, then horizontal: 0 for top and bottom, 1rem for the sides.',
        da: 'To værdier betyder lodret, derefter vandret: 0 til top og bund, 1rem til siderne.',
      },
    }),

    // Comments, functions, and at-rules
    b.match({
      slug: 'at-rules-roles',
      section: 'Comments, functions, and at-rules',
      prompt: {
        en: 'Match each snippet to its role.',
        da: 'Match hvert uddrag med dets rolle.',
      },
      pairs: [
        [
          { code: '@media (min-width: 48rem) { ... }' },
          {
            en: 'Applies the rules when a condition such as viewport width matches',
            da: 'Anvender reglerne, når en betingelse som viewport-bredde er opfyldt',
          },
        ],
        [
          { code: '@supports (display: grid) { ... }' },
          {
            en: 'Applies the rules when the browser supports a declaration',
            da: 'Anvender reglerne, når browseren understøtter en erklæring',
          },
        ],
        [
          { code: '@font-face { ... }' },
          {
            en: 'Defines a downloadable font',
            da: 'Definerer en downloadbar skrift',
          },
        ],
        [
          { code: '/* mobile first */' },
          {
            en: 'A comment the browser ignores',
            da: 'En kommentar, som browseren ignorerer',
          },
        ],
      ],
      explanation: {
        en: 'At-rules begin with @: @media matches conditions, @supports tests declarations, @font-face declares fonts. Comments use /* ... */ and change nothing.',
        da: 'At-regler begynder med @: @media matcher betingelser, @supports tester erklæringer, @font-face erklærer skrifttyper. Kommentarer bruger /* ... */ og ændrer intet.',
      },
    }),
    b.single({
      slug: 'min-container',
      section: 'Comments, functions, and at-rules',
      prompt: {
        en: 'The containing block is 90rem wide. Which width does the container get, and why?',
        da: 'Containerens containing block er 90rem bred. Hvilken bredde får containeren, og hvorfor?',
      },
      code: '.container {\n    width: min(100% - 2rem, 70rem);\n    margin-inline: auto;\n}',
      language: 'css',
      options: [
        {
          en: 'min() resolves to the smaller argument, so the width is 70rem',
          da: 'min() bliver til det mindste argument, så bredden er 70rem',
        },
        {
          en: 'min() resolves to the larger argument, so the width fills the screen',
          da: 'min() bliver til det største argument, så bredden fylder skærmen',
        },
        {
          en: 'The two arguments are averaged, giving about half the screen',
          da: 'De to argumenter lægges sammen og deles, så bredden bliver omkring halvdelen af skærmen',
        },
        {
          en: 'The width is invalid because two values cannot be compared',
          da: 'Bredden er ugyldig, fordi to værdier ikke kan sammenlignes',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The container is 70rem wide. Here 100% is 90rem, so min() compares 88rem with 70rem and picks 70rem.',
        da: 'Containeren bliver 70rem bred. Her er 100% lig med 90rem, så min() sammenligner 88rem med 70rem og vælger 70rem.',
      },
    }),
    b.single({
      slug: 'calc-valid-syntax',
      section: 'Comments, functions, and at-rules',
      prompt: {
        en: 'A wrapper should be the parent element\u2019s full width minus 2rem. Which width value is valid CSS?',
        da: 'En wrapper skal være forælderelementets fulde bredde minus 2rem. Hvilken breddeværdi er gyldig CSS?',
      },
      options: [
        { en: 'calc(100% - 2rem)', da: 'calc(100% - 2rem)' },
        { en: 'calc(100% -2rem)', da: 'calc(100% -2rem)' },
        { en: 'calc(100%-2rem)', da: 'calc(100%-2rem)' },
        { en: '100% - 2rem', da: '100% - 2rem' },
      ],
      answer: 0,
      explanation: {
        en: 'calc(100% - 2rem) is the valid choice. Put the expression inside a CSS math function and leave spaces on both sides of the subtraction sign.',
        da: 'calc(100% - 2rem) er det gyldige valg. Skriv regneudtrykket i en CSS-regnefunktion, og sæt mellemrum på begge sider af minustegnet.',
      },
    }),
  ],
};
