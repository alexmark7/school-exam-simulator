import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });
const noteId = 'web.css.22-transitions-and-animations';
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Transition syntax
    b.annotate({
      slug: 'transition-parts',
      section: 'Transition syntax',
      prompt: {
        en: 'Label each part of the transition shorthand.',
        da: 'Sæt den rigtige betegnelse på hver del af transition-shorthandet.',
      },
      code: '.panel {\n    transition: transform 200ms ease-out 50ms;\n}',
      language: 'css',
      targets: [
        { text: 'transform', label: 'property' },
        { text: '200ms', label: 'duration' },
        { text: 'ease-out', label: 'timing function' },
        { text: '50ms', label: 'delay' },
      ],
      annotations: [
        { en: 'Property to animate', da: 'Egenskaben, der animeres' },
        { en: 'Duration', da: 'Varighed' },
        { en: 'Timing function', da: 'Timing-funktion' },
        { en: 'Delay before it starts', da: 'Forsinkelse før start' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'The shorthand reads property, duration, timing function, then the optional delay. The second time value is the delay.',
        da: 'Shorthandet læses som egenskab, varighed, timing-funktion og til sidst den valgfrie forsinkelse. Den anden tidsværdi er forsinkelsen.',
      },
    }),
    b.single({
      slug: 'which-value-is-delay',
      section: 'Transition syntax',
      prompt: {
        en: 'In this declaration, what does 50ms control?',
        da: 'Hvad styrer 50ms i denne deklaration?',
      },
      code: '.panel {\n    transition: opacity 200ms ease-out 50ms;\n}',
      language: 'css',
      options: [
        { en: 'How long the transition itself lasts', da: 'Hvor længe selve overgangen varer' },
        { en: 'How long to wait before the transition starts', da: 'Hvor længe der ventes, før overgangen starter' },
        { en: 'How fast the change happens at the end', da: 'Hvor hurtigt ændringen sker til sidst' },
        { en: 'How many times the transition repeats', da: 'Hvor mange gange overgangen gentages' },
      ],
      answer: 1,
      explanation: {
        en: 'The first time value is the duration and the second is the delay. 50ms is therefore the delay before the 200ms transition begins.',
        da: 'Den første tidsværdi er varigheden, og den anden er forsinkelsen. 50ms er derfor forsinkelsen, før overgangen på 200ms begynder.',
      },
    }),
    b.single({
      slug: 'no-change-no-transition',
      section: 'Transition syntax',
      prompt: {
        en: 'A class is added, but it sets the same transform value the element already has. What happens?',
        da: 'En klasse bliver tilføjet, men den sætter den samme transform-værdi, som elementet allerede har. Hvad sker der?',
      },
      code: '.panel {\n    transform: translateX(0);\n    transition: transform 200ms ease;\n}\n\n.panel.is-shifted {\n    transform: translateX(0);\n}',
      language: 'css',
      options: [
        {
          en: 'The panel moves and returns because the class changed.',
          da: 'Panelet bevæger sig og vender tilbage, fordi klassen ændrede sig.',
        },
        {
          en: 'The transition repeats once for every class in the document.',
          da: 'Overgangen gentages én gang for hver klasse i dokumentet.',
        },
        {
          en: 'Nothing moves: a transition needs a change between values.',
          da: 'Intet bevæger sig: en overgang kræver en ændring mellem værdier.',
        },
        {
          en: 'The transition duration doubles automatically.',
          da: 'Overgangens varighed fordobles automatisk.',
        },
      ],
      answer: 2,
      explanation: {
        en: 'A transition animates the difference between two values. If the declared value is unchanged, there is no difference to animate, even though the class changed.',
        da: 'En overgang animerer forskellen mellem to værdier. Hvis den erklærede værdi er uændret, er der ingen forskel at animere, selv om klassen ændrede sig.',
      },
    }),
    b.bug({
      slug: 'transition-on-hover-only',
      section: 'Transition syntax',
      prompt: {
        en: 'The colour changes smoothly on hover, but snaps back instantly when the pointer leaves. Mark the line with the bug.',
        da: 'Farven skifter jævnt ved hover, men springer øjeblikkeligt tilbage, når pegepinden forlader linket. Markér linjen med fejlen.',
      },
      code: '.action {\n    background-color: #1d4ed8;\n}\n\n.action:hover {\n    background-color: #1e40af;\n    transition: background-color 180ms ease;\n}',
      language: 'css',
      line: 7,
      explanation: {
        en: 'The transition is declared only in the hover rule. Put it in the base rule so the change is animated in both directions.',
        da: 'Overgangen er kun erklæret i hover-reglen. Læg den i grundreglen, så ændringen animeres i begge retninger.',
      },
    }),
    retire(b.single({
      slug: 'transition-all-pitfall',
      section: 'Transition syntax',
      prompt: {
        en: 'Why prefer `transition: opacity 200ms` to `transition: all 200ms` when only opacity should transition?',
        da: 'Hvorfor foretrække `transition: opacity 200ms` frem for `transition: all 200ms`, når kun `opacity` skal have en overgang?',
      },
      options: [
        {
          en: 'transition: all is invalid CSS in modern browsers.',
          da: 'transition: all er ugyldig CSS i moderne browsere.',
        },
        {
          en: 'Naming them keeps unrelated later changes from being animated.',
          da: 'Navngivning forhindrer, at senere ændringer af andre egenskaber også bliver animeret.',
        },
        {
          en: 'Naming them is required for the transition to run at all.',
          da: 'Navngivning er nødvendig for, at overgangen overhovedet kører.',
        },
        {
          en: 'transition: all only works on colour properties.',
          da: 'transition: all virker kun på farveegenskaber.',
        },
      ],
      answer: 1,
      explanation: {
        en: 'all can also start transitions on other eligible properties, including unrelated later changes. Naming the intended property keeps the effect under control. Properties that cannot transition are still unaffected, and a shorthand without a duration would not animate at all.',
        da: 'all kan også starte overgange på andre egenskaber, der understøtter dem, også senere ændringer, der ikke vedrører overgangen. Navngivning af den tilsigtede egenskab holder effekten under kontrol. Egenskaber, der ikke kan have overgange, påvirkes stadig ikke, og et shorthand uden varighed animerer slet ikke.',
      },
    })),
    b.single({
      slug: 'transition-all-pitfall-v2',
      section: 'Transition syntax',
      prompt: {
        en: 'Only the background should fade when `.is-busy` is added, but the panel also grows. Which change limits the transition to the background?',
        da: 'Kun baggrunden skal tone frem, når `.is-busy` tilføjes, men panelet vokser også. Hvilken ændring begrænser overgangen til baggrunden?',
      },
      code: '.panel {\n  width: 12rem;\n  background: #ffffff;\n  transition: all 200ms ease;\n}\n\n.panel.is-busy {\n  width: 16rem;\n  background: #fee2e2;\n}',
      language: 'css',
      options: [
        {
          en: 'transition: background-color 200ms ease;',
          da: 'transition: background-color 200ms ease;',
        },
        {
          en: 'transition: none;',
          da: 'transition: none;',
        },
        {
          en: 'transition: all 0ms ease;',
          da: 'transition: all 0ms ease;',
        },
        {
          en: 'transition: width 200ms ease;',
          da: 'transition: width 200ms ease;',
        },
      ],
      answer: 0,
      explanation: {
        en: '`transition: all` watches every animatable property, including `width`, so the panel grows and fades. Naming `background-color` keeps the width change immediate. `transition: none` removes all animation, 0ms makes it instant, and `width` would animate the wrong property.',
        da: '`transition: all` følger alle animerbare egenskaber, herunder `width`, så panelet både vokser og toner. Navngivning af `background-color` holder breddeændringen øjeblikkelig. `transition: none` fjerner al animation, 0ms gør den øjeblikkelig, og `width` ville animere den forkerte egenskab.',
      },
    }),
    retire(b.matrix({
      slug: 'transition-syntax-claims',
      section: 'Transition syntax',
      prompt: {
        en: 'Are these statements about transition syntax true or false?',
        da: 'Er hvert udsagn om transition-syntaks sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The first time value in the shorthand is the duration.',
            da: 'Den første tidsværdi i shorthandet er varigheden.',
          },
          0,
        ],
        [
          {
            en: 'The second time value is the delay.',
            da: 'Den anden tidsværdi er forsinkelsen.',
          },
          0,
        ],
        [
          {
            en: 'Commas separate transitions for different properties.',
            da: 'Kommaer adskiller overgange for forskellige egenskaber.',
          },
          0,
        ],
        [
          {
            en: 'transition: all prevents unrelated later changes from being animated.',
            da: 'transition: all forhindrer, at senere ændringer af andre egenskaber bliver animeret.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The shorthand takes property, duration, timing function and optional delay, and commas separate several transitions. transition: all does the opposite of preventing unrelated changes from animating.',
        da: 'Shorthandet tager egenskab, varighed, timing-funktion og valgfri forsinkelse, og kommaer adskiller flere overgange. transition: all animerer også ændringer af egenskaber, der ikke er nævnt.',
      },
    })),
    { ...b.typed({
      slug: 'write-transition',
      section: 'Transition syntax',
      prompt: {
        en: 'Complete the rule with a transition for background-color: 180ms with the ease timing function. Write the declaration only.',
        da: 'Fuldfør reglen med en overgang for background-color: 180ms med timing-funktionen ease. Skriv kun deklarationen.',
      },
      code: '.action {\n    background-color: #1d4ed8;\n    {{answer}}\n}',
      expected: 'transition: background-color 180ms ease;',
      alternatives: [
        'transition: background-color 180ms ease',
        'transition: background-color 180ms ease 0s;',
      ],
      language: 'css',
      explanation: {
        en: 'Name the property, give the duration with a unit and the timing function: transition: background-color 180ms ease. Naming the property avoids animating unrelated changes.',
        da: 'Navngiv egenskaben, angiv varigheden med en enhed og timing-funktionen: transition: background-color 180ms ease. Navngivningen forhindrer, at urelaterede ændringer animeres.',
      },
    }), retired: true },
    b.typed({
      slug: 'background-transition-duration',
      section: 'Transition syntax',
      prompt: {
        en: 'Fill in the duration for this background-color transition. It should last 180 milliseconds.',
        da: 'Udfyld varigheden af denne overgang for background-color. Den skal vare 180 millisekunder.',
      },
      code: '.action {\n    background-color: #1d4ed8;\n    transition: background-color {{answer}} ease;\n}',
      expected: '180ms',
      alternatives: ['.18s', '0.18s', '.180s', '0.180s'],
      language: 'css',
      explanation: {
        en: '180ms is 0.18 seconds. The time value includes a unit, and the property name and ease timing function are already in place.',
        da: '180ms er 0,18 sekunder. Tidsværdien har en enhed, og egenskabsnavnet og timing-funktionen ease står allerede i reglen.',
      },
    }),
    b.tokens({
      slug: 'transition-shorthand-slots',
      section: 'Transition syntax',
      prompt: {
        en: 'Fill the slots so the transition animates transform for 200ms and waits 50ms before it starts.',
        da: 'Udfyld pladserne, så overgangen animerer transform i 200ms og venter 50ms, før den starter.',
      },
      code: '.panel {\n    transition: {{property}} {{duration}} ease-out {{delay}};\n}',
      language: 'css',
      tokens: ['transform', '200ms', '50ms', 'display', 'infinite'],
      answers: { property: 0, duration: 1, delay: 2 },
      explanation: {
        en: 'The slots follow the shorthand order: property, duration and the optional delay. display does not interpolate like a colour, and infinite belongs to animation iteration, not a transition.',
        da: 'Pladserne følger shorthandets rækkefølge: egenskab, varighed og den valgfrie forsinkelse. display interpolerer ikke som en farve, og infinite hører til animationens gentagelser, ikke en overgang.',
      },
    }),

    // Timing and interpolation
    b.single({
      slug: 'linear-progress',
      section: 'Timing and interpolation',
      prompt: {
        en: 'A progress bar should advance at a constant rate from 0% to 100%. Which timing function should its transition use?',
        da: 'En statuslinje skal bevæge sig med konstant hastighed fra 0 % til 100 %. Hvilken timing-funktion skal dens overgang bruge?',
      },
      options: [
        { en: 'ease-in', da: 'ease-in' },
        { en: 'steps(3, end)', da: 'steps(3, end)' },
        { en: 'ease-out', da: 'ease-out' },
        { en: 'linear', da: 'linear' },
      ],
      answer: 3,
      explanation: {
        en: 'linear changes the value at a constant rate. ease-in and ease-out change the rate of progress, and steps(3, end) produces discrete jumps rather than even progress.',
        da: 'linear ændrer værdien med konstant hastighed. ease-in og ease-out ændrer udviklingens hastighed, og steps(3, end) giver diskrete spring i stedet for jævn fremdrift.',
      },
    }),
    b.single({
      slug: 'discrete-jumps-steps',
      section: 'Timing and interpolation',
      prompt: {
        en: 'A progress indicator should change in four visible jumps instead of moving continuously. Which timing function fits?',
        da: 'En statusindikator skal skifte i fire synlige spring i stedet for at bevæge sig jævnt. Hvilken timing-funktion passer?',
      },
      options: [
        { en: 'steps(4, end)', da: 'steps(4, end)' },
        { en: 'linear', da: 'linear' },
        { en: 'ease-in-out', da: 'ease-in-out' },
        { en: 'cubic-bezier(0.4, 0, 0.2, 1)', da: 'cubic-bezier(0.4, 0, 0.2, 1)' },
      ],
      answer: 0,
      explanation: {
        en: 'steps() produces discrete jumps, while linear, ease-in-out and cubic-bezier() produce smooth progress curves.',
        da: 'steps() giver diskrete spring, mens linear, ease-in-out og cubic-bezier() giver jævne udviklingskurver.',
      },
    }),
    b.single({
      slug: 'delay-plus-duration',
      section: 'Timing and interpolation',
      prompt: {
        en: 'At time zero a class change sets the already rendered panel’s opacity from 1 to 0. It stays at 0. When does the transition finish?',
        da: 'Ved tidspunkt nul ændrer et klasseskift opaciteten på det allerede viste panel fra 1 til 0. Den forbliver 0. Hvornår slutter overgangen?',
      },
      code: '.panel {\n    transition: opacity 300ms linear 100ms;\n}',
      language: 'css',
      options: [
        { en: 'After 300ms', da: 'Efter 300ms' },
        { en: 'After 100ms', da: 'Efter 100ms' },
        { en: 'After 400ms', da: 'Efter 400ms' },
        { en: 'After 200ms', da: 'Efter 200ms' },
      ],
      answer: 2,
      explanation: {
        en: 'The 100ms delay comes before the 300ms active transition, so the whole effect takes 400ms.',
        da: 'Forsinkelsen på 100ms kommer før selve overgangen på 300ms, så hele effekten tager 400ms.',
      },
    }),
    b.single({
      slug: 'cheaper-animation-properties',
      section: 'Timing and interpolation',
      prompt: {
        en: 'A panel should slide and fade without repeatedly recalculating the page layout. Which properties are recommended for that reason?',
        da: 'Et panel skal glide og tones uden gentagne genberegninger af sidens layout. Hvilke egenskaber anbefales af den grund?',
      },
      options: [
        { en: 'transform and opacity', da: 'transform og opacity' },
        { en: 'width and height', da: 'width og height' },
        { en: 'display and visibility', da: 'display og visibility' },
        { en: 'margin and padding', da: 'margin og padding' },
      ],
      answer: 0,
      explanation: {
        en: 'Animating transform or opacity often avoids the repeated layout work that changing width or height can require. It does not guarantee low rendering cost, but it is the better starting point.',
        da: 'Animering af transform eller opacity undgår ofte det gentagne layoutarbejde, som ændring af width eller height kan kræve. Det garanterer ikke billig rendering, men er et bedre udgangspunkt.',
      },
    }),
    b.matrix({
      slug: 'interpolation-claims',
      section: 'Timing and interpolation',
      prompt: {
        en: 'Are these statements about timing and interpolation true or false?',
        da: 'Er hvert udsagn om timing og interpolering sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A colour can blend smoothly between its endpoints.',
            da: 'En farve kan blende jævnt mellem sine endepunkter.',
          },
          0,
        ],
        [
          {
            en: 'display has discrete values and does not interpolate like a colour.',
            da: 'display har diskrete værdier og interpolerer ikke som en farve.',
          },
          0,
        ],
        [
          {
            en: 'cubic-bezier() defines a custom timing curve.',
            da: 'cubic-bezier() definerer en brugerdefineret timing-kurve.',
          },
          0,
        ],
        [
          {
            en: 'Animating transform guarantees low rendering cost on any element.',
            da: 'Animering af transform garanterer billig rendering på ethvert element.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Colours blend and cubic-bezier() defines a curve, while display switches discretely. Transform often costs less than layout changes but does not guarantee cheap rendering for large surfaces and effects.',
        da: 'Farver blander, og cubic-bezier() definerer en kurve, mens display skifter diskret. Transform koster ofte mindre end layoutændringer, men garanterer ikke billig rendering for store flader og effekter.',
      },
    }),

    // Keyframes
    retire(b.single({
      slug: 'from-and-to-percentages',
      section: 'Keyframes',
      prompt: {
        en: 'In a @keyframes rule, which percentages do from and to correspond to?',
        da: 'I en @keyframes-regel svarer from og to til hvilke procentdele?',
      },
      options: [
        { en: '0% and 100%', da: '0% og 100%' },
        { en: '1% and 99%', da: '1% og 99%' },
        { en: '50% and 100%', da: '50% og 100%' },
        { en: '0% and 50%', da: '0% og 50%' },
      ],
      answer: 0,
      explanation: {
        en: 'from means 0% and to means 100%. Intermediate percentage keyframes can describe more stages between them.',
        da: 'from betyder 0%, og to betyder 100%. Keyframes med mellemliggende procentdele kan beskrive flere trin imellem.',
      },
    })),
    b.single({
      slug: 'ordinary-style-after-animation',
      section: 'Keyframes',
      prompt: {
        en: 'The animation ends with opacity 1, the rule has no fill mode, and the element’s ordinary opacity is 0.4. What is the opacity after the animation completes?',
        da: 'Animationen slutter med opacity 1, reglen har ingen fill mode, og elementets almindelige opacity er 0,4. Hvad er opacity, efter animationen er færdig?',
      },
      code: '@keyframes reveal {\n    from { opacity: 0; }\n    to { opacity: 1; }\n}\n\n.notice {\n    opacity: 0.4;\n    animation: reveal 300ms ease-out;\n}',
      language: 'css',
      options: [
        { en: '1, because the animation keeps its final value', da: '1, fordi animationen beholder sin slutværdi' },
        { en: '0.4, because the ordinary style applies again', da: '0,4, fordi den almindelige stil gælder igen' },
        { en: '0, because the animation resets opacity', da: '0, fordi animationen nulstiller opacity' },
        { en: 'It depends on the browser’s default opacity', da: 'Det afhænger af browserens standardværdi for opacity' },
      ],
      answer: 1,
      explanation: {
        en: 'Without a fill mode the element’s ordinary style applies after completion. animation-fill-mode: forwards would keep the final keyframe value instead.',
        da: 'Uden fill mode gælder elementets almindelige stil efter afslutningen. animation-fill-mode: forwards ville i stedet beholde keyframe-slutværdien.',
      },
    }),
    { ...b.typed({
      slug: 'write-keyframes',
      section: 'Keyframes',
      prompt: {
        en: 'Write the keyframes rule named appear that fades opacity from 0 to 1. Use from and to, and only the opacity property.',
        da: 'Skriv keyframes-reglen med navnet appear, der toner opacity fra 0 til 1. Brug from og to og kun egenskaben opacity.',
      },
      code: '{{answer}}',
      expected: '@keyframes appear {\n    from { opacity: 0; }\n    to { opacity: 1; }\n}',
      alternatives: [
        '@keyframes appear {\n    from {\n        opacity: 0;\n    }\n    to {\n        opacity: 1;\n    }\n}',
        '@keyframes appear {\n    0% { opacity: 0; }\n    100% { opacity: 1; }\n}',
        '@keyframes appear { from { opacity: 0; } to { opacity: 1; } }',
      ],
      language: 'css',
      explanation: {
        en: 'The @keyframes rule names the sequence, and from and to describe the start and end values. The animation property then applies the sequence to an element.',
        da: '@keyframes-reglen navngiver sekvensen, og from og to beskriver start- og slutværdien. Derefter anvender animation-egenskaben sekvensen på et element.',
      },
    }), retired: true },
    b.multi({
      slug: 'valid-keyframes-rule',
      section: 'Keyframes',
      prompt: {
        en: 'Which rules correctly define @keyframes appear to animate opacity from 0 to 1? Select all that apply.',
        da: 'Hvilke regler definerer korrekt @keyframes appear, så opaciteten animeres fra 0 til 1? Vælg alle, der passer.',
      },
      options: [
        {
          en: '@keyframes appear { from { opacity: 0; } to { opacity: 1; } }',
          da: '@keyframes appear { from { opacity: 0; } to { opacity: 1; } }',
        },
        {
          en: '@keyframes appear { 0% { opacity: 0; } 100% { opacity: 1; } }',
          da: '@keyframes appear { 0% { opacity: 0; } 100% { opacity: 1; } }',
        },
        {
          en: '@keyframes Appear { from { opacity: 0; } to { opacity: 1; } }',
          da: '@keyframes Appear { from { opacity: 0; } to { opacity: 1; } }',
        },
        {
          en: '@keyframes appear { from { opacity: 1; } to { opacity: 0; } }',
          da: '@keyframes appear { from { opacity: 1; } to { opacity: 0; } }',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Keyframe names are case-sensitive, so animation: appear 2s does not find @keyframes Appear. from and to are equivalent to 0% and 100%, and either endpoint notation is valid as long as opacity runs from 0 to 1.',
        da: 'Keyframe-navne skelner mellem store og små bogstaver, så animation: appear 2s finder ikke @keyframes Appear. from og to svarer til 0% og 100%, og begge notationer er gyldige, så længe opaciteten går fra 0 til 1.',
      },
    }),
    b.bug({
      slug: 'duration-and-delay-swapped',
      section: 'Keyframes',
      prompt: {
        en: 'The notice should wait 100ms and then fade in over 250ms. Instead it waits too long and finishes too quickly. Mark the line with the bug.',
        da: 'Meddelelsen skal vente 100ms og derefter tones ind over 250ms. I stedet venter den for længe og er færdig for hurtigt. Markér linjen med fejlen.',
      },
      code: '.notice {\n    animation: appear 100ms ease-out 250ms;\n}',
      language: 'css',
      line: 2,
      explanation: {
        en: 'In the animation shorthand the first time value is the duration and the second is the delay. Line 2 must read appear 250ms ease-out 100ms.',
        da: 'I animation-shorthandet er den første tidsværdi varigheden, og den anden er forsinkelsen. Linje 2 skal være appear 250ms ease-out 100ms.',
      },
    }),
    b.matrix({
      slug: 'fill-mode-claims',
      section: 'Keyframes',
      prompt: {
        en: 'Are these statements about keyframe animations and fill mode true or false?',
        da: 'Er hvert udsagn om keyframe-animationer og fill mode sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'animation-fill-mode: forwards keeps the relevant final animation value after completion.',
            da: 'animation-fill-mode: forwards beholder den relevante endelige animationsværdi efter afslutningen.',
          },
          0,
        ],
        [
          {
            en: 'animation-fill-mode: forwards writes that value into the element’s inline style.',
            da: 'animation-fill-mode: forwards skriver den værdi ind i elementets inline style.',
          },
          1,
        ],
        [
          {
            en: 'The animation runs when the element receives the animation style.',
            da: 'Animationen kører, når elementet modtager animation-stilen.',
          },
          0,
        ],
        [
          {
            en: 'Intermediate percentage keyframes can describe more than two stages.',
            da: 'Keyframes med mellemliggende procentdele kan beskrive mere end to trin.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Forwards retains the final keyframe value but does not write it into inline style. A sequence can have intermediate percentage stages, and it starts when the animation style is applied.',
        da: 'Forwards beholder den endelige keyframe-værdi, men skriver den ikke ind i inline style. En sekvens kan have mellemliggende procentvise trin, og den starter, når animation-stilen anvendes.',
      },
    }),

    retire(b.match({
      slug: 'animation-longhands',
      section: 'Keyframes',
      prompt: {
        en: 'Match each animation property with what it controls.',
        da: 'Match hver animation-egenskab med det, den styrer.',
      },
      pairs: [
        [
          { en: 'animation-name', da: 'animation-name' },
          { en: 'The keyframe sequence to use', da: 'Den keyframe-sekvens, der skal bruges' },
        ],
        [
          { en: 'animation-iteration-count', da: 'animation-iteration-count' },
          { en: 'The number of cycles, or infinite', da: 'Antallet af gennemløb eller infinite' },
        ],
        [
          { en: 'animation-direction', da: 'animation-direction' },
          { en: 'Normal, reverse, or alternating cycles', da: 'Normale, omvendte eller skiftende gennemløb' },
        ],
        [
          { en: 'animation-play-state', da: 'animation-play-state' },
          { en: 'Running or paused', da: 'Kørende eller sat på pause' },
        ],
        [
          { en: 'animation-fill-mode', da: 'animation-fill-mode' },
          {
            en: 'Whether keyframe values apply outside the active interval',
            da: 'Om keyframe-værdier gælder uden for det aktive interval',
          },
        ],
      ],
      explanation: {
        en: 'The longhand properties split the shorthand into its parts: name, repetitions, direction, play state and fill mode. Duration, delay and timing function are separate longhands as well.',
        da: 'Longhand-egenskaberne deler shorthandet op i dets dele: navn, gentagelser, retning, afspilningstilstand og fill mode. Varighed, forsinkelse og timing-funktion er også selvstændige longhand-egenskaber.',
      },
    })),
    b.annotate({
      slug: 'animation-shorthand-parts-v2',
      section: 'Keyframes',
      prompt: {
        en: 'Label each part of the animation shorthand.',
        da: 'Sæt den rigtige betegnelse på hver del af animation-shorthandet.',
      },
      code: '.notice {\n  animation: appear 250ms ease-out 100ms infinite alternate both;\n}',
      language: 'css',
      targets: [
        { text: 'appear', label: 'name' },
        { text: '250ms', label: 'duration' },
        { text: 'ease-out', label: 'timing function' },
        { text: '100ms', label: 'delay' },
        { text: 'infinite', label: 'iteration count' },
        { text: 'alternate', label: 'direction' },
        { text: 'both', label: 'fill mode' },
      ],
      annotations: [
        { en: 'Animation name', da: 'Animationsnavn' },
        { en: 'Duration of one cycle', da: 'Varighed af ét gennemløb' },
        { en: 'Timing function', da: 'Timing-funktion' },
        { en: 'Delay before the active interval', da: 'Forsinkelse før det aktive interval' },
        { en: 'Number of cycles, or infinite', da: 'Antal gennemløb eller infinite' },
        { en: 'Direction of cycles', da: 'Retning for gennemløbene' },
        { en: 'Whether values apply outside the active interval', da: 'Om værdier gælder uden for det aktive interval' },
      ],
      answers: [0, 1, 2, 3, 4, 5, 6],
      explanation: {
        en: 'The shorthand order is name, duration, timing function, delay, iteration count, direction and fill mode. infinite repeats forever; alternate reverses every other cycle; both keeps values before and after the active interval.',
        da: 'Shorthandets rækkefølge er navn, varighed, timing-funktion, forsinkelse, antal gennemløb, retning og fill mode. infinite gentager for evigt; alternate vender hvert andet gennemløb; both beholder værdier før og efter det aktive interval.',
      },
    }),

    // Class changes from JavaScript
    { ...b.single({
      slug: 'toggle-is-not-synchronous',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'What is true right after this line runs?',
        da: 'Hvad er sandt lige efter, at denne linje er kørt?',
      },
      code: 'const panel = document.querySelector(".panel");\npanel.classList.toggle("is-shifted");',
      language: 'javascript',
      options: [
        {
          en: 'The class has changed, but the transition is still progressing over time.',
          da: 'Klassen er ændret, men overgangen er stadig i gang over tid.',
        },
        {
          en: 'The class has changed, and the transition has already finished synchronously.',
          da: 'Klassen er ændret, og overgangen er allerede færdig synkront.',
        },
        {
          en: 'The class changes first when the transition ends.',
          da: 'Klassen ændres først, når overgangen slutter.',
        },
        {
          en: 'The transition runs only if the element is inline-styled.',
          da: 'Overgangen kører kun, hvis elementet har inline style.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'JavaScript changes the state at once, but adding a class does not synchronously finish the transition. CSS animates the change over its duration.',
        da: 'JavaScript ændrer tilstanden med det samme, men tilføjelsen af en klasse afslutter ikke overgangen synkront. CSS animerer ændringen over dens varighed.',
      },
    }), retired: true },
    retire(b.single({
      slug: 'toggle-transition-not-synchronous',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'The panel has the CSS shown. Right after `panel.classList.toggle("is-shifted")` runs, what is true?',
        da: 'Panelet har den viste CSS. Hvad er sandt lige efter, at `panel.classList.toggle("is-shifted")` er kørt?',
      },
      code: '.panel {\n    transform: translateX(0);\n    transition: transform 200ms ease;\n}\n\n.panel.is-shifted {\n    transform: translateX(1rem);\n}',
      language: 'css',
      options: [
        {
          en: 'The class has changed immediately, and the browser then processes the style change and animates the transition over time.',
          da: 'Klassen er ændret med det samme, og browseren behandler derefter stilændringen og animerer overgangen over tid.',
        },
        {
          en: 'The class has changed, and the transition has already finished synchronously.',
          da: 'Klassen er ændret, og overgangen er allerede færdig synkront.',
        },
        {
          en: 'The class changes first when the transition ends.',
          da: 'Klassen ændres først, når overgangen slutter.',
        },
        {
          en: 'The transition runs only if the element is inline-styled.',
          da: 'Overgangen kører kun, hvis elementet har inline style.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'classList.toggle changes the class synchronously. The browser may recalculate style after the call, then animates the transform change over the transition’s 200ms duration. The class itself does not wait for the animation.',
        da: 'classList.toggle ændrer klassen synkront. Browseren kan genberegne stilen efter kaldet og animerer derefter transform-ændringen over overgangens 200ms. Klassen selv venter ikke på animationen.',
      },
    })),
    b.single({
      slug: 'toggle-transition-synchronous-v2',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'The JavaScript runs once and returns. Which statement is true immediately after the call returns?',
        da: 'JavaScriptet kører én gang og vender tilbage. Hvilket udsagn er sandt lige efter, at kaldet er returneret?',
      },
      code: '<div class="panel">Panel</div>\n\n<style>\n.panel {\n  transform: translateX(0);\n  transition: transform 200ms ease;\n}\n\n.panel.is-shifted {\n  transform: translateX(1rem);\n}\n</style>\n\n<script>\nconst panel = document.querySelector(".panel");\npanel.classList.toggle("is-shifted");\n</script>',
      language: 'html',
      options: [
        {
          en: 'The class has changed; the transform is still animating over the next 200 ms.',
          da: 'Klassen er ændret; transform animerer stadig over de næste 200 ms.',
        },
        {
          en: 'The class and transform have both changed instantly; no animation runs.',
          da: 'Både klassen og transform er ændret øjeblikkeligt; der kører ingen animation.',
        },
        {
          en: 'The class changes only after the 200 ms transition ends.',
          da: 'Klassen ændres først, når overgangen på 200 ms slutter.',
        },
        {
          en: 'The transform changes only if the panel has an inline style.',
          da: 'Transform ændres kun, hvis panelet har inline style.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'classList.toggle changes the class synchronously. The browser may recalculate style after the call, then interpolates the transform from 0 to 1rem over 200 ms. The class itself does not wait for the animation, and inline style is not required.',
        da: 'classList.toggle ændrer klassen synkront. Browseren kan genberegne stilen efter kaldet og interpolerer derefter transform fra 0 til 1rem over 200 ms. Klassen venter ikke på animationen, og inline style er ikke nødvendig.',
      },
    }),
    b.single({
      slug: 'per-frame-movement',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'A dragging interaction must move an element according to the pointer position on every frame. Which approach fits better than assuming an interval has a precise frame rate?',
        da: 'En trækkeinteraktion skal flytte et element efter pegepindens position i hver frame. Hvilken tilgang passer bedre end at antage, at et interval har en præcis framerate?',
      },
      options: [
        { en: 'setInterval with a fixed 16ms delay', da: 'setInterval med fast 16ms forsinkelse' },
        { en: 'A CSS transition on left and top', da: 'En CSS-overgang på left og top' },
        { en: 'animation-fill-mode: forwards', da: 'animation-fill-mode: forwards' },
        { en: 'requestAnimationFrame', da: 'requestAnimationFrame' },
      ],
      answer: 3,
      explanation: {
        en: 'requestAnimationFrame fits movement derived from elapsed time or pointer position, because it runs in step with the browser’s frames. An interval does not guarantee a precise frame rate.',
        da: 'requestAnimationFrame passer til bevægelse, der afledes af den forløbne tid eller pegepindens position, fordi den følger browserens frames. Et interval garanterer ikke en præcis framerate.',
      },
    }),
    { ...b.typed({
      slug: 'write-shifted-rule',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'Complete the rule that moves the panel 1rem to the right when it has the class is-shifted. Use transform.',
        da: 'Fuldfør reglen, der flytter panelet 1rem til højre, når det har klassen is-shifted. Brug transform.',
      },
      code: '.panel {\n    transform: translateX(0);\n    transition: transform 200ms ease;\n}\n\n.panel.is-shifted {\n    {{answer}}\n}',
      expected: 'transform: translateX(1rem);',
      alternatives: ['transform: translateX(1rem)', 'transform:translateX(1rem);', 'transform: translate(1rem, 0);'],
      language: 'css',
      explanation: {
        en: 'The class only supplies a different transform value; the transition already declared on .panel animates the movement in both directions.',
        da: 'Klassen leverer kun en anden transform-værdi; overgangen, der allerede er erklæret på .panel, animerer bevægelsen i begge retninger.',
      },
    }), retired: true },
    b.typed({
      slug: 'shifted-panel-distance',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'Fill in the horizontal translation distance that moves the panel 1rem to the right.',
        da: 'Udfyld den vandrette forskydning, så panelet flyttes 1rem til højre.',
      },
      code: '.panel {\n    transform: translateX(0);\n    transition: transform 200ms ease;\n}\n\n.panel.is-shifted {\n    transform: translateX({{answer}});\n}',
      expected: '1rem',
      language: 'css',
      explanation: {
        en: 'translateX takes a length. 1rem moves the panel 1rem to the right, and the transition already declared on .panel animates the movement in both directions.',
        da: 'translateX tager en længde. 1rem flytter panelet 1rem til højre, og overgangen, der allerede er erklæret på .panel, animerer bevægelsen i begge retninger.',
      },
    }),
    b.matrix({
      slug: 'javascript-css-roles',
      section: 'Class changes from JavaScript',
      prompt: {
        en: 'Are these statements about class changes from JavaScript true or false?',
        da: 'Er hvert udsagn om klasseændringer fra JavaScript sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'JavaScript can change the state that triggers a transition.',
            da: 'JavaScript kan ændre den tilstand, der udløser en overgang.',
          },
          0,
        ],
        [
          {
            en: 'CSS supplies the movement between the two states.',
            da: 'CSS leverer bevægelsen mellem de to tilstande.',
          },
          0,
        ],
        [
          {
            en: 'classList.toggle waits for the transition before changing the class.',
            da: 'classList.toggle venter på overgangen, før klassen ændres.',
          },
          1,
        ],
        [
          {
            en: 'requestAnimationFrame suits per-frame movement from pointer position.',
            da: 'requestAnimationFrame passer til bevægelse pr. frame ud fra pegepindens position.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'JavaScript changes state and CSS animates the change; the class changes immediately, not after the transition. Per-frame movement is better tied to requestAnimationFrame than to a fixed interval.',
        da: 'JavaScript ændrer tilstanden, og CSS animerer ændringen; klassen ændres med det samme, ikke efter overgangen. Bevægelse pr. frame er bedre knyttet til requestAnimationFrame end til et fast interval.',
      },
    }),

    // Reduced motion
    b.single({
      slug: 'reduced-motion-media-feature',
      section: 'Reduced motion',
      prompt: {
        en: 'A user turns on the operating system’s Reduce Motion setting. Which media feature lets CSS detect that preference?',
        da: 'En bruger slår styresystemets indstilling til reduceret bevægelse til. Hvilken medieegenskab lader CSS registrere den præference?',
      },
      options: [
        { en: 'prefers-color-scheme', da: 'prefers-color-scheme' },
        { en: 'prefers-reduced-motion', da: 'prefers-reduced-motion' },
        { en: 'max-width', da: 'max-width' },
        { en: 'orientation', da: 'orientation' },
      ],
      answer: 1,
      explanation: {
        en: 'prefers-reduced-motion: reduce matches the user’s request for less motion. prefers-color-scheme, max-width and orientation describe other conditions.',
        da: 'prefers-reduced-motion: reduce matcher brugerens ønske om mindre bevægelse. prefers-color-scheme, max-width og orientation beskriver andre forhold.',
      },
    }),
    b.single({
      slug: 'animation-only-feedback',
      section: 'Reduced motion',
      prompt: {
        en: 'A “saved” confirmation is shown only by a short bouncing animation of the save icon. What is the problem with that?',
        da: 'En “gemt”-bekræftelse vises kun som en kort hoppende animation af gem-ikonet. Hvad er problemet med det?',
      },
      options: [
        {
          en: 'The meaningful change is communicated only by motion, so it can be missed or removed.',
          da: 'Den betydningsfulde ændring formidles kun gennem bevægelse, så den kan overses eller fjernes.',
        },
        {
          en: 'The animation is too short to be seen on a large screen.',
          da: 'Animationen er for kort til at blive set på en stor skærm.',
        },
        {
          en: 'A bouncing icon uses too much contrast.',
          da: 'Et hoppende ikon bruger for meget kontrast.',
        },
        {
          en: 'The save action needs a longer transition duration.',
          da: 'Gem-handlingen har brug for en længere overgangsvarighed.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An animation should not be the only way a saved state or error is communicated. With reduced motion the animation may be removed, and the confirmation would disappear with it.',
        da: 'En animation bør ikke være den eneste måde, en gemt tilstand eller fejl formidles på. Med reduceret bevægelse kan animationen blive fjernet, og bekræftelsen forsvinder med den.',
      },
    }),
    { ...b.typed({
      slug: 'write-reduced-motion-query',
      section: 'Reduced motion',
      prompt: {
        en: 'Complete the media query so the rules inside apply when the user prefers reduced motion.',
        da: 'Fuldfør media queryen, så reglerne indeni gælder, når brugeren foretrækker reduceret bevægelse.',
      },
      code: '{{answer}} {\n    .action,\n    .panel {\n        transition: none;\n    }\n\n    .notice {\n        animation: none;\n    }\n}',
      expected: '@media (prefers-reduced-motion: reduce)',
      alternatives: [
        '@media screen and (prefers-reduced-motion: reduce)',
        '@media (prefers-reduced-motion:reduce)',
      ],
      language: 'css',
      explanation: {
        en: 'The media query uses the feature prefers-reduced-motion with the value reduce. Inside it, transitions and animations can be turned off while the states and content remain available.',
        da: 'Media queryen bruger featuren prefers-reduced-motion med værdien reduce. Indeni kan overgange og animationer slås fra, mens tilstande og indhold stadig er tilgængelige.',
      },
    }), retired: true },
    b.typed({
      slug: 'reduced-motion-feature-value',
      section: 'Reduced motion',
      prompt: {
        en: 'Fill in the media feature value for a user who prefers reduced motion.',
        da: 'Udfyld værdien for en bruger, der foretrækker reduceret bevægelse.',
      },
      code: '@media (prefers-reduced-motion: {{answer}}) {\n    .action,\n    .panel {\n        transition: none;\n    }\n\n    .notice {\n        animation: none;\n    }\n}',
      expected: 'reduce',
      language: 'css',
      explanation: {
        en: 'The feature prefers-reduced-motion takes the value reduce when the user asks for less motion. The @media prelude is already in place, and the rules inside turn off transitions and animations.',
        da: 'Featuren prefers-reduced-motion har værdien reduce, når brugeren ønsker mindre bevægelse. @media-forspændingen står allerede der, og reglerne indeni slår overgange og animationer fra.',
      },
    }),
    retire(b.multi({
      slug: 'reduced-motion-practice',
      section: 'Reduced motion',
      prompt: {
        en: 'Which choices follow good practice for reduced motion? Select all that apply.',
        da: 'Hvilke valg følger god praksis for reduceret bevægelse? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Remove all text feedback so the animation stands out more.',
          da: 'Fjern al tekstfeedback, så animationen træder tydeligere frem.',
        },
        {
          en: 'Keep states and content available without non-essential movement.',
          da: 'Behold tilstande og indhold uden unødig bevægelse.',
        },
        {
          en: 'Do not make an animation the only way to communicate a saved state or error.',
          da: 'Gør ikke en animation til den eneste måde at formidle en gemt tilstand eller fejl på.',
        },
        {
          en: 'Offer a way to pause or stop continuous movement.',
          da: 'Tilbyd en måde at sætte vedvarende bevægelse på pause eller stoppe den.',
        },
        {
          en: 'Keep a large spinning banner running because motion is always decorative.',
          da: 'Lad et stort roterende banner køre, fordi bevægelse altid er dekorativ.',
        },
      ],
      answers: [1, 2, 3],
      explanation: {
        en: 'Reduced motion keeps the meaning without non-essential movement: content stays available, feedback does not rely on animation alone, and continuous motion can be paused. Removing text feedback works against that.',
        da: 'Reduceret bevægelse bevarer betydningen uden unødig bevægelse: indholdet forbliver tilgængeligt, feedback afhænger ikke kun af animation, og vedvarende bevægelse kan pauses. Fjernelse af tekstfeedback virker imod det.',
      },
    })),
    b.multi({
      slug: 'reduced-motion-practice-v2',
      section: 'Reduced motion',
      prompt: {
        en: 'A team ships a page with a saved-confirmation bounce, a focus-ring transition and a large decorative spinner. It is reviewing its reduced-motion behaviour. Which choices follow good practice? Select all that apply.',
        da: 'Et team udgiver en side med en hoppende gemt-bekræftelse, en fokusring-overgang og en stor dekorativ spinner. Teamet gennemgår sin adfærd for reduceret bevægelse. Hvilke valg følger god praksis? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Keep states and content available without non-essential movement.',
          da: 'Behold tilstande og indhold uden unødig bevægelse.',
        },
        {
          en: 'Do not make an animation the only way to communicate a saved state or error.',
          da: 'Gør ikke en animation til den eneste måde at formidle en gemt tilstand eller fejl på.',
        },
        {
          en: 'Offer a way to pause or stop continuous movement.',
          da: 'Tilbyd en måde at sætte vedvarende bevægelse på pause eller stoppe den.',
        },
        {
          en: 'Remove all transitions, including focus and state feedback, whenever reduced motion is requested.',
          da: 'Fjern alle overgange, også fokus- og tilstandsfremhævning, når der bedes om reduceret bevægelse.',
        },
        {
          en: 'Keep a large decorative spinner running because it is not part of the task.',
          da: 'Lad en stor dekorativ spinner køre, fordi den ikke er en del af opgaven.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Reduced motion keeps the meaning without non-essential movement: states and content stay available, feedback does not rely on animation alone, and continuous motion can be paused. Removing necessary focus/state feedback is too broad; decorative motion can be removed.',
        da: 'Reduceret bevægelse bevarer betydningen uden unødig bevægelse: tilstande og indhold forbliver tilgængelige, feedback afhænger ikke kun af animation, og vedvarende bevægelse kan pauses. At fjerne nødvendig fokus-/tilstandsfremhævning er for bredt; dekorativ bevægelse kan fjernes.',
      },
    }),
    b.matrix({
      slug: 'reduced-motion-claims',
      section: 'Reduced motion',
      prompt: {
        en: 'Are these statements about reduced motion true or false?',
        da: 'Er hvert udsagn om reduceret bevægelse sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The prefers-reduced-motion media query can be used to set transition and animation to none.',
            da: 'Media queryen prefers-reduced-motion kan bruges til at sætte transition og animation til none.',
          },
          0,
        ],
        [
          {
            en: 'With reduced motion, states and content should remain available.',
            da: 'Med reduceret bevægelse skal tilstande og indhold forblive tilgængelige.',
          },
          0,
        ],
        [
          {
            en: 'Motion is the preferred way to communicate an error.',
            da: 'Bevægelse er den foretrukne måde at formidle en fejl på.',
          },
          1,
        ],
        [
          {
            en: 'Continuous movement may need a way to pause or stop it.',
            da: 'Vedvarende bevægelse kan kræve en måde at sætte den på pause eller stoppe den.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Reduced motion removes non-essential movement while keeping state and content available. Meaningful feedback must not depend on animation alone, and continuous movement should be controllable.',
        da: 'Reduceret bevægelse fjerner unødig bevægelse, mens tilstand og indhold forbliver tilgængelige. Betydningsfuld feedback må ikke afhænge af animation alene, og vedvarende bevægelse bør kunne kontrolleres.',
      },
    }),
  ],
};
