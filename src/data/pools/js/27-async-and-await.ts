import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.js.27-async-and-await';
const b = poolBuilder('web1', noteId, ['web1.fetch-api']);
const retire = (question: Question): Question => ({ ...question, retired: true });
const withCode = (question: Question, code: string, language = 'javascript'): Question => ({
  ...question,
  material: { id: `${question.id}.code`, type: 'code', language, content: code },
});

const fakeFetch = (status: number, body: unknown) => {
  const ok = status >= 200 && status < 300;
  const json = `async () => (${JSON.stringify(body)})`;
  return `globalThis.fetch = async () => ({ ok: ${ok}, status: ${status}, json: ${json} });\n\n`;
};

export const pool: NotePool = {
  noteId,
  questions: [
    // `await`
    b.output({
      slug: 'async-returns-promise',
      section: '`await`',
      code: 'async function getNumber() {\n    return 42;\n}\n\ngetNumber().then((value) => console.log(value));\nconsole.log("First");',
      options: ['First\n42', '42\nFirst', '42', 'First'],
      answer: 0,
      explanation: {
        en: 'An async function always returns a promise. Returning 42 fulfills it with 42, and the .then callback runs after the synchronous code, so "First" comes first.',
        da: 'En async-funktion returnerer altid et løfte. At returnere 42 opfylder løftet med 42, og .then-tilbagekaldet kører efter den synkrone kode, så "First" kommer først.',
      },
    }),
    b.output({
      slug: 'starts-then-yields',
      section: '`await`',
      code: 'async function printTotal() {\n    const first = await Promise.resolve(2);\n    const second = await Promise.resolve(3);\n    console.log(first + second);\n}\n\nprintTotal();\nconsole.log("Started");',
      options: ['Started\n5', '5\nStarted', '5', 'Started'],
      answer: 0,
      explanation: {
        en: 'The async function runs synchronously until the first await and then yields, so "Started" logs first. The awaited values arrive afterwards, and 2 + 3 is logged.',
        da: 'Async-funktionen kører synkront, indtil den første await, og giver derefter kontrollen tilbage, så "Started" logges først. De afventede værdier kommer bagefter, og 2 + 3 logges.',
      },
    }),
    b.output({
      slug: 'without-await-holds-promises',
      section: '`await`',
      code: 'async function readTotal() {\n    const first = Promise.resolve(2);\n    const second = Promise.resolve(3);\n    console.log(first + second);\n}\n\nreadTotal();',
      options: ['[object Promise][object Promise]', '5', 'NaN', 'undefined'],
      answer: 0,
      explanation: {
        en: 'Without await, first and second hold promise objects, not numbers. Adding two objects converts each to the string "[object Promise]", so the strings are joined instead of the numbers added.',
        da: 'Uden await holder first og second løfteobjekter, ikke tal. Addition af to objekter konverterer hvert af dem til strengen "[object Promise]", så strengene sættes sammen i stedet for at tallene lægges sammen.',
      },
    }),
    retire(b.matrix({
      slug: 'await-true-false',
      section: '`await`',
      prompt: {
        en: 'Is each statement about async functions and await true or false?',
        da: 'Er hvert udsagn om async-funktioner og await sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Code in an async function before the first await runs synchronously.', da: 'Kode i en async-funktion før den første await kører synkront.' },
          0,
        ],
        [{ en: 'await blocks the whole page until the promise settles.', da: 'await blokerer hele siden, indtil det afventede promise er blevet opfyldt eller afvist.' }, 1],
        [{ en: 'An async function always returns a promise.', da: 'En async-funktion returnerer altid et løfte.' }, 0],
        [
          { en: 'CPU-heavy code in an async function still blocks the page.', da: 'CPU-tung kode i en async-funktion blokerer stadig siden.' },
          0,
        ],
      ],
      explanation: {
        en: 'An async function starts synchronously and yields at each await; the page keeps running while it waits, but heavy CPU work on the thread still blocks normally.',
        da: 'En async-funktion starter synkront og giver kontrol tilbage ved hver await; siden kører videre, mens den venter, men tungt CPU-arbejde på tråden blokerer stadig normalt.',
      },
    })),
    withCode(b.matrix({
      slug: 'await-true-false.v2',
      section: '`await`',
      prompt: {
        en: 'The code runs as a classic script. Classify each statement about the order and blocking.',
        da: 'Koden kører som et klassisk script. Klassificér hvert udsagn om rækkefølgen og blokeringen.',
      },
      rows: [
        [{ en: 'The console prints `C` before `A`.', da: 'Konsollen udskriver `C` før `A`.' }, 0],
        [{ en: '`A` and `D` print before `B`.', da: '`A` og `D` udskrives før `B`.' }, 0],
        [{ en: '`await` blocks the whole page until the promise settles.', da: '`await` blokerer hele siden, indtil løftet er opfyldt.' }, 1],
        [{ en: 'Other synchronous code can run while `run()` is waiting.', da: 'Anden synkron kode kan køre, mens `run()` venter.' }, 0],
      ],
      explanation: {
        en: '`console.log("C")` runs first. Calling `run()` runs its body synchronously: it prints `A` and stops at the first `await`. Control returns to the script, which prints `D`; the pending microtask later prints `B`. The order is C, A, D, B. `await` suspends only `run()`, not the page, though CPU-heavy code would still block.',
        da: '`console.log("C")` kører først. Kaldet til `run()` kører sin krop synkront: den udskriver `A` og stopper ved det første `await`. Kontrollen vender tilbage til scriptet, som udskriver `D`; den ventende mikrotask udskriver senere `B`. Rækkefølgen er C, A, D, B. `await` suspenderer kun `run()`, ikke siden, men CPU-tung kode ville stadig blokere.',
      },
    }), 'async function run() {\n    console.log("A");\n    await Promise.resolve();\n    console.log("B");\n}\n\nconsole.log("C");\nrun();\nconsole.log("D");'),
    retire(b.single({
      slug: 'page-keeps-running',
      section: '`await`',
      prompt: {
        en: 'A button click starts an async function that awaits a 2-second download. What does the rest of the page do meanwhile?',
        da: 'Et klik på en knap starter en async-funktion, der afventer en download på 2 sekunder. Hvad gør resten af siden imens?',
      },
      options: [
        { en: 'It keeps running — the function only suspends at the await.', da: 'Den kører videre — funktionen suspenderer kun ved await.' },
        { en: 'It freezes until the await finishes.', da: 'Den fryser, indtil await er færdig med at vente.' },
        { en: 'The browser moves the await to a worker thread.', da: 'Browseren flytter await ud på en worker-tråd.' },
        { en: 'The page pauses until the async function completes.', da: 'Siden sættes på pause, indtil async-funktionen er færdig.' },
      ],
      answer: 0,
      explanation: {
        en: 'await suspends the async function, not the page; other code can run while the promise is pending. CPU-heavy code before or after the wait still blocks normally.',
        da: 'await suspenderer async-funktionen, ikke siden; anden kode kan køre, mens løftet er undervejs. CPU-tung kode før eller efter ventetiden blokerer stadig normalt.',
      },
    })),
    b.single({
      slug: 'page-keeps-running.v2',
      section: '`await`',
      prompt: {
        en: 'Assume `button` is an existing button element. A user clicks it once. What can the rest of the page do during the two-second wait?',
        da: 'Antag, at `button` er et eksisterende knap-element. En bruger klikker på det én gang. Hvad kan resten af siden gøre i de to sekunder?',
      },
      code: 'button.addEventListener("click", async () => {\n    console.log("start");\n    await new Promise((resolve) => setTimeout(resolve, 2000));\n    console.log("done");\n});',
      options: [
        {
          en: 'Continue handling events and rendering; only the listener is suspended at the await.',
          da: 'Fortsætte med at håndtere hændelser og tegne siden; kun lytteren er suspenderet ved await.',
        },
        { en: 'Freeze completely until the promise settles.', da: 'Fryse helt, indtil løftet er opfyldt.' },
        {
          en: 'Run timers but block all user events until the listener returns.',
          da: 'Køre timere, men blokere alle brugerhændelser, indtil lytteren vender tilbage.',
        },
        { en: 'Move the wait to a worker thread automatically.', da: 'Flytte ventetiden til en worker-tråd automatisk.' },
      ],
      answer: 0,
      explanation: {
        en: 'The async listener prints `start`, reaches `await` and yields. The page event loop continues to handle clicks, paint and timers; only this listener’s continuation waits for the promise. CPU-heavy code in the listener would still block the page.',
        da: 'Den async lytter udskriver `start`, når `await` og giver kontrol tilbage. Sidens event loop fortsætter med at håndtere klik, tegning og timere; kun lytterens fortsættelse venter på løftet. CPU-tung kode i lytteren ville stadig blokere siden.',
      },
    }),

    // `try`, `catch`, and `finally`
    b.output({
      slug: 'rejection-becomes-throw',
      section: '`try`, `catch`, and `finally`',
      code: 'async function printResult() {\n    try {\n        const value = await Promise.reject(new Error("Unavailable"));\n        console.log(value);\n    } catch (error) {\n        console.log(error.message);\n    } finally {\n        console.log("Finished");\n    }\n}\n\nprintResult();',
      options: ['Unavailable\nFinished', 'Finished', 'Unavailable', 'Finished\nUnavailable'],
      answer: 0,
      explanation: {
        en: 'await turns the rejection into a thrown error at that point, so the rest of the try block is skipped, catch logs the message, and finally runs afterwards.',
        da: 'await gør afvisningen til en kastet fejl på det sted, så resten af try-blokken springes over, catch logger beskeden, og finally kører bagefter.',
      },
    }),
    b.single({
      slug: 'unawaited-rejection-escapes',
      section: '`try`, `catch`, and `finally`',
      prompt: {
        en: 'store.write() returns a promise that rejects later. What does the try block do?',
        da: 'store.write() returnerer et løfte, der afvises senere. Hvad gør try-blokken?',
      },
      code: 'async function save() {\n    try {\n        store.write(); // returns a promise that rejects\n    } catch (error) {\n        console.log("Caught");\n    }\n}',
      options: [
        {
          en: 'Nothing — the rejection is not caught, because the promise is neither awaited nor given a handler there.',
          da: 'Intet — afvisningen fanges ikke, fordi løftet hverken afventes med await eller får en handler der.',
        },
        {
          en: 'It catches the rejection, because store.write() is called inside the try block.',
          da: 'Den fanger afvisningen, fordi store.write() kaldes inde i try-blokken.',
        },
        { en: 'It pauses save() until the promise settles.', da: 'Den sætter save() på pause, indtil det returnerede promise er blevet opfyldt eller afvist.' },
        { en: 'It turns the rejection into a thrown error at once.', da: 'Den gør afvisningen til en kastet fejl med det samme.' },
      ],
      answer: 0,
      explanation: {
        en: 'Using await inside try would throw the rejection at that point so the catch block could handle it. Here store.write() returns immediately, and the later rejection goes unhandled.',
        da: 'Med await inde i try ville afvisningen kaste en fejl dér, så catch-blokken kunne håndtere den. Her returnerer store.write() med det samme, og afvisningen håndteres derfor ikke.',
      },
    }),
    b.typed({
      slug: 'catch-returns-fallback',
      section: '`try`, `catch`, and `finally`',
      prompt: {
        en: 'Complete the catch block so load() returns the fallback value null when readData() rejects.',
        da: 'Udfyld catch-blokken, så load() returnerer reserveværdien null, når readData() afvises.',
      },
      code: 'async function load() {\n    try {\n        const data = await readData();\n        return data;\n    } catch (error) {\n{{answer}}\n    } finally {\n        console.log("Cleaned up");\n    }\n}',
      expected: 'return null;',
      alternatives: ['return null'],
      codeCheck:
        'let mode = "ok";\n'
        + 'function readData() {\n'
        + '  return mode === "ok" ? Promise.resolve({ id: 7 }) : Promise.reject(new Error("offline"));\n'
        + '}\n'
        + 'async function load() {\n'
        + '    try {\n'
        + '        const data = await readData();\n'
        + '        return data;\n'
        + '    } catch (error) {\n'
        + '{{answer}}\n'
        + '    } finally {\n'
        + '        console.log("Cleaned up");\n'
        + '    }\n'
        + '}\n'
        + 'const good = await load();\n'
        + 'if (good.id !== 7) throw new Error(`success path gave ${JSON.stringify(good)}`);\n'
        + 'mode = "fail";\n'
        + 'const bad = await load();\n'
        + 'if (bad !== null) throw new Error(`failure path gave ${JSON.stringify(bad)}`);',
      explanation: {
        en: 'The catch block handles the rejection the await threw and returns the fallback. A successful read returns the data instead, and finally runs on both paths.',
        da: 'Catch-blokken håndterer den afvisning, som await kastede, og returnerer reserveværdien. En vellykket læsning returnerer i stedet dataene, og finally kører i begge forløb.',
      },
    }),
    retire(b.matrix({
      slug: 'try-catch-true-false',
      section: '`try`, `catch`, and `finally`',
      prompt: {
        en: 'Is each statement about async error handling true or false?',
        da: 'Er hvert udsagn om asynkron fejlhåndtering sandt eller falsk?',
      },
      rows: [
        [
          { en: 'await turns a rejected promise into a thrown error at the await.', da: 'await gør et afvist løfte til en kastet fejl ved await.' },
          0,
        ],
        [
          { en: 'A catch block can handle the rejection of an awaited promise.', da: 'En catch-blok kan håndtere afvisningen fra et løfte, der afventes med await.' },
          0,
        ],
        [
          { en: 'A try block catches the later rejection of a promise it started but never awaited.', da: 'En try-blok fanger den senere afvisning fra et løfte, den startede, men aldrig afventede.' },
          1,
        ],
        [
          { en: 'The finally block runs on the success path and on the failure path.', da: 'Finally-blokken kører i både succes- og fejlforløbet.' },
          0,
        ],
      ],
      explanation: {
        en: 'When a promise awaited inside try rejects, await throws and the catch block handles the error. The finally block runs whether the try block succeeds or fails.',
        da: 'Hvis et promise afvises, mens try-blokken afventer det, kaster await en fejl, som catch-blokken håndterer. finally-blokken kører både ved succes og ved fejl.',
      },
    })),
    withCode(b.matrix({
      slug: 'try-catch-true-false.v2',
      section: '`try`, `catch`, and `finally`',
      prompt: {
        en: 'The code runs as a classic script. Classify each statement about its output and error handling.',
        da: 'Koden kører som et klassisk script. Klassificér hvert udsagn om dens output og fejlhåndtering.',
      },
      rows: [
        [{ en: '`caught Offline` is logged.', da: '`caught Offline` logges.' }, 0],
        [{ en: '`value undefined` is logged before the catch runs.', da: '`value undefined` logges, før catch kører.' }, 1],
        [{ en: '`finished` is logged after the catch.', da: '`finished` logges efter catch.' }, 0],
        [{ en: 'The rejection is handled because the promise is awaited inside try.', da: 'Afvisningen håndteres, fordi løftet afventes inde i try.' }, 0],
      ],
      explanation: {
        en: '`await Promise.reject(...)` throws at the await, so the rest of the try block, including the `value` log, is skipped. `catch` logs `caught Offline`, and `finally` logs `finished` on the failure path. The awaited rejection is caught.',
        da: '`await Promise.reject(...)` kaster ved await, så resten af try-blokken, inklusive `value`-logningen, springes over. `catch` logger `caught Offline`, og `finally` logger `finished` på fejlforløbet. Den afventede afvisning fanges.',
      },
    }), 'async function load() {\n    try {\n        const value = await Promise.reject(new Error("Offline"));\n        console.log("value", value);\n    } catch (error) {\n        console.log("caught", error.message);\n    } finally {\n        console.log("finished");\n    }\n}\nload();'),

    // Sequential and concurrent operations
    b.output({
      slug: 'all-results-keep-order',
      section: 'Sequential and concurrent operations',
      code: 'const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));\n\nasync function main() {\n    const [a, b] = await Promise.all([delay(30, "slow"), delay(5, "quick")]);\n    console.log(a, b);\n}\n\nmain();',
      options: ['slow quick', 'quick slow', 'slow\nquick', 'undefined undefined'],
      answer: 0,
      explanation: {
        en: 'Promise.all() resolves with the results in the input array’s order, even though the second promise settled first.',
        da: 'Promise.all() giver resultaterne i samme rækkefølge som i input-arrayet, selv om det andet promise bliver opfyldt først.',
      },
    }),
    b.single({
      slug: 'all-reject-behaviour',
      section: 'Sequential and concurrent operations',
      prompt: {
        en: 'loadPage() awaits Promise.all([loadUser(), loadPosts()]). loadUser() rejects while loadPosts() is still running. What happens?',
        da: 'loadPage() afventer Promise.all([loadUser(), loadPosts()]). loadUser() afvises, mens loadPosts() stadig kører. Hvad sker der?',
      },
      options: [
        {
          en: 'The await rejects at once, and loadPosts() is not automatically canceled.',
          da: 'Await-udtrykket afvises med det samme, og loadPosts() afbrydes ikke automatisk.',
        },
        {
          en: 'The await waits for loadPosts() to finish before rejecting.',
          da: 'Await-udtrykket venter på, at loadPosts() bliver færdig, før det afvises.',
        },
        { en: 'loadPosts() is canceled, so its result is never used.', da: 'loadPosts() afbrydes, så dens resultat bruges aldrig.' },
        { en: 'The await retries loadUser() automatically.', da: 'Await-udtrykket prøver loadUser() automatisk igen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Promise.all() rejects as soon as one input rejects, without automatically canceling the rest. Use Promise.allSettled() when each result is needed even after partial failure.',
        da: 'Promise.all() afvises, så snart ét input afvises, uden automatisk at afbryde de andre. Brug Promise.allSettled(), når hvert resultat skal bruges, selv efter delvist svigt.',
      },
    }),
    b.single({
      slug: 'choose-allsettled',
      section: 'Sequential and concurrent operations',
      prompt: {
        en: 'A dashboard loads three independent widgets. A weather widget that fails must not hide the other two results. What should loadWidgets() use?',
        da: 'Et dashboard indlæser tre uafhængige widgets. En vejr-widget, der fejler, må ikke skjule de to andre resultater. Hvad bør loadWidgets() bruge?',
      },
      options: [
        { en: 'Promise.allSettled()', da: 'Promise.allSettled()' },
        { en: 'Promise.all()', da: 'Promise.all()' },
        { en: 'Three awaits in a row', da: 'Tre await i rækkefølge' },
        { en: 'One await that ignores errors', da: 'Én await, der ignorerer fejl' },
      ],
      answer: 0,
      explanation: {
        en: 'Promise.allSettled() waits for every operation and reports each result, so partial failure does not hide the rest. Promise.all() rejects as soon as one input rejects.',
        da: 'Promise.allSettled() venter på alle operationer og rapporterer hvert resultat, så delvist svigt ikke skjuler resten. Promise.all() afvises, så snart ét input afvises.',
      },
    }),
    b.multi({
      slug: 'all-facts',
      section: 'Sequential and concurrent operations',
      prompt: {
        en: 'Which statements about Promise.all() are true? Select all that apply.',
        da: 'Hvilke udsagn om Promise.all() er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'The results keep the order of the input array.', da: 'Resultaterne beholder inputrækkefølgen.' },
        { en: 'It rejects as soon as one input rejects.', da: 'Den afvises, så snart ét input afvises.' },
        { en: 'It cancels the other operations when one rejects.', da: 'Den afbryder de andre operationer, når én afvises.' },
        { en: 'It waits for every input even when the first one rejects.', da: 'Den venter på alle input, selv når det første afvises.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Promise.all() keeps the input order and rejects immediately on the first rejection; it neither cancels anything nor keeps waiting.',
        da: 'Promise.all() beholder inputrækkefølgen og afvises med det samme ved den første afvisning; den afbryder ikke noget og venter ikke videre.',
      },
    }),
    b.typed({
      slug: 'start-both-together',
      section: 'Sequential and concurrent operations',
      prompt: {
        en: 'Complete the return so both loads start without waiting for the first, and loadPage() waits for both.',
        da: 'Udfyld return-sætningen, så begge indlæsninger starter uden at vente på den første, og loadPage() venter på begge.',
      },
      code: 'async function loadPage() {\n    return {{answer}};\n}',
      expected: 'await Promise.all([loadUser(), loadPosts()])',
      alternatives: ['Promise.all([loadUser(), loadPosts()])'],
      codeCheck:
        'const started = [];\n'
        + 'function loadUser() {\n'
        + '  started.push("user");\n'
        + '  return new Promise((resolve) => setTimeout(() => resolve("U"), 20));\n'
        + '}\n'
        + 'function loadPosts() {\n'
        + '  started.push("posts");\n'
        + '  return new Promise((resolve) => setTimeout(() => resolve("P"), 5));\n'
        + '}\n'
        + 'async function loadPage() {\n'
        + '    return {{answer}};\n'
        + '}\n'
        + 'const pending = loadPage();\n'
        + 'if (started.join(",") !== "user,posts") throw new Error(`start order: ${started.join(",")}`);\n'
        + 'const result = await pending;\n'
        + 'if (!Array.isArray(result) || result[0] !== "U" || result[1] !== "P") throw new Error(`result: ${JSON.stringify(result)}`);',
      explanation: {
        en: 'The calls are evaluated in order, and their asynchronous work can overlap. Promise.all() waits for both on the success path and can reject early if one fails; sequential awaits would start the second only after the first finished.',
        da: 'Kaldene evalueres i rækkefølge, og deres asynkrone arbejde kan overlappe. Promise.all() venter på begge, når det lykkes, og kan afvise tidligt, hvis ét fejler; sekventielle awaits ville først starte den anden, når den første var færdig.',
      },
    }),

    // Awaiting inside loops
    b.output({
      slug: 'loop-one-at-a-time',
      section: 'Awaiting inside loops',
      code: 'const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));\n\nasync function main() {\n    for (const id of [1, 2]) {\n        const item = await delay(10, `item ${id}`);\n        console.log(item);\n    }\n}\n\nmain();',
      options: ['item 1\nitem 2', 'item 2\nitem 1', 'item 1item 2', 'item 1'],
      answer: 0,
      explanation: {
        en: 'The await inside the loop suspends each iteration until the item is loaded, so the items log one at a time, in order.',
        da: 'Await-udtrykket i løkken suspenderer hver iteration, indtil elementet er indlæst, så elementerne logges én ad gangen, i rækkefølge.',
      },
    }),
    b.single({
      slug: 'foreach-does-not-wait',
      section: 'Awaiting inside loops',
      prompt: {
        en: 'loadAll() should return every loaded item. Why can it return before the items are ready?',
        da: 'loadAll() skal returnere alle indlæste elementer. Hvorfor kan den returnere, før elementerne er klar?',
      },
      code: 'async function loadAll(ids) {\n    const results = [];\n    await ids.forEach(async (id) => {\n        results.push(await loadItem(id));\n    });\n    return results;\n}',
      options: [
        {
          en: 'forEach() ignores its callbacks’ return values, so the await does not wait for them.',
          da: 'forEach() ignorerer sine tilbagekalds returværdier, så await ikke venter på dem.',
        },
        { en: 'forEach() stops after the first rejection.', da: 'forEach() stopper efter den første afvisning.' },
        { en: 'results.push() fails inside an async callback.', da: 'results.push() fejler inde i et async-tilbagekald.' },
        {
          en: 'await on forEach() throws when a callback is still pending.',
          da: 'await på forEach() kaster en fejl, når et tilbagekald stadig afventer.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`forEach()` returns `undefined`, so awaiting it waits for nothing. Use `for...of` to process one at a time, or collect the promises with `map()` and await `Promise.all()`.',
        da: '`forEach()` returnerer `undefined`, så et await på den venter ikke på noget. Brug `for...of` til at behandle ét ad gangen, eller saml løfterne med `map()` og await `Promise.all()`.',
      },
    }),
    b.typed({
      slug: 'map-all-concurrent',
      section: 'Awaiting inside loops',
      prompt: {
        en: 'Complete the return so every item starts loading without waiting for the previous one, and loadAll() waits for all of them.',
        da: 'Udfyld return-sætningen, så alle elementer begynder at blive indlæst uden at vente på det forrige, og loadAll() venter på alle.',
      },
      code: 'async function loadAll(ids) {\n    return {{answer}};\n}',
      expected: 'await Promise.all(ids.map((id) => loadItem(id)))',
      alternatives: [
        'await Promise.all(ids.map(loadItem))',
        'Promise.all(ids.map((id) => loadItem(id)))',
        'Promise.all(ids.map(loadItem))',
      ],
      codeCheck:
        'const started = [];\n'
        + 'function loadItem(id) {\n'
        + '  started.push(id);\n'
        + '  return new Promise((resolve) => setTimeout(() => resolve(`item-${id}`), id === 1 ? 30 : 5));\n'
        + '}\n'
        + 'async function loadAll(ids) {\n'
        + '    return {{answer}};\n'
        + '}\n'
        + 'const pending = loadAll([1, 2]);\n'
        + 'if (started.join(",") !== "1,2") throw new Error(`start order: ${started.join(",")}`);\n'
        + 'const items = await pending;\n'
        + 'if (items.join(",") !== "item-1,item-2") throw new Error(`items: ${JSON.stringify(items)}`);',
      explanation: {
        en: 'map() calls loadItem for every id immediately and collects the promises, so their work can overlap; Promise.all() waits for all of them at once and rejects early if one fails.',
        da: 'map() kalder loadItem for hvert id med det samme og samler løfterne, så deres arbejde kan overlappe; Promise.all() venter på alle på én gang og afviser tidligt, hvis ét fejler.',
      },
    }),

    // Fetching data
    b.output({
      slug: 'fetch-happy-path',
      section: 'Fetching data',
      prompt: {
        en: 'The server returns HTTP 200 for `/data.json` with the JSON body `{"topic": "CSS"}`.',
        da: 'Serveren svarer på `/data.json` med HTTP-status 200 og JSON-indholdet `{"topic": "CSS"}`.',
      },
      code: 'async function loadTopic() {\n    const response = await fetch("/data.json");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const data = await response.json();\n    console.log(data.topic);\n}\n\nloadTopic().catch((error) => console.error(error.message));',
      run: `${fakeFetch(200, { topic: 'CSS' })}async function loadTopic() {\n    const response = await fetch("/data.json");\n    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);\n    const data = await response.json();\n    console.log(data.topic);\n}\n\nloadTopic().catch((error) => console.error(error.message));`,
      options: ['CSS', 'HTTP 200', 'true', '[object Object]'],
      answer: 0,
      explanation: {
        en: '`fetch` resolves with a `Response`; `ok` is `true`, so the status check passes, the body is parsed as JSON, and `data.topic` is logged.',
        da: '`fetch` giver et `Response`-objekt med `ok` sat til `true`. Koden læser derefter svaret som JSON og logger værdien af `data.topic`, som er `CSS`.',
      },
    }),
    b.output({
      slug: 'fetch-http-error',
      section: 'Fetching data',
      prompt: {
        en: 'The code runs when the server answers /data.json with status 404.',
        da: 'Koden kører, når serveren svarer /data.json med status 404.',
      },
      code: 'async function loadTopic() {\n    const response = await fetch("/data.json");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const data = await response.json();\n    console.log(data.topic);\n}\n\nloadTopic().catch((error) => console.error(error.message));',
      run: `${fakeFetch(404, null)}async function loadTopic() {\n    const response = await fetch("/data.json");\n    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);\n    const data = await response.json();\n    console.log(data.topic);\n}\n\nloadTopic().catch((error) => console.error(error.message));`,
      options: ['HTTP 404', '404', 'Error: HTTP 404', 'HTTP 200'],
      answer: 0,
      explanation: {
        en: '`fetch` gives you a `Response` object for HTTP `404`. Its `ok` property is `false`, so the code throws an error and `catch` logs `"HTTP 404"`.',
        da: '`fetch` giver et `Response`-objekt ved HTTP-status `404`. Egenskaben `ok` er `false`, så koden kaster en fejl, og `catch` logger `"HTTP 404"`.',
      },
    }),
    retire(b.single({
      slug: 'http-error-does-not-reject',
      section: 'Fetching data',
      prompt: {
        en: 'A server answers a fetch() with status 500. What does `const response = await fetch(url)` do?',
        da: 'En server svarer på et fetch()-kald med status 500. Hvad gør `const response = await fetch(url)`?',
      },
      options: [
        {
          en: 'It resolves with a Response whose ok is false and status is 500.',
          da: 'response bliver et Response-objekt med ok sat til false og status sat til 500.',
        },
        { en: 'It rejects with an HTTP error.', da: 'Den afvises med en HTTP-fejl.' },
        { en: 'It returns null, because the request failed.', da: 'Den returnerer null, fordi anmodningen fejlede.' },
        { en: 'It returns the number 500 instead of a Response.', da: 'Den returnerer tallet 500 i stedet for et Response-objekt.' },
      ],
      answer: 0,
      explanation: {
        en: 'An HTTP 500 response fulfills the fetch promise and sets response.ok to false. Check response.ok after await to detect an HTTP error status.',
        da: 'Ved HTTP-status 500 bliver fetch-kaldets promise opfyldt med et svar, hvor response.ok er false. Kontrollér response.ok efter await for at opdage en HTTP-fejlstatus.',
      },
    })),
    b.single({
      slug: 'body-parse-separate',
      section: 'Fetching data',
      prompt: {
        en: 'You have a Fetch Response named response. Which line waits for the JSON body to be parsed and assigns the parsed value to data?',
        da: 'Du har et Response-objekt ved navn response. Hvilken linje afventer fortolkningen af JSON-indholdet og tildeler den fortolkede værdi til data?',
      },
      options: [
        { en: 'const data = await response.json();', da: 'const data = await response.json();' },
        { en: 'const data = response.json();', da: 'const data = response.json();' },
        { en: 'const data = JSON.parse(response);', da: 'const data = JSON.parse(response);' },
        { en: 'const data = response.text();', da: 'const data = response.text();' },
      ],
      answer: 0,
      explanation: {
        en: 'response.json() returns a promise for the parsed body, so it must be awaited. response is a Response object, not text to parse, and text() returns a promise for a string.',
        da: 'response.json() returnerer et løfte om den parsede brødtekst, så den skal afventes med await. response er et Response-objekt, ikke tekst, der skal parses, og text() returnerer et løfte om en streng.',
      },
    }),

    // Async event listeners
    b.single({
      slug: 'listener-handles-own-rejection',
      section: 'Async event listeners',
      prompt: {
        en: 'The listener awaits loadData(), which rejects, and the listener has no try/catch. What happens?',
        da: 'Lytteren afventer loadData(), som afvises, og lytteren har ingen try/catch. Hvad sker der?',
      },
      code: 'button.addEventListener("click", async () => {\n    console.log(await loadData());\n});',
      options: [
        {
          en: 'The rejection is unhandled — the event system does not await the listener’s promise, so the listener must handle the error itself.',
          da: 'Afvisningen er uhåndteret — hændelsessystemet afventer ikke lytterens løfte, så lytteren selv skal håndtere fejlen.',
        },
        {
          en: 'The browser waits for the promise before running the next event.',
          da: 'Browseren venter på løftet, før den næste hændelse køres.',
        },
        {
          en: 'The event system catches the rejection and logs it as handled.',
          da: 'Hændelsessystemet fanger afvisningen og logger den som håndteret.',
        },
        { en: 'The click event is canceled, so nothing else happens.', da: 'Klik-hændelsen annulleres, så der ikke sker mere.' },
      ],
      answer: 0,
      explanation: {
        en: 'The event system ignores the returned promise. An async listener must catch its own rejections, for example with try/catch inside the listener.',
        da: 'Hændelsessystemet ignorerer det returnerede løfte. En async-lytter skal selv fange sine afvisninger, for eksempel med try/catch inde i lytteren.',
      },
    }),
    retire(b.match({
      slug: 'listener-cleanup-pattern',
      section: 'Async event listeners',
      prompt: {
        en: 'Match each part of the async listener to its job.',
        da: 'Match hver del af den asynkrone lytter med dens opgave.',
      },
      pairs: [
        [{ code: 'button.disabled = true;' }, { en: 'Stops a second click while the work runs', da: 'Stopper et ekstra klik, mens arbejdet kører' }],
        [{ code: 'console.log(await loadData());' }, { en: 'Waits for the data before using it', da: 'Venter på dataene, før de bruges' }],
        [
          { code: 'finally {\n    button.disabled = false;\n}' },
          { en: 'Re-enables the button on success and on failure', da: 'Aktiverer knappen igen ved både succes og fejl' },
        ],
      ],
      explanation: {
        en: 'Disabling before the try prevents double clicks, the awaited call inside try waits for the data, and finally re-enables the button on both paths.',
        da: 'Deaktivering før try forhindrer dobbeltklik, det afventede kald inde i try venter på dataene, og finally aktiverer knappen igen i begge forløb.',
      },
    })),
    b.annotate({
      slug: 'listener-cleanup-pattern.v2',
      section: 'Async event listeners',
      prompt: {
        en: 'Assume button exists and loadData returns a promise. Label each marked part of the async listener with its job.',
        da: 'Antag, at button findes, og at loadData returnerer et løfte. Sæt den rigtige betegnelse på hver markeret del af den asynkrone lytter.',
      },
      code: 'button.addEventListener("click", async () => {\n    button.disabled = true;\n    try {\n        console.log(await loadData());\n    } catch (error) {\n        console.error(error);\n    } finally {\n        button.disabled = false;\n    }\n});',
      targets: [
        { text: 'button.disabled = true;', label: '1' },
        { text: 'await loadData()', label: '2' },
        { text: 'finally', label: '3' },
      ],
      annotations: [
        { en: 'Stops a second click while the work runs', da: 'Stopper et ekstra klik, mens arbejdet kører' },
        { en: 'Waits for the data before using it', da: 'Venter på dataene, før de bruges' },
        { en: 'Re-enables the button on success and failure', da: 'Aktiverer knappen igen ved både succes og fejl' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Disabling before the try prevents a second click. The awaited call inside try waits for the data before using it. Finally runs on both the success and failure paths, so the button is always re-enabled.',
        da: 'Deaktivering før try forhindrer et ekstra klik. Det afventede kald inde i try venter på dataene, før de bruges. Finally kører både ved succes og fejl, så knappen altid aktiveres igen.',
      },
    }),
    b.bug({
      slug: 'disabled-not-in-finally',
      section: 'Async event listeners',
      prompt: {
        en: 'After a failed load the button stays disabled for good. Mark the line with the bug.',
        da: 'Efter en mislykket indlæsning forbliver knappen deaktiveret for altid. Markér linjen med fejlen.',
      },
      code: 'button.addEventListener("click", async () => {\n    button.disabled = true;\n    try {\n        console.log(await loadData());\n        button.disabled = false;\n    } catch (error) {\n        console.error(error);\n    }\n});',
      line: 5,
      explanation: {
        en: '`button.disabled = false` sits inside the `try`, so it is skipped when `loadData()` rejects. It belongs in `finally`, which runs on both paths.',
        da: '`button.disabled = false` ligger inde i `try`, så den springes over, når `loadData()` afviser. Den hører hjemme i `finally`, som kører i begge forløb.',
      },
    }),

    // Top-level await
    b.output({
      slug: 'top-level-await-module',
      section: 'Top-level await',
      prompt: {
        en: 'Assume this code runs as an ES module.',
        da: 'Antag, at koden køres som et ES-modul.',
      },
      code: 'const value = await Promise.resolve("Ready");\nconsole.log(value);',
      options: ['Ready', 'undefined', '[object Promise]', 'SyntaxError: await is only valid inside async functions'],
      answer: 0,
      explanation: {
        en: 'At the top level of a module, await is allowed, so value is the fulfilled value "Ready".',
        da: 'På øverste niveau i et modul er await tilladt, så value er den opfyldte værdi "Ready".',
      },
    }),
    retire(b.single({
      slug: 'await-permitted-where',
      section: 'Top-level await',
      prompt: {
        en: 'Where is await permitted?',
        da: 'Hvor er await tilladt?',
      },
      options: [
        { en: 'Inside async functions and at the top level of modules', da: 'Inde i async-funktioner og på øverste niveau i moduler' },
        { en: 'Anywhere in a classic script', da: 'Hvor som helst i et klassisk script' },
        { en: 'Only inside then() callbacks', da: 'Kun inde i then()-tilbagekald' },
        { en: 'Only inside event listeners', da: 'Kun inde i hændelseslyttere' },
      ],
      answer: 0,
      explanation: {
        en: 'await belongs inside async functions or at the top level of a module; the top level of a classic script does not allow it.',
        da: 'await hører hjemme inde i async-funktioner eller på øverste niveau i et modul; øverste niveau i et klassisk script tillader det ikke.',
      },
    })),
    b.single({
      slug: 'await-permitted-where.v2',
      section: 'Top-level await',
      prompt: {
        en: 'The inline script is a classic script. Why does the page fail with a SyntaxError?',
        da: 'Det inline script er et klassisk script. Hvorfor fejler siden med en SyntaxError?',
      },
      code: '<script>\n    const value = await Promise.resolve(42);\n</script>',
      language: 'html',
      options: [
        {
          en: '`await` is only allowed inside an async function or at the top level of a module.',
          da: '`await` er kun tilladt inde i en async-funktion eller på øverste niveau i et modul.',
        },
        { en: '`Promise.resolve` is unavailable in a classic script.', da: '`Promise.resolve` er utilgængelig i et klassisk script.' },
        { en: '`const` cannot be used at the top level of a script.', da: '`const` kan ikke bruges på øverste niveau i et script.' },
        { en: 'The script needs the `defer` attribute.', da: 'Scriptet kræver attributten `defer`.' },
      ],
      answer: 0,
      explanation: {
        en: 'A classic script’s top level is not an async context, so `await` is a syntax error there. Wrap the statement in an async function or use `<script type="module">`, where top-level await is allowed.',
        da: 'Et klassisk scripts øverste niveau er ikke en async-kontekst, så `await` er en syntaksfejl der. Pak sætningen ind i en async-funktion, eller brug `<script type="module">`, hvor top-level await er tilladt.',
      },
    }),
  ],
};
