import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.09-color-contrast';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Contrast Ratios
    b.single({
      slug: 'identical-colours',
      section: 'Contrast Ratios',
      prompt: {
        en: 'A link and its background have exactly the same relative luminance. What contrast ratio do they have?',
        da: 'Et link og dets baggrund har præcis samme relative luminans. Hvilket kontrastforhold har de?',
      },
      options: [
        { en: '1:1', da: '1:1' },
        { en: '4.5:1', da: '4,5:1' },
        { en: '21:1', da: '21:1' },
        { en: '0:1', da: '0:1' },
      ],
      answer: 0,
      explanation: {
        en: 'Identical luminance gives the lowest possible ratio, 1:1. The highest, 21:1, is black against white.',
        da: 'Identisk luminans giver det lavest mulige forhold, 1:1. Det højeste, 21:1, er sort mod hvid.',
      },
    }),
    b.single({
      slug: 'grey-body-text',
      section: 'Contrast Ratios',
      prompt: {
        en: 'Body text in mid-grey measures 4.2:1 against its white background. Does it meet WCAG AA for normal text?',
        da: 'Brødtekst i mellemgrå måler 4,2:1 mod sin hvide baggrund. Opfylder den WCAG AA for almindelig tekst?',
      },
      options: [
        { en: 'No — normal text needs at least 4.5:1.', da: 'Nej — almindelig tekst kræver mindst 4,5:1.' },
        { en: 'Yes — 4.2:1 clears the 3:1 minimum.', da: 'Ja — 4,2:1 klarer minimumskravet på 3:1.' },
        { en: 'Yes — AA sets no fixed minimum for text.', da: 'Ja — AA sætter intet fast minimum for tekst.' },
        { en: 'No — body text needs at least 7:1.', da: 'Nej — brødtekst kræver mindst 7:1.' },
      ],
      answer: 0,
      explanation: {
        en: 'AA requires at least 4.5:1 for normal text, so 4.2:1 fails. Large text has the lower 3:1 limit, but this is normal-size body text.',
        da: 'AA kræver mindst 4,5:1 for almindelig tekst, så 4,2:1 består ikke. Stor tekst har den lavere grænse på 3:1, men dette er almindelig brødtekst.',
      },
    }),
    { ...b.matrix({
      slug: 'ratio-facts',
      section: 'Contrast Ratios',
      prompt: {
        en: 'Is each statement about contrast ratios true or false?',
        da: 'Er hvert udsagn om kontrastforhold sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Ratios run from 1:1 for identical luminance to 21:1 for black against white.',
            da: 'Forholdene løber fra 1:1 ved identisk luminans til 21:1 for sort mod hvid.',
          },
          0,
        ],
        [
          { en: 'Normal text generally needs at least 4.5:1 at WCAG AA.', da: 'Almindelig tekst kræver generelt mindst 4,5:1 ved WCAG AA.' },
          0,
        ],
        [
          { en: 'Large text needs a higher ratio than normal text.', da: 'Stor tekst kræver et højere forhold end almindelig tekst.' },
          1,
        ],
        [
          {
            en: 'Contrast is judged only against a declared background colour, never against an image.',
            da: 'Kontrasten måles kun mod en deklareret baggrundsfarve, aldrig mod et billede.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Large text has the lower 3:1 limit, and the text is judged against the background actually behind it, including images and overlays. The 1:1–21:1 range and the 4.5:1 limit for normal text are correct.',
        da: 'Stor tekst har den lavere grænse på 3:1, og teksten måles mod den baggrund, der faktisk er bag den, inklusive billeder og overlays. Intervallet 1:1–21:1 og grænsen på 4,5:1 for almindelig tekst er korrekte.',
      },
    }), retired: true },

    b.matrix({
      slug: 'ratio-facts.v2',
      section: 'Contrast Ratios',
      prompt: {
        en: 'A card sets `color: #777777` on `background: #ffffff`; a contrast tool measures the pair at 4.48:1. Classify each statement.',
        da: 'Et kort sætter `color: #777777` på `background: #ffffff`; et kontrastværktøj måler parret til 4,48:1. Klassificér hvert udsagn.',
      },
      rows: [
        [{ en: 'For normal body text, AA requires at least 4.5:1.', da: 'For almindelig brødtekst kræver AA mindst 4,5:1.' }, 0],
        [{ en: 'This pair fails AA for normal body text.', da: 'Dette par består ikke AA for almindelig brødtekst.' }, 0],
        [{ en: 'This pair passes AA for large text.', da: 'Dette par består AA for stor tekst.' }, 0],
        [{ en: 'The ratio cannot be measured because the background is an image.', da: 'Forholdet kan ikke måles, fordi baggrunden er et billede.' }, 1],
      ],
      explanation: {
        en: '4.48:1 is below the 4.5:1 normal-text threshold, so the pair fails for body text. It is above the 3:1 large-text threshold, so the same pair passes for large text. The background is a declared colour, not an image, and the ratio is calculated from both colours’ relative luminance.',
        da: '4,48:1 er under grænsen på 4,5:1 for almindelig tekst, så parret består ikke til brødtekst. Det er over grænsen på 3:1 for stor tekst, så samme par består til stor tekst. Baggrunden er en angivet farve, ikke et billede, og forholdet beregnes ud fra begge farvers relative luminans.',
      },
    }),
    b.multi({
      slug: 'three-to-one-cases',
      section: 'Contrast Ratios',
      prompt: {
        en: 'For which examples is 3:1 the applicable WCAG AA minimum contrast ratio? Assume the control is active. Select all that apply.',
        da: 'For hvilke eksempler er 3:1 det gældende minimumskrav til kontrast ved WCAG AA? Antag, at kontrolelementet er aktivt. Vælg alle relevante svar.',
      },
      options: [
        { en: 'Large text (18pt regular or 14pt bold)', da: 'Stor tekst (18 pt med normal skriftvægt eller 14 pt med fed skrift)' },
        { en: 'Normal body text', da: 'Almindelig brødtekst' },
        { en: 'Visual information that identifies a control', da: 'Visuel information, der identificerer et kontrolelement' },
        { en: 'A company logo', da: 'En virksomheds logo' },
        { en: 'Text inside an inactive control', da: 'Tekst i et inaktivt kontrolelement' },
      ],
      answers: [0, 2],
      explanation: {
        en: 'WCAG 1.4.3 requires 3:1 for large text and 4.5:1 for ordinary text. The separate non-text rule (1.4.11) also requires 3:1 for visual information needed to identify an active control. Text in inactive controls and logotypes are exempt from the text minimum.',
        da: 'WCAG 1.4.3 kræver 3:1 for stor tekst og 4,5:1 for almindelig tekst. Den særskilte regel for andet end tekst (1.4.11) kræver også 3:1 for den visuelle information, der er nødvendig for at genkende et aktivt kontrolelement. Tekst i inaktive kontrolelementer og logotyper er undtaget fra tekstkravet.',
      },
    }),
    b.match({
      slug: 'threshold-match',
      section: 'Contrast Ratios',
      prompt: {
        en: 'Match each example with its WCAG AA minimum or, where both colours are specified, its measured contrast ratio.',
        da: 'Match hvert eksempel med dets WCAG AA-minimum, eller med det målte kontrastforhold, når begge farver er beskrevet.',
      },
      pairs: [
        [{ en: 'Normal body text', da: 'Almindelig brødtekst' }, { en: 'At least 4.5:1', da: 'Mindst 4,5:1' }],
        [{ en: 'Large text', da: 'Stor tekst' }, { en: 'At least 3:1', da: 'Mindst 3:1' }],
        [
          { en: 'Text and background with identical luminance', da: 'Tekst og baggrund med identisk luminans' },
          { en: '1:1', da: '1:1' },
        ],
        [
          { en: 'Black text on a white background', da: 'Sort tekst på hvid baggrund' },
          { en: '21:1', da: '21:1' },
        ],
      ],
      explanation: {
        en: 'Normal text needs 4.5:1, large text and control/graphics information 3:1. Identical colours sit at the bottom of the scale (1:1) and black on white at the top (21:1).',
        da: 'Almindelig tekst kræver 4,5:1, stor tekst og information om kontrolelementer/grafik 3:1. Identiske farver ligger nederst på skalaen (1:1), og sort på hvid øverst (21:1).',
      },
    }),
    b.matrix({
      slug: 'aa-exceptions',
      section: 'Contrast Ratios',
      prompt: {
        en: 'Are these statements about WCAG AA text contrast (1.4.3) true or false? Incidental text includes decorative text, invisible text, and text in a picture with substantial other visual content.',
        da: 'Er disse udsagn om tekstkontrast i WCAG AA (1.4.3) sande eller falske? Underordnet tekst omfatter pyntetekst, usynlig tekst og tekst i et billede med væsentligt andet visuelt indhold.',
      },
      rows: [
        [{ en: 'Inactive controls are among the exceptions.', da: 'Inaktive kontrolelementer er blandt undtagelserne.' }, 0],
        [{ en: 'Logos are exempt.', da: 'Logoer er undtaget.' }, 0],
        [{ en: 'Incidental text is exempt.', da: 'Underordnet tekst som beskrevet ovenfor er undtaget.' }, 0],
        [
          {
            en: 'The exceptions make it acceptable to set ordinary text in a faint colour.',
            da: 'Undtagelserne gør det acceptabelt at sætte almindelig tekst i en bleg farve.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The text contrast rule exempts text in inactive controls, purely decorative or invisible text, text in pictures with substantial other visual content, and words in logos or brand names. Ordinary text still needs the required contrast.',
        da: 'Reglen om tekstkontrast undtager tekst i inaktive kontrolelementer, ren pyntetekst eller usynlig tekst, tekst i billeder med væsentligt andet visuelt indhold og ord i logoer eller mærkenavne. Almindelig tekst skal stadig opfylde kontrastkravet.',
      },
    }),

    // Large Text
    b.single({
      slug: 'which-is-large-text',
      section: 'Large Text',
      prompt: {
        en: 'Which of these counts as large text for the AA contrast thresholds?',
        da: 'Hvilken af disse tæller som stor tekst ved AA-kontrastgrænserne?',
      },
      options: [
        { en: 'A paragraph rendered at 24px regular', da: 'Et afsnit vist med 24 px i normal skriftvægt' },
        { en: 'An h1 rendered at 16px regular', da: 'En h1-overskrift vist med 16 px i normal skriftvægt' },
        { en: 'A paragraph rendered at 20px regular', da: 'Et afsnit vist med 20 px i normal skriftvægt' },
        { en: 'A button label rendered at 18px bold', da: 'En knaptekst, der rendres med 18px bold' },
      ],
      answer: 0,
      explanation: {
        en: 'Large text is at least 18pt (≈24 CSS px) regular or 14pt (≈18.67 CSS px) bold. 24px regular qualifies; the others are too small, whatever the element is called.',
        da: 'Stor tekst er mindst 18 pt (ca. 24 CSS-px) i normal skriftvægt eller 14 pt (ca. 18,67 CSS-px) i fed skrift. Afsnittet på 24 px når grænsen. Elementets navn ændrer ikke den viste størrelse.',
      },
    }),
    b.single({
      slug: 'h1-not-automatic',
      section: 'Large Text',
      prompt: {
        en: 'A designer claims the h1 is automatically large text, so 3:1 is enough for it. What is wrong with that claim?',
        da: 'En designer hævder, at h1 automatisk er stor tekst, så 3:1 er nok til den. Hvad er der galt med den påstand?',
      },
      options: [
        { en: 'The rendered size and weight decide, not the element name.', da: 'Den renderede størrelse og vægt afgør det, ikke elementnavnet.' },
        { en: 'Any heading is large text because headings are bold by default.', da: 'Enhver overskrift er stor tekst, fordi overskrifter er fede som standard.' },
        { en: 'The h1 is large text only when it is the page\'s main heading.', da: 'h1 er kun stor tekst, når den er sidens hovedoverskrift.' },
        { en: 'Large text applies only to paragraphs, not headings.', da: 'Stor tekst gælder kun for afsnit, ikke overskrifter.' },
      ],
      answer: 0,
      explanation: {
        en: 'A 16px h1 is normal text and needs 4.5:1. Rendered at 24px or more, the same h1 would be large text — the element name itself decides nothing.',
        da: 'Et h1 på 16px er almindelig tekst og kræver 4,5:1. Renderes det samme h1 med 24px eller mere, er det stor tekst — elementnavnet afgør i sig selv ingenting.',
      },
    }),
    b.multi({
      slug: 'large-text-boundaries',
      section: 'Large Text',
      prompt: {
        en: 'Which size and weight combinations make text "large" for the AA thresholds? Select all that apply.',
        da: 'Hvilke kombinationer af størrelse og vægt gør teksten "stor" ved AA-grænserne? Vælg alle, der passer.',
      },
      options: [
        { en: '18pt regular', da: '18 pt i normal skriftvægt' },
        { en: '14pt bold', da: '14 pt i fed skrift' },
        { en: '18px regular', da: '18 px i normal skriftvægt' },
        { en: '16px bold', da: '16 px i fed skrift' },
        { en: '24px regular', da: '24 px i normal skriftvægt' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'The limits are 18pt (≈24 CSS px) regular and 14pt (≈18.67 CSS px) bold. 24px regular equals the 18pt limit; 18px regular and 16px bold fall below both.',
        da: 'Grænserne er 18 pt (24 CSS-px) i normal skriftvægt og 14 pt (ca. 18,67 CSS-px) i fed skrift. 24 px i normal skriftvægt når grænsen. 18 px i normal skriftvægt og 16 px i fed skrift er begge for små.',
      },
    }),

    // Text over Images
    b.single({
      slug: 'overlay-purpose',
      section: 'Text over Images',
      prompt: {
        en: 'White heading text sits directly on a photo in .hero. Why does the designer add a semi-transparent dark gradient overlay behind the text?',
        da: 'Hvid overskriftstekst ligger direkte på et foto i .hero. Hvorfor tilføjer designeren et halvgennemsigtigt mørkt gradient-overlay bag teksten?',
      },
      options: [
        { en: 'It makes the background behind the text more predictable.', da: 'Den gør baggrunden bag teksten mere forudsigelig.' },
        { en: 'It raises the photo\'s own contrast ratio.', da: 'Den øger fotoets eget kontrastforhold.' },
        { en: 'It hides the photo so only a solid colour remains.', da: 'Den skjuler fotoet, så kun en ensfarvet flade er tilbage.' },
        {
          en: 'It makes the photo decorative, so the text no longer needs contrast.',
          da: 'Den gør fotoet dekorativt, så teksten ikke længere kræver kontrast.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The overlay darkens the image behind the white text, making the background more predictable. Check the contrast where the text actually sits, including when the image crops.',
        da: 'Det mørke lag dæmper billedet bag den hvide tekst og gør baggrunden mere forudsigelig. Mål kontrasten dér, hvor teksten står, også når billedet beskæres.',
      },
    }),
    b.single({
      slug: 'contrast-after-crop',
      section: 'Text over Images',
      prompt: {
        en: 'On a wide screen the hero text sits over a dark corner of the photo. On a narrow phone the image crops, and the text lands on a bright part. What does the contrast requirement demand?',
        da: 'På en bred skærm ligger hero-teksten over et mørkt hjørne af fotoet. På en smal telefon beskæres billedet, og teksten lander over en lys del. Hvad kræver kontrastkravet?',
      },
      options: [
        {
          en: 'Contrast must still hold where the text is actually placed, including after the crop.',
          da: 'Kontrasten skal stadig holde dér, hvor teksten faktisk placeres, også efter beskæringen.',
        },
        { en: 'The desktop check is enough, because the photo is decorative.', da: 'Tjekket på desktop er nok, fordi fotoet er dekorativt.' },
        { en: 'Only the average contrast across the whole image matters.', da: 'Kun gennemsnitskontrasten over hele billedet tæller.' },
        { en: 'The text must be hidden on narrow screens.', da: 'Teksten skal skjules på smalle skærme.' },
      ],
      answer: 0,
      explanation: {
        en: 'The text is judged against what is actually behind it. When a crop moves bright parts of the image under the text, the ratio there must still pass.',
        da: 'Teksten måles mod det, der faktisk er bag den. Når en beskæring flytter lyse dele af billedet ind under teksten, skal forholdet dér stadig bestå.',
      },
    }),
    { ...b.typed({
      slug: 'overlay-alpha-stop',
      section: 'Text over Images',
      prompt: {
        en: 'Complete the first gradient stop so both stops are the same semi-transparent black, at about 70% opacity.',
        da: 'Udfyld det første gradient-stop, så begge stops er den samme halvgennemsigtige sorte farve med cirka 70 % opacitet.',
      },
      code: '.hero {\n    color: white;\n    background: linear-gradient({{answer}}, rgb(0 0 0 / 0.7)),\n        url("banner.jpg") center / cover;\n}',
      expected: 'rgb(0 0 0 / 0.7)',
      alternatives: [
        'rgba(0, 0, 0, 0.7)',
        'rgba(0, 0, 0, .7)',
        'rgb(0 0 0 / .7)',
        'rgb(0 0 0 / 70%)',
        'rgb(0, 0, 0, 0.7)',
        '#000000b3',
      ],
      language: 'css',
      explanation: {
        en: 'rgb(0 0 0 / 0.7) is black at 70% opacity; rgba(...) and the 70% form mean the same. The hex alternative is the nearest 8-bit approximation. A high alpha makes the photo dark and predictable behind the text.',
        da: 'rgb(0 0 0 / 0.7) er sort med 70 % opacitet; rgba(...) og 70 %-formen betyder det samme. Hex-alternativet er den nærmeste 8-bit-tilnærmelse. En høj alpha gør fotoet mørkt og forudsigeligt bag teksten.',
      },
    }), retired: true },
    b.typed({
      slug: 'overlay-black-alpha-value',
      section: 'Text over Images',
      prompt: {
        en: 'Fill in the first gradient stop’s alpha so both stops are black at exactly 70% opacity. Use a number from 0 to 1.',
        da: 'Udfyld alfaværdien ved det første farvestop, så begge stop er sorte med præcis 70 % opacitet. Brug et tal fra 0 til 1.',
      },
      code: '.hero {\n    color: white;\n    background: linear-gradient(rgb(0 0 0 / {{answer}}), rgb(0 0 0 / 0.7)),\n        url("banner.jpg") center / cover;\n}',
      expected: '0.7',
      alternatives: ['.7', '0.70'],
      language: 'css',
      explanation: {
        en: 'An alpha of 0.7 means 70% opacity. The two identical stops supply a uniform dark overlay behind the text.',
        da: 'En alfaværdi på 0.7 betyder 70 % opacitet. De to ens farvestop giver et ensartet, mørkt lag bag teksten.',
      },
    }),
    b.bug({
      slug: 'too-transparent-overlay',
      section: 'Text over Images',
      prompt: {
        en: 'White body text sits over a photo whose lightest area behind the text is pure white. The text needs at least 4.5:1 against the effective background, but this overlay is too weak. Mark the line with the bug.',
        da: 'Hvid brødtekst ligger over et foto, hvis lyseste område bag teksten er rent hvidt. Teksten kræver mindst 4,5:1 mod den effektive baggrund, men dette overlay er for svagt. Markér linjen med fejlen.',
      },
      code: '.hero {\n    color: white;\n    background:\n        linear-gradient(rgb(0 0 0 / 0.05), rgb(0 0 0 / 0.05)),\n        url("banner.jpg") center / cover;\n}',
      line: 4,
      language: 'css',
      explanation: {
        en: 'At alpha 0.05 the overlay leaves the effective background almost white — roughly 1.1:1 against the white text, far below 4.5:1. An alpha around 0.7 darkens it to about 8.5:1, so a strong overlay is needed.',
        da: 'Ved alpha 0,05 efterlader overlayet den effektive baggrund næsten hvid — cirka 1,1:1 mod den hvide tekst, langt under 4,5:1. En alpha omkring 0,7 gør den mørkere til cirka 8,5:1, så et kraftigt overlay er nødvendigt.',
      },
    }),

    // Colour and Meaning
    b.single({
      slug: 'error-word-carries-meaning',
      section: 'Colour and Meaning',
      prompt: {
        en: 'An error message is shown in red: "Error: enter a valid email address." A user cannot distinguish the red from the surrounding text. What still communicates the problem?',
        da: 'En fejlbesked vises i rødt: "Fejl: Indtast en gyldig e-mailadresse." En bruger kan ikke skelne den røde farve fra den omgivende tekst. Hvad gør stadig problemet tydeligt?',
      },
      options: [
        { en: 'The word "Error" and the instruction text.', da: 'Ordet "Error" og instruktionsteksten.' },
        { en: 'Nothing; the meaning is lost without the colour.', da: 'Ingenting; betydningen går tabt uden farven.' },
        { en: 'The red still looks darker than normal text.', da: 'Den røde farve ser stadig mørkere ud end almindelig tekst.' },
        { en: 'Screen readers announce the red colour.', da: 'Skærmlæsere læser den røde farve op.' },
      ],
      answer: 0,
      explanation: {
        en: 'The wording carries the meaning even when the colour is not distinguishable. That is why the message says "Error" and states what to do, instead of relying on red alone.',
        da: 'Formuleringen bærer betydningen, selv når farven ikke kan skelnes. Derfor står der "Error", og der står, hvad brugeren skal gøre, i stedet for kun at læne sig op ad rødt.',
      },
    }),
    b.categorise({
      slug: 'colour-alone-or-not',
      section: 'Colour and Meaning',
      prompt: {
        en: 'Sort each example by whether the meaning survives without the colour.',
        da: 'Sortér hvert eksempel efter, om betydningen overlever uden farven.',
      },
      categories: [
        { en: 'Meaning survives without colour', da: 'Betydningen overlever uden farven' },
        { en: 'Colour is the only signal', da: 'Farven er det eneste signal' },
      ],
      items: [
        [
          { en: 'An error message that reads "Error: enter a valid email address."', da: 'En fejlbesked, der lyder "Fejl: Indtast en gyldig e-mailadresse."' },
          0,
        ],
        [
          { en: 'Invalid fields marked only by a red border, with no text or icon', da: 'Ugyldige felter markeret kun med en rød kant, uden tekst eller ikon' },
          1,
        ],
        [
          { en: 'A chart where each colour also has a label and a pattern', da: 'Et diagram, hvor hver farve også har en etiket og et mønster' },
          0,
        ],
        [
          { en: 'Links inside ordinary text marked by an underline', da: 'Links inde i almindelig tekst markeret med en understregning' },
          0,
        ],
        [
          { en: 'A status shown only by the colour green, with no icon or text', da: 'En status vist kun med den grønne farve, uden ikon eller tekst' },
          1,
        ],
        [
          { en: 'A warning that appears only in yellow, with no heading or symbol', da: 'En advarsel, der kun vises i gult, uden overskrift eller symbol' },
          1,
        ],
      ],
      explanation: {
        en: 'Worded messages, labelled charts and underlined links keep their meaning without colour. A border, status or warning that only differs by colour leaves some users without the signal.',
        da: 'Formulerede beskeder, diagrammer med etiketter og understregede links bevarer deres betydning uden farven. En kant, en status eller en advarsel, der kun adskiller sig ved farven, efterlader nogle brugere uden signalet.',
      },
    }),
    b.single({
      slug: 'required-fields-fix',
      section: 'Colour and Meaning',
      prompt: {
        en: 'A form marks required fields only by making their labels red; there is no text or symbol. A colour-blind user cannot tell which fields are required. What is the essential fix?',
        da: 'En formular markerer obligatoriske felter kun ved at gøre deres etiketter røde; der er ingen tekst eller symbol. En farveblind bruger kan ikke se, hvilke felter der er obligatoriske. Hvad er den væsentlige rettelse?',
      },
      options: [
        {
          en: 'Also mark the requirement with text or a non-colour symbol, so colour is not the only signal.',
          da: 'Markér også kravet med tekst eller et ikke-farvesymbol, så farven ikke er det eneste signal.',
        },
        { en: 'Use a brighter red with a higher contrast ratio.', da: 'Brug en lysere rød med et højere kontrastforhold.' },
        { en: 'Remove the red colour; required fields are always obvious.', da: 'Fjern den røde farve; obligatoriske felter er altid indlysende.' },
        { en: 'Mark required fields with a pale pink instead.', da: 'Markér obligatoriske felter med bleg lyserød i stedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The problem is colour as the only carrier of meaning. A higher-contrast red still relies on colour; a wording such as "required" or a non-colour symbol fixes it.',
        da: 'Problemet er farven som eneste bærer af betydningen. En rød med højere kontrast hviler stadig på farven; en formulering som "obligatorisk" eller et ikke-farvesymbol retter det.',
      },
    }),

    // Measuring Contrast
    b.single({
      slug: 'simulation-not-proof',
      section: 'Measuring Contrast',
      prompt: {
        en: 'A designer runs the palette through a colour-vision simulator, and everything looks distinguishable. Is that enough to sign off the contrast?',
        da: 'En designer kører paletten gennem en farvesimulering, og alt ser skelneligt ud. Er det nok til at godkende kontrasten?',
      },
      options: [
        {
          en: 'No — simulation helps explore a design, but is not an exact reproduction of another person\'s perception.',
          da: 'Nej — simulering hjælper med at udforske et design, men er ikke en eksakt gengivelse af en anden persons perception.',
        },
        { en: 'Yes — simulators are calibrated to each real user\'s eyes.', da: 'Ja — simulatorer er kalibreret til hver rigtig brugers øjne.' },
        { en: 'Yes, as long as the page is also checked at 200% zoom.', da: 'Ja, så længe siden også tjekkes ved 200 % zoom.' },
        { en: 'No — contrast can only be judged by users with colour blindness.', da: 'Nej — kontrast kan kun bedømmes af brugere med farveblindhed.' },
      ],
      answer: 0,
      explanation: {
        en: 'Vision simulation is an exploration aid, not a measurement. The contrast ratios themselves are what the requirements are written against.',
        da: 'Synssimulering er et hjælpemiddel til udforskning, ikke en måling. Det er kontrastforholdene selv, kravene er formuleret ud fra.',
      },
    }),
    b.multi({
      slug: 'measuring-facts',
      section: 'Measuring Contrast',
      prompt: {
        en: 'Some browsers include contrast-aware colour pickers in their developer tools. Which statements about measuring contrast are right? Select all that apply.',
        da: 'Nogle browsere har farvevælgere med kontrastmåling i deres udviklerværktøjer. Hvilke udsagn om at måle kontrast er rigtige? Vælg alle, der passer.',
      },
      options: [
        { en: 'Browser colour pickers can calculate the contrast ratio.', da: 'Browserens farvevælgere kan beregne kontrastforholdet.' },
        { en: 'Contrast tools return the ratio as a number, such as 4.6:1.', da: 'Kontrastværktøjer giver forholdet som et tal, for eksempel 4,6:1.' },
        { en: 'The ratio is calculated from the relative luminance of the two colours.', da: 'Forholdet beregnes ud fra de to farvers relative luminans.' },
        { en: 'Vision simulation exactly reproduces how another person sees the colours.', da: 'Synssimulering gengiver eksakt, hvordan en anden person ser farverne.' },
        { en: 'A trained eye can judge ratios precisely without a tool.', da: 'Et trænet øje kan bedømme forholdene præcist uden værktøj.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Some browser developer-tool colour pickers calculate the ratio from relative luminance; not every browser has one. Vision simulation is approximate, and judging by eye is not a measurement.',
        da: 'Nogle farvevælgere i browserens udviklerværktøjer beregner forholdet ud fra relativ luminans; ikke alle browsere har en sådan. Synssimulering er tilnærmelsesvis, og at bedømme med øjnene er ikke en måling.',
      },
    }),
  ],
};
