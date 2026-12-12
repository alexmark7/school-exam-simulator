import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });
const noteId = 'web.css.24-heuristic-evaluation';
const b = poolBuilder('web1', noteId, ['web1.web-design-ux']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Nielsen's Ten Heuristics
    b.match({
      slug: 'principle-meaning-match',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'Match each usability principle to what it asks the designer to do.',
        da: 'Kobl hvert brugbarhedsprincip sammen med det, designeren skal gøre for at følge det.',
      },
      pairs: [
        [
          { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
          { en: 'Show what is happening', da: 'Vis, hvad der sker' },
        ],
        [
          { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
          { en: 'Use familiar language and a meaningful order', da: 'Brug et kendt sprog og en meningsfuld rækkefølge' },
        ],
        [
          { en: 'User control and freedom', da: 'Brugerkontrol og frihed' },
          { en: 'Provide ways to cancel, undo, or leave', da: 'Giv mulighed for at annullere, fortryde eller forlade' },
        ],
        [
          { en: 'Consistency and standards', da: 'Konsistens og standarder' },
          { en: 'Use established conventions consistently', da: 'Brug etablerede konventioner konsekvent' },
        ],
        [
          { en: 'Aesthetic and minimalist design', da: 'Æstetisk og minimalistisk design' },
          { en: 'Remove information that competes with the task', da: 'Fjern information, der konkurrerer med opgaven' },
        ],
      ],
      explanation: {
        en: 'Each principle names a different interaction quality: feedback about the system, familiar language, escape routes, steady conventions, and a screen free of competing information.',
        da: 'Hvert princip beskriver en forskellig kvalitet i samspillet: tilbagemelding om systemet, et kendt sprog, muligheder for at slippe væk, faste konventioner og en skærm uden konkurrerende information.',
      },
    }),
    b.single({
      slug: 'save-no-feedback',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'A user presses Save. Nothing on the screen changes and no message appears. Which heuristic is most directly violated?',
        da: 'En bruger trykker på Gem. Intet ændrer sig på skærmen, og der kommer ingen besked. Hvilken heuristik brydes mest direkte?',
      },
      options: [
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'User control and freedom', da: 'Brugerkontrol og frihed' },
        { en: 'Flexibility and efficiency', da: 'Fleksibilitet og effektivitet' },
        { en: 'Help and documentation', da: 'Hjælp og dokumentation' },
      ],
      answer: 0,
      explanation: {
        en: 'The interface gives no sign that the save is running or finished. The fix is to show progress and then a confirmation or a useful error, so the user knows what happened.',
        da: 'Grænsefladen giver intet tegn på, at gemningen kører eller er færdig. Løsningen er at vise fremdrift og derefter en bekræftelse eller en brugbar fejlbesked, så brugeren ved, hvad der skete.',
      },
    }),
    b.single({
      slug: 'remember-order-number',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'A two-step form shows an order number on the first screen and asks the user to type it from memory on the second. Which heuristic does this most directly violate?',
        da: 'En formular i to trin viser et ordrenummer på første skærm og beder brugeren om at skrive det fra hukommelsen på næste skærm. Hvilken heuristik brydes mest direkte?',
      },
      options: [
        { en: 'Recognition rather than recall', da: 'Genkendelse frem for at huske' },
        { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
        { en: 'Error prevention', da: 'Fejlforebyggelse' },
        { en: 'Aesthetic and minimalist design', da: 'Æstetisk og minimalistisk design' },
      ],
      answer: 0,
      explanation: {
        en: 'The user has to carry information in memory instead of picking it from a visible list. Making the order number visible on the second screen supports recognition rather than recall.',
        da: 'Brugeren skal bære oplysningen i hukommelsen i stedet for at vælge den fra en synlig liste. At gøre ordrenummeret synligt på næste skærm støtter genkendelse frem for at huske.',
      },
    }),
    b.single({
      slug: 'inconsistent-labels',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: "The same action is called 'Remove' on one page and 'Delete' on another, and one dialog has Cancel on the left while the others have the button on the right. Which heuristic is violated?",
        da: "Den samme handling hedder 'Remove' på én side og 'Delete' på en anden, og én dialog har Annuller til venstre, mens de øvrige har knappen til højre. Hvilken heuristik brydes?",
      },
      options: [
        { en: 'Consistency and standards', da: 'Konsistens og standarder' },
        { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
        { en: 'Recognition rather than recall', da: 'Genkendelse frem for at huske' },
        { en: 'Error prevention', da: 'Fejlforebyggelse' },
      ],
      answer: 0,
      explanation: {
        en: 'The interface uses two names for one action and changes a standard button position, so users cannot rely on what they learned. Familiar wording alone is not the issue here; the inconsistency is.',
        da: 'Grænsefladen bruger to navne om én handling og ændrer en standardplacering af en knap, så brugeren ikke kan stole på det, der er lært. Det er ikke ordvalget alene, men inkonsistensen, der er problemet.',
      },
    }),
    b.single({
      slug: 'unfamiliar-address-form',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: "A sign-up form asks for 'domicile', 'postal district code' and 'telephonic contact number', and it asks for the postal code before the street. Which heuristic is most directly violated?",
        da: "En tilmeldingsformular spørger efter 'bopælsdomicil', 'postal distriktskode' og 'telefonisk kontaktnummer' og beder om postnummeret før gadenavnet. Hvilken heuristik brydes mest direkte?",
      },
      options: [
        { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
        { en: 'Consistency and standards', da: 'Konsistens og standarder' },
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'Aesthetic and minimalist design', da: 'Æstetisk og minimalistisk design' },
      ],
      answer: 0,
      explanation: {
        en: 'The form uses unfamiliar words and an order that does not match how people think of an address. Consistency would be about using the same wording the same way, which this form may well do.',
        da: 'Formularen bruger ukendte ord og en rækkefølge, der ikke svarer til, hvordan folk tænker på en adresse. Konsistens handler om at bruge samme ord på samme måde, hvilket formularen godt kan gøre.',
      },
    }),
    b.single({
      slug: 'no-way-back',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: "A checkout traps the user: the browser's Back button returns to the same step and there is no Cancel button, so the only option is to continue. Which heuristic is most directly violated?",
        da: 'En betalingsside fanger brugeren: browserens Tilbage-knap fører til samme trin, og der er ingen Annuller-knap, så den eneste mulighed er at fortsætte. Hvilken heuristik brydes mest direkte?',
      },
      options: [
        { en: 'User control and freedom', da: 'Brugerkontrol og frihed' },
        { en: 'Error prevention', da: 'Fejlforebyggelse' },
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'Flexibility and efficiency', da: 'Fleksibilitet og effektivitet' },
      ],
      answer: 0,
      explanation: {
        en: 'The user has no way to cancel, undo or leave the flow, which is exactly what user control and freedom provides. Error prevention would stop a mistake before it happens, not remove the escape routes.',
        da: 'Brugeren har ingen mulighed for at annullere, fortryde eller forlade forløbet, hvilket netop er, hvad brugerkontrol og frihed giver. Fejlforebyggelse ville stoppe en fejl, før den sker, ikke fjerne flugtvejene.',
      },
    }),
    b.single({
      slug: 'advanced-filters-first-screen',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'A travel site opens every advanced filter on the results page, so the filters fill the first screen and the results start below the fold. Which heuristic is most directly affected?',
        da: 'Et rejsesite åbner alle avancerede filtre på resultatsiden, så filtrene fylder den første skærm, og resultaterne begynder under skærmkanten. Hvilken heuristik påvirkes mest direkte?',
      },
      options: [
        { en: 'Aesthetic and minimalist design', da: 'Æstetisk og minimalistisk design' },
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
        { en: 'Error prevention', da: 'Fejlforebyggelse' },
      ],
      answer: 0,
      explanation: {
        en: 'The filters compete with the results, which are the real task of the page. Showing only the filters that are needed keeps the design focused and minimalist.',
        da: 'Filtrene konkurrerer med resultaterne, som er sidens egentlige opgave. At vise kun de nødvendige filtre holder designet fokuseret og minimalistisk.',
      },
    }),
    b.single({
      slug: 'no-shortcuts-for-experts',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'On a booking site, experienced users must type every new booking from scratch: there is no template, no shortcut and no way to skip steps they already know. Beginners are guided through the whole form. Which heuristic is most directly violated?',
        da: 'På en bestillingsside skal erfarne brugere indtaste hver ny booking fra bunden: der findes ingen skabelon, ingen genvej og ingen måde at springe kendte trin over. Begyndere bliver guidet gennem hele formularen. Hvilken heuristik brydes mest direkte?',
      },
      options: [
        { en: 'Flexibility and efficiency', da: 'Fleksibilitet og effektivitet' },
        { en: 'Recognition rather than recall', da: 'Genkendelse frem for at huske' },
        { en: 'Error prevention', da: 'Fejlforebyggelse' },
        { en: 'Help and documentation', da: 'Hjælp og dokumentation' },
      ],
      answer: 0,
      explanation: {
        en: 'The design supports beginners but gives experienced users no faster path. Flexibility and efficiency is about supporting both groups, for example with shortcuts, templates or skippable steps.',
        da: 'Designet støtter begyndere, men giver ikke erfarne brugere en hurtigere vej. Fleksibilitet og effektivitet handler om at støtte begge grupper, for eksempel med genveje, skabeloner eller trin, der kan springes over.',
      },
    }),
    b.single({
      slug: 'import-without-guidance',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'An import screen asks for a CSV file but never says which columns are required or in what order, and it offers no example file. The user has to leave the site to find the format. Which heuristic is most directly violated?',
        da: 'En importskærm beder om en CSV-fil, men viser hverken hvilke kolonner der kræves, eller i hvilken rækkefølge, og den tilbyder ingen eksempelfil. Brugeren må forlade siden for at finde formatet. Hvilken heuristik brydes mest direkte?',
      },
      options: [
        { en: 'Help and documentation', da: 'Hjælp og dokumentation' },
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'Flexibility and efficiency', da: 'Fleksibilitet og effektivitet' },
        { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
      ],
      answer: 0,
      explanation: {
        en: 'The screen needs to supply useful assistance where the task demands it, such as the required columns and a sample file. Constraining the input could prevent some mistakes, but the direct gap here is missing guidance.',
        da: 'Skærmen bør give brugbar hjælp der, hvor opgaven kræver det, for eksempel de krævede kolonner og en eksempelfil. At begrænse input kunne forebygge nogle fejl, men den direkte mangel her er vejledning.',
      },
    }),
    b.single({
      slug: 'error-without-explanation',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: "An upload shows a progress bar and then the message 'Upload failed' — and nothing else. The user cannot see what went wrong or how to fix it. Which heuristic is most directly violated?",
        da: "En upload viser en fremdriftsbjælke og derefter beskeden 'Upload mislykkedes' — og intet andet. Brugeren kan ikke se, hvad der gik galt, eller hvordan fejlen rettes. Hvilken heuristik brydes mest direkte?",
      },
      options: [
        { en: 'Recognise, diagnose, and recover from errors', da: 'Genkendelse, diagnosticering og rettelse af fejl' },
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'Error prevention', da: 'Fejlforebyggelse' },
        { en: 'User control and freedom', da: 'Brugerkontrol og frihed' },
      ],
      answer: 0,
      explanation: {
        en: 'The screen already shows what is happening — progress, then the failure — so visibility is not the gap, and the error has already happened, so prevention is too late. What is missing is an explanation of the problem and how to correct it, which is exactly this heuristic.',
        da: 'Skærmen viser allerede, hvad der sker — fremdrift og derefter fejlen — så synlighed er ikke det manglende, og fejlen er allerede sket, så forebyggelse kommer for sent. Det, der mangler, er en forklaring på problemet og en måde at rette det på, og det er netop denne heuristik.',
      },
    }),
    retire(b.multi({
      slug: 'which-are-heuristics',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'Which of these are among Nielsen’s ten heuristics? Select all that apply.',
        da: 'Hvilke af disse er blandt Nielsens ti heuristikker? Vælg alle, der passer.',
      },
      options: [
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'User control and freedom', da: 'Brugerkontrol og frihed' },
        { en: 'Help and documentation', da: 'Hjælp og dokumentation' },
        { en: 'Mobile-first design', da: 'Mobile-first design' },
        { en: 'Search engine optimisation', da: 'Søgemaskineoptimering' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The ten heuristics describe qualities of the interaction, such as feedback, user freedom and assistance. Mobile-first design and search engine optimisation are useful goals, but they are not among them.',
        da: 'De ti heuristikker beskriver kvaliteter i samspillet, som tilbagemelding, brugerens frihed og hjælp. Mobile-first design og søgemaskineoptimering er nyttige mål, men de er ikke blandt dem.',
      },
    })),
    b.multi({
      slug: 'checkout-heuristics-v2',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'A checkout shows a spinner after the user presses Pay, but never confirms success or failure. The browser Back button returns to the same checkout step, and there is no Cancel or Save-for-later control; the only visible action is Pay again. Which two heuristics does this checkout violate most directly? Select all that apply.',
        da: 'En kasse viser en spinner, efter at brugeren har trykket på Betal, men bekræfter aldrig succes eller fejl. Browserens Tilbage-knap fører til samme betalingstrin, og der er ingen Annuller- eller Gem til senere-kontrol; den eneste synlige handling er Betal igen. Hvilke to heuristikker bryder kassen mest direkte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        { en: 'User control and freedom', da: 'Brugerkontrol og frihed' },
        { en: 'Match with the real world', da: 'Sammenhæng med den virkelige verden' },
        { en: 'Help and documentation', da: 'Hjælp og dokumentation' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The spinner with no completion message leaves the user unsure whether payment is running or finished, so visibility of system status is violated. Back returning to the same step with no cancel or leave route traps the user, so user control and freedom is violated. Familiar wording and help are not the direct gaps.',
        da: 'Spinneren uden en afsluttende besked gør brugeren usikker på, om betalingen kører eller er færdig, så synlighed af systemets status brydes. Tilbage-knappen fører til samme trin uden en annullerings- eller forlad-mulighed og fanger brugeren, så brugerkontrol og frihed brydes. Kendt sprog og hjælp er ikke de direkte mangler.',
      },
    }),
    b.categorise({
      slug: 'prevent-or-recover',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'Sort each improvement by whether it prevents an error before it happens or helps the user after an error.',
        da: 'Sortér hver forbedring efter, om den forebygger en fejl, før den sker, eller hjælper brugeren efter en fejl.',
      },
      categories: [
        { en: 'Prevents the error', da: 'Forebygger fejlen' },
        { en: 'Helps after the error', da: 'Hjælper efter fejlen' },
      ],
      items: [
        [{ en: 'Offer a date picker instead of a free-text date field', da: 'Tilbyd en datovælger i stedet for et fritekstfelt til dato' }, 0],
        [{ en: 'Mark required fields before the user submits', da: 'Markér obligatoriske felter, før brugeren sender' }, 0],
        [{ en: 'Show the accepted file types next to the upload button', da: 'Vis de accepterede filtyper ved upload-knappen' }, 0],
        [{ en: 'Explain which field has the wrong format', da: 'Forklar hvilket felt der har det forkerte format' }, 1],
        [{ en: 'Keep the entered data after a rejected submit', da: 'Behold de indtastede data efter en afvist indsendelse' }, 1],
        [{ en: 'Offer a retry link when loading fails', da: 'Tilbyd et link til at prøve igen, når indlæsningen fejler' }, 1],
      ],
      explanation: {
        en: 'Prevention removes the opportunity for the mistake, for example by limiting choices or showing the rules up front. Recovery explains the problem and preserves what the user entered so it can be corrected.',
        da: 'Forebyggelse fjerner muligheden for fejlen, for eksempel ved at begrænse valgene eller vise reglerne på forhånd. Hjælp efter fejlen forklarer problemet og bevarer det, brugeren har indtastet, så det kan rettes.',
      },
    }),
    b.match({
      slug: 'scenario-to-heuristic',
      section: "Nielsen's Ten Heuristics",
      prompt: {
        en: 'Match each design choice to the heuristic it most directly supports.',
        da: 'Kobl hvert designvalg sammen med den heuristik, det mest direkte støtter.',
      },
      pairs: [
        [
          { en: 'The delete action asks for confirmation before removing an account.', da: 'Slet-handlingen beder om bekræftelse, før en konto fjernes.' },
          { en: 'Error prevention', da: 'Fejlforebyggelse' },
        ],
        [
          { en: 'The form shows a list of previously used addresses to choose from.', da: 'Formularen viser en liste over tidligere brugte adresser, som brugeren kan vælge.' },
          { en: 'Recognition rather than recall', da: 'Genkendelse frem for at huske' },
        ],
        [
          { en: 'A keyboard shortcut opens the search field from anywhere.', da: 'En tastaturgenvej åbner søgefeltet overalt.' },
          { en: 'Flexibility and efficiency', da: 'Fleksibilitet og effektivitet' },
        ],
        [
          { en: 'The checkout names the current step: "Step 2 of 4".', da: 'Betalingsforløbet angiver det aktuelle trin: "Trin 2 af 4".' },
          { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
        ],
      ],
      explanation: {
        en: 'A confirmation before deleting prevents an irreversible mistake, saved addresses let users recognise rather than remember, a shortcut speeds up experienced use, and a step indicator shows where the user is in the flow.',
        da: 'En bekræftelse før sletning forebygger en uigenkaldelig fejl, gemte adresser lader brugeren genkende i stedet for at huske, en genvej gør erfarne brugere hurtigere, og en trinindikator viser, hvor i forløbet brugeren er.',
      },
    }),

    // Describing a Finding
    b.single({
      slug: 'finding-missing-parts',
      section: 'Describing a Finding',
      prompt: {
        en: "A review note says only: 'The error message is red.' A useful finding connects an observation, its consequence and a principle. What is missing here?",
        da: "En anmeldelse siger kun: 'Fejlmeddelelsen er rød.' Et brugbart fund forbinder en observation, dens konsekvens og et princip. Hvad mangler her?",
      },
      options: [
        { en: 'The consequence for the user and the principle it conflicts with', da: 'Konsekvensen for brugeren og det princip, den strider imod' },
        { en: 'The severity rating; everything else is already there', da: 'Alvorlighedsgraden; alt andet er der allerede' },
        { en: 'The principle alone; the consequence is the red colour', da: 'Kun princippet; den røde farve er konsekvensen' },
        { en: 'Nothing; the observation alone is a complete finding', da: 'Intet; observationen alene er et fuldstændigt fund' },
      ],
      answer: 0,
      explanation: {
        en: 'The colour is the observation. A useful finding also says what the user cannot do because of it and which heuristic is at stake. Severity is a separate judgement that needs its own explanation.',
        da: 'Farven er observationen. Et brugbart fund fortæller også, hvad brugeren ikke kan på grund af den, og hvilken heuristik der er på spil. Alvorlighedsgrad er en separat vurdering, der kræver sin egen forklaring.',
      },
    }),
    b.single({
      slug: 'identify-consequence',
      section: 'Describing a Finding',
      prompt: {
        en: "Read the finding: 'The icons have no visible text, so users must guess what each one does; this conflicts with recognition rather than recall.' Which part is the consequence?",
        da: "Læs fundet: 'Ikonerne har ingen synlig tekst, så brugerne må gætte, hvad hvert ikon gør; dette strider imod genkendelse frem for at huske.' Hvilken del er konsekvensen?",
      },
      options: [
        { en: 'Users must guess what each icon does', da: 'Brugerne må gætte, hvad hvert ikon gør' },
        { en: 'The icons have no visible text', da: 'Ikonerne har ingen synlig tekst' },
        { en: 'Recognition rather than recall', da: 'Genkendelse frem for at huske' },
        { en: 'The finding has no consequence', da: 'Fundet har ingen konsekvens' },
      ],
      answer: 0,
      explanation: {
        en: 'The missing text is the observation, and recognition rather than recall is the principle. The consequence is the effect on the user: having to guess what each icon does.',
        da: 'Den manglende tekst er observationen, og genkendelse frem for at huske er princippet. Konsekvensen er virkningen for brugeren: at måtte gætte, hvad hvert ikon gør.',
      },
    }),
    {
      ...b.matrix({
        slug: 'complete-finding',
        section: 'Describing a Finding',
        prompt: {
          en: 'Does each review note contain a complete finding: observation, consequence and principle?',
          da: 'Indeholder hvert evalueringsnotat et fuldstændigt fund med observation, konsekvens og princip?',
        },
        rows: [
          [
            {
              en: 'The submit button stays enabled while required fields are empty, so incomplete forms are sent; this conflicts with error prevention.',
              da: 'Indsend-knappen forbliver aktiv, mens obligatoriske felter er tomme, så ufuldstændige formularer sendes; dette strider imod fejlforebyggelse.',
            },
            0,
          ],
          [
            { en: 'The Cancel button is on the left.', da: 'Annuller-knappen står til venstre.' },
            1,
          ],
          [
            { en: 'The form is confusing.', da: 'Formularen er forvirrende.' },
            1,
          ],
          [
            {
              en: 'The date field rejects 31 February with only a red border, so users cannot tell what is wrong; this conflicts with recognising, diagnosing, and recovering from errors.',
              da: 'Datofeltet afviser 31. februar med kun en rød ramme, så brugerne ikke kan se, hvad der er galt; dette strider imod genkendelse, diagnosticering og rettelse af fejl.',
            },
            0,
          ],
        ],
        columns: [
          { en: 'Complete', da: 'Fuldstændigt' },
          { en: 'Incomplete', da: 'Ufuldstændigt' },
        ],
        explanation: {
          en: 'The first note contains all three parts, which is why its saved key marks it complete. When a form uses built-in validation, an enabled submit button still triggers validation. The browser blocks submission if a `required` field is empty.',
          da: 'Det første notat indeholder alle tre dele og er derfor markeret som fuldstændigt i det gemte facit. Når formularen bruger indbygget validering, udløser en aktiv indsendelsesknap stadig valideringen. Browseren blokerer indsendelsen, hvis et felt med `required` er tomt.',
        },
      }),
      retired: true,
    },
    b.matrix({
      slug: 'complete-finding-required-constraints',
      section: 'Describing a Finding',
      prompt: {
        en: 'Classify each review note: does it contain an observation, its consequence for the user, and the relevant principle?',
        da: 'Vurdér, om hvert evalueringsnotat indeholder en observation, dens konsekvens for brugeren og det relevante princip.',
      },
      rows: [
        [
          {
            en: 'The order form has no required attributes on fields needed to place an order, so the browser allows it to be submitted with those fields empty; this conflicts with error prevention.',
            da: 'Ordreformularen mangler required-attributter på felter, der er nødvendige for at afgive en ordre, så browseren tillader, at formularen indsendes med felterne tomme; det strider imod fejlforebyggelse.',
          },
          0,
        ],
        [
          { en: 'The Cancel button is on the left.', da: 'Annuller-knappen står til venstre.' },
          1,
        ],
        [
          { en: 'The form is confusing.', da: 'Formularen er forvirrende.' },
          1,
        ],
        [
          {
            en: 'The date field rejects 31 February with only a red border, so users cannot tell what is wrong; this conflicts with recognising, diagnosing, and recovering from errors.',
            da: 'Datofeltet afviser 31. februar med kun en rød ramme, så brugerne ikke kan se, hvad der er galt; dette strider imod genkendelse, diagnosticering og rettelse af fejl.',
          },
          0,
        ],
      ],
      columns: [
        { en: 'Complete', da: 'Fuldstændigt' },
        { en: 'Incomplete', da: 'Ufuldstændigt' },
      ],
      explanation: {
        en: 'A complete finding links a concrete observation to its effect on the user and to a principle. A bare observation or a vague judgement lacks at least one of the three parts.',
        da: 'Et fuldstændigt fund forbinder en konkret observation med dens virkning for brugeren og med et princip. En nøgen observation eller en vag vurdering mangler mindst en af de tre dele.',
      },
    }),
    b.single({
      slug: 'improvement-addresses-cause',
      section: 'Describing a Finding',
      prompt: {
        en: 'Users only learn the password rules after a failed submit, then have to guess and fill the form again. Which improvement addresses the cause rather than only the symptom?',
        da: 'Brugerne lærer først reglerne for adgangskoden efter en mislykket indsendelse og må derefter gætte og udfylde formularen igen. Hvilken forbedring retter sig mod årsagen i stedet for kun symptomet?',
      },
      options: [
        { en: 'Show the password rules before the user starts typing', da: 'Vis reglerne for adgangskoden, før brugeren begynder at skrive' },
        { en: 'Rewrite the error message in a friendlier tone', da: 'Skriv fejlmeddelelsen om i en venligere tone' },
        { en: 'Make the submit button larger and more colourful', da: 'Gør indsend-knappen større og mere farvestrålende' },
        { en: 'Add a help page three clicks away with the same rules', da: 'Tilføj en hjælpeside tre klik væk med de samme regler' },
      ],
      answer: 0,
      explanation: {
        en: 'The cause is that the rules are hidden until after the mistake. Showing them before typing prevents the failed attempt, while rewriting the message only improves the explanation afterwards.',
        da: 'Årsagen er, at reglerne er skjult, indtil fejlen er sket. At vise dem før indtastningen forebygger det mislykkede forsøg, mens en omskrevet meddelelse kun forbedrer forklaringen bagefter.',
      },
    }),

    b.match({
      slug: 'note-parts',
      section: 'Describing a Finding',
      prompt: {
        en: 'A review entry has three lines. Match each line to its role: observation, principle or improvement.',
        da: 'En anmeldelse har tre linjer. Kobl hver linje med dens rolle: observation, princip eller forbedring.',
      },
      pairs: [
        [
          { en: 'The spinner keeps turning after the upload has finished.', da: 'Spinneren drejer videre, efter at uploadet er færdigt.' },
          { en: 'Observation', da: 'Observation' },
        ],
        [
          { en: 'Visibility of system status', da: 'Synlighed af systemets status' },
          { en: 'Principle', da: 'Princip' },
        ],
        [
          { en: 'Replace the spinner with a confirmation when the upload completes.', da: 'Erstat spinneren med en bekræftelse, når uploadet er færdigt.' },
          { en: 'Improvement', da: 'Forbedring' },
        ],
      ],
      explanation: {
        en: 'The first line states what happens, the second names the heuristic it conflicts with, and the third says what to change. This three-line form is a compact way to report a finding.',
        da: 'Den første linje angiver, hvad der sker, den anden nævner den heuristik, det strider imod, og den tredje siger, hvad der skal ændres. Denne form i tre linjer er en kompakt måde at rapportere et fund på.',
      },
    }),

    // Severity
    b.single({
      slug: 'severity-zero',
      section: 'Severity',
      prompt: {
        en: 'A reviewer gives a clipped focus ring a severity rating of 0 on the common 0–4 scale. What does that rating mean?',
        da: 'En anmelder giver en beskåret fokusramme alvorlighedsgraden 0 på den almindelige skala fra 0 til 4. Hvad betyder den vurdering?',
      },
      options: [
        { en: 'It is not a usability problem', da: 'Det er ikke et brugbarhedsproblem' },
        { en: 'It is critical and blocks the task', da: 'Det er kritisk og blokerer opgaven' },
        { en: 'It is the most severe rating on the scale', da: 'Det er den mest alvorlige vurdering på skalaen' },
        { en: 'The problem cannot be judged', da: 'Problemet kan ikke vurderes' },
      ],
      answer: 0,
      explanation: {
        en: 'On the 0–4 scale, 0 means the issue is not a usability problem. It is the low end of the scale, not a critical rating or an inability to judge; the reviewer should still explain the rating.',
        da: 'På skalaen fra 0 til 4 betyder 0, at problemet ikke er et brugbarhedsproblem. Det er den lave ende af skalaen, ikke en kritisk vurdering eller en angivelse af, at problemet ikke kan vurderes; anmelderen bør stadig forklare vurderingen.',
      },
    }),
    b.single({
      slug: 'severity-is-judgement',
      section: 'Severity',
      prompt: {
        en: 'A reviewer gives a problem severity 3. Which statement about that number is correct?',
        da: 'En anmelder giver et problem alvorlighedsgraden 3. Hvilket udsagn om tallet er korrekt?',
      },
      options: [
        { en: 'It is a judgement that needs an explanation', da: 'Det er en vurdering, der kræver en forklaring' },
        { en: 'It is an objective measurement of the interface', da: 'Det er en objektiv måling af grænsefladen' },
        { en: 'It is fixed in advance by the heuristic that was violated', da: 'Det er fastlagt på forhånd af den heuristik, der blev brudt' },
        { en: 'It is invalid unless several reviewers gave the same number', da: 'Det er ugyldigt, medmindre flere anmeldere gav samme tal' },
      ],
      answer: 0,
      explanation: {
        en: 'A severity number is a judgement, not an objective measurement by itself, so the reasoning must accompany it. The same principle can produce problems of very different severity.',
        da: 'Et alvorlighedstal er en vurdering, ikke i sig selv en objektiv måling, så begrundelsen skal følge med. Det samme princip kan give problemer af meget forskellig alvorlighed.',
      },
    }),
    b.matrix({
      slug: 'severity-factors',
      section: 'Severity',
      prompt: {
        en: 'Can each factor reasonably raise or lower the severity of a problem?',
        da: 'Kan hver faktor med rimelighed hæve eller sænke alvorlighedsgraden af et problem?',
      },
      rows: [
        [{ en: 'How often users run into the problem', da: 'Hvor ofte brugerne støder på problemet' }, 0],
        [{ en: 'How much the problem blocks what the user is doing', da: 'Hvor meget problemet blokerer det, brugeren er i gang med' }, 0],
        [{ en: 'Whether the user can recover from the problem', da: 'Om brugeren kan komme videre efter problemet' }, 0],
        [{ en: 'How expensive the problem is to fix in code', da: 'Hvor dyrt problemet er at rette i koden' }, 1],
      ],
      columns: [
        { en: 'Yes', da: 'Ja' },
        { en: 'No', da: 'Nej' },
      ],
      explanation: {
        en: 'Severity can consider frequency, impact and whether recovery is possible. The cost of a code fix is a project concern, not a usability effect, so it does not set the severity.',
        da: 'Alvorlighedsgraden kan tage højde for hyppighed, påvirkning og om brugeren kan komme videre. Udgiften til en koderettelse er et projekthensyn, ikke en brugbarhedsvirkning, så den fastlægger ikke alvorlighedsgraden.',
      },
    }),
    b.categorise({
      slug: 'cosmetic-or-blocking',
      section: 'Severity',
      prompt: {
        en: 'Sort each problem by whether it is cosmetic or prevents the user from completing the task.',
        da: 'Sortér hvert problem efter, om det er kosmetisk, eller om det forhindrer brugeren i at fuldføre opgaven.',
      },
      categories: [
        { en: 'Cosmetic inconsistency', da: 'Kosmetisk inkonsistens' },
        { en: 'Prevents task completion', da: 'Forhindrer fuldførelse af opgaven' },
      ],
      items: [
        [{ en: 'Two buttons use slightly different shades of blue', da: 'To knapper bruger lidt forskellige blåtoner' }, 0],
        [{ en: 'A heading is 2 px from its intended margin', da: 'En overskrift afviger 2 px fra den tilsigtede margen' }, 0],
        [{ en: 'One page capitalises every word in a label, another only the first word', da: 'Én side skriver hvert ord i en etiket med stort begyndelsesbogstav, en anden kun det første ord' }, 0],
        [{ en: 'The submit button does nothing, so the order cannot be placed', da: 'Indsend-knappen gør ingenting, så ordren kan ikke afgives' }, 1],
        [{ en: 'An error dialog has no close button and traps the user', da: 'En fejldialog har ingen lukkeknap og fanger brugeren' }, 1],
        [{ en: 'The date picker rejects every date, so the form cannot be submitted', da: 'Datovælgeren afviser alle datoer, så formularen ikke kan indsendes' }, 1],
      ],
      explanation: {
        en: 'Cosmetic problems annoy but leave the task possible, while blocking problems stop the user from finishing. The distinction is a central input to severity, not just a matter of taste.',
        da: 'Kosmetiske problemer irriterer, men lader opgaven være mulig, mens blokerende problemer stopper brugeren i at blive færdig. Forskellen er et centralt input til alvorlighedsgraden, ikke bare et spørgsmål om smag.',
      },
    }),

    // Evaluation versus User Testing
    b.single({
      slug: 'expert-review-strength',
      section: 'Evaluation versus User Testing',
      prompt: {
        en: 'A team has one day before release and no users available. What is the main strength of an expert heuristic evaluation in that situation?',
        da: 'Et team har én dag til udgivelse og ingen brugere til rådighed. Hvad er den største styrke ved en ekspertheuristisk evaluering i den situation?',
      },
      options: [
        { en: 'It can identify plausible problems quickly', da: 'Den kan hurtigt finde sandsynlige problemer' },
        { en: 'It proves that the interface is usable', da: 'Den beviser, at grænsefladen er brugbar' },
        { en: 'It replaces the need for user testing', da: 'Den erstatter behovet for brugertest' },
        { en: 'It measures exactly how long users take to finish', da: 'Den måler præcist, hvor lang tid brugerne er om at blive færdige' },
      ],
      answer: 0,
      explanation: {
        en: 'An expert can review the interface against established heuristics and identify plausible problems quickly without waiting for users. It does not prove usability, replace user testing or measure task time, so those claims are too strong for a one-day review.',
        da: 'En ekspert kan gennemgå grænsefladen ud fra etablerede heuristikker og hurtigt finde sandsynlige problemer uden at vente på brugere. Den beviser ikke brugbarhed, erstatter ikke brugertest og måler ikke opgavetid, så de påstande er for stærke til en gennemgang på én dag.',
      },
    }),
    b.matrix({
      slug: 'review-vs-testing-facts',
      section: 'Evaluation versus User Testing',
      prompt: {
        en: 'Is each statement about heuristic evaluation and user testing true or false?',
        da: 'Er hvert udsagn om heuristisk evaluering og brugertest sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A heuristic evaluation is based on established usability principles.', da: 'En heuristisk evaluering bygger på etablerede brugbarhedsprincipper.' },
          0,
        ],
        [
          { en: 'Agreement with a heuristic proves that the interface is usable.', da: 'Overensstemmelse med en heuristik beviser, at grænsefladen er brugbar.' },
          1,
        ],
        [
          { en: 'User testing can reveal expectations the evaluator did not anticipate.', da: 'Brugertest kan afsløre forventninger, som evaluatoren ikke forudså.' },
          0,
        ],
        [
          { en: 'Expert review and user testing uncover different kinds of problems.', da: 'Ekspertgennemgang og brugertest afdækker forskellige slags problemer.' },
          0,
        ],
      ],
      explanation: {
        en: 'Heuristic evaluation checks the interface against principles instead of observing users, and it can find plausible problems quickly. It cannot prove usability, and user testing adds what real users expect and where they get stuck, so the two methods complement each other.',
        da: 'Heuristisk evaluering holder grænsefladen op imod principper i stedet for at observere brugere, og den kan hurtigt finde sandsynlige problemer. Den kan ikke bevise brugbarhed, og brugertest tilføjer, hvad rigtige brugere forventer, og hvor de går i stå, så de to metoder supplerer hinanden.',
      },
    }),
    b.single({
      slug: 'disagreement-needs-context',
      section: 'Evaluation versus User Testing',
      prompt: {
        en: 'An evaluator flags a design because it breaks a convention. User testing then shows that people understand it easily and expect it. What is the right conclusion?',
        da: 'En evaluator markerer et design, fordi det bryder en konvention. En brugertest viser derefter, at folk let forstår det og forventer det. Hvad er den rigtige konklusion?',
      },
      options: [
        { en: 'Consider the context; disagreement with a heuristic is not automatic rejection', da: 'Overvej konteksten; uenighed med en heuristik er ikke automatisk afvisning' },
        { en: 'The finding must be fixed anyway, because a heuristic was broken', da: 'Fundet skal rettes alligevel, fordi en heuristik blev brudt' },
        { en: 'The user test is invalid because it disagrees with the heuristic', da: 'Brugertesten er ugyldig, fordi den er uenig med heuristikken' },
        { en: 'The heuristic should be removed from the method', da: 'Heuristikken bør fjernes fra metoden' },
      ],
      answer: 0,
      explanation: {
        en: 'Disagreement with a heuristic needs context rather than automatic rejection. Evidence that users cope well can justify breaking a convention for a good reason.',
        da: 'Uenighed med en heuristik kræver kontekst i stedet for automatisk afvisning. Dokumentation for, at brugerne klarer sig godt, kan retfærdiggøre en bevidst konventionsbrydning.',
      },
    }),
    b.categorise({
      slug: 'expert-review-or-user-test',
      section: 'Evaluation versus User Testing',
      prompt: {
        en: 'Sort each activity by whether it belongs to an expert heuristic evaluation or to testing with actual users.',
        da: 'Sortér hver aktivitet efter, om den hører til en eksperts heuristiske evaluering eller til test med rigtige brugere.',
      },
      categories: [
        { en: 'Expert heuristic evaluation', da: 'Eksperternes heuristiske evaluering' },
        { en: 'Testing with actual users', da: 'Test med rigtige brugere' },
      ],
      items: [
        [{ en: 'Inspect a flow without any users present', da: 'Gennemgå et forløb uden brugere til stede' }, 0],
        [{ en: 'Check each screen against Nielsen’s ten heuristics', da: 'Gennemgå hvert skærmbillede ud fra Nielsens ti heuristikker' }, 0],
        [{ en: 'Decide which findings are plausible enough to report', da: 'Afgøre hvilke fund der er sandsynlige nok til at rapportere' }, 0],
        [{ en: 'Watch a first-time visitor try to sign up', da: 'Se en førstegangsbesøgende forsøge at tilmelde sig' }, 1],
        [{ en: 'Hear a user say they expected the link somewhere else', da: 'Høre en bruger sige, at de forventede linket et andet sted' }, 1],
        [{ en: 'Observe where users actually get stuck', da: 'Observere hvor brugerne faktisk går i stå' }, 1],
      ],
      explanation: {
        en: 'An expert can inspect a design against principles before users see it, while user testing contributes observed behaviour and expectations. Neither replaces the other.',
        da: 'En ekspert kan gennemgå et design ud fra principper, før brugerne ser det, mens brugertesten bidrager med observeret adfærd og forventninger. Ingen af dem erstatter den anden.',
      },
    }),
  ],
};
