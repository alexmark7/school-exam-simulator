import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.17-design-introduction';
const b = poolBuilder('web1', noteId, ['web1.web-design-ux']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Visual Hierarchy
    b.single({
      slug: 'everything-emphasised',
      section: 'Visual Hierarchy',
      prompt: {
        en: 'A sign-up page styles every element — heading, text, fields and button — large, bold and brightly coloured. What is the consequence?',
        da: 'En tilmeldingsside giver alle elementer — overskrift, tekst, felter og knap — stor, fed og stærkt farvet typografi. Hvad er konsekvensen?',
      },
      options: [
        {
          en: 'The differences stop communicating priority, so nothing guides the reader through the page.',
          da: 'Forskellene holder op med at signalere prioritet, så intet fører læseren gennem siden.',
        },
        {
          en: 'The heading still stands out, because position alone decides what users see first.',
          da: 'Overskriften skiller sig stadig ud, fordi placeringen alene afgør, hvad brugerne ser først.',
        },
        {
          en: 'The page becomes easier to scan, because equal emphasis makes every element equally visible.',
          da: 'Siden bliver lettere at skanne, fordi lige stor vægt gør alle elementer lige synlige.',
        },
        {
          en: 'The page looks more consistent, because one typographic style is used throughout.',
          da: 'Siden ser mere ensartet ud, fordi én typografisk stil bruges overalt.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Size, spacing and contrast can make the reading order visible. When every item is large, bold and brightly coloured, the differences no longer say what matters most.',
        da: 'Størrelse, mellemrum og kontrast kan gøre læserækkefølgen synlig. Når alle elementer er store, fede og stærkt farvede, viser forskellene ikke længere, hvad der betyder mest.',
      },
    }),
    b.single({
      slug: 'primary-vs-secondary',
      section: 'Visual Hierarchy',
      prompt: {
        en: "A page has a primary 'Save' button and a secondary 'Cancel' button. Which change makes their visual hierarchy clearer?",
        da: "En side har en primær 'Gem'-knap og en sekundær 'Annullér'-knap. Hvilken ændring gør det visuelle hierarki tydeligere?",
      },
      options: [
        {
          en: 'Make the primary button stand out through size, weight or contrast, and let the secondary one recede.',
          da: 'Få den primære knap til at skille sig ud med størrelse, vægt eller kontrast, og lad den sekundære træde tilbage.',
        },
        {
          en: 'Give both buttons the same size, weight and colour, because repeated controls must look identical.',
          da: 'Giv begge knapper samme størrelse, vægt og farve, fordi gentagne kontroller skal se ens ud.',
        },
        {
          en: 'Give both buttons the same visual weight and rely on their labels to tell them apart.',
          da: 'Giv begge knapper samme visuelle vægt og lad deres labels skelne dem.',
        },
        {
          en: 'Use two equally strong accent colours, one for each button.',
          da: 'Brug to lige stærke accentfarver, én til hver knap.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Hierarchy communicates which content matters most — here the primary action. A deliberate difference in size, weight or contrast makes it stand out.',
        da: 'Hierarki signalerer, hvilket indhold der betyder mest — her den primære handling. En bevidst forskel i størrelse, vægt eller kontrast får den til at skille sig ud.',
      },
    }),
    // Retired: duplicates the four tool-purpose pairs in hierarchy-tool-jobs.
    { ...b.matrix({
      slug: 'hierarchy-tools-true-false',
      section: 'Visual Hierarchy',
      prompt: {
        en: 'Is each statement about visual hierarchy true or false?',
        da: 'Er hvert udsagn om visuelt hierarki sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Size and weight can make a heading different from body text.', da: 'Størrelse og vægt kan gøre en overskrift forskellig fra brødteksten.' },
          0,
        ],
        [
          { en: 'Spacing can separate groups and emphasise important content.', da: 'Mellemrum kan adskille grupper og fremhæve vigtigt indhold.' },
          0,
        ],
        [
          { en: 'Contrast helps distinguish foreground from background.', da: 'Kontrast hjælper med at adskille forgrund fra baggrund.' },
          0,
        ],
        [
          { en: 'Position and alignment have no influence on the reading path.', da: 'Placering og justering spiller ingen rolle for, hvor øjet bevæger sig hen.' },
          1,
        ],
      ],
      explanation: {
        en: 'Size and weight, spacing, contrast, and position and alignment all help show which elements are most important.',
        da: 'Størrelse og vægt, mellemrum, kontrast samt placering og justering hjælper alle med at vise, hvilke elementer der er vigtigst.',
      },
    }), retired: true },
    b.match({
      slug: 'hierarchy-tool-jobs',
      section: 'Visual Hierarchy',
      prompt: {
        en: 'Match each visual design technique to its purpose.',
        da: 'Match hver visuel designteknik med dens formål.',
      },
      pairs: [
        [
          { en: 'Size and weight', da: 'Størrelse og vægt' },
          { en: 'Make headings different from body text', da: 'Gør overskrifter forskellige fra brødteksten' },
        ],
        [
          { en: 'Spacing', da: 'Mellemrum' },
          { en: 'Separate groups and emphasise important content', da: 'Adskiller grupper og fremhæver vigtigt indhold' },
        ],
        [
          { en: 'Contrast', da: 'Kontrast' },
          { en: 'Distinguish foreground from background', da: 'Adskiller forgrund fra baggrund' },
        ],
        [
          { en: 'Position and alignment', da: 'Placering og justering' },
          { en: 'Give the eye a predictable path through the page', da: 'Giver øjet en forudsigelig vej gennem siden' },
        ],
      ],
      explanation: {
        en: 'Together these four tools communicate which content matters most and create a predictable reading path.',
        da: 'Sammen kommunikerer de fire værktøjer, hvilket indhold der betyder mest, og skaber en forudsigelig læsevej.',
      },
    }),
    { ...b.categorise({
      slug: 'reading-order-stages',
      section: 'Visual Hierarchy',
      prompt: {
        en: 'A form follows the arrangement heading → explanation → labelled fields → primary action → feedback. Sort each part into its stage.',
        da: 'En formular følger opstillingen overskrift → forklaring → felter med labels → primær handling → feedback. Sortér hver del i sin fase.',
      },
      categories: [
        { en: 'Before the user acts', da: 'Inden brugeren handler' },
        { en: 'The action itself', da: 'Selve handlingen' },
        { en: "The system's response", da: 'Systemets svar' },
      ],
      items: [
        [{ en: 'The heading', da: 'Overskriften' }, 0],
        [{ en: 'The explanation', da: 'Forklaringen' }, 0],
        [{ en: 'The labelled fields', da: 'Felterne med labels' }, 0],
        [{ en: 'The primary action', da: 'Den primære handling' }, 1],
        [{ en: 'The feedback', da: 'Feedbacken' }, 2],
      ],
      explanation: {
        en: 'The arrangement gives the form a clear reading order: information first, then the action, then the response that tells the user what happened.',
        da: 'Opstillingen giver formularen en klar læserækkefølge: først informationen, så handlingen, og til sidst svaret, der fortæller brugeren, hvad der skete.',
      },
    }), retired: true },
    b.categorise({
      slug: 'reading-order-submission-stages',
      section: 'Visual Hierarchy',
      prompt: {
        en: 'A form follows the arrangement heading → explanation → labelled fields → primary action → feedback. Sort each part into the stage before submission, the submit action, or the system response.',
        da: 'En formular følger opstillingen overskrift → forklaring → felter med labels → primær handling → feedback. Sortér hver del i fasen før indsendelse, selve indsendelsen eller systemets svar.',
      },
      categories: [
        { en: 'Before submission', da: 'Før indsendelse' },
        { en: 'Submit action', da: 'Indsendelse' },
        { en: "The system's response", da: 'Systemets svar' },
      ],
      items: [
        [{ en: 'The heading', da: 'Overskriften' }, 0],
        [{ en: 'The explanation', da: 'Forklaringen' }, 0],
        [{ en: 'The labelled fields', da: 'Felterne med labels' }, 0],
        [{ en: 'The primary action', da: 'Den primære handling' }, 1],
        [{ en: 'The feedback', da: 'Feedbacken' }, 2],
      ],
      explanation: {
        en: 'The reading order runs from information and fields before submission, through the submit action, to the system response. The fields are edited during the task, but they belong before the submission event.',
        da: 'Læserækkefølgen går fra information og felter før indsendelse, gennem indsendelseshandlingen, til systemets svar. Felterne redigeres under opgaven, men hører til før selve indsendelsen.',
      },
    }),

    // Grouping and Alignment
    b.single({
      slug: 'two-gaps',
      section: 'Grouping and Alignment',
      prompt: {
        en: 'The label and its input sit in one `.field`, and the fields stack inside the form. What does the difference between the two gaps do?',
        da: 'Label og input ligger i samme `.field`, og felterne stables inde i `form`-elementet. Hvad gør forskellen mellem de to mellemrum?',
      },
      code: '.field {\n    display: grid;\n    gap: 0.4rem;\n}\n\nform {\n    display: grid;\n    gap: 1.5rem;\n}',
      language: 'css',
      options: [
        {
          en: 'The small gap keeps each label near its own input; the large gap separates the fields.',
          da: 'Det lille mellemrum holder hver label tæt på sit eget input; det store adskiller felterne.',
        },
        {
          en: 'The small gap separates the fields; the large gap ties each label to its input.',
          da: 'Det lille mellemrum adskiller felterne; det store binder hver label til sit input.',
        },
        {
          en: 'Both gaps do the same job; only the exact value differs by taste.',
          da: 'Begge mellemrum gør det samme; forskellen er kun en smagssag.',
        },
        {
          en: 'The gaps set the size of the inputs rather than the distance between them.',
          da: 'Mellemrummene sætter størrelsen på inputfelterne i stedet for afstanden mellem dem.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Elements close together are perceived as related: the 0.4rem gap connects the label with its control, while the 1.5rem gap separates whole fields.',
        da: 'Elementer tæt sammen opfattes som hørende sammen: mellemrummet på 0.4rem forbinder label og kontrol, mens 1.5rem adskiller hele felter.',
      },
    }),
    // Retired: same code and answer as two-gaps; the annotation adds no new knowledge.
    { ...b.annotate({
      slug: 'gap-annotations',
      section: 'Grouping and Alignment',
      prompt: {
        en: 'Label each marked declaration.',
        da: 'Sæt den rigtige forklaring på hver markeret erklæring.',
      },
      code: '.field {\n    display: grid;\n    gap: 0.4rem;\n}\n\nform {\n    display: grid;\n    gap: 1.5rem;\n}',
      language: 'css',
      targets: [
        { text: 'gap: 0.4rem', label: 'the small gap' },
        { text: 'gap: 1.5rem', label: 'the large gap' },
      ],
      annotations: [
        { en: 'Connects the label with its own input', da: 'Forbinder labelen med sit eget input' },
        { en: 'Separates the fields from each other', da: 'Adskiller felterne fra hinanden' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Closeness signals relatedness: the small gap belongs to the label and its input, the large one to the distance between fields.',
        da: 'Nærhed signalerer sammenhæng: det lille mellemrum hører til label og input, det store til afstanden mellem felterne.',
      },
    }), retired: true },

    // Retired: options 1-2 were paraphrases of the same fix and both were required; replaced by label-input-distance.v2.
    { ...b.multi({
      slug: 'label-input-distance',
      section: 'Grouping and Alignment',
      prompt: {
        en: "Users read the city field's label as if it belonged to the postcode field above it. Which changes help them see what belongs together? Select all that apply.",
        da: 'Brugerne tror, at byfeltets label hører til postnummerfeltet ovenover. Hvilke ændringer gør det tydeligere, hvad der hører sammen? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Keep each label nearer its own input than to the next field.',
          da: 'Hold hver label tættere på sit eget input end på det næste felt.',
        },
        {
          en: 'Use a small gap between label and input and a larger gap between fields.',
          da: 'Brug et lille mellemrum mellem label og input og et større mellemrum mellem felterne.',
        },
        {
          en: 'Put a large gap between label and input so the label clearly belongs to the field below.',
          da: 'Sæt et stort mellemrum mellem label og input, så labelen tydeligt hører til feltet nedenunder.',
        },
        {
          en: 'Use one gap size throughout, so the form looks consistent.',
          da: 'Brug samme mellemrum overalt, så formularen ser ensartet ud.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Closeness signals relatedness: keep the label–input gap small and the gap between fields large. Equal or misplaced distances hide which label belongs to which input.',
        da: 'Nærhed signalerer sammenhæng: hold mellemrummet mellem label og input lille og mellemrummet mellem felterne stort. Ens eller forkerte afstande skjuler, hvilken label der hører til hvilket input.',
      },
    }), retired: true },
    b.multi({
      slug: 'label-input-distance.v2',
      section: 'Grouping and Alignment',
      prompt: {
        en: 'In the form below, users read the City label as belonging to the Postcode field above it. Which changes help them see what belongs together? Select all that apply.',
        da: 'I formularen nedenfor tror brugerne, at City-labelen hører til Postcode-feltet ovenover. Hvilke ændringer gør det tydeligere, hvad der hører sammen? Vælg alle, der passer.',
      },
      code: '<div class="field">\n    <label for="postcode">Postcode</label>\n    <input id="postcode" name="postcode">\n</div>\n<div class="field">\n    <label for="city">City</label>\n    <input id="city" name="city">\n</div>',
      language: 'html',
      options: [
        {
          en: 'Keep each label nearer its own input than to the next field.',
          da: 'Hold hver label tættere på sit eget input end på det næste felt.',
        },
        {
          en: 'Add a shared visual grouping cue, such as a border or background around each label-input pair.',
          da: 'Tilføj et fælles visuelt grupperingssignal, for eksempel en kant eller baggrund omkring hvert label-input-par.',
        },
        {
          en: 'Put a large gap between label and input so the label clearly belongs to the field below.',
          da: 'Sæt et stort mellemrum mellem label og input, så labelen tydeligt hører til feltet nedenunder.',
        },
        {
          en: 'Use one gap size throughout, so the form looks consistent.',
          da: 'Brug samme mellemrum overalt, så formularen ser ensartet ud.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Closeness and a shared visual container both group a label with its input. A large label-input gap, or one uniform gap everywhere, hides which label belongs to which input.',
        da: 'Nærhed og en fælles visuel ramme grupperer både label og input. Et stort mellemrum mellem label og input eller samme mellemrum overalt skjuler, hvilken label der hører til hvilket input.',
      },
    }),
    b.single({
      slug: 'shared-edges',
      section: 'Grouping and Alignment',
      prompt: {
        en: 'Three sections of a settings page each look like their own little site. Which choice makes them feel part of the same interface?',
        da: 'Tre afsnit på en indstillingsside ligner hver sit lille site. Hvilket valg får dem til at føles som del af samme interface?',
      },
      options: [
        {
          en: 'Give them shared edges and repeat the same spacing between them.',
          da: 'Giv dem fælles kanter og gentag samme mellemrum mellem dem.',
        },
        {
          en: 'Give each section its own colours and its own layout.',
          da: 'Giv hvert afsnit sine egne farver og sit eget layout.',
        },
        {
          en: 'Vary the spacing so users notice each section separately.',
          da: 'Variér mellemrummene, så brugerne lægger mærke til hvert afsnit enkeltvis.',
        },
        {
          en: "Make every section's heading the page's largest element.",
          da: 'Gør hvert afsnits overskrift til sidens største element.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Shared edges and repeated spacing help different sections feel part of the same interface.',
        da: 'Fælles kanter og gentagne mellemrum får forskellige afsnit til at føles som en del af samme interface.',
      },
    }),
    b.typed({
      slug: 'field-small-gap',
      section: 'Grouping and Alignment',
      prompt: {
        en: 'Complete the `.field` rule with a CSS declaration that leaves a 0.4rem gap between the label and its input.',
        da: 'Fuldfør `.field`-reglen med en CSS-deklaration, der giver 0.4rem mellem labelen og dens inputfelt.',
      },
      code: '.field {\n    display: grid;\n    {{answer}}\n}',
      language: 'css',
      expected: 'gap: 0.4rem;',
      alternatives: [
        'gap: 0.4rem',
        'gap: .4rem;',
        'gap: .4rem',
        'row-gap: 0.4rem;',
        'row-gap: 0.4rem',
        'grid-gap: 0.4rem;',
        'grid-gap: 0.4rem',
        'gap: 0.4rem 0.4rem;',
        'gap: 0.4rem 0.4rem',
      ],
      explanation: {
        en: 'The small 0.4rem gap connects the label with its control; the larger 1.5rem gap between whole fields is set on the form.',
        da: 'Det lille mellemrum på 0.4rem forbinder label og kontrol; det større mellemrum på 1.5rem mellem hele felter sættes på `form`-elementet.',
      },
    }),

    // Typography and Colour
    // Retired: the ch declaration was inline-only; replaced by sixty-five-ch.v2.
    { ...b.single({
      slug: 'sixty-five-ch',
      section: 'Typography and Colour',
      prompt: {
        en: 'What does `max-inline-size: 65ch` give a reading column?',
        da: 'Hvad giver `max-inline-size: 65ch` en læsespalte?',
      },
      options: [
        {
          en: 'A font-relative measure for the line length; it does not guarantee exactly 65 characters on every line.',
          da: 'Et skriftafhængigt mål for linjelængden; det garanterer ikke præcis 65 tegn på hver linje.',
        },
        {
          en: 'A hard limit of exactly 65 characters on every line.',
          da: 'En hård grænse på præcis 65 tegn på hver linje.',
        },
        {
          en: 'A minimum width of 65 percent of the container.',
          da: 'En minimumsbredde på 65 procent af containeren.',
        },
        {
          en: 'A line height of 1.65 for comfortable reading.',
          da: 'En linjehøjde på 1.65 til behagelig læsning.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The ch unit is relative to the current font, so the number of characters that fit varies; 65ch is a font-relative measure, not a per-line guarantee.',
        da: 'Enheden ch er relativ til den aktuelle skrift, så antallet af tegn, der bliver plads til, varierer; 65ch er et skriftrelateret mål, ikke en garanti pr. linje.',
      },
    }), retired: true },
    b.single({
      slug: 'sixty-five-ch.v2',
      section: 'Typography and Colour',
      prompt: {
        en: 'The rule below caps a reading column at `65ch`. What does that cap give the column?',
        da: 'Reglen nedenfor begrænser en læsespalte til `65ch`. Hvad giver det loft læsespalten?',
      },
      code: '.reading {\n    max-inline-size: 65ch;\n    line-height: 1.5;\n}',
      language: 'css',
      options: [
        {
          en: 'A font-relative measure for the line length; it does not guarantee exactly 65 characters on every line.',
          da: 'Et skriftafhængigt mål for linjelængden; det garanterer ikke præcis 65 tegn på hver linje.',
        },
        {
          en: 'A hard limit of exactly 65 characters on every line.',
          da: 'En hård grænse på præcis 65 tegn på hver linje.',
        },
        {
          en: 'A minimum width of 65 percent of the container.',
          da: 'En minimumsbredde på 65 procent af containeren.',
        },
        {
          en: 'A line height of 1.65 for comfortable reading.',
          da: 'En linjehøjde på 1.65 til behagelig læsning.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The ch unit is relative to the current font, so the number of characters that fit varies; 65ch is a font-relative measure, not a per-line guarantee.',
        da: 'Enheden ch er relativ til den aktuelle skrift, så antallet af tegn, der bliver plads til, varierer; 65ch er et skriftrelateret mål, ikke en garanti pr. linje.',
      },
    }),
    b.single({
      slug: 'colour-alone-errors',
      section: 'Typography and Colour',
      prompt: {
        en: 'A form signals invalid fields only by turning their border red. Why may users miss the error?',
        da: 'En formular viser kun ugyldige felter med en rød kant. Hvorfor kan brugerne overse fejlen?',
      },
      options: [
        {
          en: 'The meaning depends on colour alone; errors also need text or another cue.',
          da: 'Betydningen afhænger alene af farven; fejl har også brug for tekst eller et andet signal.',
        },
        {
          en: 'The red border should be replaced by bold text, because colour has no role in error states.',
          da: 'Den røde kant bør erstattes af fed tekst, fordi farve ingen rolle har i fejltilstande.',
        },
        {
          en: 'A strong red border is enough if the contrast ratio is high.',
          da: 'En stærk rød kant er nok, hvis kontrastforholdet er højt.',
        },
        {
          en: "The red border changes the field's box size and shifts the layout.",
          da: 'Den røde kant ændrer feltets boksstørrelse og flytter layoutet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Errors need text or another cue so their meaning does not depend on colour alone; accent colours are for drawing attention to important actions.',
        da: 'Fejl behøver tekst eller et andet signal, så betydningen ikke afhænger af farven alene; accentfarver bruges til at trække opmærksomheden mod vigtige handlinger.',
      },
    }),

    b.typed({
      slug: 'reading-measure',
      section: 'Typography and Colour',
      prompt: {
        en: 'Complete the rule with a length equal to 65 times the width of the font’s zero glyph.',
        da: 'Fuldfør reglen med en længde på 65 gange bredden af skrifttypens nul.',
      },
      code: '.reading {\n    max-inline-size: {{answer}};\n    line-height: 1.5;\n}',
      language: 'css',
      expected: '65ch',
      alternatives: ['65ch;'],
      explanation: {
        en: '65ch limits the line length relative to the font, and line-height 1.5 keeps the text comfortable; neither fixes an exact character count.',
        da: '65ch begrænser linjelængden i forhold til skriften, og linjehøjden 1.5 holder teksten behagelig; ingen af dem fastlægger et præcist tegnantal.',
      },
    }),
    b.multi({
      slug: 'readable-text-changes',
      section: 'Typography and Colour',
      prompt: {
        en: 'Long paragraphs on a blog are hard to get through. Which changes make them easier to read? Select all that apply.',
        da: 'Det er svært at læse de lange afsnit på en blog. Hvilke ændringer gør dem lettere at læse? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Cap the line length, for example with a measure like 65ch.',
          da: 'Begræns linjelængden, for eksempel med et mål som 65ch.',
        },
        {
          en: 'Set a comfortable line height, for example 1.5.',
          da: 'Sæt en behagelig linjehøjde, for eksempel 1.5.',
        },
        {
          en: 'Increase the contrast between text and background.',
          da: 'Øg kontrasten mellem tekst og baggrund.',
        },
        {
          en: 'Switch the font family and leave everything else as it is.',
          da: 'Skift skrifttypen og lad alt andet være, som det er.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Readable text depends on font size, line height, line length and contrast — not only on the font family.',
        da: 'Læsbar tekst afhænger af skriftstørrelse, linjehøjde, linjelængde og kontrast — ikke kun af skrifttypen.',
      },
    }),
    b.single({
      slug: 'accent-for-actions',
      section: 'Typography and Colour',
      prompt: {
        en: "On a checkout page the 'Pay now' button should be noticed immediately. Which use of colour makes it stand out?",
        da: "På en betalingsside skal knappen 'Betal nu' bemærkes med det samme. Hvilken brug af farve får knappen til at skille sig ud?",
      },
      options: [
        {
          en: 'Reserve an accent colour for important actions such as the primary button.',
          da: 'Reservér en accentfarve til vigtige handlinger som den primære knap.',
        },
        {
          en: 'Use the accent colour on every element, so the whole page looks consistent.',
          da: 'Brug accentfarven på alle elementer, så hele siden ser ensartet ud.',
        },
        {
          en: 'Use a different accent colour for each important action, so they are easy to tell apart.',
          da: 'Brug en anden accentfarve til hver vigtig handling, så de er nemme at skelne.',
        },
        {
          en: 'Use the accent colour only for error messages, never for actions.',
          da: 'Brug kun accentfarven til fejlbeskeder, aldrig til handlinger.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Accent colours draw attention to important actions; using them everywhere, or a different one for every action, dilutes the signal.',
        da: 'Accentfarver trækker opmærksomheden mod vigtige handlinger; bruges de overalt, eller en ny til hver handling, udvandes signalet.',
      },
    }),

    // Consistency and Feedback
    b.single({
      slug: 'inconsistent-primary-button',
      section: 'Consistency and Feedback',
      prompt: {
        en: "A site's primary button is a filled pill on the front page, a plain link under 'Contact' and a red rectangle at checkout. Which principle does this break?",
        da: "Den primære knap på et site er en fyldt, afrundet knap på forsiden, et almindeligt link under 'Kontakt' og et rødt rektangel ved betalingen. Hvilket princip bryder det?",
      },
      options: [
        {
          en: 'Consistency: repeated controls should behave and look the same.',
          da: 'Konsistens: gentagne kontroller skal opføre sig og se ens ud.',
        },
        {
          en: 'Hierarchy: the checkout button should be the largest element on the page.',
          da: 'Hierarki: betalingsknappen burde være sidens største element.',
        },
        {
          en: 'Grouping: the primary button should sit closer to the fields it submits.',
          da: 'Gruppering: den primære knap skal ligge tættere på de felter, den sender.',
        },
        {
          en: 'Feedback: the button should change appearance on every click, so users know it is active.',
          da: 'Feedback: knappen skal skifte udseende ved hvert klik, så brugerne ved, at den er aktiv.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Repeated controls should behave and look consistently; a primary action should not use a different style on every page.',
        da: 'Gentagne kontroller skal opføre sig og se ens ud; en primær handling skal ikke have en ny stil på hver side.',
      },
    }),
    b.multi({
      slug: 'visible-results',
      section: 'Consistency and Feedback',
      prompt: {
        en: 'A user selects a row or exports a file. Which outcomes visibly acknowledge the selection or show the export status? Select all that apply.',
        da: 'En bruger vælger en række eller eksporterer en fil. Hvilke udfald viser, at rækken er valgt, eller hvor langt eksporten er nået? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'The selected row changes appearance.',
          da: 'Den valgte række skifter udseende.',
        },
        {
          en: 'A loading message appears while the file is prepared.',
          da: 'En besked om, at der arbejdes, vises, mens filen klargøres.',
        },
        {
          en: 'A confirmation appears when the export is done.',
          da: 'En bekræftelse vises, når eksporten er færdig.',
        },
        {
          en: 'The button keeps its old look and nothing else changes on screen.',
          da: 'Knappen beholder sit udseende, og intet andet ændres på skærmen.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A change to the selected row confirms the selection. A loading message shows the export is in progress, and a confirmation shows it is complete.',
        da: 'Når den valgte række skifter udseende, bekræfter det valget. En statusbesked viser, at eksporten er i gang, og en bekræftelse viser, at den er færdig.',
      },
    }),
    b.single({
      slug: 'missing-feedback',
      section: 'Consistency and Feedback',
      prompt: {
        en: 'The export succeeded, but the page does not show what happened. What is missing?',
        da: 'Eksporten lykkedes, men siden viser ikke, hvad der skete. Hvad mangler?',
      },
      options: [
        {
          en: "Feedback: a visible result that explains the system's current state.",
          da: 'Feedback: et synligt resultat, der forklarer systemets aktuelle tilstand.',
        },
        {
          en: 'Hierarchy: the export button should have been larger.',
          da: 'Hierarki: eksportknappen burde have været større.',
        },
        {
          en: 'Grouping: the feedback should sit closer to the button.',
          da: 'Gruppering: feedbacken burde ligge tættere på knappen.',
        },
        {
          en: 'Typography: the page needs a more readable font.',
          da: 'Typografi: siden har brug for en mere læsbar skrift.',
        },
      ],
      answer: 0,
      explanation: {
        en: "Feedback explains the system's current state; without a visible result the user cannot tell what happened.",
        da: 'Feedback forklarer systemets aktuelle tilstand; uden et synligt resultat kan brugeren ikke se, hvad der skete.',
      },
    }),
    // Retired: same three feedback outcomes as visible-results.
    { ...b.match({
      slug: 'feedback-examples',
      section: 'Consistency and Feedback',
      prompt: {
        en: 'Match each visible result to what it tells the user.',
        da: 'Match hvert synligt resultat med det, det fortæller brugeren.',
      },
      pairs: [
        [
          { en: 'Loading message', da: 'Besked om, at der arbejdes' },
          { en: 'The system is working on the action right now', da: 'Systemet er i gang med handlingen lige nu' },
        ],
        [
          { en: 'Changed selection', da: 'Ændret valg' },
          { en: 'The system registered your choice', da: 'Systemet har registreret dit valg' },
        ],
        [
          { en: 'Confirmation', da: 'Bekræftelse' },
          { en: 'The action finished successfully', da: 'Handlingen blev gennemført' },
        ],
      ],
      explanation: {
        en: "Each visible result says something different about the system's state: working, registered, finished.",
        da: 'Hvert synligt resultat siger noget forskelligt om systemets tilstand: i gang, registreret, færdig.',
      },
    }), retired: true },
  ],
};
