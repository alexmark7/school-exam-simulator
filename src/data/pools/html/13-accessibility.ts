import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.13-accessibility';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // The Four Principles
    b.match({
      slug: 'principle-examples',
      section: 'The Four Principles',
      prompt: {
        en: 'Match each WCAG principle to an example of work that supports it.',
        da: 'Sæt hvert WCAG-princip sammen med et eksempel på arbejde, der understøtter det.',
      },
      pairs: [
        [
          { en: 'Perceivable', da: 'Perceptibel' },
          { en: 'Captions for a video with speech', da: 'Undertekster til en video med tale' },
        ],
        [
          { en: 'Operable', da: 'Operabel' },
          { en: 'A form that works with the keyboard alone', da: 'En formular, der virker med tastaturet alene' },
        ],
        [
          { en: 'Understandable', da: 'Forståelig' },
          { en: 'Instructions written in plain language', da: 'Instruktioner skrevet i klart sprog' },
        ],
        [
          { en: 'Robust', da: 'Robust' },
          {
            en: 'The page still works in an older browser and with a screen reader',
            da: 'Siden virker stadig i en ældre browser og med en skærmlæser',
          },
        ],
      ],
      explanation: {
        en: 'Perceivable is about receiving information (captions), operable about input methods (the keyboard), understandable about language and clear instructions, and robust about browsers and assistive technologies.',
        da: 'Perceptibel handler om at modtage information (undertekster), operabel om inputmetoder (tastaturet), forståelig om sprog og klare instruktioner, og robust om browsere og hjælpemidler.',
      },
    }),
    b.single({
      slug: 'accessibility-definition',
      section: 'The Four Principles',
      prompt: {
        en: 'A team says its site is accessible because it loads in under two seconds and looks the same in every browser. A keyboard user still cannot reach the checkout button, and a screen reader announces the product image as "IMG_2043". Which statement describes what the team has missed?',
        da: 'Et team siger, at deres site er tilgængelig, fordi den indlæses på under to sekunder og ser ens ud i alle browsere. En tastaturbruger kan stadig ikke nå betalingsknappen, og en skærmlæser læser produktbilledet som "IMG_2043". Hvilket udsagn beskriver, hvad teamet har overset?',
      },
      options: [
        {
          en: 'People with different abilities can perceive, understand and operate the website.',
          da: 'Mennesker med forskellige evner kan opfatte, forstå og betjene webstedet.',
        },
        {
          en: 'The website loads in under two seconds on a mobile phone.',
          da: 'Webstedet indlæses på under to sekunder på en mobiltelefon.',
        },
        {
          en: 'The website looks exactly the same in every browser.',
          da: 'Webstedet ser ens ud i alle browsere.',
        },
        {
          en: 'The website passes an automated accessibility score.',
          da: 'Webstedet får en god automatisk tilgængelighedsscore.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The keyboard and screen-reader failures show that people with different abilities cannot operate or perceive the page. Load speed, identical looks and an automated score do not prove accessibility.',
        da: 'Tastatur- og skærmlæserfejlene viser, at mennesker med forskellige evner ikke kan betjene eller opfatte siden. Indlæsningshastighed, ens udseende og en automatisk score beviser ikke tilgængelighed.',
      },
    }),
    b.single({
      slug: 'principle-operable',
      section: 'The Four Principles',
      prompt: {
        en: 'A student uses the whole online library with only Tab, Enter and the arrow keys. Which principle does this support?',
        da: 'En studerende betjener hele bibliotekssiden med kun Tab, Enter og piletasterne. Hvilket princip understøtter det?',
      },
      options: [
        { en: 'Perceivable', da: 'Perceptibel' },
        { en: 'Operable', da: 'Operabel' },
        { en: 'Understandable', da: 'Forståelig' },
        { en: 'Robust', da: 'Robust' },
      ],
      answer: 1,
      explanation: {
        en: 'Operable is about controls working with suitable input methods, including a keyboard. Nothing here is about perception, language or assistive technology compatibility.',
        da: 'Operabel handler om, at kontroller virker med egnede inputmetoder, herunder tastaturet. Her er intet om opfattelse, sprog eller kompatibilitet med hjælpemidler.',
      },
    }),
    b.single({
      slug: 'principle-robust',
      section: 'The Four Principles',
      prompt: {
        en: 'A screen reader update breaks a page built with invented tags and unusual markup. Which principle is most directly at stake?',
        da: 'En opdatering af en skærmlæser ødelægger en side bygget med opfundne tags og mærkelig markup. Hvilket princip står mest direkte på spil?',
      },
      options: [
        { en: 'Perceivable', da: 'Perceptibel' },
        { en: 'Operable', da: 'Operabel' },
        { en: 'Understandable', da: 'Forståelig' },
        { en: 'Robust', da: 'Robust' },
      ],
      answer: 3,
      explanation: {
        en: 'Robust means content works with browsers and assistive technologies. Markup that only one tool understands fails exactly there.',
        da: 'Robust betyder, at indholdet virker med browsere og hjælpemidler. Markup, som kun ét værktøj forstår, fejler netop dér.',
      },
    }),
    b.single({
      slug: 'principle-understandable',
      section: 'The Four Principles',
      prompt: {
        en: 'On a checkout page the instructions are full of jargon, and the steps behave differently from page to page. Which principle is most directly at stake?',
        da: 'På en betalingsside er instruktionerne fulde af fagudtryk, og trinene opfører sig forskelligt fra side til side. Hvilket princip står mest direkte på spil?',
      },
      options: [
        { en: 'Perceivable', da: 'Perceptibel' },
        { en: 'Operable', da: 'Operabel' },
        { en: 'Understandable', da: 'Forståelig' },
        { en: 'Robust', da: 'Robust' },
      ],
      answer: 2,
      explanation: {
        en: 'Understandable covers language, instructions and interactions that make sense. The content is visible and can be operated, so the problem is comprehension.',
        da: 'Forståelig dækker sprog, instruktioner og interaktioner, der giver mening. Indholdet kan ses og betjenes, så problemet er forståelsen.',
      },
    }),

    // Semantic Structure
    { ...b.multi({
      slug: 'screen-reader-navigation',
      section: 'Semantic Structure',
      prompt: {
        en: 'What can a screen-reader user navigate by? Select all that apply.',
        da: 'Hvad kan en skærmlæserbruger navigere efter? Vælg alle, der passer.',
      },
      options: [
        { en: 'Headings', da: 'Overskrifter' },
        { en: 'Landmarks such as `nav` and `main`', da: 'Landmarks som `nav` og `main`' },
        { en: 'Text that is only made larger with CSS', da: 'Tekst, der kun er gjort større med CSS' },
        { en: 'A `div` with bold, centred text', da: 'En `div` med fed, centreret tekst' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Headings and landmarks give structure a screen reader can follow independently of the visual layout. Enlarged or bold text is presentation, not semantics.',
        da: 'Overskrifter og landmarks giver en struktur, som en skærmlæser kan følge uafhængigt af det visuelle layout. Forstørret eller fed tekst er præsentation, ikke semantik.',
      },
    }), retired: true },
    b.multi({
      slug: 'screen-reader-navigation.v2',
      section: 'Semantic Structure',
      prompt: {
        en: 'A screen-reader user opens the page below. Which structures can they navigate by? Select all that apply.',
        da: 'En skærmlæserbruger åbner siden nedenfor. Hvilke strukturer kan brugeren navigere efter? Vælg alle, der passer.',
      },
      code: '<header>\n    <h1>City Library</h1>\n    <nav><a href="/hours">Opening hours</a></nav>\n</header>\n<main>\n    <h2>Borrowing</h2>\n    <p style="font-size: 2rem">Renewals are free.</p>\n    <div style="font-weight: bold; text-align: center">Late fees</div>\n</main>',
      language: 'html',
      options: [
        { en: 'Headings', da: 'Overskrifter' },
        { en: 'Landmarks such as `<nav>` and `<main>`', da: 'Landmarks som `<nav>` og `<main>`' },
        { en: 'Text that is only made larger with CSS', da: 'Tekst, der kun er gjort større med CSS' },
        { en: 'A `<div>` with bold, centred text', da: 'En `<div>` med fed, centreret tekst' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The h1 and h2 give the page a heading outline, and the nav and main elements are landmarks. The enlarged paragraph and the styled div are presentation only; they add no navigable structure.',
        da: 'h1 og h2 giver siden en overskriftsstruktur, og nav- og main-elementerne er landmarks. Det forstørrede afsnit og den stylede div er kun præsentation; de tilføjer ingen navigerbar struktur.',
      },
    }),
    { ...b.matrix({
      slug: 'semantic-statements',
      section: 'Semantic Structure',
      prompt: {
        en: 'Is each statement about semantic structure true or false?',
        da: 'Er hvert udsagn om semantisk struktur sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A screen reader can navigate the structure independently of the visual layout.',
            da: 'En skærmlæser kan navigere strukturen uafhængigt af det visuelle layout.',
          },
          0,
        ],
        [
          { en: 'Enlarging a paragraph turns it into a semantic heading.', da: 'At forstørre et afsnit gør det til en semantisk overskrift.' },
          1,
        ],
        [
          { en: 'Landmarks such as `nav` and `main` identify page regions.', da: 'Landmarks som `nav` og `main` identificerer regioner på siden.' },
          0,
        ],
        [
          { en: 'Headings explain the content hierarchy.', da: 'Overskrifter forklarer indholdets hierarki.' },
          0,
        ],
      ],
      explanation: {
        en: 'Headings and landmarks are real structure that assistive technology can use. Enlarged text is only presentation and stays a paragraph.',
        da: 'Overskrifter og landmarks er ægte struktur, som hjælpemidler kan bruge. Forstørret tekst er kun præsentation og forbliver et afsnit.',
      },
    }), retired: true },
    b.matrix({
      slug: 'semantic-statements.v2',
      section: 'Semantic Structure',
      prompt: {
        en: 'A page uses a `<header>`, a `<nav>`, a `<main>`, an `<h1>` and a `<p>` enlarged to 2rem for a notice. Is each statement true or false for this page?',
        da: 'En side bruger et `<header>`, et `<nav>`, et `<main>`, en `<h1>` og et `<p>` forstørret til 2rem til en meddelelse. Er hvert udsagn sandt eller falsk for denne side?',
      },
      rows: [
        [
          {
            en: 'A screen reader can navigate the structure independently of the visual layout.',
            da: 'En skærmlæser kan navigere strukturen uafhængigt af det visuelle layout.',
          },
          0,
        ],
        [
          { en: 'Enlarging the notice paragraph turns it into a semantic heading.', da: 'At forstørre meddelelsesafsnittet gør det til en semantisk overskrift.' },
          1,
        ],
        [
          { en: 'The nav and main elements identify page regions.', da: 'Nav- og main-elementerne identificerer regioner på siden.' },
          0,
        ],
        [
          { en: 'The h1 explains the content hierarchy.', da: 'h1 forklarer indholdets hierarki.' },
          0,
        ],
      ],
      explanation: {
        en: 'The header, nav, main and h1 give the page real structure that assistive technology can use. The 2rem paragraph is only presentation; it remains a paragraph, not a heading.',
        da: 'Header, nav, main og h1 giver siden ægte struktur, som hjælpemidler kan bruge. Afsnittet med 2rem er kun præsentation; det forbliver et afsnit, ikke en overskrift.',
      },
    }),
    { ...b.annotate({
      slug: 'structure-parts',
      section: 'Semantic Structure',
      prompt: {
        en: 'Match each marked part of the page to its job.',
        da: 'Sæt den rigtige forklaring på hver markeret del af siden.',
      },
      code: '<nav>\n    <a href="/courses">Courses</a>\n</nav>\n<main>\n    <h1>Web development</h1>\n    <p>Semester notes and exercises.</p>\n</main>',
      targets: [
        { text: '<nav>', label: 'the nav' },
        { text: '<main>', label: 'the main' },
        { text: '<h1>', label: 'the h1' },
      ],
      annotations: [
        { en: 'A landmark that identifies a page region', da: 'Et landmark, der identificerer en region på siden' },
        { en: "The landmark for the page's central content", da: 'Landmarket for sidens centrale indhold' },
        { en: 'A heading that explains the content hierarchy', da: 'En overskrift, der forklarer indholdets hierarki' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'nav identifies the navigation region, and main identifies the main content region. h1 gives that content its top-level heading.',
        da: 'nav angiver navigationsområdet, og main angiver hovedindholdet. h1 er hovedindholdets øverste overskrift.',
      },
    }), retired: true },
    b.annotate({
      slug: 'structure-parts.v2',
      section: 'Semantic Structure',
      prompt: {
        en: 'Label each marked part of the page code by the job it does.',
        da: 'Sæt den rigtige forklaring på hver markeret del af sidekoden ud fra dens opgave.',
      },
      code: '<nav>\n    <a href="/courses">Courses</a>\n</nav>\n<main>\n    <h1>Web development</h1>\n    <p>Semester notes and exercises.</p>\n</main>',
      language: 'html',
      targets: [
        { text: '<nav>', label: 'the nav' },
        { text: '<main>', label: 'the main' },
        { text: '<h1>', label: 'the h1' },
      ],
      annotations: [
        { en: 'A landmark that identifies a page region', da: 'Et landmark, der identificerer en region på siden' },
        { en: "The landmark for the page's central content", da: 'Landmarket for sidens centrale indhold' },
        { en: 'A heading that explains the content hierarchy', da: 'En overskrift, der forklarer indholdets hierarki' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'nav identifies the navigation region, main identifies the main content region, and h1 gives that content its top-level heading.',
        da: 'nav angiver navigationsområdet, main angiver hovedindholdet, og h1 er hovedindholdets øverste overskrift.',
      },
    }),

    // Different Ways of Using a Page
    b.match({
      slug: 'users-and-needs',
      section: 'Different Ways of Using a Page',
      prompt: {
        en: 'Match each user to what helps them use the page.',
        da: 'Sæt hver bruger sammen med det, der hjælper brugeren med at bruge siden.',
      },
      pairs: [
        [
          { en: 'A keyboard user', da: 'En tastaturbruger' },
          { en: 'Moves between controls without a mouse', da: 'Bevæger sig mellem kontroller uden mus' },
        ],
        [
          { en: 'A screen-reader user', da: 'En skærmlæserbruger' },
          { en: 'Hears accessible names, roles, states and content', da: 'Hører tilgængelige navne, roller, tilstande og indhold' },
        ],
        [
          { en: 'A user with reduced vision', da: 'En bruger med nedsat syn' },
          { en: 'May enlarge text or zoom the page', da: 'Kan forstørre tekst eller zoome siden' },
        ],
        [
          { en: 'A user who cannot distinguish colours', da: 'En bruger, der ikke kan skelne farver' },
          {
            en: 'Needs another way than colour to understand an error or chart',
            da: 'Behøver noget andet end farve for at forstå en fejl eller et diagram',
          },
        ],
        [
          { en: 'A user who cannot hear speech', da: 'En bruger, der ikke kan høre tale' },
          { en: 'Needs captions or an equivalent alternative', da: 'Behøver undertekster eller en tilsvarende løsning' },
        ],
      ],
      explanation: {
        en: 'Different users need different doors into the same content: keyboard access, accessible names, zoom, cues without colour and captions.',
        da: 'Forskellige brugere har brug for forskellige veje til det samme indhold: tastaturadgang, tilgængelige navne, zoom, signaler uden farver og undertekster.',
      },
    }),
    b.single({
      slug: 'situational-design',
      section: 'Different Ways of Using a Page',
      prompt: {
        en: 'A user reads a site in bright sunlight, with one hand in a cast. Which statement is right?',
        da: 'En bruger læser en side i stærkt sollys med den ene hånd i gips. Hvilket udsagn passer?',
      },
      options: [
        {
          en: 'Temporary conditions like these also change how someone uses a site, so the design must still work.',
          da: 'Midlertidige tilstande som disse ændrer også, hvordan en person bruger et websted, så designet stadig skal virke.',
        },
        {
          en: 'Accessibility only concerns permanent disabilities.',
          da: 'Tilgængelighed handler kun om permanente handicap.',
        },
        {
          en: 'Temporary conditions are personal and need no design changes.',
          da: 'Midlertidige tilstande er personlige og kræver ingen designændringer.',
        },
        {
          en: 'Situational limits are handled by WCAG level AAA only.',
          da: 'Situationsbestemte begrænsninger håndteres kun af WCAG-niveau AAA.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Temporary injury, bright light or a noisy environment can also change how someone uses a site, so accessible design helps in these situations too; accessibility is not limited to permanent disabilities.',
        da: 'Midlertidig skade, stærkt lys eller et støjende miljø kan også ændre, hvordan en person bruger et websted, så tilgængeligt design hjælper også her; tilgængelighed er ikke begrænset til permanente handicap.',
      },
    }),
    b.single({
      slug: 'native-controls-name',
      section: 'Different Ways of Using a Page',
      prompt: {
        en: 'Why does this plain HTML help a screen-reader user?',
        da: 'Hvorfor hjælper denne almindelige HTML en skærmlæserbruger?',
      },
      code: '<label for="email">Email address</label>\n<input id="email" name="email" type="email" autocomplete="email">\n<button type="submit">Create account</button>',
      language: 'html',
      options: [
        {
          en: 'The label supplies an accessible name for the field, and the native button provides button semantics and standard keyboard behaviour.',
          da: 'Labelen giver feltet et tilgængeligt navn, og den native knap giver knapsemantik og standardtastaturadfærd.',
        },
        {
          en: 'The autocomplete attribute reads the email address aloud.',
          da: 'Autocomplete-attributten læser e-mailadressen højt.',
        },
        {
          en: 'The `type="email"` attribute supplies the field’s accessible name.',
          da: '`type="email"`-attributten giver feltet dets tilgængelige navn.',
        },
        {
          en: 'The button makes the email field required.',
          da: 'Knappen gør e-mailfeltet påkrævet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The label supplies the accessible name, and native elements bring the button semantics and keyboard behaviour that assistive technology expects. autocomplete only helps autofill, the type attribute controls validation, and the button does not make the field required.',
        da: 'Labelen giver feltet det tilgængelige navn, og native elementer bringer den knapsemantik og tastaturadfærd, som hjælpemidler forventer. autocomplete hjælper kun med autofill, type-attributten styrer validering, og knappen gør ikke feltet påkrævet.',
      },
    }),

    // Reflow and Motion
    b.typed({
      slug: 'reduced-motion-query',
      section: 'Reflow and Motion',
      prompt: {
        en: 'Complete the media query so the animation is removed only for users who have asked their system for reduced motion.',
        da: 'Udfyld media queryen, så animationen kun fjernes for brugere, der har bedt deres system om reduceret bevægelse.',
      },
      code: '@media ({{answer}}) {\n    .notice {\n        animation: none;\n    }\n}',
      expected: 'prefers-reduced-motion: reduce',
      language: 'css',
      explanation: {
        en: 'The feature `prefers-reduced-motion: reduce` matches users who asked for reduced motion; inside the block the nonessential animation is switched off.',
        da: 'Media-featuren `prefers-reduced-motion: reduce` matcher brugere, der har bedt om reduceret bevægelse; inde i blokken slås den ikke-nødvendige animation fra.',
      },
    }),
    b.single({
      slug: 'reflow-layout',
      section: 'Reflow and Motion',
      prompt: {
        en: 'A page must stay readable and operable when a user enlarges the text. Which choice supports that best?',
        da: 'En side skal forblive læselig og betjenelig, når en bruger forstørrer teksten. Hvilket valg understøtter det bedst?',
      },
      options: [
        { en: 'Flexible layouts with text that wraps', da: 'Fleksible layouts med tekst, der ombrydes' },
        { en: 'Fixed-height containers with fixed-width columns', da: 'Beholdere med fast højde og kolonner med fast bredde' },
        { en: 'Absolute positions measured in pixels', da: 'Absolute positioner målt i pixels' },
        { en: 'A horizontal row that only scrolls sideways', da: 'En vandret række, der kun kan scrolles sidelæns' },
      ],
      answer: 0,
      explanation: {
        en: 'When text gets larger, a flexible layout lets it wrap and gives the container room to grow. A fixed height can cut off the text.',
        da: 'Når teksten bliver større, kan et fleksibelt layout ombryde den og give beholderen plads til at vokse. En fast højde kan afskære teksten.',
      },
    }),
    b.bug({
      slug: 'reduced-motion-opposite',
      section: 'Reflow and Motion',
      prompt: {
        en: 'The team wants the `.notice` animation removed for users who ask for reduced motion, but the rule does the opposite. Mark the line with the bug.',
        da: 'Holdet vil fjerne `.notice`-animationen for brugere, der beder om reduceret bevægelse, men reglen gør det modsatte. Markér linjen med fejlen.',
      },
      code: '@media (prefers-reduced-motion: reduce) {\n    .notice {\n        animation: 2s linear infinite;\n    }\n}',
      language: 'css',
      line: 3,
      explanation: {
        en: 'Line 3 sets a new animation. To remove the effect the declaration must be `animation: none`; the information must still be available without it.',
        da: 'Linje 3 sætter en ny animation. For at fjerne effekten skal erklæringen være `animation: none`; informationen skal stadig være tilgængelig uden den.',
      },
    }),
    { ...b.matrix({
      slug: 'reflow-statements',
      section: 'Reflow and Motion',
      prompt: {
        en: 'Is each statement about reflow and motion true or false?',
        da: 'Er hvert udsagn om reflow og bevægelse sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Content should remain readable and operable when enlarged.',
            da: 'Indholdet skal stadig kunne læses og bruges, når det forstørres.',
          },
          0,
        ],
        [
          {
            en: 'Fixed-height containers support reflow better than flexible, wrapping layouts.',
            da: 'Beholdere med fast højde understøtter reflow bedre end fleksible, ombrydende layouts.',
          },
          1,
        ],
        [
          {
            en: 'prefers-reduced-motion reflects a user preference the page can respond to.',
            da: 'prefers-reduced-motion afspejler en brugerpræference, som siden kan reagere på.',
          },
          0,
        ],
        [
          {
            en: 'When a nonessential animation is removed, the information it carried is allowed to disappear with it.',
            da: 'Når en ikke-nødvendig animation fjernes, må informationen, den bar, gerne forsvinde med den.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Enlarged content must stay readable and operable; flexible, wrapping layouts support that. Reduced motion is a user preference, and removing an effect must not remove the information.',
        da: 'Indholdet skal stadig kunne læses og bruges, når det forstørres. Det hjælper, hvis layoutet er fleksibelt og kan ombrydes. Brugeren kan foretrække mindre bevægelse, men oplysningerne skal stadig være tilgængelige, når en effekt fjernes.',
      },
    }), retired: true },
    b.matrix({
      slug: 'reflow-statements.v2',
      section: 'Reflow and Motion',
      prompt: {
        en: 'A page uses a fixed-height card, a flexible wrapping list, and a `prefers-reduced-motion` rule that removes a banner animation. Is each statement true or false for this page?',
        da: 'En side bruger et kort med fast højde, en fleksibel liste der ombrydes, og en `prefers-reduced-motion`-regel, der fjerner en banneranimation. Er hvert udsagn sandt eller falsk for denne side?',
      },
      rows: [
        [
          {
            en: 'Content should remain readable and operable when enlarged.',
            da: 'Indholdet skal stadig kunne læses og bruges, når det forstørres.',
          },
          0,
        ],
        [
          {
            en: 'The fixed-height card supports reflow better than the flexible, wrapping list.',
            da: 'Kortet med fast højde understøtter reflow bedre end den fleksible liste, der ombrydes.',
          },
          1,
        ],
        [
          {
            en: 'prefers-reduced-motion reflects a user preference the page can respond to.',
            da: 'prefers-reduced-motion afspejler en brugerpræference, som siden kan reagere på.',
          },
          0,
        ],
        [
          {
            en: 'When the banner animation is removed, the information it carried may disappear with it.',
            da: 'Når banneranimationen fjernes, må informationen, den bar, gerne forsvinde med den.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The flexible list can wrap and grow, while the fixed-height card can clip enlarged text. Reduced motion is a user preference, and removing the banner effect must not remove the information.',
        da: 'Den fleksible liste kan ombrydes og vokse, mens kortet med fast højde kan afskære forstørret tekst. Reduceret bevægelse er en brugerpræference, og når banner-effekten fjernes, må informationen ikke forsvinde.',
      },
    }),

    // Conformance Levels
    b.single({
      slug: 'levels-inclusion',
      section: 'Conformance Levels',
      prompt: {
        en: 'A public-sector site in one country must legally meet WCAG AA, while a private site in another country has no equivalent legal level. Which statement about the WCAG levels is right?',
        da: 'Et offentligt websted i ét land skal juridisk opfylde WCAG AA, mens et privat websted i et andet land ikke har et tilsvarende juridisk niveau. Hvilket udsagn om WCAG-niveauerne er rigtigt?',
      },
      options: [
        { en: "Higher levels include the lower levels' criteria.", da: 'Højere niveauer indeholder de lavere niveauers kriterier.' },
        { en: 'The three levels are independent lists with no overlap.', da: 'De tre niveauer er uafhængige lister uden overlap.' },
        { en: 'Level A is stricter than level AAA.', da: 'Niveau A er strengere end niveau AAA.' },
        { en: 'A site meets AAA by meeting A alone.', da: 'Et websted opfylder AAA alene ved at opfylde A.' },
      ],
      answer: 0,
      explanation: {
        en: 'Higher levels include the lower levels’ criteria, so AA contains A and AAA contains both. Legal requirements still depend on the jurisdiction and the service, so the two sites can have different duties.',
        da: 'Højere niveauer indeholder de lavere niveauers kriterier, så AA indeholder A, og AAA indeholder begge. De juridiske krav afhænger stadig af jurisdiktionen og tjenesten, så de to websteder kan have forskellige forpligtelser.',
      },
    }),
    b.single({
      slug: 'automated-score',
      section: 'Conformance Levels',
      prompt: {
        en: 'An accessibility tool gives a page the highest possible automated score. What can you conclude about whether the page meets WCAG?',
        da: 'Et tilgængelighedsværktøj giver en side den højest mulige automatiske score. Hvad kan du konkludere om, hvorvidt siden opfylder WCAG?',
      },
      options: [
        {
          en: 'Nothing about conformance — tools cannot reliably judge every description, keyboard interaction or user task.',
          da: 'Scoren kan ikke afgøre, om siden opfylder WCAG. Værktøjerne kan ikke pålideligt vurdere alle beskrivelser, tastaturinteraktioner eller brugeropgaver.',
        },
        { en: 'The page conforms to WCAG level AAA.', da: 'Siden overholder WCAG-niveau AAA.' },
        { en: 'The page needs no manual testing.', da: 'Siden behøver ingen manuel testning.' },
        { en: 'Every user task on the page succeeds.', da: 'Alle brugeropgaver på siden lykkes.' },
      ],
      answer: 0,
      explanation: {
        en: 'The score reflects the checks the tool can run. Can you finish the checkout with a keyboard? Does an image description make sense? Those questions need human review.',
        da: 'Scoren afspejler de kontroller, værktøjet kan køre. Om du kan gennemføre et køb med tastaturet, og om en billedbeskrivelse giver mening, skal du teste manuelt.',
      },
    }),
    b.single({
      slug: 'legal-requirements',
      section: 'Conformance Levels',
      prompt: {
        en: 'Two companies run the same kind of website in different countries. The WCAG level each company must legally meet depends on…',
        da: 'To virksomheder driver den samme slags websted i forskellige lande. Hvilket WCAG-niveau de juridisk skal opfylde, afhænger af …',
      },
      options: [
        { en: 'the jurisdiction and the service.', da: 'jurisdiktionen og tjenesten.' },
        { en: 'the colour palette of the site.', da: 'sidens farvepalette.' },
        { en: 'the number of headings on the page.', da: 'antallet af overskrifter på siden.' },
        { en: 'nothing — every site must always meet AAA.', da: 'ingenting — alle websteder skal altid opfylde AAA.' },
      ],
      answer: 0,
      explanation: {
        en: 'Higher levels include lower ones, but legal requirements depend on the jurisdiction and the service; there is no global rule that AAA is always required.',
        da: 'Højere niveauer indeholder de lavere niveauers kriterier, men de juridiske krav afhænger af jurisdiktionen og tjenesten; der findes ingen global regel om, at AAA altid kræves.',
      },
    }),
  ],
};
