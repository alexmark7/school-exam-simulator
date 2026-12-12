import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });
const noteId = 'web.css.23-design-systems';
const b = poolBuilder('web1', noteId, ['web1.web-design-ux']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Components and States
    { ...b.typed({
      slug: 'button-focus-rule',
      section: 'Components and States',
      prompt: {
        en: 'Write the complete rule (selector and block) that gives .button a clear focus ring for keyboard users: an outline of 3px solid #0f172a, offset 3px.',
        da: 'Skriv hele reglen (selektor og blok), der giver .button en tydelig fokusramme til tastaturbrugere: en outline på 3px solid #0f172a, forskudt 3px fra knappens kant.',
      },
      language: 'css',
      code: '.button {\n    padding: var(--space-small) var(--space-medium);\n    border: 0;\n    border-radius: var(--radius-control);\n    background: var(--colour-primary);\n    color: white;\n    font: inherit;\n}\n\n{{answer}}',
      expected: '.button:focus-visible { outline: 3px solid #0f172a; outline-offset: 3px; }',
      alternatives: [
        '.button:focus-visible { outline-offset: 3px; outline: 3px solid #0f172a; }',
        '.button:focus-visible { outline: #0f172a solid 3px; outline-offset: 3px; }',
        '.button:focus-visible { outline: 3px #0f172a solid; outline-offset: 3px; }',
        '.button:focus-visible { outline: solid 3px #0f172a; outline-offset: 3px; }',
        '.button:focus-visible { outline-offset: 3px; outline: solid 3px #0f172a; }',
      ],
      explanation: {
        en: 'The focus state needs its own definition; :focus-visible uses the browser’s heuristics to show the indicator when appropriate, including during keyboard navigation, and outline-offset moves the ring 3px away from the button edge.',
        da: 'Fokustilstanden kræver sin egen definition; :focus-visible bruger browserens vurdering af, hvornår fokus skal markeres, blandt andet ved tastaturnavigation, og outline-offset flytter rammen 3px væk fra knappens kant.',
      },
    }), retired: true },
    b.typed({
      slug: 'focus-ring-outline-value',
      section: 'Components and States',
      prompt: {
        en: 'The selector and offset are already correct. Fill in the outline value for a solid 3px focus ring in #0f172a.',
        da: 'Selektoren og forskydningen er allerede korrekte. Udfyld outline-værdien for en ubrudt fokusramme på 3px i #0f172a.',
      },
      language: 'css',
      code: '.button:focus-visible {\n    outline: {{answer}};\n    outline-offset: 3px;\n}',
      expected: '3px solid #0f172a',
      alternatives: [
        '3px #0f172a solid',
        'solid 3px #0f172a',
        'solid #0f172a 3px',
        '#0f172a 3px solid',
        '#0f172a solid 3px',
      ],
      explanation: {
        en: 'outline is a shorthand for width, style and colour, and those three parts may appear in any order. The rule targets .button itself with :focus-visible and moves the ring 3px away with outline-offset.',
        da: 'outline er et shorthand for bredde, stil og farve, og de tre dele må stå i vilkårlig rækkefølge. Reglen rammer .button selv med :focus-visible og flytter rammen 3px væk med outline-offset.',
      },
    }),
    b.tokens({
      slug: 'disabled-cursor',
      section: 'Components and States',
      prompt: {
        en: 'Complete the disabled state so the cursor shows that the button cannot be used.',
        da: 'Udfyld den deaktiverede tilstand, så markøren viser, at knappen ikke kan bruges.',
      },
      language: 'css',
      code: '.button:disabled {\n    opacity: 0.6;\n    cursor: {{cursor}};\n}',
      tokens: ['not-allowed', 'pointer', 'wait', 'grab'],
      answers: { cursor: 0 },
      explanation: {
        en: 'A disabled control uses cursor: not-allowed; pointer would invite a click that cannot work.',
        da: 'Et deaktiveret kontrolelement bruger cursor: not-allowed; pointer ville lokke til et klik, der ikke kan virke.',
      },
    }),
    b.bug({
      slug: 'hard-coded-literal',
      section: 'Components and States',
      prompt: {
        en: 'The team later changes `--colour-primary` in `:root`, but the buttons keep the old colour. Mark the line with the bug.',
        da: 'Teamet ændrer senere `--colour-primary` i `:root`, men knapperne beholder den gamle farve. Markér linjen med fejlen.',
      },
      language: 'css',
      code: ':root {\n    --colour-primary: #1d4ed8;\n}\n\n.button {\n    background: #1d4ed8;\n    color: white;\n}',
      line: 6,
      explanation: {
        en: 'Line 6 repeats the literal colour instead of using `var(--colour-primary)`. Components share the tokens, so a change in `:root` reaches every component that references them.',
        da: 'Linje 6 gentager farvekoden i stedet for at bruge `var(--colour-primary)`. Komponenter deler tokens, så en ændring i `:root` når frem til hver komponent, der refererer til dem.',
      },
    }),
    b.multi({
      slug: 'states-beyond-default',
      section: 'Components and States',
      prompt: {
        en: 'A component includes more than its default appearance. Which states may need their own definitions? Select all that apply.',
        da: 'En komponent består af mere end sit standardudseende. Hvilke tilstande kan have brug for egne definitioner? Vælg alle, der passer.',
      },
      options: [
        { en: 'Focus', da: 'Fokus' },
        { en: 'Disabled', da: 'Deaktiveret' },
        { en: 'Error', da: 'Fejl' },
        { en: 'How it looks while the browser window is resized', da: 'Hvordan den ser ud, når browservinduet ændrer størrelse' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Focus, disabled, error, loading and selected states can all need definitions; resizing the window is not a component state.',
        da: 'Tilstande som fokus, deaktiveret, fejl, indlæsning og valgt kan alle kræve definitioner; at ændre vinduets størrelse er ikke en komponenttilstand.',
      },
    }),
    b.matrix({
      slug: 'state-claims',
      section: 'Components and States',
      prompt: {
        en: 'A team is auditing its button component. Are these statements about the component’s states true or false?',
        da: 'Et team reviderer sin knapkomponent. Er disse udsagn om komponentens tilstande sande eller falske?',
      },
      rows: [
        [{ en: 'A component is fully described by its default appearance.', da: 'En komponent er fuldt beskrevet af sit standardudseende.' }, 1],
        [{ en: 'A focus state may need its own definition.', da: 'En fokustilstand kan have brug for sin egen definition.' }, 0],
        [{ en: 'A disabled state can change the cursor as well as the look.', da: 'En deaktiveret tilstand kan ændre markøren såvel som udseendet.' }, 0],
        [{ en: 'A selected state is handled by the browser and never needs styling.', da: 'En valgt tilstand håndteres af browseren og behøver aldrig styling.' }, 1],
      ],
      explanation: {
        en: 'The button needs more than its default look: focus, disabled, error, loading and selected states may each need definitions, and :disabled often also sets cursor: not-allowed.',
        da: 'Knappen behøver mere end sit standardudseende: fokus, deaktiveret, fejl, indlæsning og valgt kan hver især kræve definitioner, og :disabled sætter ofte også cursor: not-allowed.',
      },
    }),
    b.single({
      slug: 'token-change-propagates',
      section: 'Components and States',
      prompt: {
        en: 'The team changes the value of `--radius-control` in `:root`. What happens to the button?',
        da: 'Teamet ændrer værdien af `--radius-control` i `:root`. Hvad sker der med knappen?',
      },
      language: 'css',
      code: ':root {\n    --radius-control: 0.4rem;\n}\n\n.button {\n    border-radius: var(--radius-control);\n}',
      options: [
        { en: 'Its corners follow the new value, because the rule references the token.', da: 'Hjørnerne følger den nye værdi, fordi reglen refererer til tokenet.' },
        { en: 'Nothing; .button must also be edited by hand.', da: 'Ingenting; .button skal også redigeres i hånden.' },
        { en: 'The button keeps 0.4rem because the value was copied into its rule.', da: 'Knappen beholder 0.4rem, fordi værdien blev kopieret ind i dens regel.' },
        { en: 'The change only reaches buttons created after it.', da: 'Ændringen når kun knapper, der oprettes efter den.' },
      ],
      answer: 0,
      explanation: {
        en: 'The rule uses `var(--radius-control)`, so the named value changes in one place and every component that references it follows.',
        da: 'Reglen bruger `var(--radius-control)`, så den navngivne værdi ændres ét sted, og alle komponenter, der refererer til den, følger med.',
      },
    }),

    // Style Guide versus Design System
    b.categorise({
      slug: 'style-guide-or-system',
      section: 'Style Guide versus Design System',
      prompt: {
        en: 'A team is deciding whether its documentation is a style guide or a design system. Sort each item by whether it is core style-guide content or something a design system adds.',
        da: 'Et team vurderer, om deres dokumentation er en style guide eller et designsystem. Sortér hvert punkt efter, om det er kerneindhold i en style guide, eller noget et designsystem tilføjer.',
      },
      categories: [
        { en: 'Core style-guide content', da: 'Kerneindhold i en style guide' },
        { en: 'Added by a design system', da: 'Tilføjet af et designsystem' },
      ],
      items: [
        [{ en: 'The colour palette', da: 'Farvepaletten' }, 0],
        [{ en: 'Typography rules', da: 'Typografireglerne' }, 0],
        [{ en: 'Implemented components', da: 'Implementerede komponenter' }, 1],
        [{ en: 'Usage guidance', da: 'Vejledning i brug' }, 1],
        [{ en: 'Accessibility behaviour', da: 'Tilgængelighedsadfærd' }, 1],
        [{ en: 'Rules for maintaining the system', da: 'Regler for at vedligeholde systemet' }, 1],
      ],
      explanation: {
        en: 'A style guide documents presentation rules such as colours and typography. A design system can also include implemented components, interaction patterns, accessibility behaviour, usage guidance and maintenance rules; the two items left in the first category are exactly those presentation rules.',
        da: 'En style guide dokumenterer præsentationsregler som farver og typografi. Et designsystem kan også rumme implementerede komponenter, interaktionsmønstre, tilgængelighedsadfærd, brugsvejledning og vedligeholdelsesregler; de to punkter i første kategori er netop disse præsentationsregler.',
      },
    }),
    b.single({
      slug: 'style-guide-scope',
      section: 'Style Guide versus Design System',
      prompt: {
        en: 'A team’s website style guide lists the brand colours and typefaces. Which description is fair?',
        da: 'En virksomheds style guide til websitet lister brandfarverne og typografien. Hvilken beskrivelse passer?',
      },
      options: [
        { en: 'It documents presentation rules; a design system would also cover implemented components and usage guidance.', da: 'Den dokumenterer præsentationsregler; et designsystem ville også dække implementerede komponenter og brugsvejledning.' },
        { en: 'It is already a complete design system.', da: 'Den er allerede et komplet designsystem.' },
        { en: 'A design system cannot contain a style guide.', da: 'Et designsystem kan ikke rumme en style guide.' },
        { en: 'A style guide defines how the components behave in JavaScript.', da: 'En style guide definerer, hvordan komponenterne opfører sig i JavaScript.' },
      ],
      answer: 0,
      explanation: {
        en: 'Colours and typography are presentation rules, exactly what a style guide documents. The implemented components and guidance belong to the design system around it.',
        da: 'Farver og typografi er præsentationsregler, netop hvad en style guide dokumenterer. De implementerede komponenter og vejledningen hører til designsystemet omkring den.',
      },
    }),
    retire(b.single({
      slug: 'why-tokens',
      section: 'Style Guide versus Design System',
      prompt: {
        en: 'Why do components share design tokens instead of repeating the same literal values?',
        da: 'Hvorfor deler komponenter design tokens i stedet for at gentage de samme faste værdier?',
      },
      options: [
        { en: 'A named value can change in one place, and every component stays consistent.', da: 'En navngivet værdi kan ændres ét sted, og alle komponenter forbliver konsistente.' },
        { en: 'Custom properties make the browser render the page faster.', da: 'Custom properties får browseren til at rendere siden hurtigere.' },
        { en: 'Browsers only style elements whose rules use var().', da: 'Browsere styler kun elementer, hvis regler bruger `var()`.' },
        { en: 'Tokens are only for colours; spacing and radii must stay literal values.', da: 'Tokens er kun til farver; afstande og radius skal stå som faste værdier.' },
      ],
      answer: 0,
      explanation: {
        en: 'Tokens are reusable named values for colours, spacing and radii alike; sharing them is what keeps the interface consistent when a value changes.',
        da: 'Tokens er genbrugelige, navngivne værdier for både farver, afstande og radius; at dele dem er det, der holder grænsefladen konsistent, når en værdi ændres.',
      },
    })),
    b.single({
      slug: 'why-tokens-v2',
      section: 'Style Guide versus Design System',
      prompt: {
        en: 'The team changes `--space-medium` from 1rem to 1.5rem in `:root`. Why do both buttons that use the token update without editing their own rules?',
        da: 'Teamet ændrer `--space-medium` fra 1rem til 1.5rem i `:root`. Hvorfor opdateres begge knapper, der bruger tokenet, uden at deres egne regler redigeres?',
      },
      code: ':root {\n  --colour-primary: #1d4ed8;\n  --space-medium: 1rem;\n}\n\n.button {\n  background: var(--colour-primary);\n  padding: var(--space-medium);\n}\n\n.button-secondary {\n  background: white;\n  color: var(--colour-primary);\n  padding: var(--space-medium);\n}',
      language: 'css',
      options: [
        {
          en: 'The components reference the token with var(), so one change reaches every user of it.',
          da: 'Komponenterne refererer til tokenet med var(), så én ændring når alle, der bruger det.',
        },
        {
          en: 'Custom properties make the browser render the page faster.',
          da: 'Custom properties får browseren til at rendere siden hurtigere.',
        },
        {
          en: 'Browsers only style elements whose rules use var().',
          da: 'Browsere styler kun elementer, hvis regler bruger `var()`.',
        },
        {
          en: 'Tokens only work for colours; spacing must be repeated literally.',
          da: 'Tokens virker kun til farver; afstande skal gentages som faste værdier.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Tokens are reusable named values for colours, spacing and radii alike. Both rules read `--space-medium` through `var()`, so changing the token updates the computed padding in both components and keeps them consistent. The other options confuse tokens with performance or limit them to colour.',
        da: 'Tokens er genbrugelige, navngivne værdier for både farver, afstande og radius. Begge regler læser `--space-medium` gennem `var()`, så en ændring af tokenet opdaterer den beregnede padding i begge komponenter og holder dem konsistente. De øvrige valg forveksler tokens med ydeevne eller begrænser dem til farve.',
      },
    }),

    // Libraries and Frameworks
    b.categorise({
      slug: 'framework-roles',
      section: 'Libraries and Frameworks',
      prompt: {
        en: 'A team is choosing a UI approach. Sort each name by what it primarily provides.',
        da: 'Et team vælger en UI-tilgang. Sortér hvert navn efter, hvad det primært leverer.',
      },
      categories: [
        { en: 'A design system', da: 'Et designsystem' },
        { en: 'Reusable interface components', da: 'Genbrugelige interface-komponenter' },
        { en: 'Primarily utility classes', da: 'Primært utility-klasser' },
      ],
      items: [
        [{ en: 'Material Design', da: 'Material Design' }, 0],
        [{ en: 'Material UI', da: 'Material UI' }, 1],
        [{ en: 'Bootstrap', da: 'Bootstrap' }, 1],
        [{ en: 'Tailwind', da: 'Tailwind' }, 2],
      ],
      explanation: {
        en: 'Material Design is the design-system reference. Material UI and Bootstrap give the team ready-made interface components. Tailwind gives utility classes, so the team still has to assemble and own the components.',
        da: 'Material Design er reference-designsystemet. Material UI og Bootstrap giver teamet færdige interface-komponenter. Tailwind giver utility-klasser, så teamet stadig selv skal sammensætte og eje komponenterne.',
      },
    }),
    b.single({
      slug: 'tailwind-not-a-system',
      section: 'Libraries and Frameworks',
      prompt: {
        en: 'A team adds Tailwind to a project. Does the project now use a complete component system?',
        da: 'Et team tilføjer Tailwind til et projekt. Bruger projektet nu et komplet komponentsystem?',
      },
      options: [
        { en: 'No; Tailwind primarily provides utility classes, so a component system still has to be built or chosen.', da: 'Nej; Tailwind leverer primært utility-klasser, så et komponentsystem skal stadig bygges eller vælges.' },
        { en: 'Yes; Tailwind is a design system like Material Design.', da: 'Ja; Tailwind er et designsystem som Material Design.' },
        { en: 'Yes; utility classes enforce the accessibility behaviour automatically.', da: 'Ja; utility-klasser sikrer automatisk tilgængelighedsadfærden.' },
        { en: 'No; Tailwind is a style guide rather than a component library.', da: 'Nej; Tailwind er en style guide frem for et komponentbibliotek.' },
      ],
      answer: 0,
      explanation: {
        en: 'Using Tailwind does not automatically produce a complete component system; its utility classes are building blocks, not finished components with states and guidance.',
        da: 'At bruge Tailwind giver ikke automatisk et komplet komponentsystem; utility-klasserne er byggeklodser, ikke færdige komponenter med tilstande og vejledning.',
      },
    }),
    b.single({
      slug: 'bootstrap-not-guaranteed',
      section: 'Libraries and Frameworks',
      prompt: {
        en: 'A team builds its forms from Bootstrap’s ready-made components. What still depends on the team?',
        da: 'Et team bygger sine formularer med Bootstraps færdige komponenter. Hvad afhænger stadig af teamet?',
      },
      options: [
        { en: 'Accessibility and correct use; shared code enforces consistency, but not these.', da: 'Tilgængelighed og korrekt brug; delt kode sikrer konsistens, men ikke disse.' },
        { en: 'Nothing; ready-made components are always accessible.', da: 'Ingenting; færdige komponenter er altid tilgængelige.' },
        { en: 'Only the visual styling; Bootstrap handles accessibility and correct use.', da: 'Kun det visuelle udseende; Bootstrap håndterer tilgængelighed og korrekt brug.' },
        { en: 'Only browser support; shared code guarantees correct use.', da: 'Kun browserstøtte; delt kode garanterer korrekt brug.' },
      ],
      answer: 0,
      explanation: {
        en: 'Sharing code can enforce consistency, but accessibility and correct use still depend on the implementation and the context it is used in; ready-made components do not remove that responsibility.',
        da: 'At dele kode kan sikre konsistens, men tilgængelighed og korrekt brug afhænger stadig af implementeringen og den kontekst, den bruges i; færdige komponenter fjerner ikke det ansvar.',
      },
    }),
  ],
};
