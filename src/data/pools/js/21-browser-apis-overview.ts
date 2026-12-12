import { poolBuilder } from '../builders';
import type { NotePool } from '../types';
import type { Question } from '../../../domain/types';

const noteId = 'web.js.21-browser-apis-overview';
const b = poolBuilder('web1', noteId, ['web1.dom-manipulation']);
const retire = (question: Question): Question => ({ ...question, retired: true });

export const pool: NotePool = {
  noteId,
  questions: [
    // Global entry points
    b.match({
      slug: 'global-purposes',
      section: 'Global entry points',
      prompt: {
        en: 'A page script needs the current URL, browser capabilities, the HTML document, session history and the window itself. Match each global object with its purpose.',
        da: 'Et script på siden skal bruge den aktuelle URL, browserens funktioner, HTML-dokumentet, sessionshistorikken og selve vinduet. Match hvert globalt objekt med dets formål.',
      },
      pairs: [
        [
          { en: 'window', da: 'window' },
          { en: 'The page’s browser window and the global environment', da: 'Sidens browservindue og det globale miljø' },
        ],
        [
          { en: 'document', da: 'document' },
          { en: 'The current HTML document', da: 'Det aktuelle HTML-dokument' },
        ],
        [
          { en: 'navigator', da: 'navigator' },
          { en: 'Browser capabilities such as clipboard and geolocation', da: 'Browserens funktioner som clipboard og geolocation' },
        ],
        [
          { en: 'location', da: 'location' },
          { en: 'The current URL and navigation', da: 'Den aktuelle URL og navigation' },
        ],
        [
          { en: 'history', da: 'history' },
          { en: 'Navigation in the session history', da: 'Navigation i sessionshistorikken' },
        ],
      ],
      explanation: {
        en: '`window` is the page’s browser window and global environment; `document` is the current HTML document; `navigator` exposes browser capabilities such as clipboard and geolocation; `location` is the current URL and navigation; `history` navigates the session history. All are available without imports in page scripts; workers have a different global environment.',
        da: '`window` er sidens browservindue og det globale miljø; `document` er det aktuelle HTML-dokument; `navigator` giver browserens funktioner som clipboard og geolocation; `location` er den aktuelle URL og navigation; `history` navigerer i sessionshistorikken. Alle kan bruges uden import i et script på siden; workers har et andet globalt miljø.',
      },
    }),
    b.single({
      slug: 'navigator-role',
      section: 'Global entry points',
      prompt: {
        en: 'You need the clipboard, geolocation and permission status in a page script. Which global object holds them?',
        da: 'Du skal bruge clipboard, geolocation og tilladelser i et script på siden. Hvilket globalt objekt rummer dem?',
      },
      options: [
        { en: 'navigator', da: 'navigator' },
        { en: 'document', da: 'document' },
        { en: 'location', da: 'location' },
        { en: 'history', da: 'history' },
      ],
      answer: 0,
      explanation: {
        en: 'navigator exposes browser capabilities: clipboard, geolocation, permissions and more.',
        da: 'navigator giver adgang til browserens funktioner: clipboard, geolocation, permissions med flere.',
      },
    }),
    b.matrix({
      slug: 'global-facts',
      section: 'Global entry points',
      prompt: {
        en: 'Is each statement about the browser globals true or false?',
        da: 'Er hvert udsagn om de globale browser-objekter sandt eller falsk?',
      },
      rows: [
        [
          { en: 'The browser globals are available without imports in page scripts.', da: 'De globale browser-objekter kan bruges uden import i script på siden.' },
          0,
        ],
        [
          { en: 'Top-level declarations in a module are local to that module.', da: 'Deklarationer på øverste niveau i et modul er lokale for modulet.' },
          0,
        ],
        [
          { en: 'Web workers have the same window object as a page.', da: 'Web workers har samme window-objekt som en side.' },
          1,
        ],
        [
          { en: 'localStorage and sessionStorage store values as strings.', da: 'localStorage og sessionStorage gemmer værdier som strenge.' },
          0,
        ],
      ],
      explanation: {
        en: 'Page scripts get the browser globals without any import statement. A variable declared at the top level of a module is local to that module, not global. Workers run without `window` and without the DOM `document`. `localStorage` and `sessionStorage` store every value as a string.',
        da: 'Scripts på siden får de globale browser-objekter uden nogen import-sætning. En variabel, der erklæres på øverste niveau i et modul, er lokal for det modul og ikke global. Workers kører uden `window` og uden DOM-`document`. `localStorage` og `sessionStorage` gemmer hver værdi som en streng.',
      },
    }),
    b.single({
      slug: 'worker-environment',
      section: 'Global entry points',
      prompt: {
        en: 'Your code runs inside a Web Worker. Which of these is NOT available there?',
        da: 'Din kode kører i en Web Worker. Hvilken af disse er IKKE tilgængelig dér?',
      },
      options: [
        { en: 'The window object and the DOM document', da: 'window-objektet og DOM-dokumentet' },
        { en: 'fetch for HTTP requests', da: 'fetch til HTTP-anmodninger' },
        { en: 'Timers such as setTimeout', da: 'Timere som setTimeout' },
        { en: 'console for developer output', da: 'console til udviklerudskrift' },
      ],
      answer: 0,
      explanation: {
        en: 'Workers have a different global environment with no `window` and no DOM `document`; `fetch`, timers and `console` are still there.',
        da: 'Workers har et andet globalt miljø uden `window` og uden DOM-`document`; `fetch`, timere og `console` findes stadig.',
      },
    }),

    // API categories
    b.match({
      slug: 'call-to-category',
      section: 'API categories',
      prompt: {
        en: 'Each call belongs to a browser API category. Match them.',
        da: 'Hvert kald hører til en browser-API-kategori. Match dem.',
      },
      pairs: [
        [
          { code: 'document.createElement("div")' },
          { en: 'Page structure: read and change elements', da: 'Sidestruktur: læs og ændr elementer' },
        ],
        [
          { code: 'fetch("https://api.example.com")' },
          { en: 'Network: exchange data with a server', da: 'Netværk: udveksl data med en server' },
        ],
        [
          { code: 'localStorage.setItem("cart", "3 items")' },
          { en: 'Storage: keep data locally', da: 'Lager: gem data lokalt' },
        ],
        [
          { code: 'requestAnimationFrame(draw)' },
          { en: 'Scheduling: delay work or update animations', da: 'Planlægning: udskyd arbejde eller opdatér animationer' },
        ],
        [
          { code: 'navigator.geolocation.getCurrentPosition(save)' },
          { en: 'Device access: obtain the position', da: 'Enhedsadgang: hent positionen' },
        ],
      ],
      explanation: {
        en: 'The DOM, Fetch, Web Storage, timers and geolocation are separate browser APIs for page structure, network, storage, scheduling and device access.',
        da: 'DOM, Fetch, Web Storage, timere og geolocation er separate browser-API\'er til sidestruktur, netværk, lager, planlægning og enhedsadgang.',
      },
    }),
    retire(b.categorise({
      slug: 'browser-vs-service',
      section: 'API categories',
      prompt: {
        en: 'Sort each item: is it a browser interface, or an HTTP service called through Fetch?',
        da: 'Sortér hvert punkt: er det en browser-grænseflade, eller en HTTP-tjeneste, der kaldes gennem Fetch?',
      },
      categories: [
        { en: 'Browser interface', da: 'Browser-grænseflade' },
        { en: 'HTTP service behind Fetch', da: 'HTTP-tjeneste bag Fetch' },
      ],
      items: [
        [{ en: 'document.querySelector("#form")', da: 'document.querySelector("#form")' }, 0],
        [{ en: 'navigator.clipboard', da: 'navigator.clipboard' }, 0],
        [
          { en: 'A REST endpoint that returns weather forecasts', da: 'Et REST-endepunkt, der returnerer vejrudsigter' },
          1,
        ],
        [{ en: 'The Fetch API itself', da: 'Fetch-API\'et selv' }, 0],
        [{ en: 'A JSON URL that lists products', da: 'En JSON-URL, der viser produkter' }, 1],
        [{ en: 'WebSocket', da: 'WebSocket' }, 0],
      ],
      explanation: {
        en: 'An HTTP service called through Fetch is often called a "web API" too, but it is a separate thing from the browser interface making the request.',
        da: 'En HTTP-tjeneste kaldet gennem Fetch kaldes også ofte en "web-API", men den er noget andet end browser-grænsefladen, der laver anmodningen.',
      },
    })),
    b.categorise({
      slug: 'browser-interface-versus-http-service',
      section: 'API categories',
      prompt: {
        en: 'A code review lists these items. Sort each one as a browser interface or an HTTP service called through Fetch.',
        da: 'En kodegennemgang opstiller disse punkter. Sortér hvert punkt som en browser-grænseflade eller en HTTP-tjeneste, der kaldes gennem Fetch.',
      },
      categories: [
        { en: 'Browser interface', da: 'Browser-grænseflade' },
        { en: 'HTTP service called through Fetch', da: 'HTTP-tjeneste kaldet gennem Fetch' },
      ],
      items: [
        [{ en: 'document.querySelector("#form")', da: 'document.querySelector("#form")' }, 0],
        [{ en: 'navigator.clipboard', da: 'navigator.clipboard' }, 0],
        [
          { en: 'A REST endpoint that returns weather forecasts', da: 'Et REST-endepunkt, der returnerer vejrudsigter' },
          1,
        ],
        [{ en: 'The Fetch API itself', da: 'Fetch-API\'et selv' }, 0],
        [{ en: 'A JSON URL that lists products', da: 'En JSON-URL, der viser produkter' }, 1],
        [{ en: 'new WebSocket("wss://chat.example")', da: 'new WebSocket("wss://chat.example")' }, 0],
      ],
      explanation: {
        en: '`document.querySelector`, `navigator.clipboard`, `fetch` and the `WebSocket` constructor are browser interfaces. The REST endpoint and the JSON URL are addresses of services the page calls; they are not browser APIs. A WebSocket connection is not an HTTP service behind Fetch.',
        da: '`document.querySelector`, `navigator.clipboard`, `fetch` og `WebSocket`-konstruktøren er browser-grænseflader. REST-endepunktet og JSON-URL\'en er adresser på tjenester, som siden kalder; de er ikke browser-API\'er. En WebSocket-forbindelse er ikke en HTTP-tjeneste bag Fetch.',
      },
    }),
    retire(b.multi({
      slug: 'category-pairings',
      section: 'API categories',
      prompt: {
        en: 'Which pairings of API and category are right? Select all that apply.',
        da: 'Hvilke kombinationer af API og kategori passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'IndexedDB — storage', da: 'IndexedDB — lager' },
        { en: 'WebSocket — network', da: 'WebSocket — netværk' },
        { en: 'Mutation Observer — observation of DOM changes', da: 'Mutation Observer — observation af DOM-ændringer' },
        { en: 'Web Audio — storage', da: 'Web Audio — lager' },
        { en: 'Service Worker — device access', da: 'Service Worker — enhedsadgang' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'IndexedDB stores data, WebSocket exchanges data with servers, and Mutation Observer reacts to DOM changes; Web Audio plays audio and Service Workers run background tasks.',
        da: 'IndexedDB gemmer data, WebSocket udveksler data med servere, og Mutation Observer reagerer på DOM-ændringer; Web Audio afspiller lyd, og Service Workers klarer opgaver i baggrunden.',
      },
    })),
    b.match({
      slug: 'task-to-api',
      section: 'API categories',
      prompt: {
        en: 'Match each task with the browser API that fits it.',
        da: 'Match hver opgave med det browser-API, der passer til den.',
      },
      pairs: [
        [
          { en: 'Keep a large product catalogue searchable offline', da: 'Hold en stor produktkatalog søgbar offline' },
          { en: 'IndexedDB', da: 'IndexedDB' },
        ],
        [
          { en: 'React when attributes or children change', da: 'Reagér, når attributter eller underordnede elementer ændres' },
          { en: 'MutationObserver', da: 'MutationObserver' },
        ],
        [
          { en: 'Play a short sound effect', da: 'Afspil en kort lydeffekt' },
          { en: 'Web Audio', da: 'Web Audio' },
        ],
        [
          { en: 'Intercept requests and serve cached pages', da: 'Opfang requests og server cachede sider' },
          { en: 'Service Worker', da: 'Service Worker' },
        ],
        [
          { en: 'Exchange messages over a persistent socket', da: 'Udveksl beskeder over en vedvarende socket' },
          { en: 'WebSocket', da: 'WebSocket' },
        ],
      ],
      explanation: {
        en: 'IndexedDB stores structured data for offline use; MutationObserver watches DOM changes; Web Audio plays and processes audio; a Service Worker runs in the background and can intercept requests; WebSocket keeps a persistent two-way connection.',
        da: 'IndexedDB gemmer strukturerede data til offline brug; MutationObserver overvåger DOM-ændringer; Web Audio afspiller og behandler lyd; en Service Worker kører i baggrunden og kan opfange requests; WebSocket holder en vedvarende tovejsforbindelse.',
      },
    }),
    b.single({
      slug: 'weather-service-confusion',
      section: 'API categories',
      prompt: {
        en: 'Your page uses `fetch()` to call a weather service at `api.weather.example`. Which statement is right?',
        da: 'Din side bruger `fetch()` til at kalde en vejrtjeneste på `api.weather.example`. Hvilket udsagn passer?',
      },
      options: [
        {
          en: 'The browser’s Fetch API is a browser interface; the weather service is an HTTP service it talks to.',
          da: 'Browserens Fetch-API er en browser-grænseflade; vejrtjenesten er en HTTP-tjeneste, den taler med.',
        },
        { en: 'The weather service and the Fetch API are the same thing.', da: 'Vejrtjenesten og Fetch-API\'et er det samme.' },
        { en: 'fetch() is a weather-specific browser feature.', da: 'fetch() er en browser-funktion kun til vejr.' },
        { en: 'The weather service runs inside the browser.', da: 'Vejrtjenesten kører inde i browseren.' },
      ],
      answer: 0,
      explanation: {
        en: 'An HTTP service called through Fetch is often called a "web API", but it is separate from the browser interface making the request.',
        da: 'En HTTP-tjeneste kaldet gennem Fetch kaldes ofte en "web-API", men den er adskilt fra browser-grænsefladen, der laver anmodningen.',
      },
    }),

    // Properties, methods, and events
    b.output({
      slug: 'url-properties',
      section: 'Properties, methods, and events',
      prompt: {
        en: 'Give both values in order.',
        da: 'Giv begge værdier i rækkefølge.',
      },
      code: 'const url = new URL("https://example.com/notes?topic=javascript");\nconsole.log(url.hostname);\nconsole.log(url.searchParams.get("topic"));',
      options: [
        'example.com\njavascript',
        'example.com/notes\njavascript',
        'https://example.com\njavascript',
        'example.com\ntopic=javascript',
      ],
      answer: 0,
      explanation: {
        en: 'hostname and searchParams are properties of the URL object; searchParams.get() is a method call that returns the value of a query parameter.',
        da: 'hostname og searchParams er egenskaber på URL-objektet; searchParams.get() er et metodekald, der returnerer værdien af en query-parameter.',
      },
    }),
    b.match({
      slug: 'member-roles',
      section: 'Properties, methods, and events',
      prompt: {
        en: 'Match each piece of code with its role.',
        da: 'Match hvert kodestykke med dets rolle.',
      },
      pairs: [
        [
          { code: 'document.title' },
          { en: 'A property you read', da: 'En egenskab, du læser' },
        ],
        [
          { code: 'document.addEventListener("visibilitychange", log)' },
          { en: 'A method you call to listen for an event', da: 'En metode, du kalder for at lytte efter en hændelse' },
        ],
        [
          { code: '"visibilitychange"' },
          { en: 'The name of an event the browser fires', da: 'Navnet på en hændelse, browseren udløser' },
        ],
        [
          { code: 'document.visibilityState' },
          { en: 'A property whose value changes', da: 'En egenskab, hvis værdi ændrer sig' },
        ],
      ],
      explanation: {
        en: '`title` and `visibilityState` are properties, `addEventListener()` is a method, and `"visibilitychange"` names an event.',
        da: '`title` og `visibilityState` er egenskaber, `addEventListener()` er en metode, og `"visibilitychange"` navngiver en hændelse.',
      },
    }),
    { ...b.single({
      slug: 'promise-vs-immediate',
      section: 'Properties, methods, and events',
      prompt: {
        en: 'Which call gives its result later, through a promise?',
        da: 'Hvilket kald giver sit resultat senere, gennem et løfte (promise)?',
      },
      options: [
        { en: 'await navigator.clipboard.writeText("Hello")', da: 'await navigator.clipboard.writeText("Hello")' },
        { en: 'console.log(document.title)', da: 'console.log(document.title)' },
        { en: 'new URL("https://example.com")', da: 'new URL("https://example.com")' },
        { en: 'localStorage.getItem("theme")', da: 'localStorage.getItem("theme")' },
      ],
      answer: 0,
      explanation: {
        en: 'Some browser methods return a result immediately; others, such as `clipboard.writeText()`, return a promise that reports success or failure later.',
        da: 'Nogle browser-metoder returnerer resultatet med det samme; andre, som `clipboard.writeText()`, returnerer et løfte (promise), som senere melder om succes eller fejl.',
      },
    }), retired: true },
    b.single({
      slug: 'promise-vs-immediate-write-text',
      section: 'Properties, methods, and events',
      prompt: {
        en: 'Which expression returns a promise for the clipboard write, before the result is awaited?',
        da: 'Hvilket udtryk returnerer et løfte for clipboard-skrivningen, før resultatet afventes?',
      },
      options: [
        { en: 'navigator.clipboard.writeText("Hello")', da: 'navigator.clipboard.writeText("Hello")' },
        { en: 'console.log(document.title)', da: 'console.log(document.title)' },
        { en: 'new URL("https://example.com")', da: 'new URL("https://example.com")' },
        { en: 'localStorage.getItem("theme")', da: 'localStorage.getItem("theme")' },
      ],
      answer: 0,
      explanation: {
        en: 'Some browser methods return a result immediately; others, such as `clipboard.writeText()`, return a promise that reports success or failure later. Awaiting that promise gives the resolved value only after it settles.',
        da: 'Nogle browser-metoder returnerer resultatet med det samme; andre, som `clipboard.writeText()`, returnerer et løfte (promise), som senere melder om succes eller fejl. Await på løftet giver først den opfyldte værdi, når det er afgjort.',
      },
    }),

    // Permissions and secure contexts
    { ...b.single({
      slug: 'clipboard-denied',
      section: 'Permissions and secure contexts',
      prompt: {
        en: 'A page has the copy button: it checks navigator.clipboard, then awaits writeText inside try/catch. The interface exists, but the user has denied permission. What does the page show?',
        da: 'En side har en kopiknap: den tjekker navigator.clipboard og afventer writeText i try/catch. Grænsefladen findes, men brugeren har nægtet tilladelse. Hvad viser siden?',
      },
      options: [
        {
          en: '"Copy was not allowed" — the rejected promise lands in catch',
          da: '"Copy was not allowed" — det afviste løfte ender i catch',
        },
        {
          en: '"Copied" — permission is checked by the operating system only',
          da: '"Copied" — tilladelsen tjekkes kun af operativsystemet',
        },
        {
          en: 'The message stays empty, because writeText succeeds silently.',
          da: 'Beskeden forbliver tom, fordi writeText lykkes i stilhed.',
        },
        {
          en: 'The page shows the manual fallback, because the feature check fails when permission is denied.',
          da: 'Siden viser den manuelle fallback, fordi funktionstjekket fejler, når tilladelsen nægtes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Availability is not success: a denied permission rejects the writeText promise, and the catch writes "Copy was not allowed".',
        da: 'At grænsefladen findes er ikke det samme som succes: nægtet tilladelse afviser writeText-løftet, og catch skriver "Copy was not allowed".',
      },
    }), retired: true },
    b.single({
      slug: 'clipboard-denied-with-handler',
      section: 'Permissions and secure contexts',
      prompt: {
        en: '`button` and `message` are existing elements. The page runs this copy button handler. `navigator.clipboard` exists, but the user has denied permission. What does the page show?',
        da: '`button` og `message` er eksisterende elementer. Siden kører denne handler for kopiknappen. `navigator.clipboard` findes, men brugeren har nægtet tilladelse. Hvad viser siden?',
      },
      code: 'button.addEventListener("click", async () => {\n    if (!navigator.clipboard) {\n        message.textContent = "Copy this text manually: Hello";\n        return;\n    }\n    try {\n        await navigator.clipboard.writeText("Hello");\n        message.textContent = "Copied";\n    } catch {\n        message.textContent = "Copy was not allowed";\n    }\n});',
      options: [
        {
          en: '"Copy was not allowed" — the rejected promise lands in catch',
          da: '"Copy was not allowed" — det afviste løfte ender i catch',
        },
        {
          en: '"Copied" — permission is checked by the operating system only',
          da: '"Copied" — tilladelsen tjekkes kun af operativsystemet',
        },
        {
          en: 'The message stays empty, because writeText succeeds silently.',
          da: 'Beskeden forbliver tom, fordi writeText lykkes i stilhed.',
        },
        {
          en: 'The page shows the manual fallback, because the feature check fails when permission is denied.',
          da: 'Siden viser den manuelle fallback, fordi funktionstjekket fejler, når tilladelsen nægtes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The feature check passes because `navigator.clipboard` exists, so control reaches `writeText`. A denied permission rejects that promise, and the catch writes `"Copy was not allowed"`.',
        da: 'Funktionstjekket består, fordi `navigator.clipboard` findes, så kørslen når `writeText`. Nægtet tilladelse afviser løftet, og catch skriver `"Copy was not allowed"`.',
      },
    }),
    b.bug({
      slug: 'missing-await',
      section: 'Permissions and secure contexts',
      prompt: {
        en: '`button` and `message` are existing elements. The page should show `"Copied"` only after `writeText` succeeds, but it can show `"Copied"` even when the write is rejected. Mark the line with the bug.',
        da: '`button` og `message` er eksisterende elementer. Siden skal først vise `"Copied"`, når `writeText` er lykkedes, men den kan vise `"Copied"`, selv om skrivningen afvises. Markér linjen med fejlen.',
      },
      code: 'button.addEventListener("click", async () => {\n    try {\n        navigator.clipboard.writeText("Hello");\n        message.textContent = "Copied";\n    } catch {\n        message.textContent = "Copy was not allowed";\n    }\n});',
      line: 3,
      explanation: {
        en: 'Without await, the handler moves on before the promise settles, so "Copied" appears immediately and the rejection is not caught; await the writeText call.',
        da: 'Uden await fortsætter handleren, før løftet er afgjort, så "Copied" vises med det samme, og afvisningen fanges ikke; afvent writeText-kaldet.',
      },
    }),
    { ...b.matrix({
      slug: 'permission-facts',
      section: 'Permissions and secure contexts',
      prompt: {
        en: 'Is each statement about permissions and secure contexts true or false?',
        da: 'Er hvert udsagn om tilladelser og sikre kontekster sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Clipboard and location may require HTTPS or a trustworthy local environment.',
            da: 'Clipboard og location kan kræve HTTPS eller et troværdigt lokalt miljø.',
          },
          0,
        ],
        [
          { en: 'An API being available guarantees that a call will succeed.', da: 'At et API findes garanterer, at et kald lykkes.' },
          1,
        ],
        [
          {
            en: 'Some capabilities also need a user action, such as a click.',
            da: 'Nogle evner kræver også en brugerhandling, for eksempel et klik.',
          },
          0,
        ],
        [
          { en: 'If navigator.clipboard exists, writeText can never fail.', da: 'Hvis navigator.clipboard findes, kan writeText aldrig fejle.' },
          1,
        ],
      ],
      explanation: {
        en: 'Secure context, user permission and sometimes a user action are all required; availability alone does not guarantee success.',
        da: 'Sikker kontekst, brugertilladelse og nogle gange en brugerhandling er alle nødvendige; at API\'et findes garanterer ikke succes.',
      },
    }), retired: true },
    b.matrix({
      slug: 'permission-facts-secure-context-apis',
      section: 'Permissions and secure contexts',
      prompt: {
        en: 'Is each statement about secure-context browser APIs and their permissions true or false?',
        da: 'Er hvert udsagn om browser-API’er i sikre kontekster og deres tilladelser sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Clipboard and navigator.geolocation may require HTTPS or a trustworthy local environment.',
            da: 'Clipboard og navigator.geolocation kan kræve HTTPS eller et troværdigt lokalt miljø.',
          },
          0,
        ],
        [
          { en: 'An API being available guarantees that a call will succeed.', da: 'At et API findes garanterer, at et kald lykkes.' },
          1,
        ],
        [
          {
            en: 'Some capabilities also need a user action, such as a click.',
            da: 'Nogle funktioner kræver også en brugerhandling, for eksempel et klik.',
          },
          0,
        ],
        [
          { en: 'If navigator.clipboard exists, writeText can never fail.', da: 'Hvis navigator.clipboard findes, kan writeText aldrig fejle.' },
          1,
        ],
      ],
      explanation: {
        en: 'A secure context, user permission and sometimes a user action are required; availability alone does not guarantee success. `navigator.geolocation` is the secure-context API here, not the `location` object that describes the current URL.',
        da: 'En sikker kontekst, brugertilladelse og nogle gange en brugerhandling er nødvendige; at API\'et findes garanterer ikke succes. `navigator.geolocation` er secure-context-API\'et her, ikke `location`-objektet, der beskriver den aktuelle URL.',
      },
    }),
    b.single({
      slug: 'user-action-supplier',
      section: 'Permissions and secure contexts',
      prompt: {
        en: '`button` and `message` are existing elements. In this code, what supplies the "user action" that clipboard access may require?',
        da: '`button` og `message` er eksisterende elementer. I denne kode, hvad leverer den "brugerhandling", som clipboard-adgang kan kræve?',
      },
      code: 'button.addEventListener("click", async () => {\n    if (!navigator.clipboard) {\n        message.textContent = "Copy this text manually: Hello";\n        return;\n    }\n    try {\n        await navigator.clipboard.writeText("Hello");\n        message.textContent = "Copied";\n    } catch {\n        message.textContent = "Copy was not allowed";\n    }\n});',
      options: [
        { en: 'The click on the button that starts the listener', da: 'Klikket på knappen, der starter lytteren' },
        { en: 'The await keyword itself', da: 'Nøgleordet await selv' },
        { en: 'The try/catch block', da: 'try/catch-blokken' },
        { en: 'The assignment to textContent', da: 'Tildelingen til textContent' },
      ],
      answer: 0,
      explanation: {
        en: 'The listener runs because the user clicked, and that user gesture is what the clipboard permission can require.',
        da: 'Lytteren kører, fordi brugeren klikkede, og den brugerhandling kan clipboard-tilladelsen kræve.',
      },
    }),
    b.multi({
      slug: 'why-clipboard-fails',
      section: 'Permissions and secure contexts',
      prompt: {
        en: 'A browser supports `navigator.clipboard`, yet clipboard access can still fail on a particular page. Why? Select all that apply.',
        da: 'En browser understøtter `navigator.clipboard`, men clipboard-adgang kan stadig fejle på en bestemt side. Hvorfor? Vælg alle, der passer.',
      },
      options: [
        { en: 'The page is not in a secure context (no HTTPS).', da: 'Siden er ikke i en sikker kontekst (ingen HTTPS).' },
        { en: 'The user has not granted permission.', da: 'Brugeren har ikke givet tilladelse.' },
        {
          en: 'The operation was rejected for another browser-specific reason.',
          da: 'Operationen blev afvist af en anden, browserafhængig årsag.',
        },
        {
          en: 'The API availability always guarantees success, so it cannot fail.',
          da: 'At API\'et findes garanterer altid succes, så kaldet kan ikke fejle.',
        },
        {
          en: 'JavaScript has no way to catch a rejected clipboard call.',
          da: 'JavaScript kan slet ikke fange en afvist clipboard-anmodning.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Secure context, permission and other browser rules can all reject the call; a catch block exists exactly for those rejections. Plain HTTP outside a potentially trustworthy origin such as localhost is not a secure context.',
        da: 'Sikker kontekst, tilladelse og andre browserregler kan alle afvise kaldet; en catch-blok findes netop til den slags afvisninger. Almindelig HTTP uden for et potentielt troværdigt origin som localhost er ikke en sikker kontekst.',
      },
    }),

    // Feature detection
    b.typed({
      slug: 'geolocation-detection',
      section: 'Feature detection',
      prompt: {
        en: 'Write the condition that checks whether the geolocation interface exists on `navigator`.',
        da: 'Skriv betingelsen, der tjekker, om geolocation-grænsefladen findes på `navigator`.',
      },
      code: 'if ({{answer}}) {\n    console.log("Geolocation interface is available");\n}',
      expected: '"geolocation" in navigator',
      alternatives: [
        "'geolocation' in navigator",
        'navigator.geolocation !== undefined',
        'typeof navigator.geolocation !== "undefined"',
        'navigator.geolocation',
        '!!navigator.geolocation',
        'navigator.geolocation != null',
      ],
      codeCheck:
        'const navigator = { geolocation: {} };\nif ({{answer}}) {\n    console.log("available");\n} else {\n    throw new Error("geolocation was not detected");\n}',
      explanation: {
        en: 'Feature detection checks for the capability itself with "in"; it says nothing about permissions, which can still deny the call.',
        da: 'Feature detection tjekker selve funktionen med "in"; den siger intet om tilladelser, som stadig kan nægte kaldet.',
      },
    }),
    b.single({
      slug: 'capability-not-browser-name',
      section: 'Feature detection',
      prompt: {
        en: 'Your teacher says: do not decide features from the browser name. What should you do instead?',
        da: 'Din lærer siger: afgør ikke understøttelse ud fra browserens navn. Hvad skal du gøre i stedet?',
      },
      options: [
        {
          en: 'Check for the capability you need, for example "geolocation" in navigator.',
          da: 'Tjek for den funktion, du har brug for, for eksempel "geolocation" in navigator.',
        },
        {
          en: 'Read navigator.userAgent and compare version numbers.',
          da: 'Læs navigator.userAgent og sammenlign versionsnumre.',
        },
        { en: 'Ask the user which browser they use.', da: 'Spørg brugeren, hvilken browser der bruges.' },
        {
          en: 'Try the feature and let the page crash if it is missing.',
          da: 'Prøv funktionen og lad siden gå ned, hvis den mangler.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Check for the capability needed rather than assuming support from the browser name; user-agent sniffing is exactly that assumption.',
        da: 'Tjek den funktion, du har brug for, i stedet for at gætte ud fra browserens navn; user-agent-sniffing er netop det gæt.',
      },
    }),
    retire(b.multi({
      slug: 'defensive-moves',
      section: 'Feature detection',
      prompt: {
        en: 'When you use a browser API such as the clipboard, which moves belong to good feature detection and failure handling? Select all that apply.',
        da: 'Når du bruger et browser-API som clipboard, hvilke fremgangsmåder hører til god feature detection og fejlhåndtering? Vælg alle, der passer.',
      },
      options: [
        { en: 'Check that the interface exists before using it.', da: 'Tjek at grænsefladen findes, før den bruges.' },
        { en: 'Provide a fallback message when the interface is missing.', da: 'Giv en fallback-besked, når grænsefladen mangler.' },
        { en: 'Handle a rejected operation in catch.', da: 'Håndtér en afvist operation i catch.' },
        {
          en: 'Assume the feature works in every modern browser.',
          da: 'Antag at funktionen virker i alle moderne browsere.',
        },
        {
          en: 'Wrap every call in try/catch and hide all errors from the developer.',
          da: 'Pak alle kald ind i try/catch og skjul alle fejl for udvikleren.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Check, fall back and catch — and read the documentation, because secure-context and permission requirements are part of using the interface.',
        da: 'Tjek, brug fallback og fang fejlen — og læs dokumentationen, for krav om sikker kontekst og tilladelser er en del af at bruge grænsefladen.',
      },
    })),
  ],
};
