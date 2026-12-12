import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.12-document-structuring';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `header`, `main`, and `footer`
    b.match({
      slug: 'page-region-jobs',
      section: '`header`, `main`, and `footer`',
      prompt: {
        en: 'Match each page-level region with the content it should hold.',
        da: 'Match hvert sideområde med det indhold, det skal indeholde.',
      },
      pairs: [
        [{ code: '<header>' }, { en: 'Introductory content such as a title, logo or navigation', da: 'Introduktionsindhold som en titel, et logo eller navigation' }],
        [{ code: '<main>' }, { en: 'The page’s unique main content, excluding repeated site-wide material', da: 'Sidens unikke hovedindhold uden det fælles materiale, der går igen på sitet' }],
        [{ code: '<footer>' }, { en: 'Closing information such as contact details, related links or copyright', da: 'Afsluttende information som kontaktoplysninger, relaterede links eller copyright' }],
      ],
      explanation: {
        en: '`header` introduces, `main` holds what is unique to this page, and `footer` closes with information such as contact details or copyright.',
        da: '`header` introducerer, `main` indeholder det, der er unikt for denne side, og `footer` afslutter med information som kontaktoplysninger eller copyright.',
      },
    }),
    b.single({
      slug: 'one-main-per-document',
      section: '`header`, `main`, and `footer`',
      prompt: {
        en: 'A page layout needs four different columns of content. How many visible `main` elements should the page have?',
        da: 'Et sidelayout har brug for fire forskellige indholdskolonner. Hvor mange synlige `main`-elementer bør siden have?',
      },
      options: [
        { en: 'One, holding the page’s unique content.', da: 'Ét, der indeholder sidens unikke indhold.' },
        { en: 'One per column, so each column is a landmark.', da: 'Ét pr. kolonne, så hver kolonne bliver et landmark.' },
        { en: 'Two: one for the top half and one for the bottom.', da: 'To: ét til den øverste og ét til den nederste halvdel.' },
        { en: 'As many as the page has sections.', da: 'Lige så mange, som siden har sektioner.' },
      ],
      answer: 0,
      explanation: {
        en: 'Normally a document has one visible `main` with its unique content; repeated site-wide material stays outside it. Columns are a layout concern, not separate main regions.',
        da: 'Et dokument har normalt ét synligt `main` med sit unikke indhold; det fælles materiale, der går igen på sitet, står uden for. Kolonner er et layoutspørgsmål, ikke separate hovedområder.',
      },
    }),
    { ...b.single({
      slug: 'article-header-scope',
      section: '`header`, `main`, and `footer`',
      prompt: {
        en: 'An `article` contains its own `header` with the story title. What is the scope of that `header`?',
        da: 'En `article` indeholder sin egen `header` med historiens titel. Hvad omfatter den `header`?',
      },
      options: [
        { en: 'It belongs to the article, not the whole page, and is not a page-level landmark.', da: 'Den hører til artiklen, ikke hele siden, og er ikke et landmark på sideniveau.' },
        { en: 'It becomes the page’s main header and replaces the outer one.', da: 'Den bliver sidens hovedheader og erstatter den ydre.' },
        { en: 'It is invalid; `header` may only appear once per page.', da: 'Den er ugyldig; `header` må kun forekomme én gang pr. side.' },
        { en: 'It belongs to the nearest `main` element.', da: 'Den hører til det nærmeste `main`-element.' },
      ],
      answer: 0,
      explanation: {
        en: 'A `header` inside an `article` belongs to that article and does not provide the same page-level landmark as a header outside sectioning content. It does not replace the page header.',
        da: 'En `header` inde i en `article` hører til den artikel og giver ikke samme landmark på sideniveau som en header uden for sectioning-indhold. Den erstatter ikke sidens header.',
      },
    }), retired: true },
    b.single({
      slug: 'article-header-scope.v2',
      section: '`header`, `main`, and `footer`',
      prompt: {
        en: 'Which statement describes the two headers in the page below?',
        da: 'Hvilket udsagn beskriver de to headere på siden nedenfor?',
      },
      code: '<body>\n    <header><h1>City Library</h1></header>\n    <main>\n        <article>\n            <header><h2>Longer opening hours</h2></header>\n            <p>The library now opens at 08:00.</p>\n        </article>\n    </main>\n</body>',
      language: 'html',
      options: [
        { en: 'The outer header is the page banner; the inner header belongs to the article and is not a page-level landmark.', da: 'Den ydre header er sidens banner; den indre header hører til artiklen og er ikke et landmark på sideniveau.' },
        { en: 'Both headers are page-level banner landmarks.', da: 'Begge headere er banner-landmarks på sideniveau.' },
        { en: 'The inner header replaces the outer page header.', da: 'Den indre header erstatter den ydre sideheader.' },
        { en: 'The inner header is invalid because a page may have only one header.', da: 'Den indre header er ugyldig, fordi en side kun må have én header.' },
      ],
      answer: 0,
      explanation: {
        en: 'A header directly inside body is the page banner. A header inside an article introduces that article and does not provide a page-level landmark; it does not replace the outer header.',
        da: 'En header direkte i body er sidens banner. En header inde i en article indleder den pågældende artikel og giver ikke et landmark på sideniveau; den erstatter ikke den ydre header.',
      },
    }),

    b.matrix({
      slug: 'landmark-scope',
      section: '`header`, `main`, and `footer`',
      prompt: {
        en: 'Does each arrangement give a page-level landmark?',
        da: 'Giver hver opstilling et landmark på sideniveau?',
      },
      rows: [
        [{ en: 'A `header` directly inside `body`', da: 'En `header` direkte i `body`' }, 0],
        [{ en: 'A `footer` directly inside `body`', da: 'En `footer` direkte i `body`' }, 0],
        [{ en: 'A `header` inside an `article`', da: 'En `header` inde i en `article`' }, 1],
        [{ en: 'A `footer` inside an `article`', da: 'En `footer` inde i en `article`' }, 1],
      ],
      columns: [
        { en: 'Page-level landmark', da: 'Landmark på sideniveau' },
        { en: 'Belongs to the article', da: 'Hører til artiklen' },
      ],
      explanation: {
        en: 'Directly inside body, header and footer give the page banner and contentinfo landmarks. Inside article, they introduce or close that article.',
        da: 'Direkte i body giver header og footer sidens landmarks med rollerne banner og contentinfo. Inde i article indleder eller afslutter de den pågældende artikel.',
      },
    }),

    // `nav`
    { ...b.single({
      slug: 'nav-versus-button',
      section: '`nav`',
      prompt: {
        en: 'A customer must submit an order by pressing a control. A colleague suggests `<nav>` with a styled link. Why is a `button` the right element?',
        da: 'En kunde skal afgive en ordre ved at trykke på et element. En kollega foreslår `<nav>` med et stylet link. Hvorfor er `button` det rigtige element?',
      },
      options: [
        { en: 'Submitting is an action, not navigation, and a real `button` already provides keyboard activation and focus.', da: 'At indsende er en handling, ikke navigation, og en rigtig `button` giver allerede tastaturaktivering og fokus.' },
        { en: 'A link becomes a button as soon as CSS gives it the same appearance.', da: 'Et link bliver en knap, så snart CSS giver det samme udseende.' },
        { en: 'A `nav` with a click handler supplies keyboard activation automatically.', da: 'En `nav` med en click-handler giver automatisk tastaturaktivering.' },
        { en: '`button` may only appear inside a `form`, so a link is the only option here.', da: '`button` må kun stå inde i en `form`, så et link er den eneste mulighed her.' },
      ],
      answer: 0,
      explanation: {
        en: 'Links navigate and buttons perform actions. A real `button` supplies keyboard activation and focus behaviour; CSS appearance, a click handler on another element, or a role does not add that behaviour.',
        da: 'Links navigerer, og knapper udfører handlinger. En rigtig `button` giver tastaturaktivering og fokusadfærd; CSS-udseende, en click-handler på et andet element eller en rolle tilføjer ikke den adfærd.',
      },
    }), retired: true },
    b.single({
      slug: 'nav-versus-button.v2',
      section: '`nav`',
      prompt: {
        en: 'The control below navigates to another page. Which replacement is best?',
        da: 'Kontrollen nedenfor navigerer til en anden side. Hvilken erstatning er bedst?',
      },
      code: '<button onclick="location.href=\'hours.html\'">Opening hours</button>',
      language: 'html',
      options: [
        { en: '<a href="hours.html">Opening hours</a>', da: '<a href="hours.html">Opening hours</a>' },
        { en: 'Keep the button but add role="link".', da: 'Behold knappen, men tilføj role="link".' },
        { en: 'Wrap the button in a nav element.', da: 'Læg knappen inde i et nav-element.' },
        { en: 'Add aria-current="page" to the button.', da: 'Tilføj aria-current="page" til knappen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Navigation is a link\'s job, so use an anchor with href. A button is for actions; role="link", a surrounding nav or aria-current does not turn the button into a real link with normal link behaviour.',
        da: 'Navigation er et links opgave, så brug et a-element med href. En knap er til handlinger; role="link", et omgivende nav eller aria-current gør ikke knappen til et rigtigt link med normal linkadfærd.',
      },
    }),

    { ...b.single({
      slug: 'two-nav-regions',
      section: '`nav`',
      prompt: {
        en: 'A page has a main navigation and a separate legal navigation. Both are `nav` elements. How do you make them distinguishable?',
        da: 'En side har en hovednavigation og en separat juridisk navigation. Begge er `nav`-elementer. Hvordan kan de skelnes fra hinanden?',
      },
      options: [
        { en: 'Give each a distinct accessible name, such as `aria-label="Main"` and `aria-label="Legal"`.', da: 'Giv hver et forskelligt tilgængeligt navn, for eksempel `aria-label="Main"` og `aria-label="Legal"`.' },
        { en: 'Give each a different `role` attribute.', da: 'Giv dem forskellige `role`-attributter.' },
        { en: 'Put the legal navigation inside the `footer` only.', da: 'Læg kun den juridiske navigation inde i `footer`.' },
        { en: 'Add a visible heading inside each `nav` instead.', da: 'Tilføj i stedet en synlig overskrift inde i hver `nav`.' },
      ],
      answer: 0,
      explanation: {
        en: 'Separate navigation regions need separate names, which `aria-label` gives them. Both already have the navigation role, so changing the role or moving one into the footer does not name them.',
        da: 'Forskellige navigationsområder skal have forskellige navne, og det giver `aria-label`. Begge har allerede navigation-rollen, så en ændret rolle eller flytning til footeren giver dem ikke navne.',
      },
    }), retired: true },
    b.single({
      slug: 'two-nav-regions.v2',
      section: '`nav`',
      prompt: {
        en: 'The legal navigation already contains the heading below. Which start tag gives the nav its accessible name from that heading?',
        da: 'Den juridiske navigation indeholder allerede overskriften nedenfor. Hvilken starttag giver navigationen sit tilgængelige navn fra overskriften?',
      },
      code: '<nav>\n    <h2 id="legal-heading">Legal</h2>\n    <ul>\n        <li><a href="terms.html">Terms</a></li>\n        <li><a href="privacy.html">Privacy</a></li>\n    </ul>\n</nav>',
      language: 'html',
      options: [
        { en: '<nav aria-labelledby="legal-heading">', da: '<nav aria-labelledby="legal-heading">' },
        { en: '<nav aria-label="Legal">', da: '<nav aria-label="Legal">' },
        { en: '<nav role="navigation">', da: '<nav role="navigation">' },
        { en: '<nav title="Legal">', da: '<nav title="Legal">' },
      ],
      answer: 0,
      explanation: {
        en: 'aria-labelledby points at the heading\'s id and reuses that visible text as the nav\'s accessible name. aria-label would create a separate name, the navigation role is already implicit, and title is not the preferred naming mechanism here.',
        da: 'aria-labelledby peger på overskriftens id og genbruger den synlige tekst som navigationens tilgængelige navn. aria-label ville skabe et separat navn, navigation-rollen er allerede implicit, og title er ikke den foretrukne navngivningsmekanisme her.',
      },
    }),

    { ...b.multi({
      slug: 'nav-guidance',
      section: '`nav`',
      prompt: {
        en: 'Which statements about `nav` are correct? Select all that apply.',
        da: 'Hvilke udsagn om `nav` er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Use `nav` for major navigation, not every group of links.', da: 'Brug `nav` til større navigation, ikke enhver gruppe links.' },
        { en: 'Shared navigation should keep a consistent order.', da: 'Fælles navigation bør have en fast rækkefølge.' },
        { en: '`aria-current="page"` can identify the current page, and CSS can style it visibly.', da: '`aria-current="page"` kan angive den aktuelle side, og CSS kan give den en synlig stil.' },
        { en: 'Every `div` containing two links should be a `nav`.', da: 'Enhver `div` med to links bør være en `nav`.' },
        { en: 'Navigation to another page should use a `button`.', da: 'Navigation til en anden side bør bruge en `button`.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`nav` marks major navigation and keeps a predictable order, with `aria-current` for the current page. Small incidental link groups stay ordinary links, and navigation uses links, not buttons.',
        da: '`nav` markerer større navigation og holder en forudsigelig rækkefølge, med `aria-current` til den aktuelle side. Små tilfældige linkgrupper forbliver almindelige links, og navigation bruger links, ikke knapper.',
      },
    }), retired: true },
    b.multi({
      slug: 'nav-guidance.v2',
      section: '`nav`',
      prompt: {
        en: 'The page has the navigation below. Which statements are correct? Select all that apply.',
        da: 'Siden har navigationen nedenfor. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<nav aria-label="Main">\n    <ul>\n        <li><a href="index.html" aria-current="page">Home</a></li>\n        <li><a href="hours.html">Opening hours</a></li>\n        <li><a href="contact.html">Contact</a></li>\n    </ul>\n</nav>',
      language: 'html',
      options: [
        { en: 'The aria-label gives this navigation region a distinct accessible name.', da: 'aria-label giver dette navigationsområde et særskilt tilgængeligt navn.' },
        { en: 'aria-current="page" marks the Home link as the current page.', da: 'aria-current="page" markerer Home-linket som den aktuelle side.' },
        { en: 'The ul is required for a nav to be valid.', da: 'Ul er påkrævet, for at et nav er gyldigt.' },
        { en: 'This nav should be replaced by a button because it contains links.', da: 'Dette nav bør erstattes af en knap, fordi det indeholder links.' },
        { en: 'A second navigation region on the same page should get a different accessible name.', da: 'Et andet navigationsområde på samme side skal have et andet tilgængeligt navn.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'nav marks a major navigation region; aria-label names it, and aria-current="page" identifies the current link. A list is optional, though it is useful when the links form a collection. Links remain links rather than buttons, and separate navigation regions need distinct names.',
        da: 'nav markerer et større navigationsområde; aria-label giver det et navn, og aria-current="page" angiver det aktuelle link. En liste er valgfri, men nyttig når linkene udgør en samling. Links forbliver links og bliver ikke knapper, og forskellige navigationsområder skal have forskellige navne.',
      },
    }),

    b.bug({
      slug: 'current-page-missing',
      section: '`nav`',
      prompt: {
        en: 'You are viewing index.html. Mark the line that needs an attribute to identify its link as the current page.',
        da: 'Du står på index.html. Markér den linje, hvor linket mangler en attribut, der angiver den aktuelle side.',
      },
      code: '<nav aria-label="Main">\n    <ul>\n        <li><a href="index.html">Home</a></li>\n        <li><a href="hours.html">Opening hours</a></li>\n    </ul>\n</nav>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'The link to the page being viewed needs `aria-current="page"` so the current page is identifiable. Without it, Home is just another link.',
        da: 'Linket til den side, brugeren står på, skal have `aria-current="page"`, så den aktuelle side kan genkendes. Uden det er Home bare endnu et link.',
      },
    }),

    // `section` and `article`
    b.categorise({
      slug: 'section-or-article',
      section: '`section` and `article`',
      prompt: {
        en: 'Should each piece of content be a `section` or an `article`?',
        da: 'Skal hvert indholdsstykke være en `section` eller en `article`?',
      },
      categories: [
        { en: '`section`', da: '`section`' },
        { en: '`article`', da: '`article`' },
      ],
      items: [
        [{ en: 'A themed group named "Library news" that contains several news stories', da: 'En temagruppe kaldet "Library news", der indeholder flere nyhedshistorier' }, 0],
        [{ en: 'A single forum post that makes sense on its own', da: 'Et enkelt forumindlæg, der giver mening i sig selv' }, 1],
        [{ en: 'A group of opening-hours information under the heading "Opening hours"', da: 'En gruppe åbningstidsoplysninger under overskriften "Opening hours"' }, 0],
        [{ en: 'One complete news story about longer opening hours', da: 'Én komplet nyhedshistorie om længere åbningstider' }, 1],
        [{ en: 'A collection of frequently asked questions under one heading', da: 'En samling ofte stillede spørgsmål under én overskrift' }, 0],
      ],
      explanation: {
        en: 'A `section` groups content around a theme and normally has a heading. An `article` is self-contained and would still make sense on its own, such as a post or a news story.',
        da: 'En `section` grupperer indhold omkring et tema og har normalt en overskrift. En `article` er selvstændig og giver stadig mening alene, som et indlæg eller en nyhedshistorie.',
      },
    }),
    b.single({
      slug: 'section-naming',
      section: '`section` and `article`',
      prompt: {
        en: 'The library news section has `<h2 id="news-heading">Library news</h2>` and should reuse that visible heading as its accessible name. Which `section` start tag does that?',
        da: 'Nyhedssektionen har `<h2 id="news-heading">Library news</h2>` og skal genbruge den synlige overskrift som sit tilgængelige navn. Hvilken `section`-starttag gør det?',
      },
      options: [
        { en: '`<section aria-labelledby="news-heading">`', da: '`<section aria-labelledby="news-heading">`' },
        { en: '`<section aria-label="Library news">`', da: '`<section aria-label="Library news">`' },
        { en: '`<section role="region">`', da: '`<section role="region">`' },
        { en: '`<section title="Library news">`', da: '`<section title="Library news">`' },
      ],
      answer: 0,
      explanation: {
        en: '`aria-labelledby` points at the heading’s id and takes the section’s accessible name from it, exposing the section as a named region. `aria-label` would create a second, separate name that can drift from the visible heading, and a bare `role="region"` supplies no name at all.',
        da: '`aria-labelledby` peger på overskriftens id og tager sektionens tilgængelige navn derfra, så sektionen fremstår som et navngivet område. `aria-label` ville skabe et ekstra, separat navn, der kan komme til at afvige fra den synlige overskrift, og en bar `role="region"` giver slet intet navn.',
      },
    }),
    { ...b.single({
      slug: 'article-contains-section',
      section: '`section` and `article`',
      prompt: {
        en: 'A long news story has an introduction, a background part and a conclusion, each with its own subheading. What structure is valid?',
        da: 'En lang nyhedshistorie har en introduktion, en baggrundsdel og en konklusion, hver med sin egen underoverskrift. Hvilken struktur er gyldig?',
      },
      options: [
        { en: 'An `article` containing `section` elements.', da: 'En `article`, der indeholder `section`-elementer.' },
        { en: 'An `article` may only contain paragraphs, never sections.', da: 'En `article` må kun indeholde afsnit, aldrig sektioner.' },
        { en: 'A `section` containing the `article`, never the other way round.', da: 'En `section`, der indeholder `article`, aldrig omvendt.' },
        { en: 'Three `article` elements, because every part is independent.', da: 'Tre `article`-elementer, fordi hver del er selvstændig.' },
      ],
      answer: 0,
      explanation: {
        en: 'A section may contain articles and an article may contain sections. The parts belong to the same story, so the story stays one `article` with `section` children.',
        da: 'En sektion kan indeholde artikler, og en artikel kan indeholde sektioner. Delene hører til samme historie, så historien forbliver én `article` med `section`-børn.',
      },
    }), retired: true },
    b.single({
      slug: 'article-contains-section.v2',
      section: '`section` and `article`',
      prompt: {
        en: 'Which statement about the structure of this news story is correct?',
        da: 'Hvilket udsagn om strukturen i denne nyhedshistorie er korrekt?',
      },
      code: '<article>\n    <h1>Longer opening hours</h1>\n    <p>The library now opens at 08:00.</p>\n    <section>\n        <h2>Background</h2>\n        <p>The change follows the summer survey.</p>\n    </section>\n    <section>\n        <h2>Conclusion</h2>\n        <p>The new hours start in June.</p>\n    </section>\n</article>',
      language: 'html',
      options: [
        { en: 'An article may contain sections for its parts.', da: 'En article kan indeholde sections til sine dele.' },
        { en: 'An article may only contain paragraphs, never sections.', da: 'En article må kun indeholde afsnit, aldrig sections.' },
        { en: 'A section must contain the article, never the other way round.', da: 'En section skal indeholde artiklen, aldrig omvendt.' },
        { en: 'Each section should be a separate article because it has a heading.', da: 'Hver section bør være en separat article, fordi den har en overskrift.' },
      ],
      answer: 0,
      explanation: {
        en: 'The parts belong to the same story, so one article contains sections for background and conclusion. A heading does not by itself make a part an independent article.',
        da: 'Delene hører til samme historie, så én article indeholder sections til baggrund og konklusion. En overskrift gør ikke i sig selv en del til en selvstændig article.',
      },
    }),

    { ...b.matrix({
      slug: 'section-article-facts',
      section: '`section` and `article`',
      prompt: {
        en: 'Is each statement about `section` and `article` true or false?',
        da: 'Er hvert udsagn om `section` og `article` sandt eller falsk?',
      },
      rows: [
        [{ en: 'A `section` normally has a heading.', da: 'En `section` har normalt en overskrift.' }, 0],
        [{ en: 'An `article` makes sense independently of its surroundings.', da: 'En `article` giver mening uafhængigt af sine omgivelser.' }, 0],
        [{ en: 'A section can contain articles.', da: 'En sektion kan indeholde artikler.' }, 0],
        [{ en: 'Every wrapper on a page should become a landmark.', da: 'Hver wrapper på en side bør blive et landmark.' }, 1],
        [{ en: 'A container used only for layout should be a `div`.', da: 'En container, der kun bruges til layout, bør være en `div`.' }, 0],
      ],
      explanation: {
        en: 'Sections and articles nest in both directions and a section normally has a heading. Layout-only wrappers do not need to become landmarks; that is what `div` is for.',
        da: 'Sektioner og artikler kan indlejres i begge retninger, og en sektion har normalt en overskrift. Wrappere, der kun bruges til layout, behøver ikke blive landmarks; det er netop, hvad `div` er til.',
      },
    }), retired: true },
    b.multi({
      slug: 'section-article-facts.v2',
      section: '`section` and `article`',
      prompt: {
        en: 'The page uses the section and article below. Which statements are correct? Select all that apply.',
        da: 'Siden bruger section og article nedenfor. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<section aria-labelledby="news-heading">\n    <h2 id="news-heading">Library news</h2>\n    <article>\n        <h3>Longer opening hours</h3>\n        <p>The library now opens at 08:00.</p>\n    </article>\n</section>',
      language: 'html',
      options: [
        { en: 'The section groups content around a theme.', da: 'Section grupperer indhold omkring et tema.' },
        { en: 'The article is self-contained and could make sense on its own.', da: 'Artiklen er selvstændig og giver mening alene.' },
        { en: 'The section contains the article.', da: 'Section indeholder artiklen.' },
        { en: 'Every wrapper on the page should become a landmark.', da: 'Hver wrapper på siden bør blive et landmark.' },
        { en: 'A layout-only container should be a div.', da: 'En container, der kun bruges til layout, bør være en div.' },
      ],
      answers: [0, 1, 2, 4],
      explanation: {
        en: 'The section groups the news theme around a heading, and the article is a self-contained story inside it. Layout-only wrappers do not need to become landmarks; that is what div is for.',
        da: 'Section grupperer nyhedstemaet omkring en overskrift, og artiklen er en selvstændig historie inde i den. Wrappere, der kun bruges til layout, behøver ikke blive landmarks; det er netop, hvad div er til.',
      },
    }),


    // `aside`
    { ...b.single({
      slug: 'aside-meaning',
      section: '`aside`',
      prompt: {
        en: 'What does the `aside` element mean?',
        da: 'Hvad betyder elementet `aside`?',
      },
      options: [
        { en: 'Related content that is separate from the main flow, such as background information.', da: 'Relateret indhold, der er adskilt fra hovedforløbet, som baggrundsinformation.' },
        { en: 'The right-hand column of a layout.', da: 'Den højre kolonne i et layout.' },
        { en: 'A second main-content area for related articles.', da: 'Et ekstra hovedindholdsområde til relaterede artikler.' },
        { en: 'A fixed panel that CSS must position on the right.', da: 'Et fast panel, som CSS skal placere til højre.' },
      ],
      answer: 0,
      explanation: {
        en: 'An aside is related to its surroundings but separate from the main flow. It does not mean “the right-hand column”; CSS decides where it appears.',
        da: 'En aside er relateret til omgivelserne men adskilt fra hovedforløbet. Det betyder ikke “den højre kolonne”; CSS bestemmer, hvor den vises.',
      },
    }), retired: true },
    b.single({
      slug: 'aside-meaning.v2',
      section: '`aside`',
      prompt: {
        en: 'The related-reading panel is useful background but not part of the article\'s main message. Which element should replace the div?',
        da: 'Panelet med relateret læsning er nyttig baggrund, men ikke en del af artiklens hovedbudskab. Hvilket element bør erstatte div?',
      },
      code: '<article>\n    <h1>Longer opening hours</h1>\n    <p>The library now opens at 08:00.</p>\n    <div class="related">\n        <h2>Related reading</h2>\n        <p>How the summer survey shaped the decision.</p>\n    </div>\n</article>',
      language: 'html',
      options: [
        { en: '<aside>', da: '<aside>' },
        { en: '<main>', da: '<main>' },
        { en: '<footer>', da: '<footer>' },
        { en: '<nav>', da: '<nav>' },
      ],
      answer: 0,
      explanation: {
        en: 'Use aside for related information that is separate from the main flow. main is the page\'s unique content, footer closes the page or article, and nav is for navigation.',
        da: 'Brug aside til relateret information, der er adskilt fra hovedforløbet. Main er sidens unikke indhold, footer afslutter siden eller artiklen, og nav er til navigation.',
      },
    }),

    b.single({
      slug: 'getting-here-aside',
      section: '`aside`',
      prompt: {
        en: 'On a library page, "Getting here" with the nearest bus stop sits next to the opening hours. It is useful background but not part of the main message. Which element fits?',
        da: 'På en biblioteksside står "Getting here" med det nærmeste busstoppested ved siden af åbningstiderne. Det er nyttig baggrund, men ikke en del af hovedbudskabet. Hvilket element passer?',
      },
      options: [
        { en: '`<aside>`', da: '`<aside>`' },
        { en: '`<main>`', da: '`<main>`' },
        { en: '`<footer>`', da: '`<footer>`' },
        { en: '`<nav>`', da: '`<nav>`' },
      ],
      answer: 0,
      explanation: {
        en: 'Use aside for related information you can read separately from the opening hours. It can sit inside the page’s main region; CSS controls where it appears.',
        da: 'Brug aside til relaterede oplysninger, du kan læse uafhængigt af åbningstiderne. Elementet kan stå i sidens main-område; CSS bestemmer, hvor det vises.',
      },
    }),
    { ...b.matrix({
      slug: 'aside-placement',
      section: '`aside`',
      prompt: {
        en: 'Is each statement about `aside` true or false?',
        da: 'Er hvert udsagn om `aside` sandt eller falsk?',
      },
      rows: [
        [{ en: 'An aside is related to its surrounding content.', da: 'En aside er relateret til sit omgivende indhold.' }, 0],
        [{ en: 'CSS decides where the aside appears visually.', da: 'CSS bestemmer, hvor asiden vises visuelt.' }, 0],
        [{ en: '`aside` guarantees that the content appears in a right-hand column.', da: '`aside` garanterer, at indholdet vises i en højre kolonne.' }, 1],
        [{ en: 'Content in an aside can be skipped without losing the page’s main message.', da: 'Indhold i en aside kan springes over uden at miste sidens hovedbudskab.' }, 0],
      ],
      explanation: {
        en: 'An aside is related but separate, and its placement is a CSS decision. Nothing about the element forces a right-hand column.',
        da: 'En aside er relateret men adskilt, og placeringen er en CSS-beslutning. Intet ved elementet tvinger en højre kolonne.',
      },
    }), retired: true },
    b.multi({
      slug: 'aside-placement.v2',
      section: '`aside`',
      prompt: {
        en: 'The page uses the aside and CSS below. Which statements are correct? Select all that apply.',
        da: 'Siden bruger aside og CSS\'en nedenfor. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<style>\n    main { display: grid; grid-template-columns: 2fr 1fr; }\n    aside { grid-column: 2; }\n</style>\n<main>\n    <h1>Opening hours</h1>\n    <p>Monday to Friday, 09:00–18:00.</p>\n    <aside aria-labelledby="travel-heading">\n        <h2 id="travel-heading">Getting here</h2>\n        <p>The nearest bus stop is Library Square.</p>\n    </aside>\n</main>',
      language: 'html',
      options: [
        { en: 'The aside is related to the page content.', da: 'Asiden er relateret til sidens indhold.' },
        { en: 'CSS places the aside in the second column.', da: 'CSS placerer asiden i den anden kolonne.' },
        { en: 'aside guarantees a right-hand column without CSS.', da: 'Aside garanterer en højre kolonne uden CSS.' },
        { en: 'The aside can be skipped without losing the main opening-hours message.', da: 'Asiden kan springes over uden at miste åbningstidernes hovedbudskab.' },
        { en: 'The aside is the page\'s main content region.', da: 'Asiden er sidens primære indholdsområde.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'The aside is related background, and the CSS grid places it in the second column. Nothing about aside forces a right-hand column, and the main opening-hours message remains in main without it.',
        da: 'Asiden er relateret baggrund, og CSS-griden placerer den i den anden kolonne. Intet ved aside tvinger en højre kolonne, og åbningstidernes hovedbudskab står stadig i main uden den.',
      },
    }),


    // `div` and `span`
    { ...b.single({
      slug: 'div-versus-span-display',
      section: '`div` and `span`',
      prompt: {
        en: 'What distinguishes `div` from `span` by default?',
        da: 'Hvad adskiller `div` fra `span` som standard?',
      },
      options: [
        { en: '`div` is block-level and `span` is inline.', da: '`div` er block-level, og `span` er inline.' },
        { en: '`div` is inline and `span` is block-level.', da: '`div` er inline, og `span` er block-level.' },
        { en: '`div` carries meaning and `span` does not.', da: '`div` bærer betydning, og `span` gør ikke.' },
        { en: '`span` may only appear inside a `p` element.', da: '`span` må kun forekomme inde i et `p`-element.' },
      ],
      answer: 0,
      explanation: {
        en: 'Neither element adds special content meaning; their default display differs, with `div` block-level and `span` inline. `span` is not restricted to paragraphs.',
        da: 'Ingen af elementerne tilføjer særlig indholdsmæssig betydning; deres standardvisning er forskellig, med `div` som block-level og `span` som inline. `span` er ikke begrænset til afsnit.',
      },
    }), retired: true },
    b.single({
      slug: 'div-versus-span-display.v2',
      section: '`div` and `span`',
      prompt: {
        en: 'What is wrong with this markup?',
        da: 'Hvad er der galt med denne markup?',
      },
      code: '<p>Status: <div class="badge">Open</div> until 18:00.</p>',
      language: 'html',
      options: [
        { en: 'div is block-level and cannot sit inside p; the parser closes the paragraph before it.', da: 'div er block-level og må ikke stå inde i p; parseren afslutter afsnittet før den.' },
        { en: 'span should be used because div carries more meaning than p.', da: 'Span bør bruges, fordi div bærer mere betydning end p.' },
        { en: 'div is inline and therefore disappears inside p.', da: 'Div er inline og forsvinder derfor inde i p.' },
        { en: 'Nothing; div and span are interchangeable inside p.', da: 'Intet; div og span kan bruges frit om hinanden inde i p.' },
      ],
      answer: 0,
      explanation: {
        en: 'A p element contains phrasing content, while div is block-level flow content. The parser closes the p before the div, so the badge breaks the sentence. Use span for an inline badge.',
        da: 'Et p-element indeholder phrasing-indhold, mens div er block-level flow-indhold. Parseren afslutter p før div, så badge-elementet bryder sætningen. Brug span til en inline-badge.',
      },
    }),

    b.single({
      slug: 'badge-span',
      section: '`div` and `span`',
      prompt: {
        en: 'Inside a sentence, the word "New" should be styled as a small badge without breaking the paragraph. Which element fits?',
        da: 'Inde i en sætning skal ordet "New" fremstå som et lille badge uden at bryde afsnittet. Hvilket element passer?',
      },
      options: [
        { en: '`<span class="badge">New</span>`', da: '`<span class="badge">New</span>`' },
        { en: '`<div class="badge">New</div>`', da: '`<div class="badge">New</div>`' },
        { en: '`<section class="badge">New</section>`', da: '`<section class="badge">New</section>`' },
        { en: '`<aside class="badge">New</aside>`', da: '`<aside class="badge">New</aside>`' },
      ],
      answer: 0,
      explanation: {
        en: 'span is inline by default and is valid inside p. div, section and aside are not allowed inside p, even if you make them look inline with CSS.',
        da: 'span er inline som standard og må stå i p. div, section og aside må ikke stå i p, heller ikke hvis CSS får dem til at se ud som inline-elementer.',
      },
    }),
    b.single({
      slug: 'role-button-limits',
      section: '`div` and `span`',
      prompt: {
        en: 'A `div` with `role="button"` is used as a button. Which behaviour does that role alone not supply?',
        da: 'En `div` med `role="button"` bruges som en knap. Hvilken adfærd giver rollen alene ikke?',
      },
      options: [
        { en: 'Keyboard activation and focus behaviour.', da: 'Tastaturaktivering og fokusadfærd.' },
        { en: 'The ability to receive a CSS class.', da: 'Muligheden for at få en CSS-klasse.' },
        { en: 'The ability to contain text.', da: 'Muligheden for at indeholde tekst.' },
        { en: 'A place in the document tree.', da: 'En plads i dokumenttræet.' },
      ],
      answer: 0,
      explanation: {
        en: 'A role describes what an element is but does not add behaviour. A real `button` already provides keyboard activation and focus; a `div` with a role does not.',
        da: 'En rolle beskriver, hvad et element er, men tilføjer ikke adfærd. En rigtig `button` giver allerede tastaturaktivering og fokus; en `div` med en rolle gør ikke.',
      },
    }),
    { ...b.multi({
      slug: 'meaningless-elements',
      section: '`div` and `span`',
      prompt: {
        en: 'Which statements about `div` and `span` are correct? Select all that apply.',
        da: 'Hvilke udsagn om `div` og `span` er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'They add no special content meaning.', da: 'De tilføjer ingen særlig indholdsmæssig betydning.' },
        { en: 'They are for grouping or styling when no more meaningful element fits.', da: 'De er til gruppering eller styling, når intet mere meningsfuldt element passer.' },
        { en: 'Changing an element’s CSS display changes its semantics.', da: 'At ændre et elements CSS-display ændrer dets semantik.' },
        { en: '`span` is inline by default.', da: '`span` er inline som standard.' },
        { en: '`div` should replace `section` whenever a heading is present.', da: '`div` bør erstatte `section`, når der er en overskrift.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: '`div` and `span` are generic grouping elements, block-level and inline respectively, for when nothing more meaningful fits. CSS display does not change meaning, and a headed thematic group belongs in `section`.',
        da: '`div` og `span` er generiske grupperingselementer, henholdsvis block-level og inline, til når intet mere meningsfuldt passer. CSS-display ændrer ikke betydningen, og en temagruppe med overskrift hører i `section`.',
      },
    }), retired: true },
    b.multi({
      slug: 'meaningless-elements.v2',
      section: '`div` and `span`',
      prompt: {
        en: 'The page uses the div and span below. Which statements are correct? Select all that apply.',
        da: 'Siden bruger div og span nedenfor. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<div class="notice">\n    <p><span class="badge">New</span> Saturday opening starts in June.</p>\n</div>',
      language: 'html',
      options: [
        { en: 'They add no special content meaning.', da: 'De tilføjer ingen særlig indholdsmæssig betydning.' },
        { en: 'They are for grouping or styling when no more meaningful element fits.', da: 'De er til gruppering eller styling, når intet mere meningsfuldt element passer.' },
        { en: 'Changing CSS display changes their semantics.', da: 'At ændre CSS-display ændrer deres semantik.' },
        { en: 'The span is inline by default.', da: 'Span er inline som standard.' },
        { en: 'The div should be replaced by section because it contains a paragraph.', da: 'Div bør erstattes af section, fordi den indeholder et afsnit.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'div and span are generic grouping elements with no special content meaning; div is block-level and span is inline by default. CSS display does not change semantics, and containing a paragraph does not make a wrapper a section.',
        da: 'div og span er generiske grupperingselementer uden særlig indholdsmæssig betydning; div er block-level, og span er inline som standard. CSS-display ændrer ikke semantikken, og det gør ikke en wrapper til en section, at den indeholder et afsnit.',
      },
    }),


    // Headings and reading order
    { ...b.tokens({
      slug: 'heading-hierarchy',
      section: 'Headings and reading order',
      prompt: {
        en: 'Complete the headings so the page has one top heading, its main sections one level below, and the subsection one level below its section.',
        da: 'Udfyld overskrifterne, så siden har én øverste overskrift, dens hovedsektioner står et niveau under, og undersektionen et niveau under sin sektion.',
      },
      code: '<header>\n    {{page}}>City Library</{{page}}>\n</header>\n<main>\n    <h2>Opening hours</h2>\n    <section>\n        <{{sub}}>Holiday hours</{{sub}}>\n    </section>\n</main>',
      tokens: ['h1', 'h2', 'h3', 'h4'],
      answers: { page: 0, sub: 2 },
      language: 'html',
      explanation: {
        en: 'This retired exercise omitted the opening < before the first blank. The intended headings were h1 for the page title and h3 for the subsection.',
        da: 'I denne udgåede øvelse manglede < før det første felt. Sidens titel skulle bruge h1 og underafsnittets overskrift h3.',
      },
    }), retired: true },
    b.tokens({
      slug: 'library-heading-levels',
      section: 'Headings and reading order',
      prompt: {
        en: 'Complete the HTML so City Library is the page’s main heading and Holiday hours is one heading level below Opening hours.',
        da: 'Udfyld HTML-koden, så City Library er sidens hovedoverskrift, og Holiday hours står ét overskriftsniveau under Opening hours.',
      },
      code: '<header>\n    <{{page}}>City Library</{{page}}>\n</header>\n<main>\n    <h2>Opening hours</h2>\n    <section>\n        <{{sub}}>Holiday hours</{{sub}}>\n    </section>\n</main>',
      tokens: ['h1', 'h2', 'h3', 'h4'],
      answers: { page: 0, sub: 2 },
      language: 'html',
      explanation: {
        en: 'Use h1 for the page’s main heading. Opening hours is an h2, so its subsection Holiday hours uses h3.',
        da: 'Brug h1 til sidens hovedoverskrift. Opening hours bruger h2, så underafsnittet Holiday hours får en h3-overskrift.',
      },
    }),
    // Retired: covered by library-heading-levels and heading-practice.v2.
    { ...b.single({
      slug: 'section-heading-level',
      section: 'Headings and reading order',
      prompt: {
        en: 'A page has one `h1` and several `h2` main sections. Inside one of those sections, a subsection begins. Which heading level keeps the hierarchy correct?',
        da: 'En side har én `h1` og flere `h2`-hovedsektioner. Inde i en af sektionerne begynder en undersektion. Hvilket overskriftsniveau holder hierarkiet korrekt?',
      },
      options: [
        { en: '`h3`', da: '`h3`' },
        { en: '`h2`', da: '`h2`' },
        { en: '`h1`', da: '`h1`' },
        { en: '`h4`', da: '`h4`' },
      ],
      answer: 0,
      explanation: {
        en: 'The subsection sits one level below its `h2` section, so it is an `h3`. A `section` element does not restart the heading count, so `h1` or `h2` would misrepresent the structure.',
        da: 'Undersektionen ligger et niveau under sin `h2`-sektion, så den er en `h3`. Et `section`-element starter ikke overskriftsniveauet forfra, så `h1` eller `h2` ville give en forkert struktur.',
      },
    }), retired: true },
    b.single({
      slug: 'source-order-reflow',
      section: 'Headings and reading order',
      prompt: {
        en: 'CSS moves the sidebar to the left, before the article. On a narrow screen the page becomes one column. What must the source order support?',
        da: 'CSS flytter sidepanelet til venstre, før artiklen. På en smal skærm bliver siden én kolonne. Hvad skal kildeordenen understøtte?',
      },
      options: [
        { en: 'A meaningful linear reading order, with sensible heading and keyboard navigation.', da: 'En meningsfuld lineær læserækkefølge med fornuftig overskrifts- og tastaturnavigation.' },
        { en: 'The visual order on the widest screen only.', da: 'Kun den visuelle rækkefølge på den bredeste skærm.' },
        { en: 'That all navigation comes last in the source.', da: 'At al navigation står sidst i kilden.' },
        { en: 'That the sidebar is always the first `main` element.', da: 'At sidepanelet altid er det første `main`-element.' },
      ],
      answer: 0,
      explanation: {
        en: 'Put headings, content and controls in a source order that makes sense on its own. Moving the sidebar with CSS need not change the order a screen reader or keyboard user encounters.',
        da: 'Placér overskrifter, indhold og kontroller i en rækkefølge i kildekoden, der giver mening i sig selv. CSS kan flytte sidepanelet uden at ændre den rækkefølge, en skærmlæser eller tastaturbruger møder.',
      },
    }),
    { ...b.matrix({
      slug: 'heading-practice',
      section: 'Headings and reading order',
      prompt: {
        en: 'Is each statement about headings and reading order true or false?',
        da: 'Er hvert udsagn om overskrifter og læserækkefølge sandt eller falsk?',
      },
      rows: [
        [{ en: 'Usually one `h1` introduces the page.', da: 'Normalt introducerer én `h1` siden.' }, 0],
        [{ en: 'A new `section` resets heading levels to `h1`.', da: 'En ny `section` nulstiller overskriftsniveauerne til `h1`.' }, 1],
        [{ en: 'Headings describe the hierarchy within the page regions.', da: 'Overskrifter beskriver hierarkiet inden for sidens områder.' }, 0],
        [{ en: 'Visual positioning should decide the source order.', da: 'Visuel placering bør bestemme kildeordenen.' }, 1],
      ],
      explanation: {
        en: 'One `h1` introduces the page, with `h2` for main sections and `h3` for subsections. A `section` does not reset the level, and the source should stay meaningful regardless of the visual layout.',
        da: 'Én `h1` introducerer siden, med `h2` til hovedsektioner og `h3` til undersektioner. En `section` nulstiller ikke niveauet, og kilden bør give mening uafhængigt af det visuelle layout.',
      },
    }), retired: true },
    b.multi({
      slug: 'heading-practice.v2',
      section: 'Headings and reading order',
      prompt: {
        en: 'The library page uses the outline below. Which statements about headings and reading order are correct? Select all that apply.',
        da: 'Bibliotekssiden bruger overskriftsstrukturen nedenfor. Hvilke udsagn om overskrifter og læserækkefølge er korrekte? Vælg alle, der passer.',
      },
      code: '<h1>City Library</h1>\n<h2>Opening hours</h2>\n<h3>Holiday hours</h3>\n<h2>Contact</h2>',
      language: 'html',
      options: [
        { en: 'One h1 introduces the page.', da: 'Én h1 introducerer siden.' },
        { en: 'A new section resets heading levels to h1.', da: 'En ny section nulstiller overskriftsniveauerne til h1.' },
        { en: 'Holiday hours is a subsection of Opening hours.', da: 'Holiday hours er et underafsnit til Opening hours.' },
        { en: 'Contact is a main section at the same level as Opening hours.', da: 'Contact er et hovedafsnit på samme niveau som Opening hours.' },
        { en: 'Visual positioning should decide the source order.', da: 'Visuel placering bør bestemme kildeordenen.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'The h1 introduces the page, the h2 headings are main sections, and Holiday hours is an h3 subsection of Opening hours. A section does not reset the heading level, and the source order should remain meaningful regardless of the visual layout.',
        da: 'H1 introducerer siden, h2-overskrifterne er hovedafsnit, og Holiday hours er en h3-undersektion til Opening hours. En section nulstiller ikke overskriftsniveauet, og kildeordenen bør give mening uafhængigt af det visuelle layout.',
      },
    }),

  ],
};
