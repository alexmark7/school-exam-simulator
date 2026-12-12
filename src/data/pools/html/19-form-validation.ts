import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.19-form-validation';
const b = poolBuilder('web1', noteId, ['web1.html-forms']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Built-in constraints
    b.single({
      slug: 'required-blocks-submit',
      section: 'Built-in constraints',
      prompt: {
        en: 'The user leaves the email field empty and clicks Subscribe. What happens before anything is sent to the server?',
        da: 'Brugeren lader e-mail-feltet stå tomt og klikker på Subscribe. Hvad sker der, før noget sendes til serveren?',
      },
      code: '<form action="/subscribe" method="post">\n    <label for="email">Email (required)</label>\n    <input type="email" id="email" name="email" required>\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      options: [
        { en: 'The browser blocks the submission and asks for a value.', da: 'Browseren blokerer indsendelsen og beder om en værdi.' },
        { en: 'The empty value is sent, and the server rejects it.', da: 'Den tomme værdi sendes, og serveren afviser den.' },
        { en: 'The field is filled with the label text and submitted.', da: 'Feltet udfyldes med etikettens tekst og indsendes.' },
        { en: 'The submit button is disabled, so nothing happens.', da: 'Submit-knappen er deaktiveret, så der sker intet.' },
      ],
      answer: 0,
      explanation: {
        en: 'required is a built-in constraint: an empty field blocks ordinary submission in the browser. The request never reaches the server, which is why the server still has to check the value again.',
        da: 'required er en indbygget begrænsning: et tomt felt blokerer den almindelige indsendelse i browseren. Anmodningen når aldrig frem til serveren, og derfor skal serveren stadig tjekke værdien igen.',
      },
    }),
    { ...b.match({
      slug: 'constraint-rejects-value',
      section: 'Built-in constraints',
      prompt: {
        en: 'A form has an email field (type="email"), a number field with min="1", max="10", step="1" and required, and a text field with minlength="3". Match each constraint to a value it rejects.',
        da: 'En formular har et e-mail-felt (type="email"), et talfelt med min="1", max="10", step="1" og required samt et tekstfelt med minlength="3". Match hver begrænsning med en værdi, den afviser.',
      },
      pairs: [
        [{ code: 'required' }, { en: 'Fails when the required number field is left empty.', da: 'Afviser et tomt talfelt.' }],
        [{ code: 'type="email"' }, { en: 'Fails for a value such as "hello".', da: 'Afviser en værdi som "hello".' }],
        [{ code: 'max="10"' }, { en: 'Fails for the value 12.', da: 'Afviser værdien 12.' }],
        [{ code: 'step="1"' }, { en: 'Fails for the value 4.5.', da: 'Afviser værdien 4,5.' }],
        [{ code: 'minlength="3"' }, { en: 'Fails for the text "ab".', da: 'Afviser teksten "ab".' }],
      ],
      explanation: {
        en: 'Each built-in constraint tests one thing: presence, format, bounds, step and text length. 4.5 lies between the bounds but not on the step, 12 breaks max, and "ab" is shorter than minlength="3".',
        da: 'Hver indbygget begrænsning tester én ting: tilstedeværelse, format, grænser, step og tekstlængde. 4,5 ligger mellem grænserne, men ikke på et trin, 12 overskrider max, og "ab" er kortere end minlength="3".',
      },
    }), retired: true },
    b.multi({
      slug: 'constraint-rejects-values-code',
      section: 'Built-in constraints',
      prompt: {
        en: 'For each value below, assume the other fields contain valid values. Which values does the browser reject? Select all that apply.',
        da: 'For hver værdi nedenfor antages det, at de øvrige felter indeholder gyldige værdier. Hvilke værdier afviser browseren? Vælg alle, der passer.',
      },
      code: '<form action="/join" method="post">\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email" required>\n    <label for="age">Age</label>\n    <input type="number" id="age" name="age" min="1" max="10" step="1" required>\n    <label for="nickname">Nickname</label>\n    <input type="text" id="nickname" name="nickname" minlength="3">\n</form>',
      language: 'html',
      options: [
        { en: 'Email: hello', da: 'E-mail: hello' },
        { en: 'Age: 12', da: 'Alder: 12' },
        { en: 'Age: 4.5', da: 'Alder: 4,5' },
        { en: 'Nickname: Ada', da: 'Kaldenavn: Ada' },
        { en: 'Age: 5', da: 'Alder: 5' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The email field rejects `hello` because it is not an email address. The age field rejects `12` because it is above max="10", and `4.5` because step="1" allows only whole increments from min="1". `Ada` satisfies minlength="3", and `5` is inside the age bounds.',
        da: 'E-mailfeltet afviser `hello`, fordi det ikke er en e-mailadresse. Alderfeltet afviser `12`, fordi værdien er over max="10", og `4,5`, fordi step="1" kun tillader hele trin fra min="1". `Ada` opfylder minlength="3", og `5` ligger inden for aldersgrænserne.',
      },
    }),
    { ...b.typed({
      slug: 'bounds-and-required',
      section: 'Built-in constraints',
      prompt: {
        en: 'Complete the input so the field must be filled in and only accepts numbers from 18 to 120.',
        da: 'Udfyld inputfeltet, så det skal udfyldes og kun accepterer tal fra 18 til 120.',
      },
      code: '<label for="age">Age</label>\n<input type="number" id="age" name="age" {{answer}}>',
      language: 'html',
      expected: 'min="18" max="120" required',
      alternatives: [
        'required min="18" max="120"',
        'max="120" min="18" required',
        'required max="120" min="18"',
        'min=18 max=120 required',
        'required min=18 max=120',
        "min='18' max='120' required",
      ],
      explanation: {
        en: 'min="18" and max="120" bound the value, and required makes the field mandatory. A value of 12 would fail min, 130 would fail max, and an empty field would fail required.',
        da: 'min="18" og max="120" sætter grænserne for værdien, og required gør feltet obligatorisk. Værdien 12 ville fejle på min, 130 ville fejle på max, og et tomt felt ville fejle på required.',
      },
    }), retired: true },
    { ...b.tokens({
      slug: 'bounds-and-required-attributes',
      section: 'Built-in constraints',
      prompt: {
        en: 'Choose the attributes that make this field required with a minimum of 18 and a maximum of 120.',
        da: 'Vælg de attributter, der gør feltet obligatorisk med en nedre grænse på 18 og en øvre grænse på 120.',
      },
      code: '<label for="age">Age</label>\n<input type="number" id="age" name="age" {{attributes}}>',
      tokens: ['min="18" max="120" required', 'min="18" max="120"', 'minlength="18" maxlength="120" required', 'min="18" step="120" required'],
      answers: { attributes: 0 },
      explanation: {
        en: '`min="18"` and `max="120"` set the numeric limits. `required` makes an empty field invalid. The order of these attributes is flexible.',
        da: '`min="18"` og `max="120"` sætter talgrænserne. `required` gør et tomt felt ugyldigt. Attributterne kan stå i vilkårlig rækkefølge.',
      },
    }), retired: true },
    b.tokens({
      slug: 'bounds-and-required-attributes-html',
      section: 'Built-in constraints',
      prompt: {
        en: 'Choose the attribute set that makes the age field mandatory and limits it to values from 18 through 120.',
        da: 'Vælg det attributsæt, der gør alderfeltet obligatorisk og begrænser det til værdier fra 18 til 120.',
      },
      code: '<label for="age">Age</label>\n<input type="number" id="age" name="age" {{attributes}}>',
      language: 'html',
      tokens: ['min="18" max="120" required', 'min="18" max="120"', 'minlength="18" maxlength="120" required', 'min="18" step="120" required'],
      answers: { attributes: 0 },
      explanation: {
        en: '`min="18"` and `max="120"` set the numeric limits, and `required` makes an empty field invalid. The order of these attributes is flexible.',
        da: '`min="18"` og `max="120"` sætter talgrænserne, og `required` gør et tomt felt ugyldigt. Attributterne kan stå i vilkårlig rækkefølge.',
      },
    }),
    b.bug({
      slug: 'minlength-on-number',
      section: 'Built-in constraints',
      prompt: {
        en: 'Values like 0 must be rejected, but the browser accepts them and submits. Mark the line with the bug.',
        da: 'Værdier som 0 skal afvises, men browseren accepterer dem og indsender. Markér linjen med fejlen.',
      },
      code: '<form action="/order" method="post">\n    <label for="quantity">Quantity</label>\n    <input type="number" id="quantity" name="quantity" minlength="1" required>\n    <button type="submit">Order</button>\n</form>',
      language: 'html',
      line: 3,
      explanation: {
        en: 'Line 3: minlength is a text-length limit and does not apply to type="number". The numeric lower bound is min="1".',
        da: 'Linje 3: minlength er en grænse for tekstlængde og gælder ikke for type="number". Den numeriske nedre grænse er min="1".',
      },
    }),
    { ...b.matrix({
      slug: 'constraints-true-false',
      section: 'Built-in constraints',
      prompt: {
        en: 'Is each statement about the built-in constraints true or false?',
        da: 'Er hvert udsagn om de indbyggede begrænsninger sandt eller falsk?',
      },
      rows: [
        [{ en: 'A value of 4.5 fails when min="1" and step="1" are set.', da: 'Værdien 4,5 fejler, når min="1" og step="1" er sat.' }, 0],
        [{ en: "Passing the browser's email format check proves the address exists.", da: 'Et godkendt e-mailformat beviser, at adressen findes.' }, 1],
        [{ en: 'minlength on an optional text field makes the empty value invalid.', da: 'minlength på et valgfrit tekstfelt gør den tomme værdi ugyldig.' }, 1],
        [{ en: 'The step is measured from a type-dependent base, usually min when provided.', da: 'Step måles fra et typeafhængigt udgangspunkt, normalt min, når den er angivet.' }, 0],
        [{ en: 'The server must validate again, because browser checks can be bypassed or changed.', da: 'Serveren skal validere igen, fordi browserens tjek kan omgås eller ændres.' }, 0],
      ],
      explanation: {
        en: 'The step check starts at its base (usually min), so 4.5 misses the 1, 2, 3 … sequence. A format check does not prove the address exists, an optional empty field stays valid, and client-side checks are no substitute for the server.',
        da: 'Kontrollen af step starter ved sit udgangspunkt (normalt min), så 4,5 ikke rammer rækken 1, 2, 3 …. En formatkontrol beviser ikke, at e-mailadressen findes, et valgfrit tomt felt forbliver gyldigt, og kontrol i klienten erstatter ikke serveren.',
      },
    }), retired: true },
    b.multi({
      slug: 'constraint-statements-code',
      section: 'Built-in constraints',
      prompt: {
        en: 'Which statements about this form are true? Select all that apply.',
        da: 'Hvilke udsagn om denne formular er sande? Vælg alle, der passer.',
      },
      code: '<form action="/join" method="post">\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email" required>\n    <label for="age">Age</label>\n    <input type="number" id="age" name="age" min="1" max="10" step="1" required>\n    <label for="nickname">Nickname</label>\n    <input type="text" id="nickname" name="nickname" minlength="3">\n</form>',
      language: 'html',
      options: [
        { en: 'An empty required age field blocks ordinary submission.', da: 'Et tomt, påkrævet alderfelt blokerer den almindelige indsendelse.' },
        { en: 'The nickname field rejects `ab` because minlength="3" is set.', da: 'Kaldenavnsfeltet afviser `ab`, fordi minlength="3" er sat.' },
        { en: 'The nickname field rejects an empty value because minlength="3" is set.', da: 'Kaldenavnsfeltet afviser en tom værdi, fordi minlength="3" er sat.' },
        { en: 'Passing the email format check proves that the address exists.', da: 'Et godkendt e-mailformat beviser, at adressen findes.' },
        { en: 'The server must validate again because browser checks can be bypassed.', da: 'Serveren skal validere igen, fordi browserens tjek kan omgås.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'The required age field blocks an empty submission, and `ab` is shorter than minlength="3". An empty optional nickname stays valid, the email format check does not prove the address exists, and client-side checks can be bypassed, so the server must validate again.',
        da: 'Det påkrævede alderfelt blokerer en tom indsendelse, og `ab` er kortere end minlength="3". Et tomt, valgfrit kaldenavn forbliver gyldigt, e-mailformatkontrollen beviser ikke, at adressen findes, og klientens tjek kan omgås, så serveren skal validere igen.',
      },
    }),
    b.single({
      slug: 'js-length-assignment',
      section: 'Built-in constraints',
      prompt: {
        en: 'A script sets a text field with maxlength="10" to a 40-character value and submits the form. What does native validation report, and what should the developer do?',
        da: 'Et script sætter et tekstfelt med maxlength="10" til en værdi på 40 tegn og indsender formularen. Hvad rapporterer den indbyggede validering, og hvad skal udvikleren gøre?',
      },
      code: '<form action="/profile" method="post">\n    <label for="nickname">Nickname</label>\n    <input id="nickname" name="nickname" maxlength="10">\n    <button type="submit">Save</button>\n</form>\n<script>\n    const field = document.querySelector("#nickname")\n    field.value = "x".repeat(40)\n    field.form.requestSubmit()\n</script>',
      language: 'html',
      options: [
        { en: 'Native validation accepts the value, so the server must enforce the length limit itself.', da: 'Den indbyggede validering accepterer værdien, så serveren skal selv håndhæve længdegrænsen.' },
        { en: 'Native validation reports tooLong, so the server can trust the browser check.', da: 'Den indbyggede validering rapporterer tooLong, så serveren kan stole på browserens tjek.' },
        { en: 'maxlength truncates the assigned value to 10 characters, so no extra check is needed.', da: 'maxlength afkorter den tildelte værdi til 10 tegn, så der er ikke behov for et ekstra tjek.' },
        { en: 'The browser blocks the assignment and keeps the previous value.', da: 'Browseren blokerer tildelingen og beholder den tidligere værdi.' },
      ],
      answer: 0,
      explanation: {
        en: 'Setting value with JavaScript does not apply maxlength: the 40-character value is accepted and validity.tooLong stays false. Browser checks can be bypassed or changed, so the server must validate the length again.',
        da: 'Når value sættes med JavaScript, gælder maxlength ikke: værdien på 40 tegn accepteres, og validity.tooLong forbliver false. Browserens tjek kan omgås eller ændres, så serveren skal validere længden igen.',
      },
    }),

    // `pattern`
    b.single({
      slug: 'whole-value-match',
      section: '`pattern`',
      prompt: {
        en: 'An input has pattern="[0-9]{4}". Which value passes the browser check?',
        da: 'Et inputfelt har pattern="[0-9]{4}". Hvilken værdi består browserens tjek?',
      },
      code: '<label for="postal">Danish postal code (four digits)</label>\n<input type="text" id="postal" name="postal" inputmode="numeric"\n       pattern="[0-9]{4}" required aria-describedby="postal-hint">\n<p id="postal-hint">For example, 2100.</p>',
      language: 'html',
      options: [
        { en: '2100', da: '2100' },
        { en: '210', da: '210' },
        { en: 'DK-2100', da: 'DK-2100' },
        { en: '21000', da: '21000' },
      ],
      answer: 0,
      explanation: {
        en: 'The pattern must match the whole value: exactly four digits. 210 has too few, DK-2100 has letters around them, and 21000 has one digit too many.',
        da: 'Mønsteret skal passe på hele værdien: præcis fire cifre. 210 har for få, DK-2100 har bogstaver omkring dem, og 21000 har én for meget.',
      },
    }),
    { ...b.matrix({
      slug: 'pattern-facts',
      section: '`pattern`',
      prompt: {
        en: 'Is each statement about the pattern attribute true or false?',
        da: 'Er hvert udsagn om pattern-attributten sandt eller falsk?',
      },
      rows: [
        [{ en: 'The pattern matches the whole value, so ^ and $ anchors are unnecessary.', da: 'Mønsteret passer på hele værdien, så forankringerne ^ og $ er unødvendige.' }, 0],
        [{ en: 'The attribute contains slash delimiters and flags, like a JavaScript regex literal.', da: 'Attributten indeholder skråstregs-afgrænsere og flag, som et regex-literal i JavaScript.' }, 1],
        [{ en: 'pattern uses JavaScript regular-expression syntax with Unicode-aware v mode.', da: 'pattern bruger syntaksen fra JavaScripts regulære udtryk med Unicode-bevidst v-tilstand.' }, 0],
        [{ en: 'Format instructions belong in visible text rather than a title tooltip.', da: 'Formatinstruktioner hører hjemme i synlig tekst frem for i et title-tooltip.' }, 0],
      ],
      explanation: {
        en: 'The attribute holds only the pattern, written in JavaScript regular-expression syntax (v mode); anchors are unnecessary because the match covers the whole value. Explain the format in visible text, not just a tooltip.',
        da: 'Attributten indeholder kun mønsteret, skrevet i syntaksen for JavaScripts regulære udtryk (v-tilstand); forankringer er unødvendige, fordi sammenligningen gælder hele værdien. Forklar formatet i synlig tekst, ikke kun i et tooltip.',
      },
    }), retired: true },
    b.multi({
      slug: 'pattern-statements-code',
      section: '`pattern`',
      prompt: {
        en: 'Which statements about this field are true? Select all that apply.',
        da: 'Hvilke udsagn om dette felt er sande? Vælg alle, der passer.',
      },
      code: '<label for="postal">Postal code</label>\n<input type="text" id="postal" name="postal" pattern="[0-9]{4}" required>\n<p id="postal-hint">Four digits, for example 2100.</p>',
      language: 'html',
      options: [
        { en: 'The value `2100` passes the pattern.', da: 'Værdien `2100` består mønsteret.' },
        { en: 'The value `210` passes because the pattern matches part of the value.', da: 'Værdien `210` består, fordi mønsteret matcher en del af værdien.' },
        { en: 'The pattern is written with slash delimiters, like `/.../`.', da: 'Mønsteret skrives med skråstreger som afgrænsere, som `/.../`.' },
        { en: '`^` and `$` are unnecessary because the whole value must match.', da: '`^` og `$` er unødvendige, fordi hele værdien skal matche.' },
        { en: 'A visible hint is better than relying on a `title` tooltip.', da: 'Et synligt hint er bedre end at stole på en `title`-tooltip.' },
      ],
      answers: [0, 3, 4],
      explanation: {
        en: '`2100` is exactly four digits, so it passes. The match covers the whole value, which is why `210` fails and `^`/`$` are unnecessary; the attribute takes no slash delimiters. Format guidance belongs in visible text, not only in a tooltip.',
        da: '`2100` er præcis fire cifre og består derfor. Sammenligningen gælder hele værdien, og derfor fejler `210`, mens `^`/`$` er unødvendige; attributten tager ingen skråstreger som afgrænsere. Formatvejledning hører hjemme i synlig tekst, ikke kun i en tooltip.',
      },
    }),
    { ...b.typed({
      slug: 'four-digit-pattern',
      section: '`pattern`',
      prompt: {
        en: 'Complete the attribute so the field only accepts exactly four digits. The match covers the whole value.',
        da: 'Udfyld attributten, så feltet kun accepterer præcis fire cifre. Sammenligningen gælder hele værdien.',
      },
      code: '<label for="postal">Danish postal code (four digits)</label>\n<input type="text" id="postal" name="postal" inputmode="numeric" {{answer}} required>',
      language: 'html',
      expected: 'pattern="[0-9]{4}"',
      alternatives: [
        'pattern="\\d{4}"',
        'pattern="^[0-9]{4}$"',
        'pattern="^\\d{4}$"',
        'pattern="[0-9][0-9][0-9][0-9]"',
      ],
      explanation: {
        en: 'The attribute holds only the pattern, without slash delimiters or flags. The browser compiles it as a JavaScript regular expression in v mode, so \\d also means ASCII digits, and ^ and $ are unnecessary because the whole value must match.',
        da: 'Attributten indeholder kun mønsteret, uden skråstregs-afgrænsere eller flag. Browseren kompilerer det som et regulært udtryk i JavaScript med v-flaget, så \\d også betyder ASCII-cifre, og ^ og $ er unødvendige, fordi hele værdien skal passe.',
      },
    }), retired: true },
    { ...b.tokens({
      slug: 'four-digit-pattern-attribute',
      section: '`pattern`',
      prompt: {
        en: 'Choose the attribute that makes the required field accept exactly four digits.',
        da: 'Vælg den attribut, der får det obligatoriske felt til kun at acceptere præcis fire cifre.',
      },
      code: '<label for="postal">Danish postal code (four digits)</label>\n<input type="text" id="postal" name="postal" inputmode="numeric"\n       {{pattern}} required>',
      tokens: ['pattern="[0-9]{4}"', 'pattern="[0-9]+"', 'maxlength="4"', 'pattern="/[0-9]{4}/"'],
      answers: { pattern: 0 },
      explanation: {
        en: '`[0-9]{4}` matches four digits. The `pattern` attribute tests the whole value and takes the expression directly, without regex delimiters. `required` already rules out an empty value.',
        da: '`[0-9]{4}` matcher fire cifre. Attributten `pattern` tester hele værdien og får udtrykket direkte uden skråstreger som afgrænsere. `required` udelukker allerede en tom værdi.',
      },
    }), retired: true },
    b.tokens({
      slug: 'four-digit-pattern-attribute-html',
      section: '`pattern`',
      prompt: {
        en: 'Choose the attribute that makes the postal-code field required and accept exactly four digits.',
        da: 'Vælg den attribut, der gør postnummerfeltet obligatorisk og kun accepterer præcis fire cifre.',
      },
      code: '<label for="postal">Danish postal code (four digits)</label>\n<input type="text" id="postal" name="postal" inputmode="numeric"\n       {{pattern}} required>',
      language: 'html',
      tokens: ['pattern="[0-9]{4}"', 'pattern="[0-9]+"', 'maxlength="4"', 'pattern="/[0-9]{4}/"'],
      answers: { pattern: 0 },
      explanation: {
        en: '`[0-9]{4}` matches four digits. The `pattern` attribute tests the whole value and takes the expression directly, without regex delimiters. `required` already rules out an empty value.',
        da: '`[0-9]{4}` matcher fire cifre. Attributten `pattern` tester hele værdien og får udtrykket direkte uden skråstreger som afgrænsere. `required` udelukker allerede en tom værdi.',
      },
    }),
    b.multi({
      slug: 'pattern-practice',
      section: '`pattern`',
      prompt: {
        en: 'A developer adds `pattern="[0-9]{4}"` to a Danish postal-code field. Which choices keep the pattern appropriate and understandable? Select all that apply.',
        da: 'En udvikler tilføjer `pattern="[0-9]{4}"` til et dansk postnummerfelt. Hvilke valg holder mønsteret hensigtsmæssigt og forståeligt? Vælg alle, der passer.',
      },
      options: [
        { en: 'Put format instructions in visible text next to the field.', da: 'Skrive formatinstruktioner i synlig tekst ved siden af feltet.' },
        { en: 'Keep restrictions appropriate to the data.', da: 'Holde begrænsningerne passende i forhold til dataene.' },
        { en: 'Rely on the title tooltip to explain a strict pattern.', da: 'Stole på title-tooltippen som forklaring på et stramt mønster.' },
        { en: 'Wrap the pattern in slashes and add the g flag.', da: 'Omslutte mønsteret med skråstreger og tilføje g-flaget.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A visible hint can say “Four digits, for example 2100”, and a four-digit restriction fits a Danish postal code. A title tooltip alone is not enough, and the `pattern` attribute takes the expression directly, without slashes or flags.',
        da: 'Et synligt hint kan sige “Fire cifre, for eksempel 2100”, og en firecifret begrænsning passer til et dansk postnummer. En title-tooltip alene er ikke nok, og attributten `pattern` får udtrykket direkte uden skråstreger eller flag.',
      },
    }),

    // Validation states in CSS
    { ...b.matrix({
      slug: 'css-states-facts',
      section: 'Validation states in CSS',
      prompt: {
        en: 'Is each statement about the validation pseudo-classes true or false?',
        da: 'Er hvert udsagn om validerings-pseudo-klasserne sandt eller falsk?',
      },
      rows: [
        [{ en: 'An empty required input already matches :invalid on load.', da: 'Et tomt, påkrævet inputfelt matcher allerede :invalid ved indlæsning.' }, 0],
        [{ en: ':user-valid and :user-invalid wait for user interaction or a submission attempt.', da: ':user-valid og :user-invalid venter på brugerinteraktion eller et indsendelsesforsøg.' }, 0],
        [{ en: 'input:not(:placeholder-shown):invalid works as intended on every required field.', da: 'input:not(:placeholder-shown):invalid virker, som det skal, på alle påkrævede felter.' }, 1],
        [{ en: 'Colour alone is enough to explain an error to the user.', da: 'Farve alene er nok til at forklare en fejl for brugeren.' }, 1],
      ],
      explanation: {
        en: ':valid and :invalid reflect the current constraint state, even before editing, while :user-valid and :user-invalid wait for interaction. The :placeholder-shown trick only works as intended for fields that actually have a placeholder, and colour needs accompanying text that says how to correct the value.',
        da: ':valid og :invalid afspejler den aktuelle begrænsningstilstand, også før redigering, mens :user-valid og :user-invalid venter på interaktion. :placeholder-shown-tricket virker kun, som det skal, for felter, der faktisk har en placeholder, og farven behøver ledsagende tekst med en forklaring på, hvordan værdien rettes.',
      },
    }), retired: true },
    b.multi({
      slug: 'validity-state-values',
      section: 'Validation states in CSS',
      prompt: {
        en: 'The fields below hold the values in the options. Which fields match `:valid` right now? Select all that apply.',
        da: 'Felterne nedenfor indeholder værdierne i valgmulighederne. Hvilke felter matcher `:valid` lige nu? Vælg alle, der passer.',
      },
      code: '<form>\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email" required>\n    <label for="age">Age</label>\n    <input type="number" id="age" name="age" min="18" max="65">\n    <label for="phone">Phone</label>\n    <input type="tel" id="phone" name="phone" pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}">\n</form>',
      language: 'html',
      options: [
        { en: 'Email: ada@example.com', da: 'E-mail: ada@example.com' },
        { en: 'Email: ada@', da: 'E-mail: ada@' },
        { en: 'Age: 17', da: 'Alder: 17' },
        { en: 'Age: 18', da: 'Alder: 18' },
        { en: 'Phone: 123-45-678', da: 'Telefon: 123-45-678' },
      ],
      answers: [0, 3, 4],
      explanation: {
        en: '`:valid` reflects the current constraint state. `ada@example.com` is a valid email, while `ada@` is not. Age 17 is below min="18", while 18 is inside the range. `123-45-678` matches the 3-2-3 phone pattern.',
        da: '`:valid` afspejler den aktuelle begrænsningstilstand. `ada@example.com` er en gyldig e-mailadresse, mens `ada@` ikke er. Alder 17 ligger under min="18", mens 18 er inden for intervallet. `123-45-678` matcher telefonmønsteret 3-2-3.',
      },
    }),
    b.single({
      slug: 'out-of-range-selector',
      section: 'Validation states in CSS',
      prompt: {
        en: 'A number input has min="1" and max="10" and currently holds 12. Which pseudo-class specifically reflects that the value lies outside the bounds?',
        da: 'Et inputfelt af typen number har min="1" og max="10" og indeholder i øjeblikket 12. Hvilken pseudo-klasse udtrykker specifikt, at værdien ligger uden for grænserne?',
      },
      code: '<label for="quantity">Quantity (1–10)</label>\n<input type="number" id="quantity" name="quantity" min="1" max="10" step="1" required>',
      language: 'html',
      options: [
        { en: ':out-of-range', da: ':out-of-range' },
        { en: ':in-range', da: ':in-range' },
        { en: ':required', da: ':required' },
        { en: ':user-invalid', da: ':user-invalid' },
      ],
      answer: 0,
      explanation: {
        en: ':out-of-range matches when a numeric or date value is outside min and max; :in-range is its opposite. The value also matches :invalid, but only :out-of-range names the bound problem.',
        da: ':out-of-range matcher, når en numerisk værdi eller dato ligger uden for min og max; :in-range er det modsatte. Værdien matcher også :invalid, men kun :out-of-range udtrykker grænseproblemet.',
      },
    }),
    b.typed({
      slug: 'user-invalid-rule',
      section: 'Validation states in CSS',
      prompt: {
        en: 'Complete the selector so the red border applies only after the user has interacted with the field or a submission was attempted — not to untouched fields.',
        da: 'Udfyld selektoren, så den røde kant først gælder, efter brugeren har interageret med feltet eller forsøgt at indsende — ikke for urørte felter.',
      },
      code: 'input:{{answer}} {\n    border-color: #b00020;\n}',
      language: 'css',
      expected: 'user-invalid',
      explanation: {
        en: ':user-invalid waits for user interaction or a submission attempt. Plain :invalid would already mark untouched empty required fields red on load.',
        da: ':user-invalid venter på brugerinteraktion eller et indsendelsesforsøg. Almindelig :invalid ville allerede ved indlæsning markere de urørte, tomme påkrævede felter med rødt.',
      },
    }),
    b.multi({
      slug: 'untouched-field-selectors',
      section: 'Validation states in CSS',
      prompt: {
        en: 'The page has just loaded and nobody has touched the form. Which selectors match the empty required field right now? Select all that apply.',
        da: 'Siden er lige blevet indlæst, og ingen har rørt formularen. Hvilke selektorer matcher det tomme påkrævede felt lige nu? Vælg alle, der passer.',
      },
      code: '<input type="email" required>',
      language: 'html',
      options: [
        { en: 'input:invalid', da: 'input:invalid' },
        { en: 'input:required', da: 'input:required' },
        { en: 'input:user-invalid', da: 'input:user-invalid' },
        { en: 'input:out-of-range', da: 'input:out-of-range' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'On load the empty required field already matches :invalid, and :required identifies required fields. :user-invalid waits for interaction or a submit attempt, and :out-of-range applies only to numeric or date bounds.',
        da: 'Ved indlæsning matcher det tomme påkrævede felt allerede :invalid, og :required identificerer påkrævede felter. :user-invalid venter på interaktion eller et indsendelsesforsøg, og :out-of-range gælder kun grænser for tal og datoer.',
      },
    }),

    // Constraint Validation API
    { ...b.match({
      slug: 'validity-flags',
      section: 'Constraint Validation API',
      prompt: {
        en: 'Match each validity flag to the situation that makes it true.',
        da: 'Match hvert validity-flag med den situation, der gør det sandt.',
      },
      pairs: [
        [{ code: 'valueMissing' }, { en: 'The field is empty, but a value is required.', da: 'Feltet er tomt, men der kræves en værdi.' }],
        [{ code: 'typeMismatch' }, { en: 'The value has the wrong format for the field type.', da: 'Værdien har forkert format for felttypen.' }],
        [{ code: 'tooShort' }, { en: 'The text is shorter than minlength allows.', da: 'Teksten er kortere, end minlength tillader.' }],
        [{ code: 'stepMismatch' }, { en: 'The value is not on an allowed increment.', da: 'Værdien ligger ikke på et tilladt trin.' }],
        [{ code: 'customError' }, { en: 'A message was set with setCustomValidity().', da: 'Der er sat en besked med setCustomValidity().' }],
      ],
      explanation: {
        en: 'The validity object has one flag per constraint plus valid. valueMissing, typeMismatch, tooShort and stepMismatch correspond to required, the type, minlength and step, and customError is true while a custom message is set.',
        da: 'validity-objektet har ét flag pr. begrænsning plus valid. valueMissing, typeMismatch, tooShort og stepMismatch svarer til required, typen, minlength og step, og customError er sand, mens der er sat en tilpasset besked.',
      },
    }), retired: true },
    b.multi({
      slug: 'validity-flags-code',
      section: 'Constraint Validation API',
      prompt: {
        en: 'The age field has min="18", max="65", step="1" and required. Its value is set to 16.5. Which statements about `age.validity` are true right now? Select all that apply.',
        da: 'Alderfeltet har min="18", max="65", step="1" og required. Dets værdi sættes til 16,5. Hvilke udsagn om `age.validity` er sande lige nu? Vælg alle, der passer.',
      },
      code: '<label for="age">Age</label>\n<input id="age" type="number" min="18" max="65" step="1" required>\n<script>\n    const age = document.querySelector("#age")\n    age.value = "16.5"\n</script>',
      language: 'html',
      options: [
        { en: '`rangeUnderflow` is true.', da: '`rangeUnderflow` er sand.' },
        { en: '`stepMismatch` is true.', da: '`stepMismatch` er sand.' },
        { en: '`valid` is false.', da: '`valid` er falsk.' },
        { en: '`valueMissing` is true.', da: '`valueMissing` er sand.' },
        { en: '`typeMismatch` is true.', da: '`typeMismatch` er sand.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '16.5 is below min="18", so `rangeUnderflow` is true. It is not a whole step from 18, so `stepMismatch` is also true. With a failing constraint, `valid` is false. The field has a value, so `valueMissing` is false, and 16.5 is a valid number, so `typeMismatch` is false.',
        da: '16,5 ligger under min="18", så `rangeUnderflow` er sand. Værdien ligger ikke på et helt trin fra 18, så `stepMismatch` er også sand. Når en begrænsning fejler, er `valid` falsk. Feltet har en værdi, så `valueMissing` er falsk, og 16,5 er et gyldigt tal, så `typeMismatch` er falsk.',
      },
    }),
    b.bug({
      slug: 'valid-vs-typemismatch',
      section: 'Constraint Validation API',
      prompt: {
        en: 'The custom message should appear only when the address has the wrong format, but it also appears when the field is simply empty. Mark the line with the bug.',
        da: 'Den tilpassede besked skal kun vises, når e-mailadressen har forkert format, men den vises også, når feltet bare er tomt. Markér linjen med fejlen.',
      },
      code: 'const email = document.querySelector("#email")\n\nemail.addEventListener("input", () => {\n    email.setCustomValidity("")\n    if (!email.validity.valid) {\n        email.setCustomValidity("Enter an address such as name@example.com.")\n    }\n})',
      language: 'javascript',
      line: 5,
      explanation: {
        en: 'Line 5 checks !valid, which is true for every kind of failure, including an empty required field. To single out the format, check validity.typeMismatch instead.',
        da: 'Linje 5 tjekker !valid, som er sand for alle slags fejl, også et tomt, påkrævet felt. For kun at ramme formatet skal der i stedet tjekkes validity.typeMismatch.',
      },
    }),
    b.single({
      slug: 'formnovalidate-on-button',
      section: 'Constraint Validation API',
      prompt: {
        en: 'A form has both a Subscribe button and a Save draft button, and only the draft may submit without validation. What is written on the Save draft button?',
        da: 'En formular har både en Subscribe-knap og en Save draft-knap, og kun kladden må indsende uden validering. Hvad skrives på Save draft-knappen?',
      },
      code: '<form action="/entry" method="post">\n    <label for="title">Title (required)</label>\n    <input type="text" id="title" name="title" required>\n    <button type="submit">Subscribe</button>\n    <button type="submit">Save draft</button>\n</form>',
      language: 'html',
      options: [
        { en: 'formnovalidate', da: 'formnovalidate' },
        { en: 'novalidate', da: 'novalidate' },
        { en: 'validate="false"', da: 'validate="false"' },
        { en: 'required="false"', da: 'required="false"' },
      ],
      answer: 0,
      explanation: {
        en: 'novalidate on the form element skips validation for the whole form; formnovalidate on a submit button skips it for that button only, so Subscribe stays validated. The API remains available either way.',
        da: 'novalidate på form-elementet springer validering over for hele formularen; formnovalidate på en submit-knap springer den kun over for netop den knap, så Subscribe stadig valideres. API\'et forbliver tilgængeligt uanset.',
      },
    }),
    b.single({
      slug: 'submit-vs-requestsubmit',
      section: 'Constraint Validation API',
      prompt: {
        en: 'A script handles the click by calling form.submit() directly instead of using the submit button. What does that skip?',
        da: 'Et script håndterer klikket ved at kalde form.submit() direkte i stedet for at bruge submit-knappen. Hvad springer det over?',
      },
      options: [
        { en: 'Both the validation and the submit event.', da: 'Både valideringen og submit-hændelsen.' },
        { en: 'Only the validation; the submit event still fires.', da: 'Kun valideringen; submit-hændelsen udløses stadig.' },
        { en: 'Only the submit event; validation still runs.', da: 'Kun submit-hændelsen; valideringen kører stadig.' },
        { en: 'Nothing; it behaves exactly like requestSubmit().', da: 'Intet; den opfører sig præcis som requestSubmit().' },
      ],
      answer: 0,
      explanation: {
        en: 'Direct form.submit() bypasses validation and the submit event. requestSubmit() is the call that follows the normal submission validation.',
        da: 'Direkte form.submit() omgår både validering og submit-hændelsen. requestSubmit() er kaldet, der følger den almindelige indsendelsesvalidering.',
      },
    }),
    b.typed({
      slug: 'clear-custom-message',
      section: 'Constraint Validation API',
      prompt: {
        en: 'Write the statement that clears the email field\'s custom validation message, so the field can become valid again after the user fixes the address.',
        da: 'Skriv sætningen, der rydder e-mail-feltets tilpassede valideringsbesked, så feltet kan blive gyldigt igen, efter brugeren har rettet adressen.',
      },
      code: 'email.addEventListener("input", () => {\n{{answer}}\n    if (email.validity.typeMismatch) {\n        email.setCustomValidity("Enter an address such as name@example.com.")\n    }\n})',
      language: 'javascript',
      expected: 'email.setCustomValidity("")',
      alternatives: ["email.setCustomValidity('')"],
      codeCheck:
        'const email = {\n  validity: { typeMismatch: true },\n  messages: [],\n  setCustomValidity(message) { this.messages.push(message) },\n  addEventListener(type, handler) { this.fire = handler },\n}\nemail.addEventListener("input", () => {\n{{answer}}\n    if (email.validity.typeMismatch) {\n        email.setCustomValidity("Enter an address such as name@example.com.")\n    }\n})\nemail.validity.typeMismatch = false\nemail.fire()\nif (email.messages.length !== 1) throw new Error("the message must be cleared on every input")\nif (email.messages[0] !== "") throw new Error(\'clear with setCustomValidity("")\')\nemail.validity.typeMismatch = true\nemail.fire()\nif (email.messages[email.messages.length - 1] !== "Enter an address such as name@example.com.") throw new Error("the mismatch message is missing")',
      explanation: {
        en: 'A custom message keeps the control invalid until it is cleared with setCustomValidity(""). Clearing on every input lets the field become valid again once the format is fixed.',
        da: 'En tilpasset besked holder kontrollen ugyldig, indtil den ryddes med setCustomValidity(""). At rydde ved hver input gør, at feltet kan blive gyldigt igen, når formatet er rettet.',
      },
    }),

    // Persistent error messages
    b.single({
      slug: 'error-state-updates',
      section: 'Persistent error messages',
      prompt: {
        en: 'The field below shows the state after an error was detected. What must happen when the user corrects the address?',
        da: 'Feltet nedenfor viser tilstanden, efter at en fejl er fundet. Hvad skal der ske, når brugeren retter adressen?',
      },
      code: '<label for="contact-email">Email (required)</label>\n<input type="email" id="contact-email" name="email" value="hello"\n       required aria-invalid="true" aria-describedby="email-error">\n<p id="email-error">Enter an address such as name@example.com.</p>',
      language: 'html',
      options: [
        { en: 'Update the message and aria-invalid as the value changes, and remove the error state when corrected.', da: 'Opdatér beskeden og aria-invalid, når værdien ændres, og fjern fejltilstanden, når den er rettet.' },
        { en: 'Keep aria-invalid="true" from now on, so the error is never forgotten.', da: 'Behold aria-invalid="true" fra nu af, så fejlen ikke glemmes.' },
        { en: 'Remove the paragraph but leave aria-invalid="true".', da: 'Fjern afsnittet, men lad aria-invalid="true" stå.' },
        { en: 'Delete the paragraph and let the browser\'s own popup show the error instead.', da: 'Slet afsnittet og lad browserens egen popup vise fejlen i stedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The shown state is after detecting an error, not the initial state of an untouched form. Both the message and aria-invalid must track the value, and the error state disappears once the value is corrected.',
        da: 'Tilstanden viser en fejl, der allerede er fundet, ikke en urørt formulars starttilstand. Både beskeden og aria-invalid skal følge værdien, og fejltilstanden forsvinder, når værdien er rettet.',
      },
    }),
    b.multi({
      slug: 'persistent-practice',
      section: 'Persistent error messages',
      prompt: {
        en: 'A sign-up form with several fields can fail in many places. Which choices make the feedback usable? Select all that apply.',
        da: 'En tilmeldingsformular med flere felter kan fejle mange steder. Hvilke valg gør tilbagemeldingen brugbar? Vælg alle, der passer.',
      },
      options: [
        { en: 'Keep persistent field-level error text next to each failing field.', da: 'Behold vedvarende fejltekst på feltniveau ved hvert fejlende felt.' },
        { en: 'Show an error summary when several fields fail.', da: 'Vis en fejloversigt, når flere felter fejler.' },
        { en: 'Focus the first invalid field, or a summary that links to the fields.', da: 'Sæt fokus på det første ugyldige felt eller på en oversigt, der henviser til felterne.' },
        { en: 'Disable the submit button until every field is valid.', da: 'Deaktivér submit-knappen, indtil alle felter er gyldige.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Native messages can disappear quickly, so important forms use persistent field-level text plus an error summary when several fields fail, and they focus the first invalid field or a linking summary. Keeping the submit button enabled lets users attempt submission and learn what needs correcting.',
        da: 'Browserens indbyggede beskeder kan forsvinde hurtigt, så vigtige formularer bruger vedvarende fejltekst på feltniveau plus en fejloversigt, når flere felter fejler, og de sætter fokus på det første ugyldige felt eller en oversigt med henvisninger. Lad submit-knappen være aktiv, så brugeren kan forsøge at indsende og se, hvad der skal rettes.',
      },
    }),
    b.single({
      slug: 'aria-invalid-meaning',
      section: 'Persistent error messages',
      prompt: {
        en: 'In this error state, what does aria-invalid="true" signal?',
        da: 'Hvad signalerer aria-invalid="true" i denne fejltilstand?',
      },
      code: '<input type="email" id="contact-email" name="email" value="hello"\n       required aria-invalid="true" aria-describedby="email-error">\n<p id="email-error">Enter an address such as name@example.com.</p>',
      language: 'html',
      options: [
        { en: 'The field\'s current value failed validation.', da: 'Feltets aktuelle værdi fejlede valideringen.' },
        { en: 'The field is required.', da: 'Feltet er påkrævet.' },
        { en: 'The field is hidden from screen readers.', da: 'Feltet er skjult for skærmlæsere.' },
        { en: 'The form has been submitted.', da: 'Formularen er blevet indsendt.' },
      ],
      answer: 0,
      explanation: {
        en: 'aria-invalid marks the field as holding a value that failed validation; it belongs to the error state, not to the initial state of an untouched form. The correction text stays connected through aria-describedby.',
        da: 'aria-invalid markerer, at feltet indeholder en værdi, der fejlede valideringen; attributten hører til fejltilstanden, ikke til en urørt formulars starttilstand. Rettelsesteksten forbliver forbundet via aria-describedby.',
      },
    }),
  ],
};
