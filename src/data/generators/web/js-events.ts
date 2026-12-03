import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import type { T } from '../../pools/types';
import { revisedTemplate } from '../template';

const ARROW = ' → ';
const NEWLINE = '\n';

interface Variant {
  prompt: T;
  explanation: T;
  answer: string;
  distractors: string[];
  /** The code the learner reads; the browser verifier appends the return statement. */
  code: string;
}

function browserLog(lines: readonly string[]): string {
  return lines.join(ARROW);
}

function printed(lines: readonly string[]): string {
  return lines.join(NEWLINE);
}

function elementRoles(rng: Rng): { outer: string; middle: string; target: string } {
  return {
    outer: rng.pick(['outer', 'frame', 'panel', 'card']),
    middle: rng.pick(['middle', 'content', 'details', 'section']),
    target: rng.pick(['button', 'action', 'submit']),
  };
}

/* ------------------------------------------------------------------ */
/* Note 23: capture, bubbling and listener registration                */
/* ------------------------------------------------------------------ */

const eventBuilders: Array<(rng: Rng, revised: boolean) => Variant> = [
  // Capture travels down, then the target runs, then bubble travels up.
  (rng) => {
    const { outer, middle, target } = elementRoles(rng);
    const captureOuter = `${outer} capture`;
    const captureMiddle = `${middle} capture`;
    const bubbleMiddle = `${middle} bubble`;
    const bubbleOuter = `${outer} bubble`;
    return {
      prompt: {
        en: 'Each listener below logs one message. After the script clicks the button, which order appears in the log?',
        da: 'Hver lytter nedenfor logger en besked. Hvilken rækkefølge vises i loggen, når scriptet klikker på knappen?',
      },
      explanation: {
        en: 'Capture listeners run from the outermost element down to the target, then the target listener runs, and bubbling carries the event back up. The order in which the ancestor listeners were registered does not change that.',
        da: 'Capture-lyttere kører fra det yderste element og ind mod målet, derefter kører lytteren på målet, og i bubble-fasen føres hændelsen tilbage op gennem elementerne. Den rækkefølge, hvori lytterne på forfædrene blev registreret, ændrer ikke det.',
      },
      answer: browserLog([captureOuter, captureMiddle, 'target', bubbleMiddle, bubbleOuter]),
      distractors: [
        browserLog([captureMiddle, captureOuter, 'target', bubbleMiddle, bubbleOuter]),
        browserLog([captureOuter, captureMiddle, bubbleMiddle, bubbleOuter, 'target']),
        browserLog([captureOuter, captureMiddle, 'target', bubbleOuter, bubbleMiddle]),
      ],
      code: `document.body.innerHTML = '<div id="${outer}"><div id="${middle}"><button id="${target}">Pay</button></div></div>';
const ${outer} = document.querySelector('#${outer}');
const ${middle} = document.querySelector('#${middle}');
const button = document.querySelector('#${target}');
const log = [];

${outer}.addEventListener('click', () => log.push('${captureOuter}'), true);
${middle}.addEventListener('click', () => log.push('${captureMiddle}'), true);
button.addEventListener('click', () => log.push('target'));
${middle}.addEventListener('click', () => log.push('${bubbleMiddle}'));
${outer}.addEventListener('click', () => log.push('${bubbleOuter}'));

button.click();`,
    };
  },

  // stopPropagation on the target leaves other listeners on the target alive.
  () => ({
    prompt: {
      en: 'The first listener on the button calls stopPropagation(). What does the log contain after the click?',
      da: 'Den første lytter på knappen kalder stopPropagation(). Hvad står i loggen efter klikket?',
    },
    explanation: {
      en: 'stopPropagation() keeps the event from reaching the ancestors, but it does not stop the other listeners on the same element. confirm therefore still runs, while panel and page never receive the event.',
      da: 'stopPropagation() forhindrer hændelsen i at nå forfædrene, men den stopper ikke de øvrige lyttere på samme element. confirm kører derfor stadig, mens panel og page aldrig modtager hændelsen.',
    },
    answer: browserLog(['save', 'confirm']),
    distractors: [
      browserLog(['save', 'confirm', 'panel']),
      browserLog(['save', 'panel']),
      browserLog(['panel', 'save', 'confirm']),
    ],
    code: `document.body.innerHTML = '<div id="panel"><button id="action">Save</button></div>';
const panel = document.querySelector('#panel');
const button = document.querySelector('#action');
const log = [];

button.addEventListener('click', (event) => {
    log.push('save');
    event.stopPropagation();
});
button.addEventListener('click', () => log.push('confirm'));
panel.addEventListener('click', () => log.push('panel'));
document.body.addEventListener('click', () => log.push('page'));

button.click();`,
  }),

  // stopImmediatePropagation also skips later listeners on the same element.
  (_rng, revised) => ({
    prompt: {
      en: 'The first listener on the button calls stopImmediatePropagation(). What does the log contain after the click?',
      da: 'Den første lytter på knappen kalder stopImmediatePropagation(). Hvad står i loggen efter klikket?',
    },
    explanation: {
      en: revised
        ? 'stopImmediatePropagation() stops later listeners on the current element and further propagation. Neither confirm nor panel runs.'
        : 'stopImmediatePropagation() stops the later listeners on the same element as well as the whole path to the ancestors. confirm, panel and page are therefore never called.',
      da: revised
        ? 'stopImmediatePropagation() stopper senere lyttere på samme element og forhindrer hændelsen i at fortsætte. Derfor kører hverken confirm eller panel.'
        : 'stopImmediatePropagation() stopper både de senere lyttere på samme element og hele vejen op til forfædrene. confirm, panel og page bliver derfor aldrig kaldt.',
    },
    answer: 'save',
    distractors: [browserLog(['save', 'confirm']), browserLog(['save', 'panel']), browserLog(['panel', 'save'])],
    code: `document.body.innerHTML = '<div id="panel"><button id="action">Save</button></div>';
const panel = document.querySelector('#panel');
const button = document.querySelector('#action');
const log = [];

button.addEventListener('click', (event) => {
    log.push('save');
    event.stopImmediatePropagation();
});
button.addEventListener('click', () => log.push('confirm'));
panel.addEventListener('click', () => log.push('panel'));

button.click();`,
  }),

  // once removes only the listener it was set on.
  (_rng, revised) => ({
    prompt: {
      en: 'The button is clicked twice in a row. What is logged?',
      da: 'Der klikkes to gange på knappen efter hinanden. Hvad bliver logget?',
    },
    explanation: {
      en: revised
        ? 'The browser removes the once listener just before invoking it the first time, so it only logs once. The always listener runs for both clicks and follows once on the first click.'
        : 'The once listener is removed after its first call, so once appears only once. always is an ordinary listener and runs on both clicks; within each click, listeners run in registration order.',
      da: revised
        ? 'Browseren fjerner once-lytteren lige før dens første kald. Den udskriver derfor kun én gang. always-lytteren kører ved begge klik og kommer efter once ved det første klik.'
        : 'Lytteren med once fjernes efter sit første kald, så once optræder kun én gang. always er en almindelig lytter og kører ved begge klik; ved hvert klik kører lytterne i registreringsrækkefølge.',
    },
    answer: browserLog(['once', 'always', 'always']),
    distractors: [
      browserLog(['once', 'always', 'once', 'always']),
      browserLog(['always', 'once', 'always']),
      browserLog(['always', 'always']),
    ],
    code: `document.body.innerHTML = '<button id="vote">Vote</button>';
const button = document.querySelector('#vote');
const log = [];

button.addEventListener('click', () => log.push('once'), { once: true });
button.addEventListener('click', () => log.push('always'));
button.click();
button.click();`,
  }),

  // A fresh arrow function is not the reference that was registered.
  () => ({
    prompt: {
      en: 'The code tries to remove the toast listener. What does the log contain after the click?',
      da: 'Koden prøver at fjerne toast-lytteren. Hvad står i loggen efter klikket?',
    },
    explanation: {
      en: 'removeEventListener() needs the same function reference that was registered. A newly written arrow function is a different function, so the removal does nothing and both listeners run in registration order.',
      da: 'removeEventListener() kræver den samme funktionsreference, som blev registreret. En ny arrow-funktion er en anden funktion, så fjernelsen gør intet, og begge lyttere kører i registreringsrækkefølge.',
    },
    answer: browserLog(['saved', 'toast']),
    distractors: ['saved', 'toast', browserLog(['toast', 'saved'])],
    code: `document.body.innerHTML = '<button id="submit">Submit</button>';
const button = document.querySelector('#submit');
const log = [];

function markSaved() {
    log.push('saved');
}

button.addEventListener('click', markSaved);
button.addEventListener('click', () => log.push('toast'));
button.removeEventListener('click', () => log.push('toast'));
button.click();`,
  }),

  // The onclick property and addEventListener coexist, in registration order.
  () => ({
    prompt: {
      en: 'One handler is registered with addEventListener and another with the onclick property. What is logged after the click?',
      da: 'Den ene handler er registreret med addEventListener og den anden med onclick-egenskaben. Hvad bliver logget efter klikket?',
    },
    explanation: {
      en: 'addEventListener and onclick are separate registrations, so assigning onclick does not remove the listener added with addEventListener. The listener was registered first and runs first; assigning onclick would only replace an earlier onclick value.',
      da: 'addEventListener og onclick er separate registreringer, så en tildeling til onclick fjerner ikke lytteren fra addEventListener. Lytteren blev registreret først og kører derfor først; en ny tildeling til onclick ville kun erstatte en tidligere onclick-værdi.',
    },
    answer: browserLog(['listener', 'property']),
    distractors: [browserLog(['property', 'listener']), 'property', 'listener'],
    code: `document.body.innerHTML = '<button id="open">Open</button>';
const button = document.querySelector('#open');
const log = [];

button.addEventListener('click', () => log.push('listener'));
button.onclick = () => log.push('property');
button.click();`,
  }),

  // preventDefault cancels the checkbox toggle but not the listener.
  () => ({
    prompt: {
      en: 'The checkbox starts unchecked. What is logged after the script clicks it?',
      da: 'Afkrydsningsfeltet er ikke markeret fra start. Hvad bliver logget, efter scriptet klikker på det?',
    },
    explanation: {
      en: 'preventDefault() cancels the checkbox default action, so it stays unchecked, but the event is still delivered to the listener. checked is read after the click and is therefore false.',
      da: 'preventDefault() annullerer afkrydsningsfeltets standardhandling, så det forbliver umarkeret, men hændelsen leveres stadig til lytteren. checked læses efter klikket og er derfor false.',
    },
    answer: browserLog(['handler', 'checked: false']),
    distractors: [
      browserLog(['handler', 'checked: true']),
      browserLog(['checked: false', 'handler']),
      browserLog(['checked: true', 'handler']),
    ],
    code: `document.body.innerHTML = '<label><input type="checkbox" id="agree"> Agree</label>';
const box = document.querySelector('#agree');
const log = [];

box.addEventListener('click', (event) => {
    event.preventDefault();
    log.push('handler');
});

box.click();
log.push('checked: ' + box.checked);`,
  }),

  // A plain Event has bubbles: false.
  (_rng, revised) => ({
    prompt: {
      en: 'The script dispatches a plain Event with dispatchEvent(). What is logged?',
      da: 'Scriptet sender en almindelig Event af sted med dispatchEvent(). Hvad bliver logget?',
    },
    explanation: {
      en: revised
        ? 'new Event(\'click\') does not bubble unless bubbles is true. The shown panel listener is not a capture listener, so it does not run. An ancestor capture listener could still run.'
        : 'An event created with new Event(\'click\') has bubbles: false by default, so only listeners on the button itself run. Calling click() or passing { bubbles: true } would also reach the panel.',
      da: revised
        ? "new Event('click') bobler kun, hvis bubbles er true. Den viste lytter på panel bruger ikke opsamlingsfasen, så den kører ikke. En lytter i opsamlingsfasen på et overordnet element kunne stadig køre."
        : 'En hændelse oprettet med new Event(\'click\') har bubbles: false som standard, så kun lyttere på selve knappen kører. Et kald til click() eller { bubbles: true } ville også nå panel.',
    },
    answer: 'button',
    distractors: [browserLog(['button', 'panel']), browserLog(['panel', 'button']), 'panel'],
    code: `document.body.innerHTML = '<div id="panel"><button id="start">Start</button></div>';
const panel = document.querySelector('#panel');
const button = document.querySelector('#start');
const log = [];

panel.addEventListener('click', () => log.push('panel'));
button.addEventListener('click', () => log.push('button'));

button.dispatchEvent(new Event('click'));`,
  }),

  // Delegation handles nested content and elements added later.
  () => ({
    prompt: {
      en: 'The script clicks the span inside the original button, then the button that was added later. What is logged?',
      da: 'Scriptet klikker på span-elementet i den oprindelige knap og derefter på den knap, der blev tilføjet senere. Hvad bliver logget?',
    },
    explanation: {
      en: 'The listener sits on the whole list and uses closest() to find the clicked button, also when the click lands on the span inside it. Because the listener is on the list, it also works for buttons appended after the listener was registered.',
      da: 'Lytteren sidder på hele listen og bruger closest() til at finde den knap, der blev klikket på, også når klikket rammer span-elementet inde i knappen. Fordi lytteren sidder på listen, virker den også for knapper, der tilføjes efter registreringen.',
    },
    answer: browserLog(['Soup', 'Pasta']),
    distractors: ['Soup', 'Pasta', browserLog(['Pasta', 'Soup'])],
    code: `document.body.innerHTML = '<ul id="menu"><li><button data-dish="Soup"><span>Soup</span></button></li></ul>';
const menu = document.querySelector('#menu');
const log = [];

menu.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button[data-dish]');
    if (!button || !menu.contains(button)) return;
    log.push(button.dataset.dish);
});

const extra = document.createElement('li');
extra.innerHTML = '<button data-dish="Pasta">Pasta</button>';
menu.append(extra);

document.querySelector('#menu button span').click();
extra.querySelector('button').click();`,
  }),

  // target stays the origin; currentTarget changes with the running listener.
  () => ({
    prompt: {
      en: 'The script clicks the span inside the button. What is logged?',
      da: 'Scriptet klikker på span-elementet inde i knappen. Hvad bliver logget?',
    },
    explanation: {
      en: 'event.target is the element where the click started, the span, and it stays the same during propagation. event.currentTarget is the element whose listener is running, so it changes from button to card as the event bubbles up.',
      da: 'event.target er det element, hvor klikket startede, altså span-elementet, og det ændrer sig ikke undervejs. event.currentTarget er det element, hvis lytter kører, så det skifter fra button til card, efterhånden som hændelsen bobler op.',
    },
    answer: browserLog(['buy/label', 'card/label']),
    distractors: [
      browserLog(['card/label', 'buy/label']),
      browserLog(['buy/buy', 'card/card']),
      browserLog(['card/card', 'buy/buy']),
    ],
    code: `document.body.innerHTML = '<div id="card"><button id="buy"><span id="label">Buy</span></button></div>';
const card = document.querySelector('#card');
const button = document.querySelector('#buy');
const label = document.querySelector('#label');
const log = [];

button.addEventListener('click', (event) => {
    log.push(event.currentTarget.id + '/' + event.target.id);
});
card.addEventListener('click', (event) => {
    log.push(event.currentTarget.id + '/' + event.target.id);
});

label.click();`,
  }),

  // Stopping in the capture phase means the target never sees the event.
  () => ({
    prompt: {
      en: 'The outermost listener runs in the capture phase and calls stopPropagation(). What is logged after the click?',
      da: 'Den yderste lytter kører i capture-fasen og kalder stopPropagation(). Hvad bliver logget efter klikket?',
    },
    explanation: {
      en: 'stopPropagation() during capture stops the event before it reaches the link. Neither the link\'s own listener nor the bubble listeners on content and frame run.',
      da: 'stopPropagation() i capture-fasen stopper hændelsen, før den når linket. Hverken linkets egen lytter eller lytterne i bubble-fasen på content og frame kører.',
    },
    answer: 'frame capture',
    distractors: [
      browserLog(['frame capture', 'open']),
      browserLog(['frame capture', 'content capture', 'open']),
      'open',
    ],
    code: `document.body.innerHTML = '<div id="frame"><div id="content"><a id="open">Open</a></div></div>';
const frame = document.querySelector('#frame');
const content = document.querySelector('#content');
const link = document.querySelector('#open');
const log = [];

frame.addEventListener('click', (event) => {
    log.push('frame capture');
    event.stopPropagation();
}, true);
content.addEventListener('click', () => log.push('content capture'), true);
link.addEventListener('click', () => log.push('open'));
content.addEventListener('click', () => log.push('content bubble'));
frame.addEventListener('click', () => log.push('frame bubble'));

link.click();`,
  }),

  // At the target, capture listeners run before normal listeners.
  (_rng, revised) => ({
    prompt: {
      en: 'The button has one ordinary listener and one capture listener. What is logged after the click?',
      da: 'Knappen har en almindelig lytter og en capture-lytter. Hvad bliver logget efter klikket?',
    },
    explanation: {
      en: revised
        ? 'At the button, both listeners observe the AT_TARGET phase. The browser invokes capture listeners before ordinary listeners, even when the ordinary listener was registered first.'
        : 'At the target, capture listeners run before ordinary listeners, even when the ordinary listener was registered first. The order follows the event phases, not registration order.',
      da: revised
        ? 'På knappen ser begge lyttere fasen AT_TARGET. Browseren kalder capture-lyttere før almindelige lyttere, selv om den almindelige lytter blev registreret først.'
        : 'På målet kører capture-lyttere før almindelige lyttere, selv når den almindelige lytter blev registreret først. Rækkefølgen følger hændelsens faser, ikke registreringsrækkefølgen.',
    },
    answer: browserLog(['capture', 'bubble']),
    distractors: ['bubble', browserLog(['bubble', 'capture']), 'capture'],
    code: `document.body.innerHTML = '<button id="action">Go</button>';
const button = document.querySelector('#action');
const log = [];

button.addEventListener('click', () => log.push('bubble'));
button.addEventListener('click', () => log.push('capture'), true);
button.click();`,
  }),
];

