import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.21-aria';
const b = poolBuilder('web1', noteId, ['web1.web-accessibility']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Native Elements and Roles
    { ...b.single({
      slug: 'when-aria-needed',
      section: 'Native Elements and Roles',
      prompt: {
        en: 'HTML alone does not communicate the role, name or state of a custom star-rating widget. What does ARIA supply in that situation?',
        da: 'HTML alene udtrykker ikke rollen, navnet eller tilstanden for en selvbygget widget til stjernebedømmelse. Hvad tilfører ARIA i den situation?',
      },
      options: [
        { en: 'Accessibility semantics for role, name and state.', da: 'Tilgængelighedssemantik for rolle, navn og tilstand.' },
        { en: 'A nicer visual design for the widget.', da: 'Et pænere visuelt design til widgeten.' },
        { en: 'Faster loading of the page.', da: 'Hurtigere indlæsning af siden.' },
        { en: 'Extra keyboard shortcuts that work everywhere.', da: 'Ekstra tastaturgenveje, der virker overalt.' },
      ],
      answer: 0,
      explanation: {
        en: 'ARIA supplies accessibility semantics — role, name and state — when HTML alone does not communicate them. It adds no styling, no speed and no behaviour.',
        da: 'ARIA tilfører tilgængelighedssemantik — rolle, navn og tilstand — når HTML alene ikke udtrykker dem. Den tilføjer hverken udseende, hastighed eller adfærd.',
      },
    }), retired: true },
    b.single({
      slug: 'star-rating-semantics',
      section: 'Native Elements and Roles',
      prompt: {
        en: 'The widget is a single adjustable rating from 1 to 5, currently 3, changed with the arrow keys rather than as five separate choices. Which attributes on `#rating` expose the missing role, name and value to assistive technology?',
        da: 'Widgeten er én justerbar bedømmelse fra 1 til 5, i øjeblikket 3, som ændres med piletasterne og ikke som fem separate valg. Hvilke attributter på `#rating` udtrykker den manglende rolle, navn og værdi for hjælpeteknologi?',
      },
      code: '<div id="rating" class="rating">\n    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>\n</div>',
      language: 'html',
      options: [
        { en: '`role="slider" tabindex="0" aria-label="Rating" aria-valuemin="1" aria-valuemax="5" aria-valuenow="3"`', da: '`role="slider" tabindex="0" aria-label="Rating" aria-valuemin="1" aria-valuemax="5" aria-valuenow="3"`' },
        { en: '`role="button" aria-label="Rating" aria-pressed="true"`', da: '`role="button" aria-label="Rating" aria-pressed="true"`' },
        { en: '`role="img" aria-label="3 out of 5 stars"`', da: '`role="img" aria-label="3 out of 5 stars"`' },
        { en: '`aria-hidden="true" tabindex="0"`', da: '`aria-hidden="true" tabindex="0"`' },
      ],
      answer: 0,
      explanation: {
        en: 'A single adjustable rating maps to slider semantics: the label names it and `aria-valuemin`, `aria-valuemax` and `aria-valuenow` expose the range and current value. `role="button"` with `aria-pressed` describes a toggle, `role="img"` is static, and `aria-hidden="true"` removes the widget from the accessibility tree. ARIA still does not add arrow-key behaviour; JavaScript must implement it.',
        da: 'En enkelt justerbar bedømmelse svarer til slider-semantik: labelen giver den et navn, og `aria-valuemin`, `aria-valuemax` og `aria-valuenow` udtrykker intervallet og den aktuelle værdi. `role="button"` med `aria-pressed` beskriver en kontakt, `role="img"` er statisk, og `aria-hidden="true"` fjerner widgeten fra tilgængelighedstræet. ARIA tilføjer stadig ikke piletastadfærd; det skal JavaScript gøre.',
      },
    }),
    b.single({
      slug: 'role-button-no-behaviour',
      section: 'Native Elements and Roles',
      prompt: {
        en: 'Screen reader users hear "button", but pressing Enter does nothing. What did the role not supply?',
        da: 'Skærmlæserbrugere hører "button", men at trykke Enter gør intet. Hvad leverede rollen ikke?',
      },
      code: '<div role="button" tabindex="0">Save</div>',
      language: 'html',
      options: [
        { en: 'The click, Enter and Space behaviour.', da: 'Klik-, Enter- og Space-adfærden.' },
        { en: 'The button role announced to screen readers.', da: 'Den button-rolle, som skærmlæseren annoncerer.' },
        { en: 'The ability to receive focus.', da: 'Muligheden for at få fokus.' },
        { en: 'The accessible name "Save".', da: 'Det tilgængelige navn "Save".' },
      ],
      answer: 0,
      explanation: {
        en: '`role="button"` tells assistive technology that this is a button. `tabindex="0"` makes it reachable with Tab. A real `<button>` turns Enter or Space into activation; for this `div` you would have to add that behaviour yourself.',
        da: '`role="button"` fortæller hjælpemidler, at elementet er en knap. Med `tabindex="0"` kan du nå det med Tab. En almindelig `<button>` kan aktiveres med Enter eller mellemrum; på dette `div` skal du selv tilføje den adfærd.',
      },
    }),
    b.multi({
      slug: 'native-button-freebies',
      section: 'Native Elements and Roles',
      prompt: {
        en: 'What does the native button below provide without extra code? Select all that apply.',
        da: 'Hvad leverer den native button nedenfor uden ekstra kode? Vælg alle, der passer.',
      },
      code: '<button type="button">Save</button>',
      language: 'html',
      options: [
        { en: 'A role announced to screen readers.', da: 'En rolle, som skærmlæseren annoncerer.' },
        { en: 'The ability to receive focus.', da: 'Muligheden for at få fokus.' },
        { en: 'The expected keyboard activation.', da: 'Den forventede aktivering fra tastaturet.' },
        { en: 'It opens the attached panel automatically.', da: 'Den åbner automatisk det tilknyttede panel.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A `<button>` is announced as a button, can receive focus, and responds to Enter and Space. This button has no panel-opening behaviour configured.',
        da: 'En `<button>` bliver læst op som en knap, kan få fokus og reagerer på Enter og mellemrum. Denne knap er ikke sat op til at åbne et panel.',
      },
    }),
    b.matrix({
      slug: 'native-roles-true-false',
      section: 'Native Elements and Roles',
      prompt: {
        en: 'A developer writes `<div role="button" tabindex="0">Save</div>` and also uses a native `<button>`. Is each statement true or false?',
        da: 'En udvikler skriver `<div role="button" tabindex="0">Save</div>` og bruger også en native `<button>`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'role="button" gives the element button semantics.', da: 'role="button" giver elementet button-semantik.' }, 0],
        [{ en: 'role="button" makes Enter and Space work.', da: 'role="button" gør, at Enter og Space virker.' }, 1],
        [{ en: 'tabindex="0" makes a div focusable.', da: 'tabindex="0" gør et div-element fokuserbart.' }, 0],
        [{ en: 'A native button needs role="button" to be announced as a button.', da: 'En native button behøver role="button" for at blive annonceret som en knap.' }, 1],
      ],
      explanation: {
        en: 'The role communicates semantics only; the div still needs scripted Enter and Space behaviour, while `tabindex="0"` supplies focusability. A native button already announces itself and activates from the keyboard, so adding role="button" to it would be redundant.',
        da: 'Rollen udtrykker kun semantik; div-elementet skal stadig have kodet Enter- og Space-adfærd, mens `tabindex="0"` giver mulighed for at få fokus. En native button annoncerer sig allerede som knap og aktiveres fra tastaturet, så role="button" på den ville være overflødig.',
      },
    }),

    // Accessible Names
    b.match({
      slug: 'name-sources',
      section: 'Accessible Names',
      prompt: {
        en: 'Match each control to the source of its accessible name.',
        da: 'Match hver kontrol med kilden til dens tilgængelige navn.',
      },
      pairs: [
        [{ code: '<button type="button">Save changes</button>' }, { en: 'The visible text inside the element.', da: 'Den synlige tekst inde i elementet.' }],
        [{ code: '<button type="button" aria-label="Close">×</button>' }, { en: 'A string supplied directly on the control.', da: 'En streng, der sættes direkte på kontrollen.' }],
        [{ code: '<label id="email-label">Email</label>\n<input id="email" aria-labelledby="email-label">' }, { en: 'Existing text referred to by ID.', da: 'Eksisterende tekst, der henvises til via et ID.' }],
        [{ code: '<label for="name">Name</label>\n<input id="name">' }, { en: 'A connected visible label for the field.', da: 'En forbundet synlig etiket for feltet.' }],
      ],
      explanation: {
        en: 'Visible text often supplies the name. aria-label gives a string directly, aria-labelledby points at existing text by ID, and a label connected with for names the field. Prefer the visible, connected options.',
        da: 'Synlig tekst leverer ofte navnet. aria-label giver en streng direkte, aria-labelledby peger på eksisterende tekst via et ID, og en etiket forbundet med for navngiver feltet. Foretræk de synlige, forbundne muligheder.',
      },
    }),
    b.typed({
      slug: 'icon-button-name',
      section: 'Accessible Names',
      prompt: {
        en: 'Complete the button so screen readers announce it as Close, while the × stays out of the accessibility tree.',
        da: 'Udfyld knappen, så skærmlæsere annoncerer den som Close, mens ×-symbolet holdes uden for tilgængelighedstræet.',
      },
      code: '<button type="button" {{answer}}>\n    <span aria-hidden="true">×</span>\n</button>',
      language: 'html',
      expected: 'aria-label="Close"',
      alternatives: ["aria-label='Close'", 'aria-label=Close'],
      explanation: {
        en: 'An icon-only control needs another source of a name; aria-label supplies it as a string. The span itself is already hidden from the accessibility tree with aria-hidden="true".',
        da: 'En kontrol med kun et ikon skal have sit navn fra et andet sted; aria-label leverer det som en streng. Selve span-elementet er allerede skjult for tilgængelighedstræet med aria-hidden="true".',
      },
    }),
    b.multi({
      slug: 'usable-names',
      section: 'Accessible Names',
      prompt: {
        en: 'Which of these buttons have a usable accessible name? Select all that apply.',
        da: 'Hvilke af disse knapper har et brugbart tilgængeligt navn? Vælg alle, der passer.',
      },
      code: '<button type="button">Save changes</button>\n<button type="button" aria-label="Close"><span aria-hidden="true">×</span></button>\n<button type="button"><span aria-hidden="true">🔍</span></button>\n<button type="button" aria-label=""></button>',
      language: 'html',
      options: [
        { en: 'The first button', da: 'Den første knap' },
        { en: 'The second button', da: 'Den anden knap' },
        { en: 'The third button', da: 'Den tredje knap' },
        { en: 'The fourth button', da: 'Den fjerde knap' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The first gets its name from its visible text and the second from aria-label. The third hides its only content from the accessibility tree, and an empty aria-label names nothing.',
        da: 'Den første får navnet fra sin synlige tekst, den anden fra aria-label. Den tredje skjuler sit eneste indhold for tilgængelighedstræet, og en tom aria-label giver intet navn.',
      },
    }),
    b.single({
      slug: 'label-vs-labelledby',
      section: 'Accessible Names',
      prompt: {
        en: 'A developer is naming an icon-only button in a toolbar. When does `aria-label` make sense instead of `aria-labelledby`?',
        da: 'En udvikler skal navngive en ikonknap i en værktøjslinje. Hvornår giver `aria-label` mening i stedet for `aria-labelledby`?',
      },
      options: [
        { en: 'When there is no suitable existing text to point at.', da: 'Når der ikke er nogen passende eksisterende tekst at pege på.' },
        { en: 'Whenever possible, because it overrides everything.', da: 'Altid, hvis det er muligt, fordi den tilsidesætter alt.' },
        { en: 'When the visible text already names the control.', da: 'Når den synlige tekst allerede navngiver kontrollen.' },
        { en: 'When the control should stay out of the accessibility tree.', da: 'Når kontrollen skal holdes uden for tilgængelighedstræet.' },
      ],
      answer: 0,
      explanation: {
        en: '`aria-labelledby` refers to existing visible text by ID; `aria-label` supplies a string directly. The icon-only button has no suitable text to point at, so `aria-label` is appropriate. If a visible label exists, connect it instead, and never let the ARIA string contradict visible text.',
        da: '`aria-labelledby` henviser til eksisterende synlig tekst via et ID; `aria-label` giver en streng direkte. Ikonknappen har ingen passende tekst at pege på, så `aria-label` er passende. Hvis der findes en synlig label, skal den forbindes i stedet, og ARIA-strengen må aldrig modsige den synlige tekst.',
      },
    }),
    b.single({
      slug: 'contradicting-name',
      section: 'Accessible Names',
      prompt: {
        en: 'A panel is closed. Its toggle shows the visible text "Show details" but carries aria-label="Hide details". What is wrong?',
        da: 'Et panel er lukket. Knappen viser den synlige tekst "Show details", men har aria-label="Hide details". Hvad er galt?',
      },
      code: '<button type="button" aria-label="Hide details">\n    Show details\n</button>',
      language: 'html',
      options: [
        { en: 'The ARIA name contradicts the visible text.', da: 'ARIA-navnet modsiger den synlige tekst.' },
        { en: 'aria-label must never be used on a button.', da: 'aria-label må aldrig bruges på en knap.' },
        { en: 'The name is too long for screen readers.', da: 'Navnet er for langt til skærmlæsere.' },
        { en: 'Nothing; the browser fixes the mismatch automatically.', da: 'Intet; browseren retter automatisk uoverensstemmelsen.' },
      ],
      answer: 0,
      explanation: {
        en: 'An ARIA name should not contradict the visible text: users hearing "Hide details" cannot match it to the "Show details" they see. Prefer visible, connected labels.',
        da: 'Et ARIA-navn må ikke modsige den synlige tekst: brugere, der hører "Hide details", kan ikke knytte det til "Show details", som de ser. Foretræk synlige, forbundne etiketter.',
      },
    }),

    // Descriptions and States
    b.match({
      slug: 'describedby-states',
      section: 'Descriptions and States',
      prompt: {
        en: 'Match each attribute to what it communicates.',
        da: 'Match hver attribut med det, den udtrykker.',
      },
      pairs: [
        [{ code: 'aria-describedby="password-help"' }, { en: 'A description in addition to the name.', da: 'En beskrivelse ud over navnet.' }],
        [{ code: 'aria-checked="true"' }, { en: 'Whether the control is checked.', da: 'Om kontrollen er afkrydset.' }],
        [{ code: 'aria-selected="true"' }, { en: 'Whether the item is selected.', da: 'Om elementet er valgt.' }],
        [{ code: 'aria-invalid="true"' }, { en: 'Whether the value failed validation.', da: 'Om værdien fejlede validering.' }],
      ],
      explanation: {
        en: 'aria-describedby adds a description rather than replacing the name. aria-checked, aria-selected and aria-invalid communicate states — and their values must reflect the actual interface state.',
        da: 'aria-describedby tilføjer en beskrivelse i stedet for at erstatte navnet. aria-checked, aria-selected og aria-invalid udtrykker tilstande — og deres værdier skal afspejle grænsefladens faktiske tilstand.',
      },
    }),
    b.matrix({
      slug: 'descriptions-states-facts',
      section: 'Descriptions and States',
      prompt: {
        en: 'A custom checkbox uses `aria-checked`, and its help text is connected with `aria-describedby`. Is each statement true or false?',
        da: 'En selvbygget checkbox bruger `aria-checked`, og dens hjælpetekst er forbundet med `aria-describedby`. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'aria-describedby replaces the accessible name.', da: 'aria-describedby erstatter det tilgængelige navn.' }, 1],
        [{ en: 'State attributes such as aria-checked must reflect the actual interface state.', da: 'Tilstandsattributter som aria-checked skal afspejle grænsefladens faktiske tilstand.' }, 0],
        [{ en: 'aria-invalid marks a value that failed validation.', da: 'aria-invalid markerer en værdi, der fejlede validering.' }, 0],
        [{ en: 'ARIA states update themselves when the interface changes.', da: 'ARIA-tilstande opdaterer sig selv, når grænsefladen ændres.' }, 1],
      ],
      explanation: {
        en: '`aria-describedby` adds the help text as a description; it never replaces the checkbox name. `aria-checked` describes the real state, so JavaScript must update it — ARIA does not keep it in sync by itself. `aria-invalid` marks a value that failed validation.',
        da: '`aria-describedby` tilføjer hjælpeteksten som en beskrivelse; den erstatter aldrig checkboxens navn. `aria-checked` beskriver den faktiske tilstand, så JavaScript skal opdatere den — ARIA holder den ikke opdateret af sig selv. `aria-invalid` markerer en værdi, der fejlede validering.',
      },
    }),
    b.single({
      slug: 'expanded-sync',
      section: 'Descriptions and States',
      prompt: {
        en: 'The user clicks the button, and the script is about to show the panel. What must it do?',
        da: 'Brugeren klikker på knappen, og scriptet skal vise panelet. Hvad skal det gøre?',
      },
      code: '<button type="button" aria-expanded="false" aria-controls="details">\n    Show details\n</button>\n<div id="details" hidden>Additional information</div>',
      language: 'html',
      options: [
        { en: 'Set aria-expanded="true" and remove hidden, keeping both in sync.', da: 'Sæt aria-expanded="true" og fjern hidden, så begge følges ad.' },
        { en: 'Nothing; aria-expanded opens the panel by itself.', da: 'Intet; aria-expanded åbner panelet af sig selv.' },
        { en: 'Change aria-controls to point at the button.', da: 'Ændre aria-controls, så den peger på knappen.' },
        { en: 'Add role="button" to the panel.', da: 'Tilføje role="button" til panelet.' },
      ],
      answer: 0,
      explanation: {
        en: 'JavaScript must keep the visible content and aria-expanded in sync: set aria-expanded="true" and unhide the panel. ARIA does not open the panel by itself, and aria-controls only identifies the related element.',
        da: 'JavaScript skal holde det synlige indhold og aria-expanded opdateret sammen: sæt aria-expanded="true" og gør panelet synligt. ARIA åbner ikke panelet af sig selv, og aria-controls identificerer blot det relaterede element.',
      },
    }),

    // Live Regions
    b.single({
      slug: 'live-region-announce',
      section: 'Live Regions',
      prompt: {
        en: 'A page contains the status paragraph below from the start. After saving, JavaScript sets its text to "Saved". What do screen reader users experience?',
        da: 'En side indeholder statusafsnittet nedenfor fra starten. Efter gemning sætter JavaScript dets tekst til "Saved". Hvad oplever skærmlæserbrugere?',
      },
      code: '<p id="status" role="status"></p>',
      language: 'html',
      options: [
        { en: 'The update can be announced without focus moving.', da: 'Opdateringen kan annonceres, uden at fokus flyttes.' },
        { en: 'Focus jumps to the status paragraph.', da: 'Fokuset flyttes til statusafsnittet.' },
        { en: 'Nothing; screen readers ignore changes in paragraphs.', da: 'Intet; skærmlæsere ignorerer ændringer i afsnit.' },
        { en: 'The user must tab into the paragraph to hear it.', da: 'Brugeren skal tabulere ind i afsnittet for at høre det.' },
      ],
      answer: 0,
      explanation: {
        en: 'Changing the text of the existing role="status" region can announce a nonurgent update without moving focus.',
        da: 'At ændre teksten i den eksisterende region med role="status" kan annoncere en ikke-kritisk opdatering, uden at fokus flyttes.',
      },
    }),
    b.single({
      slug: 'alert-vs-status',
      section: 'Live Regions',
      prompt: {
        en: 'A destructive action fails and the user must act now. Which live region role fits?',
        da: 'En destruktiv handling fejler, og brugeren må handle nu. Hvilken live region-rolle passer?',
      },
      options: [
        { en: 'role="alert"', da: 'role="alert"' },
        { en: 'role="status"', da: 'role="status"' },
        { en: 'aria-hidden="true"', da: 'aria-hidden="true"' },
        { en: 'aria-describedby', da: 'aria-describedby' },
      ],
      answer: 0,
      explanation: {
        en: 'role="alert" is for urgent information. role="status" is for nonurgent updates, and unnecessary alerts can interrupt the user.',
        da: 'role="alert" er til kritisk information. role="status" er til ikke-kritiske opdateringer, og unødvendige advarsler kan afbryde brugeren.',
      },
    }),
    b.typed({
      slug: 'status-role',
      section: 'Live Regions',
      prompt: {
        en: 'Complete the paragraph so it announces nonurgent updates without moving focus.',
        da: 'Udfyld afsnittet, så det annoncerer ikke-kritiske opdateringer uden at flytte fokus.',
      },
      code: '<p id="status" {{answer}}></p>',
      language: 'html',
      expected: 'role="status"',
      alternatives: ["role='status'", 'role=status'],
      explanation: {
        en: 'role="status" makes an existing region announce text changes as nonurgent updates, with focus staying where it is. role="alert" would interrupt with urgent messaging.',
        da: 'role="status" gør, at en eksisterende region annoncerer tekstændringer som ikke-kritiske opdateringer, mens fokus bliver, hvor det er. role="alert" ville afbryde med kritiske beskeder.',
      },
    }),

    // Hiding Content
    b.single({
      slug: 'aria-hidden-visual',
      section: 'Hiding Content',
      prompt: {
        en: 'A decorative icon next to the text “Save” is marked `aria-hidden="true"`. What does that do to the icon?',
        da: 'Et dekorativt ikon ved siden af teksten “Save” er markeret med `aria-hidden="true"`. Hvad gør det ved ikonet?',
      },
      options: [
        { en: 'Removes content from the accessibility tree, but not from the visual layout.', da: 'Fjerner indhold fra tilgængelighedstræet, men ikke fra det visuelle layout.' },
        { en: 'Hides the content visually as well.', da: 'Skjuler også indholdet visuelt.' },
        { en: 'Prevents interaction with the content.', da: 'Forhindrer interaktion med indholdet.' },
        { en: 'Deletes the content from the DOM.', da: 'Sletter indholdet fra DOM\'en.' },
      ],
      answer: 0,
      explanation: {
        en: '`aria-hidden="true"` removes the icon from the accessibility tree only: it stays visible, and it does not disable focusable descendants. The adjacent “Save” text still names the button.',
        da: '`aria-hidden="true"` fjerner kun ikonet fra tilgængelighedstræet: det forbliver synligt, og attributten deaktiverer ikke fokuserbare efterkommere. Den tilstødende “Save”-tekst giver stadig knappen sit navn.',
      },
    }),
    b.single({
      slug: 'aria-hidden-focus-pitfall',
      section: 'Hiding Content',
      prompt: {
        en: 'A container has aria-hidden="true" but still contains a working link. What problem remains?',
        da: 'En container har aria-hidden="true", men indeholder stadig et fungerende link. Hvilket problem består?',
      },
      code: '<div aria-hidden="true">\n    <a href="/help">Help</a>\n</div>',
      language: 'html',
      options: [
        { en: 'Keyboard users can still tab to the link that screen readers cannot see.', da: 'Tastaturbrugere kan stadig nå linket med Tab, selv om skærmlæsere ikke kan se det.' },
        { en: 'The link stops working for everyone.', da: 'Linket holder op med at virke for alle.' },
        { en: 'The link disappears from the visual layout.', da: 'Linket forsvinder fra det visuelle layout.' },
        { en: 'Screen readers move focus to the link anyway.', da: 'Skærmlæsere flytter alligevel fokus til linket.' },
      ],
      answer: 0,
      explanation: {
        en: 'aria-hidden="true" does not disable focusable descendants: sighted keyboard users can still reach the link, while screen readers ignore it. Use hidden or inert when the content must be out of reach.',
        da: 'aria-hidden="true" deaktiverer ikke fokuserbare efterkommere: seende tastaturbrugere kan stadig nå linket, mens skærmlæsere ignorerer det. Brug hidden eller inert, når indholdet skal være uden for rækkevidde.',
      },
    }),
    b.categorise({
      slug: 'hide-mechanisms',
      section: 'Hiding Content',
      prompt: {
        en: 'Sort each effect under the mechanism that produces it.',
        da: 'Sortér hver virkning under den mekanisme, der giver den.',
      },
      categories: [
        { en: 'aria-hidden="true"', da: 'aria-hidden="true"' },
        { en: 'hidden attribute', da: 'hidden-attributten' },
        { en: 'inert', da: 'inert' },
      ],
      items: [
        [{ en: 'Content leaves the accessibility tree, but the visual layout and Tab order stay unchanged.', da: 'Indholdet forlader tilgængelighedstræet, men det visuelle layout og Tab-rækkefølgen er uændret.' }, 0],
        [{ en: 'A focusable link inside remains reachable with Tab even though screen readers ignore it.', da: 'Et fokuserbart link inde i indholdet kan stadig nås med Tab, selv om skærmlæsere ignorerer det.' }, 0],
        [{ en: 'Hides the content from the visible page, not only from the accessibility tree.', da: 'Skjuler indholdet på den synlige side, ikke kun i tilgængelighedstræet.' }, 1],
        [{ en: 'Prevents interaction with a subtree that is still visible.', da: 'Forhindrer interaktion med et undertræ, der stadig er synligt.' }, 2],
        [{ en: 'Removes the subtree from focus navigation while it is inactive.', da: 'Fjerner undertræet fra fokusnavigationen, mens det er inaktivt.' }, 2],
        [{ en: 'Removes the inactive subtree from the accessibility tree.', da: 'Fjerner det inaktive undertræ fra tilgængelighedstræet.' }, 2],
      ],
      explanation: {
        en: 'aria-hidden="true" only edits the accessibility tree, leaves focusable descendants alone and keeps the Tab order unchanged. hidden removes the content from the visible page, and inert prevents interaction and removes an inactive subtree from focus navigation and the accessibility tree.',
        da: 'aria-hidden="true" ændrer kun tilgængelighedstræet, lader fokuserbare efterkommere være og holder Tab-rækkefølgen uændret. hidden fjerner indholdet fra den synlige side, og inert forhindrer interaktion og fjerner et inaktivt undertræ fra fokusnavigation og tilgængelighedstræ.',
      },
    }),
  ],
};
