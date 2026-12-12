import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.24-http-basics';
const b = poolBuilder('web1', noteId, ['web1.fetch-api']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Methods
    b.single({
      slug: 'get-retrieves',
      section: 'Methods',
      prompt: {
        en: 'A client wants a product representation and does not intend to change anything on the server. Which method fits?',
        da: 'En klient vil hente en repræsentation af et produkt og har ikke til hensigt at ændre noget på serveren. Hvilken metode passer?',
      },
      options: [
        { en: 'GET', da: 'GET' },
        { en: 'POST', da: 'POST' },
        { en: 'PUT', da: 'PUT' },
        { en: 'DELETE', da: 'DELETE' },
      ],
      answer: 0,
      explanation: {
        en: 'GET retrieves a representation without intending to change server state. POST submits data, PUT creates or replaces, and DELETE requests removal.',
        da: 'GET henter en repræsentation uden at have til hensigt at ændre serverens tilstand. POST sender data, PUT opretter eller erstatter, og DELETE anmoder om fjernelse.',
      },
    }),
    b.single({
      slug: 'patch-partial-change',
      section: 'Methods',
      prompt: {
        en: 'An order exists. The client only wants to change its shipping address, not replace the whole order. Which method is intended for that?',
        da: 'En ordre findes. Klienten vil kun ændre leveringsadressen, ikke erstatte hele ordren. Hvilken metode er beregnet til det?',
      },
      options: [
        { en: 'PATCH', da: 'PATCH' },
        { en: 'PUT', da: 'PUT' },
        { en: 'POST', da: 'POST' },
        { en: 'HEAD', da: 'HEAD' },
      ],
      answer: 0,
      explanation: {
        en: 'PATCH applies a partial change. PUT creates or replaces the resource at the target URI, which would suggest sending the whole order.',
        da: 'PATCH anvender en delvis ændring. PUT opretter eller erstatter ressourcen på mål-URI’en, hvilket ville antyde, at hele ordren sendes.',
      },
    }),
    b.single({
      slug: 'put-creates-or-replaces',
      section: 'Methods',
      prompt: {
        en: 'A client sends the complete representation of a product to a known URI. The product should exist at that URI afterwards. Which method matches this description?',
        da: 'En klient sender den komplette repræsentation af et produkt til en kendt URI. Produktet skal findes på den URI bagefter. Hvilken metode passer til beskrivelsen?',
      },
      options: [
        { en: 'PUT', da: 'PUT' },
        { en: 'PATCH', da: 'PATCH' },
        { en: 'GET', da: 'GET' },
        { en: 'HEAD', da: 'HEAD' },
      ],
      answer: 0,
      explanation: {
        en: 'PUT creates or replaces the resource at the target URI. PATCH only applies a partial change, and GET and HEAD retrieve information.',
        da: 'PUT opretter eller erstatter ressourcen på mål-URI’en. PATCH anvender kun en delvis ændring, og GET og HEAD henter information.',
      },
    }),
    b.single({
      slug: 'head-without-body',
      section: 'Methods',
      prompt: {
        en: 'A client wants the same headers a GET would return, but not the response body. Which method should it use?',
        da: 'En klient vil have de samme svarheadere, som en GET ville returnere, men ikke svarindholdet. Hvilken metode skal den bruge?',
      },
      options: [
        { en: 'HEAD', da: 'HEAD' },
        { en: 'GET', da: 'GET' },
        { en: 'OPTIONS', da: 'OPTIONS' },
        { en: 'DELETE', da: 'DELETE' },
      ],
      answer: 0,
      explanation: {
        en: 'HEAD requests the headers that GET would supply, without the response body. OPTIONS is used for capabilities and preflight, not for a header-only GET.',
        da: 'HEAD anmoder om de svarheadere, som GET ville give, uden svarindholdet. OPTIONS bruges til kapabiliteter og preflight, ikke til et GET, der kun henter headere.',
      },
    }),
    b.matrix({
      slug: 'idempotent-methods',
      section: 'Methods',
      prompt: {
        en: 'A client times out after sending a PUT, DELETE or POST and retries the same request. Is each statement about the retry true or false?',
        da: 'En klient får timeout efter at have sendt en PUT, DELETE eller POST og sender den samme anmodning igen. Er hvert udsagn om gentagelsen sandt eller falsk?',
      },
      rows: [
        [{ en: 'Repeating a PUT has the same intended effect as performing it once.', da: 'At gentage en PUT har samme tilsigtede effekt som at udføre den én gang.' }, 0],
        [{ en: 'Repeating a DELETE has the same intended effect as performing it once.', da: 'At gentage en DELETE har samme tilsigtede effekt som at udføre den én gang.' }, 0],
        [{ en: 'POST is generally idempotent.', da: 'POST er generelt idempotent.' }, 1],
        [{ en: 'A POST may create a new resource each time it is sent.', da: 'En POST kan oprette en ny ressource, hver gang den sendes.' }, 0],
      ],
      explanation: {
        en: 'PUT and DELETE are idempotent by their defined semantics, so repeating them has the same intended effect. POST is not generally idempotent and can create duplicates.',
        da: 'PUT og DELETE er idempotente efter deres definerede semantik, så gentagelse har samme tilsigtede effekt. POST er ikke generelt idempotent og kan oprette dubletter.',
      },
    }),
    b.categorise({
      slug: 'safe-or-state-changing',
      section: 'Methods',
      prompt: {
        en: 'Sort each method by whether it intends to change server state.',
        da: 'Sortér hver metode efter, om den har til hensigt at ændre serverens tilstand.',
      },
      categories: [
        { en: 'Safe: no intended state change', da: 'Sikker: ingen tilsigtet tilstandsændring' },
        { en: 'Not safe: may change state', da: 'Ikke sikker: kan ændre tilstanden' },
      ],
      items: [
        [{ en: 'GET', da: 'GET' }, 0],
        [{ en: 'HEAD', da: 'HEAD' }, 0],
        [{ en: 'POST', da: 'POST' }, 1],
        [{ en: 'PUT', da: 'PUT' }, 1],
        [{ en: 'PATCH', da: 'PATCH' }, 1],
        [{ en: 'DELETE', da: 'DELETE' }, 1],
      ],
      explanation: {
        en: 'Safe methods do not intend to change server state, so GET and HEAD are safe. POST, PUT, PATCH and DELETE are used to make changes.',
        da: 'Sikre metoder har ikke til hensigt at ændre serverens tilstand, så GET og HEAD er sikre. POST, PUT, PATCH og DELETE bruges til at ændre noget.',
      },
    }),

    // Responses
    b.single({
      slug: 'created-status',
      section: 'Responses',
      prompt: {
        en: 'A POST successfully creates a new user. Which status code fits best?',
        da: 'En POST opretter med succes en ny bruger. Hvilken statuskode passer bedst?',
      },
      options: [
        { en: '201 Created', da: '201 Created' },
        { en: '200 OK', da: '200 OK' },
        { en: '204 No Content', da: '204 No Content' },
        { en: '301 Moved Permanently', da: '301 Moved Permanently' },
      ],
      answer: 0,
      explanation: {
        en: '201 Created reports that a new resource was created. 200 is a general success, 204 has no response content, and 301 is a redirect.',
        da: '201 Created rapporterer, at en ny ressource blev oprettet. 200 er en generel succes, 204 har intet response-indhold, og 301 er en omdirigering.',
      },
    }),
    b.single({
      slug: 'no-content-status',
      section: 'Responses',
      prompt: {
        en: 'A DELETE succeeds and the server has nothing to return in the body. Which status code fits?',
        da: 'En DELETE lykkes, og serveren har intet at returnere i svarindholdet. Hvilken statuskode passer?',
      },
      options: [
        { en: '204 No Content', da: '204 No Content' },
        { en: '201 Created', da: '201 Created' },
        { en: '404 Not Found', da: '404 Not Found' },
        { en: '500 Server Error', da: '500 Server Error' },
      ],
      answer: 0,
      explanation: {
        en: '204 means success with no response content, which suits a completed DELETE. 404 would mean the resource was not found.',
        da: '204 betyder succes uden response-indhold, hvilket passer til en gennemført DELETE. 404 ville betyde, at ressourcen ikke blev fundet.',
      },
    }),
    b.single({
      slug: 'not-modified-status',
      section: 'Responses',
      prompt: {
        en: 'A client already has a cached copy, and the server says the cached representation can be used. Which status code is that?',
        da: 'En klient har allerede en cachet kopi, og serveren siger, at den cachede repræsentation kan bruges. Hvilken statuskode er det?',
      },
      options: [
        { en: '304', da: '304' },
        { en: '204', da: '204' },
        { en: '301', da: '301' },
        { en: '429', da: '429' },
      ],
      answer: 0,
      explanation: {
        en: '304 tells the client to use the cached representation. 204 is success without content, 301 is a redirect, and 429 means too many requests.',
        da: '304 fortæller klienten, at den cachede repræsentation skal bruges. 204 er succes uden indhold, 301 er en omdirigering, og 429 betyder for mange anmodninger.',
      },
    }),
    b.single({
      slug: 'forbidden-status',
      section: 'Responses',
      prompt: {
        en: 'The user is authenticated, but the account is not allowed to open the admin page. Which status code fits best?',
        da: 'Brugeren er autentificeret, men kontoen må ikke åbne admin-siden. Hvilken statuskode passer bedst?',
      },
      options: [
        { en: '403 Forbidden', da: '403 Forbidden' },
        { en: '401 Unauthorized', da: '401 Unauthorized' },
        { en: '404 Not Found', da: '404 Not Found' },
        { en: '500 Server Error', da: '500 Server Error' },
      ],
      answer: 0,
      explanation: {
        en: '403 means access is forbidden even though the user is authenticated. 401 would mean authentication is required or failed.',
        da: '403 betyder, at adgang er forbudt, selv om brugeren er autentificeret. 401 ville betyde, at autentificering er påkrævet eller mislykkedes.',
      },
    }),
    {
      ...b.single({
        slug: 'not-found-is-response',
        section: 'Responses',
        prompt: {
          en: 'A request receives status 404. Which statement is correct?',
          da: 'En anmodning modtager status 404. Hvilket udsagn er korrekt?',
        },
        options: [
          { en: 'The response was received; fetch does not reject solely because the status is an HTTP error.', da: 'Svaret blev modtaget; fetch afviser ikke alene, fordi status er en HTTP-fejl.' },
          { en: 'The connection failed, so no response exists.', da: 'Forbindelsen mislykkedes, så der findes intet svar.' },
          { en: 'The server is down and could not be reached.', da: 'Serveren er nede og kunne ikke nås.' },
          { en: 'The response must be a redirect to another resource.', da: 'Svaret skal være en omdirigering til en anden ressource.' },
        ],
        answer: 0,
        explanation: {
          en: 'A 404 is a received HTTP response. Fetch does not reject just because the status is 4xx or 5xx, so the status must be checked explicitly.',
          da: 'En 404 er et modtaget HTTP-svar. Fetch afviser ikke blot, fordi status er 4xx eller 5xx, så status skal kontrolleres eksplicit.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'not-found-is-response.v2',
      section: 'Responses',
      prompt: {
        en: 'A `fetch()` call receives status 404. Which statement is correct?',
        da: 'Et `fetch()`-kald modtager status 404. Hvilket udsagn er korrekt?',
      },
      options: [
        { en: 'A response arrived and fetch resolved.', da: 'Et svar ankom, og fetch blev opfyldt.' },
        { en: 'The connection failed and fetch rejected.', da: 'Forbindelsen mislykkedes, og fetch blev afvist.' },
        { en: 'The server is down and fetch rejected.', da: 'Serveren er nede, og fetch blev afvist.' },
        { en: 'The response is a redirect.', da: 'Svaret er en omdirigering.' },
      ],
      answer: 0,
      explanation: {
        en: 'A 404 is a received HTTP response, so `fetch()` resolves. It does not reject just because the status is 4xx or 5xx; the code must check `response.ok` or the status explicitly.',
        da: 'En 404 er et modtaget HTTP-svar, så `fetch()` opfyldes. Det afvises ikke blot, fordi status er 4xx eller 5xx; koden skal kontrollere `response.ok` eller status eksplicit.',
      },
    }),
    b.single({
      slug: 'too-many-requests',
      section: 'Responses',
      prompt: {
        en: 'An API reports that a client has sent too many requests in a short period. Which status code is it?',
        da: 'En API rapporterer, at en klient har sendt for mange anmodninger på kort tid. Hvilken statuskode er det?',
      },
      options: [
        { en: '429', da: '429' },
        { en: '400', da: '400' },
        { en: '403', da: '403' },
        { en: '503', da: '503' },
      ],
      answer: 0,
      explanation: {
        en: '429 means too many requests. 400 is a bad request, 403 is forbidden, and 503 means the server is temporarily unable to handle the request.',
        da: '429 betyder for mange anmodninger. 400 er en ugyldig anmodning, 403 er forbudt, og 503 betyder, at serveren midlertidigt ikke kan betjene anmodningen.',
      },
    }),
    b.categorise({
      slug: 'status-classes',
      section: 'Responses',
      prompt: {
        en: 'Sort each status code into its class.',
        da: 'Sortér hver statuskode i dens klasse.',
      },
      categories: [
        { en: 'Success', da: 'Succes' },
        { en: 'Client error', da: 'Klientfejl' },
        { en: 'Server error', da: 'Serverfejl' },
      ],
      items: [
        [{ en: '200', da: '200' }, 0],
        [{ en: '201', da: '201' }, 0],
        [{ en: '204', da: '204' }, 0],
        [{ en: '400', da: '400' }, 1],
        [{ en: '404', da: '404' }, 1],
        [{ en: '429', da: '429' }, 1],
        [{ en: '500', da: '500' }, 2],
      ],
      explanation: {
        en: '2xx statuses report success, 4xx statuses report a problem with the request, and 5xx statuses report a server error.',
        da: 'Statuskoder i 2xx rapporterer succes, 4xx rapporterer et problem med anmodningen, og 5xx rapporterer en serverfejl.',
      },
    }),

    // Headers
    b.single({
      slug: 'accept-response-formats',
      section: 'Headers',
      prompt: {
        en: 'A request contains `Accept: application/json`. What does that header tell the server?',
        da: 'En anmodning indeholder `Accept: application/json`. Hvad fortæller den header serveren?',
      },
      options: [
        { en: 'The response formats the client can use', da: 'De svarformater, klienten kan bruge' },
        { en: 'The format of the request body', da: 'Formatet på anmodningens body' },
        { en: 'The credentials used for authentication', da: 'De legitimationsoplysninger, der bruges til autentificering' },
        { en: 'How long the response may be cached', da: 'Hvor længe svaret må caches' },
      ],
      answer: 0,
      explanation: {
        en: 'Accept lists the response formats the client can use. Content-Type describes the format of a body instead.',
        da: 'Accept oplister de svarformater, klienten kan bruge. Content-Type beskriver i stedet formatet på en body.',
      },
    }),
    b.single({
      slug: 'authorization-credentials',
      section: 'Headers',
      prompt: {
        en: 'An API requires a token for authentication. Which request header carries it?',
        da: 'En API kræver et token til autentificering. Hvilken request-header bærer det?',
      },
      options: [
        { en: 'Authorization', da: 'Authorization' },
        { en: 'Content-Type', da: 'Content-Type' },
        { en: 'Accept', da: 'Accept' },
        { en: 'Cache-Control', da: 'Cache-Control' },
      ],
      answer: 0,
      explanation: {
        en: 'Authorization carries authentication credentials for the chosen scheme. Content-Type and Accept describe formats, and Cache-Control describes caching.',
        da: 'Authorization bærer legitimationsoplysninger til den valgte ordning. Content-Type og Accept beskriver formater, og Cache-Control beskriver caching.',
      },
    }),
    b.match({
      slug: 'header-jobs',
      section: 'Headers',
      prompt: {
        en: 'Match each header with its job.',
        da: 'Match hver header med dens opgave.',
      },
      pairs: [
        [{ code: 'Content-Type' }, { en: 'Describes the format of the body', da: 'Beskriver formatet på bodyen' }],
        [{ code: 'Cache-Control' }, { en: 'Carries caching rules', da: 'Bærer regler for caching' }],
        [{ code: 'Location' }, { en: 'Names a redirect destination or a newly created resource', da: 'Angiver en omdirigeringsdestination eller en nyoprettet ressource' }],
        [{ code: 'Set-Cookie' }, { en: 'Asks the browser to store a cookie', da: 'Beder browseren om at gemme en cookie' }],
      ],
      explanation: {
        en: 'Content-Type concerns the body, Cache-Control caching, Location redirects or new resources, and Set-Cookie the browser’s cookie store.',
        da: 'Content-Type handler om bodyen, Cache-Control om caching, Location om omdirigeringer eller nye ressourcer, og Set-Cookie om browserens cookie-lager.',
      },
    }),
    b.single({
      slug: 'json-body-parsing',
      section: 'Headers',
      prompt: {
        en: 'A response says `Content-Type: application/json` and its body is `{"name":"Alex"}`. What must the client do before using `name` as a JavaScript property?',
        da: 'Et svar siger `Content-Type: application/json`, og dets svarindhold er `{"name":"Alex"}`. Hvad skal klienten gøre, før `name` kan bruges som en JavaScript-egenskab?',
      },
      options: [
        { en: 'Parse the body text as JSON first.', da: 'Parse svarindholdet som JSON først.' },
        { en: 'Nothing; the body is already a JavaScript object.', da: 'Intet; svarindholdet er allerede et JavaScript-objekt.' },
        { en: 'Set the Accept header to application/json.', da: 'Sætte Accept-headeren til application/json.' },
        { en: 'Send the request again as a HEAD request.', da: 'Sende anmodningen igen som en HEAD-anmodning.' },
      ],
      answer: 0,
      explanation: {
        en: 'Content-Type describes the body format. A JSON body is text and must be parsed before its properties can be read as JavaScript data.',
        da: 'Content-Type beskriver formatet på svarindholdet. Et JSON-svarindhold er tekst og skal parses, før dens egenskaber kan læses som JavaScript-data.',
      },
    }),

    // CORS and the Same-Origin Policy
    b.multi({
      slug: 'origin-parts',
      section: 'CORS and the Same-Origin Policy',
      prompt: {
        en: 'Which parts make up an origin? Select all that apply.',
        da: 'Hvilke dele udgør en oprindelse? Vælg alle, der passer.',
      },
      options: [
        { en: 'The scheme', da: 'Scheme' },
        { en: 'The hostname', da: 'Hostname' },
        { en: 'The effective port', da: 'Den effektive port' },
        { en: 'The path', da: 'Stien' },
        { en: 'The query string', da: 'Query-strengen' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'An origin is the scheme, hostname and effective port. The path and query string do not change the origin.',
        da: 'En oprindelse er scheme, hostname og effektiv port. Stien og query-strengen ændrer ikke oprindelsen.',
      },
    }),
    b.single({
      slug: 'same-origin-url',
      section: 'CORS and the Same-Origin Policy',
      prompt: {
        en: 'Which URL has the same origin as https://example.com/a?',
        da: 'Hvilken URL har samme oprindelse som https://example.com/a?',
      },
      options: [
        { en: 'https://example.com/b', da: 'https://example.com/b' },
        { en: 'http://example.com/a', da: 'http://example.com/a' },
        { en: 'https://api.example.com/a', da: 'https://api.example.com/a' },
        { en: 'https://example.com:8443/a', da: 'https://example.com:8443/a' },
      ],
      answer: 0,
      explanation: {
        en: 'Only the path differs, so the origin is the same. A different scheme, hostname or effective port would make a different origin.',
        da: 'Kun stien er forskellig, så oprindelsen er den samme. Et andet scheme, hostname eller en anden effektiv port ville give en anden oprindelse.',
      },
    }),
    b.matrix({
      slug: 'same-origin-comparisons',
      section: 'CORS and the Same-Origin Policy',
      prompt: {
        en: 'The base URL is https://example.com/shop/item. Is each URL the same origin?',
        da: 'Basis-URL’en er https://example.com/shop/item. Har hver URL samme oprindelse?',
      },
      rows: [
        [{ en: 'https://example.com/help', da: 'https://example.com/help' }, 0],
        [{ en: 'http://example.com/shop/item', da: 'http://example.com/shop/item' }, 1],
        [{ en: 'https://api.example.com/shop/item', da: 'https://api.example.com/shop/item' }, 1],
        [{ en: 'https://example.com:8443/shop/item', da: 'https://example.com:8443/shop/item' }, 1],
      ],
      columns: [
        { en: 'Same origin', da: 'Samme oprindelse' },
        { en: 'Different origin', da: 'Forskellig oprindelse' },
      ],
      explanation: {
        en: 'A different path stays on the same origin. A different scheme, hostname or port creates a different origin.',
        da: 'En anden sti forbliver på samme oprindelse. Et andet scheme, hostname eller en anden port skaber en anden oprindelse.',
      },
    }),
    b.single({
      slug: 'no-cors-opaque',
      section: 'CORS and the Same-Origin Policy',
      prompt: {
        en: 'A developer sets `mode: "no-cors"` to read a cross-origin API response without permission. What happens?',
        da: 'En udvikler sætter `mode: "no-cors"` for at læse et cross-origin API-svar uden tilladelse. Hvad sker der?',
      },
      options: [
        { en: 'The script receives an opaque response whose body it cannot read.', da: 'Scriptet modtager et opaque svar, hvis svarindhold det ikke kan læse.' },
        { en: 'The Same-Origin Policy is bypassed and the body is readable.', da: 'Same-Origin Policy omgås, og svarindholdet kan læses.' },
        { en: 'The browser sends the request as a same-origin request.', da: 'Browseren sender anmodningen som en same-origin-anmodning.' },
        { en: 'The server automatically adds the required CORS headers.', da: 'Serveren tilføjer automatisk de krævede CORS-headers.' },
      ],
      answer: 0,
      explanation: {
        en: 'no-cors does not grant permission. It generally produces an opaque response, and the script cannot read the body.',
        da: 'no-cors giver ikke tilladelse. Det giver normalt et opaque svar, og scriptet kan ikke læse svarindholdet.',
      },
    }),
    b.single({
      slug: 'preflight-method',
      section: 'CORS and the Same-Origin Policy',
      prompt: {
        en: 'Some cross-origin requests first send a preflight request. Which HTTP method does that preflight use?',
        da: 'Nogle cross-origin-anmodninger sender først en preflight-anmodning. Hvilken HTTP-metode bruger den preflight?',
      },
      options: [
        { en: 'OPTIONS', da: 'OPTIONS' },
        { en: 'GET', da: 'GET' },
        { en: 'HEAD', da: 'HEAD' },
        { en: 'POST', da: 'POST' },
      ],
      answer: 0,
      explanation: {
        en: 'A CORS preflight is sent as an OPTIONS request so the browser can check whether the cross-origin request is allowed.',
        da: 'En CORS-preflight sendes som en OPTIONS-anmodning, så browseren kan kontrollere, om cross-origin-anmodningen er tilladt.',
      },
    }),
    b.single({
      slug: 'cors-grants-access',
      section: 'CORS and the Same-Origin Policy',
      prompt: {
        en: 'How does CORS allow a browser script to read a cross-origin response?',
        da: 'Hvordan tillader CORS et browser-script at læse et cross-origin-svar?',
      },
      options: [
        { en: 'The server grants access through response headers.', da: 'Serveren giver adgang gennem svarheadere.' },
        { en: 'The browser disables the Same-Origin Policy for all requests.', da: 'Browseren deaktiverer Same-Origin Policy for alle anmodninger.' },
        { en: 'The client sends its cookies in the URL.', da: 'Klienten sender sine cookies i URL’en.' },
        { en: 'The response is converted to JSON automatically.', da: 'Svaret konverteres automatisk til JSON.' },
      ],
      answer: 0,
      explanation: {
        en: 'Browsers restrict scripts from reading many cross-origin responses, and CORS lets the server grant that access through response headers.',
        da: 'Browsere begrænser scripts i at læse mange cross-origin-svar, og CORS lader serveren give den adgang gennem svarheadere.',
      },
    }),

    // HTTPS and Secure Contexts
    {
      ...b.single({
        slug: 'post-body-not-encrypted',
        section: 'HTTPS and Secure Contexts',
        prompt: {
          en: 'A login form sends the password in a POST body over plain HTTP instead of putting it in the URL. What does that avoid, and what protection is still missing?',
          da: 'En login-formular sender adgangskoden i en POST-body over almindelig HTTP i stedet for at placere den i URL’en. Hvad undgår det, og hvilken beskyttelse mangler stadig?',
        },
        options: [
          { en: 'It keeps the password out of the address bar, but does not encrypt the connection.', da: 'Den holder adgangskoden ude af adresselinjen, men krypterer ikke forbindelsen.' },
          { en: 'It encrypts the password body automatically.', da: 'Den krypterer automatisk password-bodyen.' },
          { en: 'It hides the password from the server.', da: 'Den skjuler adgangskoden for serveren.' },
          { en: 'It prevents the browser from storing the password.', da: 'Den forhindrer browseren i at gemme adgangskoden.' },
        ],
        answer: 0,
        explanation: {
          en: 'Putting the password in the request body keeps it out of the URL; that is not encryption. HTTPS is still needed to protect it in transit.',
          da: 'Når adgangskoden placeres i anmodningens body, holdes den ude af URL’en; det er ikke kryptering. HTTPS er stadig nødvendigt for at beskytte den under overførslen.',
        },
      }),
      retired: true,
    },
    b.multi({
      slug: 'post-body-not-encrypted.v2',
      section: 'HTTPS and Secure Contexts',
      prompt: {
        en: 'A login form sends the password in a POST body over plain HTTP. Which statements are correct? Select all that apply.',
        da: 'En login-formular sender adgangskoden i en POST-body over almindelig HTTP. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'The password is kept out of the URL.', da: 'Adgangskoden holdes ude af URL’en.' },
        { en: 'POST encrypts the password body.', da: 'POST krypterer adgangskode-bodyen.' },
        { en: 'The connection is still unencrypted.', da: 'Forbindelsen er stadig ukrypteret.' },
        { en: 'HTTPS is still needed to protect the password in transit.', da: 'HTTPS er stadig nødvendigt for at beskytte adgangskoden under overførslen.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'A POST body keeps the password out of the URL, but plain HTTP does not encrypt the connection. POST is not encryption, so HTTPS/TLS is still needed to protect the password in transit.',
        da: 'En POST-body holder adgangskoden ude af URL’en, men almindelig HTTP krypterer ikke forbindelsen. POST er ikke kryptering, så HTTPS/TLS er stadig nødvendigt for at beskytte adgangskoden under overførslen.',
      },
    }),
    b.single({
      slug: 'https-tls',
      section: 'HTTPS and Secure Contexts',
      prompt: {
        en: 'What does HTTPS add to HTTP?',
        da: 'Hvad tilføjer HTTPS til HTTP?',
      },
      options: [
        { en: 'Traffic is protected using TLS.', da: 'Trafikken beskyttes ved hjælp af TLS.' },
        { en: 'Every response becomes a 200 OK.', da: 'Hvert svar bliver 200 OK.' },
        { en: 'CORS is no longer needed for cross-origin requests.', da: 'CORS er ikke længere nødvendigt for cross-origin-anmodninger.' },
        { en: 'The client no longer sends headers.', da: 'Klienten sender ikke længere headers.' },
      ],
      answer: 0,
      explanation: {
        en: 'HTTPS protects HTTP traffic with TLS. It does not change status codes, remove the need for CORS, or remove headers.',
        da: 'HTTPS beskytter HTTP-trafik med TLS. Det ændrer ikke statuskoder, fjerner ikke behovet for CORS og fjerner ikke headers.',
      },
    }),
    b.matrix({
      slug: 'secure-contexts',
      section: 'HTTPS and Secure Contexts',
      prompt: {
        en: 'Consider pages served from https://shop.example, http://localhost:5173 and http://shop.example. Is each statement about secure contexts true or false?',
        da: 'Betragt sider, der serveres fra https://shop.example, http://localhost:5173 og http://shop.example. Er hvert udsagn om sikre kontekster sandt eller falsk?',
      },
      rows: [
        [{ en: 'An HTTPS page is normally a secure context.', da: 'En HTTPS-side er normalt en sikker kontekst.' }, 0],
        [{ en: 'A locally trusted development origin such as localhost can be a secure context.', da: 'Et lokalt betroet udviklingsorigin som localhost kan være en sikker kontekst.' }, 0],
        [{ en: 'A plain HTTP page is always a secure context.', da: 'En almindelig HTTP-side er altid en sikker kontekst.' }, 1],
        [{ en: 'Some browser APIs require a secure context.', da: 'Nogle browser-API’er kræver en sikker kontekst.' }, 0],
      ],
      explanation: {
        en: 'A secure context is normally an HTTPS page or a locally trusted development origin such as localhost. Some browser APIs require one, and plain HTTP outside a potentially trustworthy origin such as localhost is not secure.',
        da: 'En sikker kontekst er normalt en HTTPS-side eller et lokalt betroet udviklingsorigin som localhost. Nogle browser-API’er kræver en, og almindelig HTTP uden for et potentielt troværdigt origin som localhost er ikke sikker.',
      },
    }),
  ],
};
