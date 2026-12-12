import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.js.28-fetch-api';
const b = poolBuilder('web1', noteId, ['web1.fetch-api']);
const retire = (question: Question): Question => ({ ...question, retired: true });
const withCode = (question: Question, code: string, language = 'javascript'): Question => ({
  ...question,
  material: { id: `${question.id}.code`, type: 'code', language, content: code },
});

export const pool: NotePool = {
  noteId,
  questions: [
    // The `Response` object
    retire(b.matrix({
      slug: 'response-members',
      section: 'The `Response` object',
      prompt: {
        en: 'The server answers with status 200 and a JSON body. Is each statement about the Response true or false?',
        da: 'Serveren svarer med status 200 og et JSON-svarindhold. Er hvert udsagn om Response-objektet sandt eller falsk?',
      },
      rows: [
        [{ en: 'response.ok is true.', da: 'response.ok er true.' }, 0],
        [{ en: 'response.status is 200.', da: 'response.status er 200.' }, 0],
        [{ en: 'response.json() returns the parsed value directly.', da: 'response.json() returnerer den parsede værdi direkte.' }, 1],
        [{ en: 'response.url shows the final URL after redirects.', da: 'response.url viser den endelige URL efter omdirigeringer.' }, 0],
      ],
      explanation: {
        en: 'ok is true for 200–299 and status is the numeric code. json() returns a promise, so it must be awaited. url is the final URL after redirects.',
        da: '`ok` er `true` ved status 200–299, og `status` er den numeriske statuskode. `json()` returnerer et løfte. `url` er den endelige URL efter omdirigeringer.',
      },
    })),
    withCode(b.matrix({
      slug: 'response-members.v2',
      section: 'The `Response` object',
      prompt: {
        en: 'Assume this code runs inside an async function and the server answers 200 with a JSON body. Classify each statement about `response`.',
        da: 'Antag, at koden kører inde i en async-funktion, og at serveren svarer 200 med et JSON-svarindhold. Klassificér hvert udsagn om `response`.',
      },
      rows: [
        [{ en: '`response.ok` is true.', da: '`response.ok` er true.' }, 0],
        [{ en: '`response.status` is 200.', da: '`response.status` er 200.' }, 0],
        [{ en: '`response.json()` returns the parsed value directly.', da: '`response.json()` returnerer den parsede værdi direkte.' }, 1],
        [{ en: '`response.url` is the final URL after redirects.', da: '`response.url` er den endelige URL efter omdirigeringer.' }, 0],
      ],
      explanation: {
        en: 'For a 200 response, `ok` is true and `status` is the number 200. `response.json()` returns a promise for the parsed body, so it still has to be awaited. `response.url` is the final URL after redirects.',
        da: 'For et 200-svar er `ok` true, og `status` er tallet 200. `response.json()` returnerer et løfte om det parsede svarindhold, så det skal stadig afventes. `response.url` er den endelige URL efter omdirigeringer.',
      },
    }), 'const response = await fetch("/data.json");'),
    {
      ...b.single({
        slug: 'body-read-once',
        section: 'The `Response` object',
        code: 'const response = await fetch("/data.json");\nconst text = await response.text();\nconst data = await response.json();',
        prompt: {
          en: 'The code reads the body twice. What is the problem?',
          da: 'Koden læser svarindholdet to gange. Hvad er problemet?',
        },
        options: [
          { en: 'The body stream is normally consumed once, so the second read fails or is empty.', da: 'Svarindholdsstrømmen forbruges normalt kun én gang, så den anden læsning fejler eller er tom.' },
          { en: 'json() automatically clears text() and starts over.', da: 'json() rydder automatisk text() og starter forfra.' },
          { en: 'Both reads work because Response caches every format.', da: 'Begge læsninger virker, fordi Response cacherer hvert format.' },
          { en: 'json() must be called before text(), otherwise it throws a syntax error.', da: 'json() skal kaldes før text(), ellers giver det en syntaksfejl.' },
        ],
        answer: 0,
        explanation: {
          en: '`response.text()` consumes the body. When `response.json()` tries to read it again, its promise rejects with a `TypeError`. The saved answer is correct about the failed read, but the second call cannot return an empty body in this example.',
          da: '`response.text()` forbruger svarindholdet. Når `response.json()` forsøger at læse det igen, afvises dens promise med en `TypeError`. Det gemte facit har ret i, at læsningen fejler, men det andet kald kan ikke returnere tomt svarindhold i dette eksempel.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'body-read-once-after-consumption',
      section: 'The `Response` object',
      code: 'const response = await fetch("/data.json");\nconst text = await response.text();\nconst data = await response.json();',
      prompt: {
        en: 'Assume this code runs inside an async function. `response.text()` has consumed the response body. What happens when `response.json()` is called next?',
        da: 'Antag, at koden kører inde i en async-funktion. `response.text()` har forbrugt svarindholdet. Hvad sker der, når `response.json()` kaldes bagefter?',
      },
      options: [
        { en: 'Its promise rejects with a TypeError because the body has already been consumed.', da: 'Dens promise afvises med en TypeError, fordi svarindholdet allerede er forbrugt.' },
        { en: 'It resolves with null.', da: 'Den opfyldes med null.' },
        { en: 'It reads the cached body again and parses it.', da: 'Den læser det cachede svarindhold igen og parser det.' },
        { en: 'It rejects with a JSON syntax error before reading the body.', da: 'Den afvises med en JSON-syntaksfejl, før den læser svarindholdet.' },
      ],
      answer: 0,
      explanation: {
        en: 'A `Response` body is a single-use stream. After `response.text()` consumes it, `response.json()` rejects with a `TypeError` because the body has already been read. Choose one reader, parse the text yourself, or clone the response before consuming it twice.',
        da: 'Et `Response`-objekts svarindhold er en stream, der kun kan bruges én gang. Efter `response.text()` har forbrugt det, afvises `response.json()` med en `TypeError`, fordi svarindholdet allerede er læst. Vælg én læser, parse selv teksten, eller klon svaret, før det forbruges to gange.',
      },
    }),
    b.match({
      slug: 'response-methods',
      section: 'The `Response` object',
      prompt: {
        en: 'Match each Response member to what it gives you.',
        da: 'Match hvert Response-medlem med det, det giver dig.',
      },
      pairs: [
        [{ code: 'response.text()' }, { en: 'A promise for the body as text', da: 'Et løfte om svarindholdet som tekst' }],
        [{ code: 'response.json()' }, { en: 'A promise for the body parsed as JSON', da: 'Et løfte om svarindholdet parset som JSON' }],
        [{ code: 'response.blob()' }, { en: 'A promise for binary body data', da: 'Et løfte om binært svarindhold' }],
        [{ code: 'response.headers' }, { en: 'The response headers exposed to the script', da: 'De svarshoveder, der er synlige for scriptet' }],
      ],
      explanation: {
        en: 'text(), json() and blob() each return a promise for a different body format. headers is the header collection, not a body reader.',
        da: 'text(), json() og blob() returnerer hver et løfte om et forskelligt svarindholdsformat. headers er header-samlingen, ikke en svarindholdslæser.',
      },
    }),
    b.single({
      slug: 'ok-range',
      section: 'The `Response` object',
      prompt: {
        en: 'For which statuses is `response.ok` `true`?',
        da: 'For hvilke statusser er `response.ok` `true`?',
      },
      options: [
        { en: '200 through 299', da: '200 til og med 299' },
        { en: 'Only 200', da: 'Kun 200' },
        { en: 'Any status below 400', da: 'Enhver status under 400' },
        { en: '200 through 399', da: '200 til og med 399' },
      ],
      answer: 0,
      explanation: {
        en: '`ok` is `true` exactly for the `2xx` range. A `304` or a `404` is not `ok`, even though both are ordinary HTTP outcomes.',
        da: '`ok` er `true` præcis for `2xx`-intervallet. En `304` eller `404` er ikke `ok`, selv om begge er almindelige HTTP-udfald.',
      },
    }),
    retire(b.single({
      slug: 'statustext-can-be-empty',
      section: 'The `Response` object',
      prompt: {
        en: 'What does response.statusText hold?',
        da: 'Hvad indeholder response.statusText?',
      },
      options: [
        { en: 'The status text, which can be empty', da: 'Statusteksten, som kan være tom' },
        { en: 'The body as text', da: 'Svarindholdet som tekst' },
        { en: 'The numeric status code', da: 'Den numeriske statuskode' },
        { en: 'The final URL after redirects', da: 'Den endelige URL efter omdirigeringer' },
      ],
      answer: 0,
      explanation: {
        en: 'statusText is the status text of the response, and it can be empty; the number itself is response.status.',
        da: 'statusText er svarets statustekst, og den kan være tom; tallet selv er response.status.',
      },
    })),
    b.single({
      slug: 'statustext-can-be-empty.v2',
      section: 'The `Response` object',
      prompt: {
        en: 'What is logged?',
        da: 'Hvad bliver logget?',
      },
      code: 'const response = new Response(null, { status: 204 });\nconsole.log(response.status);\nconsole.log(response.statusText);',
      options: [
        { en: '204, then an empty string', da: '204, derefter en tom streng' },
        { en: '204, then No Content', da: '204, derefter No Content' },
        { en: '204, then 204', da: '204, derefter 204' },
        { en: '204, then null', da: '204, derefter null' },
      ],
      answer: 0,
      explanation: {
        en: '`response.status` is the number 204. `response.statusText` is separate text and defaults to an empty string here; “No Content” is not supplied automatically. Empty status text is also normal in HTTP/2 responses.',
        da: '`response.status` er tallet 204. `response.statusText` er separat tekst og er her som standard en tom streng; “No Content” leveres ikke automatisk. Tom statustekst er også normalt i HTTP/2-svar.',
      },
    }),

    // HTTP errors and rejected requests
    b.single({
      slug: 'resolves-on-404',
      section: 'HTTP errors and rejected requests',
      code: 'const response = await fetch("/missing.json");\nconsole.log(response.status, response.ok);',
      prompt: {
        en: 'Assume this code runs inside an async function. The server answers 404 Not Found. What happens?',
        da: 'Antag, at koden kører inde i en async-funktion. Serveren svarer 404 Not Found. Hvad sker der?',
      },
      options: [
        { en: 'fetch resolves; 404 and false are logged.', da: 'fetch opfyldes; 404 og false bliver logget.' },
        { en: 'fetch rejects, and the catch handler receives the 404.', da: 'fetch afvises, og catch-håndteringen modtager 404.' },
        { en: 'fetch resolves with null.', da: 'fetch opfyldes med null.' },
        { en: 'fetch rejects, because 4xx responses are network errors.', da: 'fetch afvises, fordi 4xx-svar er netværksfejl.' },
      ],
      answer: 0,
      explanation: {
        en: 'fetch normally resolves for HTTP errors such as 404 or 500. The code must check response.ok or response.status itself. Only failures such as network errors or blocked CORS reject.',
        da: 'fetch opfyldes normalt for HTTP-fejl som 404 eller 500. Koden skal selv kontrollere response.ok eller response.status. Kun fejl som netværksfejl eller blokeret CORS afviser.',
      },
    }),
    b.categorise({
      slug: 'resolve-or-reject',
      section: 'HTTP errors and rejected requests',
      prompt: {
        en: 'Sort each situation by what happens to the pending `fetch()` promise. Assume any failure or abort occurs before `fetch()` has provided a response.',
        da: 'Sortér hver situation efter, hvad der sker med det ventende `fetch()`-løfte. Antag, at fejl og annulleringer sker, før `fetch()` har leveret et svar.',
      },
      categories: [
        { en: 'Promise resolves', da: 'Løftet opfyldes' },
        { en: 'Promise rejects', da: 'Løftet afvises' },
      ],
      items: [
        [{ en: 'The server answers 500 Internal Server Error', da: 'Serveren svarer 500 Internal Server Error' }, 0],
        [{ en: 'The server answers 404 Not Found', da: 'Serveren svarer 404 Not Found' }, 0],
        [{ en: 'The network connection fails', da: 'Netværksforbindelsen fejler' }, 1],
        [{ en: 'The browser blocks the request through CORS', da: 'Browseren blokerer anmodningen via CORS' }, 1],
        [{ en: 'The request is aborted with an AbortSignal', da: 'Anmodningen annulleres med et AbortSignal' }, 1],
      ],
      explanation: {
        en: 'HTTP error statuses still produce a `Response`. Inspect `ok` or `status` on it. A network failure, CORS block or abort before the response rejects the pending `fetch()` promise. Once `fetch()` has fulfilled, an abort during body consumption rejects the body-read promise.',
        da: 'HTTP-fejlstatusser giver stadig et `Response`-objekt. Brug `ok` eller `status` til at undersøge svaret. En netværksfejl, CORS-blokering eller annullering før svaret afviser det ventende `fetch()`-løfte. Når `fetch()` har leveret et svar, afviser en annullering under læsning af svarindholdet løftet for selve læsningen.',
      },
    }),
    b.bug({
      slug: 'json-on-empty-body',
      section: 'HTTP errors and rejected requests',
      prompt: {
        en: 'A DELETE request receives 204 No Content, and the call fails while parsing. Mark the line with the bug.',
        da: 'En DELETE-anmodning modtager 204 No Content, og kaldet fejler under parsingen. Markér linjen med fejlen.',
      },
      code: 'async function removeItem(id) {\n    const response = await fetch(`/items/${id}`, { method: "DELETE" });\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    return await response.json();\n}',
      line: 4,
      explanation: {
        en: '204 No Content has an empty body, so json() fails. A successful status alone does not guarantee a body; return nothing or check the status first.',
        da: '204 No Content har et tomt svarindhold, så json() fejler. En vellykket status garanterer ikke et svarindhold; returnér intet, eller kontrollér status først.',
      },
    }),
    b.typed({
      slug: 'get-json-guard',
      section: 'HTTP errors and rejected requests',
      prompt: {
        en: 'Write a guard that throws an `Error` for an unsuccessful HTTP status, with a message such as `"HTTP 404"`. The response is stored in `response`.',
        da: 'Skriv en kontrol, der kaster en `Error` ved en mislykket HTTP-status, med en besked som `"HTTP 404"`. Svaret er gemt i `response`.',
      },
      code: 'async function getJSON(url) {\n    const response = await fetch(url);\n{{answer}}\n    return await response.json();\n}',
      expected: 'if (!response.ok) throw new Error(`HTTP ${response.status}`);',
      alternatives: [
        'if (response.ok === false) throw new Error(`HTTP ${response.status}`);',
        'if (!response.ok) { throw new Error(`HTTP ${response.status}`); }',
        'if (response.status < 200 || response.status > 299) throw new Error(`HTTP ${response.status}`);',
      ],
      codeCheck:
        'const originalFetch = globalThis.fetch;\nconst respond = (body, status) => () => Promise.resolve({\n    ok: status >= 200 && status <= 299,\n    status,\n    json: () => Promise.resolve(body),\n});\n\nasync function getJSON(url) {\n    const response = await fetch(url);\n{{answer}}\n    return await response.json();\n}\n\nglobalThis.fetch = respond({ value: 7 }, 200);\nif ((await getJSON("/ok")).value !== 7) throw new Error("successful response");\n\nglobalThis.fetch = respond({}, 404);\ntry {\n    await getJSON("/missing");\n    throw new Error("404 must throw");\n} catch (error) {\n    if (error.message !== "HTTP 404") throw new Error("wrong message: " + error.message);\n}\n\nglobalThis.fetch = respond({}, 500);\ntry {\n    await getJSON("/broken");\n    throw new Error("500 must throw");\n} catch (error) {\n    if (error.message !== "HTTP 500") throw new Error("wrong message: " + error.message);\n}\n\nglobalThis.fetch = originalFetch;',
      explanation: {
        en: '`fetch` resolves even for `500`, so the helper checks `response.ok` and throws its own error. Without the guard, `response.json()` would try to parse the error body as if it were data.',
        da: '`fetch` opfyldes også for `500`, så hjælpemetoden kontrollerer `response.ok` og kaster sin egen fejl. Uden kontrollen ville `response.json()` forsøge at parse fejlsvarindholdet som data.',
      },
    }),
    b.matrix({
      slug: 'http-error-claims',
      section: 'HTTP errors and rejected requests',
      prompt: {
        en: 'Is each statement about HTTP errors and fetch true or false?',
        da: 'Er hvert udsagn om HTTP-fejl og fetch sandt eller falsk?',
      },
      rows: [
        [{ en: 'A 500 response rejects the fetch promise.', da: 'Et 500-svar afviser fetch-løftet.' }, 1],
        [{ en: 'A blocked CORS request rejects the fetch promise.', da: 'En blokeret CORS-anmodning afviser fetch-løftet.' }, 0],
        [{ en: 'A successful status guarantees a valid JSON body.', da: 'En vellykket status garanterer et gyldigt JSON-svarindhold.' }, 1],
        [{ en: 'An empty 204 body makes json() fail.', da: 'Et tomt 204-svarindhold får json() til at fejle.' }, 0],
      ],
      explanation: {
        en: 'HTTP errors resolve with a Response; only failures such as network errors, CORS blocks and aborts reject. A 2xx status says nothing about body shape, and 204 has no body to parse.',
        da: 'HTTP-fejl opfyldes med et Response-objekt; kun fejl som netværksfejl, CORS-blokeringer og annulleringer afviser. En 2xx-status siger intet om svarindholdets form, og 204 har intet svarindhold at parse.',
      },
    }),

    // Promise-chain syntax
    b.output({
      slug: 'chain-failure-skips',
      section: 'Promise-chain syntax',
      prompt: {
        en: 'Assume the server responds with HTTP 500.',
        da: 'Antag, at serveren svarer med HTTP 500.',
      },
      code: 'fetch("/data.json")\n    .then((response) => {\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        return response.json();\n    })\n    .then((data) => console.log("title", data.title))\n    .catch((error) => console.log("failed", error.message));',
      options: ['failed HTTP 500', 'title Post', 'failed HTTP 500\ntitle Post', 'title Post\nfailed HTTP 500'],
      answer: 0,
      run: 'const fakeFetch = () => Promise.resolve({\n    ok: false,\n    status: 500,\n    json: () => Promise.resolve({ title: "Post" }),\n});\n\nfakeFetch("/data.json")\n    .then((response) => {\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        return response.json();\n    })\n    .then((data) => console.log("title", data.title))\n    .catch((error) => console.log("failed", error.message));',
      explanation: {
        en: 'The guard throws because `ok` is `false`, so parsing and the later fulfillment handler are skipped. The rejection reaches `.catch()`, which logs `failed HTTP 500`.',
        da: 'Kontrollen kaster, fordi `ok` er `false`, så parsingen og den senere opfyldelseshåndtering springes over. Afvisningen når `.catch()`, som logger `failed HTTP 500`.',
      },
    }),
    b.single({
      slug: 'chain-vs-await-equivalent',
      section: 'Promise-chain syntax',
      prompt: {
        en: 'Inside an async function, which async/await version performs the same steps as the chain below?',
        da: 'Inde i en async-funktion, hvilken async/await-version udfører de samme trin som kæden nedenfor?',
      },
      code: 'fetch("/products.json")\n    .then((response) => response.json())\n    .then((data) => console.log(data));',
      options: [
        { en: 'const response = await fetch("/products.json");\nconst data = await response.json();\nconsole.log(data);', da: 'const response = await fetch("/products.json");\nconst data = await response.json();\nconsole.log(data);' },
        { en: 'const data = await fetch("/products.json").json();\nconsole.log(data);', da: 'const data = await fetch("/products.json").json();\nconsole.log(data);' },
        { en: 'const data = fetch("/products.json");\nconsole.log(data);', da: 'const data = fetch("/products.json");\nconsole.log(data);' },
        { en: 'const response = fetch("/products.json");\nconst data = response.json();\nconsole.log(data);', da: 'const response = fetch("/products.json");\nconst data = response.json();\nconsole.log(data);' },
      ],
      answer: 0,
      explanation: {
        en: 'The chain performs two asynchronous steps: the request and then reading the body. Both need await in the async version. The fetch promise itself has no .json() method; the Response you receive after awaiting it does.',
        da: 'Kæden udfører to asynkrone trin: anmodningen og derefter læsningen af svarindholdet. Begge skal afventes i async-versionen. Fetch-løftet selv har ingen .json()-metode; det Response-objekt, man modtager efter afventningen, har.',
      },
    }),
    b.bug({
      slug: 'forgotten-return-json',
      section: 'Promise-chain syntax',
      prompt: {
        en: 'The fetch succeeds, but the second handler receives `undefined` instead of the parsed data. Mark the line with the bug.',
        da: 'Fetch-kaldet lykkes, men den anden `.then`-funktion modtager `undefined` i stedet for de fortolkede data. Markér linjen med fejlen.',
      },
      code: 'fetch("/data.json")\n    .then((response) => {\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        response.json();\n    })\n    .then((data) => console.log(data));',
      line: 4,
      explanation: {
        en: 'Line 4 starts parsing but returns `undefined`, so the next handler receives `undefined`. It needs `return response.json()`, which also keeps the parse inside the chain.',
        da: 'Linje 4 starter parsingen, men returnerer `undefined`, så den næste håndtering modtager `undefined`. Der skal stå `return response.json()`, hvilket også holder parsingen inde i kæden.',
      },
    }),

    // Sending JSON
    b.typed({
      slug: 'post-json-options',
      section: 'Sending JSON',
      prompt: {
        en: 'Complete the fetch options that send `{ name: "Book", quantity: 2 }` as JSON with the correct content type.',
        da: 'Udfyld fetch-indstillingerne, der sender `{ name: "Book", quantity: 2 }` som JSON med den korrekte content type.',
      },
      code: 'const response = await fetch("/items", {\n    method: "POST",\n    headers: {\n        "Content-Type": {{type}},\n    },\n    body: JSON.stringify({ name: "Book", quantity: 2 }),\n});',
      slot: 'type',
      expected: '"application/json"',
      alternatives: ["'application/json'"],
      codeCheck:
        'const originalFetch = globalThis.fetch;\nlet seen;\nglobalThis.fetch = (url, options) => {\n    seen = { url, options };\n    return Promise.resolve({ ok: true, status: 201 });\n};\n\nconst response = await fetch("/items", {\n    method: "POST",\n    headers: {\n        "Content-Type": {{answer}},\n    },\n    body: JSON.stringify({ name: "Book", quantity: 2 }),\n});\n\nif (!response.ok) throw new Error("request failed");\nif (seen.options.method !== "POST") throw new Error("method must be POST");\nconst header = seen.options.headers["Content-Type"] ?? seen.options.headers["content-type"];\nif (header !== "application/json") throw new Error("wrong content type: " + header);\nconst body = JSON.parse(seen.options.body);\nif (body.name !== "Book" || body.quantity !== 2) throw new Error("body must be JSON text of the object");\n\nglobalThis.fetch = originalFetch;',
      explanation: {
        en: 'The Content-Type header describes the body format, and JSON.stringify() creates the body text. The request method is POST; without it, fetch would send a GET and the body would be invalid.',
        da: 'Content-Type-headeren beskriver bodyens format, og JSON.stringify() opretter bodyteksten. Metoden er POST; uden den ville fetch sende en GET, og bodyen ville være ugyldig.',
      },
    }),
    b.single({
      slug: 'formdata-content-type',
      section: 'Sending JSON',
      prompt: {
        en: 'You send a FormData instance as the request body. What should the Content-Type header be?',
        da: 'Du sender en FormData-instans som anmodningens body. Hvad skal Content-Type-headeren være?',
      },
      options: [
        { en: 'Leave it unset so the browser supplies the multipart boundary.', da: 'Lad den være tom, så browseren leverer multipart-grænsen.' },
        { en: 'Set it to application/json.', da: 'Sæt den til application/json.' },
        { en: 'Set it to text/plain.', da: 'Sæt den til text/plain.' },
        { en: 'Set it to multipart/form-data without a boundary.', da: 'Sæt den til multipart/form-data uden grænse.' },
      ],
      answer: 0,
      explanation: {
        en: 'FormData needs a generated multipart boundary, which the browser adds when it sets the header. Setting multipart/form-data by hand omits the boundary.',
        da: 'FormData kræver en genereret multipart-grænse, som browseren tilføjer, når den sætter headeren. Sættes multipart/form-data i hånden, mangler grænsen.',
      },
    }),
    b.single({
      slug: 'body-method-pairing',
      section: 'Sending JSON',
      prompt: {
        en: 'Which of these requests can you make with `fetch()`?',
        da: 'Hvilken af disse anmodninger kan du lave med `fetch()`?',
      },
      options: [
        { en: 'POST with a JSON body', da: 'POST med en JSON-body' },
        { en: 'GET with a JSON body', da: 'GET med en JSON-body' },
        { en: 'HEAD with a JSON body', da: 'HEAD med en JSON-body' },
        { en: 'GET with both a body and a Content-Type header', da: 'GET med både en body og en Content-Type-header' },
      ],
      answer: 0,
      explanation: {
        en: '`fetch()` allows a request body with `POST`. If you supply a body with `GET` or `HEAD`, `fetch()` returns a promise that rejects with a `TypeError`.',
        da: '`fetch()` tillader indhold i en `POST`-anmodning. Hvis du giver en `GET`- eller `HEAD`-anmodning indhold, returnerer `fetch()` et løfte, der afvises med en `TypeError`.',
      },
    }),

    // Request options
    b.match({
      slug: 'request-options',
      section: 'Request options',
      prompt: {
        en: 'Match each fetch option to what it controls.',
        da: 'Match hver fetch-indstilling med det, den styrer.',
      },
      pairs: [
        [{ code: 'method' }, { en: 'The HTTP method, GET by default', da: 'HTTP-metoden, GET som standard' }],
        [{ code: 'signal' }, { en: 'An AbortSignal for cancellation', da: 'Et AbortSignal til annullering' }],
        [{ code: 'credentials' }, { en: 'The cookie and credential policy', da: 'Politikken for cookies og credentials' }],
        [{ code: 'cache' }, { en: 'How the request interacts with the HTTP cache', da: 'Hvordan anmodningen samspiller med HTTP-cachen' }],
      ],
      explanation: {
        en: 'method names the operation, signal carries cancellation, credentials decides about cookies and cache controls the HTTP cache. mode is normally left alone.',
        da: 'method navngiver operationen, signal bærer annulleringen, credentials afgør cookies, og cache styrer HTTP-cachen. mode bør normalt ikke ændres.',
      },
    }),
    b.single({
      slug: 'default-method',
      section: 'Request options',
      prompt: {
        en: 'fetch("/data.json", { headers: { Accept: "application/json" } }) runs without a method option. Which HTTP method is used?',
        da: 'fetch("/data.json", { headers: { Accept: "application/json" } }) kører uden en method-indstilling. Hvilken HTTP-metode bruges?',
      },
      options: [
        { en: 'GET', da: 'GET' },
        { en: 'POST', da: 'POST' },
        { en: 'HEAD', da: 'HEAD' },
        { en: 'The browser refuses the call without method', da: 'Browseren afviser kaldet uden method' },
      ],
      answer: 0,
      explanation: {
        en: 'The method option defaults to GET, so a read request can omit it. POST and other methods must be named explicitly.',
        da: 'method-indstillingen er som standard GET, så en læseanmodning kan udelade den. POST og andre metoder skal angives eksplicit.',
      },
    }),
    b.matrix({
      slug: 'option-claims',
      section: 'Request options',
      prompt: {
        en: 'Is each statement about fetch options true or false?',
        da: 'Er hvert udsagn om fetch-indstillinger sandt eller falsk?',
      },
      rows: [
        [{ en: 'GET requests can carry a body.', da: 'GET-anmodninger kan have en body.' }, 1],
        [{ en: 'The default credentials policy is "same-origin".', da: 'Standardpolitikken for credentials er "same-origin".' }, 0],
        [{ en: 'headers is subject to browser restrictions.', da: 'headers er underlagt browserens begrænsninger.' }, 0],
        [{ en: 'mode should normally be changed to control CORS yourself.', da: 'mode bør normalt ændres for selv at styre CORS.' }, 1],
      ],
      explanation: {
        en: 'Fetch requests using GET or HEAD cannot have a body, credentials defaults to "same-origin", and some headers are controlled by the browser. Leave the CORS behaviour in place rather than setting mode.',
        da: 'Fetch-anmodninger med GET eller HEAD kan ikke have en body, credentials er som standard "same-origin", og nogle headere styres af browseren. Lad CORS-adfærden være i stedet for at sætte mode.',
      },
    }),

    // Canceling a request
    b.single({
      slug: 'abort-signal-wiring',
      section: 'Canceling a request',
      prompt: {
        en: 'Which option connects an AbortController to a fetch call so controller.abort() cancels it?',
        da: 'Hvilken indstilling forbinder en AbortController med et fetch-kald, så controller.abort() annullerer det?',
      },
      options: [
        { en: 'signal: controller.signal', da: 'signal: controller.signal' },
        { en: 'signal: controller', da: 'signal: controller' },
        { en: 'abort: controller.signal', da: 'abort: controller.signal' },
        { en: 'cancel: controller.abort', da: 'cancel: controller.abort' },
      ],
      answer: 0,
      explanation: {
        en: 'Use `controller.signal` as the `signal` option so `fetch()` can react to cancellation. Calling `controller.abort()` without an argument rejects a still-pending fetch promise with an `AbortError`.',
        da: 'Giv `controller.signal` som indstillingen `signal`, så `fetch()` kan reagere på afbrydelsen. Et kald til `controller.abort()` uden argument afviser et afventende fetch-løfte med en `AbortError`.',
      },
    }),
    b.output({
      slug: 'abort-error-name',
      section: 'Canceling a request',
      code: 'const controller = new AbortController();\n\nfetch("/data.json", { signal: controller.signal })\n    .catch((error) => {\n        if (error.name !== "AbortError") console.error(error);\n        else console.log("ignored");\n    });\n\ncontroller.abort();',
      options: ['ignored', 'Nothing at all', 'An AbortError is rethrown', 'HTTP 0'],
      answer: 0,
      run: 'const controller = new AbortController();\n\nnew Promise((resolve, reject) => {\n    controller.signal.addEventListener("abort", () => {\n        const error = new Error("The operation was aborted");\n        error.name = "AbortError";\n        reject(error);\n    });\n})\n    .catch((error) => {\n        if (error.name !== "AbortError") console.error(error);\n        else console.log("ignored");\n    });\n\ncontroller.abort();',
      explanation: {
        en: 'An aborted request rejects with an error whose name is `AbortError`. The handler checks that name and logs `ignored` instead of treating the expected cancellation as a failure.',
        da: 'En annulleret anmodning afvises med en fejl, hvis navn er `AbortError`. Håndteringen kontrollerer navnet og logger `ignored` i stedet for at behandle den forventede annullering som en fejl.',
      },
    }),
    { ...b.matrix({
      slug: 'abort-claims',
      section: 'Canceling a request',
      prompt: {
        en: 'Is each statement about aborting a request true or false?',
        da: 'Er hvert udsagn om annullering af en anmodning sandt eller falsk?',
      },
      rows: [
        [{ en: 'Aborting rejects pending work, including body consumption.', da: 'Annullering afviser afventende arbejde, også læsning af svarindholdet.' }, 0],
        [{ en: 'Aborting guarantees the server never received the request.', da: 'Annullering garanterer, at serveren aldrig modtog anmodningen.' }, 1],
        [{ en: 'The same controller can be reused for a new request after abort.', da: 'Den samme controller kan genbruges til en ny anmodning efter annullering.' }, 1],
        [{ en: 'The rejection from an abort has the name AbortError.', da: 'Afvisningen fra en annullering har navnet AbortError.' }, 0],
      ],
      explanation: {
        en: 'Aborting stops the client-side work but cannot undo a request already sent. A controller that has aborted is done, so create a new one for the next request.',
        da: 'Annullering stopper arbejdet på klientsiden, men kan ikke fortryde en anmodning, der allerede er sendt. En controller, der er annulleret, er brugt op, så opret en ny til næste anmodning.',
      },
    }), retired: true },
    b.matrix({
      slug: 'abort-claims-default-reason',
      section: 'Canceling a request',
      prompt: {
        en: 'Is each statement about aborting a request with an AbortController true or false?',
        da: 'Er hvert udsagn om annullering af en anmodning med en AbortController sandt eller falsk?',
      },
      rows: [
        [{ en: 'Aborting rejects pending work, including body consumption.', da: 'Annullering afviser afventende arbejde, også læsning af svarindholdet.' }, 0],
        [{ en: 'Aborting guarantees the server never received the request.', da: 'Annullering garanterer, at serveren aldrig modtog anmodningen.' }, 1],
        [{ en: 'The same controller can be reused for a new request after abort.', da: 'Den samme controller kan genbruges til en ny anmodning efter annullering.' }, 1],
        [{ en: 'Calling abort() without a reason rejects with an AbortError.', da: 'Et kald til abort() uden en årsag afviser med en AbortError.' }, 0],
      ],
      explanation: {
        en: 'Aborting stops the client-side work but cannot undo a request already sent. Calling abort() without a reason uses an AbortError by default; abort(reason) can supply another reason. A controller that has aborted is done, so create a new one for the next request.',
        da: 'Annullering stopper arbejdet på klientsiden, men kan ikke fortryde en anmodning, der allerede er sendt. Et kald til abort() uden en årsag bruger en AbortError som standard; abort(reason) kan angive en anden årsag. En controller, der er annulleret, er brugt op, så opret en ny til næste anmodning.',
      },
    }),

    // Relative URLs and HTML responses
    b.single({
      slug: 'relative-url-base',
      section: 'Relative URLs and HTML responses',
      prompt: {
        en: 'A script at /js/app/main.js runs on the page /shop/index.html and calls fetch("data.json"). What is the request resolved against?',
        da: 'Et script på /js/app/main.js kører på siden /shop/index.html og kalder fetch("data.json"). Hvad tolkes den relative URL ud fra?',
      },
      options: [
        { en: 'The document’s base URL, not the script file’s location', da: 'Dokumentets base-URL, ikke scriptfilens placering' },
        { en: 'The folder of main.js, so /js/app/data.json', da: 'Mappen med main.js, altså /js/app/data.json' },
        { en: 'Always the site root, so /data.json', da: 'Altid webstedets rod, altså /data.json' },
        { en: 'The browser’s installation folder', da: 'Browserens installationsmappe' },
      ],
      answer: 0,
      explanation: {
        en: 'Relative URLs resolve against the document base URL, not the script file’s location. The page is `/shop/index.html`, so `fetch("data.json")` requests `/shop/data.json`; the script folder `/js/app/` does not matter.',
        da: 'Relative URL’er tolkes ud fra dokumentets base-URL, ikke scriptfilens placering. Siden er `/shop/index.html`, så `fetch("data.json")` anmoder om `/shop/data.json`; scriptmappen `/js/app/` er uden betydning.',
      },
    }),
    b.single({
      slug: 'html-insertion-safety',
      section: 'Relative URLs and HTML responses',
      prompt: {
        en: 'An API returns a trusted HTML fragment that must become markup in the page. Which approach fits, and what is the caveat?',
        da: 'En API returnerer et betroet HTML-fragment, der skal blive markup på siden. Hvilken fremgangsmåde passer, og hvad er forbeholdet?',
      },
      options: [
        { en: 'Read it with response.text() and insert it with innerHTML, only for trusted, sanitized content.', da: 'Læs det med response.text(), og indsæt det med innerHTML, kun for betroet, saniteret indhold.' },
        { en: 'Read it with response.json() and insert it with innerHTML, because JSON is safe.', da: 'Læs det med response.json(), og indsæt det med innerHTML, fordi JSON er sikkert.' },
        { en: 'Read it with response.text() and insert it with textContent, which renders the markup.', da: 'Læs det med response.text(), og indsæt det med textContent, som gengiver markup.' },
        { en: 'Use innerHTML for every API field, so formatting is preserved.', da: 'Brug innerHTML til hvert API-felt, så formateringen bevares.' },
      ],
      answer: 0,
      explanation: {
        en: 'innerHTML parses markup, so it is only for trusted, sanitized content. textContent shows text literally, and JSON is data rather than markup.',
        da: 'innerHTML parser markup, så det er kun til betroet, saniteret indhold. textContent viser teksten bogstaveligt, og JSON er data, ikke markup.',
      },
    }),
    b.bug({
      slug: 'innerhtml-for-plain-field',
      section: 'Relative URLs and HTML responses',
      prompt: {
        en: 'Assume this code runs inside an async function. A user-supplied name field can inject markup into the page. Mark the line with the bug.',
        da: 'Antag, at koden kører inde i en async-funktion. Et brugerskrevet navnefelt kan injicere markup i siden. Markér linjen med fejlen.',
      },
      code: 'const response = await fetch("/api/profile");\nconst profile = await response.json();\n\nconst name = document.createElement("h1");\nname.innerHTML = profile.name;\ndocument.body.append(name);',
      line: 5,
      explanation: {
        en: 'An ordinary API text field must be rendered with textContent. innerHTML would parse any markup in the name as part of the page.',
        da: 'Et almindeligt tekstfelt fra en API skal gengives med textContent. innerHTML ville parse enhver markup i navnet som en del af siden.',
      },
    }),

    // CORS
    b.single({
      slug: 'no-cors-is-not-a-bypass',
      section: 'CORS',
      prompt: {
        en: 'A cross-origin API fails from the page. A teammate suggests mode: "no-cors". What happens?',
        da: 'En cross-origin-API fejler fra siden. En kollega foreslår mode: "no-cors". Hvad sker der?',
      },
      options: [
        { en: 'The response becomes opaque, so the script cannot read its status or body.', da: 'Svaret bliver uigennemsigtigt, så scriptet ikke kan læse statuskoden eller svarindholdet.' },
        { en: 'CORS is disabled and the JSON can be read normally.', da: 'CORS deaktiveres, og JSON’en kan læses normalt.' },
        { en: 'The browser asks the user for permission.', da: 'Browseren spørger brugeren om tilladelse.' },
        { en: 'The request is sent as a same-origin request.', da: 'Anmodningen sendes som en same-origin-anmodning.' },
      ],
      answer: 0,
      explanation: {
        en: 'mode: "no-cors" is not a bypass. It produces an opaque response whose status and body the script cannot read; cross-origin access must be allowed by the server through CORS headers.',
        da: 'mode: "no-cors" er ingen omvej. Det giver et uigennemsigtigt svar, hvis statuskode og svarindhold scriptet ikke kan læse; cross-origin-adgang skal tillades af serveren via CORS-headere.',
      },
    }),
    b.categorise({
      slug: 'cors-or-not',
      section: 'CORS',
      prompt: {
        en: 'Sort each statement by whether it concerns CORS or something else.',
        da: 'Sortér hvert udsagn efter, om det handler om CORS eller noget andet.',
      },
      categories: [
        { en: 'About CORS', da: 'Om CORS' },
        { en: 'Not about CORS', da: 'Ikke om CORS' },
      ],
      items: [
        [{ en: 'The server must permit cross-origin browser access with response headers.', da: 'Serveren skal tillade cross-origin-adgang fra browseren med svarshoveder.' }, 0],
        [{ en: 'Sending JSON or custom headers can require a preflight request.', da: 'Afsendelse af JSON eller egne headere kan kræve en preflight-anmodning.' }, 0],
        [{ en: 'A controller.abort() cancels a pending request.', da: 'controller.abort() annullerer en afventende anmodning.' }, 1],
        [{ en: 'mode: "no-cors" gives an opaque response.', da: 'mode: "no-cors" giver et uigennemsigtigt svar.' }, 0],
        [{ en: 'Response.json() parses the body after the request succeeds.', da: 'Response.json() parser svarindholdet, efter anmodningen lykkes.' }, 1],
      ],
      explanation: {
        en: 'CORS is the server’s permission for cross-origin browser reads, sometimes with a preflight. Aborting and parsing the body are separate mechanisms.',
        da: 'CORS er serverens tilladelse til cross-origin-læsning i browseren, undertiden med en preflight. Annullering og parsing af svarindholdet er separate mekanismer.',
      },
    }),
    b.single({
      slug: 'cors-vs-authentication',
      section: 'CORS',
      prompt: {
        en: 'A request works from the command line with an API key but fails on the page. Which explanation fits?',
        da: 'En anmodning virker fra kommandolinjen med en API-nøgle, men fejler på siden. Hvilken forklaring passer?',
      },
      options: [
        { en: 'Authentication and CORS are separate requirements; the server may not allow the page’s origin.', da: 'Godkendelse og CORS er separate krav; serveren tillader muligvis ikke sidens origin.' },
        { en: 'The API key is always invalid in a browser.', da: 'API-nøglen er altid ugyldig i en browser.' },
        { en: 'Command-line clients ignore CORS, so the key must be broken.', da: 'Kommandolinjeklienter ignorerer CORS, så nøglen må være defekt.' },
        { en: 'Browsers cannot send Authorization headers at all.', da: 'Browsere kan slet ikke sende Authorization-headere.' },
      ],
      answer: 0,
      explanation: {
        en: 'A working command-line request proves neither browser access nor CORS permission. Authentication says who you are; CORS says whether this origin may read the response.',
        da: 'En velfungerende kommandolinjeanmodning beviser hverken browseradgang eller CORS-tilladelse. Godkendelse siger, hvem du er; CORS siger, om dette origin må læse svaret.',
      },
    }),

    // Loading and displayed results
    retire(b.multi({
      slug: 'loading-outcomes',
      section: 'Loading and displayed results',
      prompt: {
        en: 'A page loads data with fetch and disables the search button while the request runs. Which statements about what the page should show are true? Select all that apply.',
        da: 'En side indlæser data med fetch og deaktiverer søgeknappen, mens anmodningen kører. Hvilke udsagn om, hvad siden bør vise, er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'Show a loading state while the request runs, then the result or an error.', da: 'Vis en indlæsningstilstand, mens anmodningen kører, derefter resultatet eller en fejl.' },
        { en: 'Restore disabled controls in finally, after success and after failure.', da: 'Gendan deaktiverede kontrolelementer i finally, efter både succes og fejl.' },
        { en: 'Treat a successful but empty response, such as 204 No Content, as its own outcome.', da: 'Behandl et vellykket men tomt svar, for eksempel 204 No Content, som sit eget udfald.' },
        { en: 'Show every HTTP error as a rejection, because fetch rejects on 404 and 500.', da: 'Vis hver HTTP-fejl som en afvisning, fordi fetch afviser ved 404 og 500.' },
        { en: 'Skip the body reading, because a resolved fetch already has the data.', da: 'Spring læsningen af svarindholdet over, fordi et opfyldt fetch allerede har dataene.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The page shows loading, then the result or an error, and finally restores the controls; an empty success such as 204 is its own outcome. HTTP errors resolve instead of rejecting, and the body still has to be read asynchronously.',
        da: 'Siden viser indlæsning og derefter resultatet eller en fejl, og finally gendanner kontrolelementerne; et tomt vellykket svar som 204 er sit eget udfald. HTTP-fejl opfyldes i stedet for at afvises, og svarindholdet skal stadig læses asynkront.',
      },
    })),
    b.single({
      slug: 'loading-outcomes.v2',
      section: 'Loading and displayed results',
      prompt: {
        en: 'Assume `button`, `setStatus`, `showEmpty`, `showResults` and `showError` already exist. The server answers HTTP 200 with the body `{"items":[]}`. What should the page show when `loadResults()` finishes?',
        da: 'Antag, at `button`, `setStatus`, `showEmpty`, `showResults` og `showError` allerede findes. Serveren svarer HTTP 200 med indholdet `{"items":[]}`. Hvad bør siden vise, når `loadResults()` er færdig?',
      },
      code: 'async function loadResults() {\n    setStatus("Loading…");\n    button.disabled = true;\n    try {\n        const response = await fetch("/search?q=css");\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        const data = await response.json();\n        if (!Array.isArray(data.items)) throw new Error("Unexpected response");\n        if (data.items.length === 0) {\n            showEmpty();\n        } else {\n            showResults(data.items);\n        }\n    } catch (error) {\n        showError(error.message);\n    } finally {\n        button.disabled = false;\n    }\n}',
      options: [
        {
          en: 'The empty-results state, and the search button is enabled again.',
          da: 'Tomt-resultat-tilstanden, og søgeknappen er aktiveret igen.',
        },
        { en: 'The previous results, because an empty array is ignored.', da: 'De tidligere resultater, fordi et tomt array ignoreres.' },
        { en: 'An HTTP error, because the response contains no items.', da: 'En HTTP-fejl, fordi svaret ikke indeholder elementer.' },
        { en: 'A loading state, because the request never completes.', da: 'En indlæsningstilstand, fordi anmodningen aldrig afsluttes.' },
      ],
      answer: 0,
      explanation: {
        en: '`response.ok` is true and `response.json()` parses the body. `data.items` is an array, but its length is 0, so `showEmpty()` runs; `finally` then sets `button.disabled = false`. An empty array is a successful but empty outcome, not an HTTP error, a parse error or an unfinished request.',
        da: '`response.ok` er true, og `response.json()` parser svarindholdet. `data.items` er et array, men længden er 0, så `showEmpty()` kører; derefter sætter `finally` `button.disabled = false`. Et tomt array er et vellykket men tomt udfald, ikke en HTTP-fejl, en parsefejl eller en uafsluttet anmodning.',
      },
    }),
    b.single({
      slug: 'stale-response',
      section: 'Loading and displayed results',
      prompt: {
        en: 'A user types again while the first request is still running, and the older response arrives last. What should the code do?',
        da: 'Brugeren skriver igen, mens den første anmodning stadig kører, og det ældste svar ankommer sidst. Hvad skal koden gøre?',
      },
      options: [
        { en: 'Cancel obsolete requests or otherwise prevent the stale response from replacing the newer result.', da: 'Annullere forældede anmodninger eller på anden måde forhindre det gamle svar i at erstatte det nyere resultat.' },
        { en: 'Display whichever response arrives last, because it is the freshest.', da: 'Vise det svar, der ankommer sidst, fordi det er det nyeste.' },
        { en: 'Display both responses and let the user choose.', da: 'Vise begge svar og lade brugeren vælge.' },
        { en: 'Nothing; fetch always returns responses in request order.', da: 'Intet; fetch returnerer altid svar i anmodningsrækkefølge.' },
      ],
      answer: 0,
      explanation: {
        en: 'Response order is not request order. Cancel obsolete requests with an AbortSignal or ignore responses that no longer match the current input, so a slow older response cannot overwrite a newer result.',
        da: 'Svars rækkefølge er ikke anmodningers rækkefølge. Annullér forældede anmodninger med et AbortSignal, eller ignorér svar, der ikke længere passer til det aktuelle input, så et langsomt ældre svar ikke overskriver et nyere resultat.',
      },
    }),
    b.bug({
      slug: 'controls-stay-disabled',
      section: 'Loading and displayed results',
      prompt: {
        en: 'The search button stays disabled after a failed request, so the user cannot retry. Mark the line with the bug.',
        da: 'Søgeknappen forbliver deaktiveret efter en fejlet anmodning, så brugeren ikke kan prøve igen. Markér linjen med fejlen.',
      },
      code: 'async function search() {\n    button.disabled = true;\n    try {\n        const response = await fetch("/search");\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        showResults(await response.json());\n    } catch (error) {\n        showError(error);\n    } finally {\n        button.disabled = true;\n    }\n}',
      line: 10,
      explanation: {
        en: 'The `finally` block disables the control again instead of restoring it. It must set `button.disabled = false` so the user can retry after success or failure.',
        da: '`finally`-blokken deaktiverer kontrolelementet igen i stedet for at gendanne det. Der skal stå `button.disabled = false`, så brugeren kan prøve igen efter succes eller fejl.',
      },
    }),
  ],
};
