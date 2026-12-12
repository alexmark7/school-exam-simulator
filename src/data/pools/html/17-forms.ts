import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.17-forms';
const b = poolBuilder('web1', noteId, ['web1.html-forms']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `form` attributes
    b.match({
      slug: 'form-attributes',
      section: '`form` attributes',
      prompt: {
        en: 'Match each form attribute to its job.',
        da: 'Sæt hver formularattribut sammen med dens opgave.',
      },
      pairs: [
        [
          { code: 'action="/subscribe"' },
          { en: 'The destination URL of the submission', da: 'Destinationen (URL’en), som formularen sendes til' },
        ],
        [
          { code: 'method="post"' },
          { en: 'How the entries travel to the server', da: 'Hvordan indtastningerne rejser til serveren' },
        ],
        [
          { code: 'enctype="multipart/form-data"' },
          { en: 'How the POST body is encoded', da: 'Hvordan POST-body’en er kodet' },
        ],
        [
          { code: 'novalidate' },
          {
            en: 'Skips automatic browser validation on submission',
            da: 'Springer browserens automatiske validering over ved indsendelse',
          },
        ],
        [
          { code: 'autocomplete="off"' },
          { en: 'The form-wide autofill preference', da: 'Autofill-præference for hele formularen' },
        ],
      ],
      explanation: {
        en: 'action chooses the destination, method how the entries travel, enctype how the POST body is encoded, novalidate skips browser validation, and autocomplete sets the form-wide autofill preference.',
        da: 'action vælger destinationen, method hvordan indtastningerne rejser, enctype hvordan POST-body’en kodes, novalidate springer browserens validering over, og autocomplete sætter autofill-præference for hele formularen.',
      },
    }),
    b.single({
      slug: 'action-omitted',
      section: '`form` attributes',
      prompt: {
        en: 'A form has no action attribute. What happens when the user submits?',
        da: 'En formular har ingen action-attribut. Hvad sker der, når brugeren indsender?',
      },
      options: [
        { en: 'It submits to the current URL.', da: 'Den sendes til den aktuelle URL.' },
        { en: 'The browser refuses to submit.', da: 'Browseren nægter at indsende.' },
        { en: 'It submits to a standard /submit endpoint.', da: 'Den sendes til et standard-/submit-endpoint.' },
        { en: 'The entries are discarded.', da: 'Indtastningerne kasseres.' },
      ],
      answer: 0,
      explanation: {
        en: 'If action is omitted, the form submits to the current URL; the browser does not refuse, and there is no standard /submit endpoint. The entries are sent, not discarded.',
        da: 'Udelades action, sendes formularen til den aktuelle URL; browseren nægter ikke, og der findes ikke et standard-/submit-endpoint. Indtastningerne sendes og kasseres ikke.',
      },
    }),
    b.single({
      slug: 'default-method',
      section: '`form` attributes',
      prompt: {
        en: 'A form sets only `action="/search"`. Which method does the browser use?',
        da: 'En formular sætter kun `action="/search"`. Hvilken method bruger browseren?',
      },
      options: [
        {
          en: 'get — the default; the entries are serialized into the URL query string.',
          da: 'get — standardværdien; indtastningerne serialiseres i URL’ens query string.',
        },
        {
          en: 'post — the default; the entries travel in the request body.',
          da: 'post — standardværdien; indtastningerne sendes i anmodningens body.',
        },
        {
          en: 'put — the default for search forms.',
          da: 'put — standardværdien for søgeformularer.',
        },
        {
          en: 'None; a form must always name a method.',
          da: 'Ingen; en formular skal altid navngive en method.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'method defaults to get, so the entries are serialized into the URL query string; post has to be set explicitly.',
        da: 'method har standardværdien get, så indtastningerne serialiseres i URL’ens query string; post skal sættes eksplicit.',
      },
    }),
    b.single({
      slug: 'nested-forms',
      section: '`form` attributes',
      prompt: {
        en: 'A developer puts a small search form inside a larger profile form. What is the right move?',
        da: 'En udvikler lægger en lille søgeformular inden i en større profilformular. Hvad er den rigtige løsning?',
      },
      options: [
        {
          en: 'Use separate forms — forms cannot be nested.',
          da: 'Brug separate formularer — formularer kan ikke indlejres i hinanden.',
        },
        {
          en: 'Nest them, but only two levels deep.',
          da: 'Indlejre dem, men højst to niveauer.',
        },
        {
          en: 'Nest them and set method="post" on the outer form.',
          da: 'Indlejre dem og sætte method="post" på den ydre formular.',
        },
        {
          en: 'Nest them inside a fieldset to make it legal.',
          da: 'Indlejre dem i et fieldset for at gøre det lovligt.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Forms cannot be nested; use separate forms for independent submissions.',
        da: 'Formularer kan ikke indlejres; brug separate formularer til uafhængige indsendelser.',
      },
    }),
    b.multi({
      slug: 'form-name-target',
      section: '`form` attributes',
      prompt: {
        en: 'Which statements about this form are correct? Select all that apply.',
        da: 'Hvilke udsagn om denne formular er korrekte? Vælg alle, der passer.',
      },
      code: '<form name="profile" target="_blank" action="/save" method="post">',
      language: 'html',
      options: [
        {
          en: 'name="profile" identifies the form itself, not the submitted field names.',
          da: 'name="profile" identificerer selve formularen, ikke de indsendte feltnavne.',
        },
        {
          en: 'target="_blank" chooses the browsing context where the response opens.',
          da: 'target="_blank" bestemmer, hvor svaret åbnes.',
        },
        {
          en: 'name="profile" is prefixed to every submitted entry.',
          da: 'name="profile" sættes som præfiks for hver indsendt post.',
        },
        {
          en: 'target="_blank" sets the HTTP method used for submission.',
          da: 'target="_blank" sætter den HTTP-metode, der bruges ved indsendelse.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The form’s name identifies the form itself, while the field name attributes name the entries. target chooses the browsing context where the response opens; it does not set the method.',
        da: 'Formularens name identificerer selve formularen, mens felternes name-attributter navngiver posterne. target bestemmer, hvor svaret åbnes; det sætter ikke metoden.',
      },
    }),
    b.typed({
      slug: 'enctype-files',
      section: '`form` attributes',
      prompt: {
        en: 'The form must carry a file in its POST body. Complete the attribute that allows that.',
        da: 'Formularen skal sende en fil i sin POST-body. Udfyld attributten, der tillader det.',
      },
      code: '<form action="/upload" method="post" {{answer}}>',
      expected: 'enctype="multipart/form-data"',
      alternatives: ["enctype='multipart/form-data'"],
      language: 'html',
      explanation: {
        en: 'multipart/form-data is the POST body encoding that allows files; without it, a file input cannot send the file as a file part.',
        da: 'multipart/form-data er den POST-body-kodning, der tillader filer; uden den kan et file-input ikke sende filen som en fil-del.',
      },
    }),

    // `id`, `name`, and labels
    b.single({
      slug: 'label-click-focus',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'What happens when the user clicks the text "Phone number"?',
        da: 'Hvad sker der, når brugeren klikker på teksten "Phone number"?',
      },
      code: '<label for="phone">Phone number</label>\n<input type="tel" id="phone" name="contactPhone" autocomplete="tel">',
      language: 'html',
      options: [
        { en: 'The phone field receives focus.', da: 'Telefonfeltet får fokus.' },
        { en: 'The form is submitted.', da: 'Formularen indsendes.' },
        { en: 'The field is cleared.', da: 'Feltet tømmes.' },
        { en: 'The field’s name changes to phone.', da: 'Feltets navn ændres til phone.' },
      ],
      answer: 0,
      explanation: {
        en: 'for="phone" connects the label to the control with id="phone"; clicking the label focuses the field, and assistive technology can announce its name. It does not change the submitted name.',
        da: 'for="phone" forbinder labelen med kontrollen med id="phone"; et klik på labelen giver feltet fokus, og hjælpemidler kan annoncere dets navn. Det ændrer ikke det indsendte navn.',
      },
    }),
    b.single({
      slug: 'name-vs-id',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'The user types a number and submits. What is the submitted entry called?',
        da: 'Brugeren taster et nummer og indsender. Hvad hedder den indsendte post?',
      },
      code: '<label for="phone">Phone number</label>\n<input type="tel" id="phone" name="contactPhone" autocomplete="tel">',
      language: 'html',
      options: [
        {
          en: 'contactPhone — the name attribute names the entry; it need not equal the id.',
          da: 'contactPhone — name-attributten navngiver posten; den behøver ikke at svare til id’et.',
        },
        {
          en: 'phone — the id is always the submitted name.',
          da: 'phone — id’et er altid det indsendte navn.',
        },
        {
          en: 'Phone number — labels name the entries.',
          da: 'Phone number — labels navngiver posterne.',
        },
        {
          en: 'tel — the type becomes the entry name.',
          da: 'tel — typen bliver postens navn.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The name attribute names the submitted entry and need not equal the id; the id connects labels and scripts, while the label and type do not name entries.',
        da: 'Name-attributten navngiver den indsendte post og behøver ikke at svare til id’et; id’et forbinder labels og scripts, mens labelen og typen ikke navngiver poster.',
      },
    }),
    b.single({
      slug: 'missing-name',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'The user types a note and submits the form. What entry does this input contribute?',
        da: 'Brugeren taster en note og indsender formularen. Hvilken formularpost bidrager dette input med?',
      },
      code: '<label for="notes">Notes</label>\n<input type="text" id="notes">',
      language: 'html',
      options: [
        {
          en: 'Nothing — without a name attribute the input contributes no form entry.',
          da: 'Intet — uden en name-attribut bidrager inputtet ikke med nogen formularpost.',
        },
        { en: 'notes=<the typed text>', da: 'notes=<den indtastede tekst>' },
        { en: 'Notes=<the typed text>', da: 'Notes=<den indtastede tekst>' },
        { en: 'text=<the typed text>', da: 'text=<den indtastede tekst>' },
      ],
      answer: 0,
      explanation: {
        en: 'Without a name attribute an ordinary input contributes no form entry; the id alone does not name the entry.',
        da: 'Uden en name-attribut bidrager et almindeligt input ikke med nogen formularpost; id’et alene navngiver ikke posten.',
      },
    }),
    b.single({
      slug: 'unique-ids',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'Two inputs on the same page both use `id="email"`. What is the problem?',
        da: 'To inputfelter på samme side bruger begge `id="email"`. Hvad er problemet?',
      },
      code: '<label for="email">Work email</label>\n<input type="email" id="email" name="workEmail">\n<label for="email">Personal email</label>\n<input type="email" id="email" name="personalEmail">',
      language: 'html',
      options: [
        {
          en: 'The id must be unique; a label or script can now target the wrong field.',
          da: 'Id’et skal være unikt; en label eller et script kan nu ramme det forkerte felt.',
        },
        {
          en: 'The browser renames the second id automatically.',
          da: 'Browseren omdøber det andet id automatisk.',
        },
        {
          en: 'The name attributes must also be identical.',
          da: 'Name-attributterne skal også være ens.',
        },
        {
          en: 'Duplicate ids are allowed as long as the labels differ.',
          da: 'Dublerede id’er er tilladt, så længe labels er forskellige.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The id must be unique. With a duplicate id, a label or script can point at the wrong field, so the second field loses its own association.',
        da: 'Id’et skal være unikt. Ved et dubleret id kan en label eller et script pege på det forkerte felt, så det andet felt mister sin egen tilknytning.',
      },
    }),
    b.bug({
      slug: 'label-mismatch',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'Clicking the label does not focus the field, and a screen reader announces no name for it. Mark the line with the bug.',
        da: 'Et klik på labelen giver ikke feltet fokus, og en skærmlæser annoncerer intet navn for det. Markér linjen med fejlen.',
      },
      code: '<label for="email">Email address</label>\n<input type="email" name="email">',
      language: 'html',
      line: 2,
      explanation: {
        en: 'The label’s for="email" points at an id the input does not have. The input needs id="email" so the label is connected and supplies its accessible name.',
        da: 'Labelens for="email" matcher ikke noget id på feltet. Tilføj id="email" til feltet, så browseren knytter labelen til feltet og bruger dens tekst som tilgængeligt navn.',
      },
    }),
    { ...b.multi({
      slug: 'placeholder-labels',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'A form uses only placeholders for field names and the word "required". Why is that not enough? Select all that apply.',
        da: 'En formular bruger kun placeholders til feltnavne og ordet "required". Hvorfor er det ikke nok? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Placeholders disappear during typing.',
          da: 'Placeholders forsvinder, mens man taster.',
        },
        {
          en: 'Instructions such as "required" and expected formats should remain visible.',
          da: 'Instruktioner som "required" og forventet format bør forblive synlige.',
        },
        {
          en: 'A placeholder is enough for screen-reader users.',
          da: 'En placeholder er nok for skærmlæserbrugere.',
        },
        {
          en: 'A placeholder becomes the submitted field name.',
          da: 'En placeholder bliver det indsendte feltnavn.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Placeholders vanish while typing and are not a replacement for labels, so they do not give screen-reader users a stable name; instructions such as required and expected formats should stay visible.',
        da: 'Placeholders forsvinder, mens man taster, og er ikke en erstatning for labels, så de giver ikke skærmlæserbrugere et stabilt navn; instruktioner som required og forventet format bør forblive synlige.',
      },
    }), retired: true },
    b.multi({
      slug: 'placeholder-labels.v2',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'The form below uses only placeholders to name its fields and mark them required. Why is that not enough? Select all that apply.',
        da: 'Formularen nedenfor bruger kun placeholders til at navngive felterne og markere dem som krævede. Hvorfor er det ikke nok? Vælg alle, der passer.',
      },
      code: '<form action="/subscribe" method="post">\n    <input type="email" name="email" placeholder="Email (required)">\n    <input type="text" name="name" placeholder="Full name (required)">\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'Placeholders disappear during typing.',
          da: 'Placeholders forsvinder, mens man taster.',
        },
        {
          en: 'Instructions such as "required" and expected formats should remain visible.',
          da: 'Instruktioner som "required" og forventet format bør forblive synlige.',
        },
        {
          en: 'A placeholder is enough for screen-reader users.',
          da: 'En placeholder er nok for skærmlæserbrugere.',
        },
        {
          en: 'A placeholder becomes the submitted field name.',
          da: 'En placeholder bliver det indsendte feltnavn.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The placeholders vanish as soon as the user types, and the word "required" disappears with them. The form needs visible labels and instructions; placeholders do not name the submitted entries.',
        da: 'Placeholders forsvinder, så snart brugeren taster, og ordet "required" forsvinder med dem. Formularen har brug for synlige labels og instruktioner; placeholders navngiver ikke de indsendte poster.',
      },
    }),
    b.typed({
      slug: 'label-for',
      section: '`id`, `name`, and labels',
      prompt: {
        en: 'Complete the label so it is connected to the phone field.',
        da: 'Udfyld labelen, så den er forbundet med telefonfeltet.',
      },
      code: '<label {{answer}}>Phone number</label>\n<input type="tel" id="phone" name="contactPhone">',
      expected: 'for="phone"',
      alternatives: ["for='phone'"],
      language: 'html',
      explanation: {
        en: 'for="phone" connects the label to the control with id="phone".',
        da: 'for="phone" forbinder labelen med kontrollen med id="phone".',
      },
    }),

    // `fieldset` and `legend`
    b.single({
      slug: 'fieldset-context',
      section: '`fieldset` and `legend`',
      prompt: {
        en: 'A screen reader announces "Post", then "Pickup" — with no idea what the choice is about. What completes the group?',
        da: 'En skærmlæser annoncerer "Post", derefter "Pickup" — uden idé om, hvad valget handler om. Hvad fuldender gruppen?',
      },
      code: '<label><input type="radio" name="delivery" value="post"> Post</label>\n<label><input type="radio" name="delivery" value="pickup"> Pickup</label>',
      language: 'html',
      options: [
        {
          en: 'A fieldset that groups them and a legend that names the group.',
          da: 'Et fieldset, der grupperer dem, og en legend, der navngiver gruppen.',
        },
        {
          en: 'A placeholder on each radio button.',
          da: 'En placeholder på hver radioknap.',
        },
        {
          en: 'Longer labels, such as "Delivery: post".',
          da: 'Længere labels, som "Delivery: post".',
        },
        {
          en: 'A submit button next to the group.',
          da: 'En submit-knap ved siden af gruppen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The fieldset groups related controls and the legend gives the group a name, providing context for choices that would be unclear if announced separately.',
        da: 'Fieldset grupperer de relaterede kontroller, og legend giver gruppen et navn, så valg, der ville være uklare annonceret én ad gangen, får kontekst.',
      },
    }),
    b.annotate({
      slug: 'fieldset-parts',
      section: '`fieldset` and `legend`',
      prompt: {
        en: 'Label each marked part of the group.',
        da: 'Sæt den rigtige forklaring på hver markeret del af gruppen.',
      },
      code: '<fieldset>\n    <legend>Delivery method</legend>\n    <label><input type="radio" name="delivery" value="post"> Post</label>\n    <label><input type="radio" name="delivery" value="pickup"> Pickup</label>\n</fieldset>',
      language: 'html',
      targets: [
        { text: '<fieldset>', label: 'the fieldset' },
        { text: '<legend>', label: 'the legend' },
        { text: 'name="delivery"', label: 'the shared name' },
      ],
      annotations: [
        { en: 'Groups the related controls', da: 'Grupperer de relaterede kontroller' },
        { en: 'Names the whole group', da: 'Navngiver hele gruppen' },
        { en: 'The name the submitted entry gets', da: 'Navnet, som den indsendte post får' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The fieldset groups the radios, the legend names the group, and the shared name="delivery" is what the submitted entry is called.',
        da: 'Fieldset grupperer radioknapperne, legend navngiver gruppen, og det fælles name="delivery" er, hvad den indsendte post hedder.',
      },
    }),

    // Buttons and form ownership
    b.single({
      slug: 'missing-type',
      section: 'Buttons and form ownership',
      prompt: {
        en: 'The team wants Preview to show a draft with JavaScript — but clicking it sends the form to /messages. What is missing?',
        da: 'Holdet vil lade Preview vise et udkast med JavaScript — men et klik sender formularen til /messages. Hvad mangler?',
      },
      code: '<form action="/messages" method="post">\n    <label for="message">Message</label>\n    <textarea id="message" name="message"></textarea>\n    <button>Preview</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'type="button" on the button — an omitted type submits the form.',
          da: 'type="button" på knappen — en udeladt type indsender formularen.',
        },
        {
          en: 'action="preview" on the form.',
          da: 'action="preview" på formularen.',
        },
        {
          en: 'The button must be moved outside the form element.',
          da: 'Knappen skal flyttes uden for formular-elementet.',
        },
        {
          en: 'method="preview" on the form.',
          da: 'method="preview" på formularen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A button associated with a form normally submits when its type is omitted; explicit type="button" prevents the accidental submission.',
        da: 'En knap, der hører til en formular, indsender normalt, når dens type er udeladt; eksplicit type="button" forhindrer den utilsigtede indsendelse.',
      },
    }),
    b.single({
      slug: 'external-button',
      section: 'Buttons and form ownership',
      prompt: {
        en: 'The Send button lies outside the form element. How can it be made to submit the form?',
        da: 'Send-knappen ligger uden for formular-elementet. Hvordan kan den indsende formularen?',
      },
      code: '<form id="message-form" action="/messages" method="post">\n    <label for="message">Message</label>\n    <textarea id="message" name="message"></textarea>\n</form>\n<button type="submit">Send</button>',
      language: 'html',
      options: [
        {
          en: 'form="message-form" on the button, matching the form’s id.',
          da: 'form="message-form" på knappen, svarende til formularens id.',
        },
        {
          en: 'name="message-form" on the button.',
          da: 'name="message-form" på knappen.',
        },
        {
          en: 'for="message-form" on the button.',
          da: 'for="message-form" på knappen.',
        },
        {
          en: 'Nothing; a button outside a form can never submit it.',
          da: 'Ingenting; en knap uden for en formular kan aldrig indsende den.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'form="message-form" points to the form\'s id, associating the button with that form even though it sits outside the element. Other controls in the same form can use the same mechanism.',
        da: 'form="message-form" peger på formularens id og knytter knappen til den, selv om den er placeret uden for formularelementet. Andre kontroller i samme formular kan bruge samme mekanisme.',
      },
    }),
    { ...b.multi({
      slug: 'which-buttons-submit',
      section: 'Buttons and form ownership',
      prompt: {
        en: 'A form has `id="checkout"`. Which of these controls submit that form when clicked? Select all that apply.',
        da: 'En formular har `id="checkout"`. Hvilke af disse kontroller indsender formularen ved klik? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A button inside the form with type="submit".',
          da: 'En knap i formularen med type="submit".',
        },
        {
          en: 'A button outside the form with form="checkout" and no type attribute.',
          da: 'En knap uden for formularen med form="checkout" og uden type-attribut.',
        },
        {
          en: 'A button inside the form with type="button".',
          da: 'En knap i formularen med type="button".',
        },
        {
          en: 'A div styled as a button, without a submit handler.',
          da: 'En div stylet som en knap uden en submit-handler.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A button associated with a form normally submits when its type is omitted; type="button" never submits, and a div is not a button — without a submit handler it does nothing, and it has neither button semantics nor keyboard behaviour.',
        da: 'En knap, der hører til en formular, indsender normalt, når dens type er udeladt; type="button" indsender aldrig, og en div er ikke en knap — uden en submit-handler gør den intet, og den har hverken knapsemantik eller tastaturadfærd.',
      },
    }), retired: true },
    b.multi({
      slug: 'which-buttons-submit.v2',
      section: 'Buttons and form ownership',
      prompt: {
        en: 'The form below has `id="checkout"`. Which of these controls submit it when clicked? Select all that apply.',
        da: 'Formularen nedenfor har `id="checkout"`. Hvilke af disse kontroller indsender den ved klik? Vælg alle, der passer.',
      },
      code: '<form id="checkout" action="/checkout" method="post">\n    <button type="submit">Pay</button>\n    <button type="button">Cancel</button>\n</form>\n<button form="checkout">Confirm order</button>\n<div class="button">Place order</div>',
      language: 'html',
      options: [
        {
          en: 'The button inside the form with type="submit".',
          da: 'Knappen i formularen med type="submit".',
        },
        {
          en: 'The button outside the form with form="checkout" and no type attribute.',
          da: 'Knappen uden for formularen med form="checkout" og uden type-attribut.',
        },
        {
          en: 'The button inside the form with type="button".',
          da: 'Knappen i formularen med type="button".',
        },
        {
          en: 'The div styled as a button, without a submit handler.',
          da: 'Div’en stylet som en knap uden en submit-handler.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The type="submit" button submits. The outside button has form="checkout" and no type, so it defaults to submit. type="button" never submits, and the div is not a button.',
        da: 'Knappen med type="submit" indsender. Knappen uden for formularen har form="checkout" og ingen type, så den er submit som standard. type="button" indsender aldrig, og div’en er ikke en knap.',
      },
    }),
    b.single({
      slug: 'native-button-semantics',
      section: 'Buttons and form ownership',
      prompt: {
        en: 'Why choose a native `<button>` over a styled `div` with a click handler?',
        da: 'Hvorfor vælge en native `<button>` frem for en stylet `div` med en klikhandler?',
      },
      options: [
        {
          en: 'Native buttons already support keyboard activation and focus; a styled div does not.',
          da: 'Native knapper understøtter allerede tastaturaktivering og fokus; en stylet div gør ikke.',
        },
        {
          en: 'A div cannot receive a click event.',
          da: 'En div kan ikke modtage en klikhændelse.',
        },
        {
          en: 'Buttons are required for the form to have an action attribute.',
          da: 'Knapper er påkrævet for at formularen kan have en action-attribut.',
        },
        {
          en: 'A div cannot be given a role or tabindex.',
          da: 'En div kan ikke få en role eller tabindex.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Native buttons bring keyboard activation and focus for free; a styled div has neither. A div can be given a role and tabindex, but then the team must implement the expected keyboard behaviour itself.',
        da: 'Native knapper giver tastaturaktivering og fokus gratis; en stylet div har ingen af delene. En div kan godt få en role og tabindex, men så skal teamet selv implementere den forventede tastaturadfærd.',
      },
    }),

    // Entries and submission
    { ...b.matrix({
      slug: 'entry-contribution',
      section: 'Entries and submission',
      prompt: {
        en: 'The user fills in the form and clicks the Save submit button. Is each control included in the submitted entries?',
        da: 'Brugeren udfylder formularen og klikker på submit-knappen Save. Bliver hver kontrol medsendt i de indsendte poster?',
      },
      rows: [
        [
          { en: 'A text input with name="city", filled in', da: 'Et tekstinput med name="city", udfyldt' },
          0,
        ],
        [
          { en: 'A checked checkbox with name="updates" and value="yes"', da: 'En afkrydset checkbox med name="updates" og value="yes"' },
          0,
        ],
        [
          { en: 'An unchecked radio button with name="delivery"', da: 'En ikke-valgt radioknap med name="delivery"' },
          1,
        ],
        [
          { en: 'An input with an id and a label but no name attribute', da: 'Et input med id og label, men uden name-attribut' },
          1,
        ],
        [
          {
            en: 'The submit button that was not clicked, with name="command" value="delete"',
            da: 'Submit-knappen, der ikke blev klikket på, med name="command" value="delete"',
          },
          1,
        ],
      ],
      columns: [
        { en: 'Is included', da: 'Medsendes' },
        { en: 'Is left out', da: 'Udelades' },
      ],
      explanation: {
        en: 'The browser gathers named, enabled controls; unchecked checkboxes and radios are omitted, inputs without a name contribute nothing, and a submit button only contributes its name/value when it is the one clicked.',
        da: 'Browseren samler de navngivne, aktiverede kontroller; ikke-afkrydsede checkboxer og radioknapper udelades, inputs uden name bidrager ikke, og en submit-knap bidrager kun med sit navn og sin værdi, når det er den, der klikkes på.',
      },
    }), retired: true },
    b.matrix({
      slug: 'entry-contribution.v2',
      section: 'Entries and submission',
      prompt: {
        en: 'A form contains a text input with `name="city"`, a checked checkbox with `name="updates" value="yes"`, an unchecked radio with `name="delivery"`, an input with only an id and label, and two submit buttons named `command`, one with value `save` and one with value `delete`. The user clicks the Save button. Is each control included?',
        da: 'En formular indeholder et tekstinput med `name="city"`, en afkrydset checkbox med `name="updates" value="yes"`, en ikke-valgt radio med `name="delivery"`, et input med kun id og label samt to submit-knapper med navnet `command`, én med value `save` og én med value `delete`. Brugeren klikker på Save-knappen. Bliver hver kontrol medsendt?',
      },
      rows: [
        [
          { en: 'The text input with name="city", filled in', da: 'Tekstinputtet med name="city", udfyldt' },
          0,
        ],
        [
          { en: 'The checked checkbox with name="updates" and value="yes"', da: 'Den afkrydsede checkbox med name="updates" og value="yes"' },
          0,
        ],
        [
          { en: 'The unchecked radio button with name="delivery"', da: 'Den ikke-valgte radioknap med name="delivery"' },
          1,
        ],
        [
          { en: 'The input with an id and a label but no name attribute', da: 'Inputtet med id og label, men uden name-attribut' },
          1,
        ],
        [
          {
            en: 'The submit button that was not clicked, with name="command" value="delete"',
            da: 'Submit-knappen, der ikke blev klikket på, med name="command" value="delete"',
          },
          1,
        ],
      ],
      columns: [
        { en: 'Is included', da: 'Medsendes' },
        { en: 'Is left out', da: 'Udelades' },
      ],
      explanation: {
        en: 'The named text input and checked checkbox are included. The unchecked radio, the input without a name, and the submit button that was not clicked are left out.',
        da: 'Det navngivne tekstinput og den afkrydsede checkbox medsendes. Den ikke-valgte radio, inputtet uden name og submit-knappen, der ikke blev klikket på, udelades.',
      },
    }),
    b.single({
      slug: 'native-form-endpoint',
      section: 'Entries and submission',
      prompt: {
        en: 'A team writes this form and expects each address to be stored in a database. What is missing?',
        da: 'Et team skriver denne formular og forventer, at hver adresse gemmes i en database. Hvad mangler?',
      },
      code: '<form action="/subscribe" method="post">\n    <label for="email">Email address</label>\n    <input type="email" id="email" name="email">\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'A receiving endpoint on a server; HTML alone does not store data or send email.',
          da: 'Et modtagende endpoint på en server; HTML alene gemmer ikke data eller sender e-mail.',
        },
        {
          en: 'A name attribute on the form element.',
          da: 'En name-attribut på selve formular-elementet.',
        },
        {
          en: 'method="post" on the form.',
          da: 'method="post" på formularen.',
        },
        {
          en: 'JavaScript, because a native form cannot submit without it.',
          da: 'JavaScript, fordi en native formular ikke kan indsende uden det.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A native form works without JavaScript, but the receiving endpoint must exist; HTML alone does not store data or send email. POST only decides how the entries travel, not where they are stored.',
        da: 'En native formular virker uden JavaScript, men det modtagende endpoint skal findes; HTML alene gemmer ikke data eller sender e-mail. POST bestemmer kun, hvordan indtastningerne rejser, ikke hvor de gemmes.',
      },
    }),
    b.single({
      slug: 'get-vs-post',
      section: 'Entries and submission',
      prompt: {
        en: 'A login form sends a password, while a search form sends a short query. Which statement about GET and POST is correct?',
        da: 'En loginformular sender en adgangskode, mens en søgeformular sender en kort forespørgsel. Hvilket udsagn om GET og POST er korrekt?',
      },
      options: [
        {
          en: 'get serializes the entries into the URL query string; post sends them in a request body.',
          da: 'get serialiserer posterne i URL’ens query string; post sender dem i en anmodningsbody.',
        },
        {
          en: 'get is for files; post is for text.',
          da: 'get er til filer; post er til tekst.',
        },
        {
          en: 'get validates the entries; post skips validation.',
          da: 'get validerer posterne; post springer validering over.',
        },
        {
          en: 'There is no difference; only the spelling differs.',
          da: 'Der er ingen forskel; kun stavemåden adskiller sig.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'GET serializes the search query into the URL, where it is visible; POST sends the login password in the request body. The method changes how the entries travel, not whether they are validated.',
        da: 'GET serialiserer søgeforespørgslen i URL’en, hvor den er synlig; POST sender loginadgangskoden i anmodningens body. Metoden ændrer, hvordan posterne rejser, ikke om de valideres.',
      },
    }),
    b.single({
      slug: 'required-blocks',
      section: 'Entries and submission',
      prompt: {
        en: 'The email field is empty and the user clicks Subscribe. What happens?',
        da: 'E-mailfeltet er tomt, og brugeren klikker på Subscribe. Hvad sker der?',
      },
      code: '<form action="/subscribe" method="post">\n    <label for="email">Email address</label>\n    <input type="email" id="email" name="email" required>\n    <button type="submit">Subscribe</button>\n</form>',
      language: 'html',
      options: [
        {
          en: 'Browser validation blocks the submission and reports the failed constraint.',
          da: 'Browserens validering blokerer indsendelsen og peger på den mislykkede betingelse.',
        },
        {
          en: 'The form submits with an empty email entry.',
          da: 'Formularen indsendes med en tom e-mailpost.',
        },
        {
          en: 'The button is disabled, so nothing happens.',
          da: 'Knappen er deaktiveret, så der sker intet.',
        },
        {
          en: 'The server rejects the request, because HTML cannot validate.',
          da: 'Serveren afviser anmodningen, fordi HTML ikke kan validere.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Browser validation can block an ordinary submission when a constraint such as required fails; it improves usability.',
        da: 'Browserens validering kan blokere en almindelig indsendelse, når en betingelse som required fejler; det forbedrer brugervenligheden.',
      },
    }),
    b.single({
      slug: 'server-validation',
      section: 'Entries and submission',
      prompt: {
        en: 'The team relies on the browser’s required attributes alone. A script submits crafted data straight to the endpoint. What is missing?',
        da: 'Teamet stoler alene på browserens required-attributter. Et script sender manipulerede data direkte til endpointet. Hvad mangler?',
      },
      options: [
        {
          en: 'Validation and authorization on the server — browser validation cannot replace them.',
          da: 'Validering og autorisation på serveren — browserens validering kan ikke erstatte dem.',
        },
        {
          en: 'novalidate on the form, so validation only happens on the server.',
          da: 'novalidate på formularen, så validering kun sker på serveren.',
        },
        {
          en: 'A switch from post to get on the endpoint.',
          da: 'Et skift fra post til get på endpointet.',
        },
        {
          en: 'Longer placeholders in the inputs.',
          da: 'Længere placeholders i inputterne.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Browser validation improves usability but cannot replace validation and authorization on the server. Turning off browser validation with novalidate does not add server validation; the server still has to validate and authorize every request.',
        da: 'Browserens validering forbedrer brugervenligheden, men kan ikke erstatte validering og autorisation på serveren. At slå browserens validering fra med novalidate tilføjer ikke servervalidering; serveren skal stadig validere og autorisere hver anmodning.',
      },
    }),

    // Instructions and interaction
    b.single({
      slug: 'describedby',
      section: 'Instructions and interaction',
      prompt: {
        en: 'A field needs extra instructions and error text next to it. Which attribute connects that text to the field?',
        da: 'Et felt behøver ekstra instruktioner og fejltekst ved siden af. Hvilken attribut forbinder den tekst med feltet?',
      },
      options: [
        { en: 'aria-describedby', da: 'aria-describedby' },
        { en: 'name', da: 'name' },
        { en: 'placeholder', da: 'placeholder' },
        { en: 'autocomplete', da: 'autocomplete' },
      ],
      answer: 0,
      explanation: {
        en: 'Connect extra instructions and error text with aria-describedby; the other attributes name the entry, hint at input or steer autofill.',
        da: 'Forbind ekstra instruktioner og fejltekst med aria-describedby; de andre attributter navngiver posten, giver et tip eller styrer autofill.',
      },
    }),
    b.single({
      slug: 'required-not-colour',
      section: 'Instructions and interaction',
      prompt: {
        en: 'Required fields are marked only by turning the field border red. What does the form still need?',
        da: 'Påkrævede felter markeres kun ved, at feltets kant bliver rød. Hvad mangler formularen stadig?',
      },
      options: [
        {
          en: 'The requirement must also be communicated in another way than colour.',
          da: 'Kravet skal også kommunikeres på en anden måde end med farve.',
        },
        {
          en: 'A darker shade of red.',
          da: 'En mørkere rød nuance.',
        },
        {
          en: 'A red background behind the field.',
          da: 'En rød baggrund bag feltet.',
        },
        {
          en: 'More red borders, on the labels too.',
          da: 'Flere røde kanter, også på labels.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Do not communicate required fields or errors through colour alone; a darker red, a red background or more red borders are still colour-only. Give the information in text or another non-colour cue as well.',
        da: 'Kommuniker ikke påkrævede felter eller fejl kun med farve; en mørkere rød, en rød baggrund eller flere røde kanter er stadig kun farve. Giv også informationen i tekst eller med et andet ikke-farvebaseret signal.',
      },
    }),
    b.single({
      slug: 'target-size-practical',
      section: 'Instructions and interaction',
      prompt: {
        en: 'The submit button is only 20 × 20 CSS pixels, which makes it hard to click. Which practical target size should clickable controls have where possible?',
        da: 'Submit-knappen er kun 20 × 20 CSS pixels, så den er svær at klikke på. Hvilken praktisk målstørrelse bør klikbare kontroller have, hvor det er muligt?',
      },
      options: [
        { en: 'Around 44 × 44 CSS pixels.', da: 'Omkring 44 × 44 CSS pixels.' },
        { en: 'Around 16 × 16 CSS pixels.', da: 'Omkring 16 × 16 CSS pixels.' },
        { en: 'Exactly the font size.', da: 'Præcis skriftstørrelsen.' },
        { en: 'As small as the design allows, as long as it is visible.', da: 'Så lille som designet tillader, så længe den er synlig.' },
      ],
      answer: 0,
      explanation: {
        en: 'Provide comfortably sized pointer targets; around 44 × 44 CSS pixels is a useful practical target where possible. A visible but tiny target is still hard to hit.',
        da: 'Giv klikbare mål en komfortabel størrelse; omkring 44 × 44 CSS pixels er et brugbart praktisk mål, hvor det er muligt. Et synligt, men meget lille mål er stadig svært at ramme.',
      },
    }),
    { ...b.matrix({
      slug: 'form-instructions',
      section: 'Instructions and interaction',
      prompt: {
        en: 'Is each statement about form instructions and interaction true or false?',
        da: 'Er hvert udsagn om formularinstruktioner og interaktion sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Visual order should stay consistent with source and keyboard order.',
            da: 'Visuel rækkefølge bør følge kilde- og tastaturrækkefølgen.',
          },
          0,
        ],
        [
          {
            en: 'A label connected by for can be placed anywhere on the page without hurting usability.',
            da: 'En label med for kan placeres overalt på siden uden at skade brugervenligheden.',
          },
          1,
        ],
        [
          {
            en: 'Related fields should be grouped meaningfully.',
            da: 'Relaterede felter bør grupperes meningsfuldt.',
          },
          0,
        ],
        [
          {
            en: 'A clear focus indicator helps a keyboard user see where they are.',
            da: 'En tydelig fokusindikator hjælper en tastaturbruger med at se, hvor brugeren er.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Visual order should match source and keyboard order; labels belong close to their fields; related fields should be grouped; and a clear focus indicator shows keyboard users where they are.',
        da: 'Visuel rækkefølge bør følge kilde- og tastaturrækkefølgen; labels bør stå tæt på deres felter; relaterede felter bør grupperes; og en tydelig fokusindikator viser tastaturbrugere, hvor de er.',
      },
    }), retired: true },
    b.matrix({
      slug: 'form-instructions.v2',
      section: 'Instructions and interaction',
      prompt: {
        en: 'A checkout form groups its delivery radios in a `<fieldset>` with a `<legend>`, keeps each label next to its field, and shows a visible focus ring. Is each statement true or false?',
        da: 'En betalingsformular grupperer sine leveringsradioer i et `<fieldset>` med en `<legend>`, holder hver label tæt på sit felt og viser en synlig fokusring. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Visual order should stay consistent with source and keyboard order.',
            da: 'Visuel rækkefølge bør følge kilde- og tastaturrækkefølgen.',
          },
          0,
        ],
        [
          {
            en: 'A label connected by for can be placed anywhere on the page without hurting usability.',
            da: 'En label med for kan placeres overalt på siden uden at skade brugervenligheden.',
          },
          1,
        ],
        [
          {
            en: 'Grouping the related radios in a fieldset with a legend is meaningful.',
            da: 'At gruppere de relaterede radioer i et fieldset med en legend er meningsfuldt.',
          },
          0,
        ],
        [
          {
            en: 'The visible focus ring helps a keyboard user see where they are.',
            da: 'Den synlige fokusring hjælper en tastaturbruger med at se, hvor brugeren er.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'The fieldset and legend group the radios, the labels stay next to their fields, and the focus ring shows keyboard position. A label still belongs close to its field, so moving it anywhere can hurt usability.',
        da: 'Fieldset og legend grupperer radioerne, labels bliver ved deres felter, og fokusringen viser tastaturpositionen. En label hører stadig tæt på sit felt, så den kan ikke flyttes overalt uden at skade brugervenligheden.',
      },
    }),
  ],
};
