import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.23-hosting-with-github-pages';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Publishing a Branch
    b.single({
      slug: 'pages-serves-static',
      section: 'Publishing a Branch',
      prompt: {
        en: 'A student pushes `index.html`, `css/style.css` and `app.js` to a GitHub repository and enables Pages for the repository root. What does GitHub Pages serve from that deployment?',
        da: 'En studerende sender `index.html`, `css/style.css` og `app.js` til et GitHub-repository og aktiverer Pages for repositoryets rod. Hvad serverer GitHub Pages fra den udrulning?',
      },
      options: [
        { en: 'Static website files from a GitHub repository.', da: 'Statiske webfiler fra et GitHub-repository.' },
        { en: 'Database records for a login form.', da: 'Databaseposter til en log ind-formular.' },
        { en: 'Only Markdown files, compiled on request.', da: 'Kun Markdown-filer, kompileret ved anmodning.' },
        { en: 'A custom backend for each visitor.', da: 'En egen backend til hver besøgende.' },
      ],
      answer: 0,
      explanation: {
        en: 'Pages serves the static files in the selected branch and folder: the HTML, CSS, JavaScript and assets. It does not run a database or a custom backend, and it does not compile Markdown on request.',
        da: 'Pages serverer de statiske filer i den valgte branch og mappe: HTML, CSS, JavaScript og ressourcer. Den kører hverken en database eller en egen backend og kompilerer ikke Markdown ved anmodning.',
      },
    }),
    b.single({
      slug: 'settings-pages-source',
      section: 'Publishing a Branch',
      prompt: {
        en: 'A student wants a simple deployment from the main branch root. Where are the branch and folder selected?',
        da: 'En studerende vil lave en simpel udrulning fra main-branchens rod. Hvor vælges branch og mappe?',
      },
      options: [
        { en: 'Settings → Pages', da: 'Settings → Pages' },
        { en: 'The repository\'s README', da: 'Repositoryets README' },
        { en: 'git config', da: 'git config' },
        { en: 'The browser\'s address bar', da: 'Browserens adresselinje' },
      ],
      answer: 0,
      explanation: {
        en: 'The student selects the branch and folder in Settings → Pages; for an index.html at the repository root, main with / (root) is the simple source.',
        da: 'Den studerende vælger branch og mappe i Settings → Pages; for en index.html i repositoryets rod er main med / (root) den simple kilde.',
      },
    }),
    b.single({
      slug: 'root-folder-choice',
      section: 'Publishing a Branch',
      prompt: {
        en: 'index.html sits in the repository root. Which deployment source fits?',
        da: 'index.html ligger i repositoryets rod. Hvilken udrulningskilde passer?',
      },
      options: [
        { en: 'main with / (root)', da: 'main med / (root)' },
        { en: 'main with /docs', da: 'main med /docs' },
        { en: 'gh-pages with /site', da: 'gh-pages med /site' },
        { en: 'A branch named www', da: 'En branch ved navn www' },
      ],
      answer: 0,
      explanation: {
        en: 'When index.html is in the repository root, choose main and / (root) in Settings → Pages.',
        da: 'Når index.html ligger i repositoryets rod, vælges main og / (root) i Settings → Pages.',
      },
    }),
    b.single({
      slug: 'actions-build',
      section: 'Publishing a Branch',
      prompt: {
        en: 'A site must be built before its files can be published. Which deployment source fits?',
        da: 'Et site skal bygges, før dets filer kan udgives. Hvilken udrulningskilde passer?',
      },
      options: [
        { en: 'GitHub Actions, which builds and deploys the files.', da: 'GitHub Actions, som bygger og udgiver filerne.' },
        { en: 'A branch and folder, with no build step.', da: 'En branch og mappe, uden byggetrin.' },
        { en: 'A custom backend that compiles the site.', da: 'En egen backend, der kompilerer sitet.' },
        { en: 'The visitor\'s browser, which builds on load.', da: 'Den besøgendes browser, som bygger ved indlæsning.' },
      ],
      answer: 0,
      explanation: {
        en: 'Other sites use GitHub Actions to build and deploy their files. The simple branch-and-folder source publishes the files as they are.',
        da: 'Andre sites bruger GitHub Actions til at bygge og udgive deres filer. Den simple kilde med branch og mappe udgiver filerne, som de er.',
      },
    }),
    b.single({
      slug: 'update-delay',
      section: 'Publishing a Branch',
      prompt: {
        en: 'A classmate pushes a fix, but the public site still shows the old page a minute later. What is the likely explanation?',
        da: 'En klassekammerat har sendt en rettelse med git push, men det offentlige site viser stadig den gamle side et minut senere. Hvad er den sandsynlige forklaring?',
      },
      options: [
        { en: 'Deployment takes time, and the change must reach the selected branch or workflow first.', da: 'Det tager tid at udrulle, og ændringen skal først nå den valgte branch eller arbejdsgang.' },
        { en: 'The repository must be renamed for every change.', da: 'Repositoryet skal omdøbes ved hver ændring.' },
        { en: 'Pages only updates the site when the repository is made public.', da: 'Pages opdaterer kun sitet, når repositoryet gøres offentligt.' },
        { en: 'The browser must be restarted between deploys.', da: 'Browseren skal genstartes mellem udrulninger.' },
      ],
      answer: 0,
      explanation: {
        en: 'An initial deployment takes time, and later changes must reach the selected branch or deployment workflow before they appear on the public site.',
        da: 'En første udrulning tager tid, og senere ændringer skal nå den valgte branch eller udrulningsarbejdsgang, før de vises på det offentlige site.',
      },
    }),
    b.match({
      slug: 'deployment-source-parts',
      section: 'Publishing a Branch',
      prompt: {
        en: 'A student compares a simple Pages deployment with a build-based one. Match each piece to its role.',
        da: 'En studerende sammenligner en simpel Pages-udrulning med en build-baseret. Match hver del med dens rolle.',
      },
      pairs: [
        [{ code: 'Settings → Pages' }, { en: 'Where the branch and folder are chosen.', da: 'Hvor branch og mappe vælges.' }],
        [{ code: 'main and / (root)' }, { en: 'The source when index.html sits in the repository root.', da: 'Kilden, når index.html ligger i repositoryets rod.' }],
        [{ code: 'GitHub Actions' }, { en: 'Builds and deploys the files.', da: 'Bygger og udgiver filerne.' }],
      ],
      explanation: {
        en: 'The simple deployment picks a branch and folder in Settings → Pages; main with / (root) fits an index.html in the repository root, and other sites use GitHub Actions to build and deploy.',
        da: 'Den simple udrulning vælger branch og mappe i Settings → Pages; main med / (root) passer, når index.html ligger i repositoryets rod, og andre sites bruger GitHub Actions til at bygge og udgive.',
      },
    }),
    b.matrix({
      slug: 'pages-facts',
      section: 'Publishing a Branch',
      prompt: {
        en: 'A student deploys a repository with `index.html` and a CSS file from the `main` branch. Is each statement about GitHub Pages true or false?',
        da: 'En studerende udgiver et repository med `index.html` og en CSS-fil fra `main`-branchen. Er hvert udsagn om GitHub Pages sandt eller falsk?',
      },
      rows: [
        [{ en: 'GitHub Pages runs a custom backend for storing accounts.', da: 'GitHub Pages kører en egen backend til at gemme konti.' }, 1],
        [{ en: 'The server sends HTML, CSS, JavaScript and assets.', da: 'Serveren sender HTML, CSS, JavaScript og ressourcer.' }, 0],
        [{ en: 'Only the main branch can ever be published.', da: 'Kun main-branchen kan nogensinde udgives.' }, 1],
        [{ en: 'Sites that need a build step can deploy with GitHub Actions.', da: 'Sites, der behøver et byggetrin, kan udrulles med GitHub Actions.' }, 0],
      ],
      explanation: {
        en: 'The deployed site is served as files: Pages runs no custom backend. Any selected branch can be the deployment source — main is just the common choice — and GitHub Actions covers sites that need a build.',
        da: 'Det udgivne site serveres som filer: Pages kører ingen egen backend. Enhver valgt branch kan være udrulningskilde — main er blot det almindelige valg — og GitHub Actions dækker sites, der skal bygges.',
      },
    }),

    // Committing and Pushing
    b.match({
      slug: 'git-command-meanings',
      section: 'Committing and Pushing',
      prompt: {
        en: 'Match each command to what it does in the publish workflow.',
        da: 'Match hver kommando med, hvad den gør i udgivelsesarbejdet.',
      },
      pairs: [
        [{ code: 'git add index.html css/style.css' }, { en: 'Stages the chosen changes.', da: 'Forbereder de valgte ændringer til næste commit.' }],
        [{ code: 'git commit -m "Style the home page"' }, { en: 'Records a local version.', da: 'Registrerer en lokal version.' }],
        [{ code: 'git push' }, { en: 'Sends the commits to the remote repository.', da: 'Sender commit\'ene til remote-repositoryet.' }],
      ],
      explanation: {
        en: 'add stages the chosen changes, commit records a local version, and push sends the commits to the remote — after which the selected deployment source can publish them.',
        da: 'add forbereder de valgte ændringer, commit registrerer en lokal version, og push sender commit\'ene til remote — hvorefter den valgte udrulningskilde kan udgive dem.',
      },
    }),
    b.single({
      slug: 'vscode-source-control',
      section: 'Committing and Pushing',
      prompt: {
        en: 'A classmate avoids the terminal. What can perform the same add, commit and push steps?',
        da: 'En klassekammerat undgår terminalen. Hvad kan udføre de samme add-, commit- og push-trin?',
      },
      options: [
        { en: 'VS Code\'s Source Control interface.', da: 'Source Control-panelet i VS Code.' },
        { en: 'The file explorer.', da: 'Filoversigten.' },
        { en: 'The browser\'s devtools.', da: 'Browserens devtools.' },
        { en: 'GitHub\'s search bar.', da: 'GitHubs søgelinje.' },
      ],
      answer: 0,
      explanation: {
        en: 'VS Code\'s Source Control interface can perform the equivalent operations: staging, committing and pushing.',
        da: 'Source Control-panelet i VS Code kan udføre de tilsvarende handlinger: forberede ændringer, lave commits og sende dem til remote.',
      },
    }),
    b.single({
      slug: 'offline-commit',
      section: 'Committing and Pushing',
      prompt: {
        en: 'On the train, a student stages and commits the changes but cannot publish. Which command completes the job once there is network?',
        da: 'I toget forbereder en studerende ændringerne og laver en commit, men kan ikke udgive. Hvilken kommando fuldfører jobbet, når der er netværk?',
      },
      options: [
        { en: 'git push', da: 'git push' },
        { en: 'git add', da: 'git add' },
        { en: 'git commit', da: 'git commit' },
        { en: 'git clone', da: 'git clone' },
      ],
      answer: 0,
      explanation: {
        en: 'add stages and commit records a local version; push sends the commits to the remote repository, which is what publishing needs.',
        da: 'add forbereder ændringerne, og commit registrerer en lokal version; push sender commit\'ene til remote-repositoryet, hvilket er det, udgivelsen behøver.',
      },
    }),
    b.single({
      slug: 'selective-add',
      section: 'Committing and Pushing',
      prompt: {
        en: 'A student runs `git add .` and accidentally stages notes.txt along with style.css. What does git add actually do with the files it is given?',
        da: 'En studerende kører `git add .` og kommer ved et uheld til at forberede notes.txt sammen med style.css. Hvad gør git add egentlig med de filer, den får?',
      },
      options: [
        { en: 'It stages exactly the files matched by the paths it is given for the next commit.', da: 'Den forbereder præcis de filer, som stierne peger på, til næste commit.' },
        { en: 'It uploads the files to the remote at once.', da: 'Den uploader filerne til remote med det samme.' },
        { en: 'It records a local version of the files.', da: 'Den registrerer en lokal version af filerne.' },
        { en: 'It publishes the files on the public site.', da: 'Den udgiver filerne på det offentlige site.' },
      ],
      answer: 0,
      explanation: {
        en: 'add stages exactly the files matched by its paths — nothing more. Commit records them locally, and only push sends anything to the remote.',
        da: 'add forbereder præcis de filer, som stierne peger på — intet mere. Commit registrerer dem lokalt, og kun push sender noget til remote.',
      },
    }),

    // URLs and Repository Paths
    b.single({
      slug: 'root-absolute-escapes',
      section: 'URLs and Repository Paths',
      prompt: {
        en: 'The site lives at https://alex.github.io/my-site/. A link on the home page has href="/about.html". Which page does the browser request?',
        da: 'Sitet ligger på https://alex.github.io/my-site/. Et link på forsiden har href="/about.html". Hvilken side beder browseren om?',
      },
      code: '<a href="/about.html">About</a>',
      language: 'html',
      options: [
        { en: 'https://alex.github.io/my-site/about.html', da: 'https://alex.github.io/my-site/about.html' },
        { en: 'https://alex.github.io/about.html', da: 'https://alex.github.io/about.html' },
        { en: 'https://my-site.github.io/about.html', da: 'https://my-site.github.io/about.html' },
        { en: 'https://alex.github.io/my-site/index.html', da: 'https://alex.github.io/my-site/index.html' },
      ],
      answer: 1,
      explanation: {
        en: 'A leading / resolves from the domain root, not the repository subpath. The browser requests https://alex.github.io/about.html, which is outside my-site/.',
        da: 'En indledende / fortolkes fra domænets rod, ikke repositoryets delsti. Browseren anmoder om https://alex.github.io/about.html, som er uden for my-site/.',
      },
    }),
    b.typed({
      slug: 'stylesheet-relative',
      section: 'URLs and Repository Paths',
      prompt: {
        en: 'Complete the href so the stylesheet loads from css/style.css inside the repository — not outside its subpath.',
        da: 'Udfyld href, så stylesheetet indlæses fra css/style.css inde i repositoryet — ikke uden for dets delsti.',
      },
      code: '<link rel="stylesheet" href="{{answer}}">',
      language: 'html',
      expected: 'css/style.css',
      alternatives: ['./css/style.css'],
      explanation: {
        en: 'A relative href stays inside my-site/ when resolved from the home page. A leading / would target https://alex.github.io/css/style.css, outside the repository subpath.',
        da: 'En relativ href forbliver inde i my-site/, når den opløses fra forsiden. En indledende / ville pege på https://alex.github.io/css/style.css, uden for repositoryets delsti.',
      },
    }),
    b.single({
      slug: 'computed-relative',
      section: 'URLs and Repository Paths',
      prompt: {
        en: 'From the home page at https://alex.github.io/my-site/, the browser follows a stylesheet link with href="css/style.css". Which URL is requested?',
        da: 'Fra forsiden på https://alex.github.io/my-site/ følger browseren et stylesheet-link med href="css/style.css". Hvilken URL bliver der anmodet om?',
      },
      code: '<link rel="stylesheet" href="css/style.css">',
      language: 'html',
      options: [
        { en: 'https://alex.github.io/my-site/css/style.css', da: 'https://alex.github.io/my-site/css/style.css' },
        { en: 'https://alex.github.io/css/style.css', da: 'https://alex.github.io/css/style.css' },
        { en: 'https://my-site.github.io/css/style.css', da: 'https://my-site.github.io/css/style.css' },
        { en: 'https://alex.github.io/my-site/', da: 'https://alex.github.io/my-site/' },
      ],
      answer: 0,
      explanation: {
        en: 'A relative path stays inside my-site/ when resolved from its home page, so the request goes to https://alex.github.io/my-site/css/style.css.',
        da: 'En relativ sti forbliver inde i my-site/, når den opløses fra forsiden, så anmodningen går til https://alex.github.io/my-site/css/style.css.',
      },
    }),
    b.single({
      slug: 'project-repo-url',
      section: 'URLs and Repository Paths',
      prompt: {
        en: 'Alex already publishes the account\'s root site from a repository named alex.github.io. A new repository is named portfolio. Where does its Pages site live?',
        da: 'Alex udgiver allerede kontoens site på topniveau fra et repository ved navn alex.github.io. Et nyt repository hedder portfolio. Hvor ligger dets Pages-site?',
      },
      options: [
        { en: 'https://alex.github.io/', da: 'https://alex.github.io/' },
        { en: 'https://alex.github.io/portfolio/', da: 'https://alex.github.io/portfolio/' },
        { en: 'https://portfolio.github.io/', da: 'https://portfolio.github.io/' },
        { en: 'https://github.com/alex/portfolio/', da: 'https://github.com/alex/portfolio/' },
      ],
      answer: 1,
      explanation: {
        en: 'Other repository sites normally live under their repository name: https://alex.github.io/portfolio/. Only a repository named alex.github.io provides the account\'s root site.',
        da: 'Andre repository-sites ligger normalt under deres repositorys navn: https://alex.github.io/portfolio/. Kun et repository ved navn alex.github.io leverer kontoens site på topniveau.',
      },
    }),

    // Static Hosting Alternatives
    b.single({
      slug: 'other-hosts',
      section: 'Static Hosting Alternatives',
      prompt: {
        en: 'The class considers moving its static site from GitHub Pages to another static host. What do the hosts have in common for that site?',
        da: 'Klassen overvejer at flytte sit statiske site fra GitHub Pages til en anden statisk hostingtjeneste. Hvad har tjenesterne til fælles for det site?',
      },
      options: [
        { en: 'They can serve the same static files.', da: 'De kan servere de samme statiske filer.' },
        { en: 'They add a database for form submissions.', da: 'De tilføjer en database til formularindsendelser.' },
        { en: 'They process login forms on the server.', da: 'De behandler log ind-formularer på serveren.' },
        { en: 'They require a different HTML structure.', da: 'De kræver en anden HTML-struktur.' },
      ],
      answer: 0,
      explanation: {
        en: 'Another static host can serve the same files. None of them automatically supplies the server-side functionality a static form might need.',
        da: 'En anden statisk host kan servere de samme filer. Ingen af dem leverer automatisk den funktionalitet på serveren, en statisk formular måtte mangle.',
      },
    }),
    b.categorise({
      slug: 'static-or-backend',
      section: 'Static Hosting Alternatives',
      prompt: {
        en: 'Sort each task by whether the static host itself can do it.',
        da: 'Sortér hver opgave efter, om den statiske host selv kan klare den.',
      },
      categories: [
        { en: 'A static host can do it', da: 'En statisk host kan det' },
        { en: 'It needs a custom backend', da: 'Det kræver en egen backend' },
      ],
      items: [
        [{ en: 'Serve index.html.', da: 'Servere index.html.' }, 0],
        [{ en: 'Send css/style.css to the browser.', da: 'Sende css/style.css til browseren.' }, 0],
        [{ en: 'Serve an image asset.', da: 'Servere et billede.' }, 0],
        [{ en: 'Store user accounts.', da: 'Gemme brugerkonti.' }, 1],
        [{ en: 'Process a login form.', da: 'Behandle en log ind-formular.' }, 1],
      ],
      explanation: {
        en: 'Serving files is exactly what a static host does; storing accounts or processing a login form needs a custom backend, which Pages does not run.',
        da: 'At servere filer er præcis, hvad en statisk host gør; at gemme konti eller behandle en log ind-formular kræver en egen backend, hvilket Pages ikke kører.',
      },
    }),
    b.multi({
      slug: 'no-backend-needed',
      section: 'Static Hosting Alternatives',
      prompt: {
        en: 'The class site is configured to deploy from its repository to a static host. Which tasks can it do without a custom backend? Select all that apply.',
        da: 'Klassens websted er sat op til at blive udgivet fra sit repository på en statisk hostingtjeneste. Hvilke opgaver kan det klare uden sin egen backend? Vælg alle, der passer.',
      },
      options: [
        { en: 'Publish new HTML by pushing a commit.', da: 'Udgive ny HTML ved at sende en commit med git push.' },
        { en: 'Update the stylesheet by pushing a commit.', da: 'Opdatere stylesheetet ved at sende en commit med git push.' },
        { en: 'Store visitor accounts.', da: 'Gemme besøgendes konti.' },
        { en: 'Process logins on the server.', da: 'Behandle log ind på serveren.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Publishing and updating files is static hosting\'s job; storing accounts or processing logins needs a custom backend, and changing host does not add it automatically.',
        da: 'At udgive og opdatere filer er statisk hostings opgave; at gemme konti eller behandle log ind kræver en egen backend, og at skifte host tilføjer den ikke automatisk.',
      },
    }),
  ],
};
