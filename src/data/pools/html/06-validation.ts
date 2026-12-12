import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.06-validation';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // HTML Validation
    b.single({
      slug: 'validator-cannot-fetch-file-url',
      section: 'HTML Validation',
      prompt: {
        en: 'A student pastes file:///home/student/project/index.html into the W3C HTML validator. What happens?',
        da: 'En studerende indsætter file:///home/student/project/index.html i W3C’s HTML-validator. Hvad sker der?',
      },
      options: [
        {
          en: 'The validator cannot fetch the private local path; the source must be pasted or the file uploaded.',
          da: 'Validatoren kan ikke hente den private lokale sti; kildekoden skal indsættes, eller filen uploades.',
        },
        {
          en: 'The validator downloads the file and reports its errors.',
          da: 'Validatoren henter filen og rapporterer dens fejl.',
        },
        {
          en: 'The validator turns the path into a public URL.',
          da: 'Validatoren laver stien om til en offentlig URL.',
        },
        {
          en: 'The validator checks only the linked stylesheet.',
          da: 'Validatoren tjekker kun det linkede stylesheet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The W3C HTML validator accepts a public URL, an uploaded file, or pasted source. It cannot reach a private file:// path on the student’s computer.',
        da: 'W3C’s HTML-validator accepterer en offentlig URL, en uploadet fil eller indsat kildekode. Den kan ikke tilgå en privat file://-sti på den studerendes computer.',
      },
    }),
    b.single({
      slug: 'for-matches-id-not-name',
      section: 'HTML Validation',
      prompt: {
        en: 'The label has for="email", but the input below has no id. What is the validation problem?',
        da: 'Labelen har for="email", men inputfeltet nedenfor har intet id. Hvad er valideringsproblemet?',
      },
      code: '<label for="email">Email</label>\n<input name="email" type="email">',
      language: 'html',
      options: [
        {
          en: 'for must match the control’s unique id, so the label is not associated with the input.',
          da: 'for skal matche feltets unikke id. Derfor er labelen ikke knyttet til feltet.',
        },
        {
          en: 'The label is fine, because for can match the input’s name.',
          da: 'Labelen er fin, fordi for kan matche inputfeltets name.',
        },
        {
          en: 'The input is invalid because it has a name but no id.',
          da: 'Inputfeltet er ugyldigt, fordi det har et name, men intet id.',
        },
        {
          en: 'The label needs a name attribute to point at the input.',
          da: 'Labelen skal have en name-attribut for at pege på inputfeltet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'for refers to the control’s unique id, not its name. Without id="email" on the input, the label does not refer to that control.',
        da: 'for henviser til kontrollens unikke id, ikke dens name. Uden id="email" på inputfeltet henviser labelen ikke til den kontrol.',
      },
    }),
    { ...b.matrix({
      slug: 'html-validator-coverage',
      section: 'HTML Validation',
      prompt: {
        en: 'Does the HTML validator normally report each problem?',
        da: 'Rapporterer HTML-validatoren normalt hvert problem?',
      },
      rows: [
        [{ en: 'Two elements share the same id.', da: 'To elementer deler det samme id.' }, 0],
        [{ en: 'An em element closes after its parent p.', da: 'Et em-element lukkes efter sit forældreelement p.' }, 0],
        [{ en: 'An image is missing its required alt attribute.', da: 'Et billede mangler den krævede alt-attribut.' }, 0],
        [{ en: 'Grey text on a light background is hard to read.', da: 'Grå tekst på en lys baggrund er svær at læse.' }, 1],
        [{ en: 'A link points to a page that no longer exists.', da: 'Et link peger på en side, der ikke findes længere.' }, 1],
      ],
      columns: [
        { en: 'Reports it', da: 'Rapporterer det' },
        { en: 'Does not report it', da: 'Rapporterer det ikke' },
      ],
      explanation: {
        en: 'The HTML validator finds structural problems such as duplicate IDs, invalid nesting, and missing required attributes. It does not judge contrast or whether a destination URL works.',
        da: 'HTML-validatoren finder strukturelle problemer som dobbelte id’er, ugyldig nesting og manglende krævede attributter. Den vurderer ikke kontrast eller om en destinations-URL virker.',
      },
    }), retired: true },
    b.matrix({
      slug: 'html-validator-coverage.v2',
      section: 'HTML Validation',
      prompt: {
        en: 'A page has two elements with id="email", an em that closes after its parent p, an img without alt, grey text on a white background, and a link to a page that no longer exists. For each problem, choose whether the HTML validator normally reports it.',
        da: 'En side har to elementer med id="email", et em der lukkes efter sit forældreelement p, et img uden alt, grå tekst på hvid baggrund og et link til en side, der ikke findes længere. Vælg for hvert problem, om HTML-validatoren normalt rapporterer det.',
      },
      rows: [
        [{ en: 'Two elements share the same id.', da: 'To elementer deler det samme id.' }, 0],
        [{ en: 'An em element closes after its parent p.', da: 'Et em-element lukkes efter sit forældreelement p.' }, 0],
        [{ en: 'An image is missing its required alt attribute.', da: 'Et billede mangler den krævede alt-attribut.' }, 0],
        [{ en: 'Grey text on a light background is hard to read.', da: 'Grå tekst på en lys baggrund er svær at læse.' }, 1],
        [{ en: 'A link points to a page that no longer exists.', da: 'Et link peger på en side, der ikke findes længere.' }, 1],
      ],
      columns: [
        { en: 'Reports it', da: 'Rapporterer det' },
        { en: 'Does not report it', da: 'Rapporterer det ikke' },
      ],
      explanation: {
        en: 'The validator reports the duplicate id, the invalid em/p nesting and the missing alt because they are structural HTML problems. It does not judge colour contrast or whether the destination of a link still exists.',
        da: 'Validatoren rapporterer det dobbelte id, den ugyldige em/p-nesting og det manglende alt, fordi det er strukturelle HTML-problemer. Den vurderer ikke farvekontrast eller om et links destination stadig findes.',
      },
    }),
    { ...b.single({
      slug: 'ambiguous-label-for',
      section: 'HTML Validation',
      prompt: {
        en: 'Both inputs below use id="email". What is the problem with the label?',
        da: 'Begge inputfelter nedenfor bruger id="email". Hvad er problemet med labelen?',
      },
      code: '<label for="email">Email</label>\n<input id="email" name="work" type="email">\n<input id="email" name="home" type="email">',
      language: 'html',
      options: [
        {
          en: 'The for value matches two controls, so the label’s relationship is ambiguous.',
          da: 'For-værdien matcher to kontroller, så labelens relation er tvetydig.',
        },
        {
          en: 'The label works with both controls, because ids may be repeated.',
          da: 'Labelen virker med begge kontroller, fordi id’er må gentages.',
        },
        {
          en: 'The label breaks because for must contain a class name.',
          da: 'Labelen virker ikke, fordi for skal indeholde et klassenavn.',
        },
        {
          en: 'The label breaks because for must refer to the name attribute.',
          da: 'Labelen virker ikke, fordi for skal henvise til name-attributten.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'This question was retired because it described the label association as ambiguous. Both inputs have the same invalid duplicate ID, and the browser associates the label with the first input.',
        da: 'Spørgsmålet er udgået, fordi det beskrev labelens tilknytning som tvetydig. De to inputfelter har samme id, hvilket er ugyldigt. Browseren knytter labelen til det første felt.',
      },
    }), retired: true },
    b.single({
      slug: 'duplicate-id-label-targets-first',
      section: 'HTML Validation',
      prompt: {
        en: 'Both inputs below use id="email". Which statement about the document and the label association is correct?',
        da: 'Begge inputfelter nedenfor bruger id="email". Hvilket udsagn om dokumentet og labelens tilknytning er korrekt?',
      },
      code: '<label for="email">Email</label>\n<input id="email" name="work" type="email">\n<input id="email" name="home" type="email">',
      language: 'html',
      options: [
        {
          en: 'The duplicate ID violates the uniqueness rule, and the label is associated with the first input.',
          da: 'Det dobbelte id overtræder kravet om unikke id’er, og labelen knyttes til det første inputfelt.',
        },
        {
          en: 'The label is associated with both inputs because ids may be repeated.',
          da: 'Labelen knyttes til begge inputfelter, fordi id’er må gentages.',
        },
        {
          en: 'The label works only if for matches the input’s name attribute.',
          da: 'Labelen virker kun, hvis for matcher inputfeltets name-attribut.',
        },
        {
          en: 'The browser discards both inputs because their ids are duplicated.',
          da: 'Browseren fjerner begge inputfelter, fordi deres id’er er ens.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An ID must be unique. The browser finds the first element with id="email" in tree order. Because that element is an input, it becomes the labeled control.',
        da: 'Et id skal være unikt. Browseren finder det første element med id="email" i dokumentrækkefølgen. Det er et inputfelt, så browseren knytter labelen til det.',
      },
    }),
    b.bug({
      slug: 'duplicate-id-input',
      section: 'HTML Validation',
      prompt: {
        en: 'The label and email field should keep their current connection. Which line reuses an ID that is already in use?',
        da: 'Labelen og e-mailfeltet skal forblive knyttet sammen. Hvilken linje genbruger et id, der allerede er i brug?',
      },
      code: '<label for="email">Email</label>\n<input id="email" name="email" type="email">\n<input id="email" name="phone" type="tel">',
      line: 3,
      language: 'html',
      explanation: {
        en: 'Line 3 reuses id="email". Give the phone input a distinct ID, such as id="phone". The existing label still points to the email input.',
        da: 'Linje 3 genbruger id="email". Giv telefonfeltet et andet id, fx id="phone". Den eksisterende label peger stadig på e-mailfeltet.',
      },
    }),
    { ...b.bug({
      slug: 'reversed-closing-tags',
      section: 'HTML Validation',
      prompt: {
        en: 'The elements should close in the reverse order to which they open, but the validator reports invalid nesting. Mark the line with the bug.',
        da: 'Elementerne skal lukke i omvendt rækkefølge af, hvordan de åbnes, men validatoren rapporterer ugyldig nesting. Markér linjen med fejlen.',
      },
      code: '<p>This is <strong>important.</p></strong>',
      line: 1,
      language: 'html',
      explanation: {
        en: 'Close </strong> before </p>: <strong> is inside <p>, so it must end first.',
        da: 'Sæt </strong> før </p>: <strong> står inde i <p> og skal derfor lukkes først.',
      },
    }), retired: true },
    b.bug({
      slug: 'reversed-closing-tags.v2',
      section: 'HTML Validation',
      prompt: {
        en: 'The validator reports invalid nesting. Mark the line with the error.',
        da: 'Validatoren rapporterer ugyldig nesting. Markér linjen med fejlen.',
      },
      code: '<p>This is <em>valid</em> nesting.</p>\n<ul>\n    <li>First item</li>\n</ul>\n<p>This is <strong>important.</p></strong>',
      line: 5,
      language: 'html',
      explanation: {
        en: 'On line 5, </strong> must come before </p>: strong is inside the paragraph, so the inner element closes first. The first four lines close in reverse order and are valid.',
        da: 'På linje 5 skal </strong> stå før </p>: strong ligger inde i afsnittet, så det indre element lukkes først. De første fire linjer lukkes i omvendt rækkefølge og er gyldige.',
      },
    }),
    { ...b.match({
      slug: 'validation-reports',
      section: 'HTML Validation',
      prompt: {
        en: 'Match each validator report to what it means.',
        da: 'Match hver validator-rapport med dens betydning.',
      },
      pairs: [
        [
          { code: 'Duplicate ID "email"' },
          {
            en: 'Two elements share an id, so the label’s for attribute is ambiguous',
            da: 'To elementer deler et id, så labelens for-attribut er tvetydig',
          },
        ],
        [
          { code: '<p><em>HTML</p></em>' },
          {
            en: 'The tags overlap instead of closing in reverse order',
            da: 'Taggene overlapper i stedet for at lukke i omvendt rækkefølge',
          },
        ],
        [
          { code: 'font-size: 16' },
          { en: 'A nonzero length is missing a unit', da: 'En længde, der ikke er nul, mangler en enhed' },
        ],
        [
          { code: 'Unknown property: view-transition-name' },
          {
            en: 'The validator’s profile may lag a newer browser feature',
            da: 'Validatorens profil kan være bagud i forhold til en nyere browserfunktion',
          },
        ],
      ],
      explanation: {
        en: 'Each report points at a rule: unique ids, reverse-order closing, units on lengths, and validator profiles that lag browser features.',
        da: 'Hver rapport peger på en regel: unikke id’er, lukning i omvendt rækkefølge, enheder på længder og validatorprofiler, der er bagud i forhold til browserfunktioner.',
      },
    }), retired: true },
    b.match({
      slug: 'validation-reports-unique-ids',
      section: 'HTML Validation',
      prompt: {
        en: 'Match each validator report or snippet to its meaning.',
        da: 'Match hver validatorrapport eller snippet med dens betydning.',
      },
      pairs: [
        [{ en: 'Duplicate ID "email"', da: 'Duplikeret ID "email"' }, { en: 'An ID must be unique within the document', da: 'Et ID skal være unikt i dokumentet' }],
        [{ code: '<p><em>HTML</p></em>' }, { en: 'The tags overlap instead of closing in reverse order', da: 'Taggene overlapper i stedet for at lukke i omvendt rækkefølge' }],
        [{ code: 'font-size: 16' }, { en: 'A nonzero length is missing a unit', da: 'En længde, der ikke er nul, mangler en enhed' }],
        [{ en: 'Unknown property: view-transition-name', da: 'Ukendt egenskab: view-transition-name' }, { en: 'The validator’s profile may lag a newer browser feature', da: 'Validatorens profil kan være bagud i forhold til en nyere browserfunktion' }],
      ],
      explanation: {
        en: 'Use a unique `id` for each element. Close nested tags from the inside out. CSS lengths such as `16px` need a unit when they are nonzero. An older validator profile may flag a newer property that browsers support.',
        da: 'Brug et unikt `id` for hvert element. Luk indlejrede tags indefra og ud. CSS-længder som `16px` kræver en enhed, når værdien ikke er nul. En ældre validatorprofil kan markere en nyere egenskab, som browsere understøtter.',
      },
    }),
    b.typed({
      slug: 'label-for-attribute',
      section: 'HTML Validation',
      prompt: {
        en: 'Write the attribute that connects the label to the input with id email. Put the value in quotes.',
        da: 'Skriv attributten, der forbinder labelen med inputfeltet med id email. Sæt værdien i anførselstegn.',
      },
      code: '<label {{answer}}>Email</label>\n<input id="email" name="email" type="email">',
      expected: 'for="email"',
      alternatives: ["for='email'"],
      language: 'html',
      explanation: {
        en: 'The for attribute names the control’s unique id, here email. That makes clicking the label focus the matching input.',
        da: 'For-attributten angiver kontrollens unikke id, her email. Det gør, at et klik på labelen fokuserer det matchende inputfelt.',
      },
    }),

    // CSS Validation
    b.single({
      slug: 'invalid-declaration-discarded',
      section: 'CSS Validation',
      prompt: {
        en: 'The browser loads this rule. What is the most likely result?',
        da: 'Browseren indlæser denne regel. Hvad er det mest sandsynlige resultat?',
      },
      code: 'p {\n    color: navy;\n    font-size: 16;\n    background: white;\n}',
      language: 'css',
      options: [
        {
          en: 'font-size is discarded, while color and background still apply.',
          da: 'font-size kasseres, mens color og background stadig anvendes.',
        },
        { en: 'The entire rule is discarded.', da: 'Hele reglen kasseres.' },
        { en: 'The page fails to load.', da: 'Siden kan ikke indlæses.' },
        { en: 'font-size is automatically treated as 16px.', da: 'font-size behandles automatisk som 16px.' },
      ],
      answer: 0,
      explanation: {
        en: 'The font size is missing px. Write font-size: 16px; instead. The browser ignores the font-size line without a unit, but still applies color and background.',
        da: 'Fontstørrelsen mangler px. Skriv font-size: 16px; i stedet. Browseren ignorerer font-size-linjen uden en enhed, men bruger stadig color og background.',
      },
    }),
    b.single({
      slug: 'missing-length-unit',
      section: 'CSS Validation',
      prompt: {
        en: 'Which declaration is invalid because a nonzero length has no unit?',
        da: 'Hvilken deklaration er ugyldig, fordi en længde, der ikke er nul, mangler en enhed?',
      },
      options: [
        { en: 'font-size: 16', da: 'font-size: 16' },
        { en: 'font-size: 16px', da: 'font-size: 16px' },
        { en: 'margin: 0', da: 'margin: 0' },
        { en: 'width: 50%', da: 'width: 50%' },
      ],
      answer: 0,
      explanation: {
        en: 'font-size: 16 is missing a unit. Use font-size: 16px to set it to 16 pixels. margin: 0 works without a unit, and width can use a percentage.',
        da: 'font-size: 16 mangler en enhed. Brug font-size: 16px for at sætte størrelsen til 16 pixels. margin: 0 virker uden en enhed, og width kan angives i procent.',
      },
    }),
    { ...b.multi({
      slug: 'css-validator-facts',
      section: 'CSS Validation',
      prompt: {
        en: 'Which statements about the W3C CSS validator are true? Select all that apply.',
        da: 'Hvilke udsagn om W3C’s CSS-validator er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'It checks stylesheet syntax and values.', da: 'Den kontrollerer stylesheetets syntaks og værdier.' },
        { en: 'It can report an invalid colour value.', da: 'Den kan rapportere en ugyldig farveværdi.' },
        {
          en: 'It guarantees identical rendering in every browser.',
          da: 'Den garanterer identisk rendering i alle browsere.',
        },
        {
          en: 'It reports low colour contrast on the rendered page.',
          da: 'Den rapporterer lav kontrast på den renderede side.',
        },
        {
          en: 'It checks that the HTML document has unique ids.',
          da: 'Den kontrollerer, at HTML-dokumentet har unikke id’er.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The CSS validator checks stylesheet syntax and values, so an invalid colour value is in scope. It does not guarantee rendering, judge contrast, or check HTML ids.',
        da: 'CSS-validatoren kontrollerer stylesheetets syntaks og værdier, så en ugyldig farveværdi ligger inden for dens område. Den garanterer ikke rendering, vurderer ikke kontrast og tjekker ikke HTML-id’er.',
      },
    }), retired: true },
    b.multi({
      slug: 'css-validator-facts.v2',
      section: 'CSS Validation',
      prompt: {
        en: 'A CSS validator checks the stylesheet below. Which statements are true? Select all that apply.',
        da: 'En CSS-validator kontrollerer stylesheetet nedenfor. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      code: 'p {\n    color: #12;\n    font-size: 16;\n    background: white;\n}',
      language: 'css',
      options: [
        { en: 'It checks stylesheet syntax and values.', da: 'Den kontrollerer stylesheetets syntaks og værdier.' },
        { en: 'It can report the invalid colour value #12.', da: 'Den kan rapportere den ugyldige farveværdi #12.' },
        { en: 'It guarantees identical rendering in every browser.', da: 'Den garanterer identisk rendering i alle browsere.' },
        { en: 'It reports low colour contrast on the rendered page.', da: 'Den rapporterer lav kontrast på den renderede side.' },
        { en: 'It checks that the HTML document has unique ids.', da: 'Den kontrollerer, at HTML-dokumentet har unikke id’er.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The stylesheet contains two value errors: #12 is not a valid colour and font-size: 16 has no unit. The CSS validator reports syntax and values, but it does not guarantee rendering, judge contrast or check HTML ids.',
        da: 'Stylesheetet indeholder to værdifejl: #12 er ikke en gyldig farve, og font-size: 16 mangler en enhed. CSS-validatoren rapporterer syntaks og værdier, men garanterer ikke rendering, vurderer ikke kontrast og tjekker ikke HTML-id’er.',
      },
    }),
    b.typed({
      slug: 'write-font-size',
      section: 'CSS Validation',
      prompt: {
        en: 'Write the declaration that sets the font size of p to 16 pixels.',
        da: 'Skriv deklarationen, der sætter fontstørrelsen på p til 16 pixels.',
      },
      code: 'p {\n    {{answer}}\n}',
      expected: 'font-size: 16px;',
      alternatives: ['font-size: 16px'],
      language: 'css',
      explanation: {
        en: 'Write font-size: 16px;. The px means pixels. Without a unit, the browser ignores the line.',
        da: 'Skriv font-size: 16px;. px betyder pixels. Uden en enhed ignorerer browseren linjen.',
      },
    }),
    { ...b.categorise({
      slug: 'which-validator-catches',
      section: 'CSS Validation',
      prompt: {
        en: 'Sort each problem by the validator that normally catches it.',
        da: 'Sortér hvert problem efter, hvilken validator der normalt fanger det.',
      },
      categories: [
        { en: 'HTML validator', da: 'HTML-validator' },
        { en: 'CSS validator', da: 'CSS-validator' },
      ],
      items: [
        [{ en: 'Two elements share the same id', da: 'To elementer deler det samme id' }, 0],
        [{ en: 'An em element closes after its parent p', da: 'Et em-element lukkes efter sit forældreelement p' }, 0],
        [{ en: 'A required alt attribute is missing', da: 'En krævet alt-attribut mangler' }, 0],
        [{ en: 'font-size: 16 has no unit', da: 'font-size: 16 mangler en enhed' }, 1],
        [{ en: 'color: #12 is not a valid colour value', da: 'color: #12 er ikke en gyldig farveværdi' }, 1],
      ],
      explanation: {
        en: 'The HTML validator handles document structure such as ids, nesting, and required attributes. The CSS validator handles stylesheet syntax and values such as lengths and colours.',
        da: 'HTML-validatoren håndterer dokumentstruktur som id’er, nesting og krævede attributter. CSS-validatoren håndterer stylesheetets syntaks og værdier som længder og farver.',
      },
    }), retired: true },
    b.categorise({
      slug: 'which-validator-catches.v2',
      section: 'CSS Validation',
      prompt: {
        en: 'A page has the defects below. Sort each problem by the validator that normally catches it.',
        da: 'En side har defekterne nedenfor. Sortér hvert problem efter, hvilken validator der normalt fanger det.',
      },
      categories: [
        { en: 'HTML validator', da: 'HTML-validator' },
        { en: 'CSS validator', da: 'CSS-validator' },
      ],
      items: [
        [{ en: 'id="email" is used twice', da: 'id="email" bruges to gange' }, 0],
        [{ en: '<p><em>HTML</p></em>', da: '<p><em>HTML</p></em>' }, 0],
        [{ en: '<img src="logo.png"> without alt', da: '<img src="logo.png"> uden alt' }, 0],
        [{ en: 'font-size: 16 without a unit', da: 'font-size: 16 uden enhed' }, 1],
        [{ en: 'color: #12 is not a valid colour', da: 'color: #12 er ikke en gyldig farve' }, 1],
      ],
      explanation: {
        en: 'The duplicate id, the overlapping p/em tags and the missing alt are HTML structure problems. The unitless length and the invalid colour value are CSS syntax problems, so the CSS validator catches them.',
        da: 'Det dobbelte id, de overlappende p/em-tags og det manglende alt er HTML-strukturproblemer. Længden uden enhed og den ugyldige farveværdi er CSS-syntaksproblemer, så CSS-validatoren fanger dem.',
      },
    }),
    b.bug({
      slug: 'css-unit-missing',
      section: 'CSS Validation',
      prompt: {
        en: 'The font size should be 16 pixels, but the browser ignores the declaration. Mark the line with the bug.',
        da: 'Fontstørrelsen skal være 16 pixels, men browseren ignorerer deklarationen. Markér linjen med fejlen.',
      },
      code: 'p {\n    color: navy;\n    font-size: 16;\n}',
      line: 3,
      language: 'css',
      explanation: {
        en: 'Line 3 is missing px after 16. Write font-size: 16px; instead. The browser ignores the line without a unit.',
        da: 'Linje 3 mangler px efter 16. Skriv font-size: 16px; i stedet. Browseren ignorerer linjen uden en enhed.',
      },
    }),
    b.matrix({
      slug: 'valid-css-declarations',
      section: 'CSS Validation',
      prompt: {
        en: 'Is each CSS declaration valid?',
        da: 'Er hver CSS-deklaration gyldig?',
      },
      rows: [
        [{ en: 'font-size: 16px', da: 'font-size: 16px' }, 0],
        [{ en: 'font-size: 16', da: 'font-size: 16' }, 1],
        [{ en: 'margin: 0', da: 'margin: 0' }, 0],
        [{ en: 'font-size: 1.5rem', da: 'font-size: 1.5rem' }, 0],
        [{ en: 'padding: 2', da: 'padding: 2' }, 1],
      ],
      columns: [
        { en: 'Valid', da: 'Gyldig' },
        { en: 'Invalid', da: 'Ugyldig' },
      ],
      explanation: {
        en: 'A nonzero length needs a unit, so 16 and 2 are invalid while 16px and 1.5rem are valid. Zero needs no unit, so margin: 0 is valid.',
        da: 'En længde, der ikke er nul, kræver en enhed, så 16 og 2 er ugyldige, mens 16px og 1.5rem er gyldige. Nul kræver ingen enhed, så margin: 0 er gyldig.',
      },
    }),

    // Validation and Browser Behaviour
    { ...b.single({
      slug: 'validity-not-behaviour',
      section: 'Validation and Browser Behaviour',
      prompt: {
        en: 'A page passes the HTML validator. Which problem can it still have?',
        da: 'En side består HTML-validatoren. Hvilket problem kan den stadig have?',
      },
      options: [
        { en: 'Text with unreadable contrast', da: 'Tekst med ulæselig kontrast' },
        { en: 'Two elements with the same id', da: 'To elementer med det samme id' },
        { en: 'A strong element closing after its parent p', da: 'Et strong-element, der lukkes efter sit forældreelement p' },
        { en: 'An image without its required alt attribute', da: 'Et billede uden den krævede alt-attribut' },
      ],
      answer: 0,
      explanation: {
        en: 'Valid markup is not proof of correct behaviour; a valid page can still have unreadable contrast, unclear link text, a broken URL, or an unusable keyboard interaction. The other three are structural problems the validator catches.',
        da: 'Gyldig markup er ikke bevis på korrekt adfærd; en gyldig side kan stadig have ulæselig kontrast, uklart linktekst, en brudt URL eller en ubrugelig tastaturinteraktion. De tre andre er strukturelle problemer, som validatoren fanger.',
      },
    }), retired: true },
    { ...b.multi({
      slug: 'valid-page-remaining-problems',
      section: 'Validation and Browser Behaviour',
      prompt: {
        en: 'Which problems can remain on a page that validates? Select all that apply.',
        da: 'Hvilke problemer kan være tilbage på en side, der validerer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Grey text on a light background is hard to read.', da: 'Grå tekst på en lys baggrund er svær at læse.' },
        { en: 'The link text “Click here” does not say where the link goes.', da: 'Linkteksten “Klik her” siger ikke, hvor linket går hen.' },
        {
          en: 'The menu cannot be operated with a keyboard.',
          da: 'Menuen kan ikke betjenes med tastaturet.',
        },
        { en: 'Two elements use the same id.', da: 'To elementer bruger det samme id.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Validity covers the language rules, not usability or accessibility. Contrast, link text, and keyboard use can still fail, while duplicate ids are a structural error the validator reports.',
        da: 'Gyldighed dækker sprogets regler, ikke brugervenlighed eller tilgængelighed. Kontrast, linktekst og tastaturbetjening kan stadig svigte, mens dobbelte id’er er en strukturel fejl, som validatoren rapporterer.',
      },
    }), retired: true },
    b.multi({
      slug: 'valid-page-remaining-problems.v2',
      section: 'Validation and Browser Behaviour',
      prompt: {
        en: 'The page below validates as HTML. Which problems can remain? Select all that apply.',
        da: 'Siden nedenfor validerer som HTML. Hvilke problemer kan være tilbage? Vælg alle, der passer.',
      },
      code: '<main>\n  <p style="color: #cccccc; background: #ffffff;">Visit Paris this summer.</p>\n  <a href="booking.html">Click here</a>\n  <div class="menu" onclick="toggleMenu()">Menu</div>\n</main>',
      language: 'html',
      options: [
        { en: 'Grey text on a light background is hard to read.', da: 'Grå tekst på en lys baggrund er svær at læse.' },
        { en: 'The link text “Click here” does not say where the link goes.', da: 'Linkteksten “Klik her” siger ikke, hvor linket går hen.' },
        { en: 'The menu cannot be operated with a keyboard.', da: 'Menuen kan ikke betjenes med tastaturet.' },
        { en: 'Two elements use the same id.', da: 'To elementer bruger det samme id.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The page can be valid HTML and still have grey-on-white text with poor contrast, a “Click here” link with no destination in its text, and a div menu that cannot receive keyboard focus. There is no duplicate id in the snippet, so that problem does not remain.',
        da: 'Siden kan være gyldig HTML og stadig have grå tekst på hvid baggrund med dårlig kontrast, et “Klik her”-link uden destination i teksten og en div-menu, der ikke kan få tastaturfokus. Der er intet dobbelt id i snippet, så det problem er ikke til stede.',
      },
    }),
    b.single({
      slug: 'dom-differs-from-source',
      section: 'Validation and Browser Behaviour',
      prompt: {
        en: 'A developer opens DevTools and sees a structure that differs from the HTML source. Why can the live DOM differ from the source?',
        da: 'En udvikler åbner DevTools og ser en struktur, der afviger fra HTML-kildekoden. Hvorfor kan den levende DOM afvige fra kilden?',
      },
      options: [
        {
          en: 'Parsing repairs markup, and JavaScript can change the DOM after parsing.',
          da: 'Parsing reparerer markup, og JavaScript kan ændre DOM’en efter parsing.',
        },
        { en: 'The validator rewrites the source file.', da: 'Validatoren omskriver kildefilen.' },
        { en: 'CSS inserts the missing elements into the DOM.', da: 'CSS indsætter de manglende elementer i DOM’en.' },
        { en: 'The browser always shows a cached copy of the source.', da: 'Browseren viser altid en cachet kopi af kilden.' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser’s DOM can differ from the source because parsing repairs markup and JavaScript changes it. Source validation and live DOM inspection answer different questions.',
        da: 'Browserens DOM kan afvige fra kilden, fordi parsing reparerer markup, og JavaScript ændrer den. Validering af kilden og inspektion af den levende DOM besvarer forskellige spørgsmål.',
      },
    }),
    b.categorise({
      slug: 'source-or-live-dom',
      section: 'Validation and Browser Behaviour',
      prompt: {
        en: 'Decide whether each question is answered by validating the source or by inspecting the live DOM.',
        da: 'Afgør, om hvert spørgsmål besvares ved at validere kilden eller ved at inspicere den levende DOM.',
      },
      categories: [
        { en: 'Source validation', da: 'Validering af kilden' },
        { en: 'Live DOM inspection', da: 'Inspektion af den levende DOM' },
      ],
      items: [
        [{ en: 'Does the markup follow the HTML content rules?', da: 'Følger markup HTML’s indholdsregler?' }, 0],
        [{ en: 'Do two elements share the same id?', da: 'Deler to elementer det samme id?' }, 0],
        [
          {
            en: 'Which element is the parent after the browser repaired the markup?',
            da: 'Hvilket element er forælder, efter browseren reparerede markup?',
          },
          1,
        ],
        [
          { en: 'What did JavaScript add to the page after load?', da: 'Hvad tilføjede JavaScript til siden efter indlæsning?' },
          1,
        ],
      ],
      explanation: {
        en: 'Source validation answers whether the markup follows the language rules. Live DOM inspection answers what the document looks like after parsing repairs and scripts.',
        da: 'Validering af kilden besvarer, om markup følger sprogets regler. Inspektion af den levende DOM besvarer, hvordan dokumentet ser ud efter parsing-reparationer og scripts.',
      },
    }),
  ],
};
