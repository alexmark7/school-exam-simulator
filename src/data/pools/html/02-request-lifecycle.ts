import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.02-request-lifecycle';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Finding and Connecting to the Server
    { ...b.single({
      slug: 'lifecycle-order',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'Which sequence matches the start of the request lifecycle?',
        da: 'Hvilken rækkefølge passer på begyndelsen af request-livscyklussen?',
      },
      options: [
        {
          en: 'Find the server, establish a connection, send an HTTP request, receive a response.',
          da: 'Find serveren, opret en forbindelse, send en HTTP-request, og modtag et svar.',
        },
        {
          en: 'Send an HTTP request, find the server, establish a connection, receive a response.',
          da: 'Send en HTTP-request, find serveren, opret en forbindelse, og modtag et svar.',
        },
        {
          en: 'Establish a connection, send an HTTP request, find the server, receive a response.',
          da: 'Opret en forbindelse, send en HTTP-request, find serveren, og modtag et svar.',
        },
        {
          en: 'Receive a response, send an HTTP request, establish a connection, find the server.',
          da: 'Modtag et svar, send en HTTP-request, opret en forbindelse, og find serveren.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The browser locates the server and opens or reuses a connection. It sends the HTTP request over that connection and then receives the response.',
        da: 'Browseren finder serveren og opretter eller genbruger en forbindelse. Den sender HTTP-anmodningen over forbindelsen og modtager derefter svaret.',
      },
    }), retired: true },
    b.single({
      slug: 'lifecycle-order.v2',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'A browser opens https://example.com/about.html and has no cached DNS answer or open connection. Which sequence matches the start of the request lifecycle?',
        da: 'En browser åbner https://example.com/about.html og har hverken et cachet DNS-svar eller en åben forbindelse. Hvilken rækkefølge passer på begyndelsen af request-livscyklussen?',
      },
      options: [
        { en: 'Find the server, establish a connection, send an HTTP request, receive a response.', da: 'Find serveren, opret en forbindelse, send en HTTP-request, og modtag et svar.' },
        { en: 'Send an HTTP request, find the server, establish a connection, receive a response.', da: 'Send en HTTP-request, find serveren, opret en forbindelse, og modtag et svar.' },
        { en: 'Establish a connection, send an HTTP request, find the server, receive a response.', da: 'Opret en forbindelse, send en HTTP-request, find serveren, og modtag et svar.' },
        { en: 'Receive a response, send an HTTP request, establish a connection, find the server.', da: 'Modtag et svar, send en HTTP-request, opret en forbindelse, og find serveren.' },
      ],
      answer: 0,
      explanation: {
        en: 'For https://example.com/about.html, the browser first finds the server by resolving example.com. It then opens a connection, sends GET /about.html and receives the response. The request cannot be sent before the connection exists.',
        da: 'For https://example.com/about.html finder browseren først serveren ved at slå example.com op. Derefter opretter den en forbindelse, sender GET /about.html og modtager svaret. Forespørgslen kan ikke sendes, før forbindelsen findes.',
      },
    }),
    b.single({
      slug: 'dns-resolves-hostname',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'A user enters https://example.com/about.html. Which part does DNS resolve to an address?',
        da: 'En bruger indtaster https://example.com/about.html. Hvilken del slår DNS op til en adresse?',
      },
      options: [
        { en: 'The scheme https', da: 'Scheme https' },
        { en: 'The hostname example.com', da: 'Hostnamet example.com' },
        { en: 'The path /about.html', da: 'Stien /about.html' },
        { en: 'The whole URL', da: 'Hele URL’en' },
      ],
      answer: 1,
      explanation: {
        en: 'DNS provides address information for the hostname example.com. The path identifies the requested resource on that server and is not part of the DNS lookup.',
        da: 'DNS giver adresseoplysninger for hostnamet example.com. Stien identificerer den ønskede ressource på serveren og indgår ikke i DNS-opslaget.',
      },
    }),
    b.single({
      slug: 'dns-cache-reuse',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'The browser visited example.com a minute ago and still has the DNS answer. What may it do when it requests /about.html again?',
        da: 'Browseren besøgte example.com for et minut siden og har stadig DNS-svaret. Hvad kan den gøre, når den igen anmoder om /about.html?',
      },
      options: [
        {
          en: 'Reuse the cached address instead of asking DNS again.',
          da: 'Genbruge den cachede adresse i stedet for at spørge DNS igen.',
        },
        { en: 'Use the path as the server address.', da: 'Bruge stien som serveradresse.' },
        {
          en: 'Skip the connection and read the page from the path.',
          da: 'Springe forbindelsen over og læse siden fra stien.',
        },
        { en: 'Send the request before finding a server.', da: 'Sende requesten, før den finder en server.' },
      ],
      answer: 0,
      explanation: {
        en: 'A DNS answer can be cached, so the browser may reuse it. The path is not an address, and a connection is still needed to send the request.',
        da: 'Et DNS-svar kan cachelagres, så browseren kan genbruge det. Stien er ikke en adresse, og der skal stadig en forbindelse til for at sende requesten.',
      },
    }),
    { ...b.matrix({
      slug: 'connection-facts',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'Is each statement about finding the server and connecting true or false?',
        da: 'Er hvert udsagn om at finde serveren og oprette forbindelse sandt eller falsk?',
      },
      rows: [
        [
          { en: 'HTTPS establishes a protected connection using TLS.', da: 'HTTPS opretter en beskyttet forbindelse med TLS.' },
          0,
        ],
        [{ en: 'The path /about.html is part of the DNS lookup.', da: 'Stien /about.html indgår i DNS-opslaget.' }, 1],
        [
          {
            en: 'The browser may reuse an existing connection instead of opening a new one.',
            da: 'Browseren kan genbruge en eksisterende forbindelse i stedet for at åbne en ny.',
          },
          0,
        ],
        [
          {
            en: 'DNS is queried even when the address is already cached.',
            da: 'Der spørges til DNS, selv når adressen allerede er cachet.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'HTTPS protects the connection with TLS, and an existing connection may be reused. DNS resolves the hostname, not the path, and a cached address can be used without a new query.',
        da: 'HTTPS beskytter forbindelsen med TLS, og en eksisterende forbindelse kan genbruges. DNS slår hostnamet op, ikke stien, og en cachet adresse kan bruges uden et nyt opslag.',
      },
    }), retired: true },
    b.matrix({
      slug: 'connection-facts.v2',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'A browser opens https://example.com/about.html. Its DNS answer is cached, and it reuses an existing TLS connection. For each statement, choose True or False.',
        da: 'En browser åbner https://example.com/about.html. DNS-svaret er cachet, og browseren genbruger en eksisterende TLS-forbindelse. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'HTTPS establishes a protected connection using TLS.', da: 'HTTPS opretter en beskyttet forbindelse med TLS.' }, 0],
        [{ en: 'The path /about.html is part of the DNS lookup.', da: 'Stien /about.html indgår i DNS-opslaget.' }, 1],
        [{ en: 'The browser may reuse an existing connection instead of opening a new one.', da: 'Browseren kan genbruge en eksisterende forbindelse i stedet for at åbne en ny.' }, 0],
        [{ en: 'DNS is queried even when the address is already cached.', da: 'Der spørges til DNS, selv når adressen allerede er cachet.' }, 1],
      ],
      explanation: {
        en: 'The scenario already has a cached DNS answer and an existing TLS connection. HTTPS protects that connection, the path stays out of DNS, the connection is reused, and no new DNS query is needed.',
        da: 'Scenariet har allerede et cachet DNS-svar og en eksisterende TLS-forbindelse. HTTPS beskytter forbindelsen, stien indgår ikke i DNS, forbindelsen genbruges, og der kræves intet nyt DNS-opslag.',
      },
    }),
    b.match({
      slug: 'url-part-roles',
      section: 'Finding and Connecting to the Server',
      prompt: {
        en: 'Match each part of https://example.com/about.html to its role.',
        da: 'Match hver del af https://example.com/about.html med dens rolle.',
      },
      pairs: [
        [
          { code: 'https' },
          { en: 'The scheme that selects the protocol', da: 'Scheme, der vælger protokollen' },
        ],
        [
          { code: 'example.com' },
          { en: 'The hostname that DNS resolves', da: 'Hostnamet, som DNS slår op' },
        ],
        [
          { code: '/about.html' },
          { en: 'The path that identifies the resource', da: 'Stien, der identificerer ressourcen' },
        ],
      ],
      explanation: {
        en: 'The scheme selects the protocol, DNS resolves the hostname to an address, and the path identifies the resource on that server.',
        da: 'Scheme vælger protokollen, DNS slår hostnamet op til en adresse, og stien identificerer ressourcen på serveren.',
      },
    }),

    // Sending a Request
    b.single({
      slug: 'host-header',
      section: 'Sending a Request',
      prompt: {
        en: 'Which part of this request tells the server which host is being requested?',
        da: 'Hvilken del af denne request fortæller serveren, hvilket host der bliver anmodet om?',
      },
      code: 'GET /about.html HTTP/1.1\nHost: example.com\nAccept: text/html',
      language: 'html',
      options: [
        { en: 'GET', da: 'GET' },
        { en: '/about.html', da: '/about.html' },
        { en: 'Host: example.com', da: 'Host: example.com' },
        { en: 'Accept: text/html', da: 'Accept: text/html' },
      ],
      answer: 2,
      explanation: {
        en: 'The Host header states which host is requested. GET is the method, /about.html is the request target, and Accept lists a media type the client would like.',
        da: 'Host-headeren angiver, hvilket host der bliver anmodet om. GET er metoden, /about.html er request-targetet, og Accept angiver en medietype, klienten ønsker.',
      },
    }),
    b.typed({
      slug: 'write-request-line',
      section: 'Sending a Request',
      prompt: {
        en: 'Write the request line that asks for /about.html over HTTP/1.1 with the GET method.',
        da: 'Skriv request-linjen, der beder om /about.html over HTTP/1.1 med metoden GET.',
      },
      code: '{{answer}}\nHost: example.com\nAccept: text/html',
      expected: 'GET /about.html HTTP/1.1',
      language: 'html',
      explanation: {
        en: 'The request line has the method, a space, the request target, a space, and the HTTP version. GET asks for a representation of the resource.',
        da: 'Request-linjen består af metoden, et mellemrum, request-targetet, et mellemrum og HTTP-versionen. GET beder om en repræsentation af ressourcen.',
      },
    }),
    b.single({
      slug: 'accept-header',
      section: 'Sending a Request',
      prompt: {
        en: 'What does Accept: text/html express in an HTTP request?',
        da: 'Hvad udtrykker Accept: text/html i en HTTP-anmodning?',
      },
      options: [
        {
          en: 'The client would like an HTML representation of the resource.',
          da: 'Klienten ønsker en HTML-repræsentation af ressourcen.',
        },
        {
          en: 'The client already has an HTML copy in its cache.',
          da: 'Klienten har allerede en HTML-kopi i sin cache.',
        },
        { en: 'The client asks the server to use TLS.', da: 'Klienten beder serveren om at bruge TLS.' },
        {
          en: 'The client tells DNS which server to use.',
          da: 'Klienten fortæller DNS, hvilken server der skal bruges.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Accept lists a media type the client can handle, so the server can choose an HTML representation during content negotiation. It does not send a cached copy and does not choose the server or the connection security.',
        da: 'Accept angiver en medietype, klienten kan håndtere, så serveren kan vælge en HTML-repræsentation under indholdsforhandlingen. Det sender ikke en cachet kopi og vælger ikke serveren eller forbindelsens sikkerhed.',
      },
    }),
    { ...b.single({
      slug: 'not-found-status',
      section: 'Sending a Request',
      prompt: {
        en: 'The server answers a request with 404. What does that mean?',
        da: 'Serveren svarer på en request med 404. Hvad betyder det?',
      },
      options: [
        { en: 'The requested resource was not found.', da: 'Den ønskede ressource blev ikke fundet.' },
        {
          en: 'The response is a cached copy that is still current.',
          da: 'Svaret er en cachet kopi, der stadig er gyldig.',
        },
        { en: 'The connection is protected with TLS.', da: 'Forbindelsen er beskyttet med TLS.' },
        { en: 'The HTML was parsed into a DOM tree.', da: 'HTML’en blev parset til et DOM-træ.' },
      ],
      answer: 0,
      explanation: {
        en: 'A 404 means the requested resource was not found. A 200 response might contain the HTML, while a 304 concerns a cached copy.',
        da: 'En 404 betyder, at den ønskede ressource ikke blev fundet. Et 200-svar kan indeholde HTML’en, mens 304 handler om en cachet kopi.',
      },
    }), retired: true },
    b.single({
      slug: 'not-found-status.v2',
      section: 'Sending a Request',
      prompt: {
        en: 'The server returns the response below for the request. What does the 404 status mean?',
        da: 'Serveren returnerer svaret nedenfor på forespørgslen. Hvad betyder 404-statusen?',
      },
      code: 'GET /missing.html HTTP/1.1\nHost: example.com\n\nHTTP/1.1 404 Not Found\nContent-Type: text/html',
      language: 'html',
      options: [
        { en: 'The requested resource was not found.', da: 'Den ønskede ressource blev ikke fundet.' },
        { en: 'The response is a cached copy that is still current.', da: 'Svaret er en cachet kopi, der stadig er gyldig.' },
        { en: 'The connection is protected with TLS.', da: 'Forbindelsen er beskyttet med TLS.' },
        { en: 'The HTML was parsed into a DOM tree.', da: 'HTML’en blev parset til et DOM-træ.' },
      ],
      answer: 0,
      explanation: {
        en: 'The request asks for /missing.html, and the response status is 404 Not Found. That means the server could not find the requested resource. A 200 would carry the page, and a 304 would concern a cached copy.',
        da: 'Forespørgslen beder om /missing.html, og svarets status er 404 Not Found. Det betyder, at serveren ikke kunne finde den ønskede ressource. Et 200-svar ville indeholde siden, og et 304 ville handle om en cachet kopi.',
      },
    }),
    { ...b.categorise({
      slug: 'url-or-response',
      section: 'Sending a Request',
      prompt: {
        en: 'Sort each part into the URL or the HTTP response.',
        da: 'Sortér hver del som enten en del af URL’en eller af HTTP-svaret.',
      },
      categories: [
        { en: 'Part of the URL', da: 'Del af URL’en' },
        { en: 'Part of the HTTP response', da: 'Del af HTTP-svaret' },
      ],
      items: [
        [{ en: 'scheme', da: 'scheme' }, 0],
        [{ en: 'hostname', da: 'hostname' }, 0],
        [{ en: 'path', da: 'sti' }, 0],
        [{ en: 'status', da: 'status' }, 1],
        [{ en: 'header', da: 'header' }, 1],
        [{ en: 'body', da: 'body' }, 1],
      ],
      explanation: {
        en: 'The scheme, hostname and path belong to the URL. The HTTP response contains a status and headers. It can also contain a body.',
        da: 'Skemaet, værtsnavnet og stien hører til URL’en. HTTP-svaret indeholder en status og svarheadere. Det kan også indeholde en body.',
      },
    }), retired: true },
    b.categorise({
      slug: 'url-or-response.v2',
      section: 'Sending a Request',
      prompt: {
        en: 'A browser requests https://example.com/about.html. The server returns HTTP/1.1 200 OK with Content-Type: text/html and the body <h1>About</h1>. Sort each concrete part into the URL or the HTTP response.',
        da: 'En browser anmoder om https://example.com/about.html. Serveren returnerer HTTP/1.1 200 OK med Content-Type: text/html og bodyen <h1>About</h1>. Sortér hver konkret del som en del af URL’en eller af HTTP-svaret.',
      },
      categories: [
        { en: 'Part of the URL', da: 'Del af URL’en' },
        { en: 'Part of the HTTP response', da: 'Del af HTTP-svaret' },
      ],
      items: [
        [{ en: 'https', da: 'https' }, 0],
        [{ en: 'example.com', da: 'example.com' }, 0],
        [{ en: '/about.html', da: '/about.html' }, 0],
        [{ en: '200 OK', da: '200 OK' }, 1],
        [{ en: 'Content-Type: text/html', da: 'Content-Type: text/html' }, 1],
        [{ en: '<h1>About</h1>', da: '<h1>About</h1>' }, 1],
      ],
      explanation: {
        en: 'The URL contains the scheme https, the host example.com and the path /about.html. The response contains the status 200 OK, the Content-Type header and the HTML body <h1>About</h1>.',
        da: 'URL’en indeholder skemaet https, værten example.com og stien /about.html. Svaret indeholder status 200 OK, Content-Type-headeren og HTML-bodyen <h1>About</h1>.',
      },
    }),
    b.bug({
      slug: 'wrong-host-header',
      section: 'Sending a Request',
      prompt: {
        en: 'This HTTP/1.1 request should retrieve /about.html from example.com. Mark the line with the bug.',
        da: 'Denne HTTP/1.1-anmodning skal hente /about.html fra example.com. Markér linjen med fejlen.',
      },
      code: 'GET /about.html HTTP/1.1\nHost: /about.html\nAccept: text/html',
      line: 2,
      language: 'html',
      explanation: {
        en: 'Line 2 should read Host: example.com. The path /about.html belongs in the request line after GET.',
        da: 'Linje 2 skal være Host: example.com. Stien /about.html hører til på anmodningens første linje efter GET.',
      },
    }),

    // Rendering the Response
    { ...b.single({
      slug: 'html-to-dom',
      section: 'Rendering the Response',
      prompt: {
        en: 'What does the browser build from the HTML in the response?',
        da: 'Hvad bygger browseren ud fra HTML’en i svaret?',
      },
      options: [
        { en: 'A DOM tree', da: 'Et DOM-træ' },
        { en: 'A DNS table', da: 'En DNS-tabel' },
        { en: 'A TLS certificate', da: 'Et TLS-certifikat' },
        { en: 'An HTTP status line', da: 'En HTTP-statuslinje' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser parses HTML into a DOM tree and CSS into style information. DNS, TLS, and status lines belong to earlier steps.',
        da: 'Browseren parser HTML til et DOM-træ og CSS til style-information. DNS, TLS og statuslinjer hører til tidligere trin.',
      },
    }), retired: true },
    b.single({
      slug: 'html-to-dom.v2',
      section: 'Rendering the Response',
      prompt: {
        en: 'The browser receives this HTML in the response. What does it build from it?',
        da: 'Browseren modtager denne HTML i svaret. Hvad bygger den ud fra den?',
      },
      code: '<body>\n  <h1>About</h1>\n  <p>We make websites.</p>\n</body>',
      language: 'html',
      options: [
        { en: 'A DOM tree', da: 'Et DOM-træ' },
        { en: 'A DNS table', da: 'En DNS-tabel' },
        { en: 'A TLS certificate', da: 'Et TLS-certifikat' },
        { en: 'An HTTP status line', da: 'En HTTP-statuslinje' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser parses the response HTML into a DOM tree with html, body, h1 and p nodes. DNS, TLS and the status line belong to earlier steps, not to parsing the HTML.',
        da: 'Browseren parser HTML’en fra svaret til et DOM-træ med html-, body-, h1- og p-noder. DNS, TLS og statuslinjen hører til tidligere trin, ikke til parsingen af HTML’en.',
      },
    }),
    { ...b.single({
      slug: 'rendering-order',
      section: 'Rendering the Response',
      prompt: {
        en: 'Which order matches the rendering steps?',
        da: 'Hvilken rækkefølge passer på rendering-trinnene?',
      },
      options: [
        {
          en: 'Parse HTML and CSS, calculate layout, paint, composite',
          da: 'Parse HTML og CSS, beregn layout, mal, sammensæt',
        },
        {
          en: 'Calculate layout, parse HTML and CSS, composite, paint',
          da: 'Beregn layout, parse HTML og CSS, sammensæt, mal',
        },
        {
          en: 'Paint, calculate layout, parse HTML and CSS, composite',
          da: 'Mal, beregn layout, parse HTML og CSS, sammensæt',
        },
        {
          en: 'Composite, paint, calculate layout, parse HTML and CSS',
          da: 'Sammensæt, mal, beregn layout, parse HTML og CSS',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The browser parses HTML and CSS, calculates layout, paints the visible content, and composites the result.',
        da: 'Browseren parser HTML og CSS, beregner layout, maler det synlige indhold og sammensætter resultatet.',
      },
    }), retired: true },
    b.single({
      slug: 'rendering-order.v2',
      section: 'Rendering the Response',
      prompt: {
        en: 'A browser has received this page’s HTML and CSS. Which order matches the rendering steps?',
        da: 'En browser har modtaget denne sides HTML og CSS. Hvilken rækkefølge passer på rendering-trinnene?',
      },
      code: '<style>\n  .intro { color: navy; }\n</style>\n<h1>About</h1>\n<p class="intro">We make websites.</p>',
      language: 'html',
      options: [
        { en: 'Parse HTML and CSS, calculate layout, paint, composite', da: 'Parse HTML og CSS, beregn layout, mal, sammensæt' },
        { en: 'Calculate layout, parse HTML and CSS, composite, paint', da: 'Beregn layout, parse HTML og CSS, sammensæt, mal' },
        { en: 'Paint, calculate layout, parse HTML and CSS, composite', da: 'Mal, beregn layout, parse HTML og CSS, sammensæt' },
        { en: 'Composite, paint, calculate layout, parse HTML and CSS', da: 'Sammensæt, mal, beregn layout, parse HTML og CSS' },
      ],
      answer: 0,
      explanation: {
        en: 'For this page, the browser first parses the HTML and CSS into the DOM and style information. It then calculates layout, paints the visible content and composites the result.',
        da: 'For denne side parser browseren først HTML og CSS til DOM og style-information. Derefter beregner den layout, maler det synlige indhold og sammensætter resultatet.',
      },
    }),
    { ...b.multi({
      slug: 'subresource-requests',
      section: 'Rendering the Response',
      prompt: {
        en: 'Which of these can cause an additional request while the page is built? Select all that apply.',
        da: 'Hvilke af disse kan forårsage en ekstra request, mens siden bliver bygget? Vælg alle, der passer.',
      },
      options: [
        { en: 'An image referenced by an img element', da: 'Et billede, der refereres fra et img-element' },
        { en: 'A stylesheet linked from the document', da: 'Et stylesheet, der er linket fra dokumentet' },
        { en: 'A script referenced by a script element', da: 'Et script, der refereres fra et script-element' },
        {
          en: 'The HTML response that has already been received',
          da: 'Det HTML-svar, der allerede er modtaget',
        },
        { en: 'A DNS answer stored in the cache', da: 'Et DNS-svar, der ligger i cachen' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The browser can make separate requests for images, stylesheets and scripts referenced by the page. A cached DNS answer can save a lookup; it does not fetch another page resource.',
        da: 'Browseren kan sende separate anmodninger efter billeder, stylesheets og scripts, som siden henviser til. Et DNS-svar i cachen kan spare et opslag; det henter ingen ekstra sideressource.',
      },
    }), retired: true },
    b.multi({
      slug: 'subresource-requests.v2',
      section: 'Rendering the Response',
      prompt: {
        en: 'The browser parses this page. Which items can cause an additional request while the page is built? Select all that apply.',
        da: 'Browseren parser denne side. Hvilke dele kan forårsage en ekstra forespørgsel, mens siden bygges? Vælg alle, der passer.',
      },
      code: '<head>\n  <link rel="stylesheet" href="css/site.css">\n  <script src="js/app.js" defer></script>\n</head>\n<body>\n  <img src="images/logo.png" alt="Logo">\n  <p>About us</p>\n</body>',
      language: 'html',
      options: [
        { en: 'An image referenced by an img element', da: 'Et billede, der refereres fra et img-element' },
        { en: 'A stylesheet linked from the document', da: 'Et stylesheet, der er linket fra dokumentet' },
        { en: 'A script referenced by a script element', da: 'Et script, der refereres fra et script-element' },
        { en: 'The HTML response that has already been received', da: 'Det HTML-svar, der allerede er modtaget' },
        { en: 'A DNS answer stored in the cache', da: 'Et DNS-svar, der ligger i cachen' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The page references css/site.css, js/app.js and images/logo.png, so each can trigger another request. The HTML response is already received, and a cached DNS answer saves a lookup rather than fetching a resource.',
        da: 'Siden henviser til css/site.css, js/app.js og images/logo.png, så hver af dem kan udløse endnu en forespørgsel. HTML-svaret er allerede modtaget, og et cachet DNS-svar sparer et opslag i stedet for at hente en ressource.',
      },
    }),
    b.single({
      slug: 'javascript-triggers-layout',
      section: 'Rendering the Response',
      prompt: {
        en: 'After the page is displayed, JavaScript changes an element’s width. What may the browser do?',
        da: 'Efter siden er vist, ændrer JavaScript bredden på et element. Hvad kan browseren gøre?',
      },
      options: [
        {
          en: 'Recalculate style and layout, then paint again.',
          da: 'Genberegne style og layout og derefter male igen.',
        },
        {
          en: 'Wait for the next page load before showing the change.',
          da: 'Vente på næste sideindlæsning, før ændringen vises.',
        },
        { en: 'Download the HTML document again.', da: 'Hente HTML-dokumentet igen.' },
        {
          en: 'Ignore the change because layout is fixed after painting.',
          da: 'Ignorere ændringen, fordi layout er låst efter maling.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'JavaScript can change the document and trigger further style or layout work. The browser does not need to download the HTML again.',
        da: 'JavaScript kan ændre dokumentet og udløse yderligere style- eller layoutarbejde. Browseren behøver ikke hente HTML’en igen.',
      },
    }),

    // Caching
    b.single({
      slug: 'not-modified-reuse',
      section: 'Caching',
      prompt: {
        en: 'The browser has a cached copy of a stylesheet and asks whether it is still current. The server answers 304 Not Modified. What does the browser do?',
        da: 'Browseren har en cachet kopi af et stylesheet og spørger, om den stadig er gyldig. Serveren svarer 304 Not Modified. Hvad gør browseren?',
      },
      options: [
        { en: 'Reuses its cached representation.', da: 'Genbruger sin cachede repræsentation.' },
        { en: 'Downloads the stylesheet again in full.', da: 'Henter stylesheetet igen i sin helhed.' },
        { en: 'Deletes the cached copy and shows an error.', da: 'Sletter den cachede kopi og viser en fejl.' },
        { en: 'Treats the stylesheet as not found.', da: 'Behandler stylesheetet som ikke fundet.' },
      ],
      answer: 0,
      explanation: {
        en: '304 Not Modified tells the browser to reuse its cached representation, so the body does not have to be downloaded again.',
        da: '304 Not Modified fortæller browseren, at den skal genbruge sin cachede repræsentation, så body ikke skal hentes igen.',
      },
    }),
    b.single({
      slug: 'cache-avoids-download',
      section: 'Caching',
      prompt: {
        en: 'A returning visitor loads a page whose logo is still in the browser cache. What can the cache let the browser avoid?',
        da: 'En tilbagevendende besøgende indlæser en side, hvis logo stadig ligger i browserens cache. Hvad kan cachen lade browseren undgå?',
      },
      options: [
        { en: 'Downloading the logo again.', da: 'At hente logoet igen.' },
        { en: 'Parsing the page HTML.', da: 'At parse sidens HTML.' },
        { en: 'Calculating layout for the page.', da: 'At beregne layout til siden.' },
        { en: 'Showing the logo on the page.', da: 'At vise logoet på siden.' },
      ],
      answer: 0,
      explanation: {
        en: 'A cached response can avoid another download. The browser still parses, lays out, and displays the page.',
        da: 'Et cachet svar kan undgå endnu en download. Browseren parser, beregner layout og viser stadig siden.',
      },
    }),
    { ...b.matrix({
      slug: 'cache-facts',
      section: 'Caching',
      prompt: {
        en: 'Is each statement about caching true or false?',
        da: 'Er hvert udsagn om caching sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A cached response can avoid another download.', da: 'Et cachet svar kan undgå endnu en download.' },
          0,
        ],
        [
          {
            en: 'The browser can ask whether its stored copy is still current.',
            da: 'Browseren kan spørge, om dens gemte kopi stadig er gyldig.',
          },
          0,
        ],
        [
          {
            en: '304 Not Modified tells the browser to reuse its cached representation.',
            da: '304 Not Modified fortæller browseren, at den skal genbruge sin cachede repræsentation.',
          },
          0,
        ],
        [
          {
            en: 'A cached copy is always used without contacting the server.',
            da: 'En cachet kopi bruges altid uden at kontakte serveren.',
          },
          1,
        ],
        [
          { en: 'A 304 response sends the full resource body again.', da: 'Et 304-svar sender hele ressource-bodyen igen.' },
          1,
        ],
      ],
      explanation: {
        en: 'A cache can avoid a download, and the browser may check whether the copy is current. 304 lets it reuse the stored copy; it does not resend the body, and the browser does not always skip the server.',
        da: 'En cache kan undgå en download, og browseren kan kontrollere, om kopien er gyldig. 304 lader den genbruge den gemte kopi; body sendes ikke igen, og browseren springer ikke altid serveren over.',
      },
    }), retired: true },
    b.matrix({
      slug: 'cache-facts.v2',
      section: 'Caching',
      prompt: {
        en: 'A browser loads https://example.com/site.css for the first time, stores it, then requests it again. The server answers the second request with 304 Not Modified. For each statement, choose True or False.',
        da: 'En browser henter https://example.com/site.css første gang, gemmer den og anmoder derefter om den igen. Serveren svarer på den anden forespørgsel med 304 Not Modified. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'A cached response can avoid another download.', da: 'Et cachet svar kan undgå endnu en download.' }, 0],
        [{ en: 'The browser can ask whether its stored copy is still current.', da: 'Browseren kan spørge, om dens gemte kopi stadig er gyldig.' }, 0],
        [{ en: '304 Not Modified tells the browser to reuse its cached representation.', da: '304 Not Modified fortæller browseren, at den skal genbruge sin cachede repræsentation.' }, 0],
        [{ en: 'A cached copy is always used without contacting the server.', da: 'En cachet kopi bruges altid uden at kontakte serveren.' }, 1],
        [{ en: 'A 304 response sends the full resource body again.', da: 'Et 304-svar sender hele ressource-bodyen igen.' }, 1],
      ],
      explanation: {
        en: 'The first load downloads site.css and stores it. On the second request the browser asks whether the copy is current; 304 means it can reuse the stored body without downloading it again. It does not always skip the server, and 304 does not resend the body.',
        da: 'Den første indlæsning henter site.css og gemmer den. Ved den anden forespørgsel spørger browseren, om kopien er gyldig; 304 betyder, at den kan genbruge den gemte body uden at hente den igen. Den springer ikke altid serveren over, og 304 sender ikke bodyen igen.',
      },
    }),
    { ...b.single({
      slug: 'steps-can-vary',
      section: 'Caching',
      prompt: {
        en: 'Why can two requests for the same URL take slightly different steps?',
        da: 'Hvorfor kan to requests til den samme URL tage lidt forskellige trin?',
      },
      options: [
        {
          en: 'Connection reuse, service workers, redirects, and caches can change the steps.',
          da: 'Genbrug af forbindelser, service workers, redirects og caches kan ændre trinnene.',
        },
        {
          en: 'DNS is only used for the first request the browser ever makes.',
          da: 'DNS bruges kun til den første request, browseren nogensinde sender.',
        },
        {
          en: 'Every resource always needs a new connection and a new DNS lookup.',
          da: 'Hver ressource kræver altid en ny forbindelse og et nyt DNS-opslag.',
        },
        {
          en: 'The lifecycle is fixed, so the steps can never differ.',
          da: 'Livscyklussen er fast, så trinnene kan aldrig variere.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Connection reuse, service workers, redirects, and caches can all change the exact steps of a particular request.',
        da: 'Genbrug af forbindelser, service workers, redirects og caches kan alle ændre de præcise trin i en bestemt request.',
      },
    }), retired: true },
    b.single({
      slug: 'steps-can-vary.v2',
      section: 'Caching',
      prompt: {
        en: 'A browser requests `https://example.com/about.html` twice. The first request opens a new connection. The second reuses that connection, and the server responds with `304 Not Modified`. Why can the two requests take different steps?',
        da: 'En browser anmoder om `https://example.com/about.html` to gange. Den første forespørgsel åbner en ny forbindelse. Den anden genbruger forbindelsen, og serveren svarer med `304 Not Modified`. Hvorfor kan de to forespørgsler følge forskellige forløb?',
      },
      options: [
        { en: 'Connection reuse, service workers, redirects, and caches can change the steps.', da: 'Genbrug af forbindelser, service workers, redirects og caches kan ændre trinnene.' },
        { en: 'DNS is only used for the first request the browser ever makes.', da: 'DNS bruges kun til den første request, browseren nogensinde sender.' },
        { en: 'Every resource always needs a new connection and a new DNS lookup.', da: 'Hver ressource kræver altid en ny forbindelse og et nyt DNS-opslag.' },
        { en: 'The lifecycle is fixed, so the steps can never differ.', da: 'Livscyklussen er fast, så trinnene kan aldrig variere.' },
      ],
      answer: 0,
      explanation: {
        en: 'The browser reuses the connection and checks with the server whether its cached copy is still current. The `304` response lets it reuse that copy without downloading the resource again. Connection reuse, caches, redirects and service workers can all change the steps.',
        da: 'Browseren genbruger forbindelsen og tjekker hos serveren, om den cachede kopi stadig er aktuel. Svaret `304` gør, at browseren kan bruge kopien uden at hente ressourcen igen. Genbrug af forbindelser, caches, omdirigeringer og service workers kan alle ændre forløbet.',
      },
    }),
  ],
};
