import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.18-ux-and-ui';
const b = poolBuilder('web1', noteId, ['web1.web-design-ux']);

export const pool: NotePool = {
  noteId,
  questions: [
    // User Needs and Research
    b.categorise({
      slug: 'ux-or-ui-decision',
      section: 'User Needs and Research',
      prompt: {
        en: 'Sort each decision as a UX concern or a UI concern.',
        da: 'Sortér hver beslutning som et UX-anliggende eller et UI-anliggende.',
      },
      categories: [
        { en: 'UX: the task and the information', da: 'UX: opgaven og informationen' },
        { en: 'UI: controls and presentation', da: 'UI: kontroller og præsentation' },
      ],
      items: [
        [
          { en: 'Which information the account form needs', da: 'Hvilke oplysninger kontoformularen har brug for' },
          0,
        ],
        [
          { en: 'When each piece of information is requested', da: 'Hvornår hver oplysning bliver bedt om' },
          0,
        ],
        [
          { en: 'How labels and error messages are displayed', da: 'Hvordan labels og fejlmeddelelser vises' },
          1,
        ],
        [
          { en: 'How the fields and the submit button are laid out', da: 'Hvordan felterne og indsend-knappen er placeret' },
          1,
        ],
        [
          {
            en: 'Running interviews to learn how customers register today',
            da: 'At lave interviews for at lære, hvordan kunder registrerer sig i dag',
          },
          0,
        ],
        [
          { en: 'Choosing the colour of the submit button', da: 'At vælge farven på indsend-knappen' },
          1,
        ],
      ],
      explanation: {
        en: 'UX is about the task and the information it needs; UI is about the controls and how they are presented. Research belongs to the UX side.',
        da: 'UX handler om opgaven og de oplysninger, den kræver; UI handler om kontrollerne og deres præsentation. Brugerundersøgelser hører til UX-siden.',
      },
    }),
    b.single({
      slug: 'polished-but-confusing-question',
      section: 'User Needs and Research',
      prompt: {
        en: 'An account form looks polished: aligned fields, consistent colours and a modern button. Testers still cannot tell whether the same field asks for a phone number or an email address. What does this show?',
        da: 'En kontoformular ser poleret ud: justerede felter, ens farver og en moderne knap. Testpersonerne kan stadig ikke se, om det samme felt spørger efter et telefonnummer eller en e-mailadresse. Hvad viser det?',
      },
      options: [
        {
          en: 'The interface looks clear, but the user experience asks a confusing question.',
          da: 'Grænsefladen ser klar ud, men brugeroplevelsen stiller et forvirrende spørgsmål.',
        },
        {
          en: 'The UI is broken because the colours are not consistent enough.',
          da: 'UI’et er i stykker, fordi farverne ikke er ens nok.',
        },
        {
          en: 'The form needs more decoration to make the field clear.',
          da: 'Formularen har brug for mere dekoration for at gøre feltet tydeligt.',
        },
        {
          en: 'The problem is performance, not design.',
          da: 'Problemet er ydeevne, ikke design.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A clear-looking form can still ask a confusing question. Visual polish does not fix unclear information or an unclear task.',
        da: 'En formular kan se klar ud og alligevel stille et forvirrende spørgsmål. Visuel polering løser ikke uklar information eller en uklar opgave.',
      },
    }),
    b.single({
      slug: 'sensible-order-hard-to-see',
      section: 'User Needs and Research',
      prompt: {
        en: 'An account form asks only for the necessary information in a sensible order, but its labels are small and grey on white, and the error text is easy to miss. What is the main problem?',
        da: 'En kontoformular beder kun om de nødvendige oplysninger i en fornuftig rækkefølge, men labels er små og grå på hvid, og fejlteksten er let at overse. Hvad er hovedproblemet?',
      },
      options: [
        {
          en: 'The presentation in the UI makes the form difficult to use.',
          da: 'Præsentationen i UI’et gør formularen svær at bruge.',
        },
        {
          en: 'The UX sequence is wrong because the form asks too early.',
          da: 'UX-rækkefølgen er forkert, fordi formularen spørger for tidligt.',
        },
        {
          en: 'The team has done too much user research.',
          da: 'Teamet har lavet for meget brugerresearch.',
        },
        {
          en: 'The business model is missing a payment solution.',
          da: 'Forretningsmodellen mangler en betalingsløsning.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The flow and requested information are sensible. Hard-to-see labels and errors are a UI presentation problem that harms the user experience.',
        da: 'Forløbet og de efterspurgte oplysninger er fornuftige. Labels og fejlbeskeder, der er svære at se, er et problem i brugerfladen og gør brugeroplevelsen dårligere.',
      },
    }),
    b.single({
      slug: 'choose-observation',
      section: 'User Needs and Research',
      prompt: {
        en: 'A team wants to see exactly how clerks move between screens and where they get stuck during a real shift. Which research method fits best?',
        da: 'Et team vil se præcis, hvordan ekspedienter bevæger sig mellem skærme, og hvor de går i stå i en rigtig vagt. Hvilken undersøgelsesmetode passer bedst?',
      },
      options: [
        { en: 'Observation in the workplace', da: 'Observation på arbejdspladsen' },
        {
          en: 'A large survey about colour preferences',
          da: 'En stor spørgeskemaundersøgelse om farvepræferencer',
        },
        { en: 'A persona workshop without users', da: 'En personaworkshop uden brugere' },
        { en: 'Reading the company brand guide', da: 'At læse virksomhedens brandguide' },
      ],
      answer: 0,
      explanation: {
        en: 'Observation shows how people actually work and where they struggle. A survey can reveal opinions, but it does not show the steps of a real shift.',
        da: 'Observation viser, hvordan folk faktisk arbejder, og hvor de har svært ved det. En spørgeskemaundersøgelse kan vise holdninger, men ikke trinnene i en rigtig vagt.',
      },
    }),
    b.single({
      slug: 'choose-survey',
      section: 'User Needs and Research',
      prompt: {
        en: 'A team needs short answers from hundreds of customers across the country about how often they abandon the registration form. Which research method fits best?',
        da: 'Et team har brug for korte svar fra hundredvis af kunder i hele landet om, hvor ofte de forlader registreringsformularen. Hvilken undersøgelsesmetode passer bedst?',
      },
      options: [
        { en: 'Observation of one customer', da: 'Observation af én kunde' },
        { en: 'A persona workshop without users', da: 'En personaworkshop uden brugere' },
        { en: 'Reading the company brand guide', da: 'At læse virksomhedens brandguide' },
        { en: 'A survey', da: 'En spørgeskemaundersøgelse' },
      ],
      answer: 3,
      explanation: {
        en: 'A survey can collect short answers from many people across a wide area. Observation gives depth but cannot practically cover hundreds of customers in different places.',
        da: 'En spørgeskemaundersøgelse kan indsamle korte svar fra mange mennesker over et stort område. Observation giver dybde, men kan ikke praktisk dække hundredvis af kunder på forskellige steder.',
      },
    }),
    b.single({
      slug: 'persona-source',
      section: 'User Needs and Research',
      prompt: {
        en: 'A team writes a persona from the designer\'s idea of a typical customer and adds a random name and photo. What should the persona be based on instead?',
        da: 'Et team skriver en persona ud fra designerens forestilling om en typisk kunde og tilføjer et tilfældigt navn og foto. Hvad skal personaen i stedet bygge på?',
      },
      options: [
        {
          en: 'The designer’s idea of a typical customer',
          da: 'Designerens forestilling om en typisk kunde',
        },
        {
          en: 'The competitor’s marketing material',
          da: 'Konkurrentens markedsføringsmateriale',
        },
        { en: 'Research with the relevant user group', da: 'Research med den relevante brugergruppe' },
        { en: 'A random name and photo', da: 'Et tilfældigt navn og foto' },
      ],
      answer: 2,
      explanation: {
        en: 'A persona summarises a relevant user group and should reflect research with that group rather than an invented stereotype or decorative details.',
        da: 'En persona opsummerer en relevant brugergruppe og skal afspejle research med den gruppe frem for en opfundet stereotype eller dekorative detaljer.',
      },
    }),
    b.single({
      slug: 'implication-from-need-and-constraint',
      section: 'User Needs and Research',
      prompt: {
        en: 'User research says: need — create an account quickly on a phone; constraint — small screen and interrupted attention. Which design implication follows?',
        da: 'En brugerundersøgelse siger: behov — opret en konto hurtigt på en telefon; begrænsning — lille skærm og afbrudt opmærksomhed. Hvilken designkonsekvens følger af det?',
      },
      options: [
        {
          en: 'A long form with many optional fields to fill in later',
          da: 'En lang formular med mange valgfrie felter, der kan udfyldes senere',
        },
        {
          en: 'A short form with clear labels and recoverable errors',
          da: 'En kort formular med tydelige labels og fejl, der kan rettes',
        },
        {
          en: 'Small grey labels so the form stays compact',
          da: 'Små grå labels, så formularen forbliver kompakt',
        },
        {
          en: 'Error messages collected far below the submit button',
          da: 'Fejlmeddelelser samlet langt under indsend-knappen',
        },
      ],
      answer: 1,
      explanation: {
        en: 'A short form fits a small screen and interrupted attention, and clear labels with recoverable errors support quick completion. The other choices work against the need and the constraint.',
        da: 'En kort formular passer til en lille skærm og afbrudt opmærksomhed, og tydelige labels med fejl, der kan rettes, understøtter en hurtig gennemførelse. De andre valg virker imod behovet og begrænsningen.',
      },
    }),
    b.matrix({
      slug: 'research-and-persona-claims',
      section: 'User Needs and Research',
      prompt: {
        en: 'Are these statements about user research and personas true or false?',
        da: 'Er hvert udsagn om brugerresearch og personaer sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Interviews can show what people need and how they currently work.',
            da: 'Interviews kan vise, hvad folk har brug for, og hvordan de arbejder i dag.',
          },
          0,
        ],
        [
          {
            en: 'A persona should reflect research rather than an invented stereotype.',
            da: 'En persona skal afspejle research frem for en opfundet stereotype.',
          },
          0,
        ],
        [
          { en: 'A persona describes every individual user in detail.', da: 'En persona beskriver hver enkelt bruger i detaljer.' },
          1,
        ],
        [
          {
            en: 'Observation is only useful after the interface is finished.',
            da: 'Observation er kun nyttig, efter grænsefladen er færdig.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Interviews, observation and surveys help establish needs and current work. A persona summarises a relevant group; it is not a detailed portrait of every user, and research can happen before the interface exists.',
        da: 'Interviews, observation og spørgeskemaer hjælper med at fastslå behov og nuværende arbejde. En persona opsummerer en relevant gruppe; den er ikke et detaljeret portræt af hver bruger, og research kan ske før grænsefladen findes.',
      },
    }),

    // Usability
    b.match({
      slug: 'usability-aspects',
      section: 'Usability',
      prompt: {
        en: 'Match each usability aspect with what it supports.',
        da: 'Match hvert usability-aspekt med det, det understøtter.',
      },
      pairs: [
        [
          { en: 'Effectiveness', da: 'Effectiveness' },
          { en: 'Users can complete the task.', da: 'Brugerne kan gennemføre opgaven.' },
        ],
        [
          { en: 'Efficiency', da: 'Efficiency' },
          {
            en: 'The task does not require unnecessary effort.',
            da: 'Opgaven kræver ikke unødig indsats.',
          },
        ],
        [
          { en: 'Learnability', da: 'Learnability' },
          {
            en: 'The interface is understandable when first encountered.',
            da: 'Grænsefladen kan forstås, første gang man møder den.',
          },
        ],
        [
          { en: 'Recovery', da: 'Recovery' },
          {
            en: 'A mistake can be recognised and corrected.',
            da: 'En fejl kan opdages og rettes.',
          },
        ],
        [
          { en: 'Satisfaction', da: 'Satisfaction' },
          { en: 'The experience is acceptable to the user.', da: 'Oplevelsen er acceptabel for brugeren.' },
        ],
      ],
      explanation: {
        en: 'The five aspects cover completing the task, doing it without waste, understanding it at first, recovering from mistakes, and finding the experience acceptable.',
        da: 'De fem aspekter dækker at gennemføre opgaven, at gøre det uden spild, at forstå den med det samme, at komme sig over fejl og at finde oplevelsen acceptabel.',
      },
    }),
    b.single({
      slug: 'efficiency-scenario',
      section: 'Usability',
      prompt: {
        en: 'A checkout works and every order succeeds, but staff must open six screens and retype the same address twice. Which usability aspect is weakest?',
        da: 'En kasse fungerer, og alle ordrer går igennem, men personalet skal åbne seks skærme og skrive den samme adresse to gange. Hvilket usability-aspekt er svagest?',
      },
      options: [
        { en: 'Effectiveness', da: 'Effectiveness' },
        { en: 'Learnability', da: 'Learnability' },
        { en: 'Efficiency', da: 'Efficiency' },
        { en: 'Satisfaction', da: 'Satisfaction' },
      ],
      answer: 2,
      explanation: {
        en: 'The task is completed, so effectiveness is present. Six screens and repeated typing are unnecessary effort, which is an efficiency problem.',
        da: 'Opgaven bliver gennemført, så effectiveness er til stede. Seks skærme og gentaget indtastning er unødig indsats, hvilket er et efficiency-problem.',
      },
    }),
    b.single({
      slug: 'recovery-scenario',
      section: 'Usability',
      prompt: {
        en: 'A user submits a date in the wrong format. The page reloads empty and only says “Invalid input” at the top. Which usability aspect suffers most?',
        da: 'En bruger indsender en dato i et forkert format. Siden genindlæses tom, og der står kun “Ugyldigt input” øverst. Hvilket usability-aspekt lider mest?',
      },
      options: [
        { en: 'Recovery', da: 'Recovery' },
        { en: 'Effectiveness', da: 'Effectiveness' },
        { en: 'Learnability', da: 'Learnability' },
        { en: 'Satisfaction', da: 'Satisfaction' },
      ],
      answer: 0,
      explanation: {
        en: 'The user cannot see which field caused the problem, and the cleared form makes the mistake hard to correct. Recovery means a mistake can be recognised and corrected.',
        da: 'Brugeren kan ikke se, hvilket felt der skabte problemet, og den tømte formular gør fejlen svær at rette. Recovery betyder, at en fejl kan opdages og rettes.',
      },
    }),
    b.single({
      slug: 'learnability-scenario',
      section: 'Usability',
      prompt: {
        en: 'A first-time visitor cannot tell what the icons in a toolbar do, and there are no labels or tooltips. Which usability aspect is weakest?',
        da: 'En førstegangsbesøgende kan ikke se, hvad ikonerne i en værktøjslinje gør, og der er ingen labels eller værktøjstip. Hvilket usability-aspekt er svagest?',
      },
      options: [
        { en: 'Learnability', da: 'Learnability' },
        { en: 'Efficiency', da: 'Efficiency' },
        { en: 'Recovery', da: 'Recovery' },
        { en: 'Satisfaction', da: 'Satisfaction' },
      ],
      answer: 0,
      explanation: {
        en: 'Learnability is about understanding the interface when first encountered. Unlabelled icons force the visitor to guess.',
        da: 'Learnability handler om at forstå grænsefladen, første gang man møder den. Ikoner uden labels tvinger den besøgende til at gætte.',
      },
    }),
    // Retired: pure definition duplicates usability-aspects and efficiency-scenario.
    { ...b.single({
      slug: 'effectiveness-definition',
      section: 'Usability',
      prompt: {
        en: 'Which statement describes effectiveness?',
        da: 'Hvilket udsagn beskriver effectiveness?',
      },
      options: [
        { en: 'Users can complete the task.', da: 'Brugerne kan gennemføre opgaven.' },
        {
          en: 'Users complete the task with as little effort as possible.',
          da: 'Brugerne gennemfører opgaven med mindst mulig indsats.',
        },
        { en: 'Users like the colours of the interface.', da: 'Brugerne kan lide grænsefladens farver.' },
        { en: 'Users can undo a mistake.', da: 'Brugerne kan fortryde en fejl.' },
      ],
      answer: 0,
      explanation: {
        en: 'Effectiveness is whether the task can be completed. Minimal effort is efficiency, a pleasant experience is satisfaction and undoing mistakes belongs to recovery.',
        da: 'Effectiveness handler om, hvorvidt opgaven kan gennemføres. Minimal indsats er efficiency, en behagelig oplevelse er satisfaction, og fortrydelse af fejl hører til recovery.',
      },
    }), retired: true },

    // Mental Models and Affordances
    b.single({
      slug: 'logo-home-convention',
      section: 'Mental Models and Affordances',
      prompt: {
        en: 'Many websites make the logo in the header link to the home page. Why does this help users?',
        da: 'Mange websteder lader logoet i headeren linke til forsiden. Hvorfor hjælper det brugerne?',
      },
      options: [
        {
          en: 'They can reuse an existing mental model instead of learning a new convention.',
          da: 'De kan genbruge en eksisterende mental model i stedet for at lære en ny konvention.',
        },
        {
          en: 'It proves that the page is accessible.',
          da: 'Det beviser, at siden er tilgængelig.',
        },
        {
          en: 'It makes the server respond faster.',
          da: 'Det gør serverens svartid kortere.',
        },
        {
          en: 'It removes the need for navigation.',
          da: 'Det fjerner behovet for navigation.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A familiar convention lets people reuse their expectation of how sites work. That expectation is their mental model.',
        da: 'En velkendt konvention lader folk genbruge deres forventning om, hvordan websteder virker. Den forventning er deres mental model.',
      },
    }),
    b.single({
      slug: 'affordance-and-signifier',
      section: 'Mental Models and Affordances',
      prompt: {
        en: 'A button can be pressed, and its raised shape and label make that action visible. Which pairing is correct?',
        da: 'En knap kan trykkes på, og dens hævede form og tekst gør handlingen synlig. Hvilken kobling er rigtig?',
      },
      options: [
        {
          en: 'Being pressable is the signifier; the raised appearance is the affordance.',
          da: 'At kunne trykke er signifier; den hævede form er affordance.',
        },
        {
          en: 'Both are mental models.',
          da: 'Begge er mentale modeller.',
        },
        {
          en: 'Being pressable is the affordance; the raised appearance is the signifier.',
          da: 'At kunne trykke er affordance; den hævede form er signifier.',
        },
        {
          en: 'Both are usability measurements.',
          da: 'Begge er målinger af usability.',
        },
      ],
      answer: 2,
      explanation: {
        en: 'An affordance is an available action, so pressing the button is the affordance. A signifier communicates that the action exists, and the raised shape does that.',
        da: 'En affordance er en handling, der er mulig, så det at trykke på knappen er affordance. En signifier fortæller, at handlingen findes, og det gør den hævede form.',
      },
    }),
    // Retired: duplicates logo-home-convention and affordance-and-signifier.
    { ...b.matrix({
      slug: 'mental-model-claims',
      section: 'Mental Models and Affordances',
      prompt: {
        en: 'Are these statements about mental models, affordances and signifiers true or false?',
        da: 'Er hvert udsagn om mentale modeller, affordances og signifiers sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A mental model is a person’s expectation of how something works.',
            da: 'En mental model er en persons forventning om, hvordan noget virker.',
          },
          0,
        ],
        [
          {
            en: 'Familiar conventions let people reuse existing knowledge.',
            da: 'Velkendte konventioner lader folk genbruge eksisterende viden.',
          },
          0,
        ],
        [
          { en: 'An affordance is an action that is available.', da: 'En affordance er en handling, der er mulig.' },
          0,
        ],
        [
          {
            en: 'A signifier hides which actions are possible.',
            da: 'En signifier skjuler, hvilke handlinger der er mulige.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Mental models are expectations built from experience; conventions let people reuse them. An affordance is an available action, while a signifier communicates that action rather than hiding it.',
        da: 'Mentale modeller er forventninger bygget på erfaring; konventioner lader folk genbruge dem. En affordance er en mulig handling, mens en signifier fortæller om handlingen i stedet for at skjule den.',
      },
    }), retired: true },

    // Improving a Form
    b.single({
      slug: 'error-beside-field',
      section: 'Improving a Form',
      prompt: {
        en: 'A form shows one vague error message at the top after a failed submission. Which change most directly makes the mistake recognisable and correctable?',
        da: 'En formular viser en vag fejlmeddelelse øverst, når en indsendelse fejler. Hvilken ændring gør fejlen lettest at opdage og rette?',
      },
      options: [
        {
          en: 'Move the message farther away so it does not distract.',
          da: 'Flyt meddelelsen længere væk, så den ikke forstyrrer.',
        },
        {
          en: 'Show a useful error message beside the field that caused it.',
          da: 'Vis en brugbar fejlmeddelelse ved det felt, der er årsag til fejlen.',
        },
        {
          en: 'Remove the field label to make the form shorter.',
          da: 'Fjern feltets label for at gøre formularen kortere.',
        },
        {
          en: 'Disable the submit button permanently.',
          da: 'Deaktivér indsend-knappen permanent.',
        },
      ],
      answer: 1,
      explanation: {
        en: 'A useful error beside the field connects the message to the mistake, so the user can recognise and correct it. A distant or vague message does not support recovery.',
        da: 'En brugbar fejl ved feltet forbinder meddelelsen med fejlen, så brugeren kan opdage og rette den. En fjern eller vag meddelelse understøtter ikke recovery.',
      },
    }),
    b.multi({
      slug: 'reduce-uncertainty',
      section: 'Improving a Form',
      prompt: {
        en: 'Which changes reduce uncertainty in an account form? Select all that apply.',
        da: 'Hvilke ændringer reducerer usikkerhed i en kontoformular? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Hide all labels to make the form shorter.',
          da: 'Skjul alle labels for at gøre formularen kortere.',
        },
        { en: 'Ask only for the necessary information.', da: 'Spørg kun om de nødvendige oplysninger.' },
        {
          en: 'Add decorative background images with no meaning.',
          da: 'Tilføj dekorative baggrundsbilleder uden betydning.',
        },
        {
          en: 'Give the action a clear label, such as “Create account”.',
          da: 'Giv handlingen en tydelig tekst, for eksempel “Opret konto”.',
        },
        {
          en: 'Show a useful error message beside the field.',
          da: 'Vis en brugbar fejlmeddelelse ved feltet.',
        },
      ],
      answers: [1, 3, 4],
      explanation: {
        en: 'The improved form removes unnecessary fields, states the action clearly and places useful errors beside the field. Decoration does not reduce uncertainty, and hidden labels make it worse.',
        da: 'Den forbedrede formular fjerner unødvendige felter, angiver handlingen tydeligt og placerer brugbare fejl ved feltet. Dekoration reducerer ikke usikkerhed, og skjulte labels gør det værre.',
      },
    }),
    b.single({
      slug: 'prototype-purpose',
      section: 'Improving a Form',
      prompt: {
        en: 'Why make a prototype of a form flow before the finished implementation exists?',
        da: 'Hvorfor lave en prototype af et formularforløb, før den færdige implementering findes?',
      },
      options: [
        {
          en: 'The flow can be tested with users while changes are still cheap.',
          da: 'Forløbet kan testes med brugere, mens ændringer stadig er billige.',
        },
        {
          en: 'It proves that the final code is free of bugs.',
          da: 'Det beviser, at den endelige kode er fejlfri.',
        },
        {
          en: 'It removes the need for user research.',
          da: 'Det fjerner behovet for brugerresearch.',
        },
        {
          en: 'It makes the page load faster.',
          da: 'Det gør siden hurtigere at indlæse.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A prototype makes the flow testable before the finished implementation exists, so problems can be found while changing them is still inexpensive.',
        da: 'En prototype gør forløbet testbart, før den færdige implementering findes, så problemer kan findes, mens det stadig er billigt at ændre dem.',
      },
    }),

    // Measuring an Improvement
    b.single({
      slug: 'daily-contribution',
      section: 'Measuring an Improvement',
      prompt: {
        en: 'A change produces five additional successful purchases per day. Each purchase contributes 40 kr. What is the daily contribution?',
        da: 'En ændring giver fem ekstra gennemførte køb om dagen. Hvert køb bidrager med 40 kr. Hvad er det samlede bidrag pr. dag?',
      },
      options: [
        { en: '100 kr.', da: '100 kr.' },
        { en: '200 kr.', da: '200 kr.' },
        { en: '45 kr.', da: '45 kr.' },
        { en: '4,000 kr.', da: '4.000 kr.' },
      ],
      answer: 1,
      explanation: {
        en: 'Five purchases at 40 kr. each give 5 × 40 kr. = 200 kr. per day.',
        da: 'Fem køb til 40 kr. giver 5 × 40 kr. = 200 kr. om dagen.',
      },
    }),
    b.single({
      slug: 'simplified-payback',
      section: 'Measuring an Improvement',
      prompt: {
        en: 'A change costs 4,000 kr. and adds 200 kr. per day under the stated assumptions. What is the simplified payback time?',
        da: 'En ændring koster 4.000 kr. og giver 200 kr. om dagen under de angivne antagelser. Hvad er den forenklede tilbagebetalingstid?',
      },
      options: [
        { en: '20 days', da: '20 dage' },
        { en: '5 days', da: '5 dage' },
        { en: '40 days', da: '40 dage' },
        { en: '4,000 days', da: '4.000 dage' },
      ],
      answer: 0,
      explanation: {
        en: '4,000 kr. divided by 200 kr. per day is 20 days. This is a simplified payback under the assumptions, not proof that the change helps.',
        da: '4.000 kr. divideret med 200 kr. om dagen er 20 dage. Det er en forenklet tilbagebetaling under antagelserne, ikke et bevis for at ændringen hjælper.',
      },
    }),
    b.multi({
      slug: 'measurements-that-matter',
      section: 'Measuring an Improvement',
      prompt: {
        en: 'Which measurements help establish whether the form change actually helps? Select all that apply.',
        da: 'Hvilke målinger hjælper med at afgøre, om formularændringen faktisk hjælper? Vælg alle, der passer.',
      },
      options: [
        { en: 'The age of the CSS file', da: 'Alder på CSS-filen' },
        { en: 'The number of errors', da: 'Antallet af fejl' },
        { en: 'The number of decorative images', da: 'Antallet af dekorative billeder' },
        {
          en: 'The share of users who abandon the form',
          da: 'Andelen af brugere, der forlader formularen uden at gennemføre',
        },
        { en: 'The share of tasks that are completed', da: 'Andelen af opgaver, der bliver gennemført' },
      ],
      answers: [1, 3, 4],
      explanation: {
        en: 'Completion, errors and abandonment show whether the change helps users finish. Decorative images and the age of the CSS file say nothing about that.',
        da: 'Gennemførelse, fejl og frafald viser, om ændringen hjælper brugerne med at gennemføre. Dekorative billeder og CSS-filens alder siger intet om det.',
      },
    }),
    // Retired: T/F summary repeats daily-contribution, simplified-payback and measurements-that-matter.
    { ...b.matrix({
      slug: 'measurement-claims',
      section: 'Measuring an Improvement',
      prompt: {
        en: 'Are these statements about measuring an improvement true or false?',
        da: 'Er hvert udsagn om måling af en forbedring sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'The payback estimate depends on assumptions about the contribution per purchase.',
            da: 'Tilbagebetalingsestimatet afhænger af antagelser om bidraget pr. køb.',
          },
          0,
        ],
        [
          {
            en: 'A 4,000 kr. change with 200 kr. per day pays back in 20 days.',
            da: 'En ændring til 4.000 kr. med 200 kr. om dagen er tilbagebetalt på 20 dage.',
          },
          0,
        ],
        [
          {
            en: 'The calculation alone proves that users complete the task more often.',
            da: 'Beregningen alene beviser, at brugerne oftere gennemfører opgaven.',
          },
          1,
        ],
        [
          {
            en: 'Completion, errors and abandonment are relevant measurements.',
            da: 'Gennemførelse, fejl og frafald er relevante målinger.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'The payback is a simplified estimate built on assumptions. Only measurements of completion, errors and abandonment show whether the change actually helps.',
        da: 'Tilbagebetalingen er et forenklet estimat bygget på antagelser. Kun målinger af gennemførelse, fejl og frafald viser, om ændringen faktisk hjælper.',
      },
    }), retired: true },
  ],
};
