import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.18-form-controls';
const b = poolBuilder('web1', noteId, ['web1.html-forms']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Input types
    b.single({
      slug: 'default-input-type',
      section: 'Input types',
      prompt: {
        en: 'An input is written as `<input id="nickname" name="nickname">` with no type attribute. How does the browser treat it?',
        da: 'Et input er skrevet som `<input id="nickname" name="nickname">` uden type-attribut. Hvordan behandler browseren det?',
      },
      options: [
        { en: 'As a single-line text field, because type defaults to text.', da: 'Som et enkeltlinjet tekstfelt, fordi type som standard er text.' },
        { en: 'As a checkbox, because no type means a choice.', da: 'Som en checkbox, fordi ingen type betyder et valg.' },
        { en: 'As a submit button, because every input can submit.', da: 'Som en submit-knap, fordi ethvert input kan indsende.' },
        { en: 'The input is ignored until a type is added.', da: 'Inputtet ignoreres, indtil der tilføjes en type.' },
      ],
      answer: 0,
      explanation: {
        en: 'The type attribute defaults to text. A missing type therefore gives a normal single-line text field, not a checkbox or button.',
        da: 'Type-attributten har som standard værdien text. En manglende type giver derfor et almindeligt enkeltlinjet tekstfelt, ikke en checkbox eller knap.',
      },
    }),
    b.single({
      slug: 'telephone-not-number',
      section: 'Input types',
      prompt: {
        en: 'A form asks for a phone number and needs to preserve any leading zeros. Which input type fits best?',
        da: 'En formular beder om et telefonnummer og skal bevare eventuelle indledende nuller. Hvilken input-type passer bedst?',
      },
      options: [
        { en: 'tel, possibly with inputmode="numeric"', da: 'tel, eventuelt med inputmode="numeric"' },
        { en: 'number, because a phone number is numeric', da: 'number, fordi et telefonnummer er numerisk' },
        { en: 'range, because it limits the possible values', da: 'range, fordi den begrænser de mulige værdier' },
        { en: 'date, because the number has a fixed format', da: 'date, fordi nummeret har et fast format' },
      ],
      answer: 0,
      explanation: {
        en: 'A phone number is an identifier, not a quantity. tel keeps leading zeros, and inputmode="numeric" can suggest a numeric keyboard. number would treat it as a quantity and has no phone-format validation anyway.',
        da: 'Et telefonnummer er en identifikator, ikke en mængde. tel bevarer indledende nuller, og inputmode="numeric" kan foreslå et numerisk tastatur. number ville behandle det som en mængde og har i øvrigt ingen validering af telefonformat.',
      },
    }),
    b.single({
      slug: 'password-not-encrypted',
      section: 'Input types',
      prompt: {
        en: 'A form uses `<input type="password" name="secret">`. What does the type actually do?',
        da: 'En formular bruger `<input type="password" name="secret">`. Hvad gør typen egentlig?',
      },
      options: [
        { en: 'It masks the characters on screen; it does not encrypt the data.', da: 'Den maskerer tegnene på skærmen; den krypterer ikke dataene.' },
        { en: 'It encrypts the value before it is submitted.', da: 'Den krypterer værdien, før den indsendes.' },
        { en: 'It stops the browser from storing the value.', da: 'Den forhindrer browseren i at gemme værdien.' },
        { en: 'It hides the field from the page’s HTML.', da: 'Den skjuler feltet fra sidens HTML.' },
      ],
      answer: 0,
      explanation: {
        en: 'type="password" only masks the typed characters. Encryption depends on the connection and the server, not on the input type, and the value is still submitted.',
        da: 'type="password" maskerer kun de indtastede tegn. Kryptering afhænger af forbindelsen og serveren, ikke af input-typen, og værdien indsendes stadig.',
      },
    }),
    b.single({
      slug: 'date-value-format',
      section: 'Input types',
      prompt: {
        en: 'A Danish date input displays 02-12-2026. What does its `value` contain?',
        da: 'Et dansk date-input viser 02-12-2026. Hvad indeholder dets `value`?',
      },
      options: [
        { en: 'YYYY-MM-DD, such as 2026-12-02', da: 'YYYY-MM-DD, for eksempel 2026-12-02' },
        { en: 'The same localised text that is displayed', da: 'Den samme lokaliserede tekst, som vises' },
        { en: 'A Unix timestamp in milliseconds', da: 'Et Unix-tidsstempel i millisekunder' },
        { en: 'DD/MM/YYYY, such as 02/12/2026', da: 'DD/MM/YYYY, for eksempel 02/12/2026' },
      ],
      answer: 0,
      explanation: {
        en: 'In the Danish display, 02-12-2026 is 2 December 2026. The field value is still `2026-12-02`; read `input.value` rather than the displayed date. A blank field has an empty value.',
        da: 'I den danske visning er 02-12-2026 den 2. december 2026. Feltets værdi er stadig `2026-12-02`; læs `input.value` i stedet for den viste dato. Et tomt felt har en tom værdi.',
      },
    }),
    { ...b.matrix({
      slug: 'input-type-checks',
      section: 'Input types',
      prompt: {
        en: 'Does the browser apply the stated check to each input type?',
        da: 'Anvender browseren den angivne kontrol på hver input-type?',
      },
      rows: [
        [{ en: 'email performs a basic email-format check.', da: 'email udfører en grundlæggende kontrol af e-mailformatet.' }, 0],
        [{ en: 'tel performs a built-in phone-format check.', da: 'tel udfører en indbygget kontrol af telefonformatet.' }, 1],
        [{ en: 'url performs a basic check for an absolute URL.', da: 'url udfører en grundlæggende kontrol for en absolut URL.' }, 0],
        [{ en: 'number supports min, max and step.', da: 'number understøtter min, max og step.' }, 0],
        [{ en: 'inputmode="numeric" validates that the value is numeric.', da: 'inputmode="numeric" validerer, at værdien er numerisk.' }, 1],
      ],
      columns: [
        { en: 'Yes', da: 'Ja' },
        { en: 'No', da: 'Nej' },
      ],
      explanation: {
        en: 'email and url have basic format checks, and number supports min, max and step. tel has no built-in phone-format validation, and inputmode only suggests a keyboard; it does not validate.',
        da: 'email og url har grundlæggende formatkontroller, og number understøtter min, max og step. tel har ingen indbygget validering af telefonformat, og inputmode foreslår kun et tastatur; det validerer ikke.',
      },
    }), retired: true },
    b.matrix({
      slug: 'input-type-checks.v2',
      section: 'Input types',
      prompt: {
        en: 'A form uses `<input type="email">`, `<input type="tel">`, `<input type="url">`, `<input type="number" min="1" max="10">` and `<input inputmode="numeric">`. Does the browser apply each stated check?',
        da: 'En formular bruger `<input type="email">`, `<input type="tel">`, `<input type="url">`, `<input type="number" min="1" max="10">` og `<input inputmode="numeric">`. Anvender browseren hver angivet kontrol?',
      },
      rows: [
        [{ en: 'The email input performs a basic email-format check.', da: 'Email-inputtet udfører en grundlæggende kontrol af e-mailformatet.' }, 0],
        [{ en: 'The tel input performs a built-in phone-format check.', da: 'Tel-inputtet udfører en indbygget kontrol af telefonformatet.' }, 1],
        [{ en: 'The url input performs a basic check for an absolute URL.', da: 'Url-inputtet udfører en grundlæggende kontrol for en absolut URL.' }, 0],
        [{ en: 'The number input supports min, max and step.', da: 'Number-inputtet understøtter min, max og step.' }, 0],
        [{ en: 'inputmode="numeric" validates that the value is numeric.', da: 'inputmode="numeric" validerer, at værdien er numerisk.' }, 1],
      ],
      columns: [
        { en: 'Yes', da: 'Ja' },
        { en: 'No', da: 'Nej' },
      ],
      explanation: {
        en: 'The email and url inputs have basic format checks, and the number input supports min, max and step. The tel input has no built-in phone-format check, and inputmode only suggests a keyboard; it does not validate.',
        da: 'Email- og url-inputtene har grundlæggende formatkontroller, og number-inputtet understøtter min, max og step. Tel-inputtet har ingen indbygget kontrol af telefonformat, og inputmode foreslår kun et tastatur; det validerer ikke.',
      },
    }),
    b.match({
      slug: 'input-types-and-jobs',
      section: 'Input types',
      prompt: {
        en: 'Match each input type to what it is for.',
        da: 'Match hver input-type med det, den er beregnet til.',
      },
      pairs: [
        [{ code: 'type="search"' }, { en: 'A single-line search query', da: 'En enkeltlinjet søgeforespørgsel' }],
        [{ code: 'type="datetime-local"' }, { en: 'A local date and time without a time zone', da: 'En lokal dato og tid uden tidszone' }],
        [{ code: 'type="week"' }, { en: 'An ISO week', da: 'En ISO-uge' }],
        [{ code: 'type="hidden"' }, { en: 'Data submitted without a visible field', da: 'Data, der indsendes uden et synligt felt' }],
        [{ code: 'type="image"' }, { en: 'An image submit button that also sends click coordinates', da: 'En billedsubmitknap, der også sender klikkoordinater' }],
      ],
      explanation: {
        en: 'search edits a query, datetime-local picks a local date and time without a zone, week picks an ISO week, hidden submits invisible data, and image acts as a submit button that also reports where it was clicked.',
        da: 'search redigerer en forespørgsel, datetime-local vælger en lokal dato og tid uden zone, week vælger en ISO-uge, hidden indsender usynlige data, og image fungerer som submitknap og rapporterer også, hvor der blev klikket.',
      },
    }),
    b.categorise({
      slug: 'value-shapes',
      section: 'Input types',
      prompt: {
        en: 'Sort each control by the shape of the value it works with.',
        da: 'Sortér hver kontrol efter formen på den værdi, den arbejder med.',
      },
      categories: [
        { en: 'Date or time value', da: 'Dato- eller tidsværdi' },
        { en: 'Plain text or identifier', da: 'Ren tekst eller identifikator' },
        { en: 'Colour value', da: 'Farveværdi' },
      ],
      items: [
        [{ en: 'type="month"', da: 'type="month"' }, 0],
        [{ en: 'type="time"', da: 'type="time"' }, 0],
        [{ en: 'type="tel"', da: 'type="tel"' }, 1],
        [{ en: 'type="password"', da: 'type="password"' }, 1],
        [{ en: 'type="color"', da: 'type="color"' }, 2],
      ],
      explanation: {
        en: 'month and time hold date/time values in fixed formats, tel and password hold text, and color holds a colour value.',
        da: 'month og time indeholder dato- og tidsværdier i faste formater, tel og password indeholder tekst, og color indeholder en farveværdi.',
      },
    }),
    { ...b.bug({
      slug: 'number-for-postcode',
      section: 'Input types',
      prompt: {
        en: 'This field should accept a postcode as a four-character identifier, not offer controls that increment or decrement it. Mark the line that gives it numeric-input behaviour.',
        da: 'Feltet skal acceptere et postnummer som en identifikator på fire tegn uden knapper til at tælle op eller ned. Markér linjen, der gør feltet til et talfelt.',
      },
      code: '<label for="postcode">Postcode</label>\n<input type="number" id="postcode" name="postcode">\n<p>Enter the postcode as four digits.</p>',
      language: 'html',
      line: 2,
      explanation: {
        en: 'A postcode is an identifier, not a quantity. Use type="text" for an exact sequence such as 0800, and optionally add inputmode="numeric" to suggest a numeric keyboard without adding number-spinner behaviour.',
        da: 'Et postnummer er en identifikator, ikke en mængde. Brug type="text" til en nøjagtig tegnfølge som 0800, og tilføj eventuelt inputmode="numeric" for at foreslå et numerisk tastatur uden pile til at ændre tallet.',
      },
    }), retired: true },
    b.annotate({
      slug: 'number-for-postcode.v2',
      section: 'Input types',
      prompt: {
        en: 'The postcode should be a four-character identifier, not a number with increment controls. Mark the line that gives it numeric-input behaviour.',
        da: 'Postnummeret skal være en identifikator på fire tegn, ikke et tal med op- og nedknapper. Markér den linje, der giver det numerisk inputadfærd.',
      },
      code: '<label for="postcode">Postcode</label>\n<input type="number" id="postcode" name="postcode">\n<p>Enter the postcode as four digits.</p>',
      language: 'html',
      targets: [{ text: '<input type="number" id="postcode" name="postcode">', label: 'the postcode input' }],
      annotations: [
        { en: 'This line makes the field numeric', da: 'Denne linje gør feltet numerisk' },
      ],
      answers: [0],
      explanation: {
        en: 'The input uses type="number", which adds numeric behaviour and spinner controls. A postcode is an identifier, so use type="text" for the exact sequence, optionally with inputmode="numeric" for a numeric keyboard.',
        da: 'Inputtet bruger type="number", som tilføjer numerisk adfærd og op- og nedknapper. Et postnummer er en identifikator, så brug type="text" til den nøjagtige tegnfølge, eventuelt med inputmode="numeric" til et numerisk tastatur.',
      },
    }),

    // Text and initial values
    b.single({
      slug: 'textarea-initial-value',
      section: 'Text and initial values',
      prompt: {
        en: 'Which textarea starts with the text "I enjoy reading." already in it?',
        da: 'Hvilken textarea starter med teksten "I enjoy reading." i feltet?',
      },
      options: [
        { en: '<textarea id="bio" name="bio">I enjoy reading.</textarea>', da: '<textarea id="bio" name="bio">I enjoy reading.</textarea>' },
        { en: '<textarea id="bio" name="bio" value="I enjoy reading."></textarea>', da: '<textarea id="bio" name="bio" value="I enjoy reading."></textarea>' },
        { en: '<textarea id="bio" name="bio" placeholder="I enjoy reading."></textarea>', da: '<textarea id="bio" name="bio" placeholder="I enjoy reading."></textarea>' },
        { en: '<textarea id="bio" name="bio" alt="I enjoy reading."></textarea>', da: '<textarea id="bio" name="bio" alt="I enjoy reading."></textarea>' },
      ],
      answer: 0,
      explanation: {
        en: 'A textarea takes its initial value from its text content, not from value. A placeholder is only an empty-field hint, and alt is not a textarea attribute.',
        da: 'En textarea tager sin startværdi fra sit tekstindhold, ikke fra value. En placeholder er kun et hint til det tomme felt, og alt er ikke en textarea-attribut.',
      },
    }),
    b.bug({
      slug: 'unclosed-textarea',
      section: 'Text and initial values',
      prompt: {
        en: 'The form should show a bio field with "I enjoy reading." as its initial value, but the rest of the form ends up inside the field. Mark the line with the bug.',
        da: 'Formularen skal vise et bio-felt med "I enjoy reading." som startværdi, men resten af formularen havner inde i feltet. Markér linjen med fejlen.',
      },
      code: '<label for="bio">Short bio</label>\n<textarea id="bio" name="bio" rows="3">I enjoy reading.\n\n<label for="email">Email</label>\n<input type="email" id="email" name="email">',
      language: 'html',
      line: 2,
      explanation: {
        en: 'A textarea needs a closing tag. Without </textarea>, the following labels and inputs become the textarea’s text content instead of separate controls.',
        da: 'En textarea skal have et afsluttende tag. Uden </textarea> bliver de følgende labels og inputs en del af feltets tekstindhold i stedet for separate kontroller.',
      },
    }),
    { ...b.multi({
      slug: 'label-hints-and-autofill',
      section: 'Text and initial values',
      prompt: {
        en: 'Which statements about text fields are correct? Select all that apply.',
        da: 'Hvilke udsagn om tekstfelter er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'A placeholder is an empty-field hint, not a replacement for a visible label.', da: 'En placeholder er et hint til det tomme felt, ikke en erstatning for en synlig label.' },
        { en: 'autocomplete="email" identifies the field’s autofill purpose.', da: 'autocomplete="email" angiver feltets autofill-formål.' },
        { en: 'autofocus should be used sparingly because moving focus unexpectedly can disorient users.', da: 'autofocus bør bruges sparsomt, fordi uventet fokusflytning kan forvirre brugeren.' },
        { en: 'A placeholder disappears once text is typed, so it can carry the field’s only label.', da: 'En placeholder forsvinder, når der tastes tekst, så den kan være feltets eneste label.' },
        { en: 'autocomplete="current-password" is meant for a new password field.', da: 'autocomplete="current-password" er beregnet til et felt med en ny adgangskode.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Placeholders are hints, autocomplete names the autofill purpose, and autofocus should be rare. A placeholder cannot replace a label because it vanishes on input, and current-password is for an existing password, not a new one.',
        da: 'Placeholdere er hints, autocomplete angiver autofill-formålet, og autofocus bør være sjælden. En placeholder kan ikke erstatte en label, fordi den forsvinder ved indtastning, og current-password er til en eksisterende adgangskode, ikke en ny.',
      },
    }), retired: true },
    b.multi({
      slug: 'label-hints-and-autofill.v2',
      section: 'Text and initial values',
      prompt: {
        en: 'The text fields below use labels, a placeholder and autocomplete. Which statements are correct? Select all that apply.',
        da: 'Tekstfelterne nedenfor bruger labels, en placeholder og autocomplete. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<label for="email">Email</label>\n<input type="email" id="email" name="email" autocomplete="email">\n\n<label for="search">Search</label>\n<input type="text" id="search" name="search" placeholder="Try “renewals”">',
      language: 'html',
      options: [
        { en: 'The placeholder is an empty-field hint, not a replacement for the visible label.', da: 'Placeholderen er et hint til det tomme felt, ikke en erstatning for den synlige label.' },
        { en: 'autocomplete="email" identifies the email field’s autofill purpose.', da: 'autocomplete="email" angiver e-mailfeltets autofill-formål.' },
        { en: 'autofocus should be used sparingly because moving focus unexpectedly can disorient users.', da: 'autofocus bør bruges sparsomt, fordi uventet fokusflytning kan forvirre brugeren.' },
        { en: 'The search placeholder disappears once text is typed, so it can carry the field’s only label.', da: 'Søge-placeholderen forsvinder, når der tastes tekst, så den kan være feltets eneste label.' },
        { en: 'autocomplete="current-password" is meant for a new password field.', da: 'autocomplete="current-password" er beregnet til et felt med en ny adgangskode.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The placeholder is only a hint; the visible label remains. autocomplete="email" describes the autofill purpose, and autofocus should be rare. A placeholder vanishes on input, and current-password is for an existing password, not a new one.',
        da: 'Placeholderen er kun et hint; den synlige label bliver. autocomplete="email" beskriver autofill-formålet, og autofocus bør være sjælden. En placeholder forsvinder ved indtastning, og current-password er til en eksisterende adgangskode, ikke en ny.',
      },
    }),
    b.typed({
      slug: 'autocomplete-name-field',
      section: 'Text and initial values',
      prompt: {
        en: 'Complete the input tag for a full-name field so browsers can autofill it. The id and name are already written; add only the autocomplete attribute.',
        da: 'Fuldfør input-tagget til et fuldt navnefelt, så browsere kan autofille det. Id og name er allerede skrevet; tilføj kun autocomplete-attributten.',
      },
      code: '<label for="name">Full name</label>\n<input type="text" id="name" name="name" {{answer}}>',
      language: 'html',
      expected: 'autocomplete="name"',
      alternatives: ["autocomplete='name'", 'autocomplete=name'],
      explanation: {
        en: 'autocomplete="name" tells the browser this field holds a full name so it can offer the right saved value. It describes the purpose; it does not validate the input.',
        da: 'autocomplete="name" fortæller browseren, at feltet indeholder et fuldt navn, så den kan tilbyde den rigtige gemte værdi. Det beskriver formålet; det validerer ikke inputtet.',
      },
    }),

    // Checkboxes and radio buttons
    b.single({
      slug: 'radio-group-same-name',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'Two radio buttons should let the user choose exactly one contact method. What must they share?',
        da: 'To radio-knapper skal lade brugeren vælge præcis én kontaktmetode. Hvad skal de dele?',
      },
      code: '<label><input type="radio" name="contact" value="email" checked> Email</label>\n<label><input type="radio" name="contact" value="phone"> Phone</label>',
      language: 'html',
      options: [
        { en: 'The same name, which defines the group.', da: 'Samme name, som definerer gruppen.' },
        { en: 'The same value, so only one can be checked.', da: 'Samme value, så kun én kan være valgt.' },
        { en: 'The same id, so the labels point to one control.', da: 'Samme id, så labels peger på én kontrol.' },
        { en: 'The same type only; name is optional.', da: 'Kun samme type; name er valgfrit.' },
      ],
      answer: 0,
      explanation: {
        en: 'Give the two radio buttons in this form the same `name` so only one can be checked. Give them different `value` strings so the server can tell which one was chosen.',
        da: 'Giv de to radioknapper i formularen samme `name`, så kun én kan vælges. Giv dem forskellige `value`-værdier, så serveren kan se, hvilken der blev valgt.',
      },
    }),
    b.single({
      slug: 'checked-checkbox-without-value',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'The checkbox below is checked when the form is submitted, and it has no value attribute. Which entry does it contribute?',
        da: 'Checkboxen nedenfor er markeret, når formularen indsendes, og den har ingen value-attribut. Hvilken post bidrager den med?',
      },
      code: '<label><input type="checkbox" name="newsletter" checked> Newsletter</label>',
      language: 'html',
      options: [
        { en: 'newsletter=on', da: 'newsletter=on' },
        { en: 'newsletter=', da: 'newsletter=' },
        { en: 'newsletter=true', da: 'newsletter=true' },
        { en: 'No entry is submitted', da: 'Der indsendes ingen post' },
      ],
      answer: 0,
      explanation: {
        en: 'A checked checkbox without a value contributes "on". An unchecked checkbox contributes no entry at all, but this one is checked.',
        da: 'En markeret checkbox uden value bidrager med "on". En umarkeret checkbox bidrager slet ikke med en post, men denne er markeret.',
      },
    }),
    { ...b.multi({
      slug: 'radio-and-checkbox-rules',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'Which statements about checkboxes and radio buttons are correct? Select all that apply.',
        da: 'Hvilke udsagn om checkboxes og radio-knapper er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Checkboxes with the same name allow several choices.', da: 'Checkboxes med samme name tillader flere valg.' },
        { en: 'A required radio group needs one selection from the group.', da: 'En påkrævet radio-gruppe kræver ét valg fra gruppen.' },
        { en: 'A required checkbox must itself be checked.', da: 'En påkrævet checkbox skal selv være markeret.' },
        { en: 'An unchecked radio button submits an empty entry.', da: 'En umarkeret radio-knap indsender en tom post.' },
        { en: 'A checked checkbox without a value submits nothing.', da: 'En markeret checkbox uden value indsender intet.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Checkboxes can be chosen independently, a required radio group needs one choice, and a required checkbox must be checked. Unchecked controls contribute no entry, and a checked checkbox without a value contributes on.',
        da: 'Checkboxes kan vælges uafhængigt, en påkrævet radio-gruppe kræver ét valg, og en påkrævet checkbox skal være markeret. Umarkerede kontroller bidrager ikke med en post, og en markeret checkbox uden value bidrager med on.',
      },
    }), retired: true },
    b.multi({
      slug: 'radio-and-checkbox-rules.v2',
      section: 'Checkboxes and radio buttons',
      prompt: {
        en: 'The form below contains a required contact radio group and a required checkbox. Which statements are correct? Select all that apply.',
        da: 'Formularen nedenfor indeholder en påkrævet kontaktradio-gruppe og en påkrævet checkbox. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<fieldset>\n    <legend>Contact method</legend>\n    <label><input type="radio" name="contact" value="email" required> Email</label>\n    <label><input type="radio" name="contact" value="phone"> Phone</label>\n</fieldset>\n<label><input type="checkbox" name="updates" required> Send updates</label>',
      language: 'html',
      options: [
        { en: 'The two radios share one name, so only one can be chosen.', da: 'De to radioer deler ét name, så kun én kan vælges.' },
        { en: 'The required radio group needs one selection from the group.', da: 'Den påkrævede radio-gruppe kræver ét valg fra gruppen.' },
        { en: 'The required checkbox must itself be checked.', da: 'Den påkrævede checkbox skal selv være markeret.' },
        { en: 'An unchecked radio button submits an empty entry.', da: 'En umarkeret radio-knap indsender en tom post.' },
        { en: 'A checked checkbox without a value submits nothing.', da: 'En markeret checkbox uden value indsender intet.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The radios form one group through their shared name, the required group needs one choice, and the required checkbox must be checked. Unchecked controls contribute no entry, and a checked checkbox without a value contributes on.',
        da: 'Radioerne danner én gruppe via deres fælles name, den påkrævede gruppe kræver ét valg, og den påkrævede checkbox skal være markeret. Umarkerede kontroller bidrager ikke med en post, og en markeret checkbox uden value bidrager med on.',
      },
    }),

    // `select` and `datalist`
    b.single({
      slug: 'select-restricts',
      section: '`select` and `datalist`',
      prompt: {
        en: 'A country field must only accept the listed countries. Should it use a select or a datalist?',
        da: 'Et landefelt må kun acceptere de oplistede lande. Skal det bruge en select eller en datalist?',
      },
      options: [
        { en: 'A select, because it restricts the choice to its options.', da: 'En select, fordi den begrænser valget til sine optioner.' },
        { en: 'A datalist, because it offers the same list as suggestions.', da: 'En datalist, fordi den tilbyder samme liste som forslag.' },
        { en: 'A datalist, because it validates the typed value against the list.', da: 'En datalist, fordi den validerer den indtastede værdi mod listen.' },
        { en: 'Either one; both reject text outside the list.', da: 'Én af dem; begge afviser tekst uden for listen.' },
      ],
      answer: 0,
      explanation: {
        en: 'A select restricts the user to its options, while a datalist only suggests values and still allows other text. For a closed list of countries, select is the right control.',
        da: 'En select begrænser brugeren til sine optioner, mens en datalist kun foreslår værdier og stadig tillader anden tekst. Til en lukket liste over lande er select den rigtige kontrol.',
      },
    }),
    b.single({
      slug: 'selected-option-entry',
      section: '`select` and `datalist`',
      prompt: {
        en: 'The form below is submitted without changing the selection. Which entry does the country field contribute?',
        da: 'Formularen nedenfor indsendes uden at ændre valget. Hvilken post bidrager landefeltet med?',
      },
      code: '<label for="country">Country</label>\n<select id="country" name="country">\n    <option value="">Choose a country</option>\n    <optgroup label="Europe">\n        <option value="dk" selected>Denmark</option>\n        <option value="se">Sweden</option>\n    </optgroup>\n</select>',
      language: 'html',
      options: [
        { en: 'country=dk', da: 'country=dk' },
        { en: 'country=Denmark', da: 'country=Denmark' },
        { en: 'country=', da: 'country=' },
        { en: 'country=Europe', da: 'country=Europe' },
      ],
      answer: 0,
      explanation: {
        en: 'The selected option submits its value, not its visible text, so the entry is country=dk. The placeholder option and the optgroup label are not selected.',
        da: 'Den valgte option indsender sin value, ikke sin synlige tekst, så posten er country=dk. Pladsholder-optionen og optgroup-labelen er ikke valgt.',
      },
    }),
    b.single({
      slug: 'datalist-allows-other-text',
      section: '`select` and `datalist`',
      prompt: {
        en: 'A city field uses a datalist with Copenhagen and Aarhus. The user types "Odense" instead. What happens?',
        da: 'Et by-felt bruger en datalist med Copenhagen og Aarhus. Brugeren skriver i stedet "Odense". Hvad sker der?',
      },
      code: '<label for="city">City</label>\n<input id="city" name="city" list="cities">\n<datalist id="cities">\n    <option value="Copenhagen"></option>\n    <option value="Aarhus"></option>\n</datalist>',
      language: 'html',
      options: [
        { en: 'The typed text "Odense" is kept, because a datalist only suggests values.', da: 'Den indtastede tekst "Odense" bevares, fordi en datalist kun foreslår værdier.' },
        { en: 'The browser replaces it with the closest suggestion.', da: 'Browseren erstatter det med det nærmeste forslag.' },
        { en: 'The field resets to Copenhagen.', da: 'Feltet nulstilles til Copenhagen.' },
        { en: 'The form cannot be submitted until a suggested city is chosen.', da: 'Formularen kan ikke indsendes, før en foreslået by er valgt.' },
      ],
      answer: 0,
      explanation: {
        en: 'A datalist offers suggestions but allows other text, so Odense stays in the field. A select would have restricted the choice, but a datalist does not.',
        da: 'En datalist tilbyder forslag, men tillader anden tekst, så Odense bliver i feltet. En select ville have begrænset valget, men det gør en datalist ikke.',
      },
    }),
    { ...b.matrix({
      slug: 'select-datalist-multiple',
      section: '`select` and `datalist`',
      prompt: {
        en: 'Does `multiple` have the stated effect on each control?',
        da: 'Har `multiple` den angivne effekt på hver kontrol?',
      },
      rows: [
        [{ en: 'On a select, it allows several options to be selected.', da: 'På en select tillader det, at flere optioner vælges.' }, 0],
        [{ en: 'On a file input, it allows several files to be chosen.', da: 'På et file-input tillader det, at flere filer vælges.' }, 0],
        [{ en: 'On an email input, it allows a comma-separated list of addresses.', da: 'På et email-input tillader det en kommasepareret liste af adresser.' }, 0],
        [{ en: 'On a datalist, it allows several suggestions at once.', da: 'På en datalist tillader det flere forslag på én gang.' }, 1],
        [{ en: 'On a radio group, it allows several buttons to be chosen.', da: 'På en radio-gruppe tillader det, at flere knapper vælges.' }, 1],
      ],
      columns: [
        { en: 'Yes', da: 'Ja' },
        { en: 'No', da: 'Nej' },
      ],
      explanation: {
        en: 'multiple applies to select, file inputs and email lists. It does not turn a datalist into a multi-select, and radio buttons remain one choice per group.',
        da: 'multiple gælder for select, file-inputs og e-maillister. Det gør ikke en datalist til et multivalg, og radio-knapper forbliver ét valg pr. gruppe.',
      },
    }), retired: true },
    b.matrix({
      slug: 'select-datalist-multiple.v2',
      section: '`select` and `datalist`',
      prompt: {
        en: 'A form uses `<select multiple>`, `<input type="file" multiple>`, `<input type="email" multiple>`, a `<datalist>` and a radio group. Does `multiple` have the stated effect on each control?',
        da: 'En formular bruger `<select multiple>`, `<input type="file" multiple>`, `<input type="email" multiple>`, en `<datalist>` og en radio-gruppe. Har `multiple` den angivne effekt på hver kontrol?',
      },
      rows: [
        [{ en: 'On the select, it allows several options to be selected.', da: 'På selecten tillader det, at flere optioner vælges.' }, 0],
        [{ en: 'On the file input, it allows several files to be chosen.', da: 'På file-inputtet tillader det, at flere filer vælges.' }, 0],
        [{ en: 'On the email input, it allows a comma-separated list of addresses.', da: 'På email-inputtet tillader det en kommasepareret liste af adresser.' }, 0],
        [{ en: 'On the datalist, it allows several suggestions at once.', da: 'På datalisten tillader det flere forslag på én gang.' }, 1],
        [{ en: 'On the radio group, it allows several buttons to be chosen.', da: 'På radio-gruppen tillader det, at flere knapper vælges.' }, 1],
      ],
      columns: [
        { en: 'Yes', da: 'Ja' },
        { en: 'No', da: 'Nej' },
      ],
      explanation: {
        en: 'multiple applies to the select, the file input and the email list. It does not turn the datalist into a multi-select, and the radio buttons remain one choice per group.',
        da: 'multiple gælder for selecten, file-inputtet og e-maillisten. Det gør ikke datalisten til et multivalg, og radio-knapperne forbliver ét valg pr. gruppe.',
      },
    }),
    b.bug({
      slug: 'datalist-instead-of-list-attribute',
      section: '`select` and `datalist`',
      prompt: {
        en: 'The city input is supposed to show suggestions from the cities datalist, but no suggestions appear. Mark the line with the bug.',
        da: 'By-inputtet skal vise forslag fra datalisten cities, men der vises ingen forslag. Markér linjen med fejlen.',
      },
      code: '<label for="city">City</label>\n<input id="city" name="city" data="cities">\n<datalist id="cities">\n    <option value="Copenhagen"></option>\n    <option value="Aarhus"></option>\n</datalist>',
      language: 'html',
      line: 2,
      explanation: {
        en: 'Replace `data="cities"` with `list="cities"` on line 2. `list` points to the datalist’s `id`, so the browser can show its suggestions.',
        da: 'Erstat `data="cities"` med `list="cities"` på linje 2. `list` peger på datalistens `id`, så browseren kan vise forslagene.',
      },
    }),

    // Disabled and read-only controls
    b.single({
      slug: 'readonly-versus-disabled',
      section: 'Disabled and read-only controls',
      prompt: {
        en: 'A reference code must be visible, focusable and submitted, but not editable. Which attribute fits?',
        da: 'En referencekode skal kunne ses, få fokus og sendes med formularen. Den må ikke kunne redigeres. Hvilken attribut passer?',
      },
      code: '<label for="reference">Reference</label>\n<input id="reference" name="reference" value="A42">',
      language: 'html',
      options: [
        { en: 'readonly', da: 'readonly' },
        { en: 'disabled', da: 'disabled' },
        { en: 'hidden', da: 'hidden' },
        { en: 'required', da: 'required' },
      ],
      answer: 0,
      explanation: {
        en: 'readonly prevents editing on supported text-like fields while keeping the control focusable and submitted. disabled would remove it from focus and submission, hidden would hide it, and required only demands a value.',
        da: 'readonly forhindrer redigering på understøttede tekstlignende felter, mens kontrollen forbliver fokuserbar og indsendes. disabled ville fjerne den fra fokus og indsendelse, hidden ville skjule den, og required kræver kun en værdi.',
      },
    }),
    b.single({
      slug: 'disabled-excluded-from-submission',
      section: 'Disabled and read-only controls',
      prompt: {
        en: 'A submit button is marked `disabled`. What is the effect?',
        da: 'En submit-knap er markeret med `disabled`. Hvad er effekten?',
      },
      code: '<button type="submit" disabled>Send</button>',
      language: 'html',
      options: [
        { en: 'It cannot receive normal focus or interaction and is excluded from submission.', da: 'Den kan ikke få normal fokus eller interaktion og udelades fra indsendelsen.' },
        { en: 'It stays clickable but submits no data.', da: 'Den forbliver klikbar men indsender ingen data.' },
        { en: 'It becomes read-only text that can still be focused.', da: 'Den bliver skrivebeskyttet tekst, der stadig kan fokuseres.' },
        { en: 'It submits the form but shows a validation error first.', da: 'Den indsender formularen men viser først en valideringsfejl.' },
      ],
      answer: 0,
      explanation: {
        en: 'disabled prevents normal focus and interaction and excludes the control from submission. readonly is the state that keeps a control focusable and submitted, and it applies to text-like fields.',
        da: 'disabled forhindrer normal fokus og interaktion og udelader kontrollen fra indsendelsen. readonly er den tilstand, hvor kontrollen forbliver fokuserbar og indsendes, og den gælder tekstlignende felter.',
      },
    }),
    { ...b.matrix({
      slug: 'readonly-disabled-facts',
      section: 'Disabled and read-only controls',
      prompt: {
        en: 'Is each statement about disabled and read-only controls true or false?',
        da: 'Er hvert udsagn om disabled- og read-only-kontroller sandt eller falsk?',
      },
      rows: [
        [{ en: 'A readonly field is still submitted with the form.', da: 'Et readonly-felt indsendes stadig med formularen.' }, 0],
        [{ en: 'A disabled field is excluded from submission.', da: 'Et disabled-felt udelades fra indsendelsen.' }, 0],
        [{ en: 'readonly is a server-side security measure.', da: 'readonly er en sikkerhedsforanstaltning på serversiden.' }, 1],
        [{ en: 'A hidden input value cannot be edited by the user.', da: 'Værdien i et hidden-input kan ikke ændres af brugeren.' }, 1],
        [{ en: 'A disabled control still receives normal keyboard focus.', da: 'En disabled-kontrol får stadig normal tastaturfokus.' }, 1],
      ],
      explanation: {
        en: 'readonly stays focusable and submitted; disabled leaves both focus and submission. Neither protects data on the server, and hidden values can be edited by the user.',
        da: 'Et readonly-felt forbliver fokuserbart og indsendes; et disabled-felt fjernes både fra fokus og fra indsendelsen. Ingen af dem beskytter data på serveren, og hidden-værdier kan ændres af brugeren.',
      },
    }), retired: true },
    b.matrix({
      slug: 'readonly-disabled-facts.v2',
      section: 'Disabled and read-only controls',
      prompt: {
        en: 'A form contains `<input name="reference" readonly value="A42">`, `<button disabled>Send</button>` and `<input type="hidden" name="price" value="99">`. Is each statement true or false?',
        da: 'En formular indeholder `<input name="reference" readonly value="A42">`, `<button disabled>Send</button>` og `<input type="hidden" name="price" value="99">`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The readonly field is still submitted with the form.', da: 'Det readonly-felt indsendes stadig med formularen.' }, 0],
        [{ en: 'The disabled button is excluded from submission.', da: 'Den disabled knap udelades fra indsendelsen.' }, 0],
        [{ en: 'readonly is a server-side security measure.', da: 'readonly er en sikkerhedsforanstaltning på serversiden.' }, 1],
        [{ en: 'The hidden price value cannot be edited by the user.', da: 'Den skjulte prisværdi kan ikke ændres af brugeren.' }, 1],
        [{ en: 'The disabled button still receives normal keyboard focus.', da: 'Den disabled knap får stadig normal tastaturfokus.' }, 1],
      ],
      explanation: {
        en: 'The readonly field stays focusable and is submitted; the disabled button is excluded from focus and submission. Neither attribute protects data on the server, and the hidden price can be edited before submission.',
        da: 'Det readonly-felt forbliver fokuserbart og indsendes; den disabled knap udelades fra fokus og indsendelse. Ingen af attributterne beskytter data på serveren, og den skjulte pris kan ændres før indsendelse.',
      },
    }),
    b.single({
      slug: 'security-not-from-attributes',
      section: 'Disabled and read-only controls',
      prompt: {
        en: 'A developer hides a price in a hidden input and sets a quantity field to readonly, expecting the server to trust both. What is wrong with that plan?',
        da: 'En udvikler gemmer en pris i et hidden-input og sætter et antalsfelt til readonly og forventer, at serveren kan stole på begge. Hvad er galt med planen?',
      },
      options: [
        { en: 'Neither attribute is a server-side security measure; the user can change the submitted values.', da: 'Ingen af attributterne er en sikkerhedsforanstaltning på serversiden; brugeren kan ændre de indsendte værdier.' },
        { en: 'Hidden inputs cannot be submitted at all.', da: 'Hidden-inputs kan slet ikke indsendes.' },
        { en: 'readonly prevents the field from being submitted.', da: 'readonly forhindrer feltet i at blive indsendt.' },
        { en: 'Only disabled fields are safe from editing.', da: 'Kun disabled-felter er sikre mod redigering.' },
      ],
      answer: 0,
      explanation: {
        en: 'Client-side attributes shape the interface, not trust. Hidden and readonly values can be altered before submission, so the server must validate and recalculate anything that matters.',
        da: 'Attributter på klientsiden former brugerfladen, ikke tilliden. Hidden- og readonly-værdier kan ændres før indsendelse, så serveren skal validere og genberegne alt, der betyder noget.',
      },
    }),

    // Files, buttons, and calculated output
    b.single({
      slug: 'file-upload-enctype',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'A form uploads a PDF file. Which form configuration is required for the file contents to arrive?',
        da: 'En formular uploader en PDF-fil. Hvilken formularopsætning kræves, for at filens indhold ankommer?',
      },
      options: [
        { en: 'method="post" with enctype="multipart/form-data"', da: 'method="post" med enctype="multipart/form-data"' },
        { en: 'method="get" with enctype="text/plain"', da: 'method="get" med enctype="text/plain"' },
        { en: 'method="post" with accept=".pdf"', da: 'method="post" med accept=".pdf"' },
        { en: 'method="get" with multiple', da: 'method="get" med multiple' },
      ],
      answer: 0,
      explanation: {
        en: 'File contents need POST with enctype="multipart/form-data". accept only filters the picker and does not encode anything, and GET cannot carry the file contents.',
        da: 'Filindhold kræver POST med enctype="multipart/form-data". accept filtrerer kun filvælgeren og koder ikke noget, og GET kan ikke bære filindholdet.',
      },
    }),
    b.single({
      slug: 'accept-does-not-verify',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'A file input uses `accept=".pdf,application/pdf"`. What does that guarantee about the uploaded file?',
        da: 'Et file-input bruger `accept=".pdf,application/pdf"`. Hvad garanterer det om den uploadede fil?',
      },
      code: '<label for="document">Document (PDF)</label>\n<input type="file" id="document" name="document" accept=".pdf,application/pdf">',
      language: 'html',
      options: [
        { en: 'Nothing about the content; it only filters what the picker offers, so the server must check type and size.', da: 'Intet om indholdet; det filtrerer kun, hvad vælgeren tilbyder, så serveren skal kontrollere type og størrelse.' },
        { en: 'The file is definitely a valid PDF.', da: 'Filen er helt sikkert en gyldig PDF.' },
        { en: 'The file is compressed before upload.', da: 'Filen komprimeres før upload.' },
        { en: 'The browser scans the file for malware.', da: 'Browseren scanner filen for malware.' },
      ],
      answer: 0,
      explanation: {
        en: 'accept filters the choices in the file picker but does not verify the file’s content. Type and size must still be checked on the server.',
        da: 'accept filtrerer valgene i filvælgeren, men verificerer ikke filens indhold. Type og størrelse skal stadig kontrolleres på serveren.',
      },
    }),
    b.single({
      slug: 'file-input-script-clear',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'An upload failed and a script should clear the file input. What can the script do with the input’s value?',
        da: 'En upload mislykkedes, og et script skal nulstille file-inputtet. Hvad kan scriptet gøre med inputtets value?',
      },
      options: [
        { en: 'Set value to "" to clear it; a script cannot prefill an arbitrary local path.', da: 'Sætte value til "" for at nulstille det; et script kan ikke forudfylde en vilkårlig lokal sti.' },
        { en: 'Set value to a local path so the picker opens with that file chosen.', da: 'Sætte value til en lokal sti, så vælgeren åbner med den fil valgt.' },
        { en: 'Add a value attribute in the HTML with the file name.', da: 'Tilføje en value-attribut i HTML’en med filnavnet.' },
        { en: 'Nothing; a script can never change a file input’s value.', da: 'Ingenting; et script kan aldrig ændre et file-inputs value.' },
      ],
      answer: 0,
      explanation: {
        en: 'Scripts cannot prefill a file input with an arbitrary local path, but they can clear its value with "". That keeps uploads under the user’s control.',
        da: 'Scripts kan ikke forudfylde et file-input med en vilkårlig lokal sti, men de kan nulstille dets value med "". Det holder uploaden under brugerens kontrol.',
      },
    }),
    { ...b.single({
      slug: 'button-types-difference',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'Three buttons appear in one form: `type="submit"`, `type="button"` and `type="reset"`. What does each do?',
        da: 'Tre knapper står i samme formular: `type="submit"`, `type="button"` og `type="reset"`. Hvad gør hver af dem?',
      },
      options: [
        { en: 'submit submits the form, button has no default action, reset restores initial values.', da: 'submit indsender formularen, button har ingen standardhandling, reset gendanner startværdierne.' },
        { en: 'submit reloads the page, button submits the form, reset closes it.', da: 'submit genindlæser siden, button indsender formularen, reset lukker den.' },
        { en: 'All three submit unless JavaScript prevents it.', da: 'Alle tre indsender, medmindre JavaScript forhindrer det.' },
        { en: 'submit validates, button saves, reset deletes the data on the server.', da: 'submit validerer, button gemmer, reset sletter dataene på serveren.' },
      ],
      answer: 0,
      explanation: {
        en: 'A submit button submits, a plain button has no default action and is usually scripted, and reset restores the form’s initial values. Reset can discard edits accidentally.',
        da: 'En submit-knap indsender, en almindelig button har ingen standardhandling og bruges typisk sammen med script, og reset gendanner formularens startværdier. Reset kan utilsigtet kaste ændringer væk.',
      },
    }), retired: true },
    b.single({
      slug: 'button-types-difference.v2',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'The form below has three buttons. What does each button do when clicked?',
        da: 'Formularen nedenfor har tre knapper. Hvad gør hver knap ved klik?',
      },
      code: '<form action="/save" method="post">\n    <button type="submit">Save</button>\n    <button type="button">Preview</button>\n    <button type="reset">Reset</button>\n</form>',
      language: 'html',
      options: [
        { en: 'Save submits the form, Preview has no default action, Reset restores initial values.', da: 'Save indsender formularen, Preview har ingen standardhandling, Reset gendanner startværdierne.' },
        { en: 'Save reloads the page, Preview submits the form, Reset closes it.', da: 'Save genindlæser siden, Preview indsender formularen, Reset lukker den.' },
        { en: 'All three submit unless JavaScript prevents it.', da: 'Alle tre indsender, medmindre JavaScript forhindrer det.' },
        { en: 'Save validates, Preview saves, Reset deletes the data on the server.', da: 'Save validerer, Preview gemmer, Reset sletter dataene på serveren.' },
      ],
      answer: 0,
      explanation: {
        en: 'Save has type="submit" and submits, Preview has type="button" and no default action, and Reset has type="reset" and restores the form’s initial values. Reset can discard edits accidentally.',
        da: 'Save har type="submit" og indsender, Preview har type="button" og ingen standardhandling, og Reset har type="reset" og gendanner formularens startværdier. Reset kan utilsigtet kaste ændringer væk.',
      },
    }),
    { ...b.multi({
      slug: 'button-and-output-facts',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'Which statements about buttons and calculated output are correct? Select all that apply.',
        da: 'Hvilke udsagn om knapper og beregnet output er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'A button element can contain markup, while an input button uses its value as a plain-text label.', da: 'Et button-element kan indeholde markup, mens en input-knap bruger sin value som en ren tekstlabel.' },
        { en: 'An output element displays a calculated result.', da: 'Et output-element viser et beregnet resultat.' },
        { en: 'An output element calculates its value automatically.', da: 'Et output-element beregner automatisk sin værdi.' },
        { en: 'An output element contributes a submitted entry.', da: 'Et output-element bidrager med en indsendt post.' },
        { en: 'A reset button restores the form’s initial values.', da: 'En reset-knap gendanner formularens startværdier.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'A button can hold markup, an output shows a calculated result, and reset restores initial values. output does not calculate by itself and does not submit an entry; its for attribute only lists the controls used.',
        da: 'Et button kan indeholde markup, et output viser et beregnet resultat, og reset gendanner startværdierne. output beregner ikke selv og indsender ingen post; dets for-attribut angiver kun de anvendte kontroller.',
      },
    }), retired: true },
    b.multi({
      slug: 'button-and-output-facts.v2',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'The form below uses a submit button, a reset button and an output. Which statements are correct? Select all that apply.',
        da: 'Formularen nedenfor bruger en submit-knap, en reset-knap og et output. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<form action="/order" method="post">\n    <label for="quantity">Quantity</label>\n    <input id="quantity" name="quantity" type="number" value="2">\n    <label for="price">Price</label>\n    <input id="price" name="price" type="number" value="12">\n    <button type="submit"><strong>Save</strong></button>\n    <button type="reset">Reset</button>\n    <output name="total" for="quantity price">24</output>\n</form>',
      language: 'html',
      options: [
        { en: 'The submit button can contain markup, while an input button would use its value as a plain-text label.', da: 'Submit-knappen kan indeholde markup, mens en input-knap ville bruge sin value som en ren tekstlabel.' },
        { en: 'The output element displays the calculated result 24.', da: 'Output-elementet viser det beregnede resultat 24.' },
        { en: 'The output element calculates 24 automatically.', da: 'Output-elementet beregner 24 automatisk.' },
        { en: 'The output element contributes a submitted entry.', da: 'Output-elementet bidrager med en indsendt post.' },
        { en: 'The reset button restores the form’s initial values.', da: 'Reset-knappen gendanner formularens startværdier.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'The button contains a strong element, the output displays 24, and reset restores initial values. The output does not calculate by itself and submits no entry; its for attribute only lists the controls used.',
        da: 'Knappen indeholder et strong-element, outputtet viser 24, og reset gendanner startværdierne. Outputtet beregner ikke selv og indsender ingen post; dets for-attribut angiver kun de anvendte kontroller.',
      },
    }),
    { ...b.annotate({
      slug: 'file-form-parts',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'Label each marked part of the upload form.',
        da: 'Sæt den rigtige forklaring på hver markeret del af upload-formularen.',
      },
      code: '<form method="post" enctype="multipart/form-data">\n    <label for="document">Document (PDF)</label>\n    <input type="file" id="document" name="document" accept=".pdf,application/pdf">\n    <button type="submit">Upload</button>\n    <output name="size" for="document">0 KB</output>\n</form>',
      language: 'html',
      targets: [
        { text: 'enctype="multipart/form-data"', label: 'the encoding' },
        { text: 'accept=".pdf,application/pdf"', label: 'the picker filter' },
        { text: 'type="submit"', label: 'the button action' },
        { text: 'for="document"', label: 'the output reference' },
      ],
      annotations: [
        { en: 'Needed for the file contents to be sent', da: 'Nødvendig for at filens indhold sendes' },
        { en: 'Filters what the picker offers, without verifying content', da: 'Filtrerer hvad vælgeren tilbyder, uden at verificere indholdet' },
        { en: 'Submits the form', da: 'Indsender formularen' },
        { en: 'Lists the control used in the calculation', da: 'Angiver den kontrol, der indgår i beregningen' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'Use multipart/form-data to submit the file contents. The accept attribute filters the file picker, and the submit button sends the form. The output’s for attribute points to the file input. The name lets scripts find the output through form.elements, but the output value is not submitted.',
        da: 'Brug multipart/form-data til at indsende filens indhold. accept filtrerer filvælgeren, og indsendelsesknappen sender formularen. output-elementets for-attribut peger på filfeltet. Med name kan et script finde output-elementet via form.elements, men værdien sendes ikke med formularen.',
      },
    }), retired: true },
    b.annotate({
      slug: 'file-form-parts.v2',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'Label each marked part of the upload form by its job.',
        da: 'Sæt den rigtige forklaring på hver markeret del af upload-formularen ud fra dens opgave.',
      },
      code: '<form method="post" enctype="multipart/form-data">\n    <label for="document">Document (PDF)</label>\n    <input type="file" id="document" name="document" accept=".pdf,application/pdf">\n    <button type="submit">Upload</button>\n    <output name="size" for="document">0 KB</output>\n</form>',
      language: 'html',
      targets: [
        { text: 'enctype="multipart/form-data"', label: 'the encoding' },
        { text: 'accept=".pdf,application/pdf"', label: 'the picker filter' },
        { text: 'type="submit"', label: 'the button action' },
        { text: 'for="document"', label: 'the output reference', occurrence: 2 },
      ],
      annotations: [
        { en: 'Needed for the file contents to be sent', da: 'Nødvendig for at filens indhold sendes' },
        { en: 'Filters what the picker offers, without verifying content', da: 'Filtrerer hvad vælgeren tilbyder, uden at verificere indholdet' },
        { en: 'Submits the form', da: 'Indsender formularen' },
        { en: 'Lists the control used in the calculation', da: 'Angiver den kontrol, der indgår i beregningen' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'multipart/form-data lets the file contents travel, accept filters the picker, and type="submit" submits. The output’s for attribute points to the file input used in the calculation; the output value itself is not submitted.',
        da: 'multipart/form-data lader filens indhold rejse, accept filtrerer vælgeren, og type="submit" indsender. Outputtets for-attribut peger på det file-input, der indgår i beregningen; selve outputværdien indsendes ikke.',
      },
    }),
    b.typed({
      slug: 'write-calculated-output',
      section: 'Files, buttons, and calculated output',
      prompt: {
        en: 'Write an output element named total that shows 24 and lists the controls quantity and price in its for attribute. Use the attribute order name, then for, and double quotes.',
        da: 'Skriv et output-element med navnet total, der viser 24 og angiver kontrollerne quantity og price i sit for-attribut. Brug attributrækkefølgen name og derefter for samt dobbelte citationstegn.',
      },
      code: '{{answer}}',
      language: 'html',
      expected: '<output name="total" for="quantity price">24</output>',
      alternatives: ["<output name='total' for='quantity price'>24</output>", '<output name=total for="quantity price">24</output>'],
      explanation: {
        en: 'An output shows a calculated result; for lists the IDs of the controls used in the calculation, separated by spaces. The element does not calculate by itself and does not submit a value.',
        da: 'Et output viser et beregnet resultat; for angiver id’erne på de kontroller, der indgår i beregningen, adskilt af mellemrum. Elementet beregner ikke selv og indsender ikke en værdi.',
      },
    }),
  ],
};
