import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.css.06-display';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Normal flow
    retire(b.single({
      slug: 'normal-flow-direction',
      section: 'Normal flow',
      prompt: {
        en: 'In ordinary horizontal writing, how does normal flow arrange boxes that keep their default `display` values?',
        da: 'I almindelig vandret skriveretning, hvordan arrangerer normal flow bokse, der beholder deres standardværdier for `display`?',
      },
      options: [
        { en: 'Block boxes stack vertically; inline boxes flow along text lines.', da: 'Blokbokse stabler lodret; inline-bokse flyder langs tekstlinjer.' },
        { en: 'Block boxes flow along text lines; inline boxes stack vertically.', da: 'Blokbokse flyder langs tekstlinjer; inline-bokse stabler lodret.' },
        { en: 'All boxes stack vertically regardless of display.', da: 'Alle bokse stabler lodret uanset display.' },
        { en: 'All boxes sit side by side in one horizontal row.', da: 'Alle bokse står side om side i én vandret række.' },
      ],
      answer: 0,
      explanation: {
        en: 'Normal flow puts block-level boxes one below another and lays inline boxes out in lines of text. Display controls which of the two happens.',
        da: 'Normal flow placerer blokniveau-bokse under hinanden og lægger inline-bokse ud i tekstlinjer. Display afgør, hvilket af de to der sker.',
      },
    })),
    b.single({
      slug: 'normal-flow-direction.v2',
      section: 'Normal flow',
      prompt: {
        en: 'In ordinary horizontal writing, how are the two `<div>` boxes and the `<span>` placed?',
        da: 'I almindelig vandret skriveretning, hvordan placeres de to `<div>`-bokse og `<span>`-elementet?',
      },
      code: '<div class="block">Block A</div>\n<div class="block">Block B</div>\n<p>Text with <span>an inline span</span> inside.</p>',
      language: 'html',
      options: [
        { en: 'The divs stack vertically; the span continues in the text line.', da: 'Div-boksene stabler lodret; span-elementet fortsætter i tekstlinjen.' },
        { en: 'The divs sit side by side; the span starts a new line.', da: 'Div-boksene står side om side; span-elementet starter en ny linje.' },
        { en: 'All three stack vertically.', da: 'Alle tre stabler lodret.' },
        { en: 'All three sit in one horizontal row.', da: 'Alle tre står i én vandret række.' },
      ],
      answer: 0,
      explanation: {
        en: 'A div generates a block box, so the two divs start on separate lines and stack vertically. The span stays inline, so it continues inside the paragraph’s text line.',
        da: 'Et div genererer en blokboks, så de to div-bokse starter på hver sin linje og stabler lodret. Span-elementet forbliver inline og fortsætter derfor inde i afsnittets tekstlinje.',
      },
    }),
    b.single({
      slug: 'span-display-block-not-semantic',
      section: 'Normal flow',
      prompt: {
        en: 'A span gets display: block. What is the result?',
        da: 'Et span får display: block. Hvad er resultatet?',
      },
      code: '<span class="panel">Note</span>',
      language: 'html',
      options: [
        { en: 'It generates a block box but keeps its HTML meaning as a span.', da: 'Det genererer en blokboks, men beholder sin HTML-betydning som span.' },
        { en: 'It becomes a semantic section element.', da: 'Det bliver et semantisk section-element.' },
        { en: 'The markup becomes invalid, because span only allows inline.', da: 'Markupen bliver ugyldig, fordi span kun tillader inline.' },
        { en: 'The browser ignores display and keeps inline.', da: 'Browseren ignorerer display og beholder inline.' },
      ],
      answer: 0,
      explanation: {
        en: 'CSS changes the box an element generates, not the element’s HTML meaning. display: block on a span does not turn it into a semantic section.',
        da: 'CSS ændrer den boks, et element genererer, ikke elementets HTML-betydning. display: block på et span gør det ikke til et semantisk section.',
      },
    }),

    // Block boxes
    retire(b.single({
      slug: 'block-auto-width',
      section: 'Block boxes',
      prompt: {
        en: 'A block box has no width declaration and no max-width. How wide is it usually?',
        da: 'En blokboks har ingen width-deklaration og ingen max-width. Hvor bred er den normalt?',
      },
      options: [
        { en: 'It fills the available inline space of its containing block.', da: 'Den fylder den tilgængelige inline-plads i sit containing block.' },
        { en: 'It shrinks to fit its content, like an inline-block.', da: 'Den skrumper til indholdet, som en inline-block.' },
        { en: 'It always spans the full viewport.', da: 'Den spænder altid over hele viewporten.' },
        { en: 'It becomes zero until a width is set.', da: 'Den bliver nul, indtil der sættes en width.' },
      ],
      answer: 0,
      explanation: {
        en: 'An automatic width usually fills the available inline space, which depends on the containing block and any size constraints, not necessarily the viewport.',
        da: 'En automatisk bredde fylder normalt den tilgængelige inline-plads, som afhænger af containing blocket og eventuelle størrelsesbegrænsninger, ikke nødvendigvis viewporten.',
      },
    })),
    b.single({
      slug: 'block-auto-width.v2',
      section: 'Block boxes',
      prompt: {
        en: 'The block has no width or max-width. How wide is it inside .parent?',
        da: 'Blokken har hverken width eller max-width. Hvor bred er den inde i .parent?',
      },
      code: '.parent { width: 600px; }\n.block {\n    /* no width or max-width */\n}',
      language: 'css',
      options: [
        { en: '600px — it fills the parent’s available inline space', da: '600px — den fylder forælderens tilgængelige inline-plads' },
        { en: 'As wide as its text', da: 'Lige så bred som sin tekst' },
        { en: 'The viewport width', da: 'Viewportens bredde' },
        { en: '0 until width is set', da: '0 indtil width er sat' },
      ],
      answer: 0,
      explanation: {
        en: 'An ordinary block with width:auto fills the available inline space of its containing block. The parent is 600px wide, so the block is 600px wide; it does not shrink to its text or to the viewport.',
        da: 'En almindelig blok med width:auto fylder den tilgængelige inline-plads i sin containing block. Forælderen er 600px bred, så blokken er 600px bred; den skrumper ikke til sin tekst eller til viewporten.',
      },
    }),
    retire(b.matrix({
      slug: 'block-box-claims',
      section: 'Block boxes',
      prompt: {
        en: 'Is each statement about block boxes true or false?',
        da: 'Er hvert udsagn om blokbokse sandt eller falsk?',
      },
      rows: [
        [{ en: 'A block box starts a new block in normal flow.', da: 'En blokboks starter en ny blok i normal flow.' }, 0],
        [{ en: 'A block box accepts width, height, margins and padding.', da: 'En blokboks accepterer width, height, margins og padding.' }, 0],
        [{ en: 'A block box always spans the full viewport width.', da: 'En blokboks spænder altid over hele viewportens bredde.' }, 1],
        [{ en: 'max-width can keep a block box narrower than its available space.', da: 'max-width kan holde en blokboks smallere end den tilgængelige plads.' }, 0],
      ],
      explanation: {
        en: 'Block boxes stack and accept the full set of box dimensions, but their containing block and constraints decide the available space; the viewport is not the reference.',
        da: 'Blokbokse stabler og accepterer hele sættet af boksdimensioner, men deres containing block og begrænsninger afgør den tilgængelige plads; viewporten er ikke referencen.',
      },
    })),
    b.multi({
      slug: 'block-box-claims.v2',
      section: 'Block boxes',
      prompt: {
        en: 'The rule below styles a block box. Which statements are true? Select all that apply.',
        da: 'Reglen nedenfor styler en blokboks. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: '.block {\n    display: block;\n    max-width: 30rem;\n    padding: 1rem;\n}',
      language: 'css',
      options: [
        { en: 'The block starts a new block in normal flow.', da: 'Blokken starter en ny blok i normal flow.' },
        { en: 'The block accepts width, height, margins and padding.', da: 'Blokken accepterer width, height, margins og padding.' },
        { en: 'The block always spans the full viewport width.', da: 'Blokken spænder altid over hele viewportens bredde.' },
        { en: 'max-width can keep the block narrower than its available space.', da: 'max-width kan holde blokken smallere end den tilgængelige plads.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'The block starts on a new line and accepts the full box model. It does not necessarily span the viewport: max-width:30rem can keep it narrower, and the containing block decides the available space.',
        da: 'Blokken starter på en ny linje og accepterer hele boksmodellen. Den spænder ikke nødvendigvis over viewporten: max-width:30rem kan holde den smallere, og containing blocket afgør den tilgængelige plads.',
      },
    }),

    // Inline boxes
    b.single({
      slug: 'inline-width-ignored',
      section: 'Inline boxes',
      prompt: {
        en: 'A highlighted `<span>` is an ordinary non-replaced `inline` box. What happens to the declared `width` and `height`?',
        da: 'En fremhævet `<span>` er en almindelig ikke-erstattet `inline`-boks. Hvad sker der med de angivne værdier for `width` og `height`?',
      },
      code: '.highlight {\n    display: inline;\n    width: 10rem;\n    height: 2rem;\n}',
      language: 'css',
      options: [
        { en: 'It flows with the text; width and height do not set its dimensions.', da: 'Den flyder med teksten; width og height sætter ikke dens dimensioner.' },
        { en: 'It becomes a 10rem wide block above the sentence.', da: 'Den bliver en 10rem bred blok over sætningen.' },
        { en: 'It cannot break across lines because it is inline.', da: 'Den kan ikke brydes over linjer, fordi den er inline.' },
        { en: 'It must be replaced by a span to stay inline.', da: 'Den skal erstattes af et span for at forblive inline.' },
      ],
      answer: 0,
      explanation: {
        en: 'An ordinary non-replaced `inline` box flows with text and may split across lines. `width` and `height` do not set its box dimensions.',
        da: 'En almindelig ikke-erstattet `inline`-boks følger teksten og kan deles over flere linjer. `width` og `height` fastsætter ikke størrelsen på dens boks.',
      },
    }),
    b.single({
      slug: 'inline-vertical-padding-paints-outside',
      section: 'Inline boxes',
      prompt: {
        en: 'An inline `<span>` gets `padding-block: 1rem` and a `border`. What happens?',
        da: 'Et inline-`span` får `padding-block: 1rem` og en `border`. Hvad sker der?',
      },
      code: '.highlight {\n    display: inline;\n    padding-block: 1rem;\n    border: 2px solid #1d4ed8;\n}',
      language: 'css',
      options: [
        { en: 'Vertical padding and border can paint outside the line without moving adjacent lines apart.', da: 'Lodret `padding` og `border` kan male uden for linjen uden at skubbe nabolinjer væk.' },
        { en: 'The line box grows by exactly 2rem on each side.', da: 'Line boxen vokser præcis 2rem på hver side.' },
        { en: 'The span becomes a block box because it now has padding.', da: 'Span bliver en blokboks, fordi den nu har padding.' },
        { en: 'The border is ignored on inline boxes.', da: '`border` ignoreres på inline-bokse.' },
      ],
      answer: 0,
      explanation: {
        en: 'Horizontal `padding` and `margin` on inline elements affect spacing, but vertical `padding` and `border` may paint outside the line without increasing line spacing. Vertical `margin` values create no block-like spacing either.',
        da: 'Vandret `padding` og `margin` på inline-elementer påvirker afstanden, men lodret `padding` og `border` kan male uden for linjen uden at øge linjeafstanden. Lodrette `margin`-værdier skaber heller ikke blokagtig afstand.',
      },
    }),

    // Inline-block
    b.single({
      slug: 'inline-block-keeps-dimensions',
      section: 'Inline-block',
      prompt: {
        en: 'Why does display: inline-block suit this badge?',
        da: 'Hvorfor passer display: inline-block til dette badge?',
      },
      code: '.badge {\n    display: inline-block;\n    padding: 0.25rem 0.75rem;\n    border: 1px solid currentColor;\n}',
      language: 'css',
      options: [
        { en: 'It sits in the text line but its box accepts width, height, padding and margins.', da: 'Den sidder i tekstlinjen, men boksen accepterer width, height, padding og margins.' },
        { en: 'It forces every badge onto its own line.', da: 'Den tvinger hvert badge over på sin egen linje.' },
        { en: 'It removes the badge from normal flow.', da: 'Den fjerner badget fra normal flow.' },
        { en: 'It makes the badge split across lines like text.', da: 'Den gør, at badget deles over linjer som tekst.' },
      ],
      answer: 0,
      explanation: {
        en: 'The badge fits into the line as one box. You can set its width, height and padding, and the whole badge can wrap to the next line if it needs more room.',
        da: 'Mærket indgår i tekstlinjen som én boks. Du kan angive bredde, højde og padding, og hele mærket kan rykke ned på næste linje, hvis der ikke er plads.',
      },
    }),
    b.single({
      slug: 'inline-block-whitespace-gap',
      section: 'Inline-block',
      prompt: {
        en: 'Two inline-block tags sit on separate source lines with a space between them, and a visible gap appears. What causes it?',
        da: 'To inline-block-tags står på hver sin linje i kilden med et mellemrum imellem, og der opstår et synligt mellemrum. Hvad skyldes det?',
      },
      code: '<span class="tag">New</span>\n<span class="tag">Sale</span>',
      language: 'html',
      options: [
        { en: 'The whitespace between inline-level boxes becomes a text-space gap.', da: 'Mellemrummet mellem inline-niveau-bokse bliver til et tekstmellemrum.' },
        { en: 'Inline-block always adds a fixed 1rem margin.', da: 'Inline-block tilføjer altid en fast margin på 1rem.' },
        { en: 'The border on .tag grows when two tags meet.', da: 'Border på .tag vokser, når to tags mødes.' },
        { en: 'Browsers insert a gap so inline-blocks never touch.', da: 'Browsere indsætter et mellemrum, så inline-blokke aldrig rører hinanden.' },
      ],
      answer: 0,
      explanation: {
        en: 'Whitespace between neighbouring inline-level boxes produces a text-space gap. Remove the source whitespace or use Flexbox with gap for explicit control.',
        da: 'Mellemrum mellem nabostillede inline-niveau-bokse giver et tekstmellemrum. Fjern mellemrummet i kilden, eller brug Flexbox med gap for eksplicit kontrol.',
      },
    }),

    // Outer and inner display
    retire(b.single({
      slug: 'two-keyword-inline-flex',
      section: 'Outer and inner display',
      prompt: {
        en: 'Which declaration creates an inline-level container whose children are laid out with Flexbox?',
        da: 'Hvilken deklaration skaber en container på inline-niveau, hvis børn lægges ud med Flexbox?',
      },
      options: [
        { en: 'display: inline flex', da: 'display: inline flex' },
        { en: 'display: flex inline', da: 'display: flex inline' },
        { en: 'display: block flex', da: 'display: block flex' },
        { en: 'display: inline block', da: 'display: inline block' },
      ],
      answer: 0,
      explanation: {
        en: 'This retired question had two valid answers: both display: inline flex and display: flex inline create an inline-level flex container. Saved attempts keep the original score.',
        da: 'Dette udgåede spørgsmål havde to gyldige svar: Både display: inline flex og display: flex inline opretter en flex-container på inline-niveau. Gemte forsøg beholder den oprindelige score.',
      },
    })),
    retire(b.bug({
      slug: 'two-keyword-order-reversed',
      section: 'Outer and inner display',
      prompt: {
        en: 'The toolbar should be an inline-level flex container, but it stays block-level because the declaration is ignored. Mark the line with the bug.',
        da: 'Værktøjslinjen skal være en flex-container på inline-niveau, men den forbliver på blokniveau, fordi deklarationen ignoreres. Markér linjen med fejlen.',
      },
      language: 'css',
      code: '.toolbar {\n    display: flex inline;\n    gap: 1rem;\n}',
      line: 2,
      explanation: {
        en: 'This retired question incorrectly marked a valid declaration as a bug. The keywords can appear in either order. Saved attempts keep the original score.',
        da: 'Dette udgåede spørgsmål markerede fejlagtigt en gyldig deklaration som en fejl. Nøgleordene kan stå i begge rækkefølger. Gemte forsøg beholder den oprindelige score.',
      },
    })),
    b.single({
      slug: 'inline-placement-flex-children',
      section: 'Outer and inner display',
      prompt: {
        en: 'A toolbar should sit within a line of text, and its buttons should use Flexbox. Which declaration does both?',
        da: 'En værktøjslinje skal kunne stå på en tekstlinje, og dens knapper skal bruge Flexbox. Hvilken deklaration opfylder begge krav?',
      },
      options: [
        { en: 'display: inline flex', da: 'display: inline flex' },
        { en: 'display: inline grid', da: 'display: inline grid' },
        { en: 'display: block flex', da: 'display: block flex' },
        { en: 'display: inline flow-root', da: 'display: inline flow-root' },
      ],
      answer: 0,
      explanation: {
        en: 'inline sets the toolbar’s outer display type and flex lays out its children. The keywords can appear in either order, so flex inline also works.',
        da: 'inline angiver værktøjslinjens ydre visningstype, og flex styrer layoutet af dens børn. Nøgleordene kan stå i begge rækkefølger, så flex inline virker også.',
      },
    }),
    b.bug({
      slug: 'display-two-inner-keywords',
      section: 'Outer and inner display',
      prompt: {
        en: 'A toolbar uses the rule below, but its buttons are not laid out with Flexbox. Mark the line the browser ignores because its property value is invalid.',
        da: 'En værktøjslinje bruger reglen nedenfor, men dens knapper får ikke flex-layout. Markér linjen, som browseren ignorerer, fordi egenskabens værdi er ugyldig.',
      },
      language: 'css',
      code: '.toolbar {\n    display: flex grid;\n    gap: 1rem;\n}',
      line: 2,
      explanation: {
        en: 'flex and grid both describe the inner layout. You can combine one inner keyword with one outer keyword, such as inline flex, but cannot specify two inner layouts.',
        da: 'flex og grid beskriver begge det indre layout. Du kan kombinere ét indre nøgleord med ét ydre, som i inline flex, men du kan ikke angive to indre layouts.',
      },
    }),
    b.match({
      slug: 'display-pairs',
      section: 'Outer and inner display',
      prompt: {
        en: 'Match each declaration with the container it creates.',
        da: 'Match hver deklaration med den container, den skaber.',
      },
      pairs: [
        [{ code: 'display: flex' }, { en: 'Block-level container with flex children', da: 'Container på blokniveau med flex-børn' }],
        [{ code: 'display: inline-flex' }, { en: 'Inline-level container with flex children', da: 'Container på inline-niveau med flex-børn' }],
        [{ code: 'display: grid' }, { en: 'Block-level container with grid children', da: 'Container på blokniveau med grid-børn' }],
        [{ code: 'display: inline-grid' }, { en: 'Inline-level container with grid children', da: 'Container på inline-niveau med grid-børn' }],
      ],
      explanation: {
        en: 'Display has an outer role and an inner role. The plain flex and grid values are block-level; the inline- forms keep the inline outer role.',
        da: 'Display har en ydre og en indre rolle. De almindelige flex- og grid-værdier er på blokniveau; inline-formerne beholder den ydre inline-rolle.',
      },
    }),

    // Removing or hiding a box
    b.single({
      slug: 'display-none-vs-visibility',
      section: 'Removing or hiding a box',
      prompt: {
        en: 'A section must disappear visually but keep its space so the layout does not jump. Which declaration does that?',
        da: 'En sektion skal forsvinde visuelt, men beholde sin plads, så layoutet ikke springer. Hvilken deklaration gør det?',
      },
      options: [
        { en: 'visibility: hidden', da: 'visibility: hidden' },
        { en: 'display: none', da: 'display: none' },
        { en: 'display: contents', da: 'display: contents' },
        { en: 'display: block', da: 'display: block' },
      ],
      answer: 0,
      explanation: {
        en: 'visibility: hidden keeps the layout space but hides the content. display: none removes the box and the space, so the layout reflows.',
        da: 'visibility: hidden beholder layoutpladsen men skjuler indholdet. display: none fjerner boksen og pladsen, så layoutet ændrer sig.',
      },
    }),
    b.matrix({
      slug: 'hiding-comparison',
      section: 'Removing or hiding a box',
      prompt: {
        en: 'For each statement about hiding techniques, is it true or false?',
        da: 'Er hvert udsagn om måder at skjule et element på sandt eller falsk?',
      },
      rows: [
        [{ en: 'display: none removes the element’s box and its descendants’ boxes.', da: 'display: none fjerner elementets boks og efterkommernes bokse.' }, 0],
        [{ en: 'visibility: hidden keeps the layout space.', da: 'visibility: hidden beholder layoutpladsen.' }, 0],
        [{ en: 'opacity: 0 prevents the content from receiving focus.', da: 'opacity: 0 forhindrer indholdet i at modtage fokus.' }, 1],
        [{ en: 'display: none is a safe visually-hidden technique for accessible labels.', da: 'display: none er en sikker visually-hidden-teknik til tilgængelige labels.' }, 1],
      ],
      explanation: {
        en: 'display: none removes the box and normally hides its content from assistive technology. visibility: hidden keeps the layout space. opacity: 0 makes the content transparent without disabling focus or pointer interaction.',
        da: 'display: none fjerner boksen og skjuler normalt indholdet for hjælpeteknologi. visibility: hidden bevarer pladsen i layoutet. opacity: 0 gør indholdet gennemsigtigt uden at slå fokus eller markørinteraktion fra.',
      },
    }),
    retire(b.single({
      slug: 'visually-hidden-pattern',
      section: 'Removing or hiding a box',
      prompt: {
        en: 'Hide the heading visually without leaving blank space or an invisible tab stop. Screen readers should still be able to read it. Which approach fits?',
        da: 'Skjul overskriften visuelt uden at efterlade tom plads eller et usynligt stop i tastaturrækkefølgen. Skærmlæsere skal stadig kunne læse den. Hvilken tilgang passer?',
      },
      options: [
        { en: 'Use a dedicated visually hidden pattern that keeps the box in the accessibility tree.', da: 'Brug et dedikeret visually-hidden-mønster, der beholder boksen i tilgængelighedstræet.' },
        { en: 'Use display: none on the heading.', da: 'Brug display: none på overskriften.' },
        { en: 'Use visibility: hidden on the heading.', da: 'Brug visibility: hidden på overskriften.' },
        { en: 'Set opacity: 0 and leave it focusable.', da: 'Sæt opacity: 0 og lad den være fokuserbar.' },
      ],
      answer: 0,
      explanation: {
        en: 'display: none and visibility: hidden normally remove content from assistive technology. A visually hidden pattern hides it only visually, which is what screen-reader-only text needs.',
        da: 'display: none og visibility: hidden fjerner normalt indhold fra hjælpeteknologi. Et visually-hidden-mønster skjuler det kun visuelt, hvilket er det, tekst kun for skærmlæsere kræver.',
      },
    })),
    retire(b.single({
      slug: 'visually-hidden-pattern-accessible-heading',
      section: 'Removing or hiding a box',
      prompt: {
        en: 'How can a heading stay readable to screen readers without being visible or taking up space in the layout?',
        da: 'Hvordan kan en overskrift stadig læses af skærmlæsere uden at være synlig eller optage plads i layoutet?',
      },
      options: [
        { en: 'Use a visually hidden style that keeps the heading available to assistive technology.', da: 'Brug CSS, der skjuler overskriften visuelt, men stadig gør den tilgængelig for hjælpemidler.' },
        { en: 'Use display: none on the heading.', da: 'Brug display: none på overskriften.' },
        { en: 'Use visibility: hidden on the heading.', da: 'Brug visibility: hidden på overskriften.' },
        { en: 'Set opacity: 0 and keep the heading in normal flow.', da: 'Sæt opacity: 0, og behold overskriften i normalt flow.' },
      ],
      answer: 0,
      explanation: {
        en: 'A visually hidden style takes the heading out of normal flow and clips it, while its heading information remains available to screen readers. `display: none` and `visibility: hidden` normally hide it from screen readers too. `opacity: 0` alone still leaves it in the layout.',
        da: 'CSS kan tage overskriften ud af normalt flow og beskære den, mens skærmlæsere stadig kan læse den som en overskrift. `display: none` og `visibility: hidden` skjuler den normalt også for skærmlæsere. `opacity: 0` alene lader den stadig optage plads.',
      },
    })),
    b.single({
      slug: 'visually-hidden-pattern-accessible-heading.v2',
      section: 'Removing or hiding a box',
      prompt: {
        en: 'The heading uses the rule below. What is the result?',
        da: 'Overskriften bruger reglen nedenfor. Hvad er resultatet?',
      },
      code: '.visually-hidden {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    margin: -1px;\n    overflow: hidden;\n    clip: rect(0 0 0 0);\n    white-space: nowrap;\n    border: 0;\n}',
      language: 'css',
      options: [
        { en: 'The heading is removed from the visual layout but stays available to screen readers.', da: 'Overskriften fjernes fra det visuelle layout, men forbliver tilgængelig for skærmlæsere.' },
        { en: 'The heading stays visible but transparent.', da: 'Overskriften forbliver synlig, men gennemsigtig.' },
        { en: 'The heading keeps its layout space and is hidden from screen readers.', da: 'Overskriften beholder sin plads i layoutet og skjules for skærmlæsere.' },
        { en: 'The heading is deleted from the DOM.', da: 'Overskriften slettes fra DOM’en.' },
      ],
      answer: 0,
      explanation: {
        en: 'The pattern makes the box 1px, clips it and takes it out of normal flow, so it occupies almost no visual space. Unlike display:none or visibility:hidden, it normally leaves the heading in the accessibility tree for screen readers.',
        da: 'Mønsteret gør boksen 1px, klipper den og tager den ud af normalt flow, så den næsten ikke optager visuel plads. I modsætning til display:none eller visibility:hidden lader det normalt overskriften blive i tilgængelighedstræet for skærmlæsere.',
      },
    }),

    // List items
    b.single({
      slug: 'display-block-removes-marker',
      section: 'List items',
      prompt: {
        en: 'A navigation list is written as li { display: block; }. What is lost compared with the default list item display?',
        da: 'En navigationsliste skrives som li { display: block; }. Hvad mistes sammenlignet med standard-display for listeelementer?',
      },
      code: 'li {\n    display: block;\n}',
      language: 'css',
      options: [
        { en: 'The marker box, because the element no longer generates one.', da: 'Markørboksen, fordi elementet ikke længere genererer en.' },
        { en: 'The ability to contain links.', da: 'Muligheden for at indeholde links.' },
        { en: 'The list’s HTML meaning, so ul becomes invalid.', da: 'Listens HTML-betydning, så ul bliver ugyldig.' },
        { en: 'The spacing between list items, which block cannot control.', da: 'Afstanden mellem listeelementer, som block ikke kan styre.' },
      ],
      answer: 0,
      explanation: {
        en: 'list-item generates a marker box as well as the principal box. Changing an li to block or inline removes the marker.',
        da: 'list-item genererer en markørboks såvel som hovedboksen. Ændres et li til block eller inline, fjernes markøren.',
      },
    }),
    retire(b.single({
      slug: 'nav-list-keeps-structure',
      section: 'List items',
      prompt: {
        en: 'Which combination keeps the navigation list structure and uses Flexbox to arrange its items in a row without bullets?',
        da: 'Hvilken kombination bevarer navigationens listestruktur og bruger Flexbox til at placere punkterne vandret uden punkttegn?',
      },
      options: [
        { en: 'Keep the ul and li, set list-style: none, and make the ul a flex container.', da: 'Behold ul og li, sæt list-style: none, og gør ul til en flex-container.' },
        { en: 'Replace the ul with divs so no marker can appear.', da: 'Erstat ul med divs, så ingen markør kan opstå.' },
        { en: 'Set li { display: inline } and keep the default list-style.', da: 'Sæt li { display: inline } og behold standard list-style.' },
        { en: 'Hide the ul with display: none until the menu is opened.', da: 'Skjul ul med display: none, indtil menuen åbnes.' },
      ],
      answer: 0,
      explanation: {
        en: 'A navigation list usually keeps its list structure while list-style: none removes the markers and Flexbox arranges the items in a row.',
        da: 'En navigationsliste beholder normalt sin listestruktur, mens list-style: none fjerner markørerne, og Flexbox arrangerer elementerne på en række.',
      },
    })),
    b.single({
      slug: 'nav-list-keeps-structure.v2',
      section: 'List items',
      prompt: {
        en: 'Which CSS keeps this list structure, removes the bullets, and lays the items in a flex row?',
        da: 'Hvilken CSS bevarer denne listestruktur, fjerner punkttegnene og placerer elementerne i en flex-række?',
      },
      code: '<ul class="nav">\n    <li><a href="/">Home</a></li>\n    <li><a href="/about">About</a></li>\n</ul>',
      language: 'html',
      options: [
        { en: '.nav { display: flex; list-style: none; gap: 1rem; }', da: '.nav { display: flex; list-style: none; gap: 1rem; }' },
        { en: '.nav { display: block; } li { display: inline; }', da: '.nav { display: block; } li { display: inline; }' },
        { en: '.nav div { display: flex; list-style: none; }', da: '.nav div { display: flex; list-style: none; }' },
        { en: '.nav { display: none; list-style: none; }', da: '.nav { display: none; list-style: none; }' },
      ],
      answer: 0,
      explanation: {
        en: 'The ul and li elements keep the list semantics. list-style:none removes the markers, and display:flex on the ul lays the li items in a row; the inline and hidden options do not create a flex container.',
        da: 'ul- og li-elementerne bevarer listesemantikken. list-style:none fjerner markørerne, og display:flex på ul placerer li-elementerne i en række; inline- og skjul-mulighederne opretter ikke en flex-container.',
      },
    }),

    // `display: contents`
    b.single({
      slug: 'contents-children-participate',
      section: '`display: contents`',
      prompt: {
        en: 'The outer .grid uses display: grid, and its .wrapper child gets display: contents. What happens to the three cards?',
        da: 'Den ydre .grid bruger display: grid, og dens barn .wrapper får display: contents. Hvad sker der med de tre kort?',
      },
      code: '<div class="grid">\n    <div class="wrapper">\n        <article class="card">A</article>\n        <article class="card">B</article>\n        <article class="card">C</article>\n    </div>\n</div>',
      language: 'html',
      options: [
        { en: 'The wrapper generates no principal box, so the cards can take part directly in the surrounding grid.', da: 'Wrapperen genererer ingen hovedboks, så kortene kan deltage direkte i det omkringliggende grid.' },
        { en: 'The wrapper and the cards are all removed from the layout.', da: 'Både wrapperen og kortene fjernes fra layoutet.' },
        { en: 'The wrapper becomes a block box with no children.', da: 'Wrapperen bliver en blokboks uden børn.' },
        { en: 'The cards become inline boxes inside the wrapper.', da: 'Kortene bliver inline-bokse inde i wrapperen.' },
      ],
      answer: 0,
      explanation: {
        en: 'With display: contents the wrapper has no principal box, and its children participate directly in the surrounding layout. The wrapper still exists in the DOM.',
        da: 'Med display: contents har wrapperen ingen hovedboks, og dens børn deltager direkte i det omkringliggende layout. Wrapperen findes stadig i DOM’en.',
      },
    }),
    b.single({
      slug: 'contents-selectors-and-inheritance',
      section: '`display: contents`',
      prompt: {
        en: 'The wrapper has display: contents and a class .theme. A rule .theme .card applies inside it. What is the effect?',
        da: 'Wrapperen har display: contents og klassen .theme. En regel .theme .card gælder indeni den. Hvilken effekt har det?',
      },
      code: '.theme {\n    display: contents;\n    color: #334155;\n}\n\n.theme .card {\n    border-color: currentColor;\n}',
      language: 'css',
      options: [
        { en: 'The selector and inheritance still involve the wrapper, even though it has no box.', da: 'Selektoren og nedarvningen involverer stadig wrapperen, selv om den ingen boks har.' },
        { en: 'Both rules stop matching, because the wrapper left the DOM.', da: 'Begge regler holder op med at matche, fordi wrapperen forlod DOM’en.' },
        { en: 'Only the colour is lost; the .theme .card rule still matches.', da: 'Kun farven mistes; reglen .theme .card matcher stadig.' },
        { en: 'The wrapper is replaced by an anonymous block that cannot be selected.', da: 'Wrapperen erstattes af en anonym blok, som ikke kan vælges.' },
      ],
      answer: 0,
      explanation: {
        en: 'display: contents removes the box, not the element. The wrapper is still in the DOM, so selectors can match it and inheritance can pass through it.',
        da: 'display: contents fjerner boksen, ikke elementet. Wrapperen er stadig i DOM’en, så selektorer kan matche den, og nedarvning kan passere igennem den.',
      },
    }),
    b.typed({
      slug: 'contents-value',
      section: '`display: contents`',
      prompt: {
        en: 'Write the display value that makes the wrapper generate no principal box, so its children participate directly in the surrounding layout.',
        da: 'Skriv den display-værdi, der gør, at wrapperen ikke genererer en hovedboks, så dens børn deltager direkte i det omkringliggende layout.',
      },
      language: 'css',
      code: '.wrapper {\n    display: {{answer}};\n}',
      expected: 'contents',
      explanation: {
        en: 'display: contents removes the wrapper’s own box while keeping the element in the DOM. The children then join the layout around it.',
        da: 'display: contents fjerner wrapperens egen boks, men beholder elementet i DOM’en. Børnene indgår derefter i layoutet omkring den.',
      },
    }),
    b.multi({
      slug: 'contents-drawbacks',
      section: '`display: contents`',
      prompt: {
        en: 'Which statements about display: contents are correct? Select all that apply.',
        da: 'Hvilke udsagn om display: contents er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'The wrapper’s padding, border and background have no wrapper box to paint on.', da: 'Wrapperens padding, border og background har ingen wrapperboks at male på.' },
        { en: 'Browser accessibility implementations have had problems preserving semantics with it.', da: 'Tilgængelighedsimplementeringer i browsere har haft problemer med at bevare semantikken med den.' },
        { en: 'The element is deleted from the DOM.', da: 'Elementet slettes fra DOM’en.' },
        { en: 'It is interchangeable with an ordinary wrapper in every browser.', da: 'Den kan bruges i stedet for en almindelig wrapper i enhver browser.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The element stays in the DOM and keeps its semantics for selectors and inheritance, but it has no box for its own padding, border and background, and accessibility support has been unreliable.',
        da: 'Elementet bliver i DOM’en og beholder sin semantik for selektorer og nedarvning, men det har ingen boks til sin egen padding, border og background, og tilgængelighedsstøtten har været upålidelig.',
      },
    }),
  ],
};
