import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.02-request-lifecycle';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Finding and Connecting to the Server
    b.single({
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
        en: 'The browser must find the server and establish a connection before it can send the request. Only then can the response arrive.',
        da: 'Browseren skal finde serveren og oprette en forbindelse, før den kan sende requesten. Først derefter kan svaret ankomme.',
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
    b.matrix({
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
        en: 'What does Accept: text/html in a request express?',
        da: 'Hvad udtrykker Accept: text/html i en request?',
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
        en: 'Accept lists a media type the client can handle. It does not send a cached copy and does not choose the server or the connection security.',
        da: 'Accept angiver en medietype, klienten kan håndtere. Det sender ikke en cachet kopi og vælger ikke serveren eller forbindelsens sikkerhed.',
      },
    }),
    b.single({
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
    }),
    b.categorise({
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
        en: 'The scheme, hostname, and path make up the URL. The server’s status, headers, and body form the HTTP response.',
        da: 'Scheme, hostname og sti udgør URL’en. Serverens status, headere og body udgør HTTP-svaret.',
      },
    }),
    b.bug({
      slug: 'wrong-host-header',
      section: 'Sending a Request',
      prompt: {
        en: 'The request should tell the server which host it is for, but the Host header repeats the path. Mark the line with the bug.',
        da: 'Requesten skal fortælle serveren, hvilket host den gælder, men Host-headeren gentager stien. Markér linjen med fejlen.',
      },
      code: 'GET /about.html HTTP/1.1\nHost: /about.html\nAccept: text/html',
      line: 2,
      language: 'html',
      explanation: {
        en: 'Host names the host being requested, here example.com, not the request target. Line 2 puts the path where the hostname belongs.',
        da: 'Host angiver det host, der bliver anmodet om, her example.com, ikke request-targetet. Linje 2 sætter stien, hvor hostnamet skal stå.',
      },
    }),

    // Rendering the Response
    b.single({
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
    }),
    b.single({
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
    }),
    b.multi({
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
        en: 'Images, stylesheets, fonts, and scripts can each cause another request; a page is normally assembled from several resources. The HTML already arrived, and a cached DNS answer avoids a lookup rather than requesting a resource.',
        da: 'Billeder, stylesheets, fonte og scripts kan hver især forårsage en ekstra request; en side bliver normalt samlet af flere ressourcer. HTML’en er allerede ankommet, og et cachet DNS-svar undgår et opslag i stedet for at anmode om en ressource.',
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
    b.matrix({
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
    }),
    b.single({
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
    }),
  ],
};
