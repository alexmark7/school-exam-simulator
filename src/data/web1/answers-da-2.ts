import type { DanishOverlay } from '../danish-overlay';

/** Danish for WEB1 bank questions written before the bilingual builders (part 2). */
export const web1AnswersDa2: DanishOverlay = {
  // ── web1.p02.q05 (single-select)
  // Prompt: Which CSS selector targets only the <h2> tag with the text "Mission"?
  "web1.p02.q05": {
    // EN: #mission h2 selects h2 elements inside the element with id="mission", which is exactly the "Mission" heading. .mission h2 needs a class, main h2 also matches the Products heading, and h2#mission would require the id on the h2 itself.
    "explanationDa": '#mission h2 vælger h2-elementer inde i elementet med id="mission", og det er netop overskriften "Mission". .mission h2 kræver en klasse, main h2 matcher også overskriften Products, og h2#mission ville kræve id\'et på selve h2-elementet.',
    // EN: .mission h2
    "options.opt-class-mission-h2": '.mission h2',
    // EN: #mission h2
    "options.opt-id-mission-h2": '#mission h2',
    // EN: main h2
    "options.opt-main-h2": 'main h2',
    // EN: h2#mission
    "options.opt-h2-id-mission": 'h2#mission',
  },
  // ── web1.p03.q01 (single-select)
  // Prompt: How many columns are shown at 400px screen width (see code below)?
  //   | .container {
  //   |     display: grid;
  //   |     grid-template-columns: 1fr 1fr 1fr;
  //   | }
  //   |
  //   | @media (max-width: 800px) {
  //   |     .container {
  //   |         grid-template-columns: 1fr 1fr;
  //   |     }
  //   | }
  //   |
  //   | @media (max-width: 500px) {
  //   |     .container {
  //   |         grid-template-columns: 1fr;
  //   |     }
  //   | }
  "web1.p03.q01": {
    // EN: At 400px both media queries match, and because they have equal specificity the last matching rule wins, so the 500px rule applies and the container shows a single column.
    "explanationDa": 'Når visningsområdet er 400 px bredt, matcher begge medieforespørgsler. Begge regler har samme selektor, så den sidste gælder. Den viser én kolonne.',
    // EN: 3
    "options.opt-3-columns": '3',
    // EN: 2
    "options.opt-2-columns": '2',
    // EN: 1
    "options.opt-1-column": '1',
  },
  // ── web1.p04.q01 (visual-choice)
  // Prompt: How will the items be placed in the grid?
  "web1.p04.q01": {
    // EN: Item A spans grid-column 1 / 3, filling the whole first row across the two columns. Auto-placement then puts B and C in the second row and D in the third row, leaving the second cell of the third row empty.
    "explanationDa": 'Element A spænder over grid-column 1 / 3 og fylder hele første række over de to kolonner. Den automatiske placering sætter derefter B og C i anden række og D i tredje række, så den anden celle i tredje række står tom.',
    // EN: Layout A
    "choices.choice-a": 'Layout A',
    // EN: Layout B
    "choices.choice-b": 'Layout B',
    // EN: Layout C
    "choices.choice-c": 'Layout C',
  },
  // ── web1.p04.q02 (single-select)
  // Prompt: What does the CSS rule ".a { grid-column: 1 / 3; }" do?
  "web1.p04.q02": {
    // EN: grid-column: 1 / 3 makes the item start in column line 1 and end at column line 3, so it spans both columns of the two-column grid.
    "explanationDa": 'grid-column: 1 / 3 får elementet til at starte ved kolonnelinje 1 og slutte ved kolonnelinje 3, så det spænder over begge kolonner i gitteret med to kolonner.',
    // EN: Spans across both columns in the CSS grid
    "options.opt-spans-both": 'Spænder over begge kolonner i CSS-griddet',
    // EN: Places item in column 1 only
    "options.opt-column-1-only": 'Placerer elementet kun i kolonne 1',
    // EN: Places the item starting in column 1 with a width of 3 columns
    "options.opt-start-1-width-3": 'Placerer elementet med start i kolonne 1 og en bredde på 3 kolonner',
    // EN: Creates a new column
    "options.opt-creates-column": 'Opretter en ny kolonne',
    // EN: Moves item to row 3
    "options.opt-moves-row-3": 'Flytter elementet til række 3',
  },
  // ── web1.p04.q03 (visual-choice)
  // Prompt: What would the layout look like if the .a rule was removed?
  "web1.p04.q03": {
    // EN: Without the .a rule every item is one cell wide, so auto-placement simply fills the two columns in order: A and B in the first row and C and D in the second row.
    "explanationDa": 'Uden reglen for .a er hvert element én celle bredt, så den automatiske placering blot fylder de to kolonner i rækkefølge: A og B i første række og C og D i anden række.',
    // EN: Layout A
    "choices.choice-a": 'Layout A',
    // EN: Layout B
    "choices.choice-b": 'Layout B',
    // EN: Layout C
    "choices.choice-c": 'Layout C',
    // EN: Layout D
    "choices.choice-d": 'Layout D',
  },
  // ── web1.p04.q04 (single-select)
  // Prompt: What is the effect of "gap: 10px" in this layout?
  "web1.p04.q04": {
    // EN: gap sets the size of the gutters between grid rows and columns, so it adds space between the items without changing their size or position.
    "explanationDa": 'gap tilføjer mellemrum mellem gitterets rækker og kolonner. Mellemrummet optager plads, så der er mindre bredde til de to 1fr-kolonner.',
    // EN: Adds space between items
    "options.opt-adds-space": 'Tilføjer plads mellem elementerne',
    // EN: Increases item size
    "options.opt-increases-size": 'Øger elementernes størrelse',
    // EN: Adds margin to container
    "options.opt-adds-margin": 'Tilføjer margin til containeren',
    // EN: Positions items differently
    "options.opt-positions-differently": 'Placerer elementerne anderledes',
  },
  // ── web1.p04.q05 (single-select)
  // Prompt: What happens if a fifth element is added?
  "web1.p04.q05": {
    // EN: With A spanning the first row, B and C fill the second row and D takes the first cell of the third row. A fifth item therefore fills the remaining empty cell of that existing third row.
    "explanationDa": 'Når A spænder over første række, udfylder B og C anden række, og D tager den første celle i tredje række. Et femte element udfylder derfor den resterende tomme celle i den eksisterende tredje række.',
    // EN: It creates a new column
    "options.opt-new-column": 'Det opretter en ny kolonne',
    // EN: It overlaps existing items
    "options.opt-overlaps": 'Det overlapper eksisterende elementer',
    // EN: It disappears
    "options.opt-disappears": 'Det forsvinder',
    // EN: It creates a new row automatically
    "options.opt-new-row": 'Det opretter automatisk en ny række',
    // EN: It fills the empty cell in the existing third row (added for practice)
    "options.opt-fills-third-row-cell": 'Det udfylder den tomme celle i den eksisterende tredje række',
  },
  // ── web1.p05.q01 (matrix)
  // Prompt: Classify the statements below as true or false based on the following code.
  "web1.p05.q01": {
    // EN: The email input has type="email", so the browser checks the format. The age input has max="65", so it rejects values above 65. A textarea accepts multiple lines of text, so the comment statement is false.
    "explanationDa": 'E-mailfeltet har type="email", så browseren kontrollerer formatet. Værdier over 65 kan godt indtastes i aldersfeltet, men de består ikke valideringen med max="65". Et <textarea>-element kan indeholde flere linjer tekst.',
    // EN: The Email field checks whether the input looks like an email address
    "rows.row-email-format": 'E-mailfeltet kontrollerer, om inputtet ligner en e-mailadresse',
    // EN: The Age field accepts values above 65
    "rows.row-age-above-65": 'Værdier over 65 består aldersfeltets validering',
    // EN: The First Name field must contain at least 2 characters
    "rows.row-first-name": 'Fornavnsfeltet skal indeholde mindst 2 tegn',
    // EN: The Comment field accepts only one line of text
    "rows.row-comment-single-line": 'Kommentarfeltet accepterer kun én linje tekst',
    // EN: true
    "columns.true": 'Sandt',
    // EN: false
    "columns.false": 'Falsk',
  },
  // ── web1.p05.q02 (multi-select)
  // Prompt: The user fills in all fields correctly and clicks Submit. Which statements are correct? (Multiple responses can be selected)
  "web1.p05.q02": {
    // EN: Form fields are submitted as name/value pairs, the pair list is appended to the URL for a GET submission, and a form without a method attribute defaults to GET. The id attribute and fieldset grouping do not change what is sent.
    "explanationDa": 'Formularfelter indsendes som navn/værdi-par, parlisten tilføjes til URL\'en ved indsendelse med GET, og en formular uden method-attribut bruger GET som standard. id-attributten og grupperingen med fieldset ændrer ikke på, hvad der sendes.',
    // EN: Each field is sent using its "name" attribute, e.g. "firstName=Ada"
    "options.opt-name-attribute": 'Hvert felt sendes med sin "name"-attribut, f.eks. "firstName=Ada"',
    // EN: The submitted data is visible in the browser’s address bar
    "options.opt-address-bar": 'De indsendte data er synlige i browserens adresselinje',
    // EN: With no "method" attribute, the data is sent with GET
    "options.opt-default-get": 'Uden en "method"-attribut sendes dataene med GET',
    // EN: Each field is sent using its "id" attribute
    "options.opt-id-attribute": 'Hvert felt sendes med sin "id"-attribut',
    // EN: The <fieldset> tag groups the fields, so they are sent as one combined value
    "options.opt-fieldset-combined": '<fieldset>-elementet grupperer felterne, så de sendes som én samlet værdi',
  },
  // ── web1.p05.q03 (multi-select)
  // Prompt: Based on the code above, which text input in the <textarea> field can be submitted? (Select all that apply.)
  "web1.p05.q03": {
    // EN: The textarea has minlength="10" and is not required, so "This is the WEB1 exam" (20 characters) passes and the empty value is also accepted. "Hello" and "Hi" are too short.
    "explanationDa": '<textarea>-feltet har minlength="10" og er ikke required, så "This is the WEB1 exam" (20 tegn) accepteres, og den tomme værdi accepteres også. "Hello" og "Hi" er for korte.',
    // EN: "Hello"
    "options.opt-hello": '"Hello"',
    // EN: "This is the WEB1 exam"
    "options.opt-web1-exam": '"This is the WEB1 exam"',
    // EN: "Hi"
    "options.opt-hi": '"Hi"',
    // EN: "" (empty text)
    "options.opt-empty": '"" (tom tekst)',
  },
  // ── web1.p05.q04 (single-select)
  // Prompt: Based on the code above, which of the following formats for telephone number would be considered valid?
  "web1.p05.q04": {
    // EN: The pattern [0-9]{3}-[0-9]{2}-[0-9]{3} requires exactly three digits, two digits, and three digits separated by hyphens, which only "123-45-678" satisfies.
    "explanationDa": 'Mønsteret [0-9]{3}-[0-9]{2}-[0-9]{3} kræver præcis tre cifre, to cifre og tre cifre adskilt af bindestreger, hvilket kun "123-45-678" opfylder.',
    // EN: ABC-12-345
    "options.opt-abc-12-345": 'ABC-12-345',
    // EN: 123-45-678
    "options.opt-123-45-678": '123-45-678',
    // EN: 12-345-678
    "options.opt-12-345-678": '12-345-678',
    // EN: 1234-56-78
    "options.opt-1234-56-78": '1234-56-78',
    // EN: 12345678
    "options.opt-12345678": '12345678',
  },
  // ── web1.p05.q05 (matrix)
  // Prompt: We will add the CSS code below to out HTML form. Classify each field value according to whether it will receive a green border (:valid) or a red border (:invalid).
  //   | input:invalid {
  //   |     border: 2px solid red;
  //   | }
  //   |
  //   | input:valid {
  //   |     border: 2px solid green;
  //   | }
  "web1.p05.q05": {
    // EN: :invalid fields get the red border and :valid fields the green border. Age 16 is under min="18" and age 64 and 18 are within 18-65. "@via.dk" and "student.via.dk" are not valid email addresses. Phones must match the 3-2-3 digit pattern, so 33344555 is invalid while 333-44-555 and 777-88-999 are valid.
    "explanationDa": ':invalid-felter får den røde kant, og :valid-felter får den grønne kant. Alder 16 er under min="18", og alder 64 og 18 ligger inden for 18-65. "@via.dk" og "student.via.dk" er ikke gyldige e-mailadresser. Telefonnumre skal matche mønsteret med 3-2-3 cifre, så 33344555 er ugyldigt, mens 333-44-555 og 777-88-999 er gyldige.',
    // EN: A. Age: 16
    "rows.row-a": 'A. Alder: 16',
    // EN: B. Email: @via.dk
    "rows.row-b": 'B. E-mail: @via.dk',
    // EN: C. Age: 64
    "rows.row-c": 'C. Alder: 64',
    // EN: D. Email: frontend.dev@example.com
    "rows.row-d": 'D. E-mail: frontend.dev@example.com',
    // EN: E. Phone: 33344555
    "rows.row-e": 'E. Telefon: 33344555',
    // EN: F. Email: grace.hopper@navy.mil
    "rows.row-f": 'F. E-mail: grace.hopper@navy.mil',
    // EN: G. Phone: 333-44-555
    "rows.row-g": 'G. Telefon: 333-44-555',
    // EN: H. Email: student.via.dk
    "rows.row-h": 'H. E-mail: student.via.dk',
    // EN: I. Age: 18
    "rows.row-i": 'I. Alder: 18',
    // EN: J. Phone: 777-88-999
    "rows.row-j": 'J. Telefon: 777-88-999',
    // EN: green-border
    "columns.green-border": 'Grøn kant',
    // EN: red-border
    "columns.red-border": 'Rød kant',
  },
  // ── web1.p06.q01 (single-select)
  // Prompt: What is the primary purpose of a skip link?
  "web1.p06.q01": {
    // EN: A skip link is the first focusable link on the page and jumps keyboard and screen-reader users straight past the repeated navigation to the main content.
    "explanationDa": 'Et springlink fører forbi gentagen navigation, f.eks. direkte til hovedindholdet. Placér det tidligt i fokusorden, så tastaturbrugere kan bruge det, før de når navigationen.',
    // EN: Validate forms
    "options.opt-validate-forms": 'Validere formularer',
    // EN: Change text size
    "options.opt-change-text-size": 'Ændre tekststørrelse',
    // EN: Open a new browser tab
    "options.opt-open-new-tab": 'Åbne en ny fane i browseren',
    // EN: Jump directly to important content
    "options.opt-jump-to-content": 'Springe direkte til vigtigt indhold',
  },
  // ── web1.p06.q02 (matrix)
  // Prompt: Classify the following statement as true or false.
  "web1.p06.q02": {
    // EN: Accessibility helps users with visual, motor, cognitive, and hearing needs, not only blind users. Screen readers follow the HTML source order, good contrast improves readability, and removing CSS is a quick way to check that content order and structure still make sense.
    "explanationDa": 'Tilgængelighed hjælper brugere med visuelle, motoriske, kognitive og hørelsesmæssige behov. Skærmlæsere bruger browserens tilgængelighedstræ, som normalt følger kilderækkefølgen. God kontrast gør teksten lettere at læse. Slå CSS fra for at se, om strukturen og rækkefølgen stadig giver mening.',
    // EN: Accessibility is only relevant for blind user
    "rows.row-only-blind": 'Tilgængelighed er kun relevant for blinde brugere',
    // EN: Screen readers read content based on the HTML source order
    "rows.row-source-order": 'Skærmlæsere læser indhold ud fra HTML-kildens rækkefølge',
    // EN: Good color contrast improves readability
    "rows.row-contrast": 'God farvekontrast forbedrer læsbarheden',
    // EN: Removing CSS can help evaluate accessibility
    "rows.row-removing-css": 'At fjerne CSS kan hjælpe med at vurdere tilgængeligheden',
    // EN: true
    "columns.true": 'Sandt',
    // EN: false
    "columns.false": 'Falsk',
  },
  // ── web1.p06.q03 (multi-select)
  // Prompt: Based on th code snippet above, which issues would Lighthouse likely report under Accessibility? Multiple answers options may be correct.
  "web1.p06.q03": {
    // EN: The light grey #cccccc paragraph text on a white background fails contrast, "Click here" is generic link text that does not say where the link goes, and the paris.jpg image has no alt attribute.
    "explanationDa": 'Kontrasten er for lav, og paris.jpg mangler en alt-attribut. ”Click here” fortæller heller ikke, hvor linket fører hen. Det er et tilgængelighedsproblem, selv om Lighthouse i dag placerer testen af beskrivende linktekst under SEO. Den rekonstruerede opgave regner alle tre med.',
    // EN: Poor color contrast
    "options.opt-poor-contrast": 'Dårlig farvekontrast',
    // EN: Generic link text ("Click here")
    "options.opt-generic-link-text": 'Generisk linktekst ("Click here")',
    // EN: Link uses a relative URL
    "options.opt-relative-url": 'Linket bruger en relativ URL',
    // EN: The text is placed inside a <p> element
    "options.opt-p-element": 'Teksten står inde i et <p>-element',
    // EN: The page contains only one image
    "options.opt-one-image": 'Siden indeholder kun ét billede',
    // EN: Missing alt text
    "options.opt-missing-alt": 'Manglende alt-tekst',
  },
  // ── web1.p07.q01 (single-select)
  // Prompt: What is printed first?
  "web1.p07.q01": {
    // EN: greet() declares its own local message, so the first console.log inside the function prints "Hi" while the outer message still holds "Hello".
    "explanationDa": 'greet() deklarerer sin egen lokale message, så det første console.log inde i funktionen udskriver "Hi", mens den ydre variabel message stadig indeholder "Hello".',
    // EN: Error
    "options.opt-error": 'Fejl',
    // EN: undefined
    "options.opt-undefined": 'undefined',
    // EN: Hello
    "options.opt-hello": 'Hello',
    // EN: Hi
    "options.opt-hi": 'Hi',
  },
  // ── web1.p07.q02 (matrix)
  // Prompt: Classify the following statement as true or false.
  "web1.p07.q02": {
    // EN: The function only assigns to its own local message, so the global variable is unchanged (false). The variable inside greet() has local scope (true), and two different variables named message exist (true).
    "explanationDa": 'Funktionen tildeler kun til sin egen lokale message, så den globale variabel er uændret (falsk). Variablen inde i greet() har lokalt scope (sandt), og der findes to forskellige variabler med navnet message (sandt).',
    // EN: A. The global variable is changed by the function
    "rows.row-global-changed": 'A. Den globale variabel ændres af funktionen',
    // EN: B. The variable inside greet() has local scope
    "rows.row-local-scope": 'B. Variablen inde i greet() har lokalt scope',
    // EN: C. Two different variables named message exist
    "rows.row-two-variables": 'C. Der findes to forskellige variabler med navnet message',
    // EN: true
    "columns.true": 'Sandt',
    // EN: false
    "columns.false": 'Falsk',
  },
  // ── web1.p08.q01 (matching)
  // Prompt: Classify each statement according to whether it applies to const, let, or var. (Answer options can be reused.)
  "web1.p08.q01": {
    // EN: const cannot be reassigned after initialization, var has function scope rather than block scope, and let can be reassigned while staying block-scoped.
    "explanationDa": '`const` kan ikke tildeles en ny værdi efter initialiseringen. Inde i en funktion gælder `var` i hele funktionen, også uden for den blok, hvor den blev erklæret. `let` kan tildeles en ny værdi og har blokscope.',
    // EN: Cannot be reassigned after initialization
    "fragments.frag-cannot-reassign": 'Kan ikke tildeles en ny værdi efter initialiseringen',
    // EN: Has function scope rather than block scope
    "fragments.frag-function-scope": 'Har funktionsscope inde i en funktion, også når deklarationen står i en blok',
    // EN: Can be reassigned, but is block-scoped
    "fragments.frag-reassignable-block": 'Kan tildeles en ny værdi, men har blokscope',
    // EN: const
    "targets.target-const": 'const',
    // EN: var
    "targets.target-var": 'var',
    // EN: let
    "targets.target-let": 'let',
  },
  // ── web1.p08.q02 (single-select)
  // Prompt: What is printed by the following code?
  //   | const age = 20;
  //   | age = 21;
  //   |
  //   | console.log(age);
  "web1.p08.q02": {
    // EN: Assigning to a const variable throws a TypeError at runtime, so the console.log line never runs and the program stops with an error.
    "explanationDa": 'Tildeling til en const-variabel kaster en TypeError under kørslen, så linjen med console.log bliver aldrig udført, og programmet stopper med en fejl.',
    // EN: 21
    "options.opt-21": '21',
    // EN: 20
    "options.opt-20": '20',
    // EN: An error
    "options.opt-error": 'En fejl',
    // EN: undefined
    "options.opt-undefined": 'undefined',
  },
  // ── web1.p09.q01 (single-select)
  // Prompt: What is printed by the first console.log()?
  "web1.p09.q01": {
    // EN: calculate(5) returns 10, display(10) returns "Result: 10", and that string is what the first console.log prints.
    "explanationDa": 'calculate(5) returnerer 10, display(10) returnerer "Result: 10", og det er den streng, det første console.log udskriver.',
    // EN: Result: 10
    "options.opt-result-10": 'Result: 10',
    // EN: 20
    "options.opt-20": '20',
    // EN: Result: 5
    "options.opt-result-5": 'Result: 5',
    // EN: 10
    "options.opt-10": '10',
  },
  // ── web1.p09.q02 (single-select)
  // Prompt: What is printed by the second console.log()?
  "web1.p09.q02": {
    // EN: calculate only assigns to its own local x, so the global x keeps its original value 10 at the second console.log.
    "explanationDa": 'calculate tildeler kun til sin egen lokale x, så den globale x beholder sin oprindelige værdi 10 ved det andet console.log.',
    // EN: 5
    "options.opt-5": '5',
    // EN: 10
    "options.opt-10": '10',
    // EN: undefined
    "options.opt-undefined": 'undefined',
    // EN: 20
    "options.opt-20": '20',
  },
  // ── web1.p09.q03 (matching)
  // Prompt: Match each code fragment with its role.
  "web1.p09.q03": {
    // EN: calculate is the function name, return x; is the return statement, value is the parameter, calculate(5) inside display(...) is the function call, and the 5 passed in is the argument.
    "explanationDa": 'calculate er funktionsnavnet, return x; er return-sætningen, value er parameteren, calculate(5) inde i display(...) er funktionskaldet, og 5-tallet, der sendes ind, er argumentet.',
    // EN: calculate (in function calculate(a))
    "fragments.frag-calculate-name": 'calculate (i function calculate(a))',
    // EN: return x;
    "fragments.frag-return-x": 'return x;',
    // EN: value (in function display(value))
    "fragments.frag-parameter-value": 'value (i function display(value))',
    // EN: calculate(5) (inside display(...))
    "fragments.frag-function-call": 'calculate(5) (inde i display(...))',
    // EN: 5 (in calculate(5))
    "fragments.frag-argument-5": '5 (i calculate(5))',
    // EN: Return statement
    "targets.target-return-statement": 'Return-sætning',
    // EN: Function call
    "targets.target-function-call": 'Funktionskald',
    // EN: Argument
    "targets.target-argument": 'Argument',
    // EN: Parameter
    "targets.target-parameter": 'Parameter',
    // EN: Function name
    "targets.target-function-name": 'Funktionsnavn',
  },
  // ── web1.p10.q01 (visual-completion)
  // Prompt: How will the output in the browser window look after executing the JavaScript?
  "web1.p10.q01": {
    // EN: The script sets the heading text to "WEB1 Exam" without touching its colour, so the heading shows "WEB1 Exam" in black at heading size. It sets the paragraph text to "Ready" and its colour to red, so the paragraph shows "Ready" in red at paragraph size.
    "explanationDa": 'Scriptet sætter overskriftens tekst til "WEB1 Exam" uden at ændre farven, så overskriften viser "WEB1 Exam" i sort og i overskriftsstørrelse. Det sætter afsnittets tekst til "Ready" og farven til rød, så afsnittet viser "Ready" i rød og i afsnitsstørrelse.',
  },
  // ── web1.p11.q01 (single-select)
  // Prompt: What is displayed after the first click?
  "web1.p11.q01": {
    // EN: The click handler runs once: text is "Ready", so it becomes "Running", and the handler writes "Running" into the paragraph.
    "explanationDa": 'Klikhåndteringen kører én gang: variablen text indeholder "Ready", så den bliver "Running", og håndteringen skriver "Running" ind i afsnittet.',
    // EN: Ready
    "options.opt-ready": 'Ready',
    // EN: Running
    "options.opt-running": 'Running',
    // EN: text
    "options.opt-text": 'text',
    // EN: Nothing (the <p> element is empty)
    "options.opt-empty": 'Ingenting (<p>-elementet er tomt)',
  },
  // ── web1.p11.q02 (single-select)
  // Prompt: What is shown after the 4th click?
  "web1.p11.q02": {
    // EN: The handler toggles the text on every click: Running, Ready, Running, Ready. After the fourth click the paragraph shows "Ready" again.
    "explanationDa": 'Håndteringen skifter teksten ved hvert klik: Running, Ready, Running, Ready. Efter det fjerde klik viser afsnittet igen "Ready".',
    // EN: Ready
    "options.opt-ready": 'Ready',
    // EN: Running
    "options.opt-running": 'Running',
    // EN: text
    "options.opt-text": 'text',
    // EN: Nothing (the <p> element is empty)
    "options.opt-empty": 'Ingenting (<p>-elementet er tomt)',
  },
  // ── web1.p11.q03 (matching)
  // Prompt: Match each code fragment with its role.
  "web1.p11.q03": {
    // EN: function () {} is the event handler, addEventListener() registers the event listener, "click" is the event type, and updating .textContent changes the content on the page.
    "explanationDa": '`function () {}` er funktionen, der håndterer klikket. `addEventListener()` registrerer lytteren for hændelsestypen `"click"`, og en tildeling til `.textContent` ændrer sidens tekst.',
    // EN: function () {}
    "fragments.frag-anonymous-function": 'function () {}',
    // EN: addEventListener()
    "fragments.frag-registration": 'addEventListener()',
    // EN: "click"
    "fragments.frag-click-type": '"click"',
    // EN: document.getElementById("message").textContent
    "fragments.frag-content-update": 'document.getElementById("message").textContent',
    // EN: Event type
    "targets.target-event-type": 'Hændelsestype',
    // EN: Registers an event listener
    "targets.target-registers-listener": 'Registrerer en hændelseslytter',
    // EN: Event handler
    "targets.target-event-handler": 'Hændelseshandler',
    // EN: Updates content on the page
    "targets.target-updates-content": 'Opdaterer indholdet på siden',
  },
  // ── web1.p12.q01 (single-select)
  // Prompt: How many objects are stored in the JSON array?
  "web1.p12.q01": {
    // EN: The JSON array holds two objects, one for the keyboard and one for the mouse.
    "explanationDa": 'JSON-arrayet indeholder to objekter, ét for tastaturet og ét for musen.',
    // EN: 0
    "options.opt-0": '0',
    // EN: 1
    "options.opt-1": '1',
    // EN: 2
    "options.opt-2": '2',
    // EN: 4
    "options.opt-4": '4',
  },
  // ── web1.p12.q02 (single-select)
  // Prompt: What value does data[1].name return?
  "web1.p12.q02": {
    // EN: Array indexes start at 0, so data[1] is the second object, the mouse, and .name reads its "name" property, "Mouse".
    "explanationDa": 'Indeks i et array starter ved 0, så data[1] er det andet objekt, musen, og .name læser dens "name"-egenskab, som er "Mouse".',
    // EN: Keyboard
    "options.opt-keyboard": 'Keyboard',
    // EN: Mouse
    "options.opt-mouse": 'Mouse',
    // EN: 299
    "options.opt-299": '299',
    // EN: 149
    "options.opt-149": '149',
    // EN: undefined
    "options.opt-undefined": 'undefined',
  },
  // ── web1.p12.q03 (single-select)
  // Prompt: What does this code print?
  //   | console.log(JSON.stringify(data));
  "web1.p12.q03": {
    // EN: JSON.stringify returns the array as one JSON text string, which is what console.log prints. The photographed option shows outer single quotes around the string; the console itself does not display them.
    "explanationDa": 'JSON.stringify returnerer arrayet som én JSON-tekststreng, og det er den, console.log udskriver. Den svarmulighed, der ses på billedet, viser enkelte anførselstegn yderst omkring strengen; selve konsollen viser dem ikke.',
    // EN: 299 149
    "options.opt-space-separated": '299 149',
    // EN: '[{"name":"Keyboard","price":299},{"name":"Mouse","price":149}]'
    "options.opt-json-string": '\'[{"name":"Keyboard","price":299},{"name":"Mouse","price":149}]\'',
    // EN: Keyboard: 299 Mouse: 149
    "options.opt-key-value-lines": 'Keyboard: 299\nMouse: 149',
    // EN: Keyboard Mouse
    "options.opt-names-only": 'Keyboard Mouse',
  },
  // ── web1.p12.q04 (matching)
  // Prompt: Match each code fragment with its purpose (from the JavaScript code).
  "web1.p12.q04": {
    // EN: fetch("products.json") requests the JSON file, response.json() converts the response to JavaScript objects, data[1] accesses the second object in the array, and data[1].name accesses that product name.
    "explanationDa": 'fetch("products.json") anmoder om JSON-filen. response.json() returnerer et promise, som opfyldes med den fortolkede JavaScript-værdi, her et array. I den næste .then-funktion er data[1] arrayets andet objekt, og data[1].name læser produktets navn.',
    // EN: fetch("products.json")
    "fragments.frag-fetch-call": 'fetch("products.json")',
    // EN: response.json()
    "fragments.frag-response-json": 'response.json()',
    // EN: data[1]
    "fragments.frag-data-index": 'data[1]',
    // EN: data[1].name
    "fragments.frag-data-name": 'data[1].name',
    // EN: Accesses the product name
    "targets.target-access-name": 'Tilgår produktets navn',
    // EN: Converts the response to JavaScript object
    "targets.target-convert-response": 'Returnerer et promise med den fortolkede JavaScript-værdi',
    // EN: Requests the JSON file
    "targets.target-request-json": 'Anmoder om JSON-filen',
    // EN: Accesses the second object in the array
    "targets.target-second-object": 'Tilgår det andet objekt i arrayet',
  },
  // ── web1.p12.q05 (single-select)
  // Prompt: You want to display "Error loading data" in the console log if products.json cannot be loaded. Which code should be added?
  "web1.p12.q05": {
    // EN: A .catch handler runs when the fetch promise is rejected, for example when the network request fails. Note that an HTTP error status such as 404 does not reject the promise; HTTP-level failures need an explicit response.ok check in a .then handler.
    "explanationDa": '.catch kører, hvis en tidligere del af promise-kæden afvises, f.eks. ved en netværksfejl eller ugyldig JSON. En HTTP-status som 404 afviser ikke i sig selv kæden. Kontrollér response.ok for at opdage HTTP-fejl.',
    // EN: .then(error => {     console.log("Error loading data"); })
    "options.opt-then-error": '.then(error => {\n    console.log("Error loading data");\n})',
    // EN: .finally(error => {     console.log("Error loading data"); });
    "options.opt-finally-error": '.finally(error => {\n    console.log("Error loading data");\n});',
    // EN: .error(error => {     console.log("Error loading data"); })
    "options.opt-error-method": '.error(error => {\n    console.log("Error loading data");\n})',
    // EN: .catch(error => {     console.log("Error loading data"); })
    "options.opt-catch-error": '.catch(error => {\n    console.log("Error loading data");\n})',
  },
};
