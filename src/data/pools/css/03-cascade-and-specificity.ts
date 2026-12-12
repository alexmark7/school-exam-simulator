import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.css.03-cascade-and-specificity';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Origin and importance
    retire(b.matrix({
      slug: 'origin-ladder-facts',
      section: 'Origin and importance',
      prompt: {
        en: 'Is each statement about the cascade\u2019s first stage true or false?',
        da: 'Er hvert udsagn om kaskadens f\u00f8rste trin sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Normal user-agent declarations (browser defaults) are the weakest normal origin.',
            da: 'Normale brugeragent-erkl\u00e6ringer (browserens standarder) er den svageste normale oprindelse.',
          },
          0,
        ],
        [
          {
            en: 'Normal author declarations beat normal user declarations.',
            da: 'Normale forfatter-erkl\u00e6ringer sl\u00e5r normale bruger-erkl\u00e6ringer.',
          },
          0,
        ],
        [
          {
            en: '!important makes a selector more specific.',
            da: '!important g\u00f8r en selektor mere specifik.',
          },
          1,
        ],
        [
          {
            en: 'While it supplies the value, a running transition can beat even an important declaration.',
            da: 'Mens den leverer v\u00e6rdien, kan en k\u00f8rende transition sl\u00e5 selv en vigtig erkl\u00e6ring.',
          },
          0,
        ],
        [
          {
            en: 'Values from a keyframe animation beat normal author declarations but not important ones.',
            da: 'V\u00e6rdier fra en keyframe-animation sl\u00e5r normale forfatter-erkl\u00e6ringer, men ikke vigtige erklæringer.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'For normal declarations, the site beats the user stylesheet, which beats browser defaults. Keyframe animation values outrank normal declarations. Declarations with !important beat animation values, but a running transition can override even those.',
        da: 'For normale deklarationer har webstedets CSS forrang over brugerens stylesheet, som har forrang over browserens standarder. Værdier fra keyframe-animationer har forrang over normale deklarationer. Deklarationer med !important har forrang over animationer, men en aktiv overgang kan også tilsidesætte dem.',
      },
    })),
    b.single({
      slug: 'origin-ladder-facts.v2',
      section: 'Origin and importance',
      prompt: {
        en: 'All four declarations match the same paragraph. Which colour does the browser use?',
        da: 'Alle fire erklæringer matcher samme afsnit. Hvilken farve bruger browseren?',
      },
      code: '/* Browser default */\np { color: black; }\n\n/* Reader user stylesheet */\np { color: blue; }\n\n/* Site stylesheet */\np { color: green; }\n\n/* Site stylesheet */\np { color: red !important; }',
      language: 'css',
      options: [
        { en: 'Black — the normal user-agent declaration', da: 'Sort — den normale brugeragent-erklæring' },
        { en: 'Blue — the normal user declaration', da: 'Blå — den normale bruger-erklæring' },
        { en: 'Green — the normal author declaration', da: 'Grøn — den normale forfatter-erklæring' },
        { en: 'Red — the important author declaration', da: 'Rød — den vigtige forfatter-erklæring' },
      ],
      answer: 3,
      explanation: {
        en: 'The `!important` author declaration takes precedence over all three normal declarations. Red would still win without `!important`: the two author rules have equal specificity, and the red rule comes last.',
        da: 'Forfatterens `!important`-deklaration har forrang for alle tre normale deklarationer. Rød ville også vinde uden `!important`: De to forfatterregler har samme specificitet, og den røde regel står sidst.',
      },
    }),
    b.single({
      slug: 'important-beats-default',
      section: 'Origin and importance',
      prompt: {
        en: 'The site sets .notice with an important dark red. The browser\u2019s default stylesheet colours text black. What colour is a .notice element\u2019s text?',
        da: 'Sitet s\u00e6tter .notice med en vigtig m\u00f8rker\u00f8d farve. Browserens standardstylesheet farver tekst sort. Hvilken farve har teksten i et .notice-element?',
      },
      code: '.notice {\n    color: #7f1d1d !important;\n}',
      language: 'css',
      options: [
        { en: 'Black, because browser defaults always apply first', da: 'Sort, fordi browserens standarder altid g\u00e6lder f\u00f8rst' },
        {
          en: 'Dark red, because an important author declaration beats a normal user-agent declaration',
          da: 'M\u00f8rker\u00f8d, fordi en vigtig forfatter-erkl\u00e6ring sl\u00e5r en normal brugeragent-erkl\u00e6ring',
        },
        { en: 'Neither colour is applied \u2014 the declarations conflict', da: 'Ingen af farverne anvendes \u2014 erkl\u00e6ringerne strider' },
        {
          en: 'It depends on which stylesheet was downloaded last',
          da: 'Det afh\u00e6nger af, hvilket stylesheet der blev hentet sidst',
        },
      ],
      answer: 1,
      explanation: {
        en: 'Origin and importance are compared before anything else: important author declarations beat normal user-agent declarations, so the dark red wins.',
        da: 'Oprindelse og vigtighed sammenlignes f\u00f8rst: vigtige forfatter-erkl\u00e6ringer sl\u00e5r normale brugeragent-erkl\u00e6ringer, s\u00e5 den m\u00f8rker\u00f8de vinder.',
      },
    }),
    retire(b.single({
      slug: 'important-user-wins',
      section: 'Origin and importance',
      prompt: {
        en: 'A reader\u2019s user stylesheet sets body { font-size: 120% !important; }. The site sets body { font-size: 100% !important; }. Which font size applies?',
        da: 'L\u00e6serens bruger-stylesheet s\u00e6tter body { font-size: 120% !important; }. Sitet s\u00e6tter body { font-size: 100% !important; }. Hvilken skriftst\u00f8rrelse g\u00e6lder?',
      },
      options: [
        { en: '100% \u2014 the site always beats the reader', da: '100% \u2014 sitet sl\u00e5r altid l\u00e6seren' },
        {
          en: '100% \u2014 two important declarations cancel out',
          da: '100% \u2014 to vigtige erkl\u00e6ringer annullerer hinanden',
        },
        {
          en: '120% \u2014 for important declarations the origin order reverses, so the user wins',
          da: '120% \u2014 for vigtige erkl\u00e6ringer vender oprindelsesr\u00e6kkef\u00f8lgen om, s\u00e5 brugeren vinder',
        },
        {
          en: 'Whichever rule appears later in source order',
          da: 'Den regel, der st\u00e5r sidst i kilder\u00e6kkef\u00f8lgen',
        },
      ],
      answer: 2,
      explanation: {
        en: 'Important user declarations sit above important author declarations. The reversed order is exactly what lets a reader\u2019s important override beat the site\u2019s important styling.',
        da: 'Brugerens deklaration med `!important` har forrang over webstedets deklaration med `!important`. Derfor kan læseren tilsidesætte webstedets stil.',
      },
    })),
    b.single({
      slug: 'important-user-wins.v2',
      section: 'Origin and importance',
      prompt: {
        en: 'The reader\u2019s user stylesheet and the site stylesheet both set body text with !important. Which declaration supplies the body font size?',
        da: 'Læserens brugerstylesheet og sitets stylesheet sætter begge body-tekst med !important. Hvilken erklæring leverer body\u2019s fontstørrelse?',
      },
      code: '/* Reader user stylesheet */\nbody { font-size: 120% !important; }\n\n/* Site stylesheet */\nbody { font-size: 100% !important; }',
      language: 'css',
      options: [
        { en: 'The reader\u2019s 120% important declaration', da: 'Læserens vigtige 120%-erklæring' },
        { en: 'The site\u2019s 100% important declaration', da: 'Sitets vigtige 100%-erklæring' },
        { en: 'The later declaration in source order', da: 'Den senere erklæring i kilderækkefølgen' },
        { en: 'The browser\u2019s default 16px', da: 'Browserens standard på 16px' },
      ],
      answer: 0,
      explanation: {
        en: 'Both declarations are important, so origin decides before source order: important user declarations outrank important author declarations. With the 16px browser default, 120% computes to 19.2px.',
        da: 'Begge erklæringer er vigtige, så oprindelsen afgør før kilderækkefølgen: vigtige brugererklæringer har forrang over vigtige forfattererklæringer. Med browserens standard på 16px beregnes 120 % til 19,2px.',
      },
    }),
    b.categorise({
      slug: 'origin-sort',
      section: 'Origin and importance',
      prompt: {
        en: 'Sort each declaration by cascade origin. The browser applies the reader’s custom stylesheet and enabled override at user origin.',
        da: 'Sortér hver deklaration efter dens oprindelse i kaskaden. Browseren anvender læserens eget stylesheet og den aktiverede tilsidesættelse som bruger-CSS.',
      },
      categories: [
        { en: 'User-agent (the browser)', da: 'Brugeragent (browseren)' },
        { en: 'User (the reader)', da: 'Bruger (l\u00e6seren)' },
        { en: 'Author (the site)', da: 'Forfatter (sitet)' },
      ],
      items: [
        [
          { en: 'The browser\u2019s built-in default stylesheet', da: 'Browserens indbyggede standardstylesheet' },
          0,
        ],
        [{ en: 'The site\u2019s styles.css', da: 'Sitets styles.css' }, 2],
        [
          {
            en: 'A stylesheet the reader installed to restyle every site',
            da: 'Et stylesheet, l\u00e6seren har installeret for at ændre stilen på alle sites',
          },
          1,
        ],
        [{ en: 'CSS written inside the page itself', da: 'CSS skrevet inde i selve siden' }, 2],
        [
          {
            en: 'A browser override the reader switched on',
            da: 'En browser-override, som l\u00e6seren har sl\u00e5et til',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Browser defaults are user-agent; the reader\u2019s own stylesheets and equivalent browser overrides are user; the site\u2019s files and page-internal CSS are author.',
        da: 'Browserens standarder er brugeragent; l\u00e6serens egne stylesheets og tilsvarende browser-overrides er bruger; sitets filer og CSS inde i siden er forfatter.',
      },
    }),

    // Layers and inline declarations
    retire(b.single({
      slug: 'layer-beats-id',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'A button with id="save" matches both rules. What colour is its text?',
        da: 'En knap med id="save" matcher begge regler. Hvilken farve f\u00e5r dens tekst?',
      },
      code: '@layer base, components;\n\n@layer base {\n    #save { color: green; }\n}\n\n@layer components {\n    button { color: blue; }\n}',
      language: 'css',
      options: [
        {
          en: 'Green \u2014 the ID selector is the most specific, and specificity decides first',
          da: 'Gr\u00f8n \u2014 ID-selektoren er den mest specifikke, og specificitet afg\u00f8rer f\u00f8rst',
        },
        {
          en: 'Blue \u2014 for normal rules the later layer wins before specificity is considered',
          da: 'Bl\u00e5 \u2014 for normale regler vinder det senere lag, f\u00f8r specificitet overhovedet ses p\u00e5',
        },
        { en: 'No colour \u2014 the two declarations cancel out', da: 'Ingen farve \u2014 de to erkl\u00e6ringer oph\u00e6ver hinanden' },
        {
          en: 'Green \u2014 the base layer is declared first and therefore strongest',
          da: 'Gr\u00f8n \u2014 base-laget erkl\u00e6res f\u00f8rst og er derfor st\u00e6rkest',
        },
      ],
      answer: 1,
      explanation: {
        en: 'The button text is blue. Both declarations are normal site rules, so the later components layer wins before the browser compares #save with button.',
        da: 'Knappens tekst bliver blå. Begge deklarationer er normale regler fra webstedet, så det senere components-lag vinder, før browseren sammenligner #save med button.',
      },
    })),
    b.single({
      slug: 'layer-beats-id.v2',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'A button with id="save" matches both layer rules. What colour is its text?',
        da: 'En knap med id="save" matcher begge lagregler. Hvilken farve får dens tekst?',
      },
      code: '@layer base, components;\n\n@layer base {\n    #save { color: green; }\n}\n\n@layer components {\n    button { color: blue; }\n}',
      language: 'css',
      options: [
        { en: 'Green — the ID selector is the most specific', da: 'Grøn — ID-selektoren er den mest specifikke' },
        { en: 'Blue — the later layer wins before specificity is considered', da: 'Blå — det senere lag vinder, før specificiteten ses på' },
        { en: 'Purple — the two layer rules combine', da: 'Lilla — de to lagregler kombineres' },
        { en: 'Black — layers disable specificity', da: 'Sort — lag deaktiverer specificitet' },
      ],
      answer: 1,
      explanation: {
        en: 'Both declarations are normal site rules. The components layer is later, so it wins before the browser compares #save with button; specificity never reaches the ID.',
        da: 'Begge erklæringer er normale regler fra webstedet. components-laget ligger senere og vinder derfor, før browseren sammenligner #save med button; specificiteten når aldrig ID’et.',
      },
    }),
    retire(b.single({
      slug: 'important-author-beats-inline',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'The page has this inline style, and the stylesheet declares p { color: red !important; } for the same paragraph. What colour is the text?',
        da: 'Siden har denne inline-stil, og stylesheetet erkl\u00e6rer p { color: red !important; } for samme afsnit. Hvilken farve f\u00e5r teksten?',
      },
      code: '<p style="color: purple;">Message</p>',
      language: 'html',
      options: [
        {
          en: 'Purple \u2014 inline declarations always beat stylesheet rules',
          da: 'Lilla \u2014 inline-erkl\u00e6ringer sl\u00e5r altid stylesheet-regler',
        },
        {
          en: 'Red \u2014 an important author rule can beat a normal inline declaration',
          da: 'R\u00f8d \u2014 en vigtig forfatterregel kan sl\u00e5 en normal inline-erkl\u00e6ring',
        },
        { en: 'Neither applies \u2014 the conflict is dropped', da: 'Ingen g\u00e6lder \u2014 konflikten droppes' },
        {
          en: 'Purple \u2014 inline declarations are outside the cascade',
          da: 'Lilla \u2014 inline-erkl\u00e6ringer er uden for kaskaden',
        },
      ],
      answer: 1,
      explanation: {
        en: 'A normal inline declaration beats normal stylesheet rules, but importance is compared before that step: an important author rule beats a normal inline declaration.',
        da: 'En normal inline-erkl\u00e6ring sl\u00e5r normale stylesheet-regler, men vigtighed sammenlignes f\u00f8r det trin: en vigtig forfatterregel sl\u00e5r en normal inline-erkl\u00e6ring.',
      },
    })),
    b.single({
      slug: 'important-author-beats-inline.v2',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'The paragraph has an inline style and matches the important stylesheet rule. What colour is its text?',
        da: 'Afsnittet har en inline-stil og matcher den vigtige stylesheet-regel. Hvilken farve får teksten?',
      },
      code: '<style>\n    p { color: red !important; }\n</style>\n<p style="color: purple;">Message</p>',
      language: 'html',
      options: [
        { en: 'Red — the important author rule beats the normal inline declaration', da: 'Rød — den vigtige forfatterregel slår den normale inline-erklæring' },
        { en: 'Purple — inline declarations always win', da: 'Lilla — inline-erklæringer vinder altid' },
        { en: 'Blue — the browser default wins', da: 'Blå — browserens standard vinder' },
        { en: 'Black — the conflict is dropped', da: 'Sort — konflikten droppes' },
      ],
      answer: 0,
      explanation: {
        en: 'A normal inline declaration outranks normal stylesheet rules, but importance is compared first. The stylesheet declaration is important, so red wins over the normal purple inline style.',
        da: 'En normal inline-erklæring har forrang over normale stylesheet-regler, men vigtigheden sammenlignes først. Stylesheet-erklæringen er vigtig, så rød vinder over den normale lilla inline-stil.',
      },
    }),
    retire(b.matrix({
      slug: 'precedence-pairs',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'Both declarations in each row apply to the same property and element, in the same author origin and encapsulation context. Which declaration wins?',
        da: 'Begge deklarationer på hver række gælder samme egenskab og element, i samme forfatteroprindelse og indkapslingskontekst. Hvilken deklaration vinder?',
      },
      columns: [
        { en: 'The first one wins', da: 'Den f\u00f8rste vinder' },
        { en: 'The second one wins', da: 'Den anden vinder' },
      ],
      rows: [
        [
          {
            en: 'A normal unlayered stylesheet declaration vs a normal declaration in the earliest layer',
            da: 'En normal erkl\u00e6ring uden for lag mod en normal erkl\u00e6ring i det tidligste lag',
          },
          0,
        ],
        [
          {
            en: 'A normal declaration in a later layer vs a normal declaration in an earlier layer',
            da: 'En normal erkl\u00e6ring i et senere lag mod en normal erkl\u00e6ring i et tidligere lag',
          },
          0,
        ],
        [
          {
            en: 'An important declaration in an earlier layer vs an important unlayered declaration',
            da: 'En vigtig erkl\u00e6ring i et tidligere lag mod en vigtig erkl\u00e6ring uden for lag',
          },
          0,
        ],
        [
          {
            en: 'An important declaration in a later layer vs an important declaration in an earlier layer',
            da: 'En vigtig erkl\u00e6ring i et senere lag mod en vigtig erkl\u00e6ring i et tidligere lag',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Normal order is inline, unlayered, later layer, earlier layer \u2014 so unlayered beats any layer. Important order reverses to inline, earlier layer, later layer, unlayered.',
        da: 'Normal r\u00e6kkef\u00f8lge er inline, uden for lag, senere lag, tidligere lag \u2014 s\u00e5 uden for lag sl\u00e5r ethvert lag. Vigtig r\u00e6kkef\u00f8lge vender om til inline, tidligere lag, senere lag, uden for lag.',
      },
    })),
    b.single({
      slug: 'precedence-pairs.v2',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'The paragraph has id="message" and matches both important layer rules. What colour is its text?',
        da: 'Afsnittet har id="message" og matcher begge vigtige lagregler. Hvilken farve får teksten?',
      },
      code: '@layer base, components;\n\n@layer components {\n    p { color: green !important; }\n}\n\n@layer base {\n    #message { color: blue !important; }\n}',
      language: 'css',
      options: [
        { en: 'Green — the later layer wins for important declarations', da: 'Grøn — det senere lag vinder for vigtige erklæringer' },
        { en: 'Blue — the earlier layer wins for important declarations', da: 'Blå — det tidligere lag vinder for vigtige erklæringer' },
        { en: 'Purple — the two declarations combine', da: 'Lilla — de to erklæringer kombineres' },
        { en: 'Black — important declarations inside layers are ignored', da: 'Sort — vigtige erklæringer i lag ignoreres' },
      ],
      answer: 1,
      explanation: {
        en: 'Important declarations reverse the layer order. The base layer is earlier, so its blue declaration beats the later components layer before specificity is compared; the ID selector is not needed to decide it.',
        da: 'Vigtige erklæringer vender lagrækkefølgen om. base-laget ligger først, så dets blå erklæring slår det senere components-lag, før specificiteten sammenlignes; ID-selektoren er ikke nødvendig for at afgøre det.',
      },
    }),
    retire(b.single({
      slug: 'inline-important-ceiling',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'An element has class="note" and style="color: teal !important". The site stylesheet has .note { color: plum !important; }. Which colour wins?',
        da: 'Et element har class="note" og style="color: teal !important". Sitets stylesheet har .note { color: plum !important; }. Hvilken farve vinder?',
      },
      options: [
        { en: 'Plum \u2014 stylesheet rules beat style attributes', da: 'Lyslilla \u2014 stylesheet-regler sl\u00e5r style-attributter' },
        {
          en: 'Whichever appears later in source order',
          da: 'Den, der st\u00e5r sidst i kilder\u00e6kkef\u00f8lgen',
        },
        {
          en: 'Teal \u2014 no author stylesheet declaration can beat an inline !important',
          da: 'Turkis — ingen regel i webstedets stylesheet har forrang over inline !important',
        },
        { en: 'Neither \u2014 two important declarations conflict', da: 'Ingen \u2014 to vigtige erkl\u00e6ringer strider' },
      ],
      answer: 2,
      explanation: {
        en: 'Both declarations are author styles marked !important. Among them, the inline declaration takes priority over stylesheet rules, including rules inside cascade layers.',
        da: 'Begge deklarationer kommer fra webstedets egen kode og bruger !important. Inline-deklarationen har forrang over regler i stylesheetet, også når reglerne står i et kaskadelag.',
      },
    })),
    b.single({
      slug: 'inline-important-ceiling.v2',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'Both declarations are important. What colour is the paragraph text?',
        da: 'Begge erklæringer er vigtige. Hvilken farve får afsnittets tekst?',
      },
      code: '<style>\n    .note { color: plum !important; }\n</style>\n<p class="note" style="color: teal !important;">Message</p>',
      language: 'html',
      options: [
        { en: 'Teal — the inline !important beats the stylesheet !important', da: 'Turkis — inline !important slår stylesheetets !important' },
        { en: 'Plum — the stylesheet !important beats the inline style', da: 'Lyslilla — stylesheetets !important slår inline-stilen' },
        { en: 'Red — the conflict resolves to the initial colour', da: 'Rød — konflikten falder tilbage til begyndelsesfarven' },
        { en: 'Black — the browser default wins', da: 'Sort — browserens standard vinder' },
      ],
      answer: 0,
      explanation: {
        en: 'Both rules are in the author origin and important. Inline important declarations outrank important stylesheet declarations, so the paragraph is teal; !important does not make the two declarations cancel.',
        da: 'Begge regler ligger i forfatteroprindelsen og er vigtige. Vigtige inline-erklæringer har forrang over vigtige stylesheet-erklæringer, så afsnittet bliver turkis; !important får ikke de to erklæringer til at ophæve hinanden.',
      },
    }),
    retire(b.annotate({
      slug: 'layer-order-annotated',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'Label each marked part of the layer setup.',
        da: 'S\u00e6t den rigtige forklaring p\u00e5 hver markeret del af lag-ops\u00e6tningen.',
      },
      code: '@layer reset, base, components;\n\n@layer components {\n    button { color: blue; }\n}',
      targets: [
        { text: '@layer reset, base, components', label: 'the layer list' },
        { text: '@layer components', label: 'the layer block' },
        { text: 'button { color: blue; }', label: 'a rule in the layer' },
      ],
      annotations: [
        {
          en: 'Declares the layers and their order: for normal rules, later beats earlier',
          da: 'Erkl\u00e6rer lagene og deres r\u00e6kkef\u00f8lge: for normale regler sl\u00e5r senere tidligere',
        },
        {
          en: 'Puts the rules inside the components layer',
          da: 'L\u00e6gger reglerne ind i components-laget',
        },
        {
          en: 'A normal author declaration that lives in that layer',
          da: 'En normal forfatter-erkl\u00e6ring, som ligger i det lag',
        },
      ],
      answers: [0, 1, 2],
      language: 'css',
      explanation: {
        en: 'Cascade layers are grouped and ordered explicitly; the later components layer outranks the earlier reset and base layers for normal declarations.',
        da: 'Kaskadelag grupperes og ordnes eksplicit; det senere components-lag rangerer over de tidligere reset- og base-lag for normale erkl\u00e6ringer.',
      },
    })),
    b.annotate({
      slug: 'layer-order-annotated.v2',
      section: 'Layers and inline declarations',
      prompt: {
        en: 'The layer setup below orders three layers. Label each marked part with its role.',
        da: 'Lagopsætningen nedenfor ordner tre lag. Sæt den rigtige rolle på hver markeret del.',
      },
      code: '@layer reset, base, components;\n\n@layer components {\n    button { color: blue; }\n}',
      targets: [
        { text: '@layer reset, base, components', label: 'marked part 1' },
        { text: '@layer components', label: 'marked part 2' },
        { text: 'button { color: blue; }', label: 'marked part 3' },
      ],
      annotations: [
        {
          en: 'Declares the layers and their order: for normal rules, later beats earlier',
          da: 'Erklærer lagene og deres rækkefølge: for normale regler slår senere tidligere',
        },
        {
          en: 'Puts the rules inside the components layer',
          da: 'Lægger reglerne ind i components-laget',
        },
        {
          en: 'A normal author declaration that lives in that layer',
          da: 'En normal forfatter-erklæring, som ligger i det lag',
        },
      ],
      answers: [0, 1, 2],
      language: 'css',
      explanation: {
        en: 'The first mark declares reset, base and components in that order. The second opens the components layer, and the third is the normal author declaration inside it; for normal rules the later components layer wins.',
        da: 'Den første markering erklærer reset, base og components i den rækkefølge. Den anden åbner components-laget, og den tredje er den normale forfatter-erklæring indeni; for normale regler vinder det senere components-lag.',
      },
    }),

    // Specificity
    b.typed({
      slug: 'specificity-typed',
      section: 'Specificity',
      prompt: {
        en: 'The selector article > section contains no classes or IDs. Type its specificity in the form (A, B, C).',
        da: 'Selektoren article > section indeholder ingen klasser eller id\u2019er. Skriv dens specificitet p\u00e5 formen (A, B, C).',
      },
      code: 'article > section {\n    /* specificity: {{answer}} */\n    margin-block: 1rem;\n}',
      expected: '(0,0,2)',
      alternatives: ['(0, 0, 2)'],
      language: 'css',
      explanation: {
        en: 'Two type selectors give (0,0,2). The combinator > adds nothing, and the columns are not decimal digits.',
        da: 'To type-selektorer giver (0,0,2). Kombinatoren > tilf\u00f8jer intet, og kolonnerne er ikke decimalcifre.',
      },
    }),
    retire(b.single({
      slug: 'id-beats-classes',
      section: 'Specificity',
      prompt: {
        en: 'Both rules match the same element and set its colour. Which colour wins?',
        da: 'Begge regler matcher samme element og s\u00e6tter dets farve. Hvilken farve vinder?',
      },
      code: '#save { color: green; }\n\nmain .card.highlight p:hover { color: blue; }',
      language: 'css',
      options: [
        {
          en: 'Blue \u2014 two classes and a pseudo-class add up to more than one ID',
          da: 'Bl\u00e5 \u2014 to klasser og en pseudoklasse t\u00e6ller mere end \u00e9t ID',
        },
        {
          en: 'Green \u2014 the columns are compared one at a time, and one ID beats any number of classes and pseudo-classes',
          da: 'Gr\u00f8n \u2014 kolonnerne sammenlignes \u00e9n ad gangen, og \u00e9t ID sl\u00e5r et vilk\u00e5rligt antal klasser og pseudoklasser',
        },
        { en: 'Blue \u2014 :hover has extra power while the pointer is over the element', da: 'Bl\u00e5 \u2014 :hover har ekstra kraft, mens mark\u00f8ren er over elementet' },
        { en: 'Neither \u2014 the two declarations cancel out', da: 'Ingen \u2014 de to erkl\u00e6ringer oph\u00e6ver hinanden' },
      ],
      answer: 1,
      explanation: {
        en: 'Specificity (1,0,0) beats (0,3,2): the ID column is compared first and the columns are not decimal digits that carry over.',
        da: 'Specificiteten (1,0,0) sl\u00e5r (0,3,2): ID-kolonnen sammenlignes f\u00f8rst, og kolonnerne er ikke decimalcifre, der kan l\u00e5nes fra.',
      },
    })),
    b.single({
      slug: 'id-beats-classes.v2',
      section: 'Specificity',
      prompt: {
        en: 'The element matches both rules. Which colour wins?',
        da: 'Elementet matcher begge regler. Hvilken farve vinder?',
      },
      code: '#save { color: green; }\n\nmain .card.highlight p:hover { color: blue; }',
      language: 'css',
      options: [
        { en: 'Green — one ID beats any number of classes and pseudo-classes', da: 'Grøn — ét ID slår et vilkårligt antal klasser og pseudoklasser' },
        { en: 'Blue — two classes and a pseudo-class add up to more than one ID', da: 'Blå — to klasser og en pseudoklasse tæller mere end ét ID' },
        { en: 'Purple — :hover adds extra power while the pointer is over the element', da: 'Lilla — :hover giver ekstra kraft, mens markøren er over elementet' },
        { en: 'Black — the two declarations cancel out', da: 'Sort — de to erklæringer ophæver hinanden' },
      ],
      answer: 0,
      explanation: {
        en: 'Specificity is compared column by column: (1,0,0) beats (0,3,2). The ID column is decided first, and the B and C counts never carry over to beat it.',
        da: 'Specificitet sammenlignes kolonne for kolonne: (1,0,0) slår (0,3,2). ID-kolonnen afgøres først, og B- og C-tallene kan aldrig overføres for at slå den.',
      },
    }),
    b.match({
      slug: 'specificity-match',
      section: 'Specificity',
      prompt: {
        en: 'Match each selector to its specificity.',
        da: 'Match hver selektor med dens specificitet.',
      },
      pairs: [
        [{ code: '*' }, { en: '(0,0,0)', da: '(0,0,0)' }],
        [{ code: 'p' }, { en: '(0,0,1)', da: '(0,0,1)' }],
        [{ code: '.card' }, { en: '(0,1,0)', da: '(0,1,0)' }],
        [{ code: '#save' }, { en: '(1,0,0)', da: '(1,0,0)' }],
        [{ code: 'a.card[href]:hover' }, { en: '(0,3,1)', da: '(0,3,1)' }],
      ],
      explanation: {
        en: 'IDs fill column A; classes, attribute selectors and pseudo-classes fill column B; type selectors and pseudo-elements fill column C. For a.card[href]:hover, a is one type in C, while .card, [href] and :hover are three items in B, giving (0,3,1). The universal selector adds nothing.',
        da: 'ID’er fylder kolonne A; klasser, attributselektorer og pseudoklasser fylder kolonne B; type-selektorer og pseudoelementer fylder kolonne C. For a.card[href]:hover er a én type i C, mens .card, [href] og :hover er tre elementer i B, hvilket giver (0,3,1). Den universelle selektor tilføjer intet.',
      },
    }),
    b.multi({
      slug: 'no-specificity-contributions',
      section: 'Specificity',
      prompt: {
        en: 'Which of these contribute nothing to a selector\u2019s specificity? Select all that apply.',
        da: 'Hvilke af disse bidrager ikke til en selektors specificitet? V\u00e6lg alle, der passer.',
      },
      options: [
        { en: 'Combinators such as > and +', da: 'Kombinatorer som > og +' },
        { en: 'The universal selector *', da: 'Den universelle selektor *' },
        { en: 'An attribute selector such as [type="text"]', da: 'En attributselektor som [type="text"]' },
        { en: 'The :hover pseudo-class', da: 'Pseudoklassen :hover' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Combinators and the universal selector add nothing. Attribute selectors and pseudo-classes each count in the B column.',
        da: 'Kombinatorer og den universelle selektor tilf\u00f8jer intet. Attributselektorer og pseudoklasser t\u00e6ller hver is\u00e6r i B-kolonnen.',
      },
    }),

    // Functional pseudo-classes
    retire(b.single({
      slug: 'where-zero',
      section: 'Functional pseudo-classes',
      prompt: {
        en: 'A link inside .prose matches both rules. What colour is it?',
        da: 'Et link inde i .prose matcher begge regler. Hvilken farve f\u00e5r det?',
      },
      code: ':where(.prose) a { color: red; }\n\n.prose a { color: blue; }',
      language: 'css',
      options: [
        {
          en: 'Red \u2014 the functional pseudo-class makes the rule stronger',
          da: 'R\u00f8d \u2014 den funktionelle pseudoklasse g\u00f8r reglen st\u00e6rkere',
        },
        {
          en: 'Blue \u2014 :where() contributes zero, so the first rule is only (0,0,1) against (0,1,1)',
          da: 'Bl\u00e5 \u2014 :where() bidrager med nul, s\u00e5 den f\u00f8rste regel er kun (0,0,1) mod (0,1,1)',
        },
        { en: 'Red \u2014 it appears first in source order', da: 'R\u00f8d \u2014 den st\u00e5r f\u00f8rst i kilder\u00e6kkef\u00f8lgen' },
        { en: 'The rules tie and the browser picks one at random', da: 'Reglerne udligner hinanden, og browseren v\u00e6lger tilf\u00e6ldigt' },
      ],
      answer: 1,
      explanation: {
        en: ':where() contributes zero specificity including its arguments, so :where(.prose) a is just (0,0,1). The .prose a rule at (0,1,1) wins.',
        da: ':where() bidrager med nul specificitet, ogs\u00e5 dens argumenter, s\u00e5 :where(.prose) a er kun (0,0,1). Reglen .prose a med (0,1,1) vinder.',
      },
    })),
    b.single({
      slug: 'where-zero.v2',
      section: 'Functional pseudo-classes',
      prompt: {
        en: 'The link is inside .prose and matches both rules. What colour is it?',
        da: 'Linket ligger inde i .prose og matcher begge regler. Hvilken farve får det?',
      },
      code: ':where(.prose) a { color: red; }\n\n.prose a { color: blue; }',
      language: 'css',
      options: [
        { en: 'Red — :where() makes the rule stronger', da: 'Rød — :where() gør reglen stærkere' },
        { en: 'Blue — :where() contributes zero, so the first rule is (0,0,1) against (0,1,1)', da: 'Blå — :where() bidrager med nul, så den første regel er (0,0,1) mod (0,1,1)' },
        { en: 'Purple — source order decides before specificity', da: 'Lilla — kilderækkefølgen afgør før specificiteten' },
        { en: 'Black — the rules tie and neither applies', da: 'Sort — reglerne udligner hinanden, og ingen gælder' },
      ],
      answer: 1,
      explanation: {
        en: ':where() contributes zero specificity, including its argument .prose. The first selector is therefore only (0,0,1), while .prose a is (0,1,1), so blue wins.',
        da: ':where() bidrager med nul specificitet, også argumentet .prose. Den første selektor er derfor kun (0,0,1), mens .prose a er (0,1,1), så blå vinder.',
      },
    }),
    retire(b.single({
      slug: 'is-id-argument',
      section: 'Functional pseudo-classes',
      prompt: {
        en: 'An <h1> without the id "title" matches both rules. What colour is its text?',
        da: 'En <h1> uden id\u2019et "title" matcher begge regler. Hvilken farve f\u00e5r dens tekst?',
      },
      code: ':is(h1, #title) { color: green; }\n\nh1 { color: gray; }',
      language: 'css',
      options: [
        {
          en: 'Green \u2014 :is() takes its most specific argument\u2019s specificity, (1,0,0), even though this h1 matches through h1',
          da: 'Gr\u00f8n \u2014 :is() tager specificiteten af sit mest specifikke argument, (1,0,0), selv om denne h1 matcher via h1',
        },
        {
          en: 'Gray \u2014 only the h1 that actually matched counts',
          da: 'Gr\u00e5 \u2014 kun den h1, der rent faktisk matchede, t\u00e6ller',
        },
        { en: 'Gray \u2014 the plain type selector always wins', da: 'Gr\u00e5 \u2014 den rene type-selektor vinder altid' },
        { en: 'The declarations conflict and neither applies', da: 'Erkl\u00e6ringerne strider, og ingen g\u00e6lder' },
      ],
      answer: 0,
      explanation: {
        en: ':is(), :not() and :has() take the specificity of their most specific argument. The ID argument makes the whole selector (1,0,0), which beats h1\u2019s (0,0,1).',
        da: ':is(), :not() og :has() tager specificiteten af deres mest specifikke argument. ID-argumentet g\u00f8r hele selektoren til (1,0,0), som sl\u00e5r h1\u2019s (0,0,1).',
      },
    })),
    b.single({
      slug: 'is-id-argument.v2',
      section: 'Functional pseudo-classes',
      prompt: {
        en: 'An h1 without the id "title" matches both rules. What colour is its text?',
        da: 'Et h1 uden id’et "title" matcher begge regler. Hvilken farve får dets tekst?',
      },
      code: ':is(h1, #title) { color: green; }\n\nh1 { color: gray; }',
      language: 'css',
      options: [
        { en: 'Green — :is() takes the specificity of its most specific argument, (1,0,0)', da: 'Grøn — :is() tager specificiteten af sit mest specifikke argument, (1,0,0)' },
        { en: 'Gray — only the argument that actually matched counts', da: 'Grå — kun det argument, der faktisk matchede, tæller' },
        { en: 'Blue — the plain type selector always wins', da: 'Blå — den rene type-selektor vinder altid' },
        { en: 'Black — the declarations conflict and neither applies', da: 'Sort — erklæringerne strider, og ingen gælder' },
      ],
      answer: 0,
      explanation: {
        en: ':is() takes the specificity of its most specific argument regardless of which argument matched. The #title argument gives (1,0,0), so the green rule beats the plain h1 rule at (0,0,1).',
        da: ':is() tager specificiteten af sit mest specifikke argument, uanset hvilket argument der matchede. Argumentet #title giver (1,0,0), så den grønne regel slår den rene h1-regel på (0,0,1).',
      },
    }),
    retire(b.matrix({
      slug: 'functional-pseudo-matrix',
      section: 'Functional pseudo-classes',
      prompt: {
        en: 'Is each statement about the functional pseudo-classes true or false?',
        da: 'Er hvert udsagn om de funktionelle pseudoklasser sandt eller falsk?',
      },
      rows: [
        [
          {
            en: ':is() takes the specificity of its most specific argument.',
            da: ':is() tager specificiteten af sit mest specifikke argument.',
          },
          0,
        ],
        [
          {
            en: ':where() contributes zero, even when its argument is an ID.',
            da: ':where() bidrager med nul, ogs\u00e5 n\u00e5r argumentet er et ID.',
          },
          0,
        ],
        [
          {
            en: ':not() adds one extra specificity point for itself.',
            da: ':not() tilf\u00f8jer \u00e9t ekstra specificitetspoint for sig selv.',
          },
          1,
        ],
        [
          {
            en: ':is(h1, #title) has specificity (1,0,0).',
            da: ':is(h1, #title) har specificiteten (1,0,0).',
          },
          0,
        ],
      ],
      explanation: {
        en: ':is(), :not() and :has() take the specificity of their most specific argument and add nothing themselves; :where() contributes zero including its arguments.',
        da: ':is(), :not() og :has() tager specificiteten af deres mest specifikke argument og tilf\u00f8jer intet selv; :where() bidrager med nul, ogs\u00e5 dens argumenter.',
      },
    })),
    b.tokens({
      slug: 'where-tokens',
      section: 'Functional pseudo-classes',
      prompt: {
        en: 'Complete the selector so the .teaser class contributes zero specificity and the rule is easy to override.',
        da: 'Udfyld selektoren, så .teaser-klassen bidrager med nul specificitet, og reglen er let at overskrive.',
      },
      code: '{{answer}}(.teaser) p {\n    color: slateblue;\n}',
      tokens: [':where', ':is', ':not', ':has'],
      answers: { answer: 0 },
      language: 'css',
      explanation: {
        en: ':where() contributes zero, including its arguments, so the whole selector keeps the plain type selectors\u2019 weight and later class rules can override it.',
        da: ':where() bidrager med nul, ogs\u00e5 dens argumenter, s\u00e5 hele selektoren beholder de rene type-selektorers v\u00e6gt, og senere klasseregler kan overskrive den.',
      },
    }),

    // Scoping proximity and source order
    b.single({
      slug: 'source-order-stylesheets',
      section: 'Scoping proximity and source order',
      prompt: {
        en: 'Both stylesheets are linked from the page, styles-a.css first, and the selectors are equally specific. What colour is a paragraph?',
        da: 'Begge stylesheets linkes fra siden, styles-a.css f\u00f8rst, og selektorerne er lige specifikke. Hvilken farve f\u00e5r et afsnit?',
      },
      code: '/* styles-a.css */\np { color: navy; }\n\n/* styles-b.css */\np { color: teal; }',
      language: 'css',
      options: [
        { en: 'Navy \u2014 the first stylesheet keeps the lead', da: 'Marinebl\u00e5 \u2014 det f\u00f8rste stylesheet beholder f\u00f8ringen' },
        {
          en: 'Teal \u2014 at otherwise equal precedence the later declaration wins',
          da: 'Turkis \u2014 ved i \u00f8vrigt lige forrang vinder den senere erkl\u00e6ring',
        },
        {
          en: 'Whichever file finished downloading last',
          da: 'Den fil, der blev hentet f\u00e6rdig sidst',
        },
        { en: 'The browser\u2019s default colour', da: 'Browserens standardfarve' },
      ],
      answer: 1,
      explanation: {
        en: 'When every earlier comparison ties, the later declaration wins. That is the document\u2019s source order \u2014 network download completion does not determine it.',
        da: 'N\u00e5r alle tidligere sammenligninger udligner hinanden, vinder den senere erkl\u00e6ring. Det er dokumentets kilder\u00e6kkef\u00f8lge \u2014 netv\u00e6rkshentningens r\u00e6kkef\u00f8lge afg\u00f8r det ikke.',
      },
    }),
    retire(b.single({
      slug: 'scope-proximity',
      section: 'Scoping proximity and source order',
      prompt: {
        en: 'Two @scope rules in the same origin, importance level and cascade layer both match an element, and their selectors are equally specific. The element is closer (fewer ancestor hops) to the first rule\u2019s scope root. Which rule supplies the value?',
        da: 'To @scope-regler i samme oprindelse, vigtighed og kaskadelag matcher begge elementet, og deres selektorer er lige specifikke. Elementet er t\u00e6ttere p\u00e5 den f\u00f8rste regels scope-rod (der er f\u00e6rre for\u00e6ldrehop). Hvilken regel leverer v\u00e6rdien?',
      },
      options: [
        { en: 'The rule that appears later in the stylesheet', da: 'Reglen, der st\u00e5r senere i stylesheetet' },
        { en: 'The browser\u2019s default value', da: 'Browserens standardv\u00e6rdi' },
        {
          en: 'The first rule \u2014 the nearer scope root wins',
          da: 'Den f\u00f8rste regel \u2014 den n\u00e6rmere scope-rod vinder',
        },
        {
          en: 'The rule whose scope root has the higher specificity',
          da: 'Reglen, hvis scope-rod har den h\u00f8jeste specificitet',
        },
      ],
      answer: 2,
      explanation: {
        en: 'When specificity ties, @scope proximity counts the ancestor hops to the scoping root and the nearer scope wins. The scope root itself does not add selector specificity.',
        da: 'N\u00e5r specificiteten udligner, t\u00e6ller @scope-n\u00e6rheden antallet af for\u00e6ldrehop til scope-roden, og den n\u00e6rmere vinder. Scope-roden tilf\u00f8jer ikke selv selektorspecificitet.',
      },
    })),

    // Inheritance and the cascade
    retire(b.single({
      slug: 'inherited-not-competed',
      section: 'Inheritance and the cascade',
      prompt: {
        en: 'A link without the message class sits inside a paragraph with that class. What colour is the link, and why?',
        da: 'Et link uden klassen message ligger i et afsnit med den klasse. Hvilken farve får linket, og hvorfor?',
      },
      code: '.message { color: green; }\n\na { color: blue; }',
      language: 'css',
      options: [
        {
          en: 'Green \u2014 the class selector outranks the type selector a',
          da: 'Gr\u00f8n \u2014 klasse-selektoren rangerer over type-selektoren a',
        },
        {
          en: 'Blue \u2014 the link has its own declaration; the paragraph\u2019s green reaches it only through inheritance and does not compete',
          da: 'Bl\u00e5 \u2014 linket har sin egen erkl\u00e6ring; afsnittets gr\u00f8nne n\u00e5r det kun gennem arv og konkurrerer ikke',
        },
        {
          en: 'Green \u2014 inherited values beat the element\u2019s own declarations',
          da: 'Gr\u00f8n \u2014 arvede v\u00e6rdier sl\u00e5r elementets egne erkl\u00e6ringer',
        },
        { en: 'No colour \u2014 the rules cancel each other out', da: 'Ingen farve \u2014 reglerne oph\u00e6ver hinanden' },
      ],
      answer: 1,
      explanation: {
        en: 'Inherited values are not part of the cascade competition: the a rule matches the link directly, so the link is blue and the class selector\u2019s specificity is irrelevant.',
        da: 'Arvede v\u00e6rdier er ikke en del af kaskadens konkurrence: a-reglen rammer linket direkte, s\u00e5 linket er bl\u00e5t, og klasse-selektorens specificitet er irrelevant.',
      },
    })),
    b.single({
      slug: 'inherited-not-competed.v2',
      section: 'Inheritance and the cascade',
      prompt: {
        en: 'A link inside a .message paragraph has no message class of its own. What colour is the link, and why?',
        da: 'Et link inde i et .message-afsnit har ikke selv klassen message. Hvilken farve får linket, og hvorfor?',
      },
      code: '.message { color: green; }\n\na { color: blue; }',
      language: 'css',
      options: [
        { en: 'Green — the class selector outranks the type selector a', da: 'Grøn — klasse-selektoren rangerer over type-selektoren a' },
        { en: 'Blue — the link has its own declaration; inherited green does not compete', da: 'Blå — linket har sin egen erklæring; den arvede grønne konkurrerer ikke' },
        { en: 'Purple — inherited values beat the element’s own declarations', da: 'Lilla — arvede værdier slår elementets egne erklæringer' },
        { en: 'Black — the rules cancel each other out', da: 'Sort — reglerne ophæver hinanden' },
      ],
      answer: 1,
      explanation: {
        en: 'The a rule matches the link directly, so it supplies blue. The paragraph’s green is only inherited and never enters the cascade competition, so the class selector’s specificity is irrelevant.',
        da: 'a-reglen matcher linket direkte og leverer derfor blå. Afsnittets grønne er kun arvet og deltager aldrig i kaskadekonkurrencen, så klasse-selektorens specificitet er irrelevant.',
      },
    }),
    retire(b.multi({
      slug: 'small-selectors-advice',
      section: 'Inheritance and the cascade',
      prompt: {
        en: 'Which habits help keep the cascade manageable? Select all that apply.',
        da: 'Hvilke vaner hjælper med at holde kaskaden håndterbar? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Keep selectors small instead of stacking IDs and !important declarations',
          da: 'Hold selektorerne sm\u00e5 i stedet for at ophobe id\u2019er og !important-erkl\u00e6ringer',
        },
        { en: 'Use cascade layers for broad ordering', da: 'Brug kaskadelag til den grove r\u00e6kkef\u00f8lge' },
        {
          en: 'Fight specificity with ever longer selector chains',
          da: 'Bek\u00e6mp specificitet med stadigt l\u00e6ngere selektork\u00e6der',
        },
        {
          en: 'Use the developer tools: overridden declarations are crossed out and the winning rule is shown',
          da: 'Brug udviklingsv\u00e6rkt\u00f8jerne: overskrevne erkl\u00e6ringer er gennemstreget, og den vindende regel vises',
        },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Small selectors and layers avoid an escalating chain of IDs and !important. The dev tools reveal which rule supplied a value and which were overridden.',
        da: 'Sm\u00e5 selektorer og lag undg\u00e5r en eskalerende k\u00e6de af id\u2019er og !important. Udviklingsv\u00e6rkt\u00f8jerne afsl\u00f8rer, hvilken regel leverede v\u00e6rdien, og hvilke der blev overskrevet.',
      },
    })),
  ],
};
