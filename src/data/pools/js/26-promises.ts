import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.26-promises';
const b = poolBuilder('web1', noteId, ['web1.fetch-api']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Creating a promise
    b.output({
      slug: 'executor-runs-first',
      section: 'Creating a promise',
      code: 'new Promise((resolve) => {\n    console.log("executor");\n    resolve(1);\n}).then(() => console.log("then"));',
      options: [
        'executor\nthen',
        'then\nexecutor',
        'then',
        'executor\nthen\nexecutor',
      ],
      answer: 0,
      explanation: {
        en: 'The executor runs immediately, so it logs `executor` while the code is still synchronous. The `.then` handler is queued as a reaction and logs `then` afterwards.',
        da: 'Eksekveringsfunktionen kører med det samme og logger `executor`, mens koden stadig er synkron. `.then`-håndteringen lægges i køen som en reaktion og logger `then` bagefter.',
      },
    }),
    b.single({
      slug: 'first-settlement-wins',
      section: 'Creating a promise',
      code: 'new Promise((resolve) => {\n    resolve("first");\n    resolve("second");\n}).then((value) => console.log(value));',
      prompt: {
        en: 'The executor calls `resolve()` twice. What value does the `.then()` handler receive?',
        da: 'Funktionen i `new Promise()` kalder `resolve()` to gange. Hvilken værdi modtager funktionen i `.then()`?',
      },
      options: [
        { en: 'first', da: 'first' },
        { en: 'second', da: 'second' },
        { en: 'first, then second', da: 'first, derefter second' },
        { en: 'An error, because a promise cannot be settled twice', da: 'En fejl, fordi et løfte ikke kan afgøres to gange' },
      ],
      answer: 0,
      explanation: {
        en: 'The first `resolve()` fulfills the promise with `"first"`. The executor keeps running, but its second `resolve()` call cannot change the outcome.',
        da: 'Det første kald til `resolve()` opfylder løftet med `"first"`. Funktionen fortsætter, men det andet kald til `resolve()` kan ikke ændre resultatet.',
      },
    }),
    { ...b.typed({
      slug: 'wait-with-timeout',
      section: 'Creating a promise',
      prompt: {
        en: 'Write the body of wait so it returns a promise that fulfills after milliseconds. Use resolve as the timer callback.',
        da: 'Skriv kroppen af wait, så den returnerer et løfte, der opfyldes efter milliseconds. Brug resolve som tilbagekaldsfunktion til timeren.',
      },
      code: 'function wait(milliseconds) {\n{{answer}}\n}',
      expected: 'return new Promise((resolve) => {\n        setTimeout(resolve, milliseconds);\n    });',
      alternatives: [
        'return new Promise((resolve) => setTimeout(resolve, milliseconds));',
        'return new Promise((resolve) => {\n        setTimeout(() => resolve(), milliseconds);\n    });',
        'return new Promise((resolve) => setTimeout(() => resolve(), milliseconds));',
      ],
      codeCheck:
        'function wait(milliseconds) {\n{{answer}}\n}\n\nconst started = Date.now();\nconst promise = wait(30);\nif (!(promise instanceof Promise)) throw new Error("wait must return a promise");\nconst value = await promise;\nif (value !== undefined) throw new Error("the promise must fulfill without a value");\nif (Date.now() - started < 20) throw new Error("the promise fulfilled too early");',
      explanation: {
        en: 'new Promise() wraps the timer, and resolve is called when the timer fires, so the promise stays pending until then. The executor returns the timer immediately, not the value.',
        da: 'new Promise() omslutter timeren, og resolve kaldes, når timeren udløser, så løftet er afventende indtil da. Eksekveringsfunktionen returnerer timeren med det samme, ikke værdien.',
      },
    }), retired: true },
    b.typed({
      slug: 'wait-with-timeout-schedule',
      section: 'Creating a promise',
      prompt: {
        en: 'Complete the timer call inside the promise executor so wait returns a promise that fulfills after milliseconds. Pass resolve itself as the timer callback; do not wrap it in another function.',
        da: 'Fuldfør timer-kaldet inde i promise-eksekveringsfunktionen, så wait returnerer et løfte, der opfyldes efter milliseconds. Giv resolve selv som tilbagekald til timeren; pak den ikke ind i en anden funktion.',
      },
      code: 'function wait(milliseconds) {\n    return new Promise((resolve) => {\n        {{answer}}\n    });\n}',
      expected: 'setTimeout(resolve, milliseconds);',
      alternatives: ['setTimeout(resolve, milliseconds)'],
      codeCheck:
        'function wait(milliseconds) {\n  return new Promise((resolve) => {\n    {{answer}}\n  });\n}\n\nconst started = Date.now();\nconst promise = wait(30);\nif (!(promise instanceof Promise)) throw new Error("wait must return a promise");\nconst value = await promise;\nif (value !== undefined) throw new Error("the promise must fulfill without a value");\nif (Date.now() - started < 20) throw new Error("the promise fulfilled too early");',
      explanation: {
        en: '`wait` returns the new promise right away. The code inside `new Promise()` starts the timer with `setTimeout(resolve, milliseconds)`. The promise stays pending until the timer calls `resolve`.',
        da: '`wait` returnerer det nye løfte med det samme. Koden i `new Promise()` starter timeren med `setTimeout(resolve, milliseconds)`. Løftet venter, indtil timeren kalder `resolve`.',
      },
    }),
    b.matrix({
      slug: 'executor-rules',
      section: 'Creating a promise',
      prompt: {
        en: 'Is each statement about the executor passed to new Promise() true or false?',
        da: 'Er hvert udsagn om eksekveringsfunktionen, der gives til new Promise(), sandt eller falsk?',
      },
      rows: [
        [{ en: 'It runs immediately when the promise is created.', da: 'Den kører med det samme, når løftet oprettes.' }, 0],
        [{ en: 'Calling resolve() stops the rest of the executor.', da: 'Et kald til resolve() stopper resten af eksekveringsfunktionen.' }, 1],
        [{ en: 'Only the first settlement takes effect.', da: 'Kun den første afgørelse har virkning.' }, 0],
        [{ en: 'It receives resolve and reject functions.', da: 'Den modtager funktionerne resolve og reject.' }, 0],
      ],
      explanation: {
        en: 'The executor runs at once, receives both settlement functions and continues after resolve() or reject(). A later settlement attempt is ignored.',
        da: 'Eksekveringsfunktionen kører straks, modtager begge afgørelsesfunktioner og fortsætter efter resolve() eller reject(). Et senere forsøg på at afgøre løftet ignoreres.',
      },
    }),
    b.categorise({
      slug: 'settled-state',
      section: 'Creating a promise',
      prompt: {
        en: 'Sort each promise by the state it has right after the statement has run.',
        da: 'Sortér hvert løfte efter den tilstand, det har lige efter sætningen er kørt.',
      },
      categories: [
        { en: 'Pending', da: 'Afventende' },
        { en: 'Fulfilled', da: 'Opfyldt' },
        { en: 'Rejected', da: 'Afvist' },
      ],
      items: [
        [{ en: 'new Promise(() => {})', da: 'new Promise(() => {})' }, 0],
        [{ en: 'new Promise((resolve) => setTimeout(resolve, 50))', da: 'new Promise((resolve) => setTimeout(resolve, 50))' }, 0],
        [{ en: 'Promise.resolve(5)', da: 'Promise.resolve(5)' }, 1],
        [{ en: 'Promise.reject(new Error("x"))', da: 'Promise.reject(new Error("x"))' }, 2],
        [{ en: 'new Promise((resolve, reject) => reject("no"))', da: 'new Promise((resolve, reject) => reject("no"))' }, 2],
      ],
      explanation: {
        en: 'The first two promises are still pending: one has no code to finish it, and the other is waiting for a timer. `Promise.resolve(5)` fulfills immediately with `5`. The last two examples reject immediately.',
        da: 'De første to løfter er stadig afventende: Det ene har ingen kode, der afslutter det, og det andet venter på en timer. `Promise.resolve(5)` opfyldes straks med `5`. De sidste to eksempler afvises straks.',
      },
    }),
    b.single({
      slug: 'avoid-unnecessary-wrap',
      section: 'Creating a promise',
      prompt: {
        en: '`loadData()` already returns a promise from `fetch()`. Which expression returns that same promise object without creating another promise?',
        da: '`loadData()` returnerer allerede et løfte fra `fetch()`. Hvilket udtryk returnerer det samme løfteobjekt uden at oprette et nyt løfte?',
      },
      options: [
        { en: 'loadData()', da: 'loadData()' },
        { en: 'new Promise((resolve) => resolve(loadData()))', da: 'new Promise((resolve) => resolve(loadData()))' },
        { en: 'Promise.resolve().then(() => loadData())', da: 'Promise.resolve().then(() => loadData())' },
        { en: 'new Promise(async (resolve) => resolve(await loadData()))', da: 'new Promise(async (resolve) => resolve(await loadData()))' },
      ],
      answer: 0,
      explanation: {
        en: 'When an API already returns a promise, use it directly. Wrapping it adds a promise layer without adding behaviour, and an async executor is a common mistake. `Promise.resolve().then(() => loadData())` also creates a new promise and adopts the result instead of returning the original object.',
        da: 'Når en API allerede returnerer et løfte, skal det bruges direkte. Indpakning tilføjer et ekstra løftelag uden ny adfærd, og en async-eksekveringsfunktion er en almindelig fejl. `Promise.resolve().then(() => loadData())` opretter også et nyt løfte og overtager resultatet i stedet for at returnere det oprindelige objekt.',
      },
    }),

    // `.then()` and chaining
    b.output({
      slug: 'chain-transforms-value',
      section: '`.then()` and chaining',
      code: 'Promise.resolve(3)\n    .then((number) => number * 2)\n    .then((number) => number + 1)\n    .then((number) => console.log(number));',
      options: ['7', '6', '3', 'undefined'],
      answer: 0,
      explanation: {
        en: 'Each handler receives the previous handler’s return value: `3` becomes `6`, then `7`. The final `.then` logs `7`.',
        da: 'Hver håndtering modtager den foregående håndterings returværdi: `3` bliver `6` og derefter `7`. Det sidste `.then` logger `7`.',
      },
    }),
    b.output({
      slug: 'handler-without-return',
      section: '`.then()` and chaining',
      code: 'Promise.resolve(5)\n    .then((value) => {\n        value * 2;\n    })\n    .then((value) => console.log(value));',
      options: ['undefined', '10', '5', 'NaN'],
      answer: 0,
      explanation: {
        en: 'The first handler computes `10` but does not return it, so it produces `undefined` for the next step. The expression `value * 2;` is discarded.',
        da: 'Den første håndtering beregner `10`, men returnerer ikke værdien, så den giver `undefined` videre. Udtrykket `value * 2;` kasseres.',
      },
    }),
    {
      ...b.single({
        slug: 'returned-promise-is-adopted',
        section: '`.then()` and chaining',
        code: 'function wait(ms) {\n    return new Promise((resolve) => setTimeout(resolve, ms));\n}\n\nPromise.resolve()\n    .then(() => {\n        return wait(100);\n    })\n    .then(() => console.log("done"));',
        prompt: {
          en: 'The second handler logs done only after roughly 100 ms. Why?',
          da: 'Den anden håndtering logger done først efter cirka 100 ms. Hvorfor?',
        },
        options: [
          { en: 'The returned promise is adopted, so the chain waits for its outcome.', da: 'Det returnerede løfte overtages, så kæden venter på dets udfald.' },
          { en: '.then() always waits 100 ms between handlers.', da: '.then() venter altid 100 ms mellem håndteringer.' },
          { en: 'The timer blocks the main thread until it fires.', da: 'Timeren blokerer hovedtråden, indtil den udløser.' },
          { en: 'Promise.resolve() stays pending until the timer ends.', da: 'Promise.resolve() forbliver afventende, indtil timeren slutter.' },
        ],
        answer: 0,
        explanation: {
          en: 'A handler that returns a promise makes the next promise wait for that promise. Without the return, the chain would continue immediately and the timer would run unobserved.',
          da: 'En håndtering, der returnerer et løfte, får det næste løfte til at vente på det. Uden return fortsætter kæden med det samme, og timeren kører uden at blive afventet.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'returned-promise-is-adopted.v2',
      section: '`.then()` and chaining',
      code: `function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

Promise.resolve()
    .then(() => {
        return wait(100);
    })
    .then(() => console.log("done"));`,
      prompt: {
        en: 'The second `.then()` handler logs `done` only after roughly 100 ms. Why does the chain wait?',
        da: 'Den anden `.then()`-håndtering logger `done` først efter cirka 100 ms. Hvorfor venter kæden?',
      },
      options: [
        { en: 'The returned promise is adopted.', da: 'Det returnerede løfte overtages.' },
        { en: '.then() waits 100 ms between handlers.', da: '.then() venter 100 ms mellem håndteringer.' },
        { en: 'The timer blocks the main thread.', da: 'Timeren blokerer hovedtråden.' },
        { en: 'Promise.resolve() stays pending.', da: 'Promise.resolve() forbliver afventende.' },
      ],
      answer: 0,
      explanation: {
        en: 'The first handler returns `wait(100)`. A returned promise is adopted: the next promise waits for it to settle before running the handler that logs `done`. Without the `return`, the chain would continue immediately.',
        da: 'Den første håndtering returnerer `wait(100)`. Et returneret løfte overtages: det næste løfte venter på, at det afgøres, før håndteringen, der logger `done`, kører. Uden `return` ville kæden fortsætte med det samme.',
      },
    }),
    b.bug({
      slug: 'missing-return-in-chain',
      section: '`.then()` and chaining',
      prompt: {
        en: 'The chain should log 20 but logs undefined. Mark the line with the bug.',
        da: 'Kæden skulle logge 20, men logger undefined. Markér linjen med fejlen.',
      },
      code: 'function double(value) {\n    return value * 2;\n}\n\nPromise.resolve(10)\n    .then((value) => {\n        double(value);\n    })\n    .then((value) => console.log(value));',
      line: 7,
      explanation: {
        en: 'Line 7 calls double but throws the result away, so the handler returns undefined. It must return double(value).',
        da: 'Linje 7 kalder double, men kasserer resultatet, så håndteringen returnerer undefined. Der skal stå return double(value).',
      },
    }),
    b.match({
      slug: 'chain-parts',
      section: '`.then()` and chaining',
      prompt: {
        en: 'Match each part of the chain to what it contributes.',
        da: 'Match hver del af kæden med det, den bidrager med.',
      },
      pairs: [
        [{ code: 'Promise.resolve(3)' }, { en: 'Starts a fulfilled promise with the value 3', da: 'Starter et opfyldt løfte med værdien 3' }],
        [{ code: '.then((number) => number * 2)' }, { en: 'Returns a new promise fulfilled with 6', da: 'Returnerer et nyt løfte, der opfyldes med 6' }],
        [{ code: '.then((number) => console.log(number))' }, { en: 'Consumes the value and logs it', da: 'Forbruger værdien og logger den' }],
        [{ code: '.catch((error) => console.error(error))' }, { en: 'Handles a rejection from any earlier step', da: 'Håndterer en afvisning fra et tidligere trin' }],
      ],
      explanation: {
        en: 'Every `.then()` returns a new promise, and a handler’s return value becomes the next value. `.catch()` handles a rejection from any step before it in the chain.',
        da: 'Hvert `.then()` returnerer et nyt løfte, og en håndterings returværdi bliver den næste værdi. `.catch()` håndterer en afvisning fra ethvert trin før det i kæden.',
      },
    }),

    // Rejections and `.catch()`
    b.output({
      slug: 'throw-skips-to-catch',
      section: 'Rejections and `.catch()`',
      code: 'Promise.resolve(-1)\n    .then((value) => {\n        if (value < 0) throw new Error("Negative");\n        return value * 2;\n    })\n    .catch((error) => {\n        console.log(error.message);\n        return 1;\n    })\n    .then((value) => console.log(value));',
      options: ['Negative\n1', '1', 'Negative', '-2'],
      answer: 0,
      explanation: {
        en: 'The throw rejects the promise, so the rest of that handler and later fulfillment handlers are skipped until .catch(). Catch logs the message and returns 1, which recovers the chain.',
        da: 'throw afviser løftet, så resten af håndteringen og senere opfyldelseshåndteringer springes over indtil .catch(). Catch logger beskeden og returnerer 1, hvilket genopretter kæden.',
      },
    }),
    b.single({
      slug: 'rethrow-to-caller',
      section: 'Rejections and `.catch()`',
      prompt: {
        en: 'A `.catch()` handler logs the error and the caller must still receive a rejection. What should the handler do after logging?',
        da: 'En `.catch()`-håndtering logger fejlen, og den kaldende kode skal stadig modtage en afvisning. Hvad skal håndteringen gøre efter logningen?',
      },
      options: [
        { en: 'Rethrow the error, for example with throw error.', da: 'Kaste fejlen videre, for eksempel med throw error.' },
        { en: 'Return 0 so the chain recovers.', da: 'Returnere 0, så kæden genoprettes.' },
        { en: 'Return Promise.resolve().', da: 'Returnere Promise.resolve().' },
        { en: 'Nothing; logging already keeps the rejection.', da: 'Intet; logningen bevarer allerede afvisningen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Returning a normal value from catch() recovers the chain. To keep the rejection for the caller, throw the error again or return a rejected promise.',
        da: 'At returnere en normal værdi fra catch() genopretter kæden. For at bevare afvisningen for den kaldende kode skal fejlen kastes igen, eller der skal returneres et afvist løfte.',
      },
    }),
    b.bug({
      slug: 'catch-before-throwing-step',
      section: 'Rejections and `.catch()`',
      prompt: {
        en: 'The request returns a response with an HTTP error. The `.catch()` handler should log the error that the code throws, but never runs. Mark the line with the bug.',
        da: 'Anmodningen får et svar med en HTTP-fejl. Funktionen i `.catch()` skal logge den fejl, koden kaster, men bliver aldrig kaldt. Markér linjen med fejlen.',
      },
      code: 'loadData()\n    .catch((error) => console.error(error))\n    .then((response) => {\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        return response.json();\n    })\n    .then((data) => console.log(data));',
      line: 2,
      explanation: {
        en: 'The error is thrown after `.catch()`, so that handler never receives the rejection. Move `.catch()` to the end of the chain, after the step that can throw.',
        da: 'Fejlen kastes efter `.catch()`, så funktionen dér modtager aldrig afvisningen. Flyt `.catch()` til slutningen af kæden efter det trin, der kan kaste en fejl.',
      },
    }),

    // `.finally()`
    b.output({
      slug: 'finally-then-value',
      section: '`.finally()`',
      code: 'Promise.resolve(42)\n    .finally(() => console.log("Closing"))\n    .then((value) => console.log(value));',
      options: ['Closing\n42', '42\nClosing', 'Closing', '42'],
      answer: 0,
      explanation: {
        en: '`finally()` runs first with no result argument and preserves the original fulfillment, so the following `.then()` still receives `42`.',
        da: '`finally()` kører først uden et resultatargument og bevarer den oprindelige opfyldelse, så det følgende `.then()` stadig modtager `42`.',
      },
    }),
    b.matrix({
      slug: 'finally-outcomes',
      section: '`.finally()`',
      prompt: {
        en: 'Is each statement about .finally() true or false?',
        da: 'Er hvert udsagn om .finally() sandt eller falsk?',
      },
      rows: [
        [{ en: 'It runs after fulfillment and after rejection.', da: 'Den kører efter opfyldelse og efter afvisning.' }, 0],
        [{ en: 'Its callback receives the result value.', da: 'Dens tilbagekaldsfunktion modtager resultatværdien.' }, 1],
        [{ en: 'It normally preserves the original outcome.', da: 'Den bevarer normalt det oprindelige udfald.' }, 0],
        [{ en: 'Throwing inside it replaces the outcome with a rejection.', da: 'At kaste inde i den erstatter udfaldet med en afvisning.' }, 0],
      ],
      explanation: {
        en: 'finally() is for cleanup and runs on both paths, but it receives no value and normally passes the original outcome through. An error thrown inside it replaces that outcome.',
        da: 'finally() bruges til oprydning og kører i begge forløb, men den modtager ingen værdi og sender normalt det oprindelige udfald videre. En fejl, der kastes inde i den, erstatter udfaldet.',
      },
    }),

    // Combining promises
    b.output({
      slug: 'all-keeps-input-order',
      section: 'Combining promises',
      code: 'Promise.all([Promise.resolve("A"), Promise.resolve("B")])\n    .then((values) => console.log(values.join(", ")));',
      options: ['A, B', 'B, A', 'A', 'A, B, undefined'],
      answer: 0,
      explanation: {
        en: 'Promise.all() fulfills with all values in input order, regardless of which promise fulfills first.',
        da: 'Promise.all() opfyldes med alle værdier i inputrækkefølge, uanset hvilket løfte der opfyldes først.',
      },
    }),
    b.match({
      slug: 'combining-methods',
      section: 'Combining promises',
      prompt: {
        en: 'Match each static method to its outcome.',
        da: 'Match hver statisk metode med dens udfald.',
      },
      pairs: [
        [{ code: 'Promise.all()' }, { en: 'All values in input order, or a rejection if any rejects', da: 'Alle værdier i inputrækkefølge, eller en afvisning hvis blot ét afvises' }],
        [{ code: 'Promise.allSettled()' }, { en: 'Every fulfillment or rejection result, after all have settled', da: 'Hvert opfyldelses- eller afvisningsresultat, efter at alle er afgjort' }],
        [{ code: 'Promise.race()' }, { en: 'The outcome of the first promise to settle', da: 'Udfaldet af det første løfte, der afgøres' }],
        [{ code: 'Promise.any()' }, { en: 'The first fulfillment, or an AggregateError if all reject', da: 'Den første opfyldelse, eller en AggregateError hvis alle afvises' }],
      ],
      explanation: {
        en: 'all() needs every promise to fulfill, allSettled() reports each outcome, race() takes the first settlement and any() takes the first fulfillment.',
        da: 'all() kræver, at alle løfter opfyldes, allSettled() rapporterer hvert udfald, race() tager den første afgørelse, og any() tager den første opfyldelse.',
      },
    }),
    b.single({
      slug: 'race-does-not-cancel',
      section: 'Combining promises',
      prompt: {
        en: 'Promise.race([slow, fast]) settles with fast. What happens to slow?',
        da: 'Promise.race([slow, fast]) afgøres med fast. Hvad sker der med slow?',
      },
      options: [
        { en: 'It continues running; race() does not cancel it.', da: 'Den fortsætter; race() annullerer den ikke.' },
        { en: 'It is cancelled automatically when fast settles.', da: 'Den annulleres automatisk, når fast afgøres.' },
        { en: 'It rejects with an AbortError.', da: 'Den afvises med en AbortError.' },
        { en: 'It is removed from the microtask queue.', da: 'Den fjernes fra microtask-køen.' },
      ],
      answer: 0,
      explanation: {
        en: '`race()` only chooses which outcome to report. The slower operations keep running, and rejection does not cancel the other operations either.',
        da: '`race()` vælger kun, hvilket udfald der rapporteres. De langsommere handlinger fortsætter, og en afvisning annullerer heller ikke de andre handlinger.',
      },
    }),
    {
      ...b.matrix({
        slug: 'combining-claims',
        section: 'Combining promises',
        prompt: {
          en: 'Is each statement about the combining methods true or false?',
          da: 'Er hvert udsagn om kombinationsmetoderne sandt eller falsk?',
        },
        rows: [
          [{ en: 'Promise.all() reports rejection if any input rejects.', da: 'Promise.all() rapporterer afvisning, hvis blot ét input afvises.' }, 0],
          [{ en: 'Promise.allSettled() waits until every input has settled.', da: 'Promise.allSettled() venter, indtil hvert input er afgjort.' }, 0],
          [{ en: 'Promise.race() cancels the slower operations.', da: 'Promise.race() annullerer de langsommere handlinger.' }, 1],
          [{ en: 'A rejection cancels the other operations automatically.', da: 'En afvisning annullerer automatisk de andre handlinger.' }, 1],
        ],
        explanation: {
          en: 'The combining methods only combine outcomes; they do not cancel the operations that lose. Cancelling requires an AbortSignal or similar.',
          da: 'Kombinationsmetoderne kombinerer kun udfald; de annullerer ikke de handlinger, der taber. Annullering kræver et AbortSignal eller lignende.',
        },
      }),
      retired: true,
    },

    // Promises and the event loop
    b.output({
      slug: 'microtask-before-timer',
      section: 'Promises and the event loop',
      code: 'setTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("promise"));\nconsole.log("sync");',
      options: [
        'sync\npromise\ntimer',
        'sync\ntimer\npromise',
        'promise\nsync\ntimer',
        'timer\nsync\npromise',
      ],
      answer: 0,
      explanation: {
        en: 'The synchronous `console.log` runs first. Promise reactions are microtasks and run before the event loop takes the timer callback, even a zero-delay timer.',
        da: 'Den synkrone `console.log` kører først. Løftereaktioner er microtasks og kører, før hændelsesløkken tager timerens tilbagekald, selv med en timer på nul.',
      },
    }),
    b.single({
      slug: 'microtask-queue',
      section: 'Promises and the event loop',
      prompt: {
        en: 'The current synchronous work has finished. What runs before the event loop takes its next task, such as a timer callback?',
        da: 'Det aktuelle synkrone arbejde er afsluttet. Hvad kører, før hændelsesløkken tager sin næste opgave, for eksempel en timers tilbagekald?',
      },
      options: [
        { en: 'The queued promise reactions in the microtask queue', da: 'De løftereaktioner, der ligger i microtask-køen' },
        { en: 'All remaining timer callbacks', da: 'Alle resterende timer-tilbagekald' },
        { en: 'Only rejected promise handlers', da: 'Kun håndteringer for afviste løfter' },
        { en: 'Nothing; the program stops until the next task', da: 'Intet; programmet stopper indtil næste opgave' },
      ],
      answer: 0,
      explanation: {
        en: 'Microtasks drain after the current synchronous work and before the next event-loop task. Timer callbacks are event-loop tasks, so they come later.',
        da: 'Microtasks tømmes efter det aktuelle synkrone arbejde og før næste opgave i hændelsesløkken. Timer-tilbagekald er opgaver i hændelsesløkken og kommer derfor senere.',
      },
    }),
    b.matrix({
      slug: 'event-loop-claims',
      section: 'Promises and the event loop',
      prompt: {
        en: 'Is each statement about promises and the event loop true or false?',
        da: 'Er hvert udsagn om løfter og hændelsesløkken sandt eller falsk?',
      },
      rows: [
        [{ en: 'A promise is a background thread.', da: 'Et løfte er en baggrundstråd.' }, 1],
        [{ en: 'Expensive synchronous work in a handler blocks the main thread.', da: 'Tungt synkront arbejde i en håndtering blokerer hovedtråden.' }, 0],
        [{ en: 'Promise reactions use the microtask queue.', da: 'Løftereaktioner bruger microtask-køen.' }, 0],
        [{ en: 'A timer callback normally runs before queued promise reactions.', da: 'En timers tilbagekald kører normalt før løftereaktioner, der ligger i køen.' }, 1],
      ],
      explanation: {
        en: 'Promises are a coordination model on the main thread, not threads. Reactions are microtasks, which run before the event loop takes a timer callback, so heavy synchronous work still blocks.',
        da: 'Løfter er en koordineringsmodel på hovedtråden, ikke tråde. Reaktioner er microtasks, som kører før hændelsesløkken tager et timer-tilbagekald, så tungt synkront arbejde blokerer stadig.',
      },
    }),
  ],
};
