import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.js.30-consuming-web-apis';
const b = poolBuilder('web1', noteId, ['web1.fetch-api']);
const retire = (question: Question): Question => ({ ...question, retired: true });
const withCode = (question: Question, code: string, language = 'javascript'): Question => ({
  ...question,
  material: { id: `${question.id}.code`, type: 'code', language, content: code },
});

export const pool: NotePool = {
  noteId,
  questions: [
    // Endpoints and request parts
    retire(b.single({
      slug: 'endpoint-definition',
      section: 'Endpoints and request parts',
      prompt: {
        en: 'The Dog API documents `GET https://dog.ceo/api/breeds/image/random`. Which description matches an endpoint?',
        da: 'Dog API dokumenterer `GET https://dog.ceo/api/breeds/image/random`. Hvilken beskrivelse passer på et endpoint?',
      },
      options: [
        { en: 'An HTTP method combined with a URL for one operation', da: 'En HTTP-metode kombineret med en URL til én operation' },
        { en: 'Any URL that happens to return JSON', da: 'Enhver URL, der tilfældigvis returnerer JSON' },
        { en: 'The JSON field that holds the result', da: 'Det JSON-felt, der indeholder resultatet' },
        { en: 'The base URL alone, without a path', da: 'Kun base-URL’en, uden en sti' },
      ],
      answer: 0,
      explanation: {
        en: 'An endpoint combines a method with a URL for a specific operation. The same host can expose several endpoints with different paths and methods.',
        da: 'Et endpoint kombinerer en metode med en URL til en bestemt operation. Samme vært kan udstille flere endpoints med forskellige stier og metoder.',
      },
    })),
    withCode(b.single({
      slug: 'endpoint-definition.v2',
      section: 'Endpoints and request parts',
      prompt: {
        en: 'The documentation below lists one endpoint. Inside an async function, which call uses it exactly as documented?',
        da: 'Dokumentationen nedenfor viser ét endpoint. Inde i en async-funktion, hvilket kald bruger det præcis som dokumenteret?',
      },
      options: [
        { en: 'await fetch("https://dog.ceo/api/breeds/image/random");', da: 'await fetch("https://dog.ceo/api/breeds/image/random");' },
        { en: 'await fetch("https://dog.ceo/api/breeds/image/random", { method: "POST" });', da: 'await fetch("https://dog.ceo/api/breeds/image/random", { method: "POST" });' },
        { en: 'await fetch("https://dog.ceo/api/breeds/image");', da: 'await fetch("https://dog.ceo/api/breeds/image");' },
        { en: 'await fetch("https://dog.ceo/api/breeds/image/random/extra");', da: 'await fetch("https://dog.ceo/api/breeds/image/random/extra");' },
      ],
      answer: 0,
      explanation: {
        en: 'An endpoint is the documented method plus URL. The first call uses the default GET and the full documented path. The second changes the method to POST; the third and fourth change the path and address a different operation.',
        da: 'Et endpoint er den dokumenterede metode plus URL. Det første kald bruger standard-GET og den fulde dokumenterede sti. Det andet ændrer metoden til POST; det tredje og fjerde ændrer stien og henvender sig til en anden operation.',
      },
    }), 'GET https://dog.ceo/api/breeds/image/random', 'text'),
    b.match({
      slug: 'request-parts',
      section: 'Endpoints and request parts',
      prompt: {
        en: 'Match each part of a request to its purpose.',
        da: 'Match hver del af en anmodning med dens formål.',
      },
      pairs: [
        [{ en: 'Base URL', da: 'Base-URL' }, { en: 'Common host and optional version prefix', da: 'Fælles vært og eventuelt et versionspræfiks' }],
        [{ en: 'Path', da: 'Sti' }, { en: 'The resource or operation', da: 'Ressourcen eller operationen' }],
        [{ en: 'Query parameters', da: 'Query-parametre' }, { en: 'Filters, field selection, coordinates or pagination', da: 'Filtre, feltvalg, koordinater eller paginering' }],
        [{ en: 'Headers', da: 'Headers' }, { en: 'Authentication, accepted formats and other metadata', da: 'Godkendelse, accepterede formater og andre metadata' }],
        [{ en: 'Body', da: 'Body' }, { en: 'Submitted data for methods such as POST', da: 'Indsendte data til metoder som POST' }],
      ],
      explanation: {
        en: 'A request is built from a base URL, a path, optional query parameters, headers and, for methods such as POST, a body.',
        da: 'En anmodning er bygget af en base-URL, en sti, eventuelle query-parametre, headers og, for metoder som POST, en body.',
      },
    }),
    retire(b.matrix({
      slug: 'documentation-over-inference',
      section: 'Endpoints and request parts',
      prompt: {
        en: 'Is each statement about reading API documentation true or false?',
        da: 'Er hvert udsagn om læsning af API-dokumentation sandt eller falsk?',
      },
      rows: [
        [{ en: 'Field names can be inferred from the URL instead of the docs.', da: 'Feltnavne kan udledes af URL’en i stedet for dokumentationen.' }, 1],
        [{ en: 'The documented methods and units should be followed.', da: 'De dokumenterede metoder og enheder bør følges.' }, 0],
        [{ en: 'Authentication rules are part of the API’s contract.', da: 'Godkendelsesregler er en del af API’ens kontrakt.' }, 0],
        [{ en: 'Usage limits are the same for every API.', da: 'Brugsgrænser er de samme for enhver API.' }, 1],
      ],
      explanation: {
        en: 'Methods, authentication, field names, units and limits are API-specific and documented. Guessing them from a URL or from another service leads to wrong requests.',
        da: 'Metoder, godkendelse, feltnavne, enheder og grænser er API-specifikke og dokumenterede. Gætteri ud fra en URL eller en anden tjeneste giver forkerte anmodninger.',
      },
    })),
    withCode(b.matrix({
      slug: 'documentation-over-inference.v2',
      section: 'Endpoints and request parts',
      prompt: {
        en: 'The documentation below describes the items endpoint. Classify each statement.',
        da: 'Dokumentationen nedenfor beskriver items-endpointet. Klassificér hvert udsagn.',
      },
      rows: [
        [{ en: 'The endpoint uses `GET` and the path `/v1/items`.', da: 'Endpointet bruger `GET` og stien `/v1/items`.' }, 0],
        [{ en: 'The `q` search value is sent in the JSON request body.', da: 'Søgeværdien `q` sendes i JSON-anmodningens body.' }, 1],
        [{ en: 'An `Authorization: Bearer` header is required.', da: 'En `Authorization: Bearer`-header kræves.' }, 0],
        [{ en: 'The 60 requests/minute limit applies to every API.', da: 'Grænsen på 60 anmodninger i minuttet gælder for enhver API.' }, 1],
      ],
      explanation: {
        en: 'The documented endpoint is `GET /v1/items`. `page` and `q` are query parameters, not body fields, and the Authorization header is required. The rate limit is specific to this API, not universal.',
        da: 'Det dokumenterede endpoint er `GET /v1/items`. `page` og `q` er query-parametre, ikke body-felter, og Authorization-headeren kræves. Hastighedsgrænsen er specifik for denne API, ikke universel.',
      },
    }), 'GET https://api.example.com/v1/items\nAuthorization: Bearer <token>\nQuery: page (integer), q (string)\nRate limit: 60 requests/minute', 'text'),

    // Requesting a dog image
    b.output({
      slug: 'dog-response-shape',
      section: 'Requesting a dog image',
      code: 'const responseData = {\n    status: "success",\n    message: "https://images.dog.ceo/breeds/akita/akita_inu_blanc.jpg",\n};\n\nconsole.log(responseData.status);\nconsole.log(new URL(responseData.message).hostname);',
      options: [
        'success\nimages.dog.ceo',
        'images.dog.ceo\nsuccess',
        'success\ndog.ceo',
        'https://images.dog.ceo/breeds/akita/akita_inu_blanc.jpg\nsuccess',
      ],
      answer: 0,
      explanation: {
        en: 'The sample response has `status` `success` and `message` holding an image URL. `hostname` is only the host part, `images.dog.ceo`.',
        da: 'Eksempelsvaret har `status` `success`, og `message` indeholder en billed-URL. `hostname` er kun værtsdelen, `images.dog.ceo`.',
      },
    }),
    b.output({
      slug: 'http-status-vs-api-status',
      section: 'Requesting a dog image',
      prompt: {
        en: 'Assume this code runs inside an async function. The server responds with HTTP 200 and a JSON object whose status field is "success".',
        da: 'Antag, at koden kører inde i en async-funktion. Serveren svarer med HTTP 200 og et JSON-objekt, hvor status-feltet er "success".',
      },
      code: 'const response = await fetch("https://dog.ceo/api/breeds/image/random");\nconst data = await response.json();\n\nconsole.log(response.status);\nconsole.log(data.status);',
      options: ['200\nsuccess', 'success\n200', '200\n200', 'success\nsuccess'],
      answer: 0,
      run: 'const fetch = () => Promise.resolve({\n    ok: true,\n    status: 200,\n    json: () => Promise.resolve({\n        status: "success",\n        message: "https://images.dog.ceo/breeds/akita/akita_inu_blanc.jpg",\n    }),\n});\n\nconst response = await fetch("https://dog.ceo/api/breeds/image/random");\nconst data = await response.json();\n\nconsole.log(response.status);\nconsole.log(data.status);',
      explanation: {
        en: '`response.status` is the HTTP status, `200`. `data.status` is the API’s own result field, `success`. `response.ok` describes HTTP success, while `data.status` describes the API result.',
        da: '`response.status` er HTTP-statussen, `200`. `data.status` er API’ens eget resultatfelt, `success`. `response.ok` beskriver HTTP-succes, mens `data.status` beskriver API-resultatet.',
      },
    }),
    b.bug({
      slug: 'status-checked-on-response',
      section: 'Requesting a dog image',
      prompt: {
        en: 'Every valid dog response is rejected, even though the HTTP request succeeded. Mark the line with the bug.',
        da: 'Hvert gyldigt hundesvar afvises, selv om HTTP-anmodningen lykkedes. Markér linjen med fejlen.',
      },
      code: 'async function getDogImage() {\n    const response = await fetch("https://dog.ceo/api/breeds/image/random");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n\n    const data = await response.json();\n    if (response.status !== "success") {\n        throw new Error("Unexpected dog image response");\n    }\n\n    return data.message;\n}',
      line: 6,
      explanation: {
        en: 'The API’s result is in `data.status`, not `response.status`. Line 6 compares the numeric HTTP status with `"success"`, so it always throws; it must read `data.status !== "success"`.',
        da: 'API’ens resultat ligger i `data.status`, ikke `response.status`. Linje 6 sammenligner den numeriske HTTP-status med `"success"`, så den kaster altid; der skal stå `data.status !== "success"`.',
      },
    }),
    b.typed({
      slug: 'guard-dog-response',
      section: 'Requesting a dog image',
      prompt: {
        en: 'Complete the if condition so a response is accepted only when data.status is "success" and data.message is a string.',
        da: 'Udfyld if-betingelsen, så et svar kun accepteres, når data.status er "success", og data.message er en streng.',
      },
      code: 'async function getDogImage() {\n    const response = await fetch("https://dog.ceo/api/breeds/image/random");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n\n    const data = await response.json();\n    {{answer}} {\n        throw new Error("Unexpected dog image response");\n    }\n\n    return data.message;\n}',
      expected: 'if (data?.status !== "success" || typeof data.message !== "string")',
      alternatives: [
        'if (data.status !== "success" || typeof data.message !== "string")',
        'if (typeof data.message !== "string" || data?.status !== "success")',
        "if (data?.status !== 'success' || typeof data.message !== 'string')",
      ],
      codeCheck:
        'const originalFetch = globalThis.fetch;\nlet payload;\nglobalThis.fetch = () => Promise.resolve({\n    ok: true,\n    status: 200,\n    json: () => Promise.resolve(payload),\n});\n\nasync function getDogImage() {\n    const response = await fetch("https://dog.ceo/api/breeds/image/random");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n\n    const data = await response.json();\n    {{answer}} {\n        throw new Error("Unexpected dog image response");\n    }\n\n    return data.message;\n}\n\npayload = { status: "success", message: "https://images.dog.ceo/breeds/akita/akita_inu_blanc.jpg" };\nconst url = await getDogImage();\nif (url !== "https://images.dog.ceo/breeds/akita/akita_inu_blanc.jpg") throw new Error("valid response rejected");\n\npayload = { status: "error", message: "No image" };\ntry {\n    await getDogImage();\n    throw new Error("error status must be rejected");\n} catch (error) {\n    if (error.message !== "Unexpected dog image response") throw error;\n}\n\npayload = { status: "success", message: 42 };\ntry {\n    await getDogImage();\n    throw new Error("non-string message must be rejected");\n} catch (error) {\n    if (error.message !== "Unexpected dog image response") throw error;\n}\n\nglobalThis.fetch = originalFetch;',
      explanation: {
        en: 'Parsing JSON does not validate its fields. The guard checks both the API status and the type of message, so an error-shaped response becomes a clear message instead of an unusable image URL.',
        da: 'Parsing af JSON validerer ikke felterne. Kontrollen undersøger både API-status og typen af message, så et fejlformet svar bliver en tydelig besked i stedet for en ubrugelig billed-URL.',
      },
    }),
    retire(b.single({
      slug: 'display-dog-image',
      section: 'Requesting a dog image',
      prompt: {
        en: 'The API has returned an image URL. What is the correct way to show it, and what can still fail?',
        da: 'API’en har returneret en billed-URL. Hvad er den korrekte måde at vise den på, og hvad kan stadig fejle?',
      },
      options: [
        { en: 'Assign it to an existing image’s src and set useful alternative text; the image can still fail to load.', da: 'Sæt den på et eksisterende billedes src, og giv det en nyttig alternativ tekst; indlæsningen af billedet kan stadig mislykkes.' },
        { en: 'Insert it with innerHTML as an img tag; image loading then cannot fail.', da: 'Indsæt den med innerHTML som et img-tag; så kan billedindlæsningen ikke fejle.' },
        { en: 'Log the URL to the console; the browser displays image URLs automatically.', da: 'Log URL’en i konsollen; browseren viser billed-URL’er automatisk.' },
        { en: 'Set document.body.textContent to the URL so the image appears.', da: 'Sæt document.body.textContent til URL’en, så billedet vises.' },
      ],
      answer: 0,
      explanation: {
        en: 'Assigning the URL to an existing img element’s src displays it, and alt text describes it. Loading the image is a separate operation that can fail after the API request succeeded.',
        da: 'At sætte URL’en på et eksisterende img-elements src viser billedet, og alt-tekst beskriver det. Indlæsningen af billedet er en separat operation, som kan fejle, efter API-anmodningen er lykkedes.',
      },
    })),
    b.single({
      slug: 'display-dog-image.v2',
      section: 'Requesting a dog image',
      prompt: {
        en: 'Assume this code runs inside an async function, `response` is a successful Dog API response, and `#dog` is an existing `img` element. What does the code do, and what can still fail?',
        da: 'Antag, at koden kører inde i en async-funktion, at `response` er et vellykket Dog API-svar, og at `#dog` er et eksisterende `img`-element. Hvad gør koden, og hvad kan stadig fejle?',
      },
      code: 'const data = await response.json();\nconst image = document.querySelector("#dog");\nimage.src = data.message;\nimage.alt = "Random dog";',
      options: [
        {
          en: 'It sets the image source and alt text; the image request can still fail to load.',
          da: 'Den sætter billedets src og alt-tekst; billedanmodningen kan stadig mislykkes.',
        },
        { en: 'It inserts the URL as HTML; the image cannot fail after the API succeeded.', da: 'Den indsætter URL’en som HTML; billedet kan ikke fejle, efter API’en lykkedes.' },
        { en: 'It displays the URL as text; no image request is made.', da: 'Den viser URL’en som tekst; der laves ingen billedanmodning.' },
        { en: 'It logs the URL; the browser displays it automatically.', da: 'Den logger URL’en; browseren viser den automatisk.' },
      ],
      answer: 0,
      explanation: {
        en: 'Setting `image.src` starts a separate image request, and `alt` describes the image. The API request can succeed while the image load still fails, for example on a 404 or a broken image host.',
        da: 'At sætte `image.src` starter en separat billedanmodning, og `alt` beskriver billedet. API-anmodningen kan lykkes, mens billedindlæsningen stadig fejler, for eksempel ved en 404 eller en brudt billedhost.',
      },
    }),

    // Query parameters with `URL`
    b.output({
      slug: 'search-url-example',
      section: 'Query parameters with `URL`',
      code: 'const url = new URL("https://api.example.com/search");\nurl.searchParams.set("q", "web development");\nurl.searchParams.set("page", "2");\nconsole.log(url.toString());',
      options: [
        'https://api.example.com/search?q=web+development&page=2',
        'https://api.example.com/search?q=web%20development&page=2',
        'https://api.example.com/search?q="web development"&page=2',
        'https://api.example.com/search?page=2&q=web development',
      ],
      answer: 0,
      explanation: {
        en: '`URLSearchParams` encodes the space as `+` and joins the parameters with `&`, in the order they were set. The raw space in the last option is not a valid encoded URL.',
        da: '`URLSearchParams` koder mellemrummet som `+` og forbinder parametrene med `&`, i den rækkefølge, de blev sat. Det rå mellemrum i den sidste valgmulighed er ikke en gyldig kodet URL.',
      },
    }),
    b.single({
      slug: 'why-encode-ampersand',
      section: 'Query parameters with `URL`',
      code: 'const url = new URL("https://api.example.com/v1/items");\nurl.searchParams.set("q", "css & html");\nconsole.log(url.toString());',
      prompt: {
        en: 'The logged URL contains %26 instead of a literal &. Why?',
        da: 'Den loggede URL indeholder %26 i stedet for et bogstaveligt &. Hvorfor?',
      },
      options: [
        { en: 'The value is encoded, so the & stays part of q instead of starting a new parameter.', da: 'Værdien kodes, så & forbliver en del af q i stedet for at starte en ny parameter.' },
        { en: 'URLs cannot contain &, so the browser removes it.', da: 'URL’er kan ikke indeholde &, så browseren fjerner det.' },
        { en: 'The server rejects a raw &, so fetch rewrites the URL.', da: 'Serveren afviser et rå &, så fetch omskriver URL’en.' },
        { en: 'searchParams only accepts letters and replaces everything else with codes.', da: 'searchParams accepterer kun bogstaver og erstatter alt andet med koder.' },
      ],
      answer: 0,
      explanation: {
        en: 'In a query string, a literal `&` separates parameters. Encoding it as `%26` keeps it inside the `q` value, which is why `searchParams` is safer than concatenating raw input.',
        da: 'I en query-streng adskiller et bogstaveligt `&` parametrene. Kodes det som `%26`, forbliver det inde i `q`-værdien, og derfor er `searchParams` sikrere end at sammenkæde rå input.',
      },
    }),
    b.typed({
      slug: 'set-page-parameter',
      section: 'Query parameters with `URL`',
      prompt: {
        en: 'Use `url.searchParams` to add the `page=2` query parameter and keep `category=books`.',
        da: 'Brug `url.searchParams` til at tilføje parameteren `page=2` og beholde `category=books`.',
      },
      code: 'const url = new URL("https://api.example.com/v1/items");\nurl.searchParams.set("category", "books");\n{{answer}}\nconsole.log(url.toString());',
      expected: 'url.searchParams.set("page", "2");',
      alternatives: [
        'url.searchParams.set("page", "2")',
        'url.searchParams.set("page", 2);',
        'url.searchParams.append("page", "2");',
        'url.searchParams.append("page", "2")',
      ],
      codeCheck:
        'const url = new URL("https://api.example.com/v1/items");\nurl.searchParams.set("category", "books");\n{{answer}}\nif (url.searchParams.get("category") !== "books") throw new Error("category parameter lost");\nif (url.searchParams.get("page") !== "2") throw new Error("page parameter must be 2");\nif (url.toString() !== "https://api.example.com/v1/items?category=books&page=2") throw new Error("unexpected URL: " + url);',
      explanation: {
        en: 'searchParams.set adds page and leaves the existing category in place. Building the query through URLSearchParams encodes the values and avoids malformed separators.',
        da: 'searchParams.set tilføjer page og lader den eksisterende category være. Opbygning af queryen via URLSearchParams koder værdierne og undgår fejlbehæftede separatorer.',
      },
    }),
    b.matrix({
      slug: 'url-search-claims',
      section: 'Query parameters with `URL`',
      prompt: {
        en: 'Is each statement about URLSearchParams true or false?',
        da: 'Er hvert udsagn om URLSearchParams sandt eller falsk?',
      },
      rows: [
        [{ en: 'Setting q to "web development" produces q=web+development.', da: 'Sættes q til "web development", giver det q=web+development.' }, 0],
        [{ en: 'Setting q to "a&b" leaves that & literal in the query string.', da: 'Sættes q til "a&b", forbliver det & bogstaveligt i query-strengen.' }, 1],
        [{ en: 'URLSearchParams encodes spaces and special characters.', da: 'URLSearchParams koder mellemrum og specialtegn.' }, 0],
        [{ en: 'Concatenating raw input into a URL is as safe as using searchParams.', da: 'At sammenkæde rå input i en URL er lige så sikkert som at bruge searchParams.' }, 1],
      ],
      explanation: {
        en: '`searchParams` encodes spaces and special characters. A raw `&` would split the query into another parameter, and concatenating unencoded input can produce a malformed URL.',
        da: '`searchParams` koder mellemrum og specialtegn. Et rå `&` ville dele queryen i en ekstra parameter, og sammenkædning af ukodet input kan give en fejlbehæftet URL.',
      },
    }),

    // Weather data and units
    b.output({
      slug: 'weather-print',
      section: 'Weather data and units',
      code: 'const data = {\n    current: { temperature_2m: 7.5, wind_speed_10m: 12.4 },\n    current_units: { temperature_2m: "°C", wind_speed_10m: "km/h" },\n};\n\nconst temperature = data?.current?.temperature_2m;\nconst unit = data?.current_units?.temperature_2m;\n\nif (!Number.isFinite(temperature) || typeof unit !== "string") {\n    throw new Error("Unexpected weather response");\n}\n\nconsole.log(`${temperature} ${unit}`);',
      options: ['7.5 °C', '7.5', '°C', '7.5 °C 12.4 km/h'],
      answer: 0,
      explanation: {
        en: 'The code reads `7.5` from `current` and `°C` from `current_units`, then prints them separated by a space. Wind speed is never printed.',
        da: 'Koden læser `7.5` fra `current` og `°C` fra `current_units` og udskriver dem adskilt af et mellemrum. Vindhastigheden udskrives ikke.',
      },
    }),
    retire(b.single({
      slug: 'why-read-units',
      section: 'Weather data and units',
      prompt: {
        en: 'Why does the code read temperature_2m from current_units instead of printing the number on its own?',
        da: 'Hvorfor læser koden temperature_2m fra current_units i stedet for at udskrive tallet alene?',
      },
      options: [
        { en: 'Units come from the response or documented request options; a bare number is not meaningful.', da: 'Enheder kommer fra svaret eller de dokumenterede fetch-indstillinger; et bart tal er ikke meningsfuldt.' },
        { en: 'Because the API always returns temperatures in Fahrenheit.', da: 'Fordi API’en altid returnerer temperaturer i Fahrenheit.' },
        { en: 'Because JSON numbers cannot keep their decimals.', da: 'Fordi JSON-tal ikke kan bevare deres decimaler.' },
        { en: 'Because Open-Meteo sends units only in HTTP headers.', da: 'Fordi Open-Meteo kun sender enheder i HTTP-headers.' },
      ],
      answer: 0,
      explanation: {
        en: 'Temperature, wind speed and timestamps need their unit or time-zone context. The unit is part of the response, so the code reads it rather than assuming one.',
        da: 'Temperatur, vindhastighed og tidsstempler kræver deres enhed eller tidszone. Enheden er en del af svaret, så koden læser den i stedet for at antage en.',
      },
    })),
    b.single({
      slug: 'why-read-units.v2',
      section: 'Weather data and units',
      prompt: {
        en: 'Why does the code read the unit instead of printing 7.5 on its own?',
        da: 'Hvorfor læser koden enheden i stedet for at udskrive 7.5 alene?',
      },
      code: 'const data = {\n    current: { temperature_2m: 7.5 },\n    current_units: { temperature_2m: "°C" },\n};\n\nconsole.log(`${data.current.temperature_2m} ${data.current_units.temperature_2m}`);',
      options: [
        {
          en: 'The number alone does not say whether it is °C or °F; the response supplies the unit.',
          da: 'Tallet alene siger ikke, om det er °C eller °F; svaret leverer enheden.',
        },
        { en: 'JSON numbers lose their decimal part, so 7.5 is actually stored as 7.', da: 'JSON-tal mister deres decimaldel, så 7.5 gemmes faktisk som 7.' },
        { en: 'The unit is needed to convert the value from Celsius to Kelvin.', da: 'Enheden er nødvendig for at konvertere værdien fra Celsius til Kelvin.' },
        { en: 'Open-Meteo sends units only in HTTP headers, never in the body.', da: 'Open-Meteo sender kun enheder i HTTP-headers, aldrig i bodyen.' },
      ],
      answer: 0,
      explanation: {
        en: '`7.5` is just a number; without `current_units.temperature_2m` the page cannot say whether it means °C or °F. The response supplies the unit, so the code reads it instead of assuming one. JSON keeps the decimal `7.5`, and this API returns units in the body.',
        da: '`7.5` er bare et tal; uden `current_units.temperature_2m` kan siden ikke sige, om det betyder °C eller °F. Svaret leverer enheden, så koden læser den i stedet for at antage en. JSON bevarer decimalen `7.5`, og denne API returnerer enheder i bodyen.',
      },
    }),
    b.bug({
      slug: 'unit-read-as-temperature',
      section: 'Weather data and units',
      prompt: {
        en: 'Assume this excerpt runs inside an async function and `response` is the weather response fetched earlier. The page shows °C °C instead of 7.5 °C. Mark the line with the bug.',
        da: 'Antag, at uddraget kører inde i en async-funktion, og at `response` er det vejrsvar, der blev hentet tidligere. Siden viser °C °C i stedet for 7.5 °C. Markér linjen med fejlen.',
      },
      code: 'const data = await response.json();\nconst temperature = data?.current_units?.temperature_2m;\nconst unit = data?.current_units?.temperature_2m;\n\nconsole.log(`${temperature} ${unit}`);',
      line: 2,
      explanation: {
        en: 'Line 2 reads the unit instead of the value. The temperature is in `data.current.temperature_2m`; `current_units` holds only the unit text.',
        da: 'Linje 2 læser enheden i stedet for værdien. Temperaturen ligger i `data.current.temperature_2m`; `current_units` indeholder kun enhedsteksten.',
      },
    }),
    b.single({
      slug: 'numeric-string-validation',
      section: 'Weather data and units',
      code: 'const data = await response.json();\nconst temperature = data?.current?.temperature_2m;\nconst unit = data?.current_units?.temperature_2m;\n\nif (!Number.isFinite(temperature) || typeof unit !== "string") {\n    throw new Error("Unexpected weather response");\n}\n\nconsole.log(`${temperature} ${unit}`);',
      prompt: {
        en: 'Assume this excerpt runs inside an async function and `response` is the weather response fetched earlier. The API changes and now returns `temperature_2m` as the string `"7.5"`. What happens?',
        da: 'Antag, at uddraget kører inde i en async-funktion, og at `response` er det vejrsvar, der blev hentet tidligere. API’en ændrer sig og returnerer nu `temperature_2m` som strengen `"7.5"`. Hvad sker der?',
      },
      options: [
        { en: 'The guard throws, because Number.isFinite("7.5") is false.', da: 'Kontrollen kaster, fordi Number.isFinite("7.5") er false.' },
        { en: 'The guard converts "7.5" to 7.5 and prints 7.5 °C.', da: 'Kontrollen konverterer "7.5" til 7.5 og udskriver 7.5 °C.' },
        { en: 'The guard passes, because a non-empty string is truthy.', da: 'Kontrollen slipper igennem, fordi en ikke-tom streng er truthy.' },
        { en: 'fetch rejects the response before the guard runs.', da: 'fetch afviser svaret, før kontrollen kører.' },
      ],
      answer: 0,
      explanation: {
        en: '`Number.isFinite` accepts only numbers, so a numeric string fails it. A successful HTTP status does not guarantee the expected data shape, which is why the response is validated.',
        da: '`Number.isFinite` accepterer kun tal, så en numerisk streng fejler. En vellykket HTTP-status garanterer ikke den forventede dataform, og derfor valideres svaret.',
      },
    }),

    // Authentication and keys
    b.single({
      slug: 'private-key-location',
      section: 'Authentication and keys',
      prompt: {
        en: 'An API needs a key with write access to the company’s account. Where does that key belong?',
        da: 'En API kræver en nøgle med skriveadgang til virksomhedens konto. Hvor hører den nøgle til?',
      },
      options: [
        { en: 'On a server that makes the request, never in browser JavaScript, storage or a public repository.', da: 'På en server, der udfører anmodningen, aldrig i browserens JavaScript, storage eller et offentligt repository.' },
        { en: 'In a constant at the top of the front-end JavaScript file.', da: 'I en konstant øverst i front-endens JavaScript-fil.' },
        { en: 'In localStorage so it survives a page reload.', da: 'I localStorage, så den overlever en genindlæsning af siden.' },
        { en: 'In the HTML as a data attribute so scripts can read it.', da: 'I HTML’en som et data-attribut, så scripts kan læse den.' },
      ],
      answer: 0,
      explanation: {
        en: 'Anything shipped in browser JavaScript is visible to users, and localStorage and HTML attributes are no safer. A private key with write access belongs on a server.',
        da: 'Alt, der sendes i browserens JavaScript, er synligt for brugerne, og localStorage og HTML-attributter er ikke sikrere. En privat nøgle med skriveadgang hører på en server.',
      },
    }),
    retire(b.multi({
      slug: 'browser-key-claims',
      section: 'Authentication and keys',
      prompt: {
        en: 'Which statements about API keys in browser code are true? Select all that apply.',
        da: 'Hvilke udsagn om API-nøgler i browserkode er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'Anything shipped in browser JavaScript is visible to users.', da: 'Alt, der sendes i browserens JavaScript, er synligt for brugerne.' },
        { en: 'Only public or restricted browser keys should be used in front-end code.', da: 'Kun offentlige eller begrænsede browser-nøgler bør bruges i front-end-kode.' },
        { en: 'Every API accepts its key in the same query parameter.', da: 'Enhver API accepterer sin nøgle i den samme query-parameter.' },
        { en: 'Private keys belong on a server.', da: 'Private nøgler hører på en server.' },
        { en: 'localStorage hides a key from the user.', da: 'localStorage skjuler en nøgle for brugeren.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Browser code is public, so only public or restricted keys belong there and private keys stay on a server. A restricted key is still a credential: it must be limited to what the provider explicitly allows in browsers. There is no universal key field, and storage is readable by the user.',
        da: 'Browserkode er offentlig, så kun offentlige eller begrænsede nøgler hører der, og private nøgler bliver på en server. En begrænset nøgle er stadig en credential: den skal være begrænset til det, udbyderen udtrykkeligt tillader i browsere. Der findes ikke et universelt nøglefelt, og storage kan læses af brugeren.',
      },
    })),
    b.categorise({
      slug: 'browser-or-server-key',
      section: 'Authentication and keys',
      prompt: {
        en: 'Sort each key by where it may be used. Assume each restricted key is explicitly permitted for browser use by its provider.',
        da: 'Sortér hver nøgle efter, hvor den må bruges. Antag, at hver begrænset nøgle udtrykkeligt er tilladt til brug i browseren af udbyderen.',
      },
      categories: [
        { en: 'May be used in browser JavaScript', da: 'Må bruges i browserens JavaScript' },
        { en: 'Must stay on a server', da: 'Skal blive på en server' },
      ],
      items: [
        [{ en: 'A public read-only key the documentation allows in browsers', da: 'En offentlig læsenøgle, som dokumentationen tillader i browsere' }, 0],
        [{ en: 'A restricted key limited to one public endpoint', da: 'En begrænset nøgle, der kun gælder ét offentligt endpoint' }, 0],
        [{ en: 'A private key with write access', da: 'En privat nøgle med skriveadgang' }, 1],
        [{ en: 'A key with full access to the account', da: 'En nøgle med fuld adgang til kontoen' }, 1],
      ],
      explanation: {
        en: 'Keys shipped to the browser must be public or narrowly restricted. Limiting a key to one public endpoint does not make it safe to disclose unless the provider explicitly permits browser use. Write access or full account access makes a key private and requires a server.',
        da: 'Nøgler, der sendes til browseren, skal være offentlige eller snævert begrænsede. At begrænse en nøgle til ét offentligt endpoint gør den ikke sikker at offentliggøre, medmindre udbyderen udtrykkeligt tillader brug i browseren. Skriveadgang eller fuld kontoadgang gør en nøgle privat og kræver en server.',
      },
    }),
    b.bug({
      slug: 'private-key-in-front-end',
      section: 'Authentication and keys',
      prompt: {
        en: 'This file is served to every visitor, so the private key can be copied. Mark the line with the bug.',
        da: 'Denne fil sendes til hver besøgende, så den private nøgle kan kopieres. Markér linjen med fejlen.',
      },
      code: 'async function loadOrders() {\n    const response = await fetch("https://api.example.com/v1/orders", {\n        headers: {\n            Authorization: "Bearer sk_live_51Hx9private",\n        },\n    });\n\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    return await response.json();\n}',
      line: 4,
      explanation: {
        en: 'Line 4 embeds a private key in front-end code, where every visitor can read it. The request belongs on a server that keeps the key; the browser may call that server instead.',
        da: 'Linje 4 indlejrer en privat nøgle i front-end-kode, hvor hver besøgende kan læse den. Anmodningen hører på en server, der opbevarer nøglen; browseren kan kalde den server i stedet.',
      },
    }),

    // Limits and caching
    b.single({
      slug: 'too-many-requests',
      section: 'Limits and caching',
      prompt: {
        en: 'A response has status 429 and a Retry-After header. What does it mean?',
        da: 'Et svar har status 429 og en Retry-After-header. Hvad betyder det?',
      },
      options: [
        { en: 'Too many requests; wait before trying again, for example as Retry-After says.', da: 'For mange anmodninger; vent længere før næste forsøg, for eksempel som Retry-After angiver.' },
        { en: 'The API key is missing from the request.', da: 'API-nøglen mangler i anmodningen.' },
        { en: 'The request body was too large for the server.', da: 'Anmodningens body var for stor til serveren.' },
        { en: 'The endpoint has moved permanently.', da: 'Endpointet er flyttet permanent.' },
      ],
      answer: 0,
      explanation: {
        en: '`429 Too Many Requests` signals a rate limit, and `Retry-After` can indicate when another request is allowed. Retrying immediately makes the problem worse.',
        da: '`429 Too Many Requests` signalerer en hastighedsgrænse, og `Retry-After` kan angive, hvornår en ny anmodning er tilladt. Øjeblikkelig gentagelse gør problemet værre.',
      },
    }),
    b.multi({
      slug: 'reduce-api-load',
      section: 'Limits and caching',
      prompt: {
        en: 'Which practices reduce load on an API? Select all that apply.',
        da: 'Hvilke fremgangsmåder reducerer belastningen af en API? Vælg alle, der passer.',
      },
      options: [
        { en: 'Cache reusable results.', da: 'Cache genanvendelige resultater.' },
        { en: 'Debounce input that changes on every keystroke.', da: 'Debounce input, der ændrer sig ved hvert tastetryk.' },
        { en: 'Retry immediately in a tight loop until it succeeds.', da: 'Prøv igen med det samme i en tæt løkke, indtil det lykkes.' },
        { en: 'Wait and back off after a 429.', da: 'Vent længere før næste forsøg efter en 429.' },
        { en: 'Request on every keystroke to keep results fresh.', da: 'Send en anmodning ved hvert tastetryk for at holde resultaterne friske.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Caching, debouncing and backoff reduce unnecessary requests. Tight retry loops and a request per keystroke add load and can trigger rate limits.',
        da: 'Caching, debounce og backoff reducerer unødvendige anmodninger. Tætte gentagelsesløkker og en anmodning pr. tastetryk øger belastningen og kan udløse hastighedsgrænser.',
      },
    }),
    retire(b.matrix({
      slug: 'limit-claims',
      section: 'Limits and caching',
      prompt: {
        en: 'Is each statement about API limits and caching true or false?',
        da: 'Er hvert udsagn om API-grænser og caching sandt eller falsk?',
      },
      rows: [
        [{ en: 'APIs can impose quotas, attribution requirements and rate limits.', da: 'API’er kan pålægge kvoter, krav om kildeangivelse og hastighedsgrænser.' }, 0],
        [{ en: 'A 429 together with Retry-After can indicate when another request is allowed.', da: 'En 429 sammen med Retry-After kan angive, hvornår en ny anmodning er tilladt.' }, 0],
        [{ en: 'Caching every response is safe, even when the data changes constantly.', da: 'Caching af hvert svar er sikkert, også når data ændrer sig konstant.' }, 1],
        [{ en: 'Overlapping polls and uncontrolled retries reduce unnecessary load.', da: 'Overlappende polls og ukontrollerede gentagelser reducerer unødvendig belastning.' }, 1],
      ],
      explanation: {
        en: 'Quotas and rate limits are normal API constraints, and Retry-After helps with backoff. Caching is for reusable results, and overlapping polls or uncontrolled retries add load rather than remove it.',
        da: 'Kvoter og hastighedsgrænser er normale API-begrænsninger, og Retry-After hjælper med backoff. Caching er til genanvendelige resultater, og overlappende polls eller ukontrollerede gentagelser øger belastningen i stedet for at fjerne den.',
      },
    })),

    // Response handling
    b.output({
      slug: 'empty-search-results',
      section: 'Response handling',
      prompt: {
        en: 'Assume this code runs inside an async function. The server responds with HTTP 200 and the body `{"items":[]}`.',
        da: 'Antag, at koden kører inde i en async-funktion. Serveren svarer med HTTP 200 og indholdet `{"items":[]}`.',
      },
      code: 'const response = await fetch("/search?q=zzz");\n\nif (!response.ok) {\n    console.log(`Could not load (HTTP ${response.status})`);\n} else {\n    const data = await response.json();\n    if (!Array.isArray(data.items) || data.items.length === 0) {\n        console.log("No results");\n    } else {\n        console.log(`${data.items.length} results`);\n    }\n}',
      options: ['No results', '0 results', 'Could not load (HTTP 200)', 'undefined'],
      answer: 0,
      run: 'const fetch = () => Promise.resolve({\n    ok: true,\n    status: 200,\n    json: () => Promise.resolve({ items: [] }),\n});\n\nconst response = await fetch("/search?q=zzz");\n\nif (!response.ok) {\n    console.log(`Could not load (HTTP ${response.status})`);\n} else {\n    const data = await response.json();\n    if (!Array.isArray(data.items) || data.items.length === 0) {\n        console.log("No results");\n    } else {\n        console.log(`${data.items.length} results`);\n    }\n}',
      explanation: {
        en: 'The request succeeds, and `items` is an array with length `0`, so the length check sends it to `No results`. A missing or invalid `items` value is a separate case handled by the `Array.isArray` check.',
        da: 'Anmodningen lykkes, og `items` er et array med længden `0`, så længdekontrollen sender den til `No results`. Hvis `items` mangler eller ikke er et array, er det et separat tilfælde, som `Array.isArray`-kontrollen håndterer.',
      },
    }),
    b.single({
      slug: 'missing-items-array',
      section: 'Response handling',
      code: 'const response = await fetch("/search?q=zzz");\nconst data = await response.json();\nconst names = data.items.map((item) => item.name);\nconsole.log(names);',
      prompt: {
        en: 'Assume this code runs inside an async function. When a search has no matches, the API returns `{}`. What happens?',
        da: 'Antag, at koden kører inde i en async-funktion. Når en søgning ikke har nogen træffere, returnerer API’en `{}`. Hvad sker der?',
      },
      options: [
        { en: 'A TypeError, because data.items is undefined and cannot be mapped.', da: 'En TypeError, fordi data.items er undefined og ikke kan mappes.' },
        { en: 'An empty array is logged.', da: 'Et tomt array bliver logget.' },
        { en: 'The fetch promise rejects with a 404.', da: 'Fetch-løftet afvises med en 404.' },
        { en: 'The code logs undefined and continues.', da: 'Koden logger undefined og fortsætter.' },
      ],
      answer: 0,
      explanation: {
        en: 'A successful status does not guarantee the expected shape. `data.items` is `undefined` in `{}`, so `.map()` throws. Check `Array.isArray` before treating a value as a list.',
        da: 'En vellykket status garanterer ikke den forventede form. `data.items` er `undefined` i `{}`, så `.map()` kaster. Kontrollér `Array.isArray`, før en værdi behandles som en liste.',
      },
    }),
    b.bug({
      slug: 'stale-response-wins',
      section: 'Response handling',
      prompt: {
        en: 'A slow earlier search still replaces the newer result. Mark the line with the bug.',
        da: 'En langsom tidligere søgning erstatter stadig det nyere resultat. Markér linjen med fejlen.',
      },
      code: 'let latest = 0;\n\nasync function load(query) {\n    const id = ++latest;\n    const data = await getJSON(`/search?q=${query}`);\n    if (id === latest) return;\n    results.textContent = JSON.stringify(data);\n}',
      line: 6,
      explanation: {
        en: 'The guard is inverted. A response is stale when its `id` is not the latest, so it must return on `id !== latest`; as written, the newest response is ignored and older ones are displayed.',
        da: 'Kontrollen er vendt om. Et svar er forældet, når dets `id` ikke er det nyeste, så den skal returnere ved `id !== latest`; som skrevet ignoreres det nyeste svar, og ældre svar vises.',
      },
    }),
    b.single({
      slug: 'textcontent-for-api-fields',
      section: 'Response handling',
      prompt: {
        en: 'A field from the API, written by users, must be shown as plain text in a table cell. Which way of setting it is safe?',
        da: 'Et felt fra API’en, skrevet af brugere, skal vises som ren tekst i en tabelcelle. Hvilken måde at sætte det på er sikker?',
      },
      options: [
        { en: 'cell.textContent = order.customerName', da: 'cell.textContent = order.customerName' },
        { en: 'cell.innerHTML = order.customerName, so any formatting is preserved', da: 'cell.innerHTML = order.customerName, så al formatering bevares' },
        { en: 'cell.innerHTML = order.customerName, after checking that the value contains no "<"', da: 'cell.innerHTML = order.customerName, efter at have kontrolleret, at værdien ikke indeholder "<"' },
        { en: 'cell.innerHTML = order.customerName, because data from an API is trusted', da: 'cell.innerHTML = order.customerName, fordi data fra en API er betroet' },
      ],
      answer: 0,
      explanation: {
        en: 'Render untrusted text fields with `textContent`; `innerHTML` parses the value as markup, and neither a quick check of the value nor the API origin makes that safe.',
        da: 'Gengiv upålidelige tekstfelter med `textContent`; `innerHTML` parser værdien som markup, og hverken en hurtig kontrol af værdien eller API’ens oprindelse gør det sikkert.',
      },
    }),
    retire(b.multi({
      slug: 'response-handling-claims',
      section: 'Response handling',
      prompt: {
        en: 'Which statements about response handling are true? Select all that apply.',
        da: 'Hvilke udsagn om håndtering af svar er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'A request can be loading, successful with data, successful but empty, or failed.', da: 'En anmodning kan være under indlæsning, lykkedes med data, lykkedes men tom eller fejlet.' },
        { en: 'Those outcomes should be distinguishable on the page.', da: 'Disse udfald bør kunne skelnes på siden.' },
        { en: 'A successful status guarantees that the data has the expected shape.', da: 'En vellykket status garanterer, at data har den forventede form.' },
        { en: 'Array.isArray is unnecessary before mapping a value that should be a list.', da: 'Array.isArray er unødvendig, før en værdi, der burde være en liste, mappes.' },
        { en: 'An old error message should be cleared when the user retries.', da: 'En gammel fejlbesked bør ryddes, når brugeren prøver igen.' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'Loading, success with data, success but empty and failure are distinct outcomes the page should show, and stale errors should be cleared on retry. A successful status does not validate the data, so check properties and use Array.isArray.',
        da: 'Indlæsning, succes med data, succes men tomt og fejl er forskellige udfald, som siden bør vise, og gamle fejl bør ryddes ved nyt forsøg. En vellykket status validerer ikke data, så kontrollér egenskaber og brug Array.isArray.',
      },
    })),

    // Browser access and CORS
    b.single({
      slug: 'public-is-not-cors-readable',
      section: 'Browser access and CORS',
      prompt: {
        en: 'The endpoint answers 200 in curl and the docs call it public, but the page’s request fails and the console mentions CORS. What is the right conclusion?',
        da: 'Endpointet svarer 200 i curl, og dokumentationen kalder det offentligt, men sidens anmodning fejler, og konsollen nævner CORS. Hvad er den rigtige konklusion?',
      },
      options: [
        { en: 'The server must allow the page’s origin; a working command-line client does not prove browser access.', da: 'Serveren skal tillade sidens origin; en velfungerende kommandolinjeklient beviser ikke browseradgang.' },
        { en: 'The endpoint is down, because curl and the browser use different servers.', da: 'Endpointet er nede, fordi curl og browseren bruger forskellige servere.' },
        { en: 'mode: "no-cors" will make the JSON readable.', da: 'mode: "no-cors" vil gøre JSON’en læsbar.' },
        { en: 'The response must be parsed with text() instead of json().', da: 'Svaret skal parses med text() i stedet for json().' },
      ],
      answer: 0,
      explanation: {
        en: 'A public endpoint is not necessarily readable from every website; the server must permit cross-origin browser access through CORS. A command-line request bypasses that browser rule.',
        da: 'Et offentligt endpoint er ikke nødvendigvis læsbart fra enhver hjemmeside; serveren skal tillade cross-origin-browseradgang via CORS. En kommandolinjeanmodning omgår den browserregel.',
      },
    }),
    {
      ...b.single({
        slug: 'network-panel-and-console',
        section: 'Browser access and CORS',
        prompt: {
          en: 'A page request fails because of CORS. Which statement about the browser tools is correct?',
          da: 'En sideanmodning fejler på grund af CORS. Hvilket udsagn om browserens værktøjer er korrekt?',
        },
        options: [
          { en: 'The Network panel shows HTTP status, response headers and body; the console can report the CORS failure.', da: 'Network-panelet viser HTTP-status, svarshoveder og body; konsollen kan rapportere CORS-fejlen.' },
          { en: 'The console shows the full response body, and the Network panel hides it.', da: 'Konsollen viser hele svarets body, og Network-panelet skjuler den.' },
          { en: 'CORS failures never appear in the console.', da: 'CORS-fejl vises aldrig i konsollen.' },
          { en: 'The Network panel cannot show headers for failed requests.', da: 'Network-panelet kan ikke vise headers for fejlede anmodninger.' },
        ],
        answer: 0,
        explanation: {
          en: 'Use Network to inspect the request and any preflight, and Console to read the CORS error. The saved answer promises more detail than the tools can guarantee. The status, headers and body you can see depend on the browser and how the request failed.',
          da: 'Brug Network til at undersøge anmodningen og en eventuel preflight, og læs CORS-fejlen i Console. Det gemte facit lover flere detaljer, end værktøjerne kan garantere. Hvilken status, hvilke svarshoveder og hvilket svarindhold du kan se, afhænger af browseren og af, hvordan anmodningen fejlede.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'diagnose-cors-request',
      section: 'Browser access and CORS',
      prompt: {
        en: 'A cross-origin request is blocked by CORS. Which tool pairing is useful, while accounting for browser-dependent response details?',
        da: 'En cross-origin-anmodning blokeres af CORS. Hvilken kombination af værktøjer er nyttig, når man tager højde for browserafhængige svardetaljer?',
      },
      options: [
        { en: 'Use Network to inspect the request and any preflight; use Console for the CORS error. Response details may vary.', da: 'Brug Network til at undersøge anmodningen og en eventuel preflight; brug Console til CORS-fejlen. Svardetaljer kan variere.' },
        { en: 'Use Console for the full blocked response body; Network hides the request.', da: 'Brug Console til hele den blokerede response-body; Network skjuler anmodningen.' },
        { en: 'Use neither; CORS failures are never reported in browser tools.', da: 'Brug ingen af dem; CORS-fejl rapporteres aldrig i browserens værktøjer.' },
        { en: 'Use Network only after success; it cannot show failed requests.', da: 'Brug kun Network efter succes; den kan ikke vise fejlede anmodninger.' },
      ],
      answer: 0,
      explanation: {
        en: 'The Network panel helps inspect the request and any preflight, and the Console reports the CORS failure. Browser tools may not expose every response detail.',
        da: 'Network-panelet hjælper med at undersøge anmodningen og en eventuel preflight, og Console rapporterer CORS-fejlen. Browserens værktøjer viser muligvis ikke alle svardetaljer.',
      },
    }),
    { ...b.categorise({
      slug: 'proves-browser-access',
      section: 'Browser access and CORS',
      prompt: {
        en: 'Sort each observation by whether it proves the API is readable from the page.',
        da: 'Sortér hver observation efter, om den beviser, at API’en kan læses fra siden.',
      },
      categories: [
        { en: 'Proves readable access from the page', da: 'Beviser læsbar adgang fra siden' },
        { en: 'Does not prove it', da: 'Beviser det ikke' },
      ],
      items: [
        [{ en: 'The response includes CORS headers that allow the page’s origin', da: 'Svaret indeholder CORS-headers, der tillader sidens origin' }, 0],
        [{ en: 'A script on the page reads the body with response.json() and gets the data', da: 'Et script på siden læser bodyen med response.json() og får dataene' }, 0],
        [{ en: 'curl receives 200 with the JSON body', da: 'curl modtager 200 med JSON-bodyen' }, 1],
        [{ en: 'The request used mode: "no-cors" and produced an opaque response', da: 'Anmodningen brugte mode: "no-cors" og gav et uigennemsigtigt svar' }, 1],
      ],
      explanation: {
        en: 'Browser access is proven by readable responses allowed for the page’s origin. A command-line request bypasses CORS, and an opaque no-cors response exposes neither status nor body.',
        da: 'Browseradgang bevises af læsbare svar, der er tilladt for sidens origin. En kommandolinjeanmodning omgår CORS, og et uigennemsigtigt no-cors-svar viser hverken status eller body.',
      },
    }), retired: true },
    b.categorise({
      slug: 'proves-browser-access-complete-cors',
      section: 'Browser access and CORS',
      prompt: {
        en: 'Sort each observation by whether it proves this page can read the API response.',
        da: 'Sortér hver observation efter, om den beviser, at denne side kan læse API-svaret.',
      },
      categories: [
        { en: 'Proves readable access from the page', da: 'Beviser læsbar adgang fra siden' },
        { en: 'Does not prove it', da: 'Beviser det ikke' },
      ],
      items: [
        [{ en: 'The browser’s complete CORS check, including credentials and preflight rules, passes for the request', da: 'Browserens fuldstændige CORS-kontrol, inklusive regler for credentials og preflight, består for anmodningen' }, 0],
        [{ en: 'A script on the page reads the body with response.json() and gets the data', da: 'Et script på siden læser svarindholdet med response.json() og får dataene' }, 0],
        [{ en: 'curl receives 200 with the JSON body', da: 'curl modtager 200 med JSON-svarindholdet' }, 1],
        [{ en: 'The request used mode: "no-cors" and produced an opaque response', da: 'Anmodningen brugte mode: "no-cors" og gav et uigennemsigtigt svar' }, 1],
      ],
      explanation: {
        en: 'Readable browser access requires the browser’s complete CORS check to pass; an origin-allowing header alone does not cover credentials or a failed preflight. A command-line request bypasses CORS, and an opaque no-cors response exposes neither status nor body.',
        da: 'Læsbar browseradgang kræver, at browserens fuldstændige CORS-kontrol består; en header, der tillader origin, dækker ikke alene credentials eller en mislykket preflight. En kommandolinjeanmodning omgår CORS, og et uigennemsigtigt no-cors-svar viser hverken status eller svarindhold.',
      },
    }),
  ],
};
