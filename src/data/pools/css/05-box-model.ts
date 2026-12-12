import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.css.05-box-model';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // The four areas
    retire(b.annotate({
      slug: 'box-parts',
      section: 'The four areas',
      prompt: {
        en: 'Label each marked declaration with the box-model area or role it controls.',
        da: 'S\u00e6t den rigtige forklaring p\u00e5 hver markerede erkl\u00e6ring: det boksmodel-omr\u00e5de eller den rolle, den styrer.',
      },
      code: '.box {\n    width: 300px;\n    padding: 20px;\n    border: 10px solid #1f2937;\n    margin: 16px;\n}',
      targets: [
        { text: 'padding: 20px', label: 'the padding' },
        { text: 'border: 10px solid #1f2937', label: 'the border' },
        { text: 'margin: 16px', label: 'the margin' },
        { text: 'width: 300px', label: 'the width' },
      ],
      annotations: [
        {
          en: 'Space between the content and the border; the background extends through it',
          da: 'Afstand mellem indholdet og kanten; baggrunden fylder den ud',
        },
        {
          en: 'The edge drawn around content and padding',
          da: 'Kanten, der tegnes rundt om indhold og padding',
        },
        {
          en: 'Transparent space outside the border',
          da: 'Gennemsigtig plads uden for kanten',
        },
        {
          en: 'Sizes the content box while box-sizing is content-box',
          da: 'S\u00e6tter st\u00f8rrelsen af indholdsboksen, s\u00e5 l\u00e6nge box-sizing er content-box',
        },
      ],
      answers: [0, 1, 2, 3],
      language: 'css',
      explanation: {
        en: 'The box is content surrounded by padding, border and margin. With the default content-box, width measures the content alone.',
        da: 'Boksen er indhold omgivet af padding, kant og margin. Med standarden content-box m\u00e5ler width kun indholdet.',
      },
    })),
    b.annotate({
      slug: 'box-parts.v2',
      section: 'The four areas',
      prompt: {
        en: 'The rule below sets the four box areas. Label each marked declaration with its role.',
        da: 'Reglen nedenfor sætter de fire boksområder. Sæt den rigtige rolle på hver markeret erklæring.',
      },
      code: '.box {\n    width: 300px;\n    padding: 20px;\n    border: 10px solid #1f2937;\n    margin: 16px;\n}',
      targets: [
        { text: 'padding: 20px', label: 'marked declaration 1' },
        { text: 'border: 10px solid #1f2937', label: 'marked declaration 2' },
        { text: 'margin: 16px', label: 'marked declaration 3' },
        { text: 'width: 300px', label: 'marked declaration 4' },
      ],
      annotations: [
        {
          en: 'Space between the content and the border; the background extends through it',
          da: 'Afstand mellem indholdet og kanten; baggrunden fylder den ud',
        },
        {
          en: 'The edge drawn around content and padding',
          da: 'Kanten, der tegnes rundt om indhold og padding',
        },
        {
          en: 'Transparent space outside the border',
          da: 'Gennemsigtig plads uden for kanten',
        },
        {
          en: 'Sizes the content box while box-sizing is content-box',
          da: 'S\u00e6tter st\u00f8rrelsen af indholdsboksen, s\u00e5 l\u00e6nge box-sizing er content-box',
        },
      ],
      answers: [0, 1, 2, 3],
      language: 'css',
      explanation: {
        en: 'Padding is the space inside the border and outside the content. Border is the edge around content and padding, margin is the transparent space outside it, and width sizes the content box under content-box.',
        da: 'Padding er pladsen inden for kanten og uden for indholdet. Border er kanten rundt om indhold og padding, margin er den gennemsigtige plads udenfor, og width sætter indholdsboksens størrelse under content-box.',
      },
    }),
    b.match({
      slug: 'area-roles',
      section: 'The four areas',
      prompt: {
        en: 'Match each part of the box model to its role.',
        da: 'Match hver del af boksmodellen med dens rolle.',
      },
      pairs: [
        [
          { code: 'content' },
          {
            en: 'Holds the text, images and child elements',
            da: 'Indeholder tekst, billeder og børneelementer',
          },
        ],
        [
          { code: 'padding' },
          {
            en: 'Space between the content and the border',
            da: 'Afstand mellem indholdet og kanten',
          },
        ],
        [
          { code: 'border' },
          {
            en: 'The edge surrounding content and padding',
            da: 'Kanten rundt om indhold og padding',
          },
        ],
        [
          { code: 'margin' },
          {
            en: 'Transparent space outside the border',
            da: 'Gennemsigtig plads uden for kanten',
          },
        ],
      ],
      explanation: {
        en: 'Content is surrounded by padding, then the border, then the transparent margin outside it.',
        da: 'Indholdet omgives af padding, derefter kanten, og yderst den gennemsigtige margin.',
      },
    }),
    retire(b.single({
      slug: 'background-through-padding',
      section: 'The four areas',
      prompt: {
        en: 'An element has a background colour and 2rem of padding. With the default background-clip, where does the colour appear?',
        da: 'Et element har en baggrundsfarve og 2rem padding. Hvor vises farven med standardværdien for background-clip?',
      },
      options: [
        {
          en: 'Through the padding as well, up to the border',
          da: 'Ogs\u00e5 gennem paddingen, helt ud til kanten',
        },
        { en: 'Only behind the content', da: 'Kun bag indholdet' },
        {
          en: 'Through the padding and further out under the margin',
          da: 'Gennem paddingen og l\u00e6ngere ud under marginen',
        },
        {
          en: 'Nowhere \u2014 backgrounds ignore padding',
          da: 'Ingen steder \u2014 baggrunde ignorerer padding',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The background covers the content and padding and can show through a transparent border. The element’s background does not extend into its margin.',
        da: 'Baggrunden dækker indholdet og paddingen og kan ses gennem en gennemsigtig kant. Elementets baggrund fortsætter ikke ud i marginen.',
      },
    })),
    b.single({
      slug: 'background-through-padding.v2',
      section: 'The four areas',
      prompt: {
        en: 'With the default background-clip, where does the background colour paint?',
        da: 'Hvor males baggrundsfarven med standardværdien for background-clip?',
      },
      code: '.card {\n    background-color: #fde68a;\n    padding: 2rem;\n    border: 1px solid #334155;\n}',
      language: 'css',
      options: [
        { en: 'Through the padding as well, up to the border', da: 'Også gennem paddingen, helt ud til kanten' },
        { en: 'Only behind the content', da: 'Kun bag indholdet' },
        { en: 'Through the padding and further out under the margin', da: 'Gennem paddingen og længere ud under marginen' },
        { en: 'Nowhere — backgrounds ignore padding', da: 'Ingen steder — baggrunde ignorerer padding' },
      ],
      answer: 0,
      explanation: {
        en: 'The default background-clip is border-box, so the colour paints behind the content and the 2rem padding up to the border. It does not paint under the margin.',
        da: 'Standardværdien for background-clip er border-box, så farven males bag indholdet og de 2rem padding helt ud til kanten. Den males ikke under marginen.',
      },
    }),

    // box-sizing
    b.single({
      slug: 'content-box-width',
      section: '`box-sizing`',
      prompt: {
        en: 'With box-sizing: content-box (the default), how wide is the box from border edge to border edge?',
        da: 'Med box-sizing: content-box (standarden), hvor bred er boksen fra kant til kant?',
      },
      code: '.box {\n    width: 300px;\n    padding: 20px;\n    border: 10px solid #1f2937;\n    margin: 16px;\n}',
      language: 'css',
      options: [
        { en: '340px \u2014 width plus the padding', da: '340px \u2014 width plus paddingen' },
        { en: '300px \u2014 the declared width', da: '300px \u2014 den erkl\u00e6rede bredde' },
        { en: '392px \u2014 width, padding, border and margins', da: '392px \u2014 width, padding, kant og marginer' },
        { en: '360px \u2014 width plus padding and border on both sides', da: '360px \u2014 width plus padding og kant p\u00e5 begge sider' },
      ],
      answer: 3,
      explanation: {
        en: '300 + 20 + 20 + 10 + 10 = 360px from border edge to border edge. 392px would count the margins, which sit outside the box.',
        da: '300 + 20 + 20 + 10 + 10 = 360px fra kant til kant. 392px ville t\u00e6lle marginerne med, og de ligger uden for boksen.',
      },
    }),
    b.single({
      slug: 'border-box-content-width',
      section: '`box-sizing`',
      prompt: {
        en: 'The same declarations, but with box-sizing: border-box. How wide is the content box?',
        da: 'Samme erkl\u00e6ringer, men med box-sizing: border-box. Hvor bred er indholdsboksen?',
      },
      code: '.box {\n    box-sizing: border-box;\n    width: 300px;\n    padding: 20px;\n    border: 10px solid #1f2937;\n}',
      language: 'css',
      options: [
        { en: '300px \u2014 the border box is 300px wide', da: '300px \u2014 kantboksen er 300px bred' },
        { en: '280px \u2014 width minus the border only', da: '280px \u2014 width minus kun kanten' },
        { en: '260px \u2014 width minus the padding only', da: '260px \u2014 width minus kun paddingen' },
        { en: '240px \u2014 width minus padding and border on both sides', da: '240px \u2014 width minus padding og kant p\u00e5 begge sider' },
      ],
      answer: 3,
      explanation: {
        en: 'With border-box the declared width covers padding and border, so the content gets 300 \u2212 20 \u2212 20 \u2212 10 \u2212 10 = 240px.',
        da: 'Med border-box d\u00e6kker den erkl\u00e6rede bredde padding og kant, s\u00e5 indholdet f\u00e5r 300 \u2212 20 \u2212 20 \u2212 10 \u2212 10 = 240px.',
      },
    }),
    b.multi({
      slug: 'border-box-facts',
      section: '`box-sizing`',
      prompt: {
        en: 'Which statements about box-sizing are true? Select all that apply.',
        da: 'Hvilke udsagn om box-sizing passer? V\u00e6lg alle, der passer.',
      },
      options: [
        {
          en: 'With border-box, the declared width includes padding and border.',
          da: 'Med border-box omfatter den erkl\u00e6rede bredde padding og kant.',
        },
        {
          en: 'Margins stay outside in both sizing models.',
          da: 'Marginer ligger uden for i begge boksmodeller.',
        },
        {
          en: 'With border-box, a width: 100% input can include its padding and border without overflowing.',
          da: 'Med border-box kan et input med width: 100% omfatte sin padding og kant uden at flyde ud.',
        },
        {
          en: 'With border-box, an extremely small declared width makes padding and border shrink away.',
          da: 'Med border-box f\u00e5r en meget lille erkl\u00e6ret bredde padding og kant til at skrumpe v\u00e6k.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'border-box folds padding and border into the declared width while margins stay outside. For example, a width:100% input with 10px padding and a 2px border stays inside its parent: the padding and border are counted within 100%. Under content-box they would add 24px and overflow.',
        da: 'border-box folder padding og kant ind i den erkl\u00e6rede bredde, mens marginer bliver uden for. For eksempel bliver et input med width:100%, 10px padding og en 2px kant inde i sin for\u00e6lder: padding og kant t\u00e6lles med i de 100%. Under content-box ville de l\u00e6gge 24px til og flyde ud.',
      },
    }),
    b.tokens({
      slug: 'global-box-sizing-reset',
      section: '`box-sizing`',
      prompt: {
        en: 'Complete the reset so declared widths and heights include the `padding` and border areas of elements and their `::before` and `::after` pseudo-elements.',
        da: 'Udfyld nulstillingen, så angiven bredde og højde omfatter `padding` og kanter på elementer og deres `::before`- og `::after`-pseudoelementer.',
      },
      code: '*,\n*::before,\n*::after {\n    box-sizing: {{sizing}};\n}',
      tokens: ['border-box', 'content-box', 'margin-box', 'fit-content'],
      answers: { sizing: 0 },
      language: 'css',
      explanation: {
        en: 'The common reset sets box-sizing: border-box on elements and their generated boxes, so declared widths include padding and border everywhere.',
        da: 'Den g\u00e6ngse nulstilling s\u00e6tter box-sizing: border-box p\u00e5 elementer og deres genererede bokse, s\u00e5 erkl\u00e6rede bredder overalt omfatter padding og kant.',
      },
    }),
    retire(b.single({
      slug: 'small-width-minimums',
      section: '`box-sizing`',
      prompt: {
        en: 'A badge has box-sizing: border-box, width: 4px, padding: 8px and a 2px border. What does the browser do?',
        da: 'Et badge har box-sizing: border-box, width: 4px, padding: 8px og en 2px kant. Hvad g\u00f8r browseren?',
      },
      options: [
        {
          en: 'Padding and border keep their minimum physical size; the tiny width cannot make them disappear',
          da: 'Padding og kant beholder deres fysiske minimumsstørrelse; den lille bredde kan ikke f\u00e5 dem til at forsvinde',
        },
        {
          en: 'Padding and border shrink to nothing, leaving exactly 4px',
          da: 'Padding og kant skrumper til ingenting, s\u00e5 der er pr\u00e6cis 4px',
        },
        { en: 'The browser ignores the width and uses auto', da: 'Browseren ignorerer bredden og bruger auto' },
        {
          en: 'The element switches back to content-box automatically',
          da: 'Elementet skifter automatisk tilbage til content-box',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The content width stops at zero. The padding and borders still take up 8 + 8 + 2 + 2 = 20px, so the border box is wider than 4px.',
        da: 'Indholdets bredde kan ikke blive mindre end nul. Padding og kanter fylder stadig 8 + 8 + 2 + 2 = 20px, så kantboksen bliver bredere end 4px.',
      },
    })),
    b.single({
      slug: 'small-width-minimums.v2',
      section: '`box-sizing`',
      prompt: {
        en: 'What is the badge’s border-box width?',
        da: 'Hvor bred er badgets border-box?',
      },
      code: '.badge {\n    box-sizing: border-box;\n    width: 4px;\n    padding: 8px;\n    border: 2px solid #334155;\n}',
      language: 'css',
      options: [
        { en: '4px', da: '4px' },
        { en: '20px', da: '20px' },
        { en: '24px', da: '24px' },
        { en: '0px', da: '0px' },
      ],
      answer: 1,
      explanation: {
        en: 'The content width cannot go below zero: 4 − 16 − 4 is negative, so the used content width is 0. Padding and border still take 8 + 8 + 2 + 2 = 20px, so the border box is 20px.',
        da: 'Indholdets bredde kan ikke blive mindre end nul: 4 − 16 − 4 er negativ, så den brugte indholdsbredde er 0. Padding og kant fylder stadig 8 + 8 + 2 + 2 = 20px, så border-box er 20px.',
      },
    }),

    // Width constraints and content sizing
    b.single({
      slug: 'min-container-surplus',
      section: 'Width constraints and content sizing',
      prompt: {
        en: 'The container is a block in normal flow inside a 90rem-wide containing block, with no padding or border of its own. Which statement describes its width limit and the leftover space?',
        da: 'Containeren er en blok i normalt flow i en containing block på 90rem, uden egen padding eller kant. Hvilket udsagn beskriver breddegrænsen og den overskydende plads?',
      },
      code: '.container {\n    width: min(100% - 2rem, 70rem);\n    margin-inline: auto;\n}',
      language: 'css',
      options: [
        { en: 'It fills 100% - 2rem on every screen', da: 'Den fylder 100% - 2rem p\u00e5 alle sk\u00e6rme' },
        { en: '70rem, pinned to the left edge', da: '70rem, fastgjort til venstre kant' },
        {
          en: 'At most 70rem, and the surplus is shared between the automatic inline margins, centring the box',
          da: 'H\u00f8jst 70rem, og overskuddet deles mellem de automatiske vandrette marginer, s\u00e5 boksen bliver centreret',
        },
        {
          en: 'The larger of the two values, so the box overflows',
          da: 'Den st\u00f8rste af de to v\u00e6rdier, s\u00e5 boksen flyder ud',
        },
      ],
      answer: 2,
      explanation: {
        en: '`min()` chooses `70rem` because `90rem − 2rem` is larger. The two auto margins split the remaining `20rem`, so there is `10rem` on each side.',
        da: '`min()` vælger `70rem`, fordi `90rem − 2rem` er større. De to automatiske margener deler de sidste `20rem`, så der er `10rem` på hver side.',
      },
    }),
    b.match({
      slug: 'intrinsic-keywords',
      section: 'Width constraints and content sizing',
      prompt: {
        en: 'Match each intrinsic sizing keyword to its meaning.',
        da: 'Match hvert indre st\u00f8rrelsesn\u00f8gleord med dets betydning.',
      },
      pairs: [
        [
          { code: 'min-content' },
          {
            en: 'The narrowest size, using available wrap opportunities',
            da: 'Den mindste st\u00f8rrelse, n\u00e5r alle tilg\u00e6ngelige linjeskift er brugt',
          },
        ],
        [
          { code: 'max-content' },
          {
            en: 'The size without any soft line wrapping',
            da: 'St\u00f8rrelsen uden bl\u00f8de linjeskift',
          },
        ],
        [
          { code: 'fit-content' },
          {
            en: 'A content-based size, constrained by the available space',
            da: 'En indholdsbaseret st\u00f8rrelse, begr\u00e6nset af den tilg\u00e6ngelige plads',
          },
        ],
        [
          { code: 'auto' },
          {
            en: 'Size decided by the layout rules; an ordinary block usually fills the inline space',
            da: 'St\u00f8rrelse afgjort af layoutreglerne; en almindelig blok fylder normalt den vandrette plads',
          },
        ],
      ],
      explanation: {
        en: 'min-content uses available wrapping opportunities; max-content does not use soft wraps. fit-content uses the available space within those two bounds. auto follows the layout rules.',
        da: 'min-content bruger de tilgængelige muligheder for ombrydning; max-content bruger ikke bløde linjeskift. fit-content bruger den tilgængelige plads inden for de to grænser. auto følger layoutreglerne.',
      },
    }),
    b.matrix({
      slug: 'sizing-facts',
      section: 'Width constraints and content sizing',
      prompt: {
        en: 'Is each statement about content sizing true or false?',
        da: 'Er hvert udsagn om indholdsst\u00f8rrelse sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'width: auto on an ordinary block usually fills the available inline space.',
            da: 'width: auto p\u00e5 en almindelig blok fylder normalt den tilg\u00e6ngelige vandrette plads.',
          },
          0,
        ],
        [
          {
            en: 'Long unbreakable text can overflow a box with a constrained width.',
            da: 'Lang tekst, der ikke kan deles, kan flyde ud over en boks med begr\u00e6nset bredde.',
          },
          0,
        ],
        [
          {
            en: 'min-content is usually wider than max-content.',
            da: 'min-content er normalt bredere end max-content.',
          },
          1,
        ],
        [
          {
            en: 'fit-content ignores how much space is available.',
            da: 'fit-content ignorerer, hvor meget plads der er tilg\u00e6ngelig.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'auto fills the inline space for ordinary blocks; min-content is the narrowest size, so it is not wider than max-content; fit-content is constrained by the available space.',
        da: 'auto fylder den vandrette plads for almindelige blokke; min-content er den smalleste st\u00f8rrelse, s\u00e5 den er ikke bredere end max-content; fit-content begr\u00e6nses af den tilg\u00e6ngelige plads.',
      },
    }),
    retire(b.single({
      slug: 'min-width-choice',
      section: 'Width constraints and content sizing',
      prompt: {
        en: 'A section is centred with margin-inline: auto and has no padding or border. Which width caps it at 40rem and leaves 1rem on each side when the containing block is between 2rem and 42rem wide?',
        da: 'En sektion er centreret med margin-inline: auto og har hverken padding eller kant. Hvilken bredde begrænser den til 40rem og giver 1rem plads på hver side, når dens containing block er mellem 2rem og 42rem bred?',
      },
      options: [
        { en: 'min(100% - 2rem, 40rem)', da: 'min(100% - 2rem, 40rem)' },
        { en: 'min(100%-2rem, 40rem)', da: 'min(100%-2rem, 40rem)' },
        { en: 'max(100% - 2rem, 40rem)', da: 'max(100% - 2rem, 40rem)' },
        { en: 'min(100% + 2rem, 40rem)', da: 'min(100% + 2rem, 40rem)' },
      ],
      answer: 0,
      explanation: {
        en: 'min() chooses 100% - 2rem in a narrow containing block and 40rem when more space is available. The auto margins split the extra space, giving 1rem on each side at the narrow widths.',
        da: 'min() vælger 100% - 2rem, når den omgivende boks er smal, og 40rem, når der er mere plads. De automatiske marginer deler den resterende plads, så der er 1rem på hver side ved de smalle bredder.',
      },
    })),

    // Margin collapsing
    b.single({
      slug: 'collapse-adjacent',
      section: 'Margin collapsing',
      prompt: {
        en: 'Two paragraphs follow each other in normal flow. How large is the vertical gap between them?',
        da: 'To afsnit f\u00f8lger efter hinanden i normal flow. Hvor stor er den lodrette afstand mellem dem?',
      },
      code: 'p {\n    margin-block: 24px;\n}',
      language: 'css',
      options: [
        { en: '48px \u2014 the two bottom and top margins add up', da: '48px \u2014 de to bund- og topmarginer l\u00e6gges sammen' },
        {
          en: '24px \u2014 the adjacent vertical margins combine and the larger wins',
          da: '24px \u2014 de st\u00f8dende lodrette marginer g\u00e5r sammen, og den st\u00f8rste vinder',
        },
        { en: '12px \u2014 the margins are averaged', da: '12px \u2014 marginerne gøres til et gennemsnit' },
        { en: '0 \u2014 adjacent margins cancel out', da: '0 \u2014 st\u00f8dende marginer oph\u00e6ver hinanden' },
      ],
      answer: 1,
      explanation: {
        en: 'Adjacent vertical margins of ordinary block boxes collapse: with positive margins the larger wins, so the gap is 24px, not 48px.',
        da: 'St\u00f8dende lodrette marginer p\u00e5 almindelige blok-bokse kollapser: med positive marginer vinder den st\u00f8rste, s\u00e5 afstanden er 24px, ikke 48px.',
      },
    }),
    retire(b.single({
      slug: 'collapse-mixed-signs',
      section: 'Margin collapsing',
      prompt: {
        en: 'A paragraph has margin-bottom: 30px and the next one has margin-top: -10px. Their vertical margins meet. What gap results?',
        da: 'Et afsnit har margin-bottom: 30px, og det n\u00e6ste har margin-top: -10px. Deres lodrette marginer m\u00f8des. Hvilken afstand opst\u00e5r?',
      },
      options: [
        { en: '40px \u2014 the values add up', da: '40px \u2014 v\u00e6rdierne l\u00e6gges sammen' },
        { en: '30px \u2014 negative margins are ignored', da: '30px \u2014 negative marginer ignoreres' },
        {
          en: '20px \u2014 the largest positive and the most negative combine',
          da: '20px \u2014 den st\u00f8rste positive og den mest negative l\u00e6gges sammen',
        },
        { en: '10px \u2014 the smaller value wins', da: '10px \u2014 den mindste v\u00e6rdi vinder' },
      ],
      answer: 2,
      explanation: {
        en: 'With mixed signs, the largest positive (30) and the most negative (\u221210) combine: 30 + (\u221210) = 20px.',
        da: 'Med blandede fortegn l\u00e6gges den st\u00f8rste positive (30) og den mest negative (\u221210) sammen: 30 + (\u221210) = 20px.',
      },
    })),
    b.single({
      slug: 'collapse-mixed-signs.v2',
      section: 'Margin collapsing',
      prompt: {
        en: 'The two blocks meet in normal flow. What vertical gap results?',
        da: 'De to blokke mødes i normalt flow. Hvilken lodret afstand opstår der?',
      },
      code: '.first { margin-bottom: 30px; }\n.second { margin-top: -10px; }',
      language: 'css',
      options: [
        { en: '40px — the values add up', da: '40px — værdierne lægges sammen' },
        { en: '30px — negative margins are ignored', da: '30px — negative marginer ignoreres' },
        { en: '20px — the largest positive and the most negative combine', da: '20px — den største positive og den mest negative lægges sammen' },
        { en: '10px — the smaller value wins', da: '10px — den mindste værdi vinder' },
      ],
      answer: 2,
      explanation: {
        en: 'Adjacent vertical margins collapse. With mixed signs, take the largest positive and the most negative and add them: 30 + (−10) = 20px.',
        da: 'Tilstødende lodrette marginer falder sammen. Med blandede fortegn tages den største positive og den mest negative, og de lægges sammen: 30 + (−10) = 20px.',
      },
    }),
    b.multi({
      slug: 'what-collapses',
      section: 'Margin collapsing',
      prompt: {
        en: 'Which pairs of margins can collapse into one? Select all that apply.',
        da: 'Hvilke marginpar kan kollapse til \u00e9n? V\u00e6lg alle, der passer.',
      },
      options: [
        {
          en: 'The bottom margin of one paragraph and the top margin of the next',
          da: 'Et afsnits bundmargin og det n\u00e6ste afsnits topmargin',
        },
        {
          en: 'A parent\u2019s top margin and its first in-flow child\u2019s top margin, when nothing separates those edges',
          da: 'En for\u00e6lders topmargin og dens f\u00f8rste in-flow-barns topmargin, n\u00e5r intet adskiller disse kanter',
        },
        {
          en: 'The left margin of one element and the right margin of the next',
          da: 'En elements venstremargin og det n\u00e6ste elements h\u00f8jremargin',
        },
        {
          en: 'The margins between two flex items',
          da: 'Marginerne mellem to flex-elementer',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'In normal block flow, adjacent vertical margins can collapse, including between a parent and its first child if no border or padding separates them. Margins between flex or grid items do not collapse.',
        da: 'I almindeligt blokflow kan tilstødende lodrette marginer falde sammen, også mellem en forælder og dens første barn, hvis ingen kant eller padding adskiller dem. Marginer mellem flex- eller grid-elementer falder ikke sammen.',
      },
    }),
    b.single({
      slug: 'prevent-parent-child-collapse',
      section: 'Margin collapsing',
      prompt: {
        en: 'A section\u2019s top margin collapses with its first child\u2019s top margin. What prevents that collapse?',
        da: 'En sektions topmargin kollapser med dens f\u00f8rste barns topmargin. Hvad forhindrer det sammenfald?',
      },
      options: [
        { en: 'A larger margin on the child', da: 'En st\u00f8rre margin p\u00e5 barnet' },
        { en: 'A background colour on the parent', da: 'En baggrundsfarve p\u00e5 for\u00e6lderen' },
        { en: 'z-index on the child', da: 'z-index p\u00e5 barnet' },
        {
          en: 'A border or padding on the parent at that edge',
          da: 'En kant eller padding p\u00e5 for\u00e6lderen ved den kant',
        },
      ],
      answer: 3,
      explanation: {
        en: 'Parent\u2013child margins collapse when nothing separates those edges; a border or padding at that edge prevents the collapse.',
        da: 'For\u00e6lders og barns marginer kollapser, n\u00e5r intet adskiller kanterne; en kant eller padding ved kanten forhindrer sammenfaldet.',
      },
    }),
    b.single({
      slug: 'gap-for-flex-grid',
      section: 'Margin collapsing',
      prompt: {
        en: 'In a flex row you want an even 1rem separation between the cards. Why use gap instead of margins?',
        da: 'I en flex-række vil du have en jævn 1rem adskillelse mellem kortene. Hvorfor bruge gap i stedet for marginer?',
      },
      options: [
        {
          en: 'Margins are ignored entirely on flex items',
          da: 'Marginer ignoreres helt p\u00e5 flex-elementer',
        },
        {
          en: 'Margins between flex items never collapse, and gap gives a consistent separation',
          da: 'Marginer mellem flex-elementer kollapser aldrig, og gap giver en ensartet adskillelse',
        },
        {
          en: 'gap is the only spacing property allowed in flex layouts',
          da: 'gap er den eneste afstandsegenskab, der er tilladt i flex-layouts',
        },
        {
          en: 'Margins would push the items out of the container',
          da: 'Marginer ville skubbe elementerne ud af containeren',
        },
      ],
      answer: 1,
      explanation: {
        en: 'Margins between flex or grid items do not collapse, so adjacent margins would add up unless you manage them yourself; gap provides the consistent separation.',
        da: 'Marginer mellem flex- eller grid-elementer kollapser ikke, s\u00e5 st\u00f8dende marginer l\u00e6gges sammen, medmindre du selv h\u00e5ndterer dem; gap giver den ensartede adskillelse.',
      },
    }),

    // Inline boxes
    b.single({
      slug: 'inline-vertical-paint',
      section: 'Inline boxes',
      prompt: {
        en: 'The span sits in a paragraph of running text. What effect does this have on the lines around it?',
        da: 'Span-elementet ligger i et afsnit med l\u00f8bende tekst. Hvilken effekt har dette p\u00e5 linjerne omkring den?',
      },
      code: 'span {\n    padding-block: 1rem;\n    border-block: 1px solid currentColor;\n}',
      language: 'css',
      options: [
        {
          en: 'The padding and border paint beyond the text line, but neighbouring lines are not pushed apart',
          da: 'Paddingen og kanten tegner ud over tekstlinjen, men nabolinjerne skubbes ikke fra hinanden',
        },
        {
          en: 'The lines above and below move apart to make room',
          da: 'Linjerne over og under flyttes fra hinanden for at give plads',
        },
        {
          en: 'Nothing is painted \u2014 inline boxes cannot have padding',
          da: 'Intet tegnes \u2014 inline-bokse kan ikke have padding',
        },
        {
          en: 'The span becomes a block-level box automatically',
          da: 'Span-elementet bliver automatisk en block-boks',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Vertical padding and borders on an ordinary inline box can paint beyond the text line without pushing neighbouring lines apart; vertical margins give no block-like spacing.',
        da: 'Lodret padding og kanter p\u00e5 en almindelig inline-boks kan tegne ud over tekstlinjen uden at skubbe nabolinjer fra hinanden; lodrette marginer giver ingen blok-lignende afstand.',
      },
    }),
    b.single({
      slug: 'inline-block-sizing',
      section: 'Inline boxes',
      prompt: {
        en: 'A link in a navigation needs a real width and height. Which change keeps it inline and gives it a box that accepts width and height?',
        da: 'Et link i en navigation behøver en rigtig bredde og højde. Hvilken ændring holder det inline og giver det en boks, der accepterer width og height?',
      },
      options: [
        {
          en: 'display: inline \u2014 width then applies to inline boxes',
          da: 'display: inline \u2014 s\u00e5 g\u00e6lder width for inline-bokse',
        },
        { en: 'display: flow-root', da: 'display: flow-root' },
        { en: 'display: inline-block', da: 'display: inline-block' },
        {
          en: 'Nothing \u2014 width and height never apply to inline elements',
          da: 'Intet \u2014 width og height g\u00e6lder aldrig for inline-elementer',
        },
      ],
      answer: 2,
      explanation: {
        en: 'An ordinary non-replaced inline element such as <span> does not accept width and height; inline-block keeps it inline while giving it a box that does.',
        da: 'Et almindeligt ikke-erstattet inline-element som <span> accepterer ikke width og height; inline-block holder det inline og giver det en boks, der gør.',
      },
    }),

    // Overflow
    b.match({
      slug: 'overflow-values',
      section: 'Overflow',
      prompt: {
        en: 'Match each overflow value to its behaviour.',
        da: 'Match hver overflow-v\u00e6rdi med dens opf\u00f8rsel.',
      },
      pairs: [
        [
          { code: 'overflow: visible' },
          {
            en: 'Overflowing content can paint outside the box',
            da: 'Indhold, der flyder ud, kan tegne uden for boksen',
          },
        ],
        [
          { code: 'overflow: auto' },
          {
            en: 'Provide scrolling when it is needed',
            da: 'Giv rulning, n\u00e5r der er brug for det',
          },
        ],
        [
          { code: 'overflow: hidden' },
          {
            en: 'Clip the overflow; the box can still be scrolled programmatically',
            da: 'Klip indholdet, der flyder ud; boksen kan stadig rulles programmatisk',
          },
        ],
        [
          { code: 'overflow: clip' },
          {
            en: 'Clip without making the box a scroll container',
            da: 'Klip uden at g\u00f8re boksen til en rullebeholder',
          },
        ],
      ],
      explanation: {
        en: 'visible lets overflow paint, auto scrolls when needed, hidden clips but stays programmatically scrollable, and clip removes the scroll container entirely.',
        da: 'visible lader overflow tegne, auto ruller, n\u00e5r det er n\u00f8dvendigt, hidden klipper men kan stadig rulles programmatisk, og clip fjerner rullebeholderen helt.',
      },
    }),
    { ...b.single({
      slug: 'content-driven-height',
      section: 'Overflow',
      prompt: {
        en: 'A settings panel has a fixed height. Users who enlarge their text see fields cut off. What is the better approach?',
        da: 'Et indstillingspanel har fast højde. Brugere, der forstørrer deres tekst, får felter klippet af. Hvad er den bedre løsning?',
      },
      options: [
        {
          en: 'Let the height be driven by the content instead of a fixed height that clips',
          da: 'Lad h\u00f8jden styres af indholdet i stedet for en fast h\u00f8jde, der klipper',
        },
        {
          en: 'Add overflow: hidden so nothing sticks out',
          da: 'Tilf\u00f8j overflow: hidden, s\u00e5 intet stikker ud',
        },
        {
          en: 'Shrink the text so it fits the fixed height',
          da: 'G\u00f8r teksten mindre, s\u00e5 den passer til den faste h\u00f8jde',
        },
        {
          en: 'Make the panel wider so the text needs fewer lines',
          da: 'G\u00f8r panelet bredere, s\u00e5 teksten beh\u00f8ver f\u00e6rre linjer',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Content-driven height is usually better for prose and forms than a fixed height that clips enlarged or translated text.',
        da: 'Indholdsdrevet h\u00f8jde er normalt bedre for l\u00f8bende tekst og formularer end en fast h\u00f8jde, der klipper forst\u00f8rret eller oversat tekst.',
      },
    }), retired: true },
    b.single({
      slug: 'content-driven-height.v2',
      section: 'Overflow',
      code: '.settings {\n    height: 140px;\n    overflow: hidden;\n}',
      language: 'css',
      prompt: {
        en: 'A settings panel contains form fields in normal flow. When the user enlarges the text, the fields need more than 140px and the bottom of the form is cut off. Which option replaces the shown declarations so the panel grows to fit the fields without a scrollbar?',
        da: 'Et indstillingspanel indeholder formularfelter i det normale dokumentflow. Når brugeren forstørrer teksten, fylder felterne mere end 140px, og bunden af formularen bliver klippet af. Hvilken mulighed kan erstatte de viste deklarationer, så panelet vokser med felterne uden en rullebjælke?',
      },
      options: [
        { en: '`height: auto;`', da: '`height: auto;`' },
        { en: '`height: 140px; overflow: auto;`', da: '`height: 140px; overflow: auto;`' },
        { en: '`max-height: 140px; overflow: hidden;`', da: '`max-height: 140px; overflow: hidden;`' },
        { en: '`height: 140px; overflow: visible;`', da: '`height: 140px; overflow: visible;`' },
      ],
      answer: 0,
      explanation: {
        en: '`height: auto` lets the panel take its height from the form. The other choices keep the 140px limit, so the fields must scroll, get clipped, or spill out of the panel.',
        da: 'Med `height: auto` bestemmer formularen panelets højde. De andre valg bevarer grænsen på 140px, så felterne skal rulles frem, bliver klippet af eller rager ud af panelet.',
      },
    }),

    // Outlines and shadows
    b.categorise({
      slug: 'painted-vs-space',
      section: 'Outlines and shadows',
      prompt: {
        en: 'Sort each declaration by whether it takes up box-model space or is only painted.',
        da: 'Sortér hver erkl\u00e6ring efter, om den optager plads i boksmodellen eller kun tegnes.',
      },
      categories: [
        { en: 'Space in the box model', da: 'Plads i boksmodellen' },
        { en: 'Painted effect only', da: 'Kun en tegnet effekt' },
      ],
      items: [
        [{ en: 'padding', da: 'padding' }, 0],
        [{ en: 'margin', da: 'margin' }, 0],
        [{ en: 'border', da: 'border' }, 0],
        [{ en: 'outline', da: 'outline' }, 1],
        [{ en: 'box-shadow', da: 'box-shadow' }, 1],
        [{ en: 'width', da: 'width' }, 0],
      ],
      explanation: {
        en: 'Outlines and shadows are painted effects: they do not move neighbours or add to the declared width. Padding, margins, borders and widths are real box-model space.',
        da: 'Outlines og skygger er tegnede effekter: de flytter ikke naboer eller l\u00e6gger til den erkl\u00e6rede bredde. Padding, marginer, kanter og bredder optager rigtig plads i boksmodellen.',
      },
    }),
    b.typed({
      slug: 'outline-offset-typed',
      section: 'Outlines and shadows',
      prompt: {
        en: 'Complete the rule so the focus ring is drawn 3px away from the button\u2019s edge.',
        da: 'Udfyld reglen, s\u00e5 fokusringen tegnes 3px uden for knappens kant.',
      },
      code: 'button:focus-visible {\n    outline: 3px solid #1d4ed8;\n    {{answer}}: 3px;\n}',
      expected: 'outline-offset',
      language: 'css',
      explanation: {
        en: 'outline-offset moves the outline away from the element\u2019s edge. The outline is painted, so the ring does not change the layout.',
        da: 'outline-offset flytter outline v\u00e6k fra elementets kant. Outline tegnes, s\u00e5 ringen \u00e6ndrer ikke layoutet.',
      },
    }),
  ],
};
