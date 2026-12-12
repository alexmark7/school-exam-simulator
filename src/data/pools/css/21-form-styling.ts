import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });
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
        en: 'Browser styles do not consistently make form controls inherit the surrounding font; `font: inherit` fixes that for input, button, select and textarea.',
        da: 'Browserens standardstile sørger ikke konsekvent for, at formularkontroller arver den omgivende skrift; `font: inherit` retter det for input, button, select og textarea.',
      },
    }),
    b.single({
      slug: 'border-box-missing',
      section: 'Fonts and sizing',
      prompt: {
        en: 'A text input with `width: 100%` and this styling overflows its container. Which declaration fixes it?',
        da: 'Et inputfelt med `width: 100%` og denne styling flyder ud over sin container. Hvilken erklæring retter det?',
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
        en: '`box-sizing: border-box` includes padding and border within the declared width; `max-width` still leaves padding and border outside that width, `display` only changes flow, and removing `padding` changes the design.',
        da: '`box-sizing: border-box` tæller padding og border med i den deklarerede bredde; `max-width` lader stadig padding og border ligge uden for bredden, `display` ændrer kun flowet, og fjernes `padding`, ændres designet.',
      },
    }),
    b.single({
      slug: 'ios-zoom-16px',
      section: 'Fonts and sizing',
      prompt: {
        en: 'iPhone users report that the page zooms when they tap the email field. The input text is 14px. Which change avoids the zoom while keeping page zoom available?',
        da: 'iPhone-brugere melder, at siden zoomer, når de trykker på e-mailfeltet. Inputteksten er 14px. Hvilken ændring undgår zoomen, mens sidens zoom forbliver tilgængelig?',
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
        en: 'iOS Safari can zoom on focus when the computed input font size is below about 16px. Raise the input’s computed size to about 16px or more; do not disable page zoom. `font: inherit` reaches 16px only if the inherited size does.',
        da: 'iOS Safari kan zoome ved fokus, når inputfeltets beregnede skriftstørrelse er under cirka 16px. Hæv feltets beregnede størrelse til cirka 16px eller mere; slå ikke sidens zoom fra. `font: inherit` giver kun 16px, hvis den arvede størrelse gør det.',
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
        en: 'A focused input grows its border from 1px to 3px, and the fields below jump down. Why is an outline a better focus indicator than changing the border?',
        da: 'Et fokuseret input ændrer sin border fra 1px til 3px, og felterne nedenunder rykker ned. Hvorfor er en outline en bedre fokusindikator end at ændre border?',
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
        en: 'An outline is painted without taking layout space, so neighbouring fields stay put when focus moves. A thicker border changes the box’s size unless the layout compensates for it.',
        da: 'En outline males uden at optage layoutplads, så nabofelterne bliver stående, når fokus flytter sig. En tykkere border ændrer boksens størrelse, medmindre layoutet kompenserer for det.',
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
        en: 'A team styles input:invalid with a red border and expects users to know what went wrong. What is missing?',
        da: 'Et team styler input:invalid med en rød kant og regner med, at brugerne ved, hvad der gik galt. Hvad mangler?',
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
        en: 'CSS selects the invalid state; it does not validate or explain. Add error text associated with the control, for example through aria-describedby, and do not rely on colour alone.',
        da: 'CSS vælger den ugyldige tilstand; den validerer eller forklarer ikke. Tilføj fejltekst, der er koblet til feltet, for eksempel via aria-describedby, og stol ikke kun på farven.',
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
        en: 'A team wants error styling only after the user has interacted with a field or tried to submit. Why is :user-invalid a better choice than :invalid?',
        da: 'Et team vil først vise fejlstyling, efter at brugeren har interageret med feltet eller forsøgt at sende. Hvorfor er :user-invalid et bedre valg end :invalid?',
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
        en: ':invalid can match an empty required field immediately. :user-invalid lets the browser delay the styling until an appropriate interaction or submission attempt; it does not guarantee feedback on every keystroke, and CSS never performs the validation itself.',
        da: ':invalid kan ramme et tomt obligatorisk felt med det samme. :user-invalid lader browseren udskyde stylingen, til en passende interaktion eller et forsøg på at sende; det garanterer ikke feedback ved hvert tastetryk, og CSS udfører aldrig selve valideringen.',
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
        en: '`input[placeholder]` restricts the rule to fields that have a placeholder. :placeholder-shown matches while that placeholder is visible, so :not(:placeholder-shown) marks a field the user has changed; :invalid then adds the red border.',
        da: '`input[placeholder]` begrænser reglen til felter, der har en placeholder. :placeholder-shown matcher, mens pladsholderen er synlig, så :not(:placeholder-shown) markerer et felt, som brugeren har ændret; :invalid tilføjer derefter den røde kant.',
      },
    }),
    b.multi({
      slug: 'placeholder-shown-caveats',
      section: 'Validation states',
      prompt: {
        en: 'A team considers input:not(:placeholder-shown):invalid as an alternative error style. Which caveats apply? Select all that apply.',
        da: 'Et team overvejer input:not(:placeholder-shown):invalid som en alternativ fejlstil. Hvilke forbehold gælder? Vælg alle, der passer.',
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
        en: 'The selector needs a placeholder and a control that supports :placeholder-shown. It is not an interaction history: clearing the field can make it look untouched again. A placeholder is also not a replacement for a persistent label.',
        da: 'Selektoren kræver en placeholder og en kontrol, der understøtter :placeholder-shown. Den er ingen interaktionshistorik: tømmer man feltet, kan det se urørt ud igen. En placeholder erstatter heller ikke en vedvarende label.',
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
    retire(b.tokens({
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
    })),
    b.tokens({
      slug: 'full-width-value-v2',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'The form grid has one explicit column on narrow screens and two at 40rem and wider. Which grid-column value spans all explicit columns at both widths?',
        da: 'Formulargridet har én eksplicit kolonne på smalle skærme og to ved 40rem og derover. Hvilken grid-column-værdi spænder over alle eksplicitte kolonner ved begge bredder?',
      },
      code: '.signup {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 1rem;\n}\n\n.signup .full-width {\n  grid-column: {{answer}};\n}\n\n@media (min-width: 40rem) {\n  .signup {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}',
      language: 'css',
      tokens: ['1 / -1', '1 / 3', 'span 2', 'auto'],
      answers: { answer: 0 },
      explanation: {
        en: '1 / -1 spans from the first to the last explicit column line in both layouts. 1 / 3 hard-codes two columns, span 2 forces an implicit column in the one-column layout, and auto normally spans one column.',
        da: '1 / -1 spænder fra første til sidste eksplicitte kolonnelinje i begge layouts. 1 / 3 hårdkoder to kolonner, span 2 tvinger en implicit kolonne frem i layoutet med én kolonne, og auto spænder normalt over én kolonne.',
      },
    }),
    retire(b.single({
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
    })),
    b.single({
      slug: 'fieldset-min-inline-size-v2',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'A two-column signup grid contains a fieldset with a long unbreakable value. The fieldset refuses to shrink and pushes past its grid column. Which declaration fixes the cause?',
        da: 'Et tospaltet tilmeldingsgrid indeholder et fieldset med en lang ubrydelig værdi. Fieldsettet nægter at skrumpe og skubber ud over sin grid-kolonne. Hvilken deklaration retter årsagen?',
      },
      code: '<div class="signup">\n  <fieldset>\n    <legend>Contact</legend>\n    <p>aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>\n  </fieldset>\n</div>\n\n<style>\n.signup {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n\nfieldset {\n  border: 1px solid #64748b;\n  padding: 1rem;\n}\n</style>',
      language: 'html',
      options: [
        {
          en: 'min-inline-size: 0 on the fieldset',
          da: 'min-inline-size: 0 på fieldsettet',
        },
        {
          en: 'width: 100% on the fieldset',
          da: 'width: 100% på fieldsettet',
        },
        {
          en: 'overflow: hidden on .signup',
          da: 'overflow: hidden på .signup',
        },
        {
          en: 'display: block on the fieldset',
          da: 'display: block på fieldsettet',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A fieldset’s automatic minimum inline size is content-based, so a long unbreakable value can keep it wider than its grid column. `min-inline-size: 0` lets it shrink to the column; `width: 100%` does not override the minimum, `overflow: hidden` only hides the result, and `display` does not change the minimum.',
        da: 'Et fieldsets automatiske minimumsbredde er indholdsbaseret, så en lang ubrydelig værdi kan holde det bredere end sin grid-kolonne. `min-inline-size: 0` lader det skrumpe til kolonnen; `width: 100%` tilsidesætter ikke minimummet, `overflow: hidden` skjuler kun resultatet, og `display` ændrer ikke minimummet.',
      },
    }),
    retire(b.single({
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
    })),
    b.single({
      slug: 'grow-vertically-v2',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'A form panel has a fixed height and `overflow: hidden` so it always fits the page. On a narrow screen the error message is cut off. Which change fixes the cause?',
        da: 'Et formularpanel har fast højde og `overflow: hidden`, så det altid passer på siden. På en smal skærm bliver fejlmeddelelsen skåret af. Hvilken ændring retter årsagen?',
      },
      code: '.panel {\n  height: 12rem;\n  overflow: hidden;\n}',
      language: 'css',
      options: [
        {
          en: 'Remove the fixed height and let the panel grow vertically.',
          da: 'Fjern den faste højde, og lad panelet vokse lodret.',
        },
        {
          en: 'Reduce the font size until the error fits.',
          da: 'Skru skriftstørrelsen ned, indtil fejlen passer.',
        },
        {
          en: 'Show errors only after a second failed submit.',
          da: 'Vis først fejl efter et andet mislykket forsøg på at sende.',
        },
        {
          en: 'Keep the height and add overflow-y: auto.',
          da: 'Behold højden, og tilføj overflow-y: auto.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The fixed height traps dynamic instructions and errors. Letting the panel grow vertically keeps the content visible and avoids hiding it. A smaller font or delayed errors hides information; a scrollbar may make content reachable but does not remove the fixed-height cause.',
        da: 'Den faste højde indespærrer dynamiske instruktioner og fejl. At lade panelet vokse lodret holder indholdet synligt og undgår at skjule det. Mindre skrift eller forsinkede fejl skjuler information; en scrollbar kan gøre indholdet tilgængeligt, men fjerner ikke årsagen med fast højde.',
      },
    }),
    b.single({
      slug: 'fieldset-legend-group',
      section: 'Grouping and responsive layout',
      prompt: {
        en: 'A form asks the user to choose a delivery speed with three radio buttons. Which markup gives the group a programmatic name?',
        da: 'En formular beder brugeren vælge leveringshastighed med tre radioknapper. Hvilken markup giver gruppen et programmatisk navn?',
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
        en: 'Related controls belong in a fieldset whose legend names the group. A class or bold paragraph only looks like a heading, and a label names one control rather than the group.',
        da: 'Relaterede kontroller hører i et fieldset, hvis legend navngiver gruppen. En class eller et fedt afsnit ligner kun en overskrift, og en label navngiver én kontrol i stedet for gruppen.',
      },
    }),

    // Checkboxes and radio buttons
    b.single({
      slug: 'accent-color-keeps-native',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'A team adds `accent-color: #1d4ed8` to native checkboxes. What happens to the controls?',
        da: 'Et team tilføjer `accent-color: #1d4ed8` til native checkboxes. Hvad sker der med kontrollerne?',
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
        en: '`accent-color` themes supported native controls while their keyboard and platform behaviour stays intact. It does not remove the native appearance or enlarge the target; those require different properties.',
        da: '`accent-color` farver understøttede native kontroller, mens deres tastatur- og platformsopførsel bevares. Den fjerner ikke det native udseende eller forstørrer målet; det kræver andre egenskaber.',
      },
    }),
    retire(b.single({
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
    })),
    b.single({
      slug: 'checkbox-label-hit-area-v2',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'The visible checkbox must stay 16 × 16 CSS pixels. The team wants a comfortable touch target without replacing the native control. Which change best increases the clickable area?',
        da: 'Den synlige checkbox skal forblive 16 × 16 CSS-pixel. Teamet vil have et behageligt berøringsmål uden at erstatte den native kontrol. Hvilken ændring forstørrer det klikbare område bedst?',
      },
      code: '<label class="choice">\n  <input type="checkbox" name="updates">\n  Send me updates\n</label>\n\n<style>\n.choice {\n  display: flex;\n  align-items: baseline;\n  gap: 0.5ch;\n}\n\n.choice input {\n  width: 16px;\n  height: 16px;\n  accent-color: #1d4ed8;\n}\n</style>',
      language: 'html',
      options: [
        {
          en: 'Add vertical padding to .choice and keep the input inside the label.',
          da: 'Tilføj lodret padding til .choice, og behold inputtet inde i labelen.',
        },
        {
          en: 'Set the input to width: 44px; height: 44px.',
          da: 'Sæt inputtet til width: 44px; height: 44px.',
        },
        {
          en: 'Set the input to display: none and draw a box with ::before.',
          da: 'Sæt inputtet til display: none, og tegn en boks med ::before.',
        },
        {
          en: 'Set pointer-events: none on the label.',
          da: 'Sæt pointer-events: none på labelen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The associated label is part of the checkbox’s activation area. Padding on the label enlarges that area while the native input stays 16px and keeps its keyboard and platform behaviour. Enlarging the input changes the visible box; `display: none` removes keyboard access; `pointer-events: none` disables the label.',
        da: 'Den tilknyttede label er en del af checkboxens aktiveringsområde. Padding på labelen forstørrer dette område, mens det native input forbliver 16px og beholder sin tastatur- og platformsopførsel. At gøre inputtet større ændrer den synlige boks; `display: none` fjerner tastaturadgang; `pointer-events: none` deaktiverer labelen.',
      },
    }),
    b.single({
      slug: 'appearance-none-replacement',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'A team sets `appearance: none` on its checkboxes so it can draw its own box. What must the team supply?',
        da: 'Et team sætter `appearance: none` på sine checkboxes for selv at tegne boksen. Hvad skal teamet selv levere?',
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
        en: '`appearance: none` removes the native appearance, so the team must supply replacement styling for all relevant states, including focus, checked, disabled and error. The native look does not remain.',
        da: '`appearance: none` fjerner det native udseende, så teamet selv skal levere erstatningsstyling til alle relevante tilstande, herunder fokus, afkrydset, deaktiveret og fejl. Det native udseende forsvinder.',
      },
    }),
    b.single({
      slug: 'display-none-keyboard',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'A team hides the real checkbox input with `display: none` and draws a custom box. Why is that risky?',
        da: 'Et team skjuler det rigtige checkbox-input med `display: none` og tegner en egen boks. Hvorfor er det risikabelt?',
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
        en: '`display: none` removes the input from ordinary keyboard access. A custom treatment must keep the input’s semantics and a visible focus indication; it should not simply hide the control.',
        da: '`display: none` fjerner inputtet fra almindelig tastaturadgang. En egen visuel løsning skal bevare inputtets semantik og en synlig fokusindikering; den bør ikke bare skjule kontrollen.',
      },
    }),
    retire(b.match({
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
    })),

    // Text-edge alignment
    retire(b.single({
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
    })),
    b.single({
      slug: 'text-box-trim-effect-v2',
      section: 'Text-edge alignment',
      prompt: {
        en: 'A label uses the rule shown as an optional enhancement. What does the rule change about the label’s box?',
        da: 'En label bruger reglen nedenfor som en valgfri forbedring. Hvad ændrer reglen ved labelens boks?',
      },
      code: '@supports (text-box-trim: trim-both) {\n  .field label {\n    text-box-trim: trim-both;\n    text-box-edge: cap alphabetic;\n  }\n}',
      language: 'css',
      options: [
        {
          en: 'It trims the font-box space above and below, using the capital-height edge and the alphabetic baseline.',
          da: 'Den beskærer fontboksens mellemrum over og under med versalhøjdens kant og den alfabetiske grundlinje.',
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
          en: 'It changes the label’s font size to the cap height.',
          da: 'Den ændrer labelens skriftstørrelse til versalhøjden.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'trim-both trims the font-box space on both edges, and cap alphabetic uses the capital-height edge and the alphabetic baseline. The @supports rule keeps the enhancement optional and does not change the font size.',
        da: 'trim-both beskærer fontboksens mellemrum i begge kanter, og cap alphabetic bruger versalhøjdens kant og den alfabetiske grundlinje. @supports-reglen holder forbedringen valgfri og ændrer ikke skriftstørrelsen.',
      },
    }),
    retire(b.matrix({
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
    })),
    b.multi({
      slug: 'text-box-true-false-v2',
      section: 'Text-edge alignment',
      prompt: {
        en: 'A team adds the rule shown as an optional text-edge enhancement. Which statements are true? Select all that apply.',
        da: 'Et team tilføjer reglen nedenfor som en valgfri forbedring af tekstkanten. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: '@supports (text-box-trim: trim-both) {\n  .field label {\n    text-box-trim: trim-both;\n    text-box-edge: cap alphabetic;\n  }\n}',
      language: 'css',
      options: [
        { en: 'The text-box declarations are an optional visual enhancement.', da: 'Text-box-erklæringerne er en valgfri visuel forbedring.' },
        {
          en: 'Labels must remain readable in browsers that ignore these declarations.',
          da: 'Labels skal forblive læsbare i browsere, der ignorerer disse erklæringer.',
        },
        {
          en: 'cap alphabetic uses the x-height edge and the descender line.',
          da: 'cap alphabetic bruger x-højdens kant og underlængdelinjen.',
        },
        {
          en: 'Trimming guarantees correct alignment for every writing system.',
          da: 'Beskæringen garanterer korrekt justering for hvert skriftsystem.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'cap alphabetic uses the capital-height edge and the alphabetic baseline, and the enhancement must keep labels readable with accents and other writing systems. The @supports rule makes the enhancement conditional.',
        da: 'cap alphabetic bruger versalhøjdens kant og den alfabetiske grundlinje, og forbedringen skal holde labels læsbare med accenttegn og andre skriftsystemer. @supports-reglen gør forbedringen betinget.',
      },
    }),
  ],
};
