import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.19-wireframes-and-prototypes';
const b = poolBuilder('web1', noteId, ['web1.web-design-ux']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Fidelity
    b.categorise({
      slug: 'fidelity-levels',
      section: 'Fidelity',
      prompt: {
        en: 'Sort each description into its fidelity level.',
        da: 'Sortér hver beskrivelse i det rigtige fidelity-niveau.',
      },
      categories: [
        { en: 'Low fidelity', da: 'Lav fidelity' },
        { en: 'Medium fidelity', da: 'Medium fidelity' },
        { en: 'High fidelity', da: 'Høj fidelity' },
      ],
      items: [
        [{ en: 'A paper sketch made of simple boxes', da: 'En papirskitse med simple bokse' }, 0],
        [{ en: 'Hand-drawn boxes that can be redrawn in a minute', da: 'Håndtegnede bokse, der kan tegnes om på et minut' }, 0],
        [
          { en: 'Exact spacing, real content and component structure', da: 'Nøjagtige mellemrum, rigtigt indhold og komponentstruktur' },
          1,
        ],
        [
          { en: 'A layout with the final component structure and real content, but placeholder images', da: 'Et layout med den endelige komponentstruktur og rigtigt indhold, men med pladsholderbilleder' },
          1,
        ],
        [
          { en: 'Detailed visuals close to the final styling', da: 'Detaljerede visuelle elementer tæt på det endelige udtryk' },
          2,
        ],
        [
          { en: 'Realistic interactions you can click through', da: 'Realistiske interaktioner, man kan klikke sig igennem' },
          2,
        ],
      ],
      explanation: {
        en: 'Low fidelity is quick to change, medium fidelity pins down spacing, content and component structure, and high fidelity adds detailed visuals or realistic interactions.',
        da: 'Lav fidelity er hurtig at ændre, medium fidelity fastlægger mellemrum, indhold og komponentstruktur, og høj fidelity tilføjer detaljerede visuelle elementer eller realistiske interaktioner.',
      },
    }),
    b.single({
      slug: 'quick-to-change',
      section: 'Fidelity',
      prompt: {
        en: "Tomorrow morning the team must test a new order of the form's fields, and the test may force several changes during the session. Which fidelity fits?",
        da: 'I morgen tidligt skal teamet teste en ny rækkefølge af formularens felter, og testen kan tvinge til flere ændringer undervejs. Hvilket fidelity-niveau passer?',
      },
      options: [
        {
          en: 'Low fidelity — simple boxes or paper sketches, quick to change.',
          da: 'Lav fidelity — simple bokse eller papirskitser, hurtige at ændre.',
        },
        {
          en: 'High fidelity — a pixel-perfect mockup, so no detail is missed.',
          da: 'Høj fidelity — en pixel-perfekt mockup, så ingen detalje overses.',
        },
        {
          en: 'High fidelity — the finished implementation.',
          da: 'Høj fidelity — den færdige implementering.',
        },
        {
          en: 'High fidelity — the final colours and fonts, just without code.',
          da: 'Høj fidelity — de endelige farver og skrifter, bare uden kode.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Low fidelity is quick to change, which suits an early structural test; fidelity describes how closely a representation resembles the result, not its worth.',
        da: 'Lav fidelity er hurtig at ændre, hvilket passer til en tidlig strukturtest; fidelity beskriver, hvor tæt repræsentationen er på resultatet, ikke dens værdi.',
      },
    }),
    b.matrix({
      slug: 'wireframe-prototype-true-false',
      section: 'Fidelity',
      prompt: {
        en: 'Is each statement about wireframes, prototypes and fidelity true or false?',
        da: 'Er hvert udsagn om wireframes, prototyper og fidelity sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A wireframe establishes content and order without deciding the final font, colours or border style.',
            da: 'En wireframe fastslår indhold og rækkefølge uden at beslutte den endelige skrift, farver eller kantstil.',
          },
          0,
        ],
        [
          { en: 'Low fidelity, such as paper sketches, is quick to change.', da: 'Lav fidelity, som papirskitser, er hurtig at ændre.' },
          0,
        ],
        [
          { en: 'More visual detail always means more working functionality.', da: 'Mere visuel detalje betyder altid mere fungerende funktionalitet.' },
          1,
        ],
        [
          {
            en: "A prototype models an interface's appearance or behaviour before its final implementation.",
            da: 'En prototype modellerer udseendet eller opførslen af et interface, før det implementeres endeligt.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'A wireframe fixes structure, low fidelity is cheap to change, and a prototype can model behaviour before implementation; visual detail does not imply working functionality.',
        da: 'En wireframe fastlægger strukturen, lav fidelity er billig at ændre, og en prototype kan modellere opførsel før implementeringen; visuel detalje betyder ikke fungerende funktionalitet.',
      },
    }),

    b.single({
      slug: 'medium-fidelity-grown',
      section: 'Fidelity',
      prompt: {
        en: 'A wireframe has grown exact spacing, real content and the component structure. Which fidelity level is it now?',
        da: 'En wireframe er blevet udstyret med nøjagtige mellemrum, rigtigt indhold og komponentstrukturen. Hvilket fidelity-niveau har den nu?',
      },
      options: [
        {
          en: 'Medium fidelity — more exact spacing, content and component structure.',
          da: 'Medium fidelity — mere nøjagtige mellemrum, indhold og komponentstruktur.',
        },
        {
          en: 'Low fidelity — it is still built from boxes, so it stays low.',
          da: 'Lav fidelity — den består stadig af bokse, så den forbliver lav.',
        },
        {
          en: 'High fidelity — real content always means high fidelity.',
          da: 'Høj fidelity — rigtigt indhold betyder altid høj fidelity.',
        },
        {
          en: 'It stays low fidelity until the wireframe becomes clickable.',
          da: 'Den forbliver lav fidelity, indtil wireframen bliver klikbar.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Medium fidelity adds more exact spacing, content and component structure; detailed visuals or realistic interactions belong to high fidelity.',
        da: 'Medium fidelity tilføjer mere nøjagtige mellemrum, indhold og komponentstruktur; detaljerede visuelle elementer eller realistiske interaktioner hører til høj fidelity.',
      },
    }),

    // Interaction Flows
    b.match({
      slug: 'flow-states',
      section: 'Interaction Flows',
      prompt: {
        en: 'Match each state in the sign-up flow to what it shows.',
        da: 'Match hver tilstand i tilmeldingsflowet med det, den viser.',
      },
      pairs: [
        [
          { en: 'Empty form', da: 'Tom formular' },
          { en: 'What the user meets before typing anything', da: 'Det, brugeren møder, inden noget er tastet ind' },
        ],
        [
          { en: 'Error state', da: 'Fejltilstand' },
          { en: 'What follows an unsuccessful submit', da: 'Det, der følger efter et mislykket forsøg på at sende' },
        ],
        [
          { en: 'Corrected form', da: 'Den rettede formular' },
          { en: 'What the user returns to after fixing the mistake', da: 'Det, brugeren vender tilbage til, efter fejlen er rettet' },
        ],
        [
          { en: 'Confirmation', da: 'Bekræftelse' },
          { en: 'What replaces the form when the server accepts it', da: 'Det, der erstatter formularen, når serveren accepterer den' },
        ],
      ],
      explanation: {
        en: 'The prototype links these states in sequence: the empty form, the completed form, the error with its correction, and the confirmation.',
        da: 'Prototypen kæder tilstandene sammen: den tomme formular, den udfyldte formular, fejlen med sin rettelse og bekræftelsen.',
      },
    }),
    b.single({
      slug: 'why-error-and-confirmation',
      section: 'Interaction Flows',
      prompt: {
        en: 'A sign-up prototype only shows the empty form and the completed form. Why does the note want error and confirmation states connected too?',
        da: 'En tilmeldingsprototype viser kun den tomme formular og den udfyldte formular. Hvorfor vil noten også have fejl- og bekræftelsestilstande koblet på?',
      },
      options: [
        {
          en: "They show what the interface does, not just what the initial page looks like.",
          da: 'De viser, hvad interfacet gør, ikke kun hvordan startsiden ser ud.',
        },
        {
          en: 'They make the prototype cheaper to build.',
          da: 'De gør prototypen billigere at bygge.',
        },
        {
          en: 'They replace the written annotations completely.',
          da: 'De erstatter de skrevne annoteringer helt.',
        },
        {
          en: 'They are only needed if the team has time left over.',
          da: 'De er kun nødvendige, hvis teamet har tid tilovers.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The error and confirmation states explain what the interface does, not just what the initial page looks like.',
        da: 'Fejl- og bekræftelsestilstandene forklarer, hvad interfacet gør, ikke kun hvordan startsiden ser ud.',
      },
    }),
    b.single({
      slug: 'two-outcomes-after-submit',
      section: 'Interaction Flows',
      prompt: {
        en: "A sign-up prototype connects empty form → completed form → submit, and from the submit step it models two further states. Which two states follow the submit?",
        da: "En tilmeldingsprototype forbinder tom formular → udfyldt formular → send, og fra trinnet 'send' modellerer den to tilstande mere. Hvilke to tilstande følger efter 'send'?",
      },
      options: [
        {
          en: 'An error state leading to a corrected form, and a confirmation.',
          da: 'En fejltilstand, der fører til en rettet formular, og en bekræftelse.',
        },
        {
          en: 'A loading screen and a logout.',
          da: 'En indlæsningsskærm og en logud.',
        },
        {
          en: 'A loading state and an error state.',
          da: 'En indlæsningstilstand og en fejltilstand.',
        },
        {
          en: 'A corrected form and a return to the empty form.',
          da: 'En rettet formular og en tilbagevenden til den tomme formular.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The flow branches from the submit step: one path reaches an error and then a corrected form, the other reaches the confirmation.',
        da: "Flowet deler sig fra 'send': én vej når en fejl og derefter en rettet formular, den anden når bekræftelsen.",
      },
    }),
    b.matrix({
      slug: 'flow-true-false',
      section: 'Interaction Flows',
      prompt: {
        en: 'Is each statement about prototyping flows true or false?',
        da: 'Er hvert udsagn om prototypeflows sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A prototype can connect several states into an interaction flow.', da: 'En prototype kan koble flere tilstande sammen i et interaktionsflow.' },
          0,
        ],
        [
          {
            en: 'The error state shows what happens after an unsuccessful submit.',
            da: 'Fejltilstanden viser, hvad der sker efter et mislykket forsøg på at sende.',
          },
          0,
        ],
        [
          {
            en: 'The confirmation state is unnecessary because the form has already been sent.',
            da: 'Bekræftelsestilstanden er unødvendig, fordi formularen allerede er sendt.',
          },
          1,
        ],
        [
          {
            en: 'Only the initial page can be prototyped; later states belong to the code.',
            da: 'Kun startsiden kan laves som prototype; senere tilstande hører hjemme i koden.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'A prototype can connect several states, and the error and confirmation states are exactly the ones that explain what the interface does.',
        da: 'En prototype kan koble flere tilstande sammen, og fejl- og bekræftelsestilstandene er netop dem, der forklarer, hvad interfacet gør.',
      },
    }),
    b.multi({
      slug: 'flow-paths',
      section: 'Interaction Flows',
      prompt: {
        en: 'A user fills in one sign-up form. A failed submission returns the form for corrections, and a successful one ends at confirmation. Which paths belong in the diagram? Select all that apply.',
        da: 'Brugeren udfylder én tilmeldingsformular. Ved fejl vises formularen igen, så den kan rettes. Ved succes slutter forløbet med en bekræftelse. Hvilke forløb hører til i diagrammet? Vælg alle, der passer.',
      },
      options: [
        { en: 'Empty form → completed form → submit', da: 'Tom formular → udfyldt formular → send' },
        { en: 'submit → error → corrected form', da: 'send → fejl → rettet formular' },
        { en: 'submit → confirmation', da: 'send → bekræftelse' },
        { en: 'confirmation → empty form → submit', da: 'bekræftelse → tom formular → send' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The flow runs to the submit step, which branches into an error path with a corrected form and a confirmation path; the confirmation does not loop back to an empty form.',
        da: "Flowet løber til 'send'-trinnet, som deler sig i et fejlforløb med en rettet formular og et bekræftelsesforløb; bekræftelsen går ikke tilbage til en tom formular.",
      },
    }),

    // Annotations
    b.single({
      slug: 'annotation-not-drawing',
      section: 'Annotations',
      prompt: {
        en: 'Which of these belongs in an annotation rather than in the drawing of a form?',
        da: 'Hvilket af disse hører hjemme i en annotering frem for i selve tegningen af formularen?',
      },
      options: [
        {
          en: 'The email error appears beside the field after an unsuccessful submit.',
          da: 'E-mailfejlen vises ved siden af feltet efter et mislykket forsøg på at sende.',
        },
        {
          en: 'The email field sits below its label.',
          da: 'E-mailfeltet ligger under sin label.',
        },
        {
          en: 'The submit button sits at the bottom of the form.',
          da: 'Send-knappen ligger i formularens bund.',
        },
        {
          en: 'The form has two fields and a button.',
          da: 'Formularen har to felter og en knap.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Annotations describe behaviour a static image cannot show, such as when and where a state appears.',
        da: 'Annoteringer beskriver opførsel, som et statisk billede ikke kan vise, for eksempel hvornår og hvor en tilstand optræder.',
      },
    }),
    b.categorise({
      slug: 'sketch-or-annotation',
      section: 'Annotations',
      prompt: {
        en: 'Sort each detail: does it belong in the sketch or as an annotation?',
        da: 'Sortér hver detalje: skal den tegnes i skitsen eller skrives som annotering?',
      },
      categories: [
        { en: 'Shown in the drawing', da: 'Vises i tegningen' },
        { en: 'Written as an annotation', da: 'Skrives som annotering' },
      ],
      items: [
        [{ en: 'A heading above the form', da: 'En overskrift over formularen' }, 0],
        [
          {
            en: 'The email error appears beside the field after an unsuccessful submit',
            da: 'E-mailfejlen vises ved siden af feltet efter et mislykket forsøg på at sende',
          },
          1,
        ],
        [{ en: 'A label above each field', da: 'En label over hvert felt' }, 0],
        [
          {
            en: 'The confirmation replaces the form once the server confirms success',
            da: 'Bekræftelsen erstatter formularen, når serveren bekræfter succes',
          },
          1,
        ],
        [{ en: 'The fields stacked in one column', da: 'Felterne stables i én kolonne' }, 0],
        [{ en: 'Which state follows a failed submit', da: 'Hvilken tilstand der følger efter et mislykket forsøg på at sende' }, 1],
      ],
      explanation: {
        en: 'Structure and order belong in the drawing; behaviour that a static image cannot show belongs in the annotations.',
        da: 'Struktur og rækkefølge hører til i tegningen; opførsel, som et statisk billede ikke kan vise, hører til i annoteringerne.',
      },
    }),
    b.multi({
      slug: 'annotation-caveats',
      section: 'Annotations',
      prompt: {
        en: 'Which statements about annotations are right? Select all that apply.',
        da: 'Hvilke udsagn om annoteringer er rigtige? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'They describe behaviour a static image cannot show.',
          da: 'De beskriver opførsel, som et statisk billede ikke kan vise.',
        },
        {
          en: 'They can say where and when a state appears.',
          da: 'De kan sige, hvor og hvornår en tilstand optræder.',
        },
        {
          en: 'They must record every CSS measurement for the developers.',
          da: 'De skal notere alle CSS-mål til udviklerne.',
        },
        {
          en: 'They make an interactive prototype unnecessary.',
          da: 'De gør en interaktiv prototype unødvendig.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Annotations carry the behaviour the image cannot show; they complement linked frames rather than replacing them, and CSS detail is not their job.',
        da: 'Annoteringer bærer den opførsel, billedet ikke kan vise; de supplerer koblede frames i stedet for at erstatte dem, og CSS-detaljer er ikke deres opgave.',
      },
    }),
    b.single({
      slug: 'paper-prototype-sequence',
      section: 'Annotations',
      prompt: {
        en: 'How can a paper prototype demonstrate the same sequence as a prototype with linked frames?',
        da: 'Hvordan kan en papirprototype vise samme sekvens som en prototype med koblede frames?',
      },
      options: [
        {
          en: 'By replacing one sketch with another at each step.',
          da: 'Ved at erstatte én skitse med en anden ved hvert trin.',
        },
        {
          en: 'By writing each transition as an annotation instead of replacing the sketch.',
          da: 'Ved at skrive hver overgang som en annotering i stedet for at udskifte skitsen.',
        },
        {
          en: 'By linking the sketches with clickable hotspots.',
          da: 'Ved at koble skitserne sammen med klikbare hotspots.',
        },
        {
          en: 'By using a different colour for each state on the same sketch.',
          da: 'Ved at bruge en anden farve til hver tilstand på samme skitse.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Replacing one sketch with another demonstrates the sequence; tools such as Figma link frames into an interactive prototype instead.',
        da: 'Erstattes én skitse med en anden, vises sekvensen; værktøjer som Figma kobler frames sammen til en interaktiv prototype i stedet.',
      },
    }),
    b.single({
      slug: 'figma-links-frames',
      section: 'Annotations',
      prompt: {
        en: 'A team wants to click through the sign-up states on screen before any code exists. Which approach would let them do that?',
        da: 'Et team vil kunne klikke sig igennem tilmeldingstilstandene på skærmen, før der findes kode. Hvilken fremgangsmåde gør det muligt?',
      },
      options: [
        {
          en: 'Link the frames into an interactive prototype in a tool such as Figma.',
          da: 'Kobl framesne sammen til en interaktiv prototype i et værktøj som Figma.',
        },
        {
          en: 'Print every state and hand the sheets to the users.',
          da: 'Udskriv hver tilstand og giv arkene til brugerne.',
        },
        {
          en: 'Write the CSS first, then test the states in the browser.',
          da: 'Skriv CSS-en først, og test derefter tilstandene i browseren.',
        },
        {
          en: 'Annotate the states; annotations replace a clickable prototype.',
          da: 'Annotér tilstandene; annoteringer erstatter en klikbar prototype.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Tools such as Figma can link frames into an interactive prototype; a paper prototype can show the same sequence by replacing sketches.',
        da: 'Værktøjer som Figma kan koble frames sammen til en interaktiv prototype; en papirprototype kan vise samme sekvens ved at udskifte skitser.',
      },
    }),

    // Responsive Structure
    b.single({
      slug: 'preserve-reading-order',
      section: 'Responsive Structure',
      prompt: {
        en: 'A two-column form becomes one column on a phone. What must the narrow layout preserve?',
        da: 'En tospaltet formular bliver til én kolonne på en telefon. Hvad skal det smalle layout bevare?',
      },
      options: [
        { en: 'A meaningful reading order.', da: 'En meningsfuld læserækkefølge.' },
        {
          en: 'The exact pixel widths of the two columns.',
          da: 'De to spalters præcise pixelbredder.',
        },
        {
          en: 'The same two columns, only narrower.',
          da: 'De samme to spalter, bare smallere.',
        },
        {
          en: 'Every CSS detail from the design tool.',
          da: 'Alle CSS-detaljer fra designværktøjet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A two-column arrangement may become one column while preserving a meaningful reading order.',
        da: 'En tospaltet opstilling kan blive til én kolonne og samtidig bevare en meningsfuld læserækkefølge.',
      },
    }),
    b.single({
      slug: 'explore-cheaply',
      section: 'Responsive Structure',
      prompt: {
        en: 'Why sketch how a layout adapts to narrow screens before writing its CSS?',
        da: 'Hvorfor skitsere, hvordan et layout tilpasser sig smalle skærme, før man skriver dets CSS?',
      },
      options: [
        {
          en: 'To explore the content and behaviour cheaply, not to reproduce every CSS detail in the design tool.',
          da: 'At udforske indhold og opførsel billigt, ikke at genskabe hver CSS-detalje i designværktøjet.',
        },
        {
          en: 'To write the finished CSS in the design tool first.',
          da: 'At skrive den færdige CSS i designværktøjet først.',
        },
        {
          en: 'To make the sketch pixel-perfect for every device.',
          da: 'At gøre skitsen pixel-perfekt på alle enheder.',
        },
        {
          en: 'To hand the developers exact CSS values for every state.',
          da: 'At give udviklerne præcise CSS-værdier til hver tilstand.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The goal is to explore the content and behaviour cheaply, not to reproduce every CSS detail in the design tool.',
        da: 'Målet er billigt at udforske indhold og opførsel, ikke at genskabe hver CSS-detalje i designværktøjet.',
      },
    }),
    b.matrix({
      slug: 'responsive-true-false',
      section: 'Responsive Structure',
      prompt: {
        en: 'Is each statement about responsive structure true or false?',
        da: 'Er hvert udsagn om responsiv struktur sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Responsive structure shows how content reorganises when space is limited.',
            da: 'Responsiv struktur viser, hvordan indholdet omgrupperer sig, når pladsen er begrænset.',
          },
          0,
        ],
        [
          {
            en: 'A two-column arrangement may become one column while keeping a meaningful reading order.',
            da: 'En tospaltet opstilling kan blive til én kolonne og beholde en meningsfuld læserækkefølge.',
          },
          0,
        ],
        [
          {
            en: 'The responsive sketch must reproduce every CSS detail of the final page.',
            da: 'Den responsive skitse skal gengive alle sidens CSS-detaljer.',
          },
          1,
        ],
        [
          {
            en: 'When the columns collapse to one, the reading order may become random.',
            da: 'Når spalterne bliver til én, må læserækkefølgen gerne blive tilfældig.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The narrow layout reorganises the content while preserving a meaningful reading order; reproducing CSS detail is not the goal.',
        da: 'Det smalle layout omgrupperer indholdet og bevarer en meningsfuld læserækkefølge; at gengive CSS-detaljer er ikke målet.',
      },
    }),
    b.multi({
      slug: 'responsive-contents',
      section: 'Responsive Structure',
      prompt: {
        en: 'Which parts belong in a responsive wireframe of a sign-up form? Select all that apply.',
        da: 'Hvilke dele hører hjemme i en responsiv wireframe af en tilmeldingsformular? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'How the two-column form becomes one column on a phone.',
          da: 'Hvordan den tospaltede formular bliver til én kolonne på en telefon.',
        },
        {
          en: 'The reading order of the fields in the narrow layout.',
          da: 'Felternes læserækkefølge i det smalle layout.',
        },
        {
          en: 'The exact border-radius of the inputs.',
          da: 'Inputfælternes præcise border-radius.',
        },
        {
          en: 'The exact transition animation between the layouts.',
          da: 'Den præcise overgangsanimation mellem layoutene.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Show how the content reorganises and keep the reading order meaningful; pixel-level styling is not what the sketch is for.',
        da: 'Vis, hvordan indholdet omgrupperer sig, og hold læserækkefølgen meningsfuld; styling i pixelniveau er ikke, hvad skitsen skal bruges til.',
      },
    }),
  ],
};
