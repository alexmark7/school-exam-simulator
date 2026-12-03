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
    b.single({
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
        en: 'Headers and footers outside sectioning content become page-level landmarks. Inside an `article` they belong to that article instead.',
        da: 'Headere og footere uden for sectioning-indhold bliver landmarks på sideniveau. Inde i en `article` hører de i stedet til den artikel.',
      },
    }),

    // `nav`
    b.single({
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
    }),
    b.single({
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
    }),
    b.multi({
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
    }),
    b.bug({
      slug: 'current-page-missing',
      section: '`nav`',
      prompt: {
        en: 'The home link is on the current page, but assistive technology cannot tell. Mark the line that is missing its attribute.',
        da: 'Hjem-linket er på den aktuelle side, men hjælpemidler kan ikke se det. Markér den linje, hvor attributtet mangler.',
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
        en: 'The library news section has `<h2 id="news-heading">Library news</h2>` and needs an accessible name. Which `section` start tag names it from the heading?',
        da: 'Nyhedssektionen har `<h2 id="news-heading">Library news</h2>` og skal have et tilgængeligt navn. Hvilken `section`-starttag navngiver sektionen ud fra overskriften?',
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
    b.single({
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
    }),
    b.matrix({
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
    }),

    // `aside`
    b.single({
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
        en: 'The travel information supports the page but is separate from its main flow, which is what `aside` expresses. `main` is for the page’s unique main content, not for side information.',
        da: 'Rejseinformationen understøtter siden men er adskilt fra dens hovedforløb, og det udtrykker `aside`. `main` er til sidens unikke hovedindhold, ikke til sideinformation.',
      },
    }),
    b.matrix({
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
    }),

    // `div` and `span`
    b.single({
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
        en: 'A `span` is inline, so it stays inside the flow of the sentence, and it adds no meaning that would mislead. `div` and the other elements are block-level and would break the paragraph.',
        da: 'En `span` er inline, så den bliver i sætningens flow, og den tilføjer ingen betydning, der vildleder. `div` og de andre elementer er block-level og ville bryde afsnittet.',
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
    b.multi({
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
    b.single({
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
    }),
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
        en: 'The source should stay meaningful when read linearly or reached by keyboard, because visual layout, screen readers and narrow screens do not follow the CSS columns. Placing content by visual position alone can confuse that order.',
        da: 'Kilden skal give mening, når den læses lineært eller nås med tastaturet, fordi det visuelle layout, skærmlæsere og smalle skærme ikke følger CSS-kolonnerne. At placere indhold efter visuel position alene kan forvirre den rækkefølge.',
      },
    }),
    b.matrix({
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
    }),
  ],
};
