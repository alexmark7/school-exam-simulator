import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.22-accessibility-audits';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Lighthouse
    b.single({
      slug: 'lighthouse-where',
      section: 'Lighthouse',
      prompt: {
        en: 'A developer wants an automated accessibility report in Chrome. Where is Lighthouse available?',
        da: 'En udvikler vil have en automatisk tilgængelighedsrapport i Chrome. Hvor findes Lighthouse?',
      },
      options: [
        { en: 'Under Chrome DevTools’ auditing tools', da: 'Under Chrome DevTools’ revisionsværktøjer' },
        { en: 'In the browser’s print dialog', da: 'I browserens udskriftsdialog' },
        { en: 'As a tab in the operating system’s display settings', da: 'Som en fane i styresystemets skærmindstillinger' },
        { en: 'Only in a separate screen-reader application', da: 'Kun i et separat skærmlæserprogram' },
      ],
      answer: 0,
      explanation: {
        en: 'Chrome DevTools includes Lighthouse under its auditing tools. Its accessibility report identifies issues such as missing names, invalid ARIA relationships and some contrast failures.',
        da: 'Chrome DevTools indeholder Lighthouse under sine revisionsværktøjer. Dets tilgængelighedsrapport finder problemer som manglende navne, ugyldige ARIA-relationer og nogle kontrastfejl.',
      },
    }),
    b.single({
      slug: 'lighthouse-finding-contents',
      section: 'Lighthouse',
      prompt: {
        en: 'Lighthouse reports “Form elements do not have associated labels” for the search input on the page. What does the issue normally identify?',
        da: 'Lighthouse rapporterer “Form elements do not have associated labels” om søgefeltet på siden. Hvad identificerer problemet normalt?',
      },
      options: [
        {
          en: 'The affected elements and the rule that failed',
          da: 'De berørte elementer og den regel, der fejlede',
        },
        {
          en: 'The developer who wrote the element',
          da: 'Den udvikler, der skrev elementet',
        },
        {
          en: 'The exact WCAG conformance level of the whole page',
          da: 'Hele sidens præcise WCAG-overensstemmelsesniveau',
        },
        {
          en: 'A replacement element the browser inserts automatically',
          da: 'Et erstatningselement, som browseren indsætter automatisk',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The issue identifies the affected search input and the rule that failed: the input has no associated label. Correcting the label addresses the underlying condition; changing an unrelated visual detail does not.',
        da: 'Problemet identificerer det berørte søgefelt og den regel, der fejlede: feltet har ingen tilknyttet label. At rette labelen løser den underliggende årsag; en ændring af en uvedkommende visuel detalje gør det ikke.',
      },
    }),
    b.single({
      slug: 'lighthouse-missing-name-fix',
      section: 'Lighthouse',
      prompt: {
        en: 'Lighthouse reports that a search input has no accessible name. Which change addresses the underlying condition?',
        da: 'Lighthouse rapporterer, at et søgefelt ikke har et tilgængeligt navn. Hvilken ændring løser den underliggende årsag?',
      },
      code: '<input type="search" id="query" name="q">',
      language: 'html',
      options: [
        { en: 'Add a <label for="query">Search</label>', da: 'Tilføj en <label for="query">Search</label>' },
        { en: 'Make the input border thicker', da: 'Gør inputtets kant tykkere' },
        { en: 'Change the placeholder text colour', da: 'Skift farven på placeholder-teksten' },
        { en: 'Move the input to the right side of the page', da: 'Flyt inputtet til højre side af siden' },
      ],
      answer: 0,
      explanation: {
        en: 'A label connected to the field gives the input an accessible name. Visual changes do not correct the missing name that the rule found.',
        da: 'En label forbundet med feltet giver inputtet et tilgængeligt navn. Visuelle ændringer retter ikke det manglende navn, som reglen fandt.',
      },
    }),
    b.single({
      slug: 'lighthouse-score-meaning',
      section: 'Lighthouse',
      prompt: {
        en: 'A page scores 100 in Lighthouse accessibility. What may the team conclude?',
        da: 'En side får 100 i Lighthouse-tilgængelighed. Hvad kan teamet konkludere?',
      },
      options: [
        {
          en: 'The tool’s checks found nothing, but this is not proof that every WCAG requirement is met.',
          da: 'Værktøjets kontroller fandt intet, men det er ikke bevis for, at alle WCAG-krav er opfyldt.',
        },
        {
          en: 'Every WCAG requirement is met and no manual testing is needed.',
          da: 'Alle WCAG-krav er opfyldt, og manuel test er ikke nødvendig.',
        },
        {
          en: 'Screen-reader users will have no problems with the page.',
          da: 'Skærmlæserbrugere vil ikke have problemer med siden.',
        },
        {
          en: 'The page is keyboard accessible on every browser.',
          da: 'Siden er tastaturtilgængelig i alle browsere.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The score covers the tool’s checks only. 100 is not proof that every WCAG requirement is met, so manual examination is still needed.',
        da: 'Scoren dækker kun værktøjets kontroller. 100 er ikke bevis for, at alle WCAG-krav er opfyldt, så manuel undersøgelse er stadig nødvendig.',
      },
    }),
    b.single({
      slug: 'lighthouse-contrast-limit',
      section: 'Lighthouse',
      prompt: {
        en: 'Which accessibility problem can an automated tool such as Lighthouse detect?',
        da: 'Hvilket tilgængelighedsproblem kan et automatisk værktøj som Lighthouse finde?',
      },
      options: [
        { en: 'An input with no accessible name', da: 'Et inputfelt uden tilgængeligt navn' },
        { en: 'A label that is technically present but misleading for users', da: 'En label, der teknisk set findes, men er misvisende for brugerne' },
        { en: 'A button whose keyboard behaviour confuses screen-reader users', da: 'En knap, hvis tastaturadfærd forvirrer skærmlæserbrugere' },
        { en: 'A heading hierarchy that makes sense visually but not when announced', da: 'Et overskriftshierarki, der giver mening visuelt, men ikke når det læses op' },
      ],
      answer: 0,
      explanation: {
        en: 'An automated tool may detect that an input has no accessible name. It cannot reliably establish that the name is a useful description for its users.',
        da: 'Et automatisk værktøj kan finde ud af, at et inputfelt ikke har et tilgængeligt navn. Det kan ikke pålideligt afgøre, om navnet er en brugbar beskrivelse for brugerne.',
      },
    }),
    b.matrix({
      slug: 'automated-vs-manual',
      section: 'Lighthouse',
      prompt: {
        en: 'For each finding, decide whether an automated accessibility check can establish it or whether manual review is needed.',
        da: 'Angiv for hvert udsagn, om en automatisk tilgængelighedskontrol kan afgøre det, eller om det kræver en manuel vurdering.',
      },
      rows: [
        [{ en: 'A form field has no accessible name.', da: 'Et formularfelt mangler et tilgængeligt navn.' }, 0],
        [{ en: 'An ARIA relationship points to an ID that does not exist.', da: 'En ARIA-relation peger på et ID, der ikke findes.' }, 0],
        [{ en: 'The accessible name describes the field’s purpose clearly.', da: 'Det tilgængelige navn beskriver feltets formål klart.' }, 1],
        [{ en: 'The tab order matches the visual order in a way users find logical.', da: 'Tab-rækkefølgen følger den visuelle rækkefølge på en måde, brugerne finder logisk.' }, 1],
        [{ en: 'A figure’s alternative text conveys the same information as the image.', da: 'En figurs alternativtekst formidler samme information som billedet.' }, 1],
      ],
      columns: [
        { en: 'Automated check can establish it', da: 'Automatisk kontrol kan fastslå det' },
        { en: 'Needs manual examination', da: 'Kræver manuel undersøgelse' },
      ],
      explanation: {
        en: 'Automated checks find missing names and broken ARIA references. Whether a name or alternative text is useful, and whether an order feels logical, requires human judgement.',
        da: 'Automatiske kontroller finder manglende navne og brudte ARIA-referencer. Om et navn eller en alternativtekst er brugbar, og om en rækkefølge føles logisk, kræver menneskelig vurdering.',
      },
    }),

    // Keyboard Interaction
    b.single({
      slug: 'tab-reveals',
      section: 'Keyboard Interaction',
      prompt: {
        en: 'An auditor presses Tab repeatedly through a page without using the mouse. What does this examination reveal?',
        da: 'En revisor trykker Tab gentagne gange gennem en side uden at bruge musen. Hvad afslører denne undersøgelse?',
      },
      options: [
        {
          en: 'The focus order and whether controls can be reached',
          da: 'Fokusrækkefølgen og om kontrolelementerne kan nås',
        },
        {
          en: 'Whether every image has useful alternative text',
          da: 'Om hvert billede har en brugbar alternativtekst',
        },
        {
          en: 'Whether the colour contrast meets WCAG in every theme',
          da: 'Om farvekontrasten opfylder WCAG i hvert tema',
        },
        {
          en: 'Whether the HTML validates against the specification',
          da: 'Om HTML’en validerer mod specifikationen',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Tab navigation reveals focus order and whether controls can be reached. Alternative text, contrast and HTML validity are different checks.',
        da: 'Tab-navigation afslører fokusrækkefølgen og om kontrolelementerne kan nås. Alternativtekst, kontrast og HTML-gyldighed er andre kontroller.',
      },
    }),
    b.match({
      slug: 'keys-and-controls',
      section: 'Keyboard Interaction',
      prompt: {
        en: 'Match each key to the control behaviour it is normally used to exercise. For Space, the focused control is a checkbox.',
        da: 'Match hver tast med den kontrolelementadfærd, den normalt bruges til at afprøve. For Space er det fokuserede kontrolelement en checkbox.',
      },
      pairs: [
        [{ code: 'Tab' }, { en: 'Moves focus to the next control', da: 'Flytter fokus til næste kontrolelement' }],
        [{ code: 'Enter' }, { en: 'Activates a link', da: 'Aktiverer et link' }],
        [{ code: 'Space' }, { en: 'Toggles a checkbox', da: 'Slår en checkbox til eller fra' }],
        [{ code: 'Arrow keys' }, { en: 'Moves within a radio group or menu', da: 'Flytter inden for en radiogruppe eller menu' }],
        [{ code: 'Escape' }, { en: 'Closes a dialog or menu', da: 'Lukker en dialog eller menu' }],
      ],
      explanation: {
        en: 'Tab moves focus from control to control. Enter activates a link, Space toggles a focused checkbox, the arrow keys move within a radio group or menu, and Escape closes a dialog or menu.',
        da: 'Tab flytter fokus fra kontrolelement til kontrolelement. Enter aktiverer et link, Space slår en fokuseret checkbox til eller fra, piletasterne flytter inden for en radiogruppe eller menu, og Escape lukker en dialog eller menu.',
      },
    }),
    b.single({
      slug: 'mouse-not-keyboard-proof',
      section: 'Keyboard Interaction',
      prompt: {
        en: 'A custom control opens correctly when clicked with a mouse. Why does that not establish keyboard access?',
        da: 'Et specialkontrolelement åbner korrekt, når det klikkes med musen. Hvorfor beviser det ikke, at det er tastaturtilgængeligt?',
      },
      options: [
        {
          en: 'A mouse can reach an element that the keyboard cannot.',
          da: 'En mus kan nå et element, som tastaturet ikke kan.',
        },
        {
          en: 'A click always skips the browser’s event handlers.',
          da: 'Et klik springer altid browserens event-handlere over.',
        },
        {
          en: 'The keyboard works only when the page is zoomed.',
          da: 'Tastaturet virker kun, når siden er zoomeret.',
        },
        {
          en: 'A mouse click cannot activate a button element.',
          da: 'Et museklik kan ikke aktivere et button-element.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A working click does not prove keyboard access, because a mouse can reach an element that the keyboard cannot. Keyboard interaction must be examined with Tab and the relevant keys.',
        da: 'Et fungerende klik beviser ikke tastaturtilgængelighed, fordi en mus kan nå et element, som tastaturet ikke kan. Tastaturinteraktion skal undersøges med Tab og de relevante taster.',
      },
    }),
    b.single({
      slug: 'audit-custom-dropdown',
      section: 'Keyboard Interaction',
      prompt: {
        en: 'An audit finds that a menu triggers only on mouse click and cannot be opened or traversed with the keyboard. Which single change best addresses the finding?',
        da: 'En revision viser, at en menu kun åbner ved museklik og ikke kan åbnes eller gennemløbes med tastaturet. Hvilken enkelt ændring løser fundet bedst?',
      },
      options: [
        {
          en: 'Make the trigger a real button and support the expected keyboard keys in the menu.',
          da: 'Gør udløseren til en rigtig button, og understøt de forventede taster i menuen.',
        },
        {
          en: 'Increase the menu’s font size so it is easier to click.',
          da: 'Gør menuens skriftstørrelse større, så den er lettere at klikke på.',
        },
        {
          en: 'Add a tooltip that explains that the menu needs a mouse.',
          da: 'Tilføj et tooltip, der forklarer, at menuen kræver en mus.',
        },
        {
          en: 'Change the trigger colour to match the surrounding page.',
          da: 'Skift udløserens farve, så den matcher resten af siden.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The underlying condition is missing keyboard behaviour. A real button plus the expected key handling fixes it; visual adjustments and explanations do not add keyboard access.',
        da: 'Den underliggende årsag er manglende tastaturadfærd. En rigtig button plus den forventede tastehåndtering løser det; visuelle justeringer og forklaringer giver ikke tastaturadgang.',
      },
    }),

    // Screen Readers
    b.single({
      slug: 'screen-reader-source',
      section: 'Screen Readers',
      prompt: {
        en: 'A screen reader encounters a heading and a button on a page. What does it use to announce their names, roles, states and content?',
        da: 'En skærmlæser møder en overskrift og en knap på en side. Hvad bruger den til at oplæse deres navne, roller, tilstande og indhold?',
      },
      options: [
        { en: 'The browser’s accessibility information', da: 'Browserens tilgængelighedsoplysninger' },
        { en: 'The page’s visual layout only', da: 'Kun sidens visuelle layout' },
        { en: 'The server’s request logs', da: 'Serverens requestlogs' },
        { en: 'The stylesheet’s colour values', da: 'Stylesheetets farveværdier' },
      ],
      answer: 0,
      explanation: {
        en: 'Screen readers use the browser’s accessibility information to announce the heading and button, including their names, roles, states and content. Semantic HTML feeds that information.',
        da: 'Skærmlæsere bruger browserens tilgængelighedsoplysninger til at oplæse overskriften og knappen, herunder deres navne, roller, tilstande og indhold. Semantisk HTML leverer disse oplysninger.',
      },
    }),
    b.matrix({
      slug: 'screen-reader-navigation',
      section: 'Screen Readers',
      prompt: {
        en: 'A page has headings, landmarks and form controls. Is each statement about how a screen reader navigates it true or false?',
        da: 'En side har overskrifter, landmarks og formularfelter. Er hvert udsagn om, hvordan en skærmlæser navigerer i den, sandt eller falsk?',
      },
      rows: [
        [{ en: 'Headings give a navigation route beyond Tab.', da: 'Overskrifter giver en navigationsvej ud over Tab.' }, 0],
        [{ en: 'Landmarks give a navigation route beyond Tab.', da: 'Landmarks giver en navigationsvej ud over Tab.' }, 0],
        [{ en: 'A screen reader can encounter a heading that is not a keyboard tab stop.', da: 'En skærmlæser kan støde på en overskrift, der ikke er et tastatur-tabstop.' }, 0],
        [{ en: 'A screen reader finds headings only by pressing Tab.', da: 'En skærmlæser finder kun overskrifter ved at trykke Tab.' }, 1],
      ],
      explanation: {
        en: 'Headings, landmarks and form controls on the page provide navigation routes beyond Tab, and a heading can be encountered without being a normal keyboard tab stop.',
        da: 'Overskrifter, landmarks og formularfelter på siden giver navigationsveje ud over Tab, og en overskrift kan stødes på uden at være et normalt tastatur-tabstop.',
      },
    }),
    b.single({
      slug: 'fake-heading',
      section: 'Screen Readers',
      prompt: {
        en: 'A section title is marked up as shown. What will a screen-reader user experience?',
        da: 'En afsnitstitel er markeret som vist. Hvad vil en skærmlæserbruger opleve?',
      },
      code: '<div class="heading">Our services</div>\n<p>We build and repair bicycles.</p>',
      language: 'html',
      options: [
        {
          en: 'The text is announced as ordinary content and is missing from heading-based navigation.',
          da: 'Teksten oplæses som almindeligt indhold og mangler i navigationen efter overskrifter.',
        },
        {
          en: 'The browser automatically announces it as a level-2 heading.',
          da: 'Browseren oplæser den automatisk som en overskrift på niveau 2.',
        },
        {
          en: 'The class name makes it a landmark for screen readers.',
          da: 'Klassenavnet gør den til et landmark for skærmlæsere.',
        },
        {
          en: 'It becomes a tab stop so the user can jump straight to it.',
          da: 'Den bliver et tabstop, så brugeren kan springe direkte til den.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A class name does not give the element a heading role in the accessibility information a screen reader announces. Without a real heading element the title is ordinary text and is missing from heading navigation.',
        da: 'Et klassenavn giver ikke elementet en overskriftsrolle i de tilgængelighedsoplysninger, som en skærmlæser oplæser. Uden et rigtigt overskriftselement er titlen almindelig tekst og mangler i navigationen efter overskrifter.',
      },
    }),
    b.multi({
      slug: 'screen-reader-routes',
      section: 'Screen Readers',
      prompt: {
        en: 'A page uses headings, landmarks, form controls, decorative background images and a CSS colour palette. Which structures give screen-reader users navigation routes beyond Tab? Select all that apply.',
        da: 'En side bruger overskrifter, landmarks, formularfelter, dekorative baggrundsbilleder og en CSS-farvepalet. Hvilke strukturer giver skærmlæserbrugere navigationsveje ud over Tab? Vælg alle, der passer.',
      },
      options: [
        { en: 'Headings', da: 'Overskrifter' },
        { en: 'Landmarks', da: 'Landmarks' },
        { en: 'Form controls', da: 'Formularfelter' },
        { en: 'Decorative background images', da: 'Dekorative baggrundsbilleder' },
        { en: 'A CSS colour palette', da: 'En CSS-farvepalet' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Headings, landmarks and form controls on the page provide navigation routes beyond Tab. Decorative background images and a colour palette do not create such routes.',
        da: 'Overskrifter, landmarks og formularfelter på siden giver navigationsveje ud over Tab. Dekorative baggrundsbilleder og en farvepalet skaber ikke sådanne veje.',
      },
    }),

    // Zoom and Visual Presentation
    b.categorise({
      slug: 'zoom-findings',
      section: 'Zoom and Visual Presentation',
      prompt: {
        en: 'An auditor enlarges the page. Sort each observation by the kind of problem it shows.',
        da: 'En revisor forstørrer siden. Sortér hver observation efter, hvilken slags problem den viser.',
      },
      categories: [
        { en: 'Layout breaks under enlargement', da: 'Layoutet bryder sammen ved forstørrelse' },
        { en: 'Information depends on colour or contrast', da: 'Information afhænger af farve eller kontrast' },
      ],
      items: [
        [{ en: 'Paragraph text is cut off at the right edge', da: 'Afsnitstekst bliver skåret af ved højre kant' }, 0],
        [{ en: 'Two buttons overlap after zooming', da: 'To knapper overlapper efter forstørrelse' }, 0],
        [{ en: 'The page scrolls sideways even on a wide screen', da: 'Siden ruller sidelæns, selv på en bred skærm' }, 0],
        [{ en: 'Required fields are marked only with a red border', da: 'Påkrævede felter er kun markeret med en rød kant' }, 1],
        [{ en: 'A chart’s series are distinguished only by hue', da: 'Et diagrams serier adskilles kun ved farvetone' }, 1],
        [{ en: 'Grey helper text is nearly invisible on white', da: 'Grå hjælpetekst er næsten usynlig på hvid' }, 1],
      ],
      explanation: {
        en: 'Enlargement reveals clipped text, overlapping controls and horizontal overflow. Contrast and colour-only information need examination in context, because they also depend on colour perception.',
        da: 'Forstørrelse afslører afskåret tekst, overlappende kontrolelementer og vandret overflow. Kontrast og farvebaseret information skal undersøges i sammenhæng, fordi de også afhænger af farveopfattelse.',
      },
    }),
    { ...b.single({
      slug: 'zoom-purpose',
      section: 'Zoom and Visual Presentation',
      prompt: {
        en: 'What is the main reason an accessibility audit enlarges the page?',
        da: 'Hvad er hovedårsagen til, at en tilgængelighedsrevision forstørrer siden?',
      },
      options: [
        {
          en: 'To reveal clipped text, overlapping controls and horizontal overflow',
          da: 'For at afsløre afskåret tekst, overlappende kontrolelementer og vandret overflow',
        },
        {
          en: 'To test whether the server compresses images',
          da: 'For at teste, om serveren komprimerer billeder',
        },
        {
          en: 'To measure how quickly the page loads on mobile networks',
          da: 'For at måle, hvor hurtigt siden indlæses på mobilnetværk',
        },
        {
          en: 'To confirm that the HTML validates at a larger font size',
          da: 'For at bekræfte, at HTML’en validerer ved en større skriftstørrelse',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Enlargement can reveal clipped text, overlapping controls and horizontal overflow. It is a visual presentation check, not a performance or validity test.',
        da: 'Forstørrelse kan afsløre afskåret tekst, overlappende kontrolelementer og vandret overflow. Det er en kontrol af den visuelle præsentation, ikke en ydeevne- eller gyldighedstest.',
      },
    }), retired: true },
    b.single({
      slug: 'simulation-limit',
      section: 'Zoom and Visual Presentation',
      prompt: {
        en: 'A team uses simulations to investigate how a page behaves for users with different needs. What is the correct conclusion?',
        da: 'Et team bruger simulationer til at undersøge, hvordan en side opfører sig for brugere med forskellige behov. Hvad er den korrekte konklusion?',
      },
      options: [
        {
          en: 'Simulations help investigate conditions but do not replace feedback from people who use assistive technologies.',
          da: 'Simulationer hjælper med at undersøge forhold, men erstatter ikke feedback fra personer, der bruger hjælpemidler.',
        },
        {
          en: 'A simulation that looks acceptable proves the page works for everyone.',
          da: 'En simulation, der ser acceptabel ud, beviser, at siden virker for alle.',
        },
        {
          en: 'Simulations are unnecessary when automated tools report no issues.',
          da: 'Simulationer er unødvendige, når automatiske værktøjer ikke rapporterer problemer.',
        },
        {
          en: 'Simulations replace the need to test with a keyboard.',
          da: 'Simulationer erstatter behovet for at teste med tastatur.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Simulations help investigate conditions, but do not replace feedback from people who use assistive technologies. They complement manual keyboard and screen-reader examination.',
        da: 'Simulationer hjælper med at undersøge forhold, men erstatter ikke feedback fra personer, der bruger hjælpemidler. De supplerer manuel undersøgelse med tastatur og skærmlæser.',
      },
    }),
    b.matrix({
      slug: 'audit-evidence-types',
      section: 'Zoom and Visual Presentation',
      prompt: {
        en: 'Which audit method is appropriate for each check?',
        da: 'Hvilken revisionsmetode er passende for hver kontrol?',
      },
      rows: [
        [{ en: 'Finding a form field with no accessible name', da: 'At finde et formularfelt uden tilgængeligt navn' }, 1],
        [{ en: 'Confirming that every control can be reached with the keyboard', da: 'At bekræfte, at hvert kontrolelement kan nås med tastaturet' }, 0],
        [{ en: 'Hearing how a heading is announced in reading order', da: 'At høre, hvordan en overskrift oplæses i læserækkefølgen' }, 0],
        [{ en: 'Checking whether text is clipped at 200% zoom', da: 'At kontrollere, om tekst afskæres ved 200% zoom' }, 0],
        [{ en: 'Proving that a label is meaningful to its users', da: 'At bevise, at en label er meningsfuld for brugerne' }, 0],
      ],
      columns: [
        { en: 'Manual examination', da: 'Manuel undersøgelse' },
        { en: 'Automated tool', da: 'Automatisk værktøj' },
      ],
      explanation: {
        en: 'Automated tools find conditions such as missing names. Keyboard interaction, screen-reader output, zoom behaviour and whether a name is meaningful require manual examination.',
        da: 'Automatiske værktøjer finder forhold som manglende navne. Tastaturinteraktion, skærmlæseroplæsning, zoomadfærd og om et navn er meningsfuldt kræver manuel undersøgelse.',
      },
    }),
    b.single({
      slug: 'audit-plan-order',
      section: 'Zoom and Visual Presentation',
      prompt: {
        en: 'An auditor has four checks to perform on a new page. Which list matches the audit methods?',
        da: 'En revisor skal udføre fire kontroller på en ny side. Hvilken liste matcher revisionsmetoderne?',
      },
      options: [
        {
          en: 'Run Lighthouse, tab through the page, listen with a screen reader, and zoom the page.',
          da: 'Kør Lighthouse, tab gennem siden, lyt med en skærmlæser, og zoom siden.',
        },
        {
          en: 'Run Lighthouse, validate the HTML, check the CSS colour names, and count the images.',
          da: 'Kør Lighthouse, validér HTML’en, kontrollér CSS-farvenavnene, og tæl billederne.',
        },
        {
          en: 'Check the server logs, read the source code, resize the browser window, and run the tests.',
          da: 'Kontrollér serverlogs, læs kildekoden, ændr browservinduets størrelse, og kør testene.',
        },
        {
          en: 'Run Lighthouse, check the page in one browser without a keyboard, and read the HTML specification.',
          da: 'Kør Lighthouse, se siden i én browser uden tastatur, og læs HTML-specifikationen.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The audit combines automated Lighthouse checks, keyboard interaction with Tab and the relevant keys, screen-reader examination, and zoom and visual presentation checks.',
        da: 'Revisionen kombinerer automatiske Lighthouse-kontroller, tastaturinteraktion med Tab og de relevante taster, skærmlæserundersøgelse samt kontrol af zoom og visuel præsentation.',
      },
    }),
  ],
};