/* ------------------------------------------------------------------ */
/* Note 26: promises and the event loop                                */
/* ------------------------------------------------------------------ */

const loopBuilders: Array<(rng: Rng, revised: boolean) => Variant> = [
  // Synchronous code first, then microtasks, then timers.
  () => ({
    prompt: {
      en: 'What does this module print to the console?',
      da: 'Hvad udskriver dette modul i konsollen?',
    },
    explanation: {
      en: 'Synchronous code runs first, so start and end are printed before any queued work. Promise reactions are microtasks and run before the timer callback, even though the timer was scheduled before the synchronous code finished.',
      da: 'Synkron kode kører først, så start og end udskrives, før noget i køen kører. Promise-reaktioner er microtasks og kører før timer-callbacken, selv om timeren blev planlagt før den synkrone kode var færdig.',
    },
    answer: printed(['start', 'end', 'promise', 'timer']),
    distractors: [
      printed(['start', 'promise', 'end', 'timer']),
      printed(['start', 'end', 'timer', 'promise']),
      printed(['start', 'promise', 'timer', 'end']),
    ],
    code: `console.log('start');
Promise.resolve().then(() => console.log('promise'));
setTimeout(() => console.log('timer'), 0);
console.log('end');`,
  }),

  // A nested then is queued before the chain's next then.
  () => ({
    prompt: {
      en: 'What order does this module print?',
      da: 'I hvilken rækkefølge udskriver dette modul?',
    },
    explanation: {
      en: 'The outer then logs A and schedules B as a microtask before it returns. The chain\'s next then (C) is only queued after that return, so B runs before C.',
      da: 'Den yderste then udskriver A og lægger B i microtask-køen, før den returnerer. Kædens næste then (C) lægges først i køen efter returneringen, så B kører før C.',
    },
    answer: printed(['D', 'A', 'B', 'C']),
    distractors: [
      printed(['D', 'A', 'C', 'B']),
      printed(['D', 'B', 'A', 'C']),
      printed(['A', 'D', 'B', 'C']),
    ],
    code: `Promise.resolve()
    .then(() => {
        console.log('A');
        Promise.resolve().then(() => console.log('B'));
    })
    .then(() => console.log('C'));
console.log('D');`,
  }),

  // Handlers on the same fulfilled promise keep registration order.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'Both then callbacks are queued on the same fulfilled promise in the order they were registered. The synchronous console.log(\'C\') runs before either microtask.',
      da: 'Begge then-callbacks lægges i kø på det samme opfyldte promise i den rækkefølge, de blev registreret. Den synkrone console.log(\'C\') kører før begge microtasks.',
    },
    answer: printed(['C', 'A', 'B']),
    distractors: [printed(['C', 'B', 'A']), printed(['A', 'B', 'C']), printed(['A', 'C', 'B'])],
    code: `const promise = Promise.resolve('x');
promise.then(() => console.log('A'));
promise.then(() => console.log('B'));
console.log('C');`,
  }),

  // await pauses the async function as a microtask.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'The body of run starts synchronously and prints A. await null suspends it and queues the rest as a microtask, so C, the call to run(), and D run before B.',
      da: 'Kroppen i run starter synkront og udskriver A. await null pauser funktionen og lægger resten i microtask-køen, så C, kaldet til run() og D kører før B.',
    },
    answer: printed(['C', 'A', 'D', 'B']),
    distractors: [
      printed(['C', 'A', 'B', 'D']),
      printed(['A', 'C', 'D', 'B']),
      printed(['C', 'D', 'A', 'B']),
    ],
    code: `async function run() {
    console.log('A');
    await null;
    console.log('B');
}

console.log('C');
run();
console.log('D');`,
  }),

  // The awaited timer and the competing timer run in scheduling order.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'run prints A and then waits for its own timer. D is printed during the synchronous part, and the first timer resolves the awaited promise, so B resumes as a microtask before the second timer prints C.',
      da: 'run udskriver A og venter derefter på sin egen timer. D udskrives i den synkrone del, og den første timer opfylder det promise, der awaites, så B genoptages som en microtask, før den anden timer udskriver C.',
    },
    answer: printed(['A', 'D', 'B', 'C']),
    distractors: [
      printed(['A', 'D', 'C', 'B']),
      printed(['D', 'A', 'B', 'C']),
      printed(['A', 'B', 'D', 'C']),
    ],
    code: `async function run() {
    console.log('A');
    await new Promise((resolve) => setTimeout(resolve, 0));
    console.log('B');
}

run();
setTimeout(() => console.log('C'), 0);
console.log('D');`,
  }),

  // finally preserves the original value.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'The chain is queued as a microtask, so sync prints first. finally passes the original value through, so the following then still receives ok.',
      da: 'Kæden lægges i microtask-køen, så sync udskrives først. finally sender den oprindelige værdi videre, så den følgende then stadig modtager ok.',
    },
    answer: printed(['sync', 'cleanup', 'value: ok']),
    distractors: [
      printed(['sync', 'value: ok', 'cleanup']),
      printed(['cleanup', 'sync', 'value: ok']),
      printed(['sync', 'cleanup', 'value: undefined']),
    ],
    code: `Promise.resolve('ok')
    .finally(() => console.log('cleanup'))
    .then((value) => console.log('value: ' + value));
console.log('sync');`,
  }),

  // A catch handler that returns a value recovers the chain.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'The throw skips the rest of the fulfillment handler and goes to catch. catch prints zero and returns 0, which recovers the chain, so the final then prints 0; start was printed synchronously.',
      da: 'throw springer resten af fulfillment-handleren over og går til catch. catch udskriver zero og returnerer 0, hvilket genopretter kæden, så den sidste then udskriver 0; start blev udskrevet synkront.',
    },
    answer: printed(['start', 'zero', '0']),
    distractors: [
      printed(['start', 'zero', 'undefined']),
      printed(['start', '0', 'zero']),
      printed(['zero', 'start', '0']),
    ],
    code: `Promise.resolve(0)
    .then((number) => {
        if (number === 0) throw new Error('zero');
        return 10 / number;
    })
    .catch((error) => {
        console.log(error.message);
        return 0;
    })
    .then((value) => console.log(value));
console.log('start');`,
  }),

  // allSettled fulfills after every input settles.
  (_rng, revised) => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'allSettled waits for every promise and fulfills with a status for each, so the rejection does not reject the combined promise. Its then callback is a microtask and runs after the synchronous log.',
      da: revised
        ? 'allSettled afventer alle løfter og opfyldes med en status for hvert løfte. En afvisning afviser ikke det samlede løfte. Kaldet i then kører som en microtask efter den synkrone loglinje.'
        : 'allSettled venter på alle promise og opfyldes med en status for hver, så en afvisning afviser ikke det samlede promise. Dets then-callback er en microtask og kører efter det synkrone log.',
    },
    answer: printed(['sync', 'fulfilled+rejected']),
    distractors: [
      printed(['sync', 'rejected']),
      printed(['fulfilled+rejected', 'sync']),
      printed(['sync', 'fulfilled']),
    ],
    code: `Promise.allSettled([Promise.resolve('A'), Promise.reject('B')])
    .then((results) => console.log(results.map((result) => result.status).join('+')));
console.log('sync');`,
  }),

  // Microtasks queued by one timer finish before the next timer.
  () => ({
    prompt: {
      en: 'What order does this module print?',
      da: 'I hvilken rækkefølge udskriver dette modul?',
    },
    explanation: {
      en: 'D prints first. The first timer callback prints A and queues B as a microtask; that microtask finishes before the event loop runs the next timer callback, which prints C.',
      da: 'D udskrives først. Den første timer-callback udskriver A og lægger B i microtask-køen; den microtask bliver færdig, før event loopet kører den næste timer-callback, som udskriver C.',
    },
    answer: printed(['D', 'A', 'B', 'C']),
    distractors: [
      printed(['D', 'A', 'C', 'B']),
      printed(['A', 'B', 'C', 'D']),
      printed(['D', 'C', 'A', 'B']),
    ],
    code: `setTimeout(() => {
    console.log('A');
    Promise.resolve().then(() => console.log('B'));
}, 0);
setTimeout(() => console.log('C'), 0);
console.log('D');`,
  }),

  // Each await pauses for one microtask; D was queued before the resumption.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'run prints A, then each await pauses it for one microtask. E prints synchronously, and the queued microtasks run in order: the first resumption prints B, D was already queued, and the second resumption prints C.',
      da: 'run udskriver A, og hvert await pauser funktionen i én microtask. E udskrives synkront, og microtask-køen kører i rækkefølge: den første genoptagelse udskriver B, D lå allerede i køen, og den anden genoptagelse udskriver C.',
    },
    answer: printed(['A', 'E', 'B', 'D', 'C']),
    distractors: [
      printed(['A', 'E', 'D', 'B', 'C']),
      printed(['E', 'A', 'B', 'C', 'D']),
      printed(['A', 'E', 'B', 'C', 'D']),
    ],
    code: `async function run() {
    console.log('A');
    await null;
    console.log('B');
    await null;
    console.log('C');
}

run();
Promise.resolve().then(() => console.log('D'));
console.log('E');`,
  }),

  // Returning a promise adds an extra microtask step.
  (_rng, revised) => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: revised
        ? 'Z logs synchronously. The reaction that logs Y is already queued before the chain can queue its second then. Returning a promise delays X further, but returning the string "X" would still log Y before X.'
        : 'The returned Promise.resolve(\'X\') is adopted by the chain, so X is delayed by an extra microtask. The separate promise logs Y first, after the synchronous Z.',
      da: revised
        ? 'Z udskrives synkront. Funktionen, der udskriver Y, står allerede i køen, før kæden kan sætte sit andet then-kald i kø. Det returnerede løfte forsinker X yderligere, men kæden ville stadig udskrive Y før X, hvis det første kald returnerede strengen "X".'
        : 'Det returnerede Promise.resolve(\'X\') overtages af kæden, så X udskydes med en ekstra microtask. Det separate promise udskriver Y først, efter det synkrone Z.',
    },
    answer: printed(['Z', 'Y', 'X']),
    distractors: [printed(['Z', 'X', 'Y']), printed(['X', 'Y', 'Z']), printed(['Y', 'Z', 'X'])],
    code: `Promise.resolve()
    .then(() => Promise.resolve('X'))
    .then((value) => console.log(value));
Promise.resolve().then(() => console.log('Y'));
console.log('Z');`,
  }),

  // Promise.all keeps input order and waits for the slowest input.
  () => ({
    prompt: {
      en: 'What does this module print?',
      da: 'Hvad udskriver dette modul?',
    },
    explanation: {
      en: 'D prints synchronously. The all promise waits for the timer to resolve B, so its combined callback runs before the later timer prints C, with the values kept in input order.',
      da: 'D udskrives synkront. all-promiset venter på, at timeren opfylder B, så dets samlede callback kører, før den senere timer udskriver C, med værdierne i inputrækkefølge.',
    },
    answer: printed(['D', 'A+B', 'C']),
    distractors: [
      printed(['D', 'B+A', 'C']),
      printed(['D', 'A+B+C']),
      printed(['D', 'C', 'A+B']),
    ],
    code: `const first = Promise.resolve('A');
const second = new Promise((resolve) => setTimeout(() => resolve('B'), 0));
Promise.all([first, second]).then((values) => console.log(values.join('+')));
setTimeout(() => console.log('C'), 0);
console.log('D');`,
  }),
];

export const generators: QuestionGenerator[] = [
  ...revisedTemplate('bubbling', 'web.js.23-events', 'Capture and bubbling', 'browser', (rng, revised) => {
    const variant = rng.pick(eventBuilders)(rng, revised);
    return {
      prompt: variant.prompt,
      explanation: variant.explanation,
      answer: variant.answer,
      distractors: variant.distractors,
      code: `${variant.code}\nconsole.log(log.join(' → '));`,
      verifyCode: `${variant.code}\nreturn log.join(' → ');`,
    };
  }),
  ...revisedTemplate('event-loop', 'web.js.26-promises', 'Promises and the event loop', 'javascript', (rng, revised) => {
    const variant = rng.pick(loopBuilders)(rng, revised);
    return variant;
  }),
];
