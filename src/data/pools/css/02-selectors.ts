import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.css.02-selectors';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Type, class, ID, and universal selectors
    b.single({
      slug: 'class-selects-three-articles',
      section: 'Type, class, ID, and universal selectors',
      prompt: {
        en: 'All three articles should share the same card styling. Which selector applies the rule to every article that has card among its classes?',
        da: 'Alle tre article-elementer skal have samme card-styling. Hvilken selektor giver reglen til hvert article-element, der har card blandt sine klasser?',
      },
      code: '<article class="card">First</article>\n<article class="card featured">Second</article>\n<article class="card">Third</article>',
      language: 'html',
      options: [
        { en: '.card', da: '.card' },
        { en: '#card', da: '#card' },
        { en: 'article#card', da: 'article#card' },
        { en: '[card]', da: '[card]' },
      ],
      answer: 0,
      explanation: {
        en: '.card matches all three articles because each has card as a separate class name. #card looks for id="card", which none of them has.',
        da: '.card matcher alle tre artikler, fordi de hver især har card som et selvstændigt klassenavn. #card leder efter id="card", som ingen af dem har.',
      },
    }),
    b.match({
      slug: 'simple-selector-forms',
      section: 'Type, class, ID, and universal selectors',
      prompt: {
        en: 'Match each simple selector with what it selects.',
        da: 'Match hver simpel selektor med det, den vælger.',
      },
      pairs: [
        [{ code: 'p' }, { en: 'Every paragraph element', da: 'Alle p-elementer' }],
        [{ code: '.card' }, { en: 'Every element with card among its classes', da: 'Alle elementer med card blandt sine klasser' }],
        [{ code: '#site-header' }, { en: 'The one element with that ID', da: 'Det ene element med dette ID' }],
        [{ code: '*' }, { en: 'Every element, but not automatically its pseudo-elements', da: 'Alle elementer, men ikke automatisk deres pseudo-elementer' }],
      ],
      explanation: {
        en: 'A type selector names an element, a class selector matches a reusable class token, and an ID selector matches the unique ID. * matches every element, but it does not automatically match their pseudo-elements.',
        da: 'En type-selektor navngiver et element, en klasse-selektor matcher et genbrugeligt class-token, og en ID-selektor matcher det unikke ID. * matcher alle elementer, men ikke automatisk deres pseudoelementer.',
      },
    }),
    retire(b.single({
      slug: 'dot-is-not-in-the-attribute',
      section: 'Type, class, ID, and universal selectors',
      prompt: {
        en: 'The HTML contains class="card". Which statement about the selector .card is correct?',
        da: 'HTML’en indeholder class="card". Hvilket udsagn om selektoren .card er korrekt?',
      },
      options: [
        { en: 'The dot is selector syntax; the class attribute value is card.', da: 'Punktet er selektorsyntaks; værdien i class-attributten er card.' },
        { en: 'The class attribute value is .card, including the dot.', da: 'Værdien i class-attributten er .card, inklusive punktet.' },
        { en: 'The selector matches the element whose ID is card.', da: 'Selektoren matcher elementet, hvis ID er card.' },
        { en: 'The selector matches only when card is the first of several classes.', da: 'Selektoren matcher kun, når card er den første af flere klasser.' },
      ],
      answer: 0,
      explanation: {
        en: 'The dot belongs to CSS selector syntax, not to the HTML value. An element can carry several space-separated classes, and .card matches wherever card appears.',
        da: 'Punktet hører til CSS-syntaksen, ikke til HTML-værdien. Et element kan have flere mellemrumsadskilte klasser, og .card matcher, uanset hvor card står.',
      },
    })),
    b.single({
      slug: 'dot-is-not-in-the-attribute.v2',
      section: 'Type, class, ID, and universal selectors',
      prompt: {
        en: 'The first element has class="card" and the second has id="card". Which statement about the selector .card is correct?',
        da: 'Det første element har class="card", og det andet har id="card". Hvilket udsagn om selektoren .card er korrekt?',
      },
      code: '<p class="card">Card</p>\n<p id="card">Not a class</p>',
      language: 'html',
      options: [
        { en: 'The dot is selector syntax; the class attribute value is card.', da: 'Punktet er selektorsyntaks; værdien i class-attributten er card.' },
        { en: 'The class attribute value is .card, including the dot.', da: 'Værdien i class-attributten er .card, inklusive punktet.' },
        { en: 'The selector matches the element whose ID is card.', da: 'Selektoren matcher elementet, hvis ID er card.' },
        { en: 'The selector matches only when card is the first of several classes.', da: 'Selektoren matcher kun, når card er den første af flere klasser.' },
      ],
      answer: 0,
      explanation: {
        en: 'The dot is part of the CSS selector, not the HTML value. .card matches the first element because its class token is card; the second element has id="card", which .card does not select.',
        da: 'Punktet er en del af CSS-selektoren, ikke HTML-værdien. .card matcher det første element, fordi dets class-token er card; det andet element har id="card", som .card ikke vælger.',
      },
    }),

    // Compound selectors and lists
    retire(b.single({
      slug: 'compound-both-classes-same-element',
      section: 'Compound selectors and lists',
      prompt: {
        en: 'Which selector requires both classes to sit on the same element?',
        da: 'Hvilken selektor kræver, at begge klasser sidder på samme element?',
      },
      options: [
        { en: '.card.featured', da: '.card.featured' },
        { en: '.card .featured', da: '.card .featured' },
        { en: '.card, .featured', da: '.card, .featured' },
        { en: '.card > .featured', da: '.card > .featured' },
      ],
      answer: 0,
      explanation: {
        en: '.card.featured requires both classes on one element. With a space, .featured can be nested anywhere inside .card. With >, it must be a direct child. A comma matches either class.',
        da: '.card.featured kræver begge klasser på samme element. Med mellemrum kan .featured ligge hvor som helst inde i .card. Med > skal det være et direkte barn. Et komma matcher den ene eller den anden klasse.',
      },
    })),
    b.single({
      slug: 'compound-both-classes-same-element.v2',
      section: 'Compound selectors and lists',
      prompt: {
        en: 'Which selector matches only the first article?',
        da: 'Hvilken selektor matcher kun det første article?',
      },
      code: '<article class="card featured">Featured card</article>\n<article class="card">\n    <section class="featured">Nested feature</section>\n</article>',
      language: 'html',
      options: [
        { en: '.card.featured', da: '.card.featured' },
        { en: '.card .featured', da: '.card .featured' },
        { en: '.card, .featured', da: '.card, .featured' },
        { en: '.card > .featured', da: '.card > .featured' },
      ],
      answer: 0,
      explanation: {
        en: 'Only the first article has both classes on the same element. The space and > forms match the nested section, and the comma matches either class.',
        da: 'Kun det første article har begge klasser på samme element. Formerne med mellemrum og > matcher det indlejrede section, og kommaet matcher den ene eller den anden klasse.',
      },
    }),
    b.single({
      slug: 'invalid-selector-in-a-list',
      section: 'Compound selectors and lists',
      prompt: {
        en: 'This rule sits in a stylesheet, but the middle selector misspells the pseudo-class. What does the browser do with the rule?',
        da: 'Denne regel ligger i et stylesheet, men den midterste selektor staver pseudoklassen forkert. Hvad gør browseren med reglen?',
      },
      code: 'h1,\nh2:hoover,\nh3 {\n    line-height: 1.2;\n}',
      language: 'css',
      options: [
        { en: 'It drops the whole rule, so none of the headings gets the declaration.', da: 'Den forkaster hele reglen, så ingen af overskrifterne får deklarationen.' },
        { en: 'It drops only the invalid selector, so h1 and h3 still get the declaration.', da: 'Den forkaster kun den ugyldige selektor, så h1 og h3 får deklarationen.' },
        { en: 'It repairs the typo and reads the middle selector as :hover.', da: 'Den reparerer stavfejlen og læser den midterste selektor som :hover.' },
        { en: 'It applies the declaration to h2 anyway and ignores the unknown state.', da: 'Den anvender deklarationen på h2 alligevel og ignorerer den ukendte tilstand.' },
      ],
      answer: 0,
      explanation: {
        en: 'In an ordinary selector list, one invalid selector invalidates the entire rule, so h1 and h3 lose the declaration too. Forgiving lists, such as the arguments inside :is(), would only drop the invalid item.',
        da: 'I en almindelig selektorliste gør én ugyldig selektor hele reglen ugyldig, så h1 og h3 også mister deklarationen. Tilgivende lister, som argumenterne inde i :is(), ville kun forkaste den ugyldige.',
      },
    }),

    // Combinators
    b.single({
      slug: 'child-combinator-direct-paragraph',
      section: 'Combinators',
      prompt: {
        en: 'The rule .card > p is applied to this markup. Which paragraph does it select?',
        da: 'Reglen .card > p anvendes på denne markup. Hvilket afsnit vælger den?',
      },
      code: '<div class="card">\n    <h2>Title</h2>\n    <p>Introduction</p>\n    <section>\n        <p>Details</p>\n    </section>\n</div>',
      language: 'html',
      options: [
        { en: 'Only the paragraph with Introduction', da: 'Kun afsnittet med Introduction' },
        { en: 'Both paragraphs', da: 'Begge afsnit' },
        { en: 'Only the paragraph with Details', da: 'Kun afsnittet med Details' },
        { en: 'No paragraph', da: 'Ingen af afsnittene' },
      ],
      answer: 0,
      explanation: {
        en: '> selects direct children only. The Introduction paragraph is a child of .card; the Details paragraph sits inside section and is merely a descendant.',
        da: '> vælger kun direkte børn. Afsnittet med Introduction er barn af .card; afsnittet med Details ligger inde i section og er kun et efterkommerelement.',
      },
    }),
    b.match({
      slug: 'combinator-meanings',
      section: 'Combinators',
      prompt: {
        en: 'Match each combinator pattern with its meaning.',
        da: 'Match hvert kombinator-mønster med dets betydning.',
      },
      pairs: [
        [{ code: 'A B' }, { en: 'A B element anywhere inside an A', da: 'Et B-element hvor som helst inde i et A' }],
        [{ code: 'A > B' }, { en: 'A B element directly inside an A', da: 'Et B-element direkte inde i et A' }],
        [{ code: 'A + B' }, { en: 'A B immediately following an A with the same parent', da: 'Et B-element umiddelbart efter et A med samme forælder' }],
        [{ code: 'A ~ B' }, { en: 'Any B following an A with the same parent', da: 'Et vilkårligt B-element efter et A med samme forælder' }],
      ],
      explanation: {
        en: 'The element on the right is selected. The left side constrains where it may sit: anywhere inside, as a direct child, immediately after, or anywhere later among siblings.',
        da: 'Elementet til højre bliver valgt. Venstre side begrænser, hvor det må ligge: hvor som helst inde, som direkte barn, umiddelbart efter eller et vilkårligt sted senere blandt søskende.',
      },
    }),
    b.single({
      slug: 'adjacent-sibling-lead-paragraph',
      section: 'Combinators',
      prompt: {
        en: 'Which selector selects only the lead paragraph that comes immediately after the heading?',
        da: 'Hvilken selektor vælger kun lead-afsnittet, som kommer umiddelbart efter overskriften?',
      },
      code: '<h2>Prices</h2>\n<p class="lead">All prices include VAT.</p>\n<p>Delivery is extra.</p>',
      language: 'html',
      options: [
        { en: 'h2 + p', da: 'h2 + p' },
        { en: 'h2 ~ p', da: 'h2 ~ p' },
        { en: 'h2 p', da: 'h2 p' },
        { en: 'h2 > p', da: 'h2 > p' },
      ],
      answer: 0,
      explanation: {
        en: '+ matches the p immediately after the h2. The general sibling combinator ~ would also match the later delivery paragraph, and the descendant and child forms require the p to be inside the h2.',
        da: '+ matcher det p, der kommer umiddelbart efter h2. Den generelle søskendekombinator ~ ville også matche afsnittet om levering, og formerne med efterkommer og barn kræver, at p ligger inde i h2.',
      },
    }),

    // Attribute selectors
    b.single({
      slug: 'href-ends-with-pdf',
      section: 'Attribute selectors',
      prompt: {
        en: 'Which selector matches only the link whose href ends in .pdf?',
        da: 'Hvilken selektor matcher kun linket, hvis href slutter med .pdf?',
      },
      code: '<a href="files/report.pdf">Annual report</a>\n<a href="pdf-guide.html">PDF guide</a>',
      language: 'html',
      options: [
        { en: 'a[href$=".pdf"]', da: 'a[href$=".pdf"]' },
        { en: 'a[href^=".pdf"]', da: 'a[href^=".pdf"]' },
        { en: 'a[href=".pdf"]', da: 'a[href=".pdf"]' },
        { en: 'a[href~=".pdf"]', da: 'a[href~=".pdf"]' },
      ],
      answer: 0,
      explanation: {
        en: '$= compares the end of the value. ^= compares the start, = needs an exact value, and ~= looks for a word in a whitespace-separated list.',
        da: '$= sammenligner slutningen af værdien. ^= sammenligner starten, = kræver en præcis værdi, og ~= leder efter et ord i en mellemrumsadskilt liste.',
      },
    }),
    b.match({
      slug: 'attribute-operator-meanings',
      section: 'Attribute selectors',
      prompt: {
        en: 'Match each attribute operator with the values it matches.',
        da: 'Match hver attributoperator med de værdier, den matcher.',
      },
      pairs: [
        [{ code: '[attr^="pre"]' }, { en: 'A value starting with pre', da: 'En værdi, der starter med pre' }],
        [{ code: '[attr$="end"]' }, { en: 'A value ending in end', da: 'En værdi, der slutter med end' }],
        [{ code: '[attr*="mid"]' }, { en: 'A value containing mid as a substring', da: 'En værdi, der indeholder mid som delstreng' }],
        [{ code: '[attr~="word"]' }, { en: 'The word word in a whitespace-separated list', da: 'Ordet word i en mellemrumsadskilt liste' }],
      ],
      explanation: {
        en: 'The operator inside the brackets chooses the comparison: prefix, suffix, substring or whole word.',
        da: 'Operatoren mellem de kantede parenteser vælger sammenligningen: præfiks, suffiks, delstreng eller helt ord.',
      },
    }),
    retire(b.single({
      slug: 'class-token-not-substring',
      section: 'Attribute selectors',
      prompt: {
        en: 'Elements with class="card featured" must be styled, but an element with class="discard" must not. Which selector does the job?',
        da: 'Elementer med class="card featured" skal styles, men et element med class="discard" må ikke. Hvilken selektor klarer opgaven?',
      },
      options: [
        { en: '.card', da: '.card' },
        { en: '[class*="card"]', da: '[class*="card"]' },
        { en: '[class="card"]', da: '[class="card"]' },
        { en: '[class$="card"]', da: '[class$="card"]' },
      ],
      answer: 0,
      explanation: {
        en: '.card matches the class token card. [class*="card"] also finds the substring inside discard, [class="card"] demands the whole attribute to equal card, and [class$="card"] also matches discard.',
        da: '.card matcher class-tokenet card. [class*="card"] finder også delstrengen inde i discard, [class="card"] kræver, at hele attributten er lig card, og [class$="card"] matcher også discard.',
      },
    })),
    b.single({
      slug: 'class-token-not-substring.v2',
      section: 'Attribute selectors',
      prompt: {
        en: 'The first article must be styled and the second must not. Which selector does the job?',
        da: 'Det første article skal styles, og det andet må ikke. Hvilken selektor klarer opgaven?',
      },
      code: '<article class="card featured">Card</article>\n<article class="discard">Discard</article>',
      language: 'html',
      options: [
        { en: '.card', da: '.card' },
        { en: '[class*="card"]', da: '[class*="card"]' },
        { en: '[class="card"]', da: '[class="card"]' },
        { en: '[class$="card"]', da: '[class$="card"]' },
      ],
      answer: 0,
      explanation: {
        en: '.card matches the class token card in the first article. [class*="card"] also matches the substring inside discard, [class="card"] requires the whole attribute to equal card, and [class$="card"] also matches discard.',
        da: '.card matcher class-tokenet card i det første article. [class*="card"] matcher også delstrengen inde i discard, [class="card"] kræver, at hele attributten er lig card, og [class$="card"] matcher også discard.',
      },
    }),
    b.matrix({
      slug: 'attribute-selector-claims',
      section: 'Attribute selectors',
      prompt: {
        en: 'Is each statement about attribute selectors true or false?',
        da: 'Er hvert udsagn om attributselektorer sandt eller falsk?',
      },
      rows: [
        [{ en: '[disabled] matches whenever the attribute is present.', da: '[disabled] matcher, når attributten er til stede.' }, 0],
        [{ en: '[lang|="en"] matches both en and en-GB.', da: '[lang|="en"] matcher både en og en-GB.' }, 0],
        [{ en: '[type="EMAIL" i] compares case-insensitively.', da: '[type="EMAIL" i] sammenligner uden forskel på store og små bogstaver.' }, 0],
        [{ en: '[class*="card"] matches only the whole class token card.', da: '[class*="card"] matcher kun det hele class-token card.' }, 1],
      ],
      explanation: {
        en: 'A bare attribute test checks presence. |= allows an exact value or a value with that prefix plus a hyphen, and the i flag ignores ASCII case. *= searches a substring and can match discard.',
        da: 'En attributtest uden operator kontrollerer, om attributten findes. |= tillader en præcis værdi eller en værdi med præfikset plus bindestreg, og i-flaget ignorerer ASCII-forskel i store og små bogstaver. *= søger en delstreng og kan matche discard.',
      },
    }),

    // State pseudo-classes
    b.single({
      slug: 'keyboard-focus-style',
      section: 'State pseudo-classes',
      prompt: {
        en: 'The stylesheet sets a hover effect for this link. Which pseudo-class should it add to style keyboard focus?',
        da: 'Stylesheetet giver dette link en hover-effekt. Hvilken pseudoklasse skal det tilføje for at style tastaturfokus?',
      },
      code: 'a {\n    color: #1d4ed8;\n}\n\na:hover {\n    text-decoration-thickness: 2px;\n}',
      language: 'css',
      options: [
        { en: 'a:focus-visible', da: 'a:focus-visible' },
        { en: 'a:hover', da: 'a:hover' },
        { en: 'a:active', da: 'a:active' },
        { en: 'a:visited', da: 'a:visited' },
      ],
      answer: 0,
      explanation: {
        en: 'Use a:focus-visible to style the focused link when the browser expects a visible focus indicator, such as when you reach it with Tab. A hover rule only reacts to the pointer.',
        da: 'Brug a:focus-visible til at style linket, når det har fokus, og browseren forventer en synlig fokusindikator, for eksempel når du når linket med Tab. En hover-regel reagerer kun på markøren.',
      },
    }),
    b.single({
      slug: 'active-is-not-current-page',
      section: 'State pseudo-classes',
      prompt: {
        en: 'A student writes a:active { font-weight: 700; } to mark the page the visitor is currently on. What does :active actually match?',
        da: 'En studerende skriver a:active { font-weight: 700; } for at markere den side, den besøgende er på. Hvad matcher :active egentlig?',
      },
      code: 'a:active {\n    font-weight: 700;\n}',
      language: 'css',
      options: [
        { en: 'A link while it is being activated or pressed', da: 'Et link, mens det bliver aktiveret eller trykket ned' },
        { en: 'The page that is currently open', da: 'Den side, der er åben i øjeblikket' },
        { en: 'A link the visitor has visited before', da: 'Et link, den besøgende har besøgt før' },
        { en: 'A link that holds keyboard focus', da: 'Et link, der har tastaturfokus' },
      ],
      answer: 0,
      explanation: {
        en: ':active describes activation, such as a pressed link. Visited history belongs to :visited, and the current page needs a class, aria-current or similar marker instead.',
        da: ':active beskriver aktivering, for eksempel et link, der trykkes ned. Besøgshistorik hører til :visited, og den aktuelle side skal markeres med en klasse, aria-current eller lignende.',
      },
    }),
    b.multi({
      slug: 'state-pseudo-classes',
      section: 'State pseudo-classes',
      prompt: {
        en: 'Which of these are state pseudo-classes that match a user or interaction state? Select all that apply.',
        da: 'Hvilke pseudoklasser matcher en bruger- eller interaktionstilstand? Vælg alle, der passer.',
      },
      options: [
        { en: ':hover', da: ':hover' },
        { en: ':focus-visible', da: ':focus-visible' },
        { en: ':checked', da: ':checked' },
        { en: ':first-child', da: ':first-child' },
        { en: ':nth-child(2)', da: ':nth-child(2)' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Hover, focus-visible and checked all depend on state or interaction. first-child and nth-child depend on an element’s position among its siblings, so they are structural.',
        da: 'Hover, focus-visible og checked afhænger alle af tilstand eller interaktion. first-child og nth-child afhænger af elementets placering blandt søskende og er derfor strukturelle.',
      },
    }),

    // Structural pseudo-classes
    b.single({
      slug: 'nth-child-counts-all-siblings',
      section: 'Structural pseudo-classes',
      prompt: {
        en: 'Which paragraph does .card p:nth-child(2) match in this markup?',
        da: 'Hvilket afsnit matcher .card p:nth-child(2) i denne markup?',
      },
      code: '<div class="card">\n    <h2>Title</h2>\n    <p>First paragraph</p>\n    <p>Second paragraph</p>\n</div>',
      language: 'html',
      options: [
        { en: 'The first paragraph, because it is the second element child', da: 'Det første afsnit, fordi det er det andet elementbarn' },
        { en: 'The second paragraph, because it is the second p', da: 'Det andet afsnit, fordi det er det andet p' },
        { en: 'Both paragraphs', da: 'Begge afsnit' },
        { en: 'No paragraph, because the h2 is not a p', da: 'Intet afsnit, fordi h2 ikke er et p' },
      ],
      answer: 0,
      explanation: {
        en: ':nth-child(2) first finds the second element child, which is the first paragraph, and then checks that it is a p. To count paragraphs only, use p:nth-of-type(2).',
        da: ':nth-child(2) finder først det andet elementbarn, som er det første afsnit, og kontrollerer derefter, at det er et p. Skal der kun tælles p-elementer, bruges p:nth-of-type(2).',
      },
    }),
    b.matrix({
      slug: 'nth-child-claims',
      section: 'Structural pseudo-classes',
      prompt: {
        en: 'Is each statement about structural pseudo-classes true or false?',
        da: 'Er hvert udsagn om strukturelle pseudoklasser sandt eller falsk?',
      },
      rows: [
        [{ en: ':nth-child() counts element siblings starting at 1.', da: ':nth-child() tæller elementer blandt søskende og starter ved 1.' }, 0],
        [{ en: 'Text nodes and comments count as children for :nth-child().', da: 'Tekstknuder og kommentarer tælles som børn af :nth-child().' }, 1],
        [{ en: 'p:nth-of-type(2) matches the second paragraph among its siblings.', da: 'p:nth-of-type(2) matcher det andet p-element blandt søskende.' }, 0],
        [{ en: 'p:nth-child(2) matches a p only when it is the second element child.', da: 'p:nth-child(2) matcher kun et p, når det er det andet elementbarn.' }, 0],
        [{ en: ':nth-child(2n + 1) and :nth-child(odd) select the same elements.', da: ':nth-child(2n + 1) og :nth-child(odd) vælger de samme elementer.' }, 0],
      ],
      explanation: {
        en: ':nth-child() counts all element siblings and starts at 1; text and comments are ignored. :nth-of-type() counts only siblings of the same element type, and patterns such as odd, even, 2n and 3n + 1 are allowed.',
        da: ':nth-child() tæller alle elementer blandt søskende og starter ved 1; tekst og kommentarer ignoreres. :nth-of-type() tæller kun søskende af samme elementtype, og mønstre som odd, even, 2n og 3n + 1 er tilladte.',
      },
    }),

    // :is(), :where(), :not(), and :has()
    b.single({
      slug: 'has-selects-the-field',
      section: '`:is()`, `:where()`, `:not()`, and `:has()`',
      prompt: {
        en: 'The label around the focused input should change colour. Which selector targets that label?',
        da: 'Labelen omkring det fokuserede inputfelt skal skifte farve. Hvilken selektor rammer den label?',
      },
      code: '<label class="field">\n    Email\n    <input type="email">\n</label>\n<label class="field">\n    Name\n    <input type="text">\n</label>',
      language: 'html',
      options: [
        { en: '.field:has(input:focus)', da: '.field:has(input:focus)' },
        { en: '.field input:focus', da: '.field input:focus' },
        { en: '.field + input:focus', da: '.field + input:focus' },
        { en: '.field:not(input:focus)', da: '.field:not(input:focus)' },
      ],
      answer: 0,
      explanation: {
        en: ':has() anchors a relative selector on the element being matched, so the label itself is selected when it contains a focused input. .field input:focus styles the input instead.',
        da: ':has() forankrer en relativ selektor i det element, der matches, så selve labelen vælges, når den indeholder et fokuseret inputfelt. .field input:focus styler derimod inputfeltet.',
      },
    }),
    { ...b.match({
      slug: 'functional-pseudo-class-roles',
      section: '`:is()`, `:where()`, `:not()`, and `:has()`',
      prompt: {
        en: 'Match each functional pseudo-class with its role.',
        da: 'Match hver funktionel pseudo-klasse med dens rolle.',
      },
      pairs: [
        [{ code: ':is(h1, h2, h3)' }, { en: 'Matches any selector in the list', da: 'Matcher en vilkårlig selektor i listen' }],
        [{ code: ':where(.prose) p' }, { en: 'Matches like .prose p but adds zero specificity', da: 'Matcher som .prose p, men tilføjer nul specificitet' }],
        [{ code: '.card:not(.featured)' }, { en: 'Excludes elements that match the argument', da: 'Udelukker elementer, der matcher argumentet' }],
        [{ code: '.field:has(input:focus)' }, { en: 'Matches an element by a relative selector anchored to it', da: 'Matcher et element ud fra en relativ selektor forankret i det' }],
        [{ code: 'h2:has(+ p)' }, { en: 'Matches an h2 immediately followed by a p', da: 'Matcher et h2, der umiddelbart efterfølges af et p' }],
      ],
      explanation: {
        en: ':is() offers alternatives, :where() does the same with zero specificity, :not() subtracts matches, and :has() looks at related elements from the anchor outward, including siblings, as in h2:has(+ p).',
        da: ':is() giver alternativer, :where() gør det samme med nul specificitet, :not() trækker matches fra, og :has() ser på relaterede elementer ud fra ankeret, også søskende, som i h2:has(+ p).',
      },
    }), retired: true },
    b.match({
      slug: 'functional-pseudo-class-roles-specific-matches',
      section: '`:is()`, `:where()`, `:not()`, and `:has()`',
      prompt: {
        en: 'Match each selector to what it matches and, where relevant, how it affects specificity.',
        da: 'Match hver selektor med det, den vælger, og hvordan den eventuelt påvirker specificiteten.',
      },
      pairs: [
        [{ code: ':is(h1, h2, h3)' }, { en: 'Matches an h1, h2 or h3', da: 'Matcher et h1-, h2- eller h3-element' }],
        [{ code: ':where(.prose) p' }, { en: 'Matches paragraphs inside .prose, with specificity only from p', da: 'Matcher afsnit inde i .prose, hvor kun p giver specificitet' }],
        [{ code: '.card:not(.featured)' }, { en: 'Matches cards that do not have the featured class', da: 'Matcher kort uden klassen featured' }],
        [{ code: '.field:has(input:focus)' }, { en: 'Matches fields that contain a focused input', da: 'Matcher felter, der indeholder et input med fokus' }],
        [{ code: 'h2:has(+ p)' }, { en: 'Matches an h2 immediately followed by a p', da: 'Matcher et h2-element lige før et p-element' }],
      ],
      explanation: {
        en: '`:is()` accepts any of its listed selectors. `:where(.prose)` adds no specificity, but the `p` outside it still counts. `:not()` excludes matches. `:has()` checks related elements, such as a descendant or the next sibling.',
        da: '`:is()` matcher, hvis en af selektorerne i listen matcher. `:where(.prose)` giver ingen specificitet, men `p` udenfor tæller stadig. `:not()` udelukker matches. `:has()` ser på relaterede elementer, f.eks. en efterkommer eller den næste søskende.',
      },
    }),
    { ...b.typed({
      slug: 'zero-specificity-heading-list',
      section: '`:is()`, `:where()`, `:not()`, and `:has()`',
      prompt: {
        en: 'Write the selector, without a declaration block, that matches h1, h2 and h3 and contributes zero specificity. Use :where().',
        da: 'Skriv selektoren uden deklarationsblok, som matcher h1, h2 og h3 og bidrager med nul specificitet. Brug :where().',
      },
      language: 'css',
      code: '{{answer}} {\n    text-wrap: balance;\n}',
      expected: ':where(h1, h2, h3)',
      alternatives: [':where(h1), :where(h2), :where(h3)'],
      explanation: {
        en: ':where() matches its argument list like :is(), but its specificity is always zero, so it never makes later overrides harder.',
        da: ':where() matcher sin argumentliste som :is(), men specificiteten er altid nul, så den gør aldrig senere tilsidesættelser sværere.',
      },
    }), retired: true },
    b.single({
      slug: 'choose-zero-specificity-headings',
      section: '`:is()`, `:where()`, `:not()`, and `:has()`',
      prompt: {
        en: 'Which valid selector matches the h1, h2 and h3 elements with zero specificity?',
        da: 'Hvilken gyldig selektor matcher h1-, h2- og h3-elementer med nul specificitet?',
      },
      options: [
        { en: ':where(h1, h2, h3)', da: ':where(h1, h2, h3)' },
        { en: ':is(h1, h2, h3)', da: ':is(h1, h2, h3)' },
        { en: ': where(h1, h2, h3)', da: ': where(h1, h2, h3)' },
        { en: ':where(h1 h2 h3)', da: ':where(h1 h2 h3)' },
      ],
      answer: 0,
      explanation: {
        en: ':where() has zero specificity, and commas match any of the three element names. Spaces between names express ancestry, and a space after the colon makes the selector invalid.',
        da: ':where() har nul specificitet, og kommaerne gør, at hvert af de tre elementnavne kan matche. Mellemrum mellem navnene angiver forfædre, og mellemrum efter kolon gør selektoren ugyldig.',
      },
    }),

    // Pseudo-elements
    b.bug({
      slug: 'before-with-content-none',
      section: 'Pseudo-elements',
      prompt: {
        en: 'The card should show a 4px decorative bar above its content, but no bar appears. Mark the line with the bug.',
        da: 'Kortet skal vise en dekorativ bjælke på 4px over indholdet, men der vises ingen bjælke. Markér linjen med fejlen.',
      },
      language: 'css',
      code: '.card::before {\n    content: none;\n    display: block;\n    height: 4px;\n    background-color: #2563eb;\n}',
      line: 2,
      explanation: {
        en: '`content: none` generates no box for `::before`. A pseudo-element needs a `content` value, even an empty string: `content: ""`.',
        da: '`content: none` gør, at `::before` ikke danner en boks. Sæt `content` til en tom streng (`content: ""`) for at danne en boks uden tekst.',
      },
    }),
    b.single({
      slug: 'marker-pseudo-element',
      section: 'Pseudo-elements',
      prompt: {
        en: 'Which selector styles only the marker of each list item?',
        da: 'Hvilken selektor styler kun markøren for hvert listeelement?',
      },
      options: [
        { en: 'li::marker', da: 'li::marker' },
        { en: 'li:marker', da: 'li:marker' },
        { en: 'li::before', da: 'li::before' },
        { en: 'li:first-child', da: 'li:first-child' },
      ],
      answer: 0,
      explanation: {
        en: '`::marker` selects the list marker. It requires two colons. `::before` can generate a separate box before the list item’s content.',
        da: '`::marker` vælger listens markør og kræver to koloner. `::before` kan danne en separat boks før listeelementets indhold.',
      },
    }),
    b.single({
      slug: 'selection-and-placeholder-pseudo-elements',
      section: 'Pseudo-elements',
      prompt: {
        en: 'The placeholder text in an input should be grey, and text the user has selected should get a yellow background. Which pair of selectors fits?',
        da: 'Pladsholder-teksten i et inputfelt skal være grå, og tekst, brugeren har markeret, skal have gul baggrund. Hvilket par selektorer passer?',
      },
      options: [
        { en: 'input::placeholder and ::selection', da: 'input::placeholder og ::selection' },
        { en: 'input:placeholder and :selection', da: 'input:placeholder og :selection' },
        { en: 'input::hint and ::marked', da: 'input::hint og ::marked' },
        { en: 'input::placeholder and ::highlight', da: 'input::placeholder og ::highlight' },
      ],
      answer: 0,
      explanation: {
        en: '`input::placeholder` styles the placeholder text. `::selection` styles selected text. Both pseudo-elements require two colons.',
        da: '`input::placeholder` styler pladsholderteksten. `::selection` styler markeret tekst. Begge pseudoelementer kræver to koloner.',
      },
    }),
  ],
};
