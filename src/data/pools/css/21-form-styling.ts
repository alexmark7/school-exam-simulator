import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.21-form-styling';
const b = poolBuilder('web1', noteId, ['web1.html-forms']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Fonts and sizing
    b.single({
      slug: 'label-for-id',
      section: 'Fonts and sizing',
      prompt: {
        en: 'The input\'s id is changed to "user-email", but the label keeps for="email". What happens?',
        da: 'Inputfeltets id ændres til "user-email", men labelen beholder for="email". Hvad sker der?',
      },
      code: '<div class="field">\n    <label for="email">Email</label>\n    <input type="email" id="user-email" name="email" autocomplete="email" required>\n</div>',
      language: 'html',
      options: [
        {
          en: 'The label is no longer programmatically tied to the input; CSS does not create that relationship.',
          da: 'Labelen er ikke længere koblet programmatisk til inputfeltet; CSS skaber ikke den relation.',
        },
        {
          en: 'Nothing changes, because CSS keeps them linked while both sit inside .field.',
          da: 'Intet ændres, fordi CSS holder dem sammen, mens begge ligger i .field.',
        },
        {
          en: 'The browser can no longer submit the form.',
          da: 'Browseren kan ikke længere sende formularen.',
        },
        {
          en: 'The browser updates the label\'s for automatically.',
          da: 'Browseren opdaterer labelens for automatisk.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The label\'s for must match the input\'s id; that relationship lives in the markup, and CSS cannot create it.',
        da: 'Labelens for skal svare til inputfeltets id; den relation ligger i markuppen, og CSS kan ikke skabe den.',
      },
    }),
    b.typed({
      slug: 'font-inherit',
      section: 'Fonts and sizing',
      prompt: {
        en: 'Complete the rule so every form control inherits the surrounding font. Write the declaration from the note.',
        da: 'Fuldfør reglen, så hver formularkontrol arver den omgivende skrift. Skriv erklæringen fra noten.',
      },
      code: 'input,\nbutton,\nselect,\ntextarea {\n    {{answer}}\n}',
      language: 'css',
      expected: 'font: inherit;',
      alternatives: ['font: inherit'],
      explanation: {
        en: 'Browser styles do not consistently make form controls inherit the surrounding font; font: inherit fixes that for input, button, select and textarea.',
        da: 'Browserens standardstile sørger ikke konsekvent for, at formularkontroller arver den omgivende skrift; font: inherit retter det for input, button, select og textarea.',
      },
    }),
    b.single({
      slug: 'border-box-missing',
      section: 'Fonts and sizing',
      prompt: {
        en: 'A text input with width: 100% and this styling overflows its container. Which declaration fixes it?',
        da: 'Et inputfelt med width: 100% og denne styling flyder ud over sin container. Hvilken erklæring retter det?',
      },
      code: '.field input {\n    width: 100%;\n    padding: 0.75rem;\n    border: 1px solid #64748b;\n}',
      language: 'css',
      options: [
        {
          en: 'box-sizing: border-box, so padding and border count inside the declared width.',
          da: 'box-sizing: border-box, så padding og border tælles med i den deklarerede bredde.',
        },
        {
          en: 'max-width: 100%, so the input can never be wider than its container.',
          da: 'max-width: 100%, så inputfeltet aldrig kan blive bredere end sin container.',
        },
        {
          en: 'display: block, so the input starts on its own line.',
          da: 'display: block, så inputfeltet starter på sin egen linje.',
        },
        {
          en: 'padding: 0, so padding no longer adds to the width.',
          da: 'padding: 0, så padding ikke længere lægges til bredden.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'box-sizing: border-box includes padding and border within the declared width; max-width still leaves padding and border outside that width, display only changes flow, and removing padding changes the design.',
        da: 'box-sizing: border-box tæller padding og border med i den deklarerede bredde; max-width lader stadig padding og border ligge uden for bredden, display ændrer kun flowet, og fjernes padding, ændres designet.',
      },
    }),
    b.single({
      slug: 'ios-zoom-16px',
      section: 'Fonts and sizing',
      prompt: {
        en: 'iPhone users report that the page zooms when they tap the email field. Which fix follows the note?',
        da: 'iPhone-brugere melder, at siden zoomer, når de trykker på e-mailfeltet. Hvilken løsning følger noten?',
      },
      options: [
        {
          en: 'Give inputs a computed font size of about 16 CSS pixels or more.',
          da: 'Giv inputfelterne en beregnet skriftstørrelse på omkring 16 CSS-pixel eller derover.',
        },
        {
          en: 'Set the input text to 14px; only very small text triggers the zoom.',
          da: 'Sæt inputteksten til 14px; kun meget lille tekst udløser zoomen.',
        },
        {
          en: 'Disable page zoom so the browser cannot zoom on focus.',
          da: 'Slå sidens zoom fra, så browseren ikke kan zoome ved fokus.',
        },
        {
          en: 'Rely on font: inherit; it always computes to 16px.',
          da: 'Stol på font: inherit; den beregner altid til 16px.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'On iOS Safari small input text can trigger zoom on focus; a computed size around 16 CSS pixels or more generally avoids it, and page zoom should stay available. 1rem reaches 16px only when the root is at least that size.',
        da: 'I iOS Safari kan lille inputtekst udløse zoom ved fokus; en beregnet størrelse på omkring 16 CSS-pixel eller derover undgår det som regel, og sidens zoom skal holdes tilgængelig. 1rem giver først 16px, når roden er mindst den størrelse.',
      },
    }),
    b.multi({
      slug: 'text-like-controls',
      section: 'Fonts and sizing',
      prompt: {
        en: 'A width: 100% rule should target text-like controls rather than every input. Which controls fit? Select all that apply.',
        da: 'En width: 100%-regel skal ramme tekstlignende kontroller frem for alle inputs. Hvilke kontroller passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Text inputs', da: 'Inputfelter til tekst' },
        { en: 'Textareas', da: 'Tekstområder' },
        { en: 'Checkboxes', da: 'Afkrydsningsfelter' },
        { en: 'Radio buttons', da: 'Radioknapper' },
        { en: 'Buttons', da: 'Knapper' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Checkboxes, radios and buttons have different sizing needs, so full-width rules should target text-like controls.',
        da: 'Afkrydsningsfelter, radioknapper og knapper har andre størrelsesbehov, så regler med fuld bredde skal ramme tekstlignende kontroller.',
      },
    }),

    // Focus indicators
    b.single({
      slug: 'outline-no-layout-space',
      section: 'Focus indicators',
      prompt: {
        en: 'Why use an outline for the focus indicator rather than changing the field\'s border?',
        da: 'Hvorfor bruge en outline som fokusindikator i stedet for at ændre feltets border?',
      },
      options: [
        {
          en: 'An outline does not take up layout space, so focus does not move adjacent fields.',
          da: 'En outline optager ikke layoutplads, så fokus flytter ikke de tilstødende felter.',
        },
        {
          en: 'An outline is announced by screen readers, while a border is purely visual.',
          da: 'En outline læses op af skærmlæsere, mens en border kun er visuel.',
        },
        {
          en: 'An outline automatically follows the border radius, while a border cannot.',
          da: 'En outline følger automatisk border-radius, mens en border ikke kan.',
        },
        {
          en: 'An outline is the only focus indicator browsers support.',
          da: 'En outline er den eneste fokusindikator, browsere understøtter.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An outline is drawn without taking layout space, so neighbouring fields stay where they are when focus moves.',
        da: 'En outline tegnes uden at optage layoutplads, så nabofelterne bliver stående, når fokus flytter sig.',
      },
    }),
    b.matrix({
      slug: 'focus-visible-true-false',
      section: 'Focus indicators',
      prompt: {
        en: 'Is each statement about :focus-visible true or false?',
        da: 'Er hvert udsagn om :focus-visible sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Keyboard focus usually needs a visible indicator.', da: 'Tastaturfokus behøver som regel en synlig indikator.' },
          0,
        ],
        [
          {
            en: 'A text input can match :focus-visible even after a pointer click.',
            da: 'Et inputfelt kan ramme :focus-visible også efter et klik med musen.',
          },
          0,
        ],
        [
          {
            en: 'Removing the outline on its own is a safe way to style focus.',
            da: 'At fjerne outline på egen hånd er en sikker måde at style fokus på.',
          },
          1,
        ],
        [
          {
            en: ':focus-visible matches when the browser determines a visible indicator is appropriate.',
            da: ':focus-visible rammer, når browseren vurderer, at en synlig indikator er passende.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Keyboard focus needs an indicator, text inputs may match after a pointer click, and a visible native indicator — or an adequate replacement — must stay rather than being removed on its own.',
        da: 'Tastaturfokus kræver en indikator, inputfelter kan ramme også efter museklik, og en synlig native indikator — eller en tilstrækkelig erstatning — skal blive, i stedet for at fjernes på egen hånd.',
      },
    }),
    b.typed({
      slug: 'focus-outline-declaration',
      section: 'Focus indicators',
      prompt: {
        en: 'Complete the rule so focused controls get the note\'s 3px blue outline, drawn without taking layout space.',
        da: 'Fuldfør reglen, så fokuserede kontroller får notens 3px blå outline, som tegnes uden at optage layoutplads.',
      },
      code: 'input:focus-visible,\nselect:focus-visible,\ntextarea:focus-visible,\nbutton:focus-visible {\n    {{answer}}\n}',
      language: 'css',
      expected: 'outline: 3px solid #1d4ed8;',
      alternatives: [
        'outline: 3px solid #1d4ed8',
        'outline: solid 3px #1d4ed8',
        'outline: solid #1d4ed8 3px;',
        'outline: #1d4ed8 solid 3px;',
        'outline: #1d4ed8 3px solid;',
        'outline: 3px #1d4ed8 solid;',
        'outline: 3px solid #1D4ED8;',
      ],
      explanation: {
        en: 'outline: 3px solid #1d4ed8 gives every control type one visible indicator; an outline is drawn without changing the layout.',
        da: 'outline: 3px solid #1d4ed8 giver alle kontroltyper én synlig indikator; en outline tegnes uden at ændre layoutet.',
      },
    }),

    // Validation states
    b.single({
      slug: 'css-selects-not-validates',
      section: 'Validation states',
      prompt: {
        en: 'The team styles input:invalid with a red border and expects users to know what went wrong. What is missing, according to the note?',
        da: 'Teamet styler input:invalid med en rød kant og regner med, at brugerne ved, hvad der gik galt. Hvad mangler ifølge noten?',
      },
      options: [
        {
          en: 'Error text, associated with the control, for example via aria-describedby.',
          da: 'Fejltekst, koblet til feltet, for eksempel via aria-describedby.',
        },
        {
          en: 'A green border for the valid fields, so both states are styled.',
          da: 'En grøn kant til de gyldige felter, så begge tilstande er stylet.',
        },
        {
          en: 'A placeholder that explains the expected format.',
          da: 'En placeholder, der forklarer det forventede format.',
        },
        {
          en: 'Removing the red border until the user submits.',
          da: 'At fjerne den røde kant, indtil brugeren sender.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'CSS selects the state; it does not validate or explain. Explain errors with text as well as colour, and associate the message with its control, for example through aria-describedby.',
        da: 'CSS vælger tilstanden; den hverken validerer eller forklarer. Forklar fejl med tekst ud over farven, og kob beskeden til feltet, for eksempel via aria-describedby.',
      },
    }),
    b.single({
      slug: 'invalid-matches-untouched',
      section: 'Validation states',
      prompt: {
        en: 'A required email field is still empty, and the user has not touched it yet. Which selector can already flag the field as invalid?',
        da: 'Et obligatorisk e-mailfelt er stadig tomt, og brugeren har ikke rørt det endnu. Hvilken selektor kan allerede markere feltet som ugyldigt?',
      },
      options: [
        { en: ':invalid', da: ':invalid' },
        { en: ':user-invalid', da: ':user-invalid' },
        { en: ':placeholder-shown', da: ':placeholder-shown' },
        { en: ':valid', da: ':valid' },
      ],
      answer: 0,
      explanation: {
        en: ':invalid can match an empty required field immediately; :user-invalid waits for an appropriate interaction or a submission attempt.',
        da: ':invalid kan ramme et tomt obligatorisk felt med det samme; :user-invalid venter på en passende interaktion eller et forsøg på at sende.',
      },
    }),
    b.single({
      slug: 'why-user-invalid',
      section: 'Validation states',
      prompt: {
        en: 'Why does the note prefer :user-invalid for error styling?',
        da: 'Hvorfor foretrækker noten :user-invalid til fejlstyling?',
      },
      options: [
        {
          en: 'It lets the browser delay error styling until an appropriate interaction or submission attempt.',
          da: 'Den lader browseren udskyde fejlstylingen, til en passende interaktion eller et forsøg på at sende.',
        },
        {
          en: 'It removes the error styling as soon as the field regains focus.',
          da: 'Den fjerner fejlstylingen, så snart feltet får fokus igen.',
        },
        {
          en: 'It validates the email format before the browser submits the form.',
          da: 'Den validerer e-mailformatet, før browseren sender formularen.',
        },
        {
          en: 'It guarantees feedback on every single keystroke.',
          da: 'Den garanterer feedback ved hvert enkelt tastetryk.',
        },
      ],
      answer: 0,
      explanation: {
        en: ':user-invalid delays the styling until the browser finds it appropriate; its timing is not a guarantee for every keystroke or focus event, and CSS never performs the validation itself.',
        da: ':user-invalid udskyder stylingen, til browseren finder det passende; tidspunktet er ingen garanti ved hvert tastetryk eller fokus, og CSS udfører aldrig selve valideringen.',
      },
    }),
    { ...b.typed({
      slug: 'placeholder-shown-selector',
      section: 'Validation states',
      prompt: {
        en: 'Complete the selector so the red border applies to invalid fields that are not showing their placeholder.',
        da: 'Fuldfør selektoren, så den røde kant rammer ugyldige felter, der ikke viser deres placeholder.',
      },
      code: 'input:not(:{{answer}}):invalid {\n    border-color: #b91c1c;\n}',
      language: 'css',
      expected: 'placeholder-shown',
      explanation: {
        en: 'The :placeholder-shown alternative marks invalid fields once they are no longer empty; it needs a placeholder and a control that supports it.',
        da: 'Alternativet :placeholder-shown markerer ugyldige felter, så snart de ikke længere er tomme; det kræver en placeholder og en kontrol, der understøtter det.',
      },
    }), retired: true },
    b.typed({
      slug: 'placeholder-shown-text-input',
      section: 'Validation states',
      prompt: {
        en: 'Complete the selector for text inputs with a placeholder. Apply the red border only when an input is invalid and its placeholder is hidden.',
        da: 'Fuldfør selektoren for tekstfelter med en placeholder. Vis kun den røde kant, når feltet er ugyldigt, og dets placeholder er skjult.',
      },
      code: 'input[placeholder]:not(:{{answer}}):invalid {\n    border-color: #b91c1c;\n}',
      language: 'css',
      expected: 'placeholder-shown',
      explanation: {
        en: 'input[placeholder] restricts the rule to fields that have a placeholder. :placeholder-shown matches while that placeholder is visible, so :not(:placeholder-shown) marks a field the user has changed; :invalid then adds the red border.',
        da: 'input[placeholder] begrænser reglen til felter, der har en placeholder. :placeholder-shown matcher, mens pladsholderen er synlig, så :not(:placeholder-shown) markerer et felt, som brugeren har ændret; :invalid tilføjer derefter den røde kant.',
      },
    }),
    b.multi({
      slug: 'placeholder-shown-caveats',
      section: 'Validation states',
      prompt: {
        en: 'Which caveats does the note give for the :placeholder-shown alternative? Select all that apply.',
        da: 'Hvilke forbehold nævner noten ved :placeholder-shown-alternativet? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'It requires a placeholder and a control that supports :placeholder-shown.',
          da: 'Den kræver en placeholder og en kontrol, der understøtter :placeholder-shown.',
        },
        {
          en: 'Editing and clearing a field can make it look untouched again.',
          da: 'Redigerer og tømmer man feltet, kan det se urørt ud igen.',
        },
        {
          en: 'A placeholder is not a replacement for a persistent label.',
          da: 'En placeholder er ikke en erstatning for en vedvarende label.',
        },
        {
          en: 'It has worked in every browser since CSS level 1.',
          da: 'Den har virket i alle browsere siden CSS level 1.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The alternative needs a placeholder and a supporting control, is not an interaction history, and a placeholder is not a label replacement.',
        da: 'Alternativet kræver en placeholder og en kontrol, der understøtter det, er ingen interaktionshistorik, og en placeholder erstatter ikke en label.',
      },
    }),

    // Grouping and responsive layout
    { ...b.bug({
      slug: 'hard-coded-column-line',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'The form starts in one column, and the address block should span the whole row. Instead it creates an unwanted extra column. Mark the line with the bug.',
        da: 'Formularen starter med én kolonne, og adresseblokken skal spænde over hele rækken. I stedet skaber den en uønsket ekstra kolonne. Markér linjen med fejlen.',
      },
      code: '.signup {\n    display: grid;\n    gap: 1rem;\n    width: min(100%, 40rem);\n}\n\n.signup .address {\n    grid-column: 1 / 3;\n}\n\n@media (min-width: 40rem) {\n    .signup {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n}',
      language: 'css',
      line: 8,
      explanation: {
        en: 'Hard-coding 1 / 3 assumes two columns; in the one-column layout it creates an unwanted implicit column. grid-column: 1 / -1 spans the explicit columns at either size.',
        da: 'En hårdkodet 1 / 3 antager to kolonner; i layoutet med én kolonne skaber den en uønsket implicit kolonne. grid-column: 1 / -1 spænder over de eksplicitte kolonner i begge størrelser.',
      },
    }), retired: true },
    b.bug({
      slug: 'hard-coded-column-span',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'The form starts in one column, and the address block should span the whole row. Instead it creates an unwanted extra column. Mark the line with the bug.',
        da: 'Formularen starter med én kolonne, og adresseblokken skal spænde over hele rækken. I stedet skaber den en uønsket ekstra kolonne. Markér linjen med fejlen.',
      },
      code: '.signup {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 1rem;\n    width: min(100%, 40rem);\n}\n\n.signup .address {\n    grid-column: 1 / 3;\n}\n\n@media (min-width: 40rem) {\n    .signup {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n}',
      language: 'css',
      line: 9,
      explanation: {
        en: 'The base grid explicitly defines one column, so 1 / 3 reaches beyond the last explicit line and creates an unwanted implicit column. Use 1 / -1 to span from the first to the last line of the explicit grid at both widths.',
        da: 'Grundgridet definerer eksplicit én kolonne, så 1 / 3 rækker ud over den sidste eksplicitte linje og skaber en uønsket implicit kolonne. Brug 1 / -1 til at spænde fra den første til den sidste linje i det eksplicitte grid ved begge bredder.',
      },
    }),
    b.tokens({
      slug: 'full-width-value',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'The grid explicitly defines one column at narrow widths and two at wider widths. Which value spans all its explicit columns at both widths?',
        da: 'Gridet definerer eksplicit én kolonne ved smalle bredder og to ved større bredder. Hvilken værdi spænder over alle de eksplicitte kolonner ved begge bredder?',
      },
      code: '.signup .full-width {\n    grid-column: {{answer}};\n}',
      language: 'css',
      tokens: ['1 / -1', '1 / 3', 'span 2', 'auto'],
      answers: { answer: 0 },
      explanation: {
        en: '1 / -1 spans from the first to the last explicit column in both layouts. 1 / 3 hard-codes two columns, span 2 would force an implicit column in the one-column layout, and auto normally spans one column.',
        da: '1 / -1 spænder fra første til sidste eksplicitte kolonne i begge layouts. 1 / 3 hårdkoder to kolonner, span 2 ville tvinge en implicit kolonne frem i layoutet med én kolonne, og auto spænder normalt over én kolonne.',
      },
    }),
    b.single({
      slug: 'fieldset-min-inline-size',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'Why does the note set min-inline-size: 0 on fieldset?',
        da: 'Hvorfor sætter noten min-inline-size: 0 på fieldset?',
      },
      options: [
        {
          en: 'The fieldset\'s usual minimum inline size can otherwise force long content beyond a flex or grid column.',
          da: 'Fieldsettets sædvanlige minimumsbredde kan ellers tvinge langt indhold ud over en flex- eller grid-kolonne.',
        },
        {
          en: 'It gives the fieldset a fixed width equal to its grid column.',
          da: 'Den giver fieldsettet en fast bredde svarende til dets grid-kolonne.',
        },
        {
          en: "It removes the fieldset's default margin and padding.",
          da: 'Den fjerner fieldsettets standardmargin og -padding.',
        },
        {
          en: 'It prevents the legend from wrapping onto two lines.',
          da: 'Den forhindrer, at legendteksten ombrydes til to linjer.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The fieldset\'s usual minimum inline size can otherwise force long content beyond a flex or grid column.',
        da: 'Fieldsettets sædvanlige minimumsbredde kan ellers tvinge langt indhold ud over en flex- eller grid-kolonne.',
      },
    }),
    b.single({
      slug: 'grow-vertically',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'The team locks the form into a fixed-height box so the instructions and error messages always fit. What does the note advise instead?',
        da: 'Teamet låser formularen i en boks med fast højde, så instruktioner og fejlbeskeder altid kan være der. Hvad råder noten til i stedet?',
      },
      options: [
        {
          en: 'Let the form grow vertically rather than trapping instructions and errors.',
          da: 'Lad formularen vokse lodret i stedet for at indespærre instruktioner og fejl.',
        },
        {
          en: 'Shrink the instructions with a smaller font size.',
          da: 'Formindsk instruktionerne med en mindre skriftstørrelse.',
        },
        {
          en: 'Show the errors only after the second failed attempt.',
          da: 'Vis fejlene først efter det andet mislykkede forsøg.',
        },
        {
          en: 'Set overflow: hidden so errors cannot expand the box.',
          da: 'Sæt overflow: hidden, så fejl ikke kan udvide boksen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Let the form grow vertically rather than trapping instructions and errors in a fixed-height box.',
        da: 'Lad formularen vokse lodret i stedet for at indespærre instruktioner og fejl i en boks med fast højde.',
      },
    }),
    b.single({
      slug: 'fieldset-legend-group',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'A form asks the user to choose a delivery speed with three radio buttons. The note says related controls belong together in a named group. Which pair of elements gives that group?',
        da: 'En formular beder brugeren vælge leveringshastighed med tre radioknapper. Noten siger, at relaterede kontroller hører sammen i en navngivet gruppe. Hvilket elementpar giver den gruppe?',
      },
      options: [
        {
          en: 'A fieldset with a legend.',
          da: 'Et fieldset med en legend.',
        },
        {
          en: 'A div with a class named group.',
          da: 'En div med en class, der hedder group.',
        },
        {
          en: 'A label with a for attribute.',
          da: 'En label med et for-attribut.',
        },
        {
          en: 'A p element in bold above the radios.',
          da: 'Et p-element i fed skrift over radioknapperne.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Related controls belong in a fieldset whose legend names the group. A class or a bold paragraph only looks like a heading, and a label names a single control.',
        da: 'Relaterede kontroller hører i et fieldset, hvis legend navngiver gruppen. En class eller et fedt afsnit ligner kun en overskrift, og en label navngiver en enkelt kontrol.',
      },
    }),

    // Checkboxes and radio buttons
    b.single({
      slug: 'accent-color-keeps-native',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'What does accent-color: #1d4ed8 do to a native checkbox?',
        da: 'Hvad gør accent-color: #1d4ed8 ved en native checkbox?',
      },
      options: [
        {
          en: 'It themes the control while its native keyboard and platform behaviour stays intact.',
          da: 'Den farver kontrollen, mens dens native tastatur- og platformsopførsel består.',
        },
        {
          en: 'It removes the native appearance, so every state needs replacement styling.',
          da: 'Den fjerner det native udseende, så alle tilstande behøver erstatningsstyling.',
        },
        {
          en: 'It removes the control from ordinary keyboard access.',
          da: 'Den fjerner kontrollen fra almindelig tastaturadgang.',
        },
        {
          en: 'It enlarges the control to a comfortable target size.',
          da: 'Den forstørrer kontrollen til en behagelig målstørrelse.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'accent-color themes supported native controls without replacing their keyboard and platform behaviour; appearance: none, display: none and a larger target size are different effects.',
        da: 'accent-color tematiserer understøttede native kontroller uden at erstatte deres tastatur- og platformsopførsel; appearance: none, display: none og en større målstørrelse er andre effekter.',
      },
    }),
    b.single({
      slug: 'target-size-44px',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'What does the note say about the 44 × 44 CSS pixel figure?',
        da: 'Hvad siger noten om tallet 44 × 44 CSS-pixel?',
      },
      options: [
        {
          en: 'It is a useful comfortable target size, not a universal requirement for the visible checkbox itself.',
          da: 'Det er en nyttig, behagelig målstørrelse, ikke et universelt krav til selve den synlige checkbox.',
        },
        {
          en: 'It is a browser requirement; smaller checkboxes stop working.',
          da: 'Det er et krav fra browseren; mindre checkboxes holder op med at virke.',
        },
        {
          en: 'It applies to the visible checkbox only and never to the clickable area.',
          da: 'Det gælder kun den synlige checkbox og aldrig det klikbare område.',
        },
        {
          en: 'It is what iOS Safari needs to avoid zooming on focus.',
          da: 'Det er, hvad iOS Safari behøver for ikke at zoome ved fokus.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The associated label increases the clickable area; roughly 44 × 44 CSS pixels is a useful comfortable target, not a universal requirement for the visible checkbox.',
        da: 'Den tilknyttede label forøger det klikbare område; omkring 44 × 44 CSS-pixel er et nyttigt, behageligt mål, ikke et universelt krav til den synlige checkbox.',
      },
    }),
    b.single({
      slug: 'appearance-none-replacement',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'The team sets appearance: none on their checkboxes to draw their own. What follows from that, according to the note?',
        da: 'Teamet sætter appearance: none på deres checkboxes for at tegne dem selv. Hvad følger af det ifølge noten?',
      },
      options: [
        {
          en: 'They must supply replacement styling for all relevant states of the control.',
          da: 'De må selv levere erstatningsstyling til alle relevante tilstande af kontrollen.',
        },
        {
          en: 'Nothing; the browser keeps drawing the native box.',
          da: 'Intet; browseren tegner stadig den native boks.',
        },
        {
          en: 'They must rebuild the checkbox in JavaScript for it to work.',
          da: 'De skal bygge checkboxen om i JavaScript, før den virker.',
        },
        {
          en: 'They must hide the input with display: none so only the new look shows.',
          da: 'De skal skjule inputtet med display: none, så kun det nye udseende vises.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'appearance: none removes the native appearance and requires replacement styling for all relevant states.',
        da: 'appearance: none fjerner det native udseende og kræver erstatningsstyling for alle relevante tilstande.',
      },
    }),
    b.single({
      slug: 'display-none-keyboard',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'Why does the note warn against hiding the real checkbox input with display: none?',
        da: 'Hvorfor advarer noten mod at skjule selve checkbox-inputtet med display: none?',
      },
      options: [
        {
          en: 'It removes the input from ordinary keyboard access; a custom treatment must keep the semantics and a visible focus indication.',
          da: 'Det fjerner inputtet fra almindelig tastaturadgang; en egen visuel løsning skal bevare semantikken og en synlig fokusindikering.',
        },
        {
          en: 'It breaks accent-color, which needs a visible input.',
          da: 'Det ødelægger accent-color, som behøver et synligt input.',
        },
        {
          en: 'It makes the label\'s text unclickable.',
          da: 'Det gør labelens tekst ikke-klikbar.',
        },
        {
          en: 'It stops the form from submitting that field.',
          da: 'Det forhindrer formularen i at sende feltet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Hiding with display: none removes the control from ordinary keyboard access, so a custom visual treatment must retain the control\'s semantics and a visible focus indication.',
        da: 'Skjules kontrollen med display: none, forsvinder den fra almindelig tastaturadgang, så en egen visuel løsning skal bevare kontrollens semantik og en synlig fokusindikering.',
      },
    }),
    b.match({
      slug: 'declaration-effects',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'Match each declaration or markup to its effect.',
        da: 'Match hvert kodefragment med sin effekt.',
      },
      pairs: [
        [
          { code: 'accent-color: #1d4ed8;' },
          { en: 'Themes the native control without changing its behaviour', da: 'Tematiserer den native kontrol uden at ændre dens opførsel' },
        ],
        [
          { code: 'appearance: none;' },
          { en: 'Removes the native look; every state needs replacement styling', da: 'Fjerner det native udseende; alle tilstande behøver erstatningsstyling' },
        ],
        [
          { code: 'display: none;' },
          { en: 'Removes the control from ordinary keyboard access', da: 'Fjerner kontrollen fra almindelig tastaturadgang' },
        ],
        [
          { code: '<label><input type="checkbox"> Send me updates</label>' },
          { en: 'Wraps the input so the clickable area grows', da: 'Pakker inputtet ind, så det klikbare område vokser' },
        ],
      ],
      explanation: {
        en: 'accent-color themes the control, appearance: none removes the native look, display: none removes keyboard access, and a wrapping label enlarges the clickable area.',
        da: 'accent-color tematiserer kontrollen, appearance: none fjerner det native udseende, display: none fjerner tastaturadgangen, og en indpakket label forstørrer det klikbare område.',
      },
    }),

    // Text-edge alignment
    b.single({
      slug: 'text-box-trim-effect',
      section: 'Text-edge alignment',
      prompt: {
        en: 'What does text-box-trim: trim-both with text-box-edge: cap alphabetic do to a label?',
        da: 'Hvad gør text-box-trim: trim-both med text-box-edge: cap alphabetic ved en label?',
      },
      options: [
        {
          en: 'It trims the font-box space above and below, using the capital-height edge and the alphabetic baseline.',
          da: 'Den beskærer fontboksens mellemrum over og under, med versalhøjdens kant og den alfabetiske grundlinje.',
        },
        {
          en: 'It trims only the space above the label, down to the x-height.',
          da: 'Den beskærer kun mellemrummet over labelen, ned til x-højden.',
        },
        {
          en: 'It adds extra space so accents are never clipped.',
          da: 'Den tilføjer ekstra mellemrum, så accenttegn aldrig klippes.',
        },
        {
          en: 'It changes the label\'s font size to the cap height.',
          da: 'Den ændrer labelens skriftstørrelse til versalhøjden.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'trim-both trims the font-box space on both edges, and cap alphabetic uses the capital-height edge and the alphabetic baseline.',
        da: 'trim-both beskærer fontboksens mellemrum i begge kanter, og cap alphabetic bruger versalhøjdens kant og den alfabetiske grundlinje.',
      },
    }),
    b.matrix({
      slug: 'text-box-true-false',
      section: 'Text-edge alignment',
      prompt: {
        en: 'Is each statement about the text-box declarations true or false?',
        da: 'Er hvert udsagn om text-box-erklæringerne sandt eller falsk?',
      },
      rows: [
        [
          { en: 'The text-box declarations are an optional visual enhancement.', da: 'Text-box-erklæringerne er en valgfri visuel forbedring.' },
          0,
        ],
        [
          {
            en: 'Labels must remain readable in browsers that ignore these declarations.',
            da: 'Labels skal forblive læsbare i browsere, der ignorerer disse erklæringer.',
          },
          0,
        ],
        [
          {
            en: 'cap alphabetic uses the x-height edge and the descender line.',
            da: 'cap alphabetic bruger x-højdens kant og underlængdelinjen.',
          },
          1,
        ],
        [
          {
            en: 'Trimming guarantees correct alignment for every writing system.',
            da: 'Beskæringen garanterer korrekt justering for hvert skriftsystem.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'cap alphabetic uses the capital-height edge and the alphabetic baseline, and the enhancement must keep labels readable with accents and other writing systems.',
        da: 'cap alphabetic bruger versalhøjdens kant og den alfabetiske grundlinje, og forbedringen skal holde labels læsbare med accenttegn og andre skriftsystemer.',
      },
    }),
  ],
};
