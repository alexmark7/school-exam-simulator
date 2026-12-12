import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.16-debugging';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Console methods
    b.output({
      slug: 'string-concatenation-diagnosis',
      section: 'Console methods',
      code: 'const width = "5";\nconst height = 2;\nconsole.log(width + height);\nconsole.log(typeof width);',
      options: ['52\nstring', '7\nstring', '52\nnumber', 'NaN\nstring'],
      answer: 0,
      explanation: {
        en: 'The string on the left makes + concatenate, so the result is the text "52". typeof width confirms that width is a string, which points to the missing conversion.',
        da: 'Strengen til venstre får + til at sammenkæde, så resultatet er teksten "52". typeof width bekræfter, at width er en streng, hvilket peger på den manglende konvertering.',
      },
    }),
    b.multi({
      slug: 'console-methods-roles',
      section: 'Console methods',
      prompt: {
        en: 'Which statements about console methods are true? Select all that apply.',
        da: 'Hvilke udsagn om console-metoder er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'console.table() shows an array or object as a table.', da: 'console.table() viser et array eller objekt som en tabel.' },
        { en: 'console.warn() and console.error() are filtered separately from log output in many tools.', da: 'console.warn() og console.error() kan filtreres separat fra log-output i mange værktøjer.' },
        { en: 'A label such as console.log("Prices:", prices) helps identify which value is printed.', da: 'Et mærkat som console.log("Prices:", prices) hjælper med at se, hvilken værdi der udskrives.' },
        { en: 'console.log() pauses the program at that line.', da: 'console.log() pauserer programmet på den linje.' },
        { en: 'console.log() converts every value to JSON before showing it.', da: 'console.log() konverterer hver værdi til JSON, før den vises.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'console.table renders tabular data, warning and error messages have their own levels, and labels make output readable. Logging does not pause execution or serialise values to JSON.',
        da: 'console.table viser tabeldata, advarsler og fejl har deres egne niveauer, og mærkater gør output læsbart. Logning pauserer ikke programmet og serialiserer ikke værdier til JSON.',
      },
    }),
    b.single({
      slug: 'live-object-display',
      section: 'Console methods',
      prompt: {
        en: 'You log an object, change one of its properties, and then expand the logged entry. The value shown has changed. What is the practical lesson?',
        da: 'Du logger et objekt, ændrer en af dets egenskaber og udvider derefter den loggede post. Værdien, der vises, er ændret. Hvad er den praktiske lære?',
      },
      options: [
        { en: 'Developer tools may show the object as it is now, so log a specific property when the value at one moment matters.', da: 'Udviklerværktøjer kan vise objektet, som det er nu, så log en bestemt egenskab, når værdien på et bestemt tidspunkt er vigtig.' },
        { en: 'console.log always deep-copies objects at the moment of the call.', da: 'console.log laver altid en dyb kopi af objekter i kaldets øjeblik.' },
        { en: 'Objects cannot be logged until they are frozen with Object.freeze.', da: 'Objekter kan ikke logges, før de er frosset med Object.freeze.' },
        { en: 'The value shown is a random snapshot from the previous page load.', da: 'Værdien, der vises, er et tilfældigt snapshot fra den forrige sideindlæsning.' },
      ],
      answer: 0,
      explanation: {
        en: 'Some consoles read the properties when you expand the object, so you see later changes. To see the earlier value, log the property itself if it is a primitive, or log a suitable copy.',
        da: 'Nogle konsoller læser egenskaberne, når du folder objektet ud. Derfor ser du senere ændringer. Log selve egenskaben, hvis den har en primitiv værdi, eller log en passende kopi.',
      },
    }),

    // Breakpoints
    b.single({
      slug: 'conditional-breakpoint',
      section: 'Breakpoints',
      prompt: {
        en: 'A loop runs 10 000 times, and the bug appears only when quantity is negative. What is the most useful breakpoint?',
        da: 'En løkke kører 10 000 gange, og fejlen vises kun, når quantity er negativ. Hvilket breakpoint er mest nyttigt?',
      },
      options: [
        { en: 'A conditional breakpoint on the line that uses quantity, with the condition quantity < 0', da: 'Et betinget breakpoint på linjen, der bruger quantity, med betingelsen quantity < 0' },
        { en: 'An unconditional breakpoint on the first line of the loop, hit 10 000 times', da: 'Et ubetinget breakpoint på løkkens første linje, ramt 10 000 gange' },
        { en: 'A console.log after the loop instead of any breakpoint', da: 'En console.log efter løkken i stedet for noget breakpoint' },
        { en: 'A breakpoint on every function declaration in the file', da: 'Et breakpoint på hver funktionsdeklaration i filen' },
      ],
      answer: 0,
      explanation: {
        en: 'A conditional breakpoint pauses only when quantity < 0, so the debugger stops at the interesting iteration. An unconditional breakpoint would stop on every pass.',
        da: 'Et betinget breakpoint pauserer kun, når quantity < 0, så debuggeren stopper ved den interessante iteration. Et ubetinget breakpoint ville stoppe ved hver gennemløb.',
      },
    }),
    b.single({
      slug: 'debugger-statement',
      section: 'Breakpoints',
      prompt: {
        en: 'What does the debugger; statement do?',
        da: 'Hvad gør sætningen debugger;?',
      },
      options: [
        { en: 'It requests a pause when developer tools are available.', da: 'Den anmoder om en pause, når udviklerværktøjer er tilgængelige.' },
        { en: 'It prints the call stack to the console and continues.', da: 'Den udskriver kaldstakken til konsollen og fortsætter.' },
        { en: 'It throws a SyntaxError and stops the script permanently.', da: 'Den kaster en SyntaxError og stopper scriptet permanent.' },
        { en: 'It disables all later breakpoints in the file.', da: 'Den deaktiverer alle senere breakpoints i filen.' },
      ],
      answer: 0,
      explanation: {
        en: 'debugger; asks an active debugger to pause there, like a breakpoint set in the source. If no debugger is active, it has no effect.',
        da: 'debugger; beder en aktiv debugger om at pausere der, som et breakpoint sat i kilden. Hvis ingen debugger er aktiv, har den ingen effekt.',
      },
    }),
    b.single({
      slug: 'sources-panel-line',
      section: 'Breakpoints',
      prompt: {
        en: 'Where do you click to pause when execution reaches a line of a loaded script?',
        da: 'Hvor klikker du for at pausere, når kørslen når en linje i et indlæst script?',
      },
      options: [
        { en: 'On the line number in the Sources panel', da: 'På linjenummeret i Sources-panelet' },
        { en: 'On the first line of the HTML document only', da: 'Kun på den første linje i HTML-dokumentet' },
        { en: 'In the Network panel on the request URL', da: 'I Network-panelet på anmodningens URL' },
        { en: 'In the CSS styles pane on the selector', da: 'I CSS-stilpanelet på selectoren' },
      ],
      answer: 0,
      explanation: {
        en: 'The Sources panel shows the script, and clicking a line number sets a breakpoint on that line. Network and styles panels serve other debugging jobs.',
        da: 'Sources-panelet viser scriptet, og et klik på et linjenummer sætter et breakpoint på den linje. Network- og stilpanelerne tjener andre fejlfindingsopgaver.',
      },
    }),

    // Stepping and the call stack
    b.match({
      slug: 'stepping-actions',
      section: 'Stepping and the call stack',
      prompt: {
        en: 'Match each debugger action to what it does.',
        da: 'Match hver debugger-handling med det, den gør.',
      },
      pairs: [
        [{ en: 'Step over', da: 'Step over' }, { en: 'Runs the next statement without entering its function calls', da: 'Kører den næste sætning uden at gå ind i dens funktionskald' }],
        [{ en: 'Step into', da: 'Step into' }, { en: 'Enters the function called on the next statement', da: 'Går ind i funktionen, der kaldes i den næste sætning' }],
        [{ en: 'Step out', da: 'Step out' }, { en: 'Finishes the current function and returns to its caller', da: 'Afslutter den aktuelle funktion og vender tilbage til den funktion, der kaldte den' }],
        [{ en: 'Resume', da: 'Resume' }, { en: 'Continues until the next breakpoint or pause', da: 'Fortsætter indtil det næste breakpoint eller pause' }],
      ],
      explanation: {
        en: 'Step over treats a call as one step, step into goes inside it, step out returns to the caller, and resume runs on until the next pause.',
        da: 'Step over behandler et kald som ét skridt, step into går ind i det, step out vender tilbage til den funktion, der kaldte, og resume kører videre til den næste pause.',
      },
    }),
    b.single({
      slug: 'call-stack-frame-scope',
      section: 'Stepping and the call stack',
      prompt: {
        en: 'You are paused deep inside nested calls. How do you inspect the variables of the function that called the current one?',
        da: 'Kørslen er sat på pause dybt inde i indlejrede kald. Hvordan undersøger du variablerne i den funktion, der kaldte den aktuelle?',
      },
      options: [
        { en: 'Select the caller frame in the call stack and inspect its local scope.', da: 'Vælg den kaldende funktions frame i kaldstakken, og undersøg dens lokale scope.' },
        { en: 'Press Resume and read the console afterwards.', da: 'Tryk Resume og læs konsollen bagefter.' },
        { en: 'Select the top frame only; the others never show variables.', da: 'Vælg kun den øverste frame; de andre viser aldrig variabler.' },
        { en: 'Reload the page so the variables reset.', da: 'Genindlæs siden, så variablerne nulstilles.' },
      ],
      answer: 0,
      explanation: {
        en: 'The call stack lists the active calls. Selecting a frame shows the local scope of that function, so a caller frame reveals the values it passed or holds.',
        da: 'Kaldstakken viser de aktive kald. Når du vælger en frame, vises den funktions lokale scope, så en frame for den kaldende funktion afslører de værdier, den sendte med eller selv har.',
      },
    }),
    b.single({
      slug: 'watch-expressions',
      section: 'Stepping and the call stack',
      prompt: {
        en: 'What is a watch expression used for while stepping through code?',
        da: 'Hvad bruges et watch-udtryk til, mens du går gennem koden?',
      },
      options: [
        { en: 'To keep an expression and its value visible as you step.', da: 'At holde et udtryk og dets værdi synligt, mens du går videre.' },
        { en: 'To automatically rewrite the expression in the source file.', da: 'At omskrive udtrykket automatisk i kildefilen.' },
        { en: 'To run the expression only after the script finishes.', da: 'At køre udtrykket først, når scriptet er færdigt.' },
        { en: 'To block the debugger from pausing in that function.', da: 'At forhindre debuggeren i at pausere i den funktion.' },
      ],
      answer: 0,
      explanation: {
        en: 'A watch expression is evaluated and shown each time execution pauses, so you can follow a value across steps without editing the code.',
        da: 'Et watch-udtryk evalueres og vises, hver gang kørslen pauserer, så du kan følge en værdi gennem skridtene uden at ændre koden.',
      },
    }),
    b.single({
      slug: 'step-over-hides-helper',
      section: 'Stepping and the call stack',
      prompt: {
        en: 'You are paused on the line const total = calculate(10, 3); and want to inspect the local variables inside calculate. Which debugger action do you use?',
        da: 'Kørslen er sat på pause på linjen const total = calculate(10, 3); og vil undersøge de lokale variabler inde i calculate. Hvilken debugger-handling bruger du?',
      },
      code: 'const total = calculate(10, 3);',
      options: [
        { en: 'Step into', da: 'Step into' },
        { en: 'Step over', da: 'Step over' },
        { en: 'Step out', da: 'Step out' },
        { en: 'Resume', da: 'Resume' },
      ],
      answer: 0,
      explanation: {
        en: 'Step into enters the function called on the current line. Step over would run calculate as one statement, and step out is for leaving the current function.',
        da: 'Step into går ind i funktionen, der kaldes på den aktuelle linje. Step over ville køre calculate som én sætning, og step out bruges til at forlade den aktuelle funktion.',
      },
    }),

    // Error types and stack traces
    b.categorise({
      slug: 'error-type-causes',
      section: 'Error types and stack traces',
      prompt: {
        en: 'Assume JSON with a trailing comma is passed to JSON.parse(), and a misspelled function name is undeclared. Sort each situation into the error type it typically produces.',
        da: 'Antag, at JSON med et afsluttende komma sendes til JSON.parse(), og at et fejlstavet funktionsnavn ikke er deklareret. Sortér hver situation i den fejltype, den typisk giver.',
      },
      categories: [
        { en: 'SyntaxError', da: 'SyntaxError' },
        { en: 'ReferenceError', da: 'ReferenceError' },
        { en: 'TypeError', da: 'TypeError' },
      ],
      items: [
        [{ en: 'JSON with a trailing comma is parsed', da: 'JSON med et afsluttende komma parses' }, 0],
        [{ en: 'A name is read in its temporal dead zone', da: 'Et navn læses i sin temporale døde zone' }, 1],
        [{ en: 'A property is read from null', da: 'En egenskab læses fra null' }, 2],
        [{ en: 'A function name was misspelled in the call', da: 'Et funktionsnavn er stavet forkert i kaldet' }, 1],
        [{ en: 'A value that is not a function is called', da: 'En værdi, der ikke er en funktion, kaldes' }, 2],
      ],
      explanation: {
        en: 'Malformed code or JSON gives SyntaxError, an unavailable name gives ReferenceError, and an invalid operation on a value (calling a non-function, reading from null) gives TypeError.',
        da: 'Forkert kode eller JSON giver SyntaxError, et utilgængeligt navn giver ReferenceError, og en ugyldig handling på en værdi (kalde en ikke-funktion, læse fra null) giver TypeError.',
      },
    }),
    b.single({
      slug: 'stack-trace-first-frame',
      section: 'Error types and stack traces',
      prompt: {
        en: 'Read the stack trace. Where did the error start?',
        da: 'Læs stack tracen. Hvor startede fejlen?',
      },
      code: 'TypeError: Cannot read properties of null (reading "name")\n    at renderUser (user.js:14:20)\n    at load (app.js:8:3)\n    at main (app.js:2:1)',
      options: [
        { en: 'user.js, line 14, in renderUser', da: 'user.js, linje 14, i renderUser' },
        { en: 'app.js, line 2, in main', da: 'app.js, linje 2, i main' },
        { en: 'app.js, line 8, in load', da: 'app.js, linje 8, i load' },
        { en: 'The trace only shows the final caller', da: 'Tracen viser kun det sidste kald' },
      ],
      answer: 0,
      explanation: {
        en: 'The first frame is the failing operation. The frames below show how it was reached: main called load, which called renderUser.',
        da: 'Den første frame er den fejlende handling. Framene nedenunder viser, hvordan den blev nået: main kaldte load, som kaldte renderUser.',
      },
    }),
    b.single({
      slug: 'syntax-error-blocks-script',
      section: 'Error types and stack traces',
      prompt: {
        en: 'The JavaScript engine finds a syntax error while parsing the script source. What happens when the page loads the script?',
        da: 'JavaScript-motoren finder en syntaksfejl, når den fortolker scriptets kildekode. Hvad sker der, når siden indlæser scriptet?',
      },
      options: [
        { en: 'The script does not run at all, because it cannot be parsed.', da: 'Scriptet kører slet ikke, fordi det ikke kan parses.' },
        { en: 'Earlier functions run, and only the broken line is skipped.', da: 'Tidligere funktioner kører, og kun den fejlende linje springes over.' },
        { en: 'The syntax error becomes a warning in production.', da: 'Syntaksfejlen bliver en advarsel i produktion.' },
        { en: 'Only the function containing the error is skipped.', da: 'Kun funktionen med fejlen springes over.' },
      ],
      answer: 0,
      explanation: {
        en: 'The engine cannot finish parsing the script, so none of it runs. Other scripts may still run.',
        da: 'Motoren kan ikke fortolke hele scriptet, så ingen del af det kører. Andre scripts kan stadig køre.',
      },
    }),
    b.single({
      slug: 'range-error-stack',
      section: 'Error types and stack traces',
      prompt: {
        en: 'A recursive function in Chrome calls itself until it runs out of call stack space. Which error type does Chrome report?',
        da: 'En rekursiv funktion i Chrome kalder sig selv, indtil der ikke er mere plads på kaldstakken. Hvilken fejltype viser Chrome?',
      },
      options: [
        { en: 'RangeError', da: 'RangeError' },
        { en: 'SyntaxError', da: 'SyntaxError' },
        { en: 'ReferenceError', da: 'ReferenceError' },
        { en: 'JSONError', da: 'JSONError' },
      ],
      answer: 0,
      explanation: {
        en: 'Each nested call uses call stack space. When Chrome reaches its stack limit, it throws a RangeError.',
        da: 'Hvert indlejret kald bruger plads på kaldstakken. Når Chrome når grænsen for stakken, giver den en RangeError.',
      },
    }),

    // Throwing and catching errors
    b.output({
      slug: 'throw-catch-message',
      section: 'Throwing and catching errors',
      code: 'function divide(a, b) {\n  if (b === 0) throw new Error("Cannot divide by zero");\n  return a / b;\n}\ntry {\n  console.log(divide(10, 0));\n} catch (error) {\n  console.log(error.message);\n}',
      options: ['Cannot divide by zero', 'Infinity', 'Error: Cannot divide by zero', 'NaN'],
      answer: 0,
      explanation: {
        en: 'divide throws before returning, so the try stops and catch runs. error.message is just the message text, without the Error: prefix that a whole error object would show.',
        da: 'divide kaster, før den returnerer, så try stopper og catch kører. error.message er kun beskedteksten uden Error:-præfikset, som et helt fejlobjekt ville vise.',
      },
    }),
    b.single({
      slug: 'finally-runs-after-catch',
      section: 'Throwing and catching errors',
      prompt: {
        en: 'Which block runs for cleanup whether the try succeeds or throws?',
        da: 'Hvilken blok kører til oprydning, uanset om try lykkes eller kaster?',
      },
      options: [
        { en: 'finally', da: 'finally' },
        { en: 'catch', da: 'catch' },
        { en: 'throw', da: 'throw' },
        { en: 'Only code placed after the catch', da: 'Kun kode placeret efter catch' },
      ],
      answer: 0,
      explanation: {
        en: 'finally runs when execution leaves the try statement, whether the code succeeds, throws or returns early. catch runs only to handle an exception from try.',
        da: 'finally kører, når programmet forlader try-sætningen, uanset om koden lykkes, giver en fejl eller returnerer tidligt. catch kører kun for at håndtere en undtagelse fra try.',
      },
    }),
    b.bug({
      slug: 'swallowed-error',
      section: 'Throwing and catching errors',
      prompt: {
        en: 'When saving fails, nothing is shown and no detail is kept. Mark the line with the bug.',
        da: 'Når gemningen fejler, vises intet, og ingen detaljer bevares. Markér linjen med fejlen.',
      },
      code: 'try {\n  saveData();\n} catch (error) {}',
      line: 3,
      explanation: {
        en: 'The empty catch silently swallows the error, so the failure disappears. It should at least log or rethrow the error with its useful details.',
        da: 'Den tomme catch sluger fejlen i stilhed, så fejlen forsvinder. Den bør i det mindste logge eller kaste fejlen videre med sine nyttige detaljer.',
      },
    }),
    b.typed({
      slug: 'throw-with-message',
      section: 'Throwing and catching errors',
      prompt: {
        en: 'Write the statement that throws a new Error with the message "Invalid age" when age is negative.',
        da: 'Skriv sætningen, der kaster en ny Error med beskeden "Invalid age", når age er negativ.',
      },
      code: 'function validateAge(age) {\n  if (age < 0) {\n    {{answer}}\n  }\n  return age;\n}',
      expected: 'throw new Error("Invalid age");',
      alternatives: ['throw new Error(\'Invalid age\');', 'throw new Error("Invalid age")'],
      codeCheck:
        'function validateAge(age) {\n  if (age < 0) {\n    {{answer}}\n  }\n  return age;\n}\nif (validateAge(0) !== 0) throw new Error("zero rejected");\nif (validateAge(12) !== 12) throw new Error("valid age rejected");\ntry {\n  validateAge(-1);\n  throw new Error("negative age accepted");\n} catch (error) {\n  if (error.message !== "Invalid age") throw new Error("wrong message");\n}',
      explanation: {
        en: 'throw new Error(message) creates and throws the error at once. The guard runs before the return, so negative values never reach it.',
        da: 'throw new Error(message) opretter og kaster fejlen på én gang. Kontrollen kører før return, så negative værdier aldrig når den.',
      },
    }),

    // Asynchronous errors
    b.single({
      slug: 'json-parse-inside-try',
      section: 'Asynchronous errors',
      prompt: {
        en: 'In loadData, why should await response.json() sit inside the try block?',
        da: 'Hvorfor bør await response.json() ligge inde i try-blokken i loadData?',
      },
      code: 'async function loadData() {\n  try {\n    const response = await fetch("/data.json");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    return await response.json();\n  } catch (error) {\n    console.error("Could not load data:", error);\n    throw error;\n  }\n}',
      options: [
        { en: 'Parsing can reject, and the surrounding catch can then handle that failure too.', da: 'Parsing kan afvises, og den omgivende catch kan så også håndtere den fejl.' },
        { en: 'json() is synchronous, so it must always be awaited before fetch returns.', da: 'json() er synkron, så den skal altid afventes, før fetch returnerer.' },
        { en: 'Outside the try, await would stop working and return a promise object.', da: 'Uden for try ville await holde op med at virke og returnere et promise-objekt.' },
        { en: 'The try block makes the network request run faster.', da: 'Try-blokken får netværksanmodningen til at køre hurtigere.' },
      ],
      answer: 0,
      explanation: {
        en: 'response.json() returns a promise that can reject when the body is not valid JSON. Awaiting it inside try lets the same catch report the parse failure.',
        da: 'response.json() returnerer et løfte, der kan afvises, når svarindholdet ikke er gyldig JSON. At afvente det inde i try lader den samme catch rapportere parsefejlen.',
      },
    }),
    b.single({
      slug: 'timer-callback-not-caught',
      section: 'Asynchronous errors',
      prompt: {
        en: 'What happens here?',
        da: 'Hvad sker der her?',
      },
      code: 'try {\n  setTimeout(() => {\n    throw new Error("late failure");\n  }, 100);\n} catch (error) {\n  console.log("caught", error.message);\n}',
      options: [
        { en: 'The catch does not run; the error is thrown later from the timer callback.', da: 'Catch kører ikke; fejlen kastes senere fra timer-callbacken.' },
        { en: 'The catch logs caught late failure when the timer fires.', da: 'Catch logger caught late failure, når timeren udløses.' },
        { en: 'The error is silently ignored because timers cannot throw.', da: 'Fejlen ignoreres i stilhed, fordi timere ikke kan kaste.' },
        { en: 'The error becomes a rejected promise that the catch handles.', da: 'Fejlen bliver et afvist løfte, som catch håndterer.' },
      ],
      answer: 0,
      explanation: {
        en: 'The synchronous try has finished before the callback runs. An error thrown later in the timer is not caught by a surrounding try; handle it inside the callback.',
        da: 'Den synkrone try er afsluttet, før callbacken kører. En fejl, der kastes senere i timeren, fanges ikke af en omgivende try; håndter den inde i callbacken.',
      },
    }),
    b.single({
      slug: 'async-rethrows-to-caller',
      section: 'Asynchronous errors',
      prompt: {
        en: 'loadData catches an error, logs it, and then executes throw error. What must a caller of loadData do?',
        da: 'loadData fanger en fejl, logger den og udfører derefter throw error. Hvad skal den funktion, der kalder loadData, gøre?',
      },
      options: [
        { en: 'Handle the rejected promise, for example with try/catch around await or .catch().', da: 'Håndtere det afviste løfte, for eksempel med try/catch omkring await eller .catch().' },
        { en: 'Nothing; the error was already logged and is now handled.', da: 'Intet; fejlen er allerede logget og er nu håndteret.' },
        { en: 'Call loadData synchronously so the error can be caught by a plain try.', da: 'Kalde loadData synkront, så fejlen kan fanges af en almindelig try.' },
        { en: 'Reload the page, because the error cannot be observed in code.', da: 'Genindlæse siden, fordi fejlen ikke kan observeres i kode.' },
      ],
      answer: 0,
      explanation: {
        en: 'An async function returns a promise. Rethrowing rejects that promise, so the caller must await it inside try/catch or attach .catch(); logging alone does not handle it.',
        da: 'En async-funktion returnerer et løfte. At kaste videre afviser løftet, så den funktion, der kalder loadData, skal afvente det i try/catch eller tilknytte .catch(); logning alene håndterer det ikke.',
      },
    }),
    b.bug({
      slug: 'missing-response-ok',
      section: 'Asynchronous errors',
      prompt: {
        en: 'The function should throw an HTTP error for a 500 response. Instead, it tries to read the error response as if it were a successful result. Mark the line with the bug.',
        da: 'Funktionen skal give en HTTP-fejl ved et 500-svar. I stedet forsøger den at læse fejlsvaret som et vellykket resultat. Markér linjen med fejlen.',
      },
      code: 'async function loadUser() {\n  const response = await fetch("/api/user");\n  if (response.ok) throw new Error(`HTTP ${response.status}`);\n  const data = await response.json();\n  return data.name;\n}',
      line: 3,
      explanation: {
        en: 'The condition is inverted: response.ok is true on success, so this line throws there and lets a 500 response through. It must be if (!response.ok).',
        da: 'Betingelsen er vendt om: response.ok er true ved succes, så linjen kaster der og lader et 500-svar slippe igennem. Den skal være if (!response.ok).',
      },
    }),

    // Network responses
    b.single({
      slug: 'network-panel-purpose',
      section: 'Network responses',
      prompt: {
        en: 'The page shows stale data. Which Network panel detail best helps separate a failed request from a wrong field in a successful response?',
        da: 'Siden viser forældede data. Hvilken detalje i Network-panelet hjælper bedst med at skelne en mislykket anmodning fra et forkert felt i et vellykket svar?',
      },
      options: [
        { en: 'The status code and the response body', da: 'Statuskoden og svarindholdet' },
        { en: 'The CSS selector of the element', da: 'Elementets CSS-selektor' },
        { en: 'The number of breakpoints in Sources', da: 'Antallet af breakpoints i Sources' },
        { en: 'The console log level filter', da: 'Konsollens logniveau-filter' },
      ],
      answer: 0,
      explanation: {
        en: 'The Network panel shows the request URL, status, headers and body. A 200 with an unexpected body points to a field or parsing problem; a 404 or 500 points to the request itself.',
        da: 'Network-panelet viser anmodningens URL, status, svarheadere og svarindhold. Et 200 med et uventet svarindhold peger på et felt- eller parseproblem; et 404 eller 500 peger på selve anmodningen.',
      },
    }),
    b.matrix({
      slug: 'fetch-status-facts',
      section: 'Network responses',
      prompt: {
        en: 'Is each statement about fetch and HTTP errors true or false?',
        da: 'Er hvert udsagn om fetch og HTTP-fejl sandt eller falsk?',
      },
      rows: [
        [{ en: 'fetch() rejects automatically when the response has status 404.', da: 'fetch() afviser automatisk, når svaret har status 404.' }, 1],
        [{ en: 'response.ok is true for status codes in the 200 range.', da: '`response.ok` er `true` for statuskoder fra 200 til 299.' }, 0],
        [{ en: 'The Network panel can show the response body of a request.', da: 'Network-panelet kan vise svarindholdet for en anmodning.' }, 0],
        [{ en: 'A malformed JSON body is the same problem as a 500 status.', da: 'Et ugyldigt JSON-svarindhold er det samme problem som en 500-status.' }, 1],
      ],
      explanation: {
        en: '`fetch()` still returns a response for an HTTP error status. `response.ok` is true only for 200 through 299. Use the Network panel to inspect the status and body when the request or JSON parsing fails.',
        da: '`fetch()` leverer også et svar ved en HTTP-fejlstatus. `response.ok` er kun `true` for statuskoder fra 200 til 299. Brug Network-panelet til at se statuskoden og svarets indhold, hvis anmodningen eller fortolkningen af JSON mislykkes.',
      },
    }),
    b.single({
      slug: 'status-versus-parse',
      section: 'Network responses',
      prompt: {
        en: 'The Network panel shows status 200, but response.json() rejects. What is the most likely explanation?',
        da: 'Network-panelet viser status 200, men response.json() afvises. Hvad er den mest sandsynlige forklaring?',
      },
      options: [
        { en: 'The response body is not valid JSON, even though the request succeeded.', da: 'Svarindholdet er ikke gyldig JSON, selv om anmodningen lykkedes.' },
        { en: 'A 200 status always means the body is valid JSON.', da: 'En 200-status betyder altid, at svarindholdet er gyldig JSON.' },
        { en: 'fetch rejects every response that is not HTML.', da: 'fetch afviser hvert svar, der ikke er HTML.' },
        { en: 'The server did not send any headers.', da: 'Serveren sendte ingen headers.' },
      ],
      answer: 0,
      explanation: {
        en: 'Status 200 does not guarantee valid JSON. For example, an HTML page in the response body makes response.json() reject with a syntax error.',
        da: 'Status 200 garanterer ikke gyldig JSON. Hvis svaret f.eks. indeholder en HTML-side, afviser response.json() sit promise med en syntaksfejl.',
      },
    }),
    b.annotate({
      slug: 'label-debug-parts',
      section: 'Network responses',
      prompt: {
        en: 'This code is inside an async function. Label each marked part.',
        da: 'Koden står inde i en async-funktion. Sæt den rigtige forklaring på hver markeret del.',
      },
      code: 'try {\n  const response = await fetch("/data.json");\n  if (!response.ok) throw new Error(`HTTP ${response.status}`);\n  return await response.json();\n} catch (error) {\n  console.error("Could not load data:", error);\n}',
      targets: [
        { text: 'response.ok', label: 'status check' },
        { text: 'response.json()', label: 'body parse' },
        { text: 'console.error("Could not load data:", error)', label: 'error report' },
      ],
      annotations: [
        { en: 'Handles HTTP error statuses that fetch does not reject', da: 'Håndterer HTTP-fejlstatusser, som fetch ikke afviser' },
        { en: 'Reads the body and can reject on invalid JSON', da: 'Læser svarindholdet og kan afvises ved ugyldig JSON' },
        { en: 'Reports the failure with its details', da: 'Rapporterer fejlen med sine detaljer' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'response.ok guards the HTTP status, response.json() parses the body asynchronously, and console.error records the failure instead of hiding it.',
        da: 'response.ok kontrollerer HTTP-statusen, response.json() parser svarindholdet asynkront, og console.error registrerer fejlen i stedet for at skjule den.',
      },
    }),
  ],
};
