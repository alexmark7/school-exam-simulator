import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.07-colors';
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Named colours and currentColor
    b.single({
      slug: 'current-border',
      section: 'Named colours and `currentColor`',
      prompt: {
        en: 'What colour is the badge\u2019s border?',
        da: 'Hvilken farve har badgets kant?',
      },
      code: '.badge {\n    color: #1d4ed8;\n    border: 2px solid currentColor;\n}',
      language: 'css',
      options: [
        {
          en: 'The same blue as the text \u2014 currentColor uses the element\u2019s computed color',
          da: 'Samme bl\u00e5 som teksten \u2014 currentColor bruger elementets beregnede color',
        },
        { en: 'Black \u2014 currentColor is always black', da: 'Sort \u2014 currentColor er altid sort' },
        { en: 'Fully transparent', da: 'Helt gennemsigtig' },
        { en: 'The browser\u2019s default border colour', da: 'Browserens standardkantfarve' },
      ],
      answer: 0,
      explanation: {
        en: 'currentColor resolves to the element\u2019s computed color, so text and border share one colour that changes together when color changes.',
        da: 'currentColor bliver til elementets beregnede color, s\u00e5 tekst og kant deler \u00e9n farve, som \u00e6ndrer sig sammen, n\u00e5r color \u00e6ndres.',
      },
    }),
    b.match({
      slug: 'colour-words',
      section: 'Named colours and `currentColor`',
      prompt: {
        en: 'Match each colour value to what it means.',
        da: 'Match hver farvev\u00e6rdi med dens betydning.',
      },
      pairs: [
        [
          { code: 'currentColor' },
          {
            en: 'The element\u2019s computed color',
            da: 'Elementets beregnede color',
          },
        ],
        [
          { code: 'transparent' },
          {
            en: 'A fully transparent colour',
            da: 'En helt gennemsigtig farve',
          },
        ],
        [
          { code: 'rebeccapurple' },
          {
            en: 'A named CSS colour',
            da: 'En navngivet CSS-farve',
          },
        ],
        [
          { code: '#fee2e2' },
          {
            en: 'A hexadecimal colour',
            da: 'En hexadecimal farve',
          },
        ],
      ],
      explanation: {
        en: 'CSS offers named colours such as rebeccapurple, the keywords currentColor and transparent, and hex values.',
        da: 'CSS tilbyder navngivne farver som rebeccapurple, n\u00f8gleordene currentColor og transparent samt hex-v\u00e6rdier.',
      },
    }),

    // Hexadecimal colours
    b.single({
      slug: 'hex-short-expand',
      section: 'Hexadecimal colours',
      prompt: {
        en: 'The stylesheet says color: #abc. Which colour does the browser use?',
        da: 'Stylesheetet siger color: #abc. Hvilken farve bruger browseren?',
      },
      options: [
        { en: '#aabbcc \u2014 each digit is repeated', da: '#aabbcc \u2014 hvert ciffer gentages' },
        { en: '#a0b0c0 \u2014 a zero is inserted after each digit', da: '#a0b0c0 \u2014 der inds\u00e6ttes et nul efter hvert ciffer' },
        { en: '#abcabc \u2014 the three digits are repeated as a group', da: '#abcabc \u2014 de tre cifre gentages som gruppe' },
        {
          en: 'Nothing \u2014 a hex value needs all six digits',
          da: 'Ingen \u2014 en hex-v\u00e6rdi kr\u00e6ver alle seks cifre',
        },
      ],
      answer: 0,
      explanation: {
        en: '#RGB is shorthand that repeats each digit: #abc becomes #aabbcc.',
        da: '#RGB er en shorthand, der gentager hvert ciffer: #abc bliver til #aabbcc.',
      },
    }),
    b.single({
      slug: 'hex-alpha-80',
      section: 'Hexadecimal colours',
      prompt: {
        en: 'How opaque is the overlay\u2019s background?',
        da: 'Hvor d\u00e6kkende er overlayens baggrund?',
      },
      code: '.overlay {\n    background-color: #00000080;\n}',
      language: 'css',
      options: [
        {
          en: 'About 50% \u2014 hex alpha 80 is 128 out of 255, not 80%',
          da: 'Omkring 50% \u2014 hex-alfa 80 er 128 ud af 255, ikke 80%',
        },
        { en: '80%', da: '80%' },
        { en: 'Fully opaque', da: 'Helt d\u00e6kkende' },
        { en: 'Fully transparent', da: 'Helt gennemsigtig' },
      ],
      answer: 0,
      explanation: {
        en: 'The last pair is the alpha channel in hex: 80 hex is 128/255, roughly half opaque \u2014 not 80 percent.',
        da: 'Det sidste par er alfakanalen i hex: 80 hex er 128/255, cirka halv d\u00e6kkende \u2014 ikke 80 procent.',
      },
    }),
    b.typed({
      slug: 'hex-expand-typed',
      section: 'Hexadecimal colours',
      prompt: {
        en: 'Expand #f3a into a six-digit hex colour. Use lowercase letters.',
        da: 'Udvid #f3a til en sekscifret hex-farve. Brug små bogstaver.',
      },
      code: '.tag {\n    color: {{answer}};\n}',
      expected: '#ff33aa',
      alternatives: ['#FF33AA'],
      language: 'css',
      explanation: {
        en: 'In #RGB shorthand each digit is repeated: f\u2192ff, 3\u219233, a\u2192aa, giving #ff33aa.',
        da: 'I #RGB-formen gentages hvert ciffer: f\u2192ff, 3\u219233, a\u2192aa, hvilket giver #ff33aa.',
      },
    }),
    b.single({
      slug: 'hex-rgba-expand',
      section: 'Hexadecimal colours',
      prompt: {
        en: 'What is the eight-digit form of the colour #f3a8?',
        da: 'Hvad er den ottecifrede form for farven #f3a8?',
      },
      options: [
        { en: '#ff33aa88', da: '#ff33aa88' },
        { en: '#ff33aa', da: '#ff33aa' },
        { en: '#f3a8f3a8', da: '#f3a8f3a8' },
        { en: '#ff33aa80', da: '#ff33aa80' },
      ],
      answer: 0,
      explanation: {
        en: 'The four-digit #RGBA shorthand repeats each digit: f\u2192ff, 3\u219233, a\u2192aa, 8\u219288, giving #ff33aa88. The last pair is the alpha channel and is repeated too.',
        da: 'Den firecifrede #RGBA-form gentager hvert ciffer: f\u2192ff, 3\u219233, a\u2192aa, 8\u219288, hvilket giver #ff33aa88. Det sidste par er alfakanalen og gentages ogs\u00e5.',
      },
    }),
    { ...b.matrix({
      slug: 'hex-facts',
      section: 'Hexadecimal colours',
      prompt: {
        en: 'Is each statement about hex colours true or false?',
        da: 'Er hvert udsagn om hex-farver sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Each hex pair runs from 00 to ff, that is 0\u2013255.',
            da: 'Hvert hex-par l\u00f8ber fra 00 til ff, alts\u00e5 0\u2013255.',
          },
          0,
        ],
        [
          {
            en: '#RRGGBBAA adds an alpha channel to the colour.',
            da: '#RRGGBBAA tilf\u00f8jer en alfakanal til farven.',
          },
          0,
        ],
        [
          {
            en: 'In #RGB shorthand each digit is repeated, so #abc is #aabbcc.',
            da: 'I #RGB-formen gentages hvert ciffer, s\u00e5 #abc er #aabbcc.',
          },
          0,
        ],
        [
          {
            en: 'The alpha pair 80 in #00000080 means 80% opacity.',
            da: 'Alfa-parret 80 i #00000080 betyder 80% d\u00e6kkende.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Hex pairs run 00\u2013ff, the fourth pair adds alpha, #RGB repeats digits, and hex alpha 80 is 128/255 \u2014 about half, not 80%.',
        da: 'Hex-par l\u00f8ber 00\u2013ff, det fjerde par tilf\u00f8jer alfa, #RGB gentager cifre, og hex-alfa 80 er 128/255 \u2014 cirka halvdelen, ikke 80%.',
      },
    }), retired: true },

    b.matrix({
      slug: 'hex-facts.v2',
      section: 'Hexadecimal colours',
      prompt: {
        en: 'A stylesheet declares `--ink: #1d4ed8`, `--wash: #1d4ed866` and `--tag: #abc`. Classify each statement about these values.',
        da: 'Et stylesheet erklærer `--ink: #1d4ed8`, `--wash: #1d4ed866` og `--tag: #abc`. Klassificér hvert udsagn om disse værdier.',
      },
      rows: [
        [{ en: '`--tag` expands to `#aabbcc`.', da: '`--tag` udvides til `#aabbcc`.' }, 0],
        [{ en: '`--wash` carries its alpha in the last pair, `66`.', da: '`--wash` har sin alfa i det sidste par, `66`.' }, 0],
        [{ en: 'The alpha `66` in `--wash` is about 40% opaque.', da: 'Alfaen `66` i `--wash` er cirka 40% dækkende.' }, 0],
        [{ en: 'The alpha `66` in `--wash` is 66% opaque.', da: 'Alfaen `66` i `--wash` er 66% dækkende.' }, 1],
      ],
      explanation: {
        en: '`#abc` repeats each digit, so `--tag` is `#aabbcc`. `--wash` is the blue `#1d4ed8` plus the alpha pair `66`. Hex `66` is 102 out of 255, about 40%, not 66%.',
        da: '`#abc` gentager hvert ciffer, så `--tag` er `#aabbcc`. `--wash` er den blå `#1d4ed8` plus alfa-parret `66`. Hex `66` er 102 ud af 255, cirka 40%, ikke 66%.',
      },
    }),

    // RGB
    b.single({
      slug: 'rgb-channel',
      section: 'RGB',
      prompt: {
        en: 'Which colour channel has the highest value?',
        da: 'Hvilken farvekanal har den h\u00f8jeste v\u00e6rdi?',
      },
      code: '.message {\n    color: rgb(21 183 64);\n}',
      language: 'css',
      options: [
        { en: 'Red \u2014 it comes first', da: 'R\u00f8d \u2014 den kommer f\u00f8rst' },
        { en: 'Green \u2014 the second channel', da: 'Gr\u00f8n \u2014 den anden kanal' },
        { en: 'Blue \u2014 the last channel', da: 'Bl\u00e5 \u2014 den sidste kanal' },
        { en: 'All three are equal', da: 'Alle tre er lige store' },
      ],
      answer: 1,
      explanation: {
        en: 'The order is red, green, blue: 21, 183, 64. Green\u2019s 183 is the highest.',
        da: 'R\u00e6kkef\u00f8lgen er r\u00f8d, gr\u00f8n, bl\u00e5: 21, 183, 64. Gr\u00f8ns 183 er den h\u00f8jeste.',
      },
    }),
    b.single({
      slug: 'rgb-alpha-syntax',
      section: 'RGB',
      prompt: {
        en: 'Which value writes black at 10% alpha in the modern space-separated `rgb()` syntax?',
        da: 'Hvilken værdi skriver sort med 10 % alfa i den moderne `rgb()`-syntaks med mellemrum?',
      },
      options: [
        { en: 'rgb(0 0 0 / 10%)', da: 'rgb(0 0 0 / 10%)' },
        { en: 'rgb(0 0 0 10%)', da: 'rgb(0 0 0 10%)' },
        { en: 'rgb(0, 0, 0 / 10%)', da: 'rgb(0, 0, 0 / 10%)' },
        { en: 'rgb(0 0 0, 10%)', da: 'rgb(0 0 0, 10%)' },
      ],
      answer: 0,
      explanation: {
        en: 'A slash introduces alpha in the space syntax: rgb(0 0 0 / 10%). The mixed form rgb(0, 0, 0 / 10%) is invalid: a slash belongs to the space syntax.',
        da: 'En skr\u00e5streg indf\u00f8rer alfa i syntaksen med mellemrum: rgb(0 0 0 / 10%). Den blandede form rgb(0, 0, 0 / 10%) er ugyldig: en skråstreg hører til syntaksen med mellemrum.',
      },
    }),
    b.single({
      slug: 'rgb-legacy-comma',
      section: 'RGB',
      prompt: {
        en: 'Which value uses the older comma syntax for black at 50% opacity?',
        da: 'Hvilken værdi bruger den ældre kommasyntaks til sort med 50 % opacitet?',
      },
      options: [
        { en: 'rgba(0, 0, 0, 0.5)', da: 'rgba(0, 0, 0, 0.5)' },
        { en: 'rgb(0, 0, 0 / 0.5)', da: 'rgb(0, 0, 0 / 0.5)' },
        { en: 'rgba(0 0 0, 0.5)', da: 'rgba(0 0 0, 0.5)' },
        { en: 'rgba(0, 0, 0, 50)', da: 'rgba(0, 0, 0, 50)' },
      ],
      answer: 0,
      explanation: {
        en: 'rgba(0, 0, 0, 0.5) gives black at 50% opacity. The older syntax uses commas before alpha as well as between channels. An alpha of 50 without a percent sign is clamped to 1, which is fully opaque.',
        da: 'rgba(0, 0, 0, 0.5) giver sort med 50% opacitet. Den ældre syntaks bruger komma før alfa og mellem kanalerne. Alfa på 50 uden procenttegn begrænses til 1, som er helt uigennemsigtig.',
      },
    }),
    { ...b.typed({
      slug: 'rgb-alpha-typed',
      section: 'RGB',
      prompt: {
        en: 'Type the colour: pure red, rgb(255 0 0), at half alpha, in the modern space syntax with a slash.',
        da: 'Skriv farven: ren r\u00f8d, rgb(255 0 0), med halv alfa, i den moderne syntaks med mellemrum og skr\u00e5streg.',
      },
      code: '.flash {\n    background-color: {{answer}};\n}',
      expected: 'rgb(255 0 0 / 0.5)',
      alternatives: ['rgb(255 0 0 / 50%)', 'rgb(255 0 0 / .5)', 'rgb(255 0 0 / 0.50)'],
      language: 'css',
      explanation: {
        en: 'The slash introduces alpha: 0.5 (or 50%) means half transparent, half opaque.',
        da: 'Skr\u00e5stregen indf\u00f8rer alfa: 0.5 (eller 50%) betyder halv gennemsigtig, halv d\u00e6kkende.',
      },
    }), retired: true },
    b.typed({
      slug: 'rgb-red-half-opacity',
      section: 'RGB',
      prompt: {
        en: 'Fill in the alpha value for pure red at 50% opacity. Use a number from 0 to 1 or a percentage.',
        da: 'Udfyld alfaværdien for ren rød med 50 % opacitet. Brug et tal fra 0 til 1 eller en procent.',
      },
      code: '.flash {\n    background-color: rgb(255 0 0 / {{answer}});\n}',
      expected: '0.5',
      alternatives: ['50%', '.5', '0.50'],
      language: 'css',
      explanation: {
        en: 'In the modern RGB syntax, the slash separates the RGB channels from alpha. 0.5 and 50% both make the colour half opaque.',
        da: 'I den moderne RGB-syntaks adskiller skråstregen RGB-kanalerne fra alfa. Både 0.5 og 50% giver farven halv opacitet.',
      },
    }),

    // HSL
    { ...b.match({
      slug: 'hsl-parts',
      section: 'HSL',
      prompt: {
        en: 'Match each HSL part to what it controls.',
        da: 'Match hver HSL-del med det, den styrer.',
      },
      pairs: [
        [
          { code: 'hsl(215 80% 45%)' },
          {
            en: 'Hue 215, saturation 80%, lightness 45%',
            da: 'Farvetone 215, m\u00e6tning 80%, lyshed 45%',
          },
        ],
        [
          { code: 'hue' },
          {
            en: 'The angle around the colour wheel; red is 0deg',
            da: 'Vinklen rundt om farvehjulet; r\u00f8d er 0deg',
          },
        ],
        [
          { code: 'saturation' },
          {
            en: '0% is grey, 100% is fully saturated',
            da: '0% er gr\u00e5, 100% er fuldt m\u00e6ttet',
          },
        ],
        [
          { code: 'lightness' },
          {
            en: '0% is black, 100% is white',
            da: '0% er sort, 100% er hvid',
          },
        ],
      ],
      explanation: {
        en: 'HSL describes a colour by hue (an angle), saturation (grey to fully saturated) and lightness (black to white).',
        da: 'HSL beskriver en farve med farvetone (en vinkel), m\u00e6tning (gr\u00e5 til fuldt m\u00e6ttet) og lyshed (sort til hvid).',
      },
    }), retired: true },

    b.match({
      slug: 'hsl-parts.v2',
      section: 'HSL',
      prompt: {
        en: 'A button uses `background-color: hsl(215 80% 45%);`. Match each fragment with what it controls.',
        da: 'En knap bruger `background-color: hsl(215 80% 45%);`. Match hvert fragment med det, det styrer.',
      },
      pairs: [
        [{ code: 'hsl(215 80% 45%)' }, { en: 'A complete HSL colour value', da: 'En komplet HSL-farveværdi' }],
        [{ code: '215' }, { en: 'Hue: the angle around the colour wheel', da: 'Farvetone: vinklen rundt om farvehjulet' }],
        [{ code: '80%' }, { en: 'Saturation: 0% grey, 100% fully saturated', da: 'Mætning: 0% grå, 100% fuldt mættet' }],
        [{ code: '45%' }, { en: 'Lightness: 0% black, 100% white', da: 'Lyshed: 0% sort, 100% hvid' }],
      ],
      explanation: {
        en: 'The declaration `hsl(215 80% 45%)` is one complete colour. Inside it, `215` is the hue angle, `80%` is saturation, and `45%` is lightness.',
        da: 'Deklarationen `hsl(215 80% 45%)` er én komplet farve. Indeni er `215` farvetonevinklen, `80%` er mætningen, og `45%` er lysheden.',
      },
    }),
    b.single({
      slug: 'hsl-hover',
      section: 'HSL',
      prompt: {
        en: 'What did the hover rule change about the button\u2019s colour?',
        da: 'Hvad \u00e6ndrede hover-reglen ved knappens farve?',
      },
      code: '.button {\n    background-color: hsl(215 80% 45%);\n}\n\n.button:hover {\n    background-color: hsl(215 80% 35%);\n}',
      language: 'css',
      options: [
        {
          en: 'Only the lightness \u2014 the colour keeps its hue and saturation but gets darker',
          da: 'Kun lysheden \u2014 farven beholder farvetone og m\u00e6tning, men bliver m\u00f8rkere',
        },
        {
          en: 'Only the saturation \u2014 the colour becomes more vivid',
          da: 'Kun m\u00e6tningen \u2014 farven bliver mere m\u00e6ttet',
        },
        {
          en: 'The hue \u2014 the colour rotates to a new part of the wheel',
          da: 'Farvetonen \u2014 farven roterer til et nyt sted p\u00e5 hjulet',
        },
        {
          en: 'The opacity \u2014 the button becomes see-through',
          da: 'Opaciteten \u2014 knappen bliver gennemsigtig',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The button gets darker on hover. The rule lowers only lightness, from 45% to 35%, and keeps the hue at 215 and saturation at 80%.',
        da: 'Knappen bliver mørkere, når markøren er over den. Reglen sænker kun lysheden fra 45% til 35% og beholder farvetonen på 215 og mætningen på 80%.',
      },
    }),
    { ...b.matrix({
      slug: 'hsl-facts',
      section: 'HSL',
      prompt: {
        en: 'Is each statement about HSL true or false?',
        da: 'Er hvert udsagn om HSL sandt eller falsk?',
      },
      rows: [
        [
          {
            en: '0% saturation always gives a grey, whatever the hue.',
            da: '0% m\u00e6tning giver altid en gr\u00e5 tone, uanset farvetonen.',
          },
          0,
        ],
        [
          {
            en: '0% lightness is black and 100% lightness is white.',
            da: '0% lyshed er sort, og 100% lyshed er hvid.',
          },
          0,
        ],
        [
          {
            en: 'Red sits at 0deg (and 360deg) on the hue wheel.',
            da: 'R\u00f8d ligger ved 0deg (og 360deg) p\u00e5 farvehjulet.',
          },
          0,
        ],
        [
          {
            en: 'Equal lightness values in different hues always look equally bright.',
            da: 'Ens lyshedsv\u00e6rdier i forskellige farvetoner ser altid lige lyse ud.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Saturation 0% is grey, lightness runs black to white, and red is 0deg/360deg. Equal lightness in different hues does not necessarily look equally bright.',
        da: 'M\u00e6tning 0% er gr\u00e5, lyshed l\u00f8ber fra sort til hvid, og r\u00f8d er 0deg/360deg. Ens lyshed i forskellige farvetoner ser ikke n\u00f8dvendigvis lige lyst ud.',
      },
    }), retired: true },

    b.matrix({
      slug: 'hsl-facts.v2',
      section: 'HSL',
      prompt: {
        en: 'A stylesheet declares `--brand: hsl(215 80% 45%)`, `--muted: hsl(215 0% 55%)` and `--dark: hsl(215 80% 20%)`. Classify each statement about them.',
        da: 'Et stylesheet erklærer `--brand: hsl(215 80% 45%)`, `--muted: hsl(215 0% 55%)` og `--dark: hsl(215 80% 20%)`. Klassificér hvert udsagn om dem.',
      },
      rows: [
        [{ en: '`--muted` is grey because its saturation is 0%.', da: '`--muted` er grå, fordi mætningen er 0%.' }, 0],
        [{ en: '`--dark` is darker than `--brand` because its lightness is lower.', da: '`--dark` er mørkere end `--brand`, fordi lysheden er lavere.' }, 0],
        [{ en: '`--brand` and `--dark` keep the same hue and saturation.', da: '`--brand` og `--dark` beholder samme farvetone og mætning.' }, 0],
        [{ en: 'Equal lightness values in different hues always look equally bright.', da: 'Ens lyshedsværdier i forskellige farvetoner ser altid lige lyse ud.' }, 1],
      ],
      explanation: {
        en: '`--muted` has hue 215 but 0% saturation, so it is grey. `--brand` and `--dark` both use hue 215 and 80% saturation; only lightness changes from 45% to 20%, so `--dark` is darker. Equal lightness across different hues does not guarantee equal perceived brightness.',
        da: '`--muted` har farvetone 215 men 0% mætning, så den er grå. `--brand` og `--dark` bruger begge farvetone 215 og 80% mætning; kun lysheden ændres fra 45% til 20%, så `--dark` er mørkere. Ens lyshed i forskellige farvetoner garanterer ikke samme oplevede lysstyrke.',
      },
    }),

    // Alpha and element opacity
    b.single({
      slug: 'alpha-vs-opacity',
      section: 'Alpha and element opacity',
      prompt: {
        en: 'Panel A uses background-color: rgb(255 255 255 / 80%). Panel B sets opacity: 0.6 on the whole panel. What is the difference?',
        da: 'Panel A bruger background-color: rgb(255 255 255 / 80%). Panel B s\u00e6tter opacity: 0.6 p\u00e5 hele panelet. Hvad er forskellen?',
      },
      options: [
        {
          en: 'A makes only that background colour translucent; B composites the whole element \u2014 text, images and descendants \u2014 at reduced opacity',
          da: 'A g\u00f8r kun den baggrundsfarve gennemsigtig; B sammens\u00e6tter hele elementet \u2014 tekst, billeder og alt, det indeholder \u2014 med reduceret opacitet',
        },
        { en: 'Both do exactly the same thing', da: 'Begge g\u00f8r pr\u00e6cis det samme' },
        {
          en: 'A fades everything in the panel; B only the background',
          da: 'A toner alt i panelet; B kun baggrunden',
        },
        {
          en: 'A child of B can set opacity: 1 to escape the fading',
          da: 'Et barn af B kan s\u00e6tte opacity: 1 for at undg\u00e5 toningen',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Alpha on background-color affects only that colour, while opacity composites the whole element and its descendants \u2014 including text and images.',
        da: 'Alfa p\u00e5 background-color p\u00e5virker kun den farve, mens opacity sammens\u00e6tter hele elementet og alt, der ligger i det \u2014 ogs\u00e5 tekst og billeder.',
      },
    }),
    b.single({
      slug: 'opacity-child',
      section: 'Alpha and element opacity',
      prompt: {
        en: 'A card has opacity: 0.5. One of its children sets opacity: 1. How does the child render?',
        da: 'Et kort har opacity: 0.5. Et af dets b\u00f8rn s\u00e6tter opacity: 1. Hvordan vises barnet?',
      },
      options: [
        {
          en: 'Fully opaque \u2014 its own opacity: 1 wins',
          da: 'Helt d\u00e6kkende \u2014 dets egen opacity: 1 vinder',
        },
        {
          en: 'Still faded \u2014 a child cannot undo its parent\u2019s opacity',
          da: 'Stadig tonet \u2014 et barn kan ikke annullere sin for\u00e6lders opacitet',
        },
        { en: 'Invisible \u2014 the two opacities cancel out', da: 'Usynlig \u2014 de to opaciteter oph\u00e6ver hinanden' },
        {
          en: 'Faded twice, to 0.5 \u00d7 0.5 = 0.25',
          da: 'Tonet dobbelt, til 0,5 \u00d7 0,5 = 0,25',
        },
      ],
      answer: 1,
      explanation: {
        en: 'opacity composites the element and its descendants as one group; the child\u2019s own opacity: 1 cannot undo the parent\u2019s 0.5.',
        da: 'opacity sammens\u00e6tter elementet og alt, der ligger i det, som \u00e9n gruppe; barnets egen opacity: 1 kan ikke annullere for\u00e6lderens 0,5.',
      },
    }),

    // Colour spaces and derived colours
    b.categorise({
      slug: 'colour-function-sort',
      section: 'Colour spaces and derived colours',
      prompt: {
        en: 'Sort each colour value by whether it states a colour directly or derives it from another colour.',
        da: 'Sort\u00e9r hver farvev\u00e6rdi efter, om den angiver en farve direkte eller afleder den fra en anden farve.',
      },
      categories: [
        { en: 'States a colour directly', da: 'Angiver en farve direkte' },
        { en: 'Derives it from another colour', da: 'Afleder den fra en anden farve' },
      ],
      items: [
        [{ en: '#1d4ed8', da: '#1d4ed8' }, 0],
        [{ en: 'hsl(215 80% 45%)', da: 'hsl(215 80% 45%)' }, 0],
        [{ en: 'rgb(0 0 0 / 10%)', da: 'rgb(0 0 0 / 10%)' }, 0],
        [
          {
            en: 'color-mix(in srgb, var(--brand) 20%, white)',
            da: 'color-mix(in srgb, var(--brand) 20%, white)',
          },
          1,
        ],
        [
          {
            en: 'oklch(from var(--brand) calc(l * 0.8) c h)',
            da: 'oklch(from var(--brand) calc(l * 0.8) c h)',
          },
          1,
        ],
        [{ en: 'currentColor', da: 'currentColor' }, 1],
      ],
      explanation: {
        en: 'Hex, rgb() and hsl() describe a colour by its own values. color-mix() blends colours, relative colour syntax derives from a source colour, and currentColor takes the computed color.',
        da: 'Hex, rgb() og hsl() beskriver en farve med egne v\u00e6rdier. color-mix() blander farver, relativ farvesyntaks afleder fra en kildefarve, og currentColor tager den beregnede color.',
      },
    }),
    b.single({
      slug: 'color-mix-result',
      section: 'Colour spaces and derived colours',
      prompt: {
        en: 'Roughly what is --soft-brand?',
        da: 'Hvad er --soft-brand cirka?',
      },
      code: ':root {\n    --brand: #1d4ed8;\n    --soft-brand: color-mix(in srgb, var(--brand) 20%, white);\n}',
      language: 'css',
      options: [
        {
          en: 'A very light blue \u2014 20% brand blended with 80% white',
          da: 'En meget lys bl\u00e5 \u2014 20% brand blandet med 80% hvid',
        },
        {
          en: 'A very dark blue \u2014 80% brand blended with 20% white',
          da: 'En meget m\u00f8rk bl\u00e5 \u2014 80% brand blandet med 20% hvid',
        },
        {
          en: 'A fully transparent version of the brand colour',
          da: 'En helt gennemsigtig udgave af brandfarven',
        },
        {
          en: 'Exactly the brand colour \u2014 the mix changes nothing',
          da: 'N\u00f8jagtigt brandfarven \u2014 blandingen \u00e6ndrer intet',
        },
      ],
      answer: 0,
      explanation: {
        en: 'color-mix() blends the two colours in the given share: 20% brand with white gives a very light version of the brand colour.',
        da: 'color-mix() blander de to farver i det angivne forhold: 20% brand med hvid giver en meget lys udgave af brandfarven.',
      },
    }),
    b.single({
      slug: 'oklch-why',
      section: 'Colour spaces and derived colours',
      prompt: {
        en: 'Why might a designer build a palette of shades with oklch() rather than HSL?',
        da: 'Hvorfor kan en designer bygge en palet af nuancer med oklch() frem for HSL?',
      },
      options: [
        {
          en: 'OKLCH is perceptual, so equal changes tend to look more visually consistent',
          da: 'OKLCH er perceptuel, s\u00e5 lige \u00e6ndringer har en tendens til at se mere visuelt ensartede ud',
        },
        {
          en: 'oklch() produces smaller stylesheets',
          da: 'oklch() giver mindre stylesheets',
        },
        {
          en: 'HSL cannot express shades of blue',
          da: 'HSL kan ikke udtrykke nuancer af bl\u00e5',
        },
        {
          en: 'oklch() values are required by the CSS validator',
          da: 'oklch()-v\u00e6rdier kr\u00e6ves af CSS-validatoren',
        },
      ],
      answer: 0,
      explanation: {
        en: 'OKLCH uses lightness, chroma and hue in a perceptual space, so equal steps tend to be more visually consistent than HSL changes.',
        da: 'OKLCH bruger lyshed, chroma og farvetone i et perceptuelt rum, s\u00e5 lige trin har en tendens til at v\u00e6re mere visuelt ensartede end HSL-\u00e6ndringer.',
      },
    }),
    b.single({
      slug: 'gradient-what',
      section: 'Colour spaces and derived colours',
      prompt: {
        en: 'What does this declaration paint on the hero section?',
        da: 'Hvad tegner denne erkl\u00e6ring p\u00e5 hero-sektionen?',
      },
      code: '.hero {\n    background-image: linear-gradient(135deg, #0f172a, #1d4ed8);\n}',
      language: 'css',
      options: [
        {
          en: 'An image that blends between the two colours along a 135\u00b0 line',
          da: 'Et billede, der g\u00e5r bl\u00f8dt fra den ene farve til den anden langs en 135\u00b0-linje',
        },
        { en: 'A solid colour chosen at random', da: 'En ensfarvet flade, valgt tilf\u00e6ldigt' },
        { en: 'A 135px-wide border', da: 'En 135px bred kant' },
        {
          en: 'Nothing \u2014 gradients belong in an img element',
          da: 'Intet \u2014 gradients h\u00f8rer hjemme i et img-element',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Gradients are images made from colour stops; linear-gradient(135deg, \u2026) blends the two colours along a diagonal.',
        da: 'Gradients er billeder lavet af farvestop; linear-gradient(135deg, \u2026) blander de to farver langs en diagonal.',
      },
    }),

    // Contrast and meaning
    b.single({
      slug: 'contrast-normal-text',
      section: 'Contrast and meaning',
      prompt: {
        en: 'A paragraph of ordinary 16px regular text sits on a coloured background. Which WCAG AA contrast ratio should it meet?',
        da: 'Et afsnit med almindelig tekst p\u00e5 16px og normal skriftv\u00e6gt st\u00e5r p\u00e5 en farvet baggrund. Hvilket WCAG AA-kontrastforhold b\u00f8r det opfylde?',
      },
      options: [
        { en: '1.5:1 \u2014 any visible difference will do', da: '1,5:1 \u2014 enhver synlig forskel er nok' },
        { en: '3:1 \u2014 the same ratio as everything else', da: '3:1 \u2014 samme forhold som alt andet' },
        {
          en: '4.5:1 \u2014 the requirement for ordinary text',
          da: '4,5:1 \u2014 kravet til almindelig tekst',
        },
        {
          en: '10:1 \u2014 double the ordinary requirement',
          da: '10:1 \u2014 dobbelt s\u00e5 meget som det almindelige krav',
        },
      ],
      answer: 2,
      explanation: {
        en: 'WCAG AA asks for 4.5:1 for ordinary text; 3:1 applies to large text and to visual information needed to identify UI components and states.',
        da: 'WCAG AA kr\u00e6ver 4,5:1 for almindelig tekst; 3:1 g\u00e6lder stor tekst og visuel information, der er n\u00f8dvendig for at identificere UI-komponenter og tilstande.',
      },
    }),
    b.single({
      slug: 'contrast-large-text',
      section: 'Contrast and meaning',
      prompt: {
        en: 'A heading is 20px bold. Which ratio applies to it under AA, and why?',
        da: 'En overskrift er 20px og fed. Hvilket forhold g\u00e6lder for den under AA, og hvorfor?',
      },
      options: [
        {
          en: '3:1 \u2014 large text starts at 24px regular or about 18.67px bold',
          da: '3:1 \u2014 stor tekst begynder ved 24px med normal skriftv\u00e6gt eller omkring 18,67px med fed skrift',
        },
        {
          en: '4.5:1 \u2014 every text needs the ordinary ratio',
          da: '4,5:1 \u2014 al tekst beh\u00f8ver det almindelige forhold',
        },
        {
          en: '4.5:1 \u2014 headings are always ordinary text',
          da: '4,5:1 \u2014 overskrifter er altid almindelig tekst',
        },
        {
          en: 'No requirement \u2014 contrast rules apply only to body text',
          da: 'Intet krav \u2014 kontrastregler g\u00e6lder kun br\u00f8dtekst',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Large text under AA is at least 24 CSS pixels regular or about 18.67 CSS pixels bold, and needs 3:1. At 20px bold the heading is large text.',
        da: 'Stor tekst under AA er mindst 24 CSS-pixels med normal skriftv\u00e6gt eller omkring 18,67 CSS-pixels med fed skrift og kr\u00e6ver 3:1. Ved 20px med fed skrift er overskriften stor tekst.',
      },
    }),
    { ...b.multi({
      slug: 'contrast-facts',
      section: 'Contrast and meaning',
      prompt: {
        en: 'Which statements about contrast are true? Select all that apply.',
        da: 'Hvilke udsagn om kontrast passer? V\u00e6lg alle, der passer.',
      },
      options: [
        {
          en: 'Contrast depends on the foreground and the background together.',
          da: 'Kontrast afh\u00e6nger af forgrund og baggrund sammen.',
        },
        {
          en: 'Transparency or imagery behind the text counts towards the contrast.',
          da: 'Gennemsigtighed eller billeder bag teksten t\u00e6ller med i kontrasten.',
        },
        {
          en: 'An attractive palette automatically meets the AA ratios.',
          da: 'En tiltr\u00e6kkende palet opfylder automatisk AA-forholdene.',
        },
        {
          en: 'Colour should not be the only indication of an error, required field, or state.',
          da: 'Farve m\u00e5 ikke v\u00e6re den eneste indikation af en fejl, et p\u00e5kr\u00e6vet felt eller en tilstand.',
        },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Contrast is foreground against background, including what shows through. A pretty palette does not guarantee the ratios, and meaning must survive without colour.',
        da: 'Kontrast er forgrund mod baggrund, inklusive det, der skinner igennem. En k\u00f8n palet garanterer ikke forholdene, og betydningen m\u00e5 overleve uden farve.',
      },
    }), retired: true },

    b.multi({
      slug: 'contrast-facts.v2',
      section: 'Contrast and meaning',
      prompt: {
        en: 'A contrast tool measures the alert text below at 2.15:1. Which statements are correct? Select all that apply.',
        da: 'Et kontrastværktøj måler alarmteksten nedenfor til 2,15:1. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '.alert {\n    color: #ffffff;\n    background: #f59e0b;\n}',
      language: 'css',
      options: [
        { en: 'The pair fails AA for normal text.', da: 'Parret består ikke AA for almindelig tekst.' },
        { en: 'The pair fails AA for large text.', da: 'Parret består ikke AA for stor tekst.' },
        { en: 'Changing only the text colour can change the ratio.', da: 'Ændring af kun tekstfarven kan ændre forholdet.' },
        { en: 'The ratio is calculated from the relative luminance of both colours.', da: 'Forholdet beregnes ud fra begge farvers relative luminans.' },
        { en: 'The amber background is exempt because it is decorative.', da: 'Den ravgule baggrund er undtaget, fordi den er dekorativ.' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: '2.15:1 is below both the 4.5:1 normal-text and 3:1 large-text thresholds. The ratio is calculated from the relative luminance of the white text and the amber background, so changing either colour changes it. The background is part of the text contrast; it is not exempt merely because it is decorative.',
        da: '2,15:1 er under både grænsen på 4,5:1 for almindelig tekst og 3:1 for stor tekst. Forholdet beregnes ud fra den relative luminans af den hvide tekst og den ravgule baggrund, så ændring af en af farverne ændrer det. Baggrunden indgår i tekstkontrasten; den er ikke undtaget, blot fordi den er dekorativ.',
      },
    }),
    b.single({
      slug: 'colour-only-meaning',
      section: 'Contrast and meaning',
      prompt: {
        en: 'An invalid form field is marked by turning its border red \u2014 nothing else changes. What is wrong with that?',
        da: 'Et ugyldigt formularfelt markeres ved at g\u00f8re dets kant r\u00f8d \u2014 intet andet \u00e6ndres. Hvad er der galt med det?',
      },
      options: [
        {
          en: 'Nothing \u2014 red borders are the standard pattern',
          da: 'Intet \u2014 r\u00f8de kanter er standardm\u00f8nsteret',
        },
        {
          en: 'Red is too dark a colour for small borders',
          da: 'R\u00f8d er for m\u00f8rk en farve til sm\u00e5 kanter',
        },
        {
          en: 'Colour should not be the only indication; add text, a label or another cue that carries the meaning',
          da: 'Farve m\u00e5 ikke v\u00e6re den eneste indikation; tilf\u00f8j tekst, en label eller et andet signal, der b\u00e6rer betydningen',
        },
        {
          en: 'The border colour cannot be changed with CSS',
          da: 'Kantfarven kan ikke \u00e6ndres med CSS',
        },
      ],
      answer: 2,
      explanation: {
        en: 'Colour carries meaning here, but users who cannot distinguish colours miss it. An error message, label or other cue must carry the meaning as well.',
        da: 'Farven b\u00e6rer betydning her, men brugere, der ikke kan skelne farver, opdager det ikke. En fejlbesked, en label eller et andet signal m\u00e5 ogs\u00e5 b\u00e6re betydningen.',
      },
    }),
  ],
};
