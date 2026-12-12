import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });
const noteId = 'web.css.25-usability-testing';
const b = poolBuilder('web1', noteId, ['web1.web-design-ux']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Participant, Task, and Facilitator
    b.match({
      slug: 'roles-match',
      section: 'Participant, Task, and Facilitator',
      prompt: {
        en: 'Match each role in a usability test to its job.',
        da: 'Kobl hver rolle i en brugervenlighedstest til dens opgave.',
      },
      pairs: [
        [{ en: 'The participant', da: 'Deltageren' }, { en: 'Attempts a realistic task', da: 'Forsøger at løse en realistisk opgave' }],
        [{ en: 'The task', da: 'Opgaven' }, { en: 'States a goal without explaining how to reach it', da: 'Formulerer et mål uden at forklare, hvordan man når det' }],
        [{ en: 'The facilitator', da: 'Facilitatoren' }, { en: 'Introduces the task and observes without steering', da: 'Introducerer opgaven og observerer uden at styre deltageren' }],
      ],
      explanation: {
        en: 'Three roles: the participant attempts the task, the task expresses a goal, and the facilitator introduces it and observes without steering.',
        da: 'Tre roller: deltageren forsøger at løse opgaven, opgaven udtrykker et mål, og facilitatoren introducerer den og observerer uden at styre.',
      },
    }),
    b.single({
      slug: 'less-leading-task',
      section: 'Participant, Task, and Facilitator',
      prompt: {
        en: 'A team prepares a usability test of a webshop. Which task wording is better?',
        da: 'Et team forbereder en brugervenlighedstest af en webshop. Hvilken opgaveformulering er bedre?',
      },
      options: [
        { en: 'Find the delivery cost for an order.', da: 'Find leveringsprisen for en ordre.' },
        { en: 'Click the delivery link in the footer.', da: 'Klik på leveringslinket i sidefoden.' },
        { en: 'Open the Help page and read the shipping section.', da: 'Åbn hjælpesiden, og læs afsnittet om forsendelse.' },
        { en: 'Scroll to the bottom of the page first.', da: 'Rul først til bunden af siden.' },
      ],
      answer: 0,
      explanation: {
        en: '"Find the delivery cost" expresses the goal. The other wordings name the exact steps, so they lead the participant and hide how users would actually look for the information.',
        da: '"Find leveringsprisen" udtrykker målet. De andre formuleringer nævner de præcise trin og leder dermed deltageren, så man ikke ser, hvordan brugere faktisk ville finde oplysningerne.',
      },
    }),
    b.categorise({
      slug: 'task-wordings',
      section: 'Participant, Task, and Facilitator',
      prompt: {
        en: 'Sort each task wording: does it state a goal, or does it tell the user how to do it?',
        da: 'Sortér hver opgaveformulering: angiver den et mål, eller fortæller den brugeren, hvordan det skal gøres?',
      },
      categories: [
        { en: 'States the goal', da: 'Angiver målet' },
        { en: 'Tells the user how', da: 'Fortæller brugeren hvordan' },
      ],
      items: [
        [{ en: 'Find out whether the shop delivers to your address.', da: 'Find ud af, om butikken leverer til din adresse.' }, 0],
        [{ en: 'Click "Account" and then "Orders".', da: 'Klik på "Konto" og derefter "Ordrer".' }, 1],
        [{ en: 'Cancel your subscription before the next payment.', da: 'Opsig dit abonnement, før næste betaling.' }, 0],
        [{ en: 'Type your postcode into the search field.', da: 'Skriv dit postnummer i søgefeltet.' }, 1],
        [{ en: 'Book a table for four people.', da: 'Book et bord til fire personer.' }, 0],
        [{ en: 'Open the Settings menu and select Profile.', da: 'Åbn menuen Indstillinger, og vælg Profil.' }, 1],
      ],
      explanation: {
        en: 'A task expresses a goal without explaining how to reach it. Wordings that name the clicks or menus lead the participant.',
        da: 'En opgave udtrykker et mål uden at forklare, hvordan det nås. Formuleringer, der nævner klik eller menuer, leder deltageren.',
      },
    }),
    b.matrix({
      slug: 'role-claims',
      section: 'Participant, Task, and Facilitator',
      prompt: {
        en: 'Is each statement about a usability test true or false?',
        da: 'Er hvert udsagn om en brugervenlighedstest sandt eller falsk?',
      },
      rows: [
        [{ en: 'The facilitator explains how to complete the task.', da: 'Facilitatoren forklarer, hvordan opgaven løses.' }, 1],
        [{ en: 'The task expresses a goal without explaining how to reach it.', da: 'Opgaven udtrykker et mål uden at forklare, hvordan man når det.' }, 0],
        [{ en: 'The participant attempts a realistic task.', da: 'Deltageren forsøger at løse en realistisk opgave.' }, 0],
        [{ en: 'A facilitator should steer the participant back on track.', da: 'En facilitator bør styre deltageren tilbage på rette spor.' }, 1],
      ],
      explanation: {
        en: 'Participants attempt realistic tasks, tasks state goals, and facilitators introduce the task and observe without steering.',
        da: 'Deltagere prøver realistiske opgaver af, opgaver udtrykker mål, og facilitatorer introducerer opgaven og observerer uden at styre.',
      },
    }),
    b.single({
      slug: 'facilitator-steers',
      section: 'Participant, Task, and Facilitator',
      prompt: {
        en: 'During a test the participant hesitates at the checkout. The facilitator says: "Use the green button at the top." What is the problem?',
        da: 'Under en test tøver deltageren ved kassen. Facilitatoren siger: "Brug den grønne knap øverst." Hvad er problemet?',
      },
      options: [
        { en: 'It steers the participant, so the session no longer shows where users get lost.', da: 'Det styrer deltageren, så sessionen ikke længere viser, hvor brugere kommer i vanskeligheder.' },
        { en: 'Facilitators must stay completely silent for the whole session.', da: 'Facilitatorer skal være helt stille gennem hele sessionen.' },
        { en: 'The facilitator should instead demonstrate the task personally.', da: 'Facilitatoren burde i stedet demonstrere opgaven personligt.' },
        { en: 'Nothing, as long as the test finishes on time.', da: 'Ingenting, så længe testen blot bliver færdig til tiden.' },
      ],
      answer: 0,
      explanation: {
        en: 'The facilitator observes without steering. Total silence is not required — a moderated test allows neutral follow-up questions — but instructions like this hide exactly the problems the test should reveal.',
        da: 'Facilitatoren observerer uden at styre. Der kræves ikke total tavshed — en modereret test tillader neutrale opfølgende spørgsmål — men instruktioner som denne skjuler netop de problemer, testen skal afdække.',
      },
    }),

    // Think-Aloud
    b.single({
      slug: 'think-aloud-quote',
      section: 'Think-Aloud',
      prompt: {
        en: 'In a think-aloud test a participant says: "I expected this button to save my changes, but it opened another page." What does hearing this mainly help the team do?',
        da: 'I en think-aloud-test siger deltageren: "Jeg forventede, at denne knap ville gemme mine ændringer, men den åbnede en anden side." Hvad hjælper det især teamet med?',
      },
      options: [
        { en: 'Distinguish an accidental click from a misunderstanding of the control.', da: 'At skelne et tilfældigt klik fra en misforståelse af kontrolelementet.' },
        { en: 'Measure how long the participant took to complete the task.', da: 'At måle, hvor lang tid deltageren brugte på opgaven.' },
        { en: 'Decide which of two button labels performs better.', da: 'At afgøre, hvilken af to knaptekster der virker bedst.' },
        { en: 'Check whether the participant followed the task instructions.', da: 'At kontrollere, om deltageren fulgte instrukserne.' },
      ],
      answer: 0,
      explanation: {
        en: 'The participant\'s own explanation separates an accidental click from a misunderstanding of the control — information an observer alone would miss. Timing, variant comparison and instruction-following are different questions.',
        da: 'Deltagerens egen forklaring adskiller et tilfældigt klik fra en misforståelse af kontrolelementet — oplysninger, en observatør alene ville gå glip af. Tid, variantvalg og det at følge instrukserne er andre spørgsmål.',
      },
    }),
    b.multi({
      slug: 'think-aloud-parts',
      section: 'Think-Aloud',
      prompt: {
        en: 'Which belongs in a think-aloud test? Select all that apply.',
        da: 'Hvad indgår i en think-aloud-test? Vælg alle, der passer.',
      },
      options: [
        { en: 'The participant describes what they expect to happen.', da: 'Deltageren beskriver, hvad de forventer, der vil ske.' },
        { en: 'The participant says what they are looking for.', da: 'Deltageren siger, hvad de leder efter.' },
        { en: 'The participant thinks aloud while attempting the task.', da: 'Deltageren tænker højt, mens de prøver opgaven af.' },
        { en: 'The facilitator tells the participant which control to use.', da: 'Facilitatoren fortæller deltageren, hvilket kontrolelement de skal bruge.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Thinking aloud means describing expectations and what you are looking for while working. The facilitator observes instead of instructing.',
        da: 'At tænke højt vil sige at beskrive forventninger og det, man leder efter, mens man arbejder. Facilitatoren observerer i stedet for at instruere.',
      },
    }),
    b.single({
      slug: 'which-technique',
      section: 'Think-Aloud',
      prompt: {
        en: 'Which technique lets the team hear what the participant expects the button to do while they attempt the task?',
        da: 'Hvilken metode lader teamet høre, hvad deltageren forventer, at knappen gør, mens deltageren prøver at løse opgaven?',
      },
      options: [
        { en: 'A think-aloud test, where the participant describes expectations while working.', da: 'En think-aloud-test, hvor deltageren beskriver forventninger, mens de arbejder.' },
        { en: 'An A/B test between two button labels.', da: 'En A/B-test med to knaptekster.' },
        { en: 'Recording more participants without thinking aloud.', da: 'Optagelse af flere deltagere uden at tænke højt.' },
        { en: 'A survey sent after the session.', da: 'En spørgeskemaundersøgelse sendt efter sessionen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Think-aloud captures what the participant expects and looks for, which separates an accidental click from a misunderstanding. An A/B test measures outcomes, not this reasoning.',
        da: 'Think-aloud fanger, hvad deltageren forventer og leder efter, og det adskiller et tilfældigt klik fra en misforståelse. En A/B-test måler udfald, ikke denne tankegang.',
      },
    }),

    // Moderated and Unmoderated Tests
    b.categorise({
      slug: 'moderated-or-not',
      section: 'Moderated and Unmoderated Tests',
      prompt: {
        en: 'Sort each statement about usability tests.',
        da: 'Sortér hvert udsagn om brugervenlighedstests.',
      },
      categories: [
        { en: 'Moderated', da: 'Modereret' },
        { en: 'Unmoderated', da: 'Umodereret' },
        { en: 'Both', da: 'Begge' },
      ],
      items: [
        [{ en: 'A facilitator can ask neutral follow-up questions.', da: 'En facilitator kan stille neutrale opfølgende spørgsmål.' }, 0],
        [{ en: 'Participants complete prepared tasks without live guidance.', da: 'Deltagerne gennemfører forberedte opgaver uden vejledning undervejs.' }, 1],
        [{ en: 'Can use a prototype or a working interface.', da: 'Kan bruge en prototype eller et fungerende interface.' }, 2],
        [{ en: 'No facilitator is present during the session.', da: 'Der er ingen facilitator til stede under sessionen.' }, 1],
        [{ en: 'The facilitator introduces each task.', da: 'Facilitatoren introducerer hver opgave.' }, 0],
        [{ en: 'Can be run in person or remotely.', da: 'Kan foregå fysisk eller på afstand.' }, 2],
      ],
      explanation: {
        en: 'A moderated test has a facilitator who can ask neutral follow-ups; an unmoderated test records participants on prepared tasks without guidance along the way. Both can use prototypes or working interfaces, and both can be in person or remote.',
        da: 'En modereret test har en facilitator, der kan stille neutrale opfølgende spørgsmål; en umodereret test optager deltagerne på forberedte opgaver uden vejledning undervejs. Begge kan bruge prototyper eller fungerende interfaces og kan foregå fysisk eller på afstand.',
      },
    }),
    retire(b.single({
      slug: 'remote-claim',
      section: 'Moderated and Unmoderated Tests',
      prompt: {
        en: 'A colleague says a remote usability test "is not a real usability test". What is the correct reply?',
        da: 'En kollega siger, at en brugervenlighedstest på afstand "ikke er en rigtig brugervenlighedstest". Hvad er det korrekte svar?',
      },
      options: [
        { en: 'Remote and in-person are different settings, not different definitions of usability.', da: 'På afstand og fysisk er forskellige rammer, ikke forskellige definitioner af brugervenlighed.' },
        { en: 'Right; usability can only be tested in the same room as the participant.', da: 'Ja; brugervenlighed kan kun testes i samme rum som deltageren.' },
        { en: 'Right, unless the remote test is moderated.', da: 'Ja, medmindre testen på afstand er modereret.' },
        { en: 'Remote tests measure only A/B outcomes.', da: 'Tests på afstand måler kun A/B-udfald.' },
      ],
      answer: 0,
      explanation: {
        en: 'Remote testing and in-person testing are different settings, not different definitions of usability.',
        da: 'Test på afstand og fysisk test er forskellige rammer, ikke forskellige definitioner af brugervenlighed.',
      },
    })),
    b.single({
      slug: 'remote-claim-v2',
      section: 'Moderated and Unmoderated Tests',
      prompt: {
        en: 'A team plans a remote usability test: participants join from home, share their screen, and the facilitator asks neutral follow-up questions. A colleague says remote tests are not real usability tests. Which reply is best?',
        da: 'Et team planlægger en brugervenlighedstest på afstand: deltagerne deltager hjemmefra, deler deres skærm, og facilitatoren stiller neutrale opfølgende spørgsmål. En kollega siger, at test på afstand ikke er rigtige brugervenlighedstests. Hvilket svar er bedst?',
      },
      options: [
        {
          en: 'Remote and in-person are different settings, not different definitions of usability; both observe participants attempting tasks.',
          da: 'På afstand og fysisk er forskellige rammer, ikke forskellige definitioner af brugervenlighed; begge observerer deltagere, der prøver opgaver af.',
        },
        {
          en: 'Remote tests are valid only when the facilitator is in the same room.',
          da: 'Test på afstand er kun gyldige, når facilitatoren er i samme rum.',
        },
        {
          en: 'Remote tests measure only A/B outcomes, not usability problems.',
          da: 'Test på afstand måler kun A/B-udfald, ikke brugervenlighedsproblemer.',
        },
        {
          en: 'Remote tests are valid only when participants think aloud.',
          da: 'Test på afstand er kun gyldige, når deltagerne tænker højt.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Remote testing is a setting, not a different definition of usability. A moderated remote session can still observe participants attempting tasks and reveal where they struggle; think-aloud and A/B testing are separate choices, not requirements for a remote test.',
        da: 'Test på afstand er en ramme, ikke en anden definition af brugervenlighed. En modereret session på afstand kan stadig observere deltagere, der prøver opgaver af, og afsløre, hvor de har svært ved det; think-aloud og A/B-test er separate valg, ikke krav til en test på afstand.',
      },
    }),
    {
      ...b.single({
        slug: 'pick-unmoderated',
        section: 'Moderated and Unmoderated Tests',
        prompt: {
          en: 'A team wants results from 40 participants in different time zones. Prepared tasks are shown in a tool that records the screen; nobody is present. Which setup is this?',
          da: 'Et team vil have resultater fra 40 deltagere i forskellige tidszoner. Forberedte opgaver vises i et værktøj, der optager skærmen; ingen er til stede. Hvilken opsætning er det?',
        },
        options: [
          { en: 'An unmoderated test.', da: 'En umodereret test.' },
          { en: 'A moderated test.', da: 'En modereret test.' },
          { en: 'An A/B test.', da: 'En A/B-test.' },
          { en: 'A think-aloud test.', da: 'En think-aloud-test.' },
        ],
        answer: 0,
        explanation: {
          en: 'Retired: screen recording without live guidance does not exclude think-aloud if participants’ narration is recorded. The original prompt did not say whether participants spoke; the replacement makes the screen-only assumption explicit.',
          da: 'Udgået: skærmoptagelse uden live-vejledning udelukker ikke think-aloud, hvis deltagernes forklaringer optages. Den oprindelige opgave angav ikke, om deltagerne talte; erstatningen præciserer, at den kun optager skærmen.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'pick-unmoderated-screen-only',
      section: 'Moderated and Unmoderated Tests',
      prompt: {
        en: 'A team wants results from 40 participants in different time zones. Prepared tasks are shown in a tool that records only the screen; participants are not asked to narrate their thoughts, and nobody is present. Which setup is this?',
        da: 'Et team vil have resultater fra 40 deltagere i forskellige tidszoner. Forberedte opgaver vises i et værktøj, der kun optager skærmen; deltagerne bliver ikke bedt om at tænke højt, og ingen er til stede. Hvilken opsætning er det?',
      },
      options: [
        { en: 'An unmoderated test.', da: 'En umodereret test.' },
        { en: 'A moderated test.', da: 'En modereret test.' },
        { en: 'An A/B test.', da: 'En A/B-test.' },
        { en: 'A think-aloud test.', da: 'En think-aloud-test.' },
      ],
      answer: 0,
      explanation: {
        en: 'Participants complete prepared tasks without live guidance, and no think-aloud narration is collected; this is unmoderated. Think-aloud can be combined with an unmoderated session when narration is recorded, but this scenario excludes it.',
        da: 'Deltagerne gennemfører forberedte opgaver uden live-vejledning, og der indsamles ingen think-aloud-forklaringer; derfor er testen umodereret. Think-aloud kan kombineres med en umodereret session, når forklaringer optages, men det er udelukket her.',
      },
    }),

    // Interpreting Results
    b.match({
      slug: 'session-parts',
      section: 'Interpreting Results',
      prompt: {
        en: 'Each line comes from or follows a usability session. Which part is it?',
        da: 'Hver linje kommer fra eller følger op på en brugervenlighedssession. Hvilken del er det?',
      },
      pairs: [
        [{ en: 'Find the delivery cost for an order.', da: 'Find leveringsprisen for en ordre.' }, { en: 'The task', da: 'Opgaven' }],
        [{ en: 'The participant looks under Help, then leaves the checkout.', da: 'Deltageren kigger under Hjælp og forlader derefter kassen.' }, { en: 'An observation', da: 'En observation' }],
        [{ en: 'Delivery information is not where the participant expects it.', da: 'Leveringsoplysningerne ligger ikke, hvor deltageren forventer det.' }, { en: 'A finding', da: 'Et fund' }],
        [{ en: 'Show delivery information earlier in the checkout.', da: 'Vis leveringsoplysningerne tidligere i kassen.' }, { en: 'A proposed fix — a separate design decision', da: 'Et løsningsforslag — en separat designbeslutning' }],
      ],
      explanation: {
        en: 'The task states the goal, the observation records what happened, the finding interprets the observation, and the proposed fix is a separate design decision.',
        da: 'Opgaven angiver målet, observationen registrerer, hvad der skete, fundet fortolker observationen, og løsningsforslaget er en separat designbeslutning.',
      },
    }),
    b.multi({
      slug: 'problem-signals',
      section: 'Interpreting Results',
      prompt: {
        en: 'Which signals help identify usability problems? Select all that apply.',
        da: 'Hvilke signaler hjælper med at identificere brugervenlighedsproblemer? Vælg alle, der passer.',
      },
      options: [
        { en: 'Task completion', da: 'Opgavefuldførelse' },
        { en: 'Errors', da: 'Fejl' },
        { en: 'Hesitation and recovery from errors', da: 'Tøven og genopretning efter fejl' },
        { en: 'The facilitator\'s own preference for the layout', da: 'Facilitatorens egen præference for layoutet' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Task completion, errors, hesitation and recovery point at problems. The facilitator\'s taste is not a usability signal.',
        da: 'Opgavefuldførelse, fejl, tøven og genopretning peger på problemer. Facilitatorens smag er ikke et signal om brugervenlighed.',
      },
    }),
    b.single({
      slug: 'five-participants',
      section: 'Interpreting Results',
      prompt: {
        en: 'Five participants attempted a task; four succeeded. What may the team conclude?',
        da: 'Fem deltagere prøvede en opgave; fire lykkedes. Hvad må teamet konkludere?',
      },
      options: [
        { en: 'At least one participant had a problem worth investigating — but this is not a reliable population-wide success rate.', da: 'Mindst én deltager havde et problem, der er værd at undersøge — men det er ikke en pålidelig succesrate for hele populationen.' },
        { en: 'Exactly 80% of all users will succeed.', da: 'Præcis 80% af alle brugere vil lykkes.' },
        { en: 'The design is unusable and must be rebuilt.', da: 'Designet er ubrugeligt og skal bygges op igen.' },
        { en: 'Nothing at all; five participants can never reveal a problem.', da: 'Ingenting som helst; fem deltagere kan aldrig afdække et problem.' },
      ],
      answer: 0,
      explanation: {
        en: 'A small number of participants can reveal useful problems, but cannot establish a reliable population-wide success rate.',
        da: 'Et lille antal deltagere kan afdække nyttige problemer, men kan ikke fastslå en pålidelig succesrate for hele populationen.',
      },
    }),
    b.single({
      slug: 'concrete-record',
      section: 'Interpreting Results',
      prompt: {
        en: 'Which is the better record of a usability session?',
        da: 'Hvilken registrering af en brugervenlighedssession er bedre?',
      },
      options: [
        { en: 'The participant looked under Help for the delivery cost, then left the checkout.', da: 'Deltageren kiggede under Hjælp efter leveringsprisen og forlod derefter kassen.' },
        { en: 'The page is confusing.', da: 'Siden er forvirrende.' },
        { en: 'The participant did not try hard enough.', da: 'Deltageren prøvede ikke hårdt nok.' },
        { en: 'The checkout felt fine to the facilitator.', da: 'Kassen føltes fin for facilitatoren.' },
      ],
      answer: 0,
      explanation: {
        en: 'Record a concrete observation rather than only a general opinion such as "the page is confusing". Concrete observations can be checked and acted on.',
        da: 'Registrér en konkret observation frem for kun en generel mening som "siden er forvirrende". Konkrete observationer kan efterprøves og handles på.',
      },
    }),

    // A/B Testing
    b.single({
      slug: 'ab-identify',
      section: 'A/B Testing',
      prompt: {
        en: 'A shop shows checkout layout A to half its customers and layout B to the other half, then counts completed purchases. What is this?',
        da: 'En butik viser kasselayout A til halvdelen af sine kunder og kasselayout B til den anden halvdel og tæller derefter fuldførte køb. Hvad er det?',
      },
      options: [
        { en: 'An A/B test comparing outcomes across two variants.', da: 'En A/B-test, der sammenligner udfald på tværs af to varianter.' },
        { en: 'A moderated usability test.', da: 'En modereret brugervenlighedstest.' },
        { en: 'A think-aloud test.', da: 'En think-aloud-test.' },
        { en: 'An unmoderated usability test.', da: 'En umodereret brugervenlighedstest.' },
      ],
      answer: 0,
      explanation: {
        en: 'An A/B test compares outcomes across variants, such as two checkout layouts. Usability tests instead observe people attempting tasks.',
        da: 'En A/B-test sammenligner udfald på tværs af varianter, for eksempel to kasselayouts. Brugervenlighedstests observerer i stedet mennesker, der prøver opgaver af.',
      },
    }),
    { ...b.single({
      slug: 'ab-why-gap',
      section: 'A/B Testing',
      prompt: {
        en: 'Variant B led to more completed purchases than variant A. What does the A/B test itself not necessarily explain?',
        da: 'Variant B gav flere fuldførte køb end variant A. Hvad kan A/B-testen ikke i sig selv forklare?',
      },
      options: [
        { en: 'Why customers struggled with variant A.', da: 'Hvorfor kunderne havde det svært med variant A.' },
        { en: 'Which variant performed better on completed purchases.', da: 'Hvilken variant klarede sig bedst på fuldførte køb.' },
        { en: 'That the two layouts were compared across customers.', da: 'At de to layouts blev sammenlignet på tværs af kunder.' },
        { en: 'That the difference showed on this measure.', da: 'At forskellen viste sig på dette mål.' },
      ],
      answer: 0,
      explanation: {
        en: 'An A/B test can measure which performs better, but does not necessarily explain why people struggled. That calls for observing participants.',
        da: 'En A/B-test kan måle, hvilken variant der klarer sig bedre, men forklarer ikke nødvendigvis, hvorfor folk havde det svært. Det kræver at observere deltagere.',
      },
    }), retired: true },
    b.single({
      slug: 'ab-outcome-not-cause',
      section: 'A/B Testing',
      prompt: {
        en: 'Variant B led to more completed purchases than variant A. Which explanation can the A/B test itself not provide?',
        da: 'Variant B gav flere fuldførte køb end variant A. Hvilken forklaring kan A/B-testen ikke selv give?',
      },
      options: [
        { en: 'Why more customers completed a purchase with B than with A.', da: 'Hvorfor flere kunder gennemførte et køb med B end med A.' },
        { en: 'Which variant performed better on completed purchases.', da: 'Hvilken variant klarede sig bedst på fuldførte køb.' },
        { en: 'That the two layouts were compared across customers.', da: 'At de to layouts blev sammenlignet på tværs af kunder.' },
        { en: 'That the difference showed on this measure.', da: 'At forskellen viste sig på dette mål.' },
      ],
      answer: 0,
      explanation: {
        en: 'An A/B test measures the difference in outcomes; it does not by itself explain why the difference occurred. Other research, such as usability testing or interviews, can suggest explanations.',
        da: 'En A/B-test måler forskellen i udfald; den forklarer ikke i sig selv, hvorfor forskellen opstod. Anden research, fx brugervenlighedstest eller interviews, kan pege på forklaringer.',
      },
    }),
    b.matrix({
      slug: 'observation-vs-ab',
      section: 'A/B Testing',
      prompt: {
        en: 'Which technique does each statement describe?',
        da: 'Hvilken teknik beskriver hvert udsagn?',
      },
      columns: [
        { en: 'Usability test', da: 'Brugervenlighedstest' },
        { en: 'A/B test', da: 'A/B-test' },
      ],
      rows: [
        [{ en: 'Observes participants attempting tasks.', da: 'Observerer deltagere, der prøver opgaver af.' }, 0],
        [{ en: 'Compares outcomes across variants.', da: 'Sammenligner udfald på tværs af varianter.' }, 1],
        [{ en: 'Can reveal where participants hesitate or get lost.', da: 'Kan afsløre, hvor deltagere tøver eller fare vild.' }, 0],
        [{ en: 'Measures which variant performs better.', da: 'Måler, hvilken variant der klarer sig bedre.' }, 1],
      ],
      explanation: {
        en: 'Usability testing observes people attempting tasks; an A/B test compares outcomes across variants. They answer related but different questions.',
        da: 'Brugervenlighedstest observerer mennesker, der prøver opgaver af; en A/B-test sammenligner udfald på tværs af varianter. De besvarer beslægtede, men forskellige spørgsmål.',
      },
    }),
  ],
};
