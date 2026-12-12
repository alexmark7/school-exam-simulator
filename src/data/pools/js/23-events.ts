import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.23-events';
const b = poolBuilder('web1', noteId, ['web1.js-events']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Registering listeners
    b.single({
      slug: 'pass-function-not-call',
      section: 'Registering listeners',
      prompt: {
        en: 'A click on the button should log "Hello". Which line does that?',
        da: 'Et klik på knappen skal logge "Hello". Hvilken linje gør det?',
      },
      code: 'function greet() {\n    console.log("Hello");\n}\n\nconst button = document.querySelector("#greet");',
      options: [
        { en: 'button.addEventListener("click", greet);', da: 'button.addEventListener("click", greet);' },
        { en: 'button.addEventListener("click", greet());', da: 'button.addEventListener("click", greet());' },
        { en: 'button.addEventListener(greet, "click");', da: 'button.addEventListener(greet, "click");' },
        { en: 'button.addEventListener("click", "greet");', da: 'button.addEventListener("click", "greet");' },
      ],
      answer: 0,
      explanation: {
        en: 'Pass `greet` without parentheses so the browser can call it on a click. `greet()` runs immediately and returns `undefined`, so it adds no listener.',
        da: 'Giv `greet` uden parenteser, så browseren kan kalde funktionen ved et klik. `greet()` kører straks og returnerer `undefined`, så der tilføjes ingen lytter.',
      },
    }),
    {
      ...b.bug({
        slug: 'called-at-registration',
        section: 'Registering listeners',
        prompt: {
          en: 'The message should appear when the button is clicked, but it appears once when the script runs and never on click. Mark the line with the bug.',
          da: 'Beskeden skal vises, når der klikkes på knappen, men den vises én gang, når scriptet kører, og aldrig ved klik. Markér linjen med fejlen.',
        },
        code: 'function show() {\n    message.textContent = "Hello";\n}\n\nconst button = document.querySelector("#greet");\nbutton.addEventListener("click", show());',
        line: 6,
        explanation: {
          en: 'show() runs immediately and returns undefined, so the call supplies no listener. Pass show without parentheses to register the function.',
          da: 'show() kører med det samme og returnerer undefined, så kaldet tilføjer ingen lytter. Giv show uden parenteser som argument for at registrere funktionen.',
        },
      }),
      retired: true,
    },
    b.bug({
      slug: 'called-at-registration.v2',
      section: 'Registering listeners',
      prompt: {
        en: 'The page below should show "Hello" only after the button is clicked. Instead, it shows "Hello" once while the script runs and never again. Mark the line that causes this.',
        da: 'Siden nedenfor skal vise "Hello" først, når der klikkes på knappen. I stedet vises "Hello" én gang, mens scriptet kører, og aldrig igen. Markér den linje, der forårsager det.',
      },
      code: `<button id="greet">Greet</button>
<p id="message"></p>

<script>
    const message = document.querySelector("#message");
    const button = document.querySelector("#greet");

    function show() {
        message.textContent = "Hello";
    }

    button.addEventListener("click", show());
</script>`,
      line: 12,
      language: 'html',
      explanation: {
        en: '`show()` is called while the listener is being registered. That call runs immediately, writes "Hello" once, and passes its `undefined` return value to `addEventListener`. The click listener must receive the function itself: `button.addEventListener("click", show);`.',
        da: '`show()` kaldes, mens lytteren registreres. Kaldet kører straks, skriver "Hello" én gang og giver sin returværdi `undefined` videre til `addEventListener`. Kliklytteren skal have selve funktionen: `button.addEventListener("click", show);`.',
      },
    }),
    {
      ...b.matrix({
        slug: 'registration-facts',
        section: 'Registering listeners',
        prompt: {
          en: 'Is each statement about registering listeners true or false?',
          da: 'Er hvert udsagn om registrering af lyttere sandt eller falsk?',
        },
        rows: [
          [
            {
              en: 'An element can have several addEventListener listeners for the same event.',
              da: 'Et element kan have flere addEventListener-lyttere for samme hændelse.',
            },
            0,
          ],
          [
            {
              en: 'Assigning element.onclick = handler adds another listener next to the old one.',
              da: 'element.onclick = handler tilføjer endnu en lytter ved siden af den gamle.',
            },
            1,
          ],
          [
            {
              en: 'addEventListener("click", greet) passes the function for later use.',
              da: 'addEventListener("click", greet) giver funktionen med til senere brug.',
            },
            0,
          ],
          [
            { en: 'The options object is a required third argument.', da: 'Indstillingsobjektet er et påkrævet tredje argument.' },
            1,
          ],
        ],
        explanation: {
          en: '`addEventListener()` can add several different listeners for a click. Assigning to `onclick` replaces that property’s handler. The options argument is optional.',
          da: '`addEventListener()` kan tilføje flere forskellige lyttere til et klik. En tildeling til `onclick` erstatter funktionen i den egenskab. Argumentet med indstillinger kan udelades.',
        },
      }),
      retired: true,
    },
    {
      ...b.matrix({
        slug: 'registration-facts.v2',
        section: 'Registering listeners',
        prompt: {
          en: 'The page below registers click listeners in four ways. Is each statement true or false?',
          da: 'Siden nedenfor registrerer click-lyttere på fire måder. Er hvert udsagn sandt eller falsk?',
        },
        rows: [
          [
            {
              en: 'The two addEventListener calls both run on a click.',
              da: 'De to addEventListener-kald kører begge ved et klik.',
            },
            0,
          ],
          [
            {
              en: 'The second onclick assignment replaces the first onclick handler.',
              da: 'Den anden onclick-tildeling erstatter den første onclick-handler.',
            },
            0,
          ],
          [
            {
              en: 'addEventListener("click", first) passes the function for later use.',
              da: 'addEventListener("click", first) giver funktionen med til senere brug.',
            },
            0,
          ],
          [
            { en: 'The options object is a required third argument.', da: 'Indstillingsobjektet er et påkrævet tredje argument.' },
            1,
          ],
        ],
        explanation: {
          en: 'A click runs both `addEventListener` listeners because they are different functions registered for the same event. The second `onclick` assignment replaces the first property handler. `addEventListener("click", first)` passes the function itself, and the options argument is optional.',
          da: 'Et klik kører begge `addEventListener`-lyttere, fordi de er forskellige funktioner registreret til samme hændelse. Den anden `onclick`-tildeling erstatter den første egenskabshandler. `addEventListener("click", first)` giver selve funktionen, og argumentet med indstillinger kan udelades.',
        },
      }),
      material: {
        id: 'web1.web.js.23-events.registration-facts.v2.code',
        type: 'code' as const,
        language: 'html',
        content: `<button id="action">Go</button>

<script>
    const button = document.querySelector("#action");

    function first() {
        console.log("first");
    }

    function second() {
        console.log("second");
    }

    button.addEventListener("click", first);
    button.addEventListener("click", second);
    button.onclick = first;
    button.onclick = second;
</script>`,
      },
    },

    // The event object
    b.output({
      slug: 'event-object-fields',
      section: 'The event object',
      prompt: {
        en: 'The user clicks the button once.',
        da: 'Brugeren klikker én gang på knappen.',
      },
      code: '// button: an existing button element\nbutton.addEventListener("click", (event) => {\n    console.log(event.type);\n    console.log(event.currentTarget === button);\n});',
      run: false,
      options: ['click\ntrue', 'click\nfalse', 'button\ntrue', '"click"\ntrue'],
      answer: 0,
      explanation: {
        en: 'The event’s type is `"click"`, and the listener is running on `button`, so `currentTarget === button` is `true`.',
        da: 'Hændelsens type er `"click"`, og lytteren kører på `button`, så `currentTarget === button` er `true`.',
      },
    }),
    {
      ...b.single({
        slug: 'target-vs-current-target',
        section: 'The event object',
        prompt: {
          en: 'A <span> sits inside the button. The user clicks the span, and the button’s click listener runs. What are event.target and event.currentTarget?',
          da: 'En <span> ligger inde i knappen. Brugeren klikker på span, og knappens click-lytter kører. Hvad er event.target og event.currentTarget?',
        },
        options: [
          { en: 'target is the span; currentTarget is the button.', da: 'target er span; currentTarget er knappen.' },
          { en: 'Both are the button.', da: 'Begge er knappen.' },
          { en: 'Both are the span.', da: 'Begge er span.' },
          { en: 'target is the button; currentTarget is the span.', da: 'target er knappen; currentTarget er span.' },
        ],
        answer: 0,
        explanation: {
          en: 'target is where the event originated (the span); currentTarget is the element whose listener is running (the button).',
          da: 'target er, hvor hændelsen opstod (span); currentTarget er det element, hvis lytter kører (knappen).',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'target-vs-current-target.v2',
      section: 'The event object',
      prompt: {
        en: 'The user clicks the word Save inside the button. The button’s click listener logs `event.target.tagName` and then `event.currentTarget.tagName`. What does the console show?',
        da: 'Brugeren klikker på ordet Save inde i knappen. Knappens click-lytter logger `event.target.tagName` og derefter `event.currentTarget.tagName`. Hvad viser konsollen?',
      },
      language: 'html',
      code: `<button id="save"><span>Save</span></button>

<script>
    const button = document.querySelector("#save");
    button.addEventListener("click", (event) => {
        console.log(event.target.tagName);
        console.log(event.currentTarget.tagName);
    });
</script>`,
      options: [
        { en: 'SPAN then BUTTON', da: 'SPAN derefter BUTTON' },
        { en: 'BUTTON then BUTTON', da: 'BUTTON derefter BUTTON' },
        { en: 'SPAN then SPAN', da: 'SPAN derefter SPAN' },
        { en: 'BUTTON then SPAN', da: 'BUTTON derefter SPAN' },
      ],
      answer: 0,
      explanation: {
        en: '`event.target` is the deepest element that was clicked, so its tag name is `SPAN`. `event.currentTarget` is the element whose listener is running, so its tag name is `BUTTON`.',
        da: '`event.target` er det dybeste element, der blev klikket på, så dets tag-navn er `SPAN`. `event.currentTarget` er det element, hvis lytter kører, så dets tag-navn er `BUTTON`.',
      },
    }),

    // Capture and bubbling
    b.typed({
      slug: 'stop-propagation-only',
      section: 'Capture and bubbling',
      prompt: {
        en: 'Write the statement that stops the event from bubbling further up, without cancelling the default action or blocking later listeners on the same element.',
        da: 'Skriv sætningen, der stopper hændelsen fra at boble videre opad, uden at annullere standardhandlingen eller blokere senere lyttere på samme element.',
      },
      code: 'list.addEventListener("click", (event) => {\n{{answer}}\n});',
      expected: 'event.stopPropagation();',
      alternatives: ['event.stopPropagation()'],
      codeCheck:
        'const calls = [];\nconst event = {\n    stopPropagation() { calls.push("propagation"); },\n    stopImmediatePropagation() { calls.push("immediate"); },\n    preventDefault() { calls.push("default"); },\n};\n{{answer}}\nif (!calls.includes("propagation")) throw new Error("propagation was not stopped");\nif (calls.includes("immediate")) throw new Error("other listeners were also blocked");\nif (calls.includes("default")) throw new Error("the default action was cancelled");\nconsole.log("ok");',
      explanation: {
        en: '`stopPropagation()` stops further propagation only; `preventDefault()` is the one that cancels a default action, and `stopImmediatePropagation()` would also block the other listeners on the same element.',
        da: '`stopPropagation()` stopper kun udbredelsen; `preventDefault()` annullerer en standardhandling, og `stopImmediatePropagation()` ville også blokere de andre lyttere på samme element.',
      },
    }),
    {
      ...b.matrix({
        slug: 'delivery-phases',
        section: 'Capture and bubbling',
        prompt: {
          en: 'Is each statement about event delivery true or false?',
          da: 'Er hvert udsagn om hændelsesudbredelse sandt eller falsk?',
        },
        rows: [
          [
            { en: 'The capture phase travels from ancestors toward the target.', da: 'Capture-fasen bevæger sig fra forældre mod målet.' },
            0,
          ],
          [
            { en: 'The bubble phase travels back through the ancestors.', da: 'Bubble-fasen bevæger sig tilbage gennem forældrene.' },
            0,
          ],
          [
            {
              en: 'Listeners normally run at the target or during bubbling.',
              da: 'Lyttere kører normalt ved målet eller under bubbling.',
            },
            0,
          ],
          [
            {
              en: 'stopPropagation() also cancels the event’s default action.',
              da: 'stopPropagation() annullerer også hændelsens standardhandling.',
            },
            1,
          ],
        ],
        explanation: {
          en: 'Delivery is capture, target, bubble; listeners run at the target or while bubbling unless registered with capture: true, and stopping propagation never cancels a default action.',
          da: 'Udbredelsen er capture, target, bubble; lyttere kører ved målet eller under bubbling, medmindre de registreres med capture: true, og stop af udbredelsen annullerer aldrig en standardhandling.',
        },
      }),
      retired: true,
    },
    {
      ...b.matrix({
        slug: 'delivery-phases.v2',
        section: 'Capture and bubbling',
        prompt: {
          en: 'The page below logs the click path for a button inside a div. Is each statement about event delivery true or false?',
          da: 'Siden nedenfor logger klikforløbet for en knap inde i en div. Er hvert udsagn om hændelsesudbredelse sandt eller falsk?',
        },
        rows: [
          [
            { en: 'The capture listener on the div runs before the target listener.', da: 'Capture-lytteren på div kører før lytteren på målet.' },
            0,
          ],
          [
            { en: 'The bubble listener on the div would run after the target listener without stopPropagation().', da: 'Bubble-lytteren på div ville køre efter lytteren på målet uden stopPropagation().' },
            0,
          ],
          [
            {
              en: 'Listeners normally run at the target or during bubbling.',
              da: 'Lyttere kører normalt ved målet eller under bubbling.',
            },
            0,
          ],
          [
            {
              en: 'stopPropagation() also cancels the event’s default action.',
              da: 'stopPropagation() annullerer også hændelsens standardhandling.',
            },
            1,
          ],
        ],
        explanation: {
          en: 'The capture listener on `outer` runs first, then the target listeners on `inner`. The second `inner` listener calls `stopPropagation()`, so the bubble listener on `outer` does not run. Stopping propagation does not cancel a default action.',
          da: 'Capture-lytteren på `outer` kører først, derefter target-lytterne på `inner`. Den anden `inner`-lytter kalder `stopPropagation()`, så bubble-lytteren på `outer` ikke kører. At stoppe udbredelsen annullerer ikke en standardhandling.',
        },
      }),
      material: {
        id: 'web1.web.js.23-events.delivery-phases.v2.code',
        type: 'code' as const,
        language: 'html',
        content: `<div id="outer">
    <button id="inner">Click</button>
</div>

<script>
    const outer = document.querySelector("#outer");
    const inner = document.querySelector("#inner");

    outer.addEventListener("click", () => console.log("outer capture"), true);
    inner.addEventListener("click", () => console.log("inner target"));
    outer.addEventListener("click", () => console.log("outer bubble"));

    inner.addEventListener("click", (event) => {
        event.stopPropagation();
        console.log("inner stops propagation");
    });
</script>`,
      },
    },
    {
      ...b.single({
        slug: 'listen-during-capture',
        section: 'Capture and bubbling',
        prompt: {
          en: 'You want your listener on a parent element to run during the capture phase, before the target’s own listeners. What do you pass?',
          da: 'Du vil have din lytter på et forældreelement til at køre i capture-fasen, før målets egne lyttere. Hvad giver du med?',
        },
        options: [
          { en: '{ capture: true } as the third argument', da: '{ capture: true } som tredje argument' },
          { en: '{ bubble: true } as the third argument', da: '{ bubble: true } som tredje argument' },
          { en: 'event.capture() inside the listener', da: 'event.capture() inde i lytteren' },
          { en: 'Nothing; the listener order cannot be changed.', da: 'Intet; rækkefølgen af lyttere kan ikke ændres.' },
        ],
        answer: 0,
        explanation: {
          en: 'Pass { capture: true } to listen during capture; listeners otherwise run at the target or while bubbling.',
          da: 'Giv { capture: true } med for at lytte i capture-fasen; ellers kører lyttere ved målet eller under bubbling.',
        },
      }),
      retired: true,
    },
    b.multi({
      slug: 'capture-third-argument.v2',
      section: 'Capture and bubbling',
      prompt: {
        en: 'The code should register a click listener on the list that runs during the capture phase. Which third arguments achieve that? Select all that apply.',
        da: 'Koden skal registrere en click-lytter på listen, som kører i capture-fasen. Hvilke tredje argumenter opnår det? Vælg alle, der passer.',
      },
      code: `const list = document.querySelector("#items");
function handleClick() {}
list.addEventListener("click", handleClick, ???);`,
      language: 'javascript',
      options: [
        { en: 'true', da: 'true' },
        { en: '{ capture: true }', da: '{ capture: true }' },
        { en: 'false', da: 'false' },
        { en: '{ bubble: true }', da: '{ bubble: true }' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Both `true` and `{ capture: true }` set the capture flag; the boolean form is the older spelling of the same option. `false` registers a bubble-phase listener, and `{ bubble: true }` is not a listener option, so capture defaults to false.',
        da: 'Både `true` og `{ capture: true }` sætter capture-flaget; den boolske form er den ældre stavemåde for den samme indstilling. `false` registrerer en lytter i boblefasen, og `{ bubble: true }` er ikke en lytterindstilling, så capture er som standard false.',
      },
    }),
    b.single({
      slug: 'stop-immediate-effect',
      section: 'Capture and bubbling',
      prompt: {
        en: 'Two listeners are registered on the same element for the same event. The first calls event.stopImmediatePropagation(). What happens?',
        da: 'To lyttere er registreret på samme element for samme hændelse. Den første kalder event.stopImmediatePropagation(). Hvad sker der?',
      },
      options: [
        {
          en: 'The second listener on that element does not run, and bubbling stops.',
          da: 'Den anden lytter på elementet kører ikke, og bubbling stopper.',
        },
        { en: 'The second listener still runs, but bubbling stops.', da: 'Den anden lytter kører stadig, men bubbling stopper.' },
        { en: 'The second listener runs, and bubbling continues.', da: 'Den anden lytter kører, og bubbling fortsætter.' },
        { en: 'Only the default action is cancelled.', da: 'Kun standardhandlingen annulleres.' },
      ],
      answer: 0,
      explanation: {
        en: '`stopImmediatePropagation()` does what `stopPropagation()` does and additionally prevents later listeners on the current target from running.',
        da: '`stopImmediatePropagation()` gør, hvad `stopPropagation()` gør, og forhindrer derudover senere lyttere på det aktuelle element i at køre.',
      },
    }),

    // Event delegation
    { ...b.output({
      slug: 'delegated-click',
      section: 'Event delegation',
      prompt: {
        en: 'After the user clicks the "Select Book" button.',
        da: 'Efter at brugeren har klikket på knappen "Select Book".',
      },
      code: '<ul id="items">\n    <li><button data-name="Book">Select Book</button></li>\n    <li><button data-name="Pen">Select Pen</button></li>\n</ul>\n\n<script>\n    const list = document.querySelector("#items");\n\n    list.addEventListener("click", (event) => {\n        if (!(event.target instanceof Element)) return;\n        const button = event.target.closest("button[data-name]");\n        if (!button || !list.contains(button)) return;\n        console.log(button.dataset.name);\n    });\n</script>',
      run: false,
      options: ['Book', 'Pen', 'Select Book', 'button'],
      answer: 0,
      explanation: {
        en: 'One listener on the ul handles clicks from all its buttons; closest() finds the button even when inner content was clicked, and dataset.name reads data-name.',
        da: 'Én lytter på ul håndterer klik fra alle dens knapper; closest() finder knappen, selv om der blev klikket på indhold inde i den, og dataset.name læser data-name.',
      },
    }), retired: true },
    b.single({
      slug: 'delegated-click-on-list',
      section: 'Event delegation',
      prompt: {
        en: 'What is logged when the user clicks Select Book?',
        da: 'Hvad bliver logget, når brugeren klikker på Select Book?',
      },
      language: 'html',
      code: `<ul id="items">
    <li>
        <button data-name="Book">Select Book</button>
    </li>
    <li>
        <button data-name="Pen">Select Pen</button>
    </li>
</ul>

<script>
    const list = document.querySelector("#items");

    list.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest("button[data-name]");
        if (!button || !list.contains(button)) return;
        console.log(button.dataset.name);
    });
</script>`,
      options: [
        { en: 'Book', da: 'Book' },
        { en: 'Pen', da: 'Pen' },
        { en: 'Select Book', da: 'Select Book' },
        { en: 'button', da: 'button' },
      ],
      answer: 0,
      explanation: {
        en: 'The click bubbles to the list. `closest()` finds the clicked button, and `dataset.name` reads its `data-name` attribute, which contains `Book`.',
        da: 'Klikhændelsen bobler op til listen. `closest()` finder knappen, og `dataset.name` læser dens `data-name`-attribut, som indeholder `Book`.',
      },
    }),
    {
      ...b.single({
        slug: 'delegation-why',
        section: 'Event delegation',
        prompt: {
          en: 'Why attach one click listener to the ul instead of one per button?',
          da: 'Hvorfor sætte én kliklytter på ul i stedet for én pr. knap?',
        },
        options: [
          {
            en: 'One listener handles existing buttons and buttons added later, and costs less to set up.',
            da: 'Én lytter håndterer eksisterende knapper og knapper, der tilføjes senere, og koster mindre at sætte op.',
          },
          { en: 'It stops the buttons from bubbling.', da: 'Det forhindrer knapperne i at boble.' },
          { en: 'The buttons stop receiving click events; only the ul handles them.', da: 'Knapperne modtager ikke længere click-hændelser; kun ul håndterer dem.' },
          { en: 'It removes the need for preventDefault().', da: 'Det gør preventDefault() unødvendig.' },
        ],
        answer: 0,
        explanation: {
          en: 'Delegation lets one ancestor listener handle matching children, including children added later, instead of registering a listener per element.',
          da: 'Delegation lader én lytter på en forælder håndtere matchende børn, også børn der tilføjes senere, i stedet for at registrere en lytter pr. element.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'delegation-dynamic-button.v2',
      section: 'Event delegation',
      prompt: {
        en: 'The list starts with two buttons. Later, script adds a third button, Pen, inside the same list. One click listener is on the `ul`. What happens when the user clicks the new Pen button?',
        da: 'Listen starter med to knapper. Senere tilføjer et script en tredje knap, Pen, inde i den samme liste. Der er én click-lytter på `ul`. Hvad sker der, når brugeren klikker på den nye Pen-knap?',
      },
      language: 'html',
      code: `<ul id="items">
    <li><button data-name="Book">Select Book</button></li>
    <li><button data-name="Pencil">Select Pencil</button></li>
</ul>

<script>
    const list = document.querySelector("#items");
    list.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-name]");
        if (!button) return;
        console.log(button.dataset.name);
    });

    const item = document.createElement("li");
    const pen = document.createElement("button");
    pen.dataset.name = "Pen";
    pen.textContent = "Select Pen";
    item.append(pen);
    list.append(item);
</script>`,
      options: [
        { en: 'It logs Pen, because the listener is on the list and handles new matching buttons.', da: 'Den logger Pen, fordi lytteren sidder på listen og håndterer nye matchende knapper.' },
        { en: 'Nothing, because the new button has no listener of its own.', da: 'Intet, fordi den nye knap ikke har sin egen lytter.' },
        { en: 'It logs Pen only after the page is reloaded.', da: 'Den logger først Pen, efter siden er genindlæst.' },
        { en: 'It logs the list’s text, because the event target is the ul.', da: 'Den logger listens tekst, fordi hændelsens target er ul.' },
      ],
      answer: 0,
      explanation: {
        en: 'The listener is on the ancestor `ul`, and clicks from the new button bubble to it. `closest()` finds the new button and `dataset.name` reads `Pen`, so delegation handles buttons added later.',
        da: 'Lytteren sidder på forfaderen `ul`, og klik fra den nye knap bobler op til den. `closest()` finder den nye knap, og `dataset.name` læser `Pen`, så delegering håndterer knapper, der tilføjes senere.',
      },
    }),
    {
      ...b.single({
        slug: 'closest-reason',
        section: 'Event delegation',
        prompt: {
          en: 'Each button contains a <span> with its label. Why does the handler call event.target.closest("button[data-name]") instead of using event.target directly?',
          da: 'Hver knap indeholder en <span> med sin tekst. Hvorfor kalder handleren event.target.closest("button[data-name]") i stedet for at bruge event.target direkte?',
        },
        options: [
          {
            en: 'The click may land on the span inside the button; closest() climbs to the matching ancestor.',
            da: 'Klikket kan ramme span inde i knappen; closest() klatrer op til det matchende forældreelement.',
          },
          { en: 'closest() cancels the event’s default action.', da: 'closest() annullerer hændelsens standardhandling.' },
          { en: 'event.target is always the ul, so closest() finds the button.', da: 'event.target er altid ul, så closest() finder knappen.' },
          { en: 'closest() prevents the other listeners from running.', da: 'closest() forhindrer de andre lyttere i at køre.' },
        ],
        answer: 0,
        explanation: {
          en: 'event.target is the deepest element clicked, so a click on the inner span would fail the button check; closest() walks up to the nearest matching ancestor.',
          da: 'event.target er det dybeste klikkede element, så et klik på den indre span ville fejle i knap-tjekket; closest() går op til nærmeste matchende forfader.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'closest-reason.v2',
      section: 'Event delegation',
      prompt: {
        en: 'Each button contains a `<span>` with its label. The user clicks the span. Why does the handler call `event.target.closest("button[data-name]")` instead of using `event.target` directly?',
        da: 'Hver knap indeholder en `<span>` med sin tekst. Brugeren klikker på span. Hvorfor kalder handleren `event.target.closest("button[data-name]")` i stedet for at bruge `event.target` direkte?',
      },
      language: 'html',
      code: `<ul id="items">
    <li><button data-name="Book"><span>Select Book</span></button></li>
    <li><button data-name="Pen"><span>Select Pen</span></button></li>
</ul>

<script>
    const list = document.querySelector("#items");
    list.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-name]");
        if (!button) return;
        console.log(button.dataset.name);
    });
</script>`,
      options: [
        { en: 'The click target may be the inner span.', da: 'Klikmålet kan være den indre span.' },
        { en: 'closest() cancels the default action.', da: 'closest() annullerer standardhandlingen.' },
        { en: 'event.target is always the ul.', da: 'event.target er altid ul.' },
        { en: 'closest() stops other listeners.', da: 'closest() stopper andre lyttere.' },
      ],
      answer: 0,
      explanation: {
        en: '`event.target` is the deepest element clicked, so a click on the inner span would fail a direct tag check. `closest()` walks up to the nearest matching ancestor, which is the button.',
        da: '`event.target` er det dybeste klikkede element, så et klik på den indre span ville fejle et direkte tag-tjek. `closest()` går op til nærmeste matchende forfader, som er knappen.',
      },
    }),

    // Default actions and forms
    b.typed({
      slug: 'prevent-default',
      section: 'Default actions and forms',
      prompt: {
        en: 'Write the statement that cancels the form’s default navigation when submit fires.',
        da: 'Skriv sætningen, der annullerer formularens standardnavigation, når submit udløses.',
      },
      code: 'form.addEventListener("submit", (event) => {\n{{answer}}\n    const data = new FormData(form);\n    console.log(data.get("name"));\n});',
      expected: 'event.preventDefault();',
      alternatives: ['event.preventDefault()'],
      codeCheck:
        'let navigated = true;\nconst event = { preventDefault() { navigated = false; } };\n{{answer}}\nif (navigated) throw new Error("the default action was not cancelled");\nconsole.log("ok");',
      explanation: {
        en: '`preventDefault()` cancels the cancelable default action, so the page is not reloaded and the handler can read the fields instead.',
        da: '`preventDefault()` annullerer den annullerbare standardhandling, så siden ikke genindlæses, og handleren kan læse felterne i stedet.',
      },
    }),
    {
      ...b.single({
        slug: 'submit-not-only-click',
        section: 'Default actions and forms',
        prompt: {
          en: 'Why listen for submit on the form rather than only click on the submit button?',
          da: 'Hvorfor lytte efter submit på formularen frem for kun click på submit-knappen?',
        },
        options: [
          {
            en: 'Keyboard submission (for example Enter) also fires submit, but not the button’s click.',
            da: 'Indsendelse med tastaturet (for eksempel Enter) udløser også submit, men ikke knappens click.',
          },
          { en: 'The form element is faster to query.', da: 'Formularelementet er hurtigere at finde.' },
          { en: 'The button’s click event does not bubble up to the form.', da: 'Knappens click-hændelse bobler ikke op til formularen.' },
          { en: 'preventDefault() only works on forms.', da: 'preventDefault() virker kun på formularer.' },
        ],
        answer: 0,
        explanation: {
          en: 'Listen for `submit` on the form so that calls to `requestSubmit()` are handled too. Pressing Enter can activate the default submit button and fire its `click` event. The saved answer overstates the difference between the two events.',
          da: 'Lyt efter `submit` på formularen, så kald til `requestSubmit()` også bliver håndteret. Enter kan aktivere formularens standardknap til indsendelse og udløse dens `click`-hændelse. Det gemte facit overdriver forskellen mellem de to hændelser.',
        },
      }),
      retired: true,
    },
    {
      ...b.single({
        slug: 'submit-event-covers-requestsubmit',
        section: 'Default actions and forms',
        prompt: {
          en: 'Code submits the form with form.requestSubmit() without a button click. Which event should the form listen for?',
          da: 'Koden indsender formularen med form.requestSubmit() uden et knapklik. Hvilken hændelse skal formularen lytte efter?',
        },
        options: [
          { en: 'The form’s submit event.', da: 'Formularens submit-hændelse.' },
          { en: 'A click event on the submit button.', da: 'En click-hændelse på submit-knappen.' },
          { en: 'A change event on the form.', da: 'En change-hændelse på formularen.' },
          { en: 'A keydown event on the document.', da: 'En keydown-hændelse på dokumentet.' },
        ],
        answer: 0,
        explanation: {
          en: 'requestSubmit() runs the form submission process when constraint validation passes and fires submit; a button click listener does not cover this call.',
          da: 'requestSubmit() gennemfører formularindsendelsen, når valideringen af felterne består, og udløser submit; en click-lytter på knappen dækker ikke dette kald.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'submit-event-covers-requestsubmit.v2',
      section: 'Default actions and forms',
      prompt: {
        en: 'A script calls `form.requestSubmit()` without a button click. The form has a submit listener and the submit button has a click listener. Which listener runs?',
        da: 'Et script kalder `form.requestSubmit()` uden et knapklik. Formularen har en submit-lytter, og submit-knappen har en click-lytter. Hvilken lytter kører?',
      },
      language: 'html',
      code: `<form id="settings">
    <button type="submit">Save</button>
</form>

<script>
    const form = document.querySelector("#settings");
    const button = form.querySelector("button");

    form.addEventListener("submit", () => console.log("form submit"));
    button.addEventListener("click", () => console.log("button click"));

    form.requestSubmit();
</script>`,
      options: [
        { en: 'The form’s submit listener.', da: 'Formularens submit-lytter.' },
        { en: 'The submit button’s click listener.', da: 'Submit-knappens click-lytter.' },
        { en: 'Both listeners.', da: 'Begge lyttere.' },
        { en: 'Neither listener.', da: 'Ingen af lytterne.' },
      ],
      answer: 0,
      explanation: {
        en: '`requestSubmit()` runs the form submission process and fires the `submit` event. It does not click the submit button, so the button’s `click` listener does not run.',
        da: '`requestSubmit()` gennemfører formularindsendelsen og udløser `submit`-hændelsen. Den klikker ikke på submit-knappen, så knappens `click`-lytter kører ikke.',
      },
    }),
    b.bug({
      slug: 'button-submits-unintended',
      section: 'Default actions and forms',
      prompt: {
        en: 'The "Show advanced" button must only reveal extra settings; it must not send the form. Mark the line with the bug.',
        da: 'Knappen "Show advanced" skal kun vise ekstra indstillinger; den må ikke sende formularen. Markér linjen med fejlen.',
      },
      code: '<form id="settings">\n    <button id="advanced">Show advanced</button>\n    <button type="submit">Save</button>\n</form>',
      line: 2,
      language: 'html',
      explanation: {
        en: 'A button inside a form defaults to `type="submit"`; a button that should not submit needs `type="button"`.',
        da: 'En knap i en formular er som standard `type="submit"`; en knap, der ikke skal sende, skal have `type="button"`.',
      },
    }),
    {
      ...b.multi({
        slug: 'submit-facts',
        section: 'Default actions and forms',
        prompt: {
          en: 'Which statements about submit handling are right? Select all that apply.',
          da: 'Hvilke udsagn om submit-håndtering passer? Vælg alle, der passer.',
        },
        options: [
          {
            en: 'event.preventDefault() stops the normal form navigation.',
            da: 'event.preventDefault() stopper den normale formular-navigation.',
          },
          { en: 'new FormData(form) reads the form’s fields.', da: 'new FormData(form) læser formularens felter.' },
          {
            en: 'A non-submitting button in a form should use type="button".',
            da: 'En knap i en formular, der ikke skal sende, skal bruge type="button".',
          },
          {
            en: 'preventDefault() also stops the other listeners from running.',
            da: 'preventDefault() stopper også de andre lyttere fra at køre.',
          },
          { en: 'The submit event fires only on the button element.', da: 'Submit-hændelsen udløses kun på knappe-elementet.' },
        ],
        answers: [0, 1, 2],
        explanation: {
          en: 'preventDefault() stops the navigation, FormData reads the fields and non-submitting buttons need type="button"; it does not stop propagation, and submit fires on the form.',
          da: 'preventDefault() stopper navigationen, FormData læser felterne, og knapper, der ikke skal sende, skal bruge type="button"; den stopper ikke udbredelsen, og submit udløses på formularen.',
        },
      }),
      retired: true,
    },
    b.multi({
      slug: 'submit-facts.v2',
      section: 'Default actions and forms',
      prompt: {
        en: 'The form below has a submit listener and a non-submitting button. Which statements are correct? Select all that apply.',
        da: 'Formularen nedenfor har en submit-lytter og en knap, der ikke skal sende. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      language: 'html',
      code: `<form id="settings">
    <input name="name" value="Alex">
    <button id="advanced" type="button">Show advanced</button>
    <button type="submit">Save</button>
</form>

<script>
    const form = document.querySelector("#settings");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        console.log(data.get("name"));
    });
</script>`,
      options: [
        {
          en: 'event.preventDefault() stops the normal form navigation.',
          da: 'event.preventDefault() stopper den normale formular-navigation.',
        },
        { en: 'new FormData(form) reads the form’s fields.', da: 'new FormData(form) læser formularens felter.' },
        {
          en: 'The Show advanced button correctly uses type="button".',
          da: 'Knappen Show advanced bruger korrekt type="button".',
        },
        {
          en: 'preventDefault() also stops the other listeners from running.',
          da: 'preventDefault() stopper også de andre lyttere fra at køre.',
        },
        { en: 'The submit event fires only on the button element.', da: 'Submit-hændelsen udløses kun på knappe-elementet.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The listener calls `preventDefault()` to stop navigation and reads the fields with `FormData`. The Show advanced button has `type="button"`, so it does not submit. `preventDefault()` does not stop other listeners, and `submit` fires on the form.',
        da: 'Lytteren kalder `preventDefault()` for at stoppe navigationen og læser felterne med `FormData`. Knappen Show advanced har `type="button"`, så den sender ikke. `preventDefault()` stopper ikke andre lyttere, og `submit` udløses på formularen.',
      },
    }),

    // Input, keyboard, and pointer events
    {
      ...b.match({
        slug: 'event-uses',
        section: 'Input, keyboard, and pointer events',
        prompt: {
          en: 'Match each event with its typical use.',
          da: 'Match hver hændelse med dens typiske brug.',
        },
        pairs: [
          [
            { en: 'input', da: 'input' },
            { en: 'React immediately while the user edits', da: 'Reagér med det samme, mens brugeren redigerer' },
          ],
          [
            { en: 'change', da: 'change' },
            { en: 'React when a control commits its changed value', da: 'Reagér, når et felts ændrede værdi er endelig' },
          ],
          [
            { en: 'keydown', da: 'keydown' },
            { en: 'Read the pressed key through event.key', da: 'Læs den trykkede tast gennem event.key' },
          ],
          [
            { en: 'focus and blur', da: 'focus og blur' },
            { en: 'Focus entering or leaving an element; they do not bubble', da: 'Fokus der kommer eller går; de bobler ikke' },
          ],
          [
            { en: 'pointerdown', da: 'pointerdown' },
            { en: 'Low-level mouse, pen or touch interaction', da: 'Lavniveau mus-, pen- eller touch-interaktion' },
          ],
        ],
        explanation: {
          en: 'input reacts at once, change when the value commits, keydown exposes event.key, focus/blur do not bubble, and the pointer events cover mouse, pen and touch.',
          da: 'input reagerer med det samme, change når værdien er endelig, keydown viser event.key, focus/blur bobler ikke, og pointer-hændelserne dækker mus, pen og touch.',
        },
      }),
      retired: true,
    },
    b.match({
      slug: 'event-uses.v2',
      section: 'Input, keyboard, and pointer events',
      prompt: {
        en: 'A form uses the event listeners below. Match each listener with the situation it handles.',
        da: 'En formular bruger hændelseslytterne nedenfor. Match hver lytter med den situation, den håndterer.',
      },
      pairs: [
        [
          { code: 'field.addEventListener("input", update)' },
          { en: 'React immediately while the user edits the field', da: 'Reagér med det samme, mens brugeren redigerer feltet' },
        ],
        [
          { code: 'field.addEventListener("change", save)' },
          { en: 'React when the field commits its changed value', da: 'Reagér, når feltets ændrede værdi er endelig' },
        ],
        [
          { code: 'field.addEventListener("keydown", check)' },
          { en: 'Read the pressed key through event.key', da: 'Læs den trykkede tast gennem event.key' },
        ],
        [
          { code: 'form.addEventListener("focusin", mark)' },
          { en: 'React when a field gains focus; focusin bubbles', da: 'Reagér, når et felt får fokus; focusin bobler' },
        ],
        [
          { code: 'button.addEventListener("pointerdown", press)' },
          { en: 'Handle a mouse, pen or touch press', da: 'Håndtér et mus-, pen- eller touch-tryk' },
        ],
      ],
      explanation: {
        en: '`input` reacts during editing, `change` when the value commits, `keydown` exposes `event.key`, `focusin` bubbles when a field gains focus, and `pointerdown` covers mouse, pen and touch presses.',
        da: '`input` reagerer under redigeringen, `change` når værdien er endelig, `keydown` viser `event.key`, `focusin` bobler, når et felt får fokus, og `pointerdown` dækker mus-, pen- og touch-tryk.',
      },
    }),
    b.single({
      slug: 'bubbling-focus',
      section: 'Input, keyboard, and pointer events',
      prompt: {
        en: 'A form needs one bubbling listener that reacts when a field gains or loses focus. Which option registers the events for both directions?',
        da: 'En formular skal have én boblende lytter, der reagerer, når et felt får eller mister fokus. Hvilken mulighed registrerer hændelserne for begge retninger?',
      },
      options: [
        { en: 'Listen for focusin (or focusout) on the form', da: 'Lyt efter focusin (eller focusout) på formularen' },
        { en: 'Listen for focus on the form', da: 'Lyt efter focus på formularen' },
        { en: 'Listen for keydown on the form', da: 'Lyt efter keydown på formularen' },
        { en: 'Listen for change on each field', da: 'Lyt efter change på hvert felt' },
      ],
      answer: 0,
      explanation: {
        en: 'focusin bubbles when a field gains focus, and focusout bubbles when it loses focus. focus and blur do not bubble. A form listener could observe those events in the capture phase instead.',
        da: 'focusin bobler, når et felt får fokus, og focusout bobler, når det mister fokus. focus og blur bobler ikke. En lytter på formularen kan i stedet opfange dem i opsamlingsfasen.',
      },
    }),
    { ...b.single({
      slug: 'enter-key-check',
      section: 'Input, keyboard, and pointer events',
      prompt: {
        en: 'A search field should run the search when the user presses Enter. Which check does that?',
        da: 'Et søgefelt skal køre søgningen, når brugeren trykker Enter. Hvilket tjek gør det?',
      },
      code: 'field.addEventListener("keydown", (event) => {\n{{answer}}\n    runSearch();\n});',
      options: [
        { en: 'if (event.key === "Enter")', da: 'if (event.key === "Enter")' },
        { en: 'if (event.type === "Enter")', da: 'if (event.type === "Enter")' },
        { en: 'if (event.enter)', da: 'if (event.enter)' },
        { en: 'if (event.key === 13)', da: 'if (event.key === 13)' },
      ],
      answer: 0,
      explanation: {
        en: 'keydown exposes the key through event.key, and Enter arrives as the string "Enter".',
        da: 'keydown viser tasten gennem event.key, og Enter kommer som strengen "Enter".',
      },
    }), retired: true },
    b.tokens({
      slug: 'enter-key-check-condition',
      section: 'Input, keyboard, and pointer events',
      prompt: {
        en: 'Complete the condition so the search runs when the user presses Enter.',
        da: 'Fuldfør betingelsen, så søgningen kører, når brugeren trykker Enter.',
      },
      code: `field.addEventListener("keydown", (event) => {
    if ({{condition}}) {
        runSearch();
    }
});`,
      tokens: ['event.key === "Enter"', 'event.type === "Enter"', 'event.enter', 'event.key === 13'],
      answers: { condition: 0 },
      explanation: {
        en: '`event.key` names the key that was pressed. Enter produces the string `"Enter"`, so compare it with that string. `event.type` identifies the kind of event, which is `"keydown"` here. `event.key === 13` is also false: `event.key` is a string, while `13` is the legacy numeric `keyCode`.',
        da: '`event.key` angiver den tast, der blev trykket på. Enter giver strengen `"Enter"`, så sammenlign med den streng. `event.type` angiver hændelsestypen, som her er `"keydown"`. `event.key === 13` er også falsk: `event.key` er en streng, mens `13` er den ældre numeriske `keyCode`.',
      },
    }),

    // Removing listeners and options
    {
      ...b.single({
        slug: 'removal-needs-reference',
        section: 'Removing listeners and options',
        prompt: {
          en: 'This code should stop the logging after removeEventListener, but the listener keeps firing. Why?',
          da: 'Denne kode skal stoppe logningen efter removeEventListener, men lytteren bliver ved med at udløses. Hvorfor?',
        },
        code: 'button.addEventListener("click", () => {\n    console.log("clicked");\n});\n\nbutton.removeEventListener("click", () => {\n    console.log("clicked");\n});',
        options: [
          {
            en: 'The two arrow functions are different function objects; removal needs the same reference.',
            da: 'De to pilefunktioner er forskellige funktionsobjekter; fjernelse kræver samme reference.',
          },
          {
            en: 'removeEventListener must be called before addEventListener.',
            da: 'removeEventListener skal kaldes før addEventListener.',
          },
          {
            en: 'Arrow functions cannot be removed, only named functions.',
            da: 'Pilefunktioner kan ikke fjernes, kun navngivne funktioner.',
          },
          { en: 'The event type must be uppercase.', da: 'Hændelsestypen skal skrives med store bogstaver.' },
        ],
        answer: 0,
        explanation: {
          en: 'A newly written arrow function is a different function; keep the original in a variable and pass the same reference to both calls.',
          da: 'En nytskrevet pilefunktion er en anden funktion; gem den oprindelige i en variabel og giv samme reference til begge kald.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'removal-needs-reference.v2',
      section: 'Removing listeners and options',
      prompt: {
        en: 'The code should stop the logging after `removeEventListener`, but clicks keep logging. Why?',
        da: 'Koden skal stoppe logningen efter `removeEventListener`, men klik bliver ved med at logge. Hvorfor?',
      },
      code: `button.addEventListener("click", () => {
    console.log("clicked");
});

button.removeEventListener("click", () => {
    console.log("clicked");
});`,
      options: [
        { en: 'The two arrow functions are different objects.', da: 'De to pilefunktioner er forskellige objekter.' },
        { en: 'removeEventListener must run before addEventListener.', da: 'removeEventListener skal køre før addEventListener.' },
        { en: 'Arrow functions cannot be removed.', da: 'Pilefunktioner kan ikke fjernes.' },
        { en: 'The event type must be uppercase.', da: 'Hændelsestypen skal skrives med store bogstaver.' },
      ],
      answer: 0,
      explanation: {
        en: 'Each arrow-function expression creates a new function object. `removeEventListener` only removes a listener when it receives the same function reference and capture setting that were used to add it. Store the handler in a variable and pass that variable to both calls.',
        da: 'Hvert pilefunktionsudtryk opretter et nyt funktionsobjekt. `removeEventListener` fjerner kun en lytter, når den får samme funktionsreference og capture-indstilling, som blev brugt til at tilføje den. Gem handleren i en variabel, og giv den samme variabel til begge kald.',
      },
    }),
    b.match({
      slug: 'option-effects',
      section: 'Removing listeners and options',
      prompt: {
        en: 'Match each option with its effect.',
        da: 'Match hver option med dens effekt.',
      },
      pairs: [
        [
          { code: '{ once: true }' },
          { en: 'The listener is removed after its first call', da: 'Lytteren fjernes efter sit første kald' },
        ],
        [
          { code: '{ passive: true }' },
          { en: 'Promises never to call preventDefault()', da: 'Går med til aldrig at kalde preventDefault()' },
        ],
        [
          { code: '{ capture: true }' },
          { en: 'The listener runs during the capture phase', da: 'Lytteren kører i capture-fasen' },
        ],
        [
          { code: 'An AbortSignal from AbortController' },
          { en: 'Removes a whole group of listeners when aborted', da: 'Fjerner en hel gruppe lyttere, når den afbrydes' },
        ],
      ],
      explanation: {
        en: '`once` removes the listener after the first call, `passive` promises no `preventDefault`, `capture` listens in the capture phase, and an aborted `AbortSignal` removes the group of listeners registered with it.',
        da: '`once` fjerner lytteren efter første kald, `passive` lover ingen `preventDefault`, `capture` lytter i capture-fasen, og et afbrudt `AbortSignal` fjerner gruppen af lyttere, der er registreret med det.',
      },
    }),
    b.single({
      slug: 'capture-must-match',
      section: 'Removing listeners and options',
      prompt: {
        en: 'A listener was added with button.addEventListener("click", greet, { capture: true }). Which removeEventListener call removes it?',
        da: 'En lytter blev tilføjet med button.addEventListener("click", greet, { capture: true }). Hvilket removeEventListener-kald fjerner den?',
      },
      options: [
        {
          en: 'button.removeEventListener("click", greet, { capture: true })',
          da: 'button.removeEventListener("click", greet, { capture: true })',
        },
        { en: 'button.removeEventListener("click", greet)', da: 'button.removeEventListener("click", greet)' },
        {
          en: 'button.removeEventListener("click", greet, { once: true })',
          da: 'button.removeEventListener("click", greet, { once: true })',
        },
        { en: 'button.removeEventListener(greet, "click")', da: 'button.removeEventListener(greet, "click")' },
      ],
      answer: 0,
      explanation: {
        en: 'Removal needs the same function reference and matching capture setting; without `{ capture: true }` nothing is removed. The boolean third argument `true` is the older spelling for the same capture setting.',
        da: 'Fjernelse kræver samme funktionsreference og matchende capture-indstilling; uden `{ capture: true }` fjernes intet. Det booleske tredje argument `true` er den ældre stavemåde for den samme capture-indstilling.',
      },
    }),
  ],
};
