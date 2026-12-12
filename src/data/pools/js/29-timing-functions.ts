import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'web.js.29-timing-functions';
const b = poolBuilder('web1', noteId, ['web1.js-dates-regex-timers']);
const retire = (question: Question): Question => ({ ...question, retired: true });

export const pool: NotePool = {
  noteId,
  questions: [
    // `setTimeout()`
    b.output({
      slug: 'zero-delay-waits',
      section: '`setTimeout()`',
      code: 'console.log("First");\nsetTimeout(() => console.log("Later"), 0);\nconsole.log("Second");',
      options: ['First\nSecond\nLater', 'First\nLater\nSecond', 'Later\nFirst\nSecond', 'First\nSecond'],
      answer: 0,
      explanation: {
        en: 'Even a zero delay waits until the current synchronous code has finished, so "Later" comes after "Second".',
        da: 'Selv en forsinkelse på nul venter på, at den aktuelle synkrone kode bliver færdig, så "Later" kommer efter "Second".',
      },
    }),
    b.output({
      slug: 'extra-arguments',
      section: '`setTimeout()`',
      code: 'function greet(name) {\n    console.log(`Hello, ${name}`);\n}\n\nsetTimeout(greet, 10, "Alex");\nconsole.log("Scheduled");',
      options: ['Scheduled\nHello, Alex', 'Hello, Alex\nScheduled', 'Hello, Alex', 'Scheduled\nHello, undefined'],
      answer: 0,
      explanation: {
        en: 'setTimeout passes its extra arguments on to the callback, so greet runs after 10 ms with "Alex". The log after it prints first, because the timer waits.',
        da: 'setTimeout giver sine ekstra argumenter videre til tilbagekaldet, så greet køres efter 10 ms med "Alex". console.log-linjen bagefter udskrives først, fordi timeren venter.',
      },
    }),
    b.single({
      slug: 'passed-call-runs-now',
      section: '`setTimeout()`',
      prompt: {
        en: 'The draft should be saved 500 ms after the change. Assume saveDraft is defined and returns a value. What does this line actually do?',
        da: 'Kladden skal gemmes 500 ms efter ændringen. Antag, at saveDraft er defineret og returnerer en værdi. Hvad gør denne linje i virkeligheden?',
      },
      code: 'setTimeout(saveDraft(), 500);',
      options: [
        { en: 'saveDraft() runs at once, and its return value is scheduled instead.', da: 'saveDraft() køres med det samme, og dens returværdi planlægges i stedet.' },
        { en: 'saveDraft() runs after 500 ms, as intended.', da: 'saveDraft() køres efter 500 ms, som tilsigtet.' },
        { en: 'Nothing happens, because saveDraft returns nothing.', da: 'Der sker intet, fordi saveDraft ikke returnerer noget.' },
        { en: 'The browser throws, because a call is not allowed here.', da: 'Browseren kaster en fejl, fordi et kald ikke er tilladt her.' },
      ],
      answer: 0,
      explanation: {
        en: '`saveDraft()` calls the function immediately and passes its result to `setTimeout()`. Use `setTimeout(saveDraft, 500)` to pass the function itself so the browser can call it later.',
        da: '`saveDraft()` kalder funktionen med det samme og giver resultatet til `setTimeout()`. Brug `setTimeout(saveDraft, 500)` for at give selve funktionen videre, så browseren kan kalde den senere.',
      },
    }),
    b.typed({
      slug: 'schedule-with-arguments',
      section: '`setTimeout()`',
      prompt: {
        en: 'Write the statement that schedules show to run after 250 milliseconds with the argument 3.',
        da: 'Skriv sætningen, der planlægger show til at køre efter 250 millisekunder med argumentet 3.',
      },
      code: 'function show(count) {\n    console.log(`Count: ${count}`);\n}\n\n{{answer}}',
      expected: 'setTimeout(show, 250, 3);',
      alternatives: ['setTimeout(show, 250, 3)', 'setTimeout(() => show(3), 250);', 'setTimeout(() => show(3), 250)'],
      codeCheck:
        'let printed = null;\n'
        + 'function show(count) {\n'
        + '  printed = count;\n'
        + '}\n'
        + 'const scheduled = [];\n'
        + 'globalThis.setTimeout = (callback, delay, ...args) => {\n'
        + '  scheduled.push({ callback, delay, args });\n'
        + '  return scheduled.length;\n'
        + '};\n'
        + '{{answer}}\n'
        + 'const entry = scheduled[0];\n'
        + 'if (!entry) throw new Error("nothing was scheduled");\n'
        + 'if (entry.delay !== 250) throw new Error(`delay was ${entry.delay}`);\n'
        + 'if (printed !== null) throw new Error("show ran immediately");\n'
        + 'entry.callback(...entry.args);\n'
        + 'if (printed !== 3) throw new Error(`callback gave ${printed}`);',
      explanation: {
        en: 'The delay comes second, and further arguments are passed on to the callback: setTimeout(show, 250, 3). An arrow around show(3) schedules the same call.',
        da: 'Forsinkelsen kommer som andet argument, og flere argumenter gives videre til tilbagekaldet: setTimeout(show, 250, 3). En arrow-funktion, der kalder show(3), planlægger det samme kald.',
      },
    }),

    // Canceling a timeout
    b.output({
      slug: 'cleared-before-run',
      section: 'Canceling a timeout',
      code: 'const timerId = setTimeout(() => {\n    console.log("This will not run");\n}, 10);\n\nclearTimeout(timerId);\nconsole.log("Done");',
      options: ['Done', 'This will not run\nDone', 'This will not run', 'Done\nThis will not run'],
      answer: 0,
      explanation: {
        en: 'clearTimeout cancels the pending callback before its delay is over, so only "Done" is logged.',
        da: 'clearTimeout annullerer det planlagte tilbagekald, før forsinkelsen er gået, så kun "Done" logges.',
      },
    }),
    b.matrix({
      slug: 'cancel-true-false',
      section: 'Canceling a timeout',
      prompt: {
        en: 'Is each statement about canceling timers true or false?',
        da: 'Er hvert udsagn om at annullere timere sandt eller falsk?',
      },
      rows: [
        [
          { en: 'setTimeout() returns an identifier you can pass to clearTimeout().', da: 'setTimeout() returnerer et id, du kan give videre til clearTimeout().' },
          0,
        ],
        [
          { en: 'clearTimeout() can stop a callback that has not run yet.', da: 'clearTimeout() kan stoppe et tilbagekald, der endnu ikke er kørt.' },
          0,
        ],
        [
          { en: 'clearTimeout() can undo a callback that already ran.', da: 'clearTimeout() kan fortryde et tilbagekald, der allerede er kørt.' },
          1,
        ],
        [
          { en: 'Every setTimeout() call must be canceled, or the page stops working.', da: 'Hvert setTimeout()-kald skal annulleres, ellers holder siden op med at virke.' },
          1,
        ],
      ],
      explanation: {
        en: 'Keep the identifier so a later action can cancel or replace the pending timer; clearTimeout cannot undo work that already ran, and timers do not have to be canceled for the page to work.',
        da: 'Gem id’et, så en senere handling kan annullere eller erstatte den planlagte timer; clearTimeout kan ikke fortryde arbejde, der allerede er kørt, og timere behøver ikke annulleres, for at siden virker.',
      },
    }),
    b.typed({
      slug: 'clear-the-timeout',
      section: 'Canceling a timeout',
      prompt: {
        en: 'The user pressed "Cancel". Write the statement that stops the pending upload callback from running.',
        da: 'Brugeren trykkede på "Annullér". Skriv sætningen, der forhindrer det planlagte upload-tilbagekald i at køre.',
      },
      code: 'const timerId = setTimeout(startUpload, 2000);\n{{answer}}',
      expected: 'clearTimeout(timerId);',
      alternatives: ['clearTimeout(timerId)'],
      codeCheck:
        'const cleared = [];\n'
        + 'globalThis.clearTimeout = (id) => { cleared.push(id); };\n'
        + 'const timerId = 42;\n'
        + '{{answer}}\n'
        + 'if (!cleared.includes(42)) throw new Error(`cleared: ${JSON.stringify(cleared)}`);',
      explanation: {
        en: 'clearTimeout takes the identifier setTimeout returned and prevents the pending callback from running.',
        da: 'clearTimeout tager det id, setTimeout returnerede, og forhindrer det planlagte tilbagekald i at køre.',
      },
    }),

    // `setInterval()`
    b.output({
      slug: 'interval-clears-itself',
      section: '`setInterval()`',
      code: 'let count = 0;\n\nconst intervalId = setInterval(() => {\n    count++;\n    console.log(count);\n    if (count === 3) clearInterval(intervalId);\n}, 5);',
      options: ['1\n2\n3', '1\n2\n3\n4', '0\n1\n2\n3', '1'],
      answer: 0,
      explanation: {
        en: 'The interval logs 1, 2 and 3; when count is 3 it clears itself, so nothing more repeats.',
        da: 'Intervallet logger 1, 2 og 3; når count er 3, annullerer det sig selv, så intet mere gentages.',
      },
    }),
    retire(b.single({
      slug: 'stop-the-interval',
      section: '`setInterval()`',
      prompt: {
        en: 'A ticker was started with setInterval(). Which call uses the cancellation function conventionally paired with setInterval()?',
        da: 'En gentagen timer blev startet med setInterval(). Hvilket kald bruger den stopfunktion, man normalt parrer med setInterval()?',
      },
      options: [
        { en: 'clearInterval(tickerId)', da: 'clearInterval(tickerId)' },
        { en: 'clearTimeout(tickerId)', da: 'clearTimeout(tickerId)' },
        { en: 'clearInterval() with no argument, which stops all intervals', da: 'clearInterval() uden argument, som stopper alle intervaller' },
        { en: 'tickerId.removeEventListener("interval")', da: 'tickerId.removeEventListener("interval")' },
      ],
      answer: 0,
      explanation: {
        en: '`clearInterval(tickerId)` is the conventional match for `setInterval()`. The two browser cancellation functions share timer IDs, so match the function names to show which kind of timer you are stopping.',
        da: '`clearInterval(tickerId)` er det normale modstykke til `setInterval()`. De to stopfunktioner i browseren deler timer-id’er. Når navnene svarer til hinanden, kan læseren se, hvilken slags timer du stopper.',
      },
    })),
    b.single({
      slug: 'stop-the-interval.v2',
      section: '`setInterval()`',
      prompt: {
        en: 'What is logged during the next three seconds?',
        da: 'Hvad bliver logget i de næste tre sekunder?',
      },
      code: 'const tickerId = setInterval(() => {\n    console.log("tick");\n}, 1000);\n\nclearInterval(tickerId);',
      options: [
        { en: 'Nothing', da: 'Intet' },
        { en: '`tick` once, after one second', da: '`tick` én gang efter et sekund' },
        { en: '`tick` three times, once per second', da: '`tick` tre gange, én gang i sekundet' },
        { en: '`tick` forever, once per second', da: '`tick` for evigt, én gang i sekundet' },
      ],
      answer: 0,
      explanation: {
        en: '`setInterval` schedules the first callback after 1000 ms, but `clearInterval(tickerId)` runs synchronously before that time. The pending interval is cancelled, so nothing is logged; no later repetition is scheduled either.',
        da: '`setInterval` planlægger det første tilbagekald efter 1000 ms, men `clearInterval(tickerId)` kører synkront før det. Det ventende interval annulleres, så der logges intet; der planlægges heller ingen senere gentagelse.',
      },
    }),
    b.single({
      slug: 'remove-idle-timers',
      section: '`setInterval()`',
      prompt: {
        en: 'A panel was removed from the page, but its updating interval keeps running. Why should the timer be removed?',
        da: 'Et panel blev fjernet fra siden, men dets opdaterende interval bliver ved med at køre. Hvorfor bør timeren fjernes?',
      },
      options: [
        {
          en: 'Timers keep their callbacks and captured values alive until they are canceled or completed.',
          da: 'Timere holder deres tilbagekald og de værdier, de har fanget, i live, indtil de annulleres eller er færdige.',
        },
        {
          en: 'The browser stops intervals automatically when their elements are removed.',
          da: 'Browseren stopper automatisk intervaller, når deres elementer fjernes.',
        },
        { en: 'Intervals pause while the page is not scrolled.', da: 'Intervaller sættes på pause, når siden ikke scrolles.' },
        {
          en: 'Garbage collection stops any interval whose panel is gone.',
          da: 'Garbage collection stopper ethvert interval, hvis panel er væk.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A running interval retains access to its callback and captured values, so it holds memory and keeps working on a removed view. Cancel it when its view is removed.',
        da: 'Et kørende interval beholder adgangen til sit tilbagekald og de værdier, det har fanget, så det holder på hukommelsen og bliver ved med at arbejde på en fjernet visning. Annullér det, når dets visning fjernes.',
      },
    }),
    b.multi({
      slug: 'interval-facts',
      section: '`setInterval()`',
      prompt: {
        en: 'Which statements about setInterval() are true? Select all that apply.',
        da: 'Hvilke udsagn om setInterval() er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'clearInterval() stops future repetitions.', da: 'clearInterval() stopper fremtidige gentagelser.' },
        { en: 'setInterval() schedules repeated calls until it is canceled.', da: 'setInterval() planlægger gentagne kald, indtil den annulleres.' },
        {
          en: 'An interval callback that returns a promise makes setInterval() wait for it.',
          da: 'Et interval-tilbagekald, der returnerer et løfte, får setInterval() til at vente på det.',
        },
        { en: 'setInterval() calls its callback exactly once.', da: 'setInterval() kalder sit tilbagekald præcis én gang.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'setInterval() repeats until it is cleared, and clearInterval() stops future repetitions. It never waits for a promise a callback returns — that needs the polling pattern.',
        da: 'setInterval() gentages, indtil den annulleres, og clearInterval() stopper fremtidige gentagelser. Den venter aldrig på et løfte, som et tilbagekald returnerer — det kræver polling-mønsteret.',
      },
    }),

    // Delay thresholds
    b.single({
      slug: 'delay-is-a-threshold',
      section: 'Delay thresholds',
      prompt: {
        en: 'The code schedules a callback with setTimeout(fn, 1000). When does the callback run?',
        da: 'Koden planlægger et tilbagekald med setTimeout(fn, 1000). Hvornår køres tilbagekaldet?',
      },
      options: [
        {
          en: 'After about one second — and possibly later if the thread is busy or the tab is throttled.',
          da: 'Efter cirka ét sekund — og muligvis senere, hvis tråden er optaget, eller fanen er begrænset.',
        },
        { en: 'Exactly 1000 ms later, whatever else is happening.', da: 'Præcis 1000 ms senere, uanset hvad der ellers sker.' },
        { en: 'After at most 1000 ms.', da: 'Efter højst 1000 ms.' },
        { en: 'After exactly one event-loop turn, regardless of the delay.', da: 'Efter præcis én tur af event loop, uanset forsinkelsen.' },
      ],
      answer: 0,
      explanation: {
        en: 'A delay is a scheduling threshold, not an exact execution time; busy JavaScript, background-tab throttling and power-saving policies can make the callback run later.',
        da: 'En forsinkelse er en planlægningstærskel, ikke et præcist kørselstidspunkt; optaget JavaScript, begrænsning af baggrundsfaner og strømbesparelse kan få tilbagekaldet til at køre senere.',
      },
    }),
    retire(b.single({
      slug: 'nested-timer-clamp',
      section: 'Delay thresholds',
      prompt: {
        en: 'A timer chain reschedules itself with a 0 ms delay many times over. What does the browser do?',
        da: 'En timerkæde planlægger sig selv igen med 0 ms forsinkelse mange gange. Hvad gør browseren?',
      },
      options: [
        {
          en: 'It clamps the deeply nested timers to a minimum delay, commonly 4 ms after the nesting threshold.',
          da: 'Den begrænser de dybt indlejrede timere til en mindste forsinkelse, typisk 4 ms efter tærsklen for indlejring.',
        },
        { en: 'It runs every callback at exactly 0 ms.', da: 'Den kører hvert tilbagekald præcis ved 0 ms.' },
        { en: 'It refuses to schedule the chain and logs a warning.', da: 'Den nægter at planlægge kæden og logger en advarsel.' },
        { en: 'It raises the delay to one second, but only in background tabs.', da: 'Den hæver forsinkelsen til ét sekund, men kun i baggrundsfaner.' },
      ],
      answer: 0,
      explanation: {
        en: 'Browsers clamp deeply nested short timers to a minimum delay, commonly 4 ms after the nesting threshold; background tabs can face much stronger throttling.',
        da: 'Browsere begrænser dybt indlejrede korte timere til en mindste forsinkelse, typisk 4 ms efter tærsklen for indlejring; baggrundsfaner kan blive udsat for meget kraftigere begrænsning.',
      },
    })),
    b.match({
      slug: 'choose-the-timing-tool',
      section: 'Delay thresholds',
      prompt: {
        en: 'Match each timing tool to the job it fits.',
        da: 'Match hvert timing-værktøj med den opgave, det passer til.',
      },
      pairs: [
        [{ code: 'performance.now()' }, { en: 'Measuring how long an operation took', da: 'Måle, hvor lang tid en operation tog' }],
        [
          { code: 'Date.now()' },
          { en: 'A wall-clock timestamp to show or store', da: 'Et tidsstempel fra væguret, som kan vises eller gemmes' },
        ],
        [{ code: 'setTimeout(task, 1000)' }, { en: 'Running a task once after a delay', da: 'Køre en opgave én gang efter en forsinkelse' }],
        [
          { code: 'setInterval(task, 1000)' },
          { en: 'Repeating a task until it is canceled', da: 'Gentage en opgave, indtil den annulleres' },
        ],
      ],
      explanation: {
        en: 'performance.now() is for durations and Date.now() for wall-clock timestamps; setTimeout runs once, and setInterval repeats until it is canceled.',
        da: 'performance.now() er til varigheder, og Date.now() til tidsstempler fra væguret; setTimeout kører én gang, og setInterval gentager, indtil den annulleres.',
      },
    }),

    // Debouncing input
    b.single({
      slug: 'pick-debounce-pattern',
      section: 'Debouncing input',
      prompt: {
        en: 'A search box should run its search only after the user pauses typing. Which pattern fits?',
        da: 'Et søgefelt skal først udføre søgningen, når brugeren holder op med at skrive. Hvilket mønster passer?',
      },
      options: [
        {
          en: 'On every input event, clear the pending timeout and schedule a new one.',
          da: 'Ved hver input-hændelse: ryd den planlagte timeout og planlæg en ny.',
        },
        { en: 'Run the search in setInterval every 300 ms.', da: 'Kør søgningen i setInterval hvert 300 ms.' },
        { en: 'Schedule one setTimeout for the whole page load.', da: 'Planlæg én setTimeout for hele sidens indlæsning.' },
        { en: 'Run the search directly in every input event.', da: 'Kør søgningen direkte i hver input-hændelse.' },
      ],
      answer: 0,
      explanation: {
        en: 'Debouncing replaces the pending timeout, so the action runs only after input pauses. An interval would run regardless of typing, and running directly fires on every keystroke.',
        da: 'Debouncing erstatter den planlagte timeout, så handlingen først køres, efter inputtet holder op med at komme. Et interval ville køre uanset tastetryk, og direkte kørsel udløses ved hvert tastetryk.',
      },
    }),
    b.single({
      slug: 'debounce-fires-once',
      section: 'Debouncing input',
      prompt: {
        en: 'The user types "CSS" quickly, and the handler debounces with a 300 ms timeout. How many times does the update run?',
        da: 'Brugeren skriver "CSS" hurtigt, og der bruges debouncing med en timeout på 300 ms. Hvor mange gange køres opdateringen?',
      },
      options: [
        { en: 'Once — after the last keystroke, once the input pauses.', da: 'Én gang — efter sidste tastetryk, når inputtet holder op.' },
        { en: 'Three times — once per keystroke.', da: 'Tre gange — én gang pr. tastetryk.' },
        { en: 'Twice — at the start and at the end.', da: 'To gange — i begyndelsen og til sidst.' },
        { en: 'Never — debouncing only delays work while typing continues.', da: 'Aldrig — debouncing forsinker kun arbejde, mens der skrives.' },
      ],
      answer: 0,
      explanation: {
        en: 'Each new edit replaces the pending timeout, so only the last one survives and runs once, 300 ms after the last keystroke.',
        da: 'Hver ny redigering erstatter den planlagte timeout, så kun den sidste overlever og køres én gang, 300 ms efter sidste tastetryk.',
      },
    }),
    b.single({
      slug: 'debounce-keeps-inflight',
      section: 'Debouncing input',
      prompt: {
        en: 'A search request has already started, and then the user keeps typing. What does the debouncing timeout do about that request?',
        da: 'En søgeanmodning er allerede startet, og derefter fortsætter brugeren med at skrive. Hvad gør debouncing-timeouten ved den anmodning?',
      },
      options: [
        {
          en: 'Nothing — debouncing delays starting new work; it does not cancel a request that already started.',
          da: 'Intet — debouncing udsætter starten af nyt arbejde; den annullerer ikke en anmodning, der allerede er startet.',
        },
        { en: 'It cancels the running request and starts a new one.', da: 'Den annullerer den kørende anmodning og starter en ny.' },
        { en: 'It pauses the request until the typing pauses.', da: 'Den sætter anmodningen på pause, indtil der holdes op med at skrive.' },
        { en: 'It merges the results of the two requests.', da: 'Den sammenlægger resultaterne af de to anmodninger.' },
      ],
      answer: 0,
      explanation: {
        en: 'Debouncing only replaces pending timeouts; a network request in flight continues. Canceling it needs something like AbortController.',
        da: 'Debouncing erstatter kun planlagte timeouts; en netværksanmodning undervejs fortsætter. At annullere den kræver noget som AbortController.',
      },
    }),
    b.typed({
      slug: 'store-the-debounce-id',
      section: 'Debouncing input',
      prompt: {
        en: 'Complete the handler so the update is scheduled 300 ms after the keystroke, replacing any pending one.',
        da: 'Udfyld handleren, så opdateringen planlægges 300 ms efter tastetrykket og erstatter en eventuel planlagt timeout.',
      },
      code: 'input.addEventListener("input", () => {\n    clearTimeout(timerId);\n    {{answer}}\n});',
      expected: 'timerId = setTimeout(update, 300);',
      alternatives: ['timerId = setTimeout(update, 300)', 'timerId = setTimeout(() => update(), 300);', 'timerId = setTimeout(() => update(), 300)'],
      codeCheck:
        'let updateCalls = 0;\n'
        + 'function update() { updateCalls += 1; }\n'
        + 'const cleared = [];\n'
        + 'let scheduled = null;\n'
        + 'globalThis.clearTimeout = (id) => { cleared.push(id); };\n'
        + 'globalThis.setTimeout = (callback, delay) => {\n'
        + '  scheduled = { callback, delay };\n'
        + '  return 42;\n'
        + '};\n'
        + 'let timerId;\n'
        + 'const input = { listeners: [], addEventListener(type, fn) { this.listeners.push(fn); } };\n'
        + 'input.addEventListener("input", () => {\n'
        + '    clearTimeout(timerId);\n'
        + '    {{answer}}\n'
        + '});\n'
        + 'input.listeners[0]();\n'
        + 'if (cleared.length !== 1 || cleared[0] !== undefined) throw new Error(`first clear: ${JSON.stringify(cleared)}`);\n'
        + 'if (!scheduled || scheduled.delay !== 300) throw new Error(`delay: ${scheduled && scheduled.delay}`);\n'
        + 'input.listeners[0]();\n'
        + 'if (cleared.length !== 2 || cleared[1] !== 42) throw new Error(`second clear should cancel 42: ${JSON.stringify(cleared)}`);\n'
        + 'scheduled.callback();\n'
        + 'if (updateCalls !== 1) throw new Error(`update ran ${updateCalls} times`);',
      explanation: {
        en: 'Assign the new timer to timerId, so the next keystroke can clear it; the pattern schedules update 300 ms after the last input.',
        da: 'Tildel den nye timer til timerId, så næste tastetryk kan annullere den; mønsteret planlægger update 300 ms efter det sidste input.',
      },
    }),

    // Asynchronous polling
    b.single({
      slug: 'interval-overlap',
      section: 'Asynchronous polling',
      prompt: {
        en: 'Status updates use `setInterval(poll, 5000)`, and `poll()` is async. Sometimes a request takes 8 seconds. What is the problem?',
        da: 'Statusopdateringer bruger `setInterval(poll, 5000)`, og `poll()` er async. Nogle gange tager en anmodning 8 sekunder. Hvad er problemet?',
      },
      options: [
        {
          en: 'Requests can overlap, because setInterval() does not wait for the promise the async callback returns.',
          da: 'Anmodningerne kan komme til at overlappe, fordi setInterval() ikke venter på løftet, som det asynkrone tilbagekald returnerer.',
        },
        { en: 'setInterval() pauses while a request is in flight.', da: 'setInterval() holder pause, mens en anmodning er undervejs.' },
        { en: 'The callback’s promise rejects the whole interval.', da: 'Tilbagekaldets løfte afviser hele intervallet.' },
        {
          en: 'JavaScript runs the callbacks simultaneously, so the server is overloaded.',
          da: 'JavaScript kører tilbagekaldene samtidig, så serveren bliver overbelastet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'setInterval() does not wait for a promise returned by an async callback, so a slow request is still running when the next one fires. Schedule the next timeout after the operation settles instead.',
        da: '`setInterval()` venter ikke på et løfte, som et asynkront tilbagekald returnerer, så en langsom anmodning kører stadig, når den næste udløses. Planlæg i stedet den næste timeout, efter at operationen er afsluttet.',
      },
    }),
    b.bug({
      slug: 'poll-ignores-stopped',
      section: 'Asynchronous polling',
      prompt: {
        en: 'stopPolling() is called while a request is in flight. Polling then continues forever. Mark the line with the bug.',
        da: 'stopPolling() kaldes, mens en anmodning er undervejs. Pollingen fortsætter derefter for altid. Markér linjen med fejlen.',
      },
      code: 'let stopped = false;\nlet timerId;\n\nasync function poll() {\n    try {\n        const response = await fetch("/status.json");\n        console.log(await response.json());\n    } catch (error) {\n        console.error(error);\n    } finally {\n        timerId = setTimeout(poll, 5000);\n    }\n}\n\nfunction stopPolling() {\n    stopped = true;\n    clearTimeout(timerId);\n}',
      line: 11,
      explanation: {
        en: 'The finally block schedules the next poll without checking `stopped`, so even a stop during the request is followed by a new timer. Guard it: `if (!stopped) timerId = setTimeout(poll, 5000);`',
        da: 'Finally-blokken planlægger den næste poll uden at kontrollere `stopped`, så selv en stop under anmodningen følges op af en ny timer. Sæt en betingelse: `if (!stopped) timerId = setTimeout(poll, 5000);`',
      },
    }),
    b.single({
      slug: 'stop-leaves-inflight',
      section: 'Asynchronous polling',
      prompt: {
        en: 'A status request is in flight when the user leaves the view and `stopPolling()` runs. Does stopping the poll affect the request that already started?',
        da: 'En statusanmodning er undervejs, når brugeren forlader visningen, og `stopPolling()` kører. Påvirker det den anmodning, der allerede er startet?',
      },
      options: [
        {
          en: 'It completes — stopping prevents future polls, not a request that already started.',
          da: 'Den fuldføres — det at stoppe forhindrer fremtidige polls, ikke en anmodning, der allerede er startet.',
        },
        { en: 'It is aborted automatically by stopPolling().', da: 'Den afbrydes automatisk af stopPolling().' },
        { en: 'Its result is discarded before it finishes.', da: 'Dens resultat kasseres, før den bliver færdig.' },
        {
          en: 'The browser pauses it until a new poll is scheduled.',
          da: 'Browseren sætter den på pause, indtil en ny poll planlægges.',
        },
      ],
      answer: 0,
      explanation: {
        en: '`stopPolling()` stops future polls. The request that has already started can still succeed or fail. To cancel that request too, pass an `AbortController` signal to `fetch()` and abort it.',
        da: '`stopPolling()` stopper fremtidige forespørgsler. En anmodning, der allerede er startet, kan stadig lykkes eller mislykkes. For også at afbryde den skal du give `fetch()` et signal fra en `AbortController` og kalde `abort()`.',
      },
    }),
    b.match({
      slug: 'polling-scheduling',
      section: 'Asynchronous polling',
      prompt: {
        en: 'Match each scheduling line to its behaviour in a polling loop.',
        da: 'Match hver planlægningslinje med dens adfærd i en polling-løkke.',
      },
      pairs: [
        [
          { code: 'finally { timerId = setTimeout(poll, 5000); }' },
          { en: 'The next poll starts only after the current one settles', da: 'Næste poll starter først, når anmodningen er afsluttet' },
        ],
        [
          { code: 'setInterval(poll, 5000);' },
          { en: 'Fires every 5 s, even if the last request is still running', da: 'Udløses hvert 5. sekund, selv om den sidste anmodning stadig kører' },
        ],
        [
          { code: 'clearTimeout(timerId);' },
          { en: 'Cancels the pending timer for the next poll', da: 'Annullerer den ventende timer til næste poll' },
        ],
      ],
      explanation: {
        en: 'Scheduling the next timeout after completion prevents overlap; an interval schedules callbacks periodically without waiting for the request, so its spacing is not guaranteed; clearTimeout cancels the pending timer.',
        da: 'At planlægge den næste timeout efter fuldførelse forhindrer overlap; et almindeligt interval planlægger tilbagekald periodisk uden at vente på anmodningen, så afstanden mellem dem er ikke garanteret; clearTimeout annullerer den ventende timer.',
      },
    }),

    // Animation frames
    b.single({
      slug: 'raf-over-interval',
      section: 'Animation frames',
      prompt: {
        en: 'An element should move smoothly across the screen. Why does requestAnimationFrame() fit better than setInterval(step, 16)?',
        da: 'Et element skal bevæge sig glidende hen over skærmen. Hvorfor passer requestAnimationFrame() bedre end setInterval(step, 16)?',
      },
      options: [
        {
          en: 'It synchronizes the update with rendering, and each frame is requested anew.',
          da: 'Den synkroniserer opdateringen med renderingen, og der anmodes om en ny frame hver gang.',
        },
        { en: 'It runs on a separate thread, so the page stays responsive.', da: 'Den kører på en separat tråd, så siden forbliver responsiv.' },
        { en: 'It guarantees the callback runs exactly every 16 ms.', da: 'Den garanterer, at tilbagekaldet køres præcis hvert 16. ms.' },
        { en: 'It repeats automatically until the animation is done.', da: 'Den gentager sig automatisk, indtil animationen er færdig.' },
      ],
      answer: 0,
      explanation: {
        en: 'requestAnimationFrame() aligns visual updates with rendering instead of a fixed short interval, and it is one-shot: request another frame to continue.',
        da: 'requestAnimationFrame() tilpasser visuelle opdateringer til renderingen i stedet for et fast, kort interval, og den kører kun én gang: Bed om en ny frame for at fortsætte.',
      },
    }),
    b.matrix({
      slug: 'raf-true-false',
      section: 'Animation frames',
      prompt: {
        en: 'Is each statement about requestAnimationFrame() true or false?',
        da: 'Er hvert udsagn om requestAnimationFrame() sandt eller falsk?',
      },
      rows: [
        [
          { en: 'requestAnimationFrame schedules its callback with the next rendering update.', da: 'requestAnimationFrame planlægger sit tilbagekald sammen med den næste rendering.' },
          0,
        ],
        [
          { en: 'requestAnimationFrame repeats automatically until it is canceled.', da: 'requestAnimationFrame gentager sig automatisk, indtil den annulleres.' },
          1,
        ],
        [
          { en: 'cancelAnimationFrame(id) cancels a pending frame.', da: 'cancelAnimationFrame(id) annullerer en planlagt frame.' },
          0,
        ],
        [
          { en: 'The callback’s timestamp can be used to calculate movement.', da: 'Tilbagekaldets tidsstempel kan bruges til at beregne bevægelse.' },
          0,
        ],
      ],
      explanation: {
        en: 'requestAnimationFrame is one-shot — request another frame to continue. cancelAnimationFrame cancels a pending frame, and the callback receives a timestamp for movement calculations.',
        da: 'requestAnimationFrame kører kun én gang — bed om en ny frame for at fortsætte. cancelAnimationFrame annullerer en planlagt frame, og tilbagekaldet modtager et tidsstempel til bevægelsesberegninger.',
      },
    }),
  ],
};
