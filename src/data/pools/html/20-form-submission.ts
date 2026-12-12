import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.20-form-submission';
const b = poolBuilder('web1', noteId, ['web1.html-forms']);

export const pool: NotePool = {
  noteId,
  questions: [
    // GET and POST
    b.single({
      slug: 'query-parameter-name',
      section: 'GET and POST',
      prompt: {
        en: 'The form is submitted. What is the query parameter called?',
        da: 'Formularen indsendes. Hvad hedder query-parameteren?',
      },
      code: '<form action="/search" method="get">\n    <label for="query">Search</label>\n    <input type="search" id="query" name="q" value="HTML forms">\n    <button type="submit">Search</button>\n</form>',
      language: 'html',
      options: [
        { en: 'q', da: 'q' },
        { en: 'query', da: 'query' },
        { en: 'HTML forms', da: 'HTML forms' },
        { en: 'search', da: 'search' },
      ],
      answer: 0,
      explanation: {
        en: 'The name attribute becomes the parameter name, and the current value becomes its value. The id connects the label to the field but does not name the submitted entry.',
        da: 'name-attributten bliver parameterens navn, og den aktuelle værdi bliver dens værdi. id’et forbinder labelen med feltet, men bruges ikke som navn i indsendelsen.',
      },
    }),
    b.single({
      slug: 'get-is-default',
      section: 'GET and POST',
      prompt: {
        en: 'The form has no method attribute. Which HTTP method does the browser use when the form is submitted?',
        da: 'Formularen har ingen method-attribut. Hvilken HTTP-metode bruger browseren, når formularen indsendes?',
      },
      code: '<form action="/filter">\n    <label for="city">City</label>\n    <input id="city" name="city">\n</form>',
      language: 'html',
      options: [
        { en: 'GET', da: 'GET' },
        { en: 'POST', da: 'POST' },
        { en: 'PUT', da: 'PUT' },
        { en: 'DELETE', da: 'DELETE' },
      ],
      answer: 0,
      explanation: {
        en: 'GET is the default method. Leaving out method therefore gives a GET submission with the entries in the URL query string.',
        da: 'GET er standardmetoden. Uden method får man derfor en GET-indsendelse med felterne i URL’ens query-streng.',
      },
    }),
    b.categorise({
      slug: 'method-by-task',
      section: 'GET and POST',
      prompt: {
        en: 'Sort each task by the method that fits its form.',
        da: 'Sortér hver opgave efter den metode, der passer til dens formular.',
      },
      categories: [
        { en: 'GET', da: 'GET' },
        { en: 'POST', da: 'POST' },
      ],
      items: [
        [{ en: 'Searching a product catalogue', da: 'Søgning i et produktkatalog' }, 0],
        [{ en: 'Filtering a list of courses', da: 'Filtrering af en kursusliste' }, 0],
        [{ en: 'Logging in', da: 'Logind' }, 1],
        [{ en: 'Uploading a profile photo', da: 'Upload af et profilbillede' }, 1],
        [{ en: 'Saving an edited address', da: 'Gemning af en rettet adresse' }, 1],
        [{ en: 'Opening a read-only report', da: 'Åbning af en skrivebeskyttet rapport' }, 0],
      ],
      explanation: {
        en: 'GET is intended for safe, read-only requests such as searches and filters. POST is for state changes such as logging in, saving edits and uploading files.',
        da: 'GET er beregnet til sikre, skrivebeskyttede anmodninger som søgninger og filtre. POST bruges til tilstandsændringer som logind, gemning af ændringer og upload af filer.',
      },
    }),
    { ...b.matrix({
      slug: 'method-properties',
      section: 'GET and POST',
      prompt: {
        en: 'Is each statement about GET and POST true or false?',
        da: 'Er hvert udsagn om GET og POST sandt eller falsk?',
      },
      rows: [
        [{ en: 'A GET result URL can be bookmarked or shared.', da: 'URL’en til et GET-resultat kan bogmærkes eller deles.' }, 0],
        [{ en: 'GET form data is sent in the request body.', da: 'GET-formulardata sendes i requestens body.' }, 1],
        [{ en: 'A GET endpoint is intended for safe, read-only requests.', da: 'Et GET-endpoint er beregnet til sikre, skrivebeskyttede anmodninger.' }, 0],
        [{ en: 'A POST response is normally cached without explicit caching instructions.', da: 'Et POST-svar caches normalt uden udtrykkelige cacheinstruktioner.' }, 1],
        [{ en: 'A GET endpoint may perform a destructive action such as deleting an account.', da: 'Et GET-endpoint må udføre en destruktiv handling som at slette en konto.' }, 1],
      ],
      explanation: {
        en: 'A `GET` form puts its entries in the URL, which you can bookmark or share. Use it for reading, such as a search. A `POST` form sends its entries in the request body; its response usually is not cached without explicit instructions.',
        da: 'En `GET`-formular lægger felterne i URL’en, som du kan bogmærke eller dele. Brug den til at hente oplysninger, f.eks. en søgning. En `POST`-formular sender felterne i anmodningens indhold; svaret gemmes normalt ikke i cache uden en udtrykkelig instruktion.',
      },
    }), retired: true },
    b.multi({
      slug: 'method-properties-code',
      section: 'GET and POST',
      prompt: {
        en: 'The page contains these two forms. Which statements are true? Select all that apply.',
        da: 'Siden indeholder disse to formularer. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: '<form action="/search" method="get">\n    <label for="q">Search</label>\n    <input id="q" name="q" value="css">\n</form>\n\n<form action="/login" method="post">\n    <label for="user">User</label>\n    <input id="user" name="user">\n</form>',
      language: 'html',
      options: [
        { en: 'The GET result URL can be bookmarked or shared.', da: 'URL’en til GET-resultatet kan bogmærkes eller deles.' },
        { en: 'The GET form sends its entries in the request body.', da: 'GET-formularen sender sine felter i requestens body.' },
        { en: 'The GET endpoint is intended for a safe, read-only search.', da: 'GET-endpointet er beregnet til en sikker, skrivebeskyttet søgning.' },
        { en: 'The POST response is normally cached without explicit caching instructions.', da: 'POST-svaret caches normalt uden udtrykkelige cacheinstruktioner.' },
        { en: 'The GET endpoint may perform a destructive action such as deleting an account.', da: 'GET-endpointet må udføre en destruktiv handling som at slette en konto.' },
      ],
      answers: [0, 2],
      explanation: {
        en: 'The search form uses GET, so its entries go in the URL and the result can be bookmarked or shared; a search is safe and read-only. The login form uses POST, whose entries go in the request body. POST responses are not normally cached, and a GET endpoint must not perform a destructive action.',
        da: 'Søgeformularen bruger GET, så felterne havner i URL’en, og resultatet kan bogmærkes eller deles; en søgning er sikker og skrivebeskyttet. Login-formularen bruger POST, hvis felter havner i request-bodyen. POST-svar caches normalt ikke, og et GET-endpoint må ikke udføre en destruktiv handling.',
      },
    }),
    b.single({
      slug: 'method-limits',
      section: 'GET and POST',
      prompt: {
        en: 'A search form uses GET for a long query string, while a photo-upload form uses POST. Which limits apply to the entries each form submits?',
        da: 'En søgeformular bruger GET til en lang query-streng, mens en formular til billedupload bruger POST. Hvilke grænser gælder for de felter, hver formular indsender?',
      },
      options: [
        {
          en: 'GET submissions are limited by browser and server URL limits, while POST submissions are limited by the server’s request-size limit.',
          da: 'GET-indsendelser begrænses af browserens og serverens URL-grænser, mens POST-indsendelser begrænses af serverens grænse for request-størrelsen.',
        },
        {
          en: 'POST submissions are limited by browser and server URL limits, while GET submissions are limited by the server’s request-size limit.',
          da: 'POST-indsendelser begrænses af browserens og serverens URL-grænser, mens GET-indsendelser begrænses af serverens grænse for request-størrelsen.',
        },
        {
          en: 'Neither method limits the submitted entries.',
          da: 'Ingen af metoderne begrænser de indsendte felter.',
        },
        {
          en: 'Both methods are limited only by the server’s request-size limit.',
          da: 'Begge metoder begrænses kun af serverens grænse for request-størrelsen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The search form carries its query in the URL, so browser and server URL limits apply. The upload form carries the photo in the request body, where the server’s request-size limit applies.',
        da: 'Søgeformularen bærer sin forespørgsel i URL’en, så browserens og serverens URL-grænser gælder. Uploadformularen bærer billedet i request-bodyen, hvor serverens grænse for request-størrelsen gælder.',
      },
    }),
    b.multi({
      slug: 'password-methods',
      section: 'GET and POST',
      prompt: {
        en: 'A login form sends a password. Which statements are correct? Select all that apply.',
        da: 'En login-formular sender en adgangskode. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A password in a GET query string can remain in browser history and server logs.',
          da: 'En adgangskode i en GET-query-streng kan blive liggende i browserhistorik og serverlogs.',
        },
        {
          en: 'POST keeps the password out of the address bar, but without HTTPS the body can still be read.',
          da: 'POST holder adgangskoden ude af adresselinjen, men uden HTTPS kan bodyen stadig læses.',
        },
        {
          en: 'POST encrypts the password automatically, so HTTPS is unnecessary.',
          da: 'POST krypterer automatisk adgangskoden, så HTTPS er unødvendigt.',
        },
        {
          en: 'Browser validation keeps the password out of server logs.',
          da: 'Browserens validering holder adgangskoden ude af serverlogs.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Query strings can appear in history, logs and referrer information. POST keeps the value out of the address bar, but the user and receiving server can still access it. HTTPS protects it in transit from network observers.',
        da: 'Query-strenge kan optræde i historik, logs og referrer-oplysninger. POST holder værdien ude af adresselinjen, men brugeren og den modtagende server kan stadig se den. HTTPS beskytter værdien under overførslen mod andre, der overvåger netværket.',
      },
    }),

    // URL-encoded data
    { ...b.single({
      slug: 'default-encoding',
      section: 'URL-encoded data',
      prompt: {
        en: 'A form is submitted with method="post" and its default encoding. Which Content-Type does the request body use?',
        da: 'En formular indsendes med method="post" og sin standardkodning. Hvilken Content-Type bruger requestens body?',
      },
      options: [
        { en: 'application/x-www-form-urlencoded', da: 'application/x-www-form-urlencoded' },
        { en: 'multipart/form-data', da: 'multipart/form-data' },
        { en: 'text/plain', da: 'text/plain' },
        { en: 'application/json', da: 'application/json' },
      ],
      answer: 0,
      explanation: {
        en: 'The default form encoding is application/x-www-form-urlencoded. multipart/form-data is used when the form must send file contents.',
        da: 'Standardkodningen for formularer er application/x-www-form-urlencoded. multipart/form-data bruges, når formularen skal sende filindhold.',
      },
    }), retired: true },
    b.single({
      slug: 'default-encoding-code',
      section: 'URL-encoded data',
      prompt: {
        en: 'The form below is submitted with its default encoding. Which Content-Type does the request body use?',
        da: 'Formularen nedenfor indsendes med sin standardkodning. Hvilken Content-Type bruger requestens body?',
      },
      code: '<form action="/subscribe" method="post">\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email" value="ada@example.com">\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      options: [
        { en: 'application/x-www-form-urlencoded', da: 'application/x-www-form-urlencoded' },
        { en: 'multipart/form-data', da: 'multipart/form-data' },
        { en: 'text/plain', da: 'text/plain' },
        { en: 'application/json', da: 'application/json' },
      ],
      answer: 0,
      explanation: {
        en: 'Because the form has no enctype, the default application/x-www-form-urlencoded is used and the body is `email=ada%40example.com`. multipart/form-data is used when the form must send file contents.',
        da: 'Fordi formularen ikke har nogen enctype, bruges standarden application/x-www-form-urlencoded, og bodyen er `email=ada%40example.com`. multipart/form-data bruges, når formularen skal sende filindhold.',
      },
    }),
    b.single({
      slug: 'encoded-email',
      section: 'URL-encoded data',
      prompt: {
        en: 'Which request body does this submission send?',
        da: 'Hvilken request-body sender denne indsendelse?',
      },
      code: '<form action="/subscribe" method="post">\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email" value="ada@example.com">\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      options: [
        { en: 'email=ada%40example.com', da: 'email=ada%40example.com' },
        { en: 'email=ada@example.com', da: 'email=ada@example.com' },
        { en: 'email=ada+example.com', da: 'email=ada+example.com' },
        { en: 'email=ada%20example.com', da: 'email=ada%20example.com' },
      ],
      answer: 0,
      explanation: {
        en: 'In application/x-www-form-urlencoded, names and values are encoded so special characters do not become separators. The @ sign becomes %40, while a space would become +.',
        da: 'I application/x-www-form-urlencoded kodes navne og værdier, så specialtegn ikke bliver separatorer. @ bliver %40, mens et mellemrum ville blive til +.',
      },
    }),
    b.single({
      slug: 'query-replaced',
      section: 'URL-encoded data',
      prompt: {
        en: 'The user submits the form. Which URL is requested?',
        da: 'Brugeren indsender formularen. Hvilken URL bliver der anmodet om?',
      },
      code: '<form action="/search?lang=en" method="get">\n    <label for="q">Search</label>\n    <input type="search" id="q" name="q" value="css">\n</form>',
      language: 'html',
      options: [
        { en: '/search?q=css', da: '/search?q=css' },
        { en: '/search?lang=en&q=css', da: '/search?lang=en&q=css' },
        { en: '/search?lang=en', da: '/search?lang=en' },
        { en: '/search?q=css&lang=en', da: '/search?q=css&lang=en' },
      ],
      answer: 0,
      explanation: {
        en: 'A GET submission replaces the action URL’s existing query string with the encoded entries. To keep lang=en, the form needs a hidden input named lang with the value en.',
        da: 'En GET-indsendelse erstatter action-URL’ens eksisterende query-streng med de kodede felter. For at beholde lang=en skal formularen have et skjult input med name="lang" og value="en".',
      },
    }),

    // Submitted entries
    b.single({
      slug: 'repeat-names',
      section: 'Submitted entries',
      prompt: {
        en: 'Both checkboxes are checked. Which entries are submitted?',
        da: 'Begge checkboxes er afkrydsede. Hvilke felter sendes med?',
      },
      code: '<label><input type="checkbox" name="topics" value="html" checked> HTML</label>\n<label><input type="checkbox" name="topics" value="css" checked> CSS</label>',
      language: 'html',
      options: [
        { en: 'topics=html&topics=css', da: 'topics=html&topics=css' },
        { en: 'topics=html,css', da: 'topics=html,css' },
        { en: 'topics=html+css', da: 'topics=html+css' },
        { en: 'topics=', da: 'topics=' },
      ],
      answer: 0,
      explanation: {
        en: 'Each selected value gets its own entry with the same name: `topics=html&topics=css`. How the server groups those entries depends on the framework.',
        da: 'Hver valgt værdi får sit eget felt med samme navn: `topics=html&topics=css`. Hvordan felterne grupperes på serveren, afhænger af det anvendte framework.',
      },
    }),
    b.matrix({
      slug: 'contributing-controls',
      section: 'Submitted entries',
      prompt: {
        en: 'Does each control contribute an entry to a native form submission?',
        da: 'Bidrager hvert kontrolelement med et felt i en native formularindsendelse?',
      },
      rows: [
        [{ en: 'A checked checkbox named topics with the value html', da: 'En afkrydset checkbox med name="topics" og value="html"' }, 0],
        [{ en: 'An unchecked checkbox named topics with the value css', da: 'En ikke-afkrydset checkbox med name="topics" og value="css"' }, 1],
        [{ en: 'An empty text input named note', da: 'Et tomt tekstfelt med name="note"' }, 0],
        [{ en: 'A read-only input named code with the value 42', da: 'Et skrivebeskyttet felt med name="code" og value="42"' }, 0],
        [{ en: 'A disabled input named locked with the value x', da: 'Et deaktiveret felt med name="locked" og value="x"' }, 1],
      ],
      columns: [
        { en: 'Contributes', da: 'Bidrager' },
        { en: 'Does not contribute', da: 'Bidrager ikke' },
      ],
      explanation: {
        en: 'Only checked checkboxes and radios contribute. Text fields contribute their current value, including an empty value when allowed, and read-only controls are included. Disabled controls are excluded.',
        da: 'Kun afkrydsede checkboxes og radioer bidrager. Tekstfelter bidrager med deres aktuelle værdi, også en tom værdi, når det er tilladt, og skrivebeskyttede kontrolelementer inkluderes. Deaktiverede kontrolelementer udelukkes.',
      },
    }),
    { ...b.single({
      slug: 'select-and-buttons',
      section: 'Submitted entries',
      prompt: {
        en: 'A form is submitted natively. Which control contributes an entry?',
        da: 'En formular indsendes nativt. Hvilket kontrolelement bidrager med et felt?',
      },
      options: [
        { en: 'A select with a selected, enabled option', da: 'En select med et valgt, aktiveret option' },
        { en: 'An ordinary button with a name and a value', da: 'En almindelig knap med name og value' },
        { en: 'A reset button with a name and a value', da: 'En reset-knap med name og value' },
        { en: 'An unchecked radio button with a name and a value', da: 'En ikke-afkrydset radioknap med name og value' },
      ],
      answer: 0,
      explanation: {
        en: 'A select contributes its selected, enabled options. Only the submitter button contributes its name and value, so ordinary and reset buttons never do, and unchecked radios contribute nothing.',
        da: 'En select bidrager med sine valgte, aktiverede options. Kun submit-knappen bidrager med sit name og sin value, så almindelige knapper og reset-knapper gør det aldrig, og ikke-afkrydsede radioer bidrager ikke.',
      },
    }), retired: true },
    b.single({
      slug: 'contributing-control-code',
      section: 'Submitted entries',
      prompt: {
        en: 'The user clicks Submit. Which control contributes an entry to the native form submission?',
        da: 'Brugeren klikker på Submit. Hvilket kontrolelement bidrager med en post i den native formularindsendelse?',
      },
      code: '<form action="/save" method="post">\n    <label for="size">Size</label>\n    <select id="size" name="size">\n        <option value="s">Small</option>\n        <option value="m" selected>Medium</option>\n    </select>\n\n    <button type="button" name="preview" value="1">Preview</button>\n    <input type="reset" name="reset" value="Reset">\n    <input type="radio" name="delivery" value="pickup">\n    <button type="submit">Submit</button>\n</form>',
      language: 'html',
      options: [
        { en: 'The select, with `size=m`.', da: 'Selecten, med `size=m`.' },
        { en: 'The Preview button, with `preview=1`.', da: 'Preview-knappen, med `preview=1`.' },
        { en: 'The Reset button, with `reset=Reset`.', da: 'Reset-knappen, med `reset=Reset`.' },
        { en: 'The unchecked radio, with `delivery=pickup`.', da: 'Den ikke-afkrydsede radio, med `delivery=pickup`.' },
      ],
      answer: 0,
      explanation: {
        en: 'The select contributes its selected, enabled option, so the entry is `size=m`. Preview is type="button", so it is not a submitter and contributes nothing. Reset buttons do not contribute, and an unchecked radio contributes nothing. The submit button has no name, so it adds no entry of its own.',
        da: 'Selecten bidrager med sin valgte, aktiverede option, så posten er `size=m`. Preview er type="button" og er derfor ikke submitter og bidrager ikke. Reset-knapper bidrager ikke, og en ikke-afkrydset radio bidrager ikke. Submit-knappen har intet name og tilføjer derfor ingen post.',
      },
    }),
    b.single({
      slug: 'disabled-fieldset-legend',
      section: 'Submitted entries',
      prompt: {
        en: 'Which entries does this fieldset contribute?',
        da: 'Hvilke felter bidrager dette fieldset med?',
      },
      code: '<fieldset disabled>\n    <legend><input name="first"></legend>\n    <input name="second">\n</fieldset>',
      language: 'html',
      options: [
        { en: 'first only', da: 'kun first' },
        { en: 'first and second', da: 'first og second' },
        { en: 'second only', da: 'kun second' },
        { en: 'neither first nor second', da: 'hverken first eller second' },
      ],
      answer: 0,
      explanation: {
        en: 'A disabled fieldset disables its descendant controls except those inside its first legend. The first input is therefore still enabled, while the second is not.',
        da: 'Et deaktiveret fieldset deaktiverer de underliggende kontrolelementer undtagen dem i dets første legend. Det første input er derfor stadig aktiveret, mens det andet ikke er.',
      },
    }),
    b.bug({
      slug: 'missing-checkbox-name',
      section: 'Submitted entries',
      prompt: {
        en: 'The form should submit the newsletter choice, but the server never receives the selected value. Mark the line with the bug.',
        da: 'Formularen skal sende nyhedsbrevsvalget, men serveren modtager aldrig den valgte værdi. Markér linjen med fejlen.',
      },
      code: '<form action="/news" method="post">\n    <label>\n        <input type="checkbox" value="news" checked>\n        Newsletter\n    </label>\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      line: 3,
      explanation: {
        en: 'The checkbox has no name, so it does not contribute an entry even when checked. Add name="newsletter" to the input.',
        da: 'Checkboxen har ingen name, så den bidrager ikke med et felt, selv når den er afkrydset. Tilføj name="newsletter" til inputtet.',
      },
    }),

    // File encoding
    b.typed({
      slug: 'file-enctype',
      section: 'File encoding',
      prompt: {
        en: 'Complete the form start tag so the selected file’s contents are sent to /upload.',
        da: 'Fuldfør formularens starttag, så den valgte fils indhold sendes til /upload.',
      },
      code: '<form action="/upload" method="post" {{answer}}>\n    <label for="photo">Photo</label>\n    <input type="file" id="photo" name="photo" accept="image/*">\n    <button type="submit">Upload</button>\n</form>',
      expected: 'enctype="multipart/form-data"',
      alternatives: ["enctype='multipart/form-data'", 'enctype=multipart/form-data'],
      language: 'html',
      explanation: {
        en: 'multipart/form-data sends separate parts for the fields and the file contents. Without it, a native form submission does not send the selected file’s contents.',
        da: 'multipart/form-data sender separate dele for felterne og filindholdet. Uden den sender en native formularindsendelse ikke det valgte fils indhold.',
      },
    }),
    { ...b.single({
      slug: 'text-plain-encoding',
      section: 'File encoding',
      prompt: {
        en: 'Which statement about text/plain as a form encoding is correct?',
        da: 'Hvilket udsagn om text/plain som formular-kodning er korrekt?',
      },
      options: [
        {
          en: 'It is another form encoding, but it is ambiguous and unsuitable for normal server processing.',
          da: 'Det er en anden formular-kodning, men den er tvetydig og uegnet til normal serverbehandling.',
        },
        {
          en: 'It is the required encoding for file uploads.',
          da: 'Det er den krævede kodning til filuploads.',
        },
        {
          en: 'It sends each file as a separate part with its own boundary.',
          da: 'Den sender hver fil som en separat del med sin egen boundary.',
        },
        {
          en: 'It is required whenever a form contains a textarea.',
          da: 'Den er påkrævet, når en formular indeholder et textarea.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'text/plain is another form encoding, but it is ambiguous and unsuitable for normal server processing. multipart/form-data is the encoding for file contents.',
        da: 'text/plain er en anden formular-kodning, men den er tvetydig og uegnet til normal serverbehandling. multipart/form-data er kodningen til filindhold.',
      },
    }), retired: true },
    b.single({
      slug: 'text-plain-encoding-code',
      section: 'File encoding',
      prompt: {
        en: 'The form below uses text/plain. Which statement about its submitted body is correct?',
        da: 'Formularen nedenfor bruger text/plain. Hvilket udsagn om dens indsendte body er korrekt?',
      },
      code: '<form action="/feedback" method="post" enctype="text/plain">\n    <label for="name">Name</label>\n    <input id="name" name="name" value="Ada">\n    <label for="comment">Comment</label>\n    <textarea id="comment" name="comment">Hello</textarea>\n    <button type="submit">Send</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'It is another form encoding, but it is ambiguous and unsuitable for normal server processing.',
          da: 'Det er en anden formular-kodning, men den er tvetydig og uegnet til normal serverbehandling.',
        },
        {
          en: 'It is the required encoding for file uploads.',
          da: 'Det er den krævede kodning til filuploads.',
        },
        {
          en: 'It sends each field as a separate part with its own boundary.',
          da: 'Den sender hvert felt som en separat del med sin egen boundary.',
        },
        {
          en: 'It is required whenever a form contains a textarea.',
          da: 'Den er påkrævet, når en formular indeholder et textarea.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'text/plain writes the entries as plain lines, so a value containing a line break or an equals sign is hard to parse reliably. It is unsuitable for normal server processing; multipart/form-data is the encoding for file contents, and a textarea works with the default encoding.',
        da: 'text/plain skriver felterne som almindelige linjer, så en værdi med et linjeskift eller et lighedstegn er svær at parse pålideligt. Den er uegnet til normal serverbehandling; multipart/form-data er kodningen til filindhold, og et textarea virker med standardkodningen.',
      },
    }),
    b.multi({
      slug: 'upload-security',
      section: 'File encoding',
      prompt: {
        en: 'A site accepts photo uploads. Which server-side precautions must the site apply? Select all that apply.',
        da: 'Et site modtager foto-uploads. Hvilke forholdsregler skal sitet anvende på serversiden? Vælg alle, der passer.',
      },
      options: [
        { en: 'Enforce size limits on uploads.', da: 'Håndhæv størrelsesgrænser for uploads.' },
        { en: 'Check the content and type of uploaded files.', da: 'Kontrollér indholdet og typen af uploadede filer.' },
        {
          en: 'Store and serve uploads safely instead of executing them as site code.',
          da: 'Gem og server uploads sikkert i stedet for at køre dem som site-kode.',
        },
        {
          en: 'Trust the file extension because the browser set the accept attribute.',
          da: 'Stol på filtypen, fordi browseren satte accept-attributten.',
        },
        {
          en: 'Trust the client because multipart/form-data encrypts the file.',
          da: 'Stol på klienten, fordi multipart/form-data krypterer filen.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Uploaded files are untrusted. The server must enforce size limits, check content and type, and store and serve files safely rather than executing them. accept and multipart/form-data offer no security guarantee.',
        da: 'Uploadede filer er ikke til at stole på. Serveren skal håndhæve størrelsesgrænser, kontrollere indhold og type og gemme og servere filer sikkert i stedet for at køre dem. accept og multipart/form-data giver ingen sikkerhedsgaranti.',
      },
    }),

    // Submit buttons and overrides
    b.single({
      slug: 'clicked-publish',
      section: 'Submit buttons and overrides',
      prompt: {
        en: 'The user clicks Publish. Which destination and clicked-button entry are used?',
        da: 'Brugeren klikker på Publish. Hvilken destination og hvilken post fra den klikkede knap bruges?',
      },
      code: '<form action="/save" method="post">\n    <label for="message">Message</label>\n    <textarea id="message" name="message">Hello</textarea>\n    <button type="submit" name="intent" value="save">Save draft</button>\n    <button type="submit" name="intent" value="publish" formaction="/publish">Publish</button>\n</form>',
      language: 'html',
      options: [
        { en: 'POST /publish with intent=publish', da: 'POST /publish med intent=publish' },
        { en: 'POST /save with intent=publish', da: 'POST /save med intent=publish' },
        { en: 'POST /save with intent=save', da: 'POST /save med intent=save' },
        { en: 'GET /publish with intent=publish', da: 'GET /publish med intent=publish' },
      ],
      answer: 0,
      explanation: {
        en: 'The clicked submit button supplies its name and value, so `intent=publish` is sent. Its formaction changes the destination from /save to /publish, while the form’s method stays POST. The textarea still contributes `message=Hello` to the body.',
        da: 'Den klikkede submit-knap bidrager med sit navn og sin værdi, så `intent=publish` sendes. Dens formaction ændrer destinationen fra /save til /publish, mens formularens method forbliver POST. Textareaen bidrager stadig med `message=Hello` til bodyen.',
      },
    }),
    { ...b.match({
      slug: 'override-attributes',
      section: 'Submit buttons and overrides',
      prompt: {
        en: 'Match each attribute on a submit button to what it changes for that submission.',
        da: 'Match hver attribut på en submit-knap med det, den ændrer for den pågældende indsendelse.',
      },
      pairs: [
        [{ code: 'formaction' }, { en: 'The URL the form submits to', da: 'Den URL, som formularen sendes til' }],
        [{ code: 'formmethod' }, { en: 'The HTTP method', da: 'HTTP-metoden' }],
        [{ code: 'formenctype' }, { en: 'How the entries are encoded', da: 'Hvordan felterne kodes' }],
        [{ code: 'formtarget' }, { en: 'Where the response is displayed', da: 'Hvor svaret vises' }],
        [{ code: 'formnovalidate' }, { en: 'Skips browser validation for this submission', da: 'Springer browserens validering over for denne indsendelse' }],
      ],
      explanation: {
        en: 'formaction, formmethod, formenctype and formtarget override the form’s corresponding settings for the clicked button. formnovalidate skips constraint validation for that submission.',
        da: 'formaction, formmethod, formenctype og formtarget tilsidesætter formularens tilsvarende indstillinger for den klikkede knap. formnovalidate springer constraint-validering over for den pågældende indsendelse.',
      },
    }), retired: true },
    b.single({
      slug: 'override-attributes-code',
      section: 'Submit buttons and overrides',
      prompt: {
        en: 'The user clicks this button. Which description of the resulting submission is correct?',
        da: 'Brugeren klikker på denne knap. Hvilken beskrivelse af den resulterende indsendelse er korrekt?',
      },
      code: '<form action="/save" method="post">\n    <label for="message">Message</label>\n    <textarea id="message" name="message">Hello</textarea>\n    <button type="submit"\n            name="intent" value="publish"\n            formaction="/publish"\n            formmethod="post"\n            formenctype="multipart/form-data"\n            formtarget="_blank"\n            formnovalidate>Publish</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'It posts to /publish as multipart/form-data with `intent=publish`, opens the response in a new browsing context, and skips browser validation.',
          da: 'Den sender POST til /publish som multipart/form-data med `intent=publish`, åbner svaret i en ny browsing context og springer browserens validering over.',
        },
        {
          en: 'It posts to /save as URL-encoded data with `intent=publish` in the same tab and runs validation.',
          da: 'Den sender POST til /save som URL-kodet data med `intent=publish` i samme fane og kører validering.',
        },
        {
          en: 'It gets /publish as URL-encoded data with `intent=publish` in a new tab and runs validation.',
          da: 'Den sender GET til /publish som URL-kodet data med `intent=publish` i en ny fane og kører validering.',
        },
        {
          en: 'It posts to /publish as URL-encoded data with `intent=publish` in the same tab and skips validation.',
          da: 'Den sender POST til /publish som URL-kodet data med `intent=publish` i samme fane og springer validering over.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The clicked button overrides the form settings: `formaction="/publish"` changes the destination, `formmethod="post"` keeps POST, `formenctype="multipart/form-data"` changes the encoding, and `formtarget="_blank"` displays the response in a new browsing context. Its `name` and `value` add `intent=publish`, the textarea still contributes `message=Hello`, and `formnovalidate` skips browser validation for this submission.',
        da: 'Den klikkede knap tilsidesætter formularens indstillinger: `formaction="/publish"` ændrer destinationen, `formmethod="post"` beholder POST, `formenctype="multipart/form-data"` ændrer kodningen, og `formtarget="_blank"` viser svaret i en ny browsing context. Dens `name` og `value` tilføjer `intent=publish`, textareaen bidrager stadig med `message=Hello`, og `formnovalidate` springer browserens validering over for denne indsendelse.',
      },
    }),
    b.single({
      slug: 'draft-formnovalidate',
      section: 'Submit buttons and overrides',
      prompt: {
        en: 'The textarea is empty and required. The user clicks Save draft. What happens?',
        da: 'Textareaen er tom og required. Brugeren klikker på Save draft. Hvad sker der?',
      },
      code: '<form action="/save" method="post">\n    <label for="message">Message</label>\n    <textarea id="message" name="message" required></textarea>\n    <button type="submit" name="intent" value="save" formnovalidate>Save draft</button>\n    <button type="submit" name="intent" value="publish">Publish</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'The browser submits without running constraint validation for the required textarea.',
          da: 'Browseren indsender uden at køre constraint-validering for det påkrævede textarea.',
        },
        {
          en: 'The browser blocks the submission because the textarea is required.',
          da: 'Browseren blokerer indsendelsen, fordi textareaen er required.',
        },
        {
          en: 'The form is submitted, but the required attribute is removed from the textarea.',
          da: 'Formularen indsendes, men required-attributten fjernes fra textareaen.',
        },
        {
          en: 'Only the Publish button is validated.',
          da: 'Kun Publish-knappen bliver valideret.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'formnovalidate skips browser validation for that submission, so the empty required textarea does not block Save draft. The Publish button has no such override and would still be validated.',
        da: 'formnovalidate springer browserens validering over for den pågældende indsendelse, så det tomme påkrævede textarea ikke blokerer Save draft. Publish-knappen har ingen sådan tilsidesættelse og ville stadig blive valideret.',
      },
    }),
    b.multi({
      slug: 'server-protections',
      section: 'Submit buttons and overrides',
      prompt: {
        en: 'A form uses hidden fields and browser constraints. Which protections must the server still apply? Select all that apply.',
        da: 'En formular bruger skjulte felter og browserens begrænsninger. Hvilke beskyttelser skal serveren stadig anvende? Vælg alle, der passer.',
      },
      options: [
        { en: 'Validate the submitted data.', da: 'Validér de indsendte data.' },
        { en: 'Check permissions for the action.', da: 'Kontrollér rettigheder for handlingen.' },
        {
          en: 'Protect state-changing requests against cross-site request forgery.',
          da: 'Beskyt tilstandsændrende requests mod cross-site request forgery.',
        },
        {
          en: 'Trust hidden field values because users cannot see them.',
          da: 'Stol på skjulte feltværdier, fordi brugerne ikke kan se dem.',
        },
        {
          en: 'Treat the required attributes as proof that the data is complete.',
          da: 'Behandl required-attributterne som bevis på, at dataene er komplette.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Hidden fields, button values and browser constraints are editable client data, not proof of authorization. Every endpoint must still validate data, check permissions and protect state-changing requests against CSRF.',
        da: 'Skjulte felter, knapværdier og browserens begrænsninger er redigerbare klientdata, ikke bevis for autorisation. Hvert endpoint skal stadig validere data, kontrollere rettigheder og beskytte tilstandsændrende requests mod CSRF.',
      },
    }),

    // Response and navigation
    b.single({
      slug: 'post-redirect-get',
      section: 'Response and navigation',
      prompt: {
        en: 'A server handles a successful POST by redirecting to a GET confirmation page. What does this Post/Redirect/Get pattern achieve?',
        da: 'En server håndterer et vellykket POST ved at omdirigere til en GET-bekræftelsesside. Hvad opnår dette Post/Redirect/Get-mønster?',
      },
      options: [
        {
          en: 'Refreshing the confirmation page repeats the GET instead of resubmitting the POST.',
          da: 'Genindlæsning af bekræftelsessiden gentager GET i stedet for at sende POST igen.',
        },
        { en: 'It encrypts the original POST body.', da: 'Det krypterer den oprindelige POST-body.' },
        {
          en: 'It removes the need for duplicate-request protection on the server.',
          da: 'Det fjerner behovet for beskyttelse mod dobbelte requests på serveren.',
        },
        { en: 'It makes the POST response cacheable by the browser.', da: 'Det gør POST-svaret cachebart i browseren.' },
      ],
      answer: 0,
      explanation: {
        en: 'Post/Redirect/Get makes the browser refresh a GET page, which reduces accidental resubmissions. It does not replace server-side duplicate-request protection.',
        da: 'Post/Redirect/Get får browseren til at genindlæse en GET-side, hvilket reducerer utilsigtede genindsendelser. Det erstatter ikke serverens beskyttelse mod dobbelte requests.',
      },
    }),
    b.single({
      slug: 'prevent-default-formdata',
      section: 'Response and navigation',
      prompt: {
        en: 'What does this submit handler do?',
        da: 'Hvad gør denne submit-handler?',
      },
      code: 'form.addEventListener("submit", (event) => {\n    event.preventDefault();\n    const data = new FormData(form, event.submitter);\n    fetch("/save", { method: "POST", body: data });\n});',
      language: 'javascript',
      options: [
        {
          en: 'It stops native navigation and sends the form entries, including the submitter’s entry, with fetch.',
          da: 'Den stopper native navigation og sender formularens felter, inklusive den klikkede knaps felt, med fetch.',
        },
        {
          en: 'It lets the native submission continue and also sends a fetch request.',
          da: 'Den lader den native indsendelse fortsætte og sender samtidig en fetch-request.',
        },
        {
          en: 'It sends the entries as a URL query string instead of a request body.',
          da: 'Den sender felterne som en query-streng i URL’en i stedet for i requestens body.',
        },
        {
          en: 'It requires the developer to set the multipart Content-Type and boundary manually.',
          da: 'Den kræver, at udvikleren selv sætter multipart Content-Type og boundary.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'preventDefault replaces the browser’s navigation with the fetch request. new FormData(form, submitter) includes the submitter’s entry, and the browser sets the multipart Content-Type and boundary when the body is FormData.',
        da: 'preventDefault erstatter browserens navigation med fetch-requesten. new FormData(form, submitter) inkluderer den klikkede knaps felt, og browseren sætter multipart Content-Type og boundary, når bodyen er FormData.',
      },
    }),
    b.single({
      slug: 'fetch-get-encoding',
      section: 'Response and navigation',
      prompt: {
        en: 'A submit handler sends the form’s entries with fetch and the GET method. What must the code do with the entries?',
        da: 'En submit-handler sender formularens felter med fetch og GET-metoden. Hvad skal koden gøre med felterne?',
      },
      options: [
        {
          en: 'Encode them into the request URL, because a GET request carries its data there rather than in a body.',
          da: 'URL-kode dem i request-URL’en, fordi en GET-request bærer sine data der og ikke i en body.',
        },
        {
          en: 'Put them in a FormData body, because the browser then sets the multipart Content-Type.',
          da: 'Lægge dem i en FormData-body, fordi browseren så sætter multipart Content-Type.',
        },
        {
          en: 'Send them as JSON in the request body, because GET cannot carry query parameters.',
          da: 'Sende dem som JSON i request-bodyen, fordi GET ikke kan have query-parametre.',
        },
        {
          en: 'Leave them out, because a GET request cannot send form entries.',
          da: 'Lade dem være, fordi en GET-request ikke kan sende formularfelter.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'GET requests need their data encoded into the URL, not a request body. FormData bodies with an automatic multipart Content-Type belong to POST-style submissions.',
        da: 'GET-requests skal have deres data kodet ind i URL’en, ikke i en body. FormData-bodyen med den automatiske multipart Content-Type hører til indsendelser med POST.',
      },
    }),
  ],
};
