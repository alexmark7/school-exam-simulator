import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.25-storage-api';
const b = poolBuilder('web1', noteId, ['web1.json']);

const fakeStorage = (seed: [string, string][] = []) =>
  `const saved = new Map(${JSON.stringify(seed)});\n`
  + 'globalThis.localStorage = {\n'
  + '  setItem: (key, value) => { saved.set(key, String(value)); },\n'
  + '  getItem: (key) => (saved.has(key) ? saved.get(key) : null),\n'
  + '  removeItem: (key) => { saved.delete(key); },\n'
  + '};';

export const pool: NotePool = {
  noteId,
  questions: [
    // Local and session storage
    b.single({
      slug: 'choose-storage-object',
      section: 'Local and session storage',
      prompt: {
        en: 'You are building the notes app from class. The chosen theme should still apply next time the app is opened. Which object do you save it in?',
        da: 'Du bygger notes-appen fra undervisningen. Det valgte tema skal stadig gælde, næste gang appen åbnes. I hvilket objekt gemmer du det?',
      },
      options: [
        { en: 'localStorage', da: 'localStorage' },
        { en: 'sessionStorage', da: 'sessionStorage' },
        { en: 'window.name', da: 'window.name' },
        { en: 'A variable in the script', da: 'En variabel i scriptet' },
      ],
      answer: 0,
      explanation: {
        en: 'localStorage keeps values on the origin between visits, so the theme is remembered. sessionStorage ends with the tab’s session, and an ordinary variable disappears on reload.',
        da: 'localStorage gemmer værdier på origin på tværs af besøg, så temaet huskes. sessionStorage slutter med fanens session, og en almindelig variabel forsvinder ved genindlæsning.',
      },
    }),
    b.matrix({
      slug: 'storage-lifetime',
      section: 'Local and session storage',
      prompt: {
        en: 'Is each statement about the two storage areas true or false?',
        da: 'Er hvert udsagn om de to storage-områder sandt eller falsk?',
      },
      rows: [
        [{ en: 'Data in localStorage survives a page reload.', da: 'Data i localStorage overlever en genindlæsning af siden.' }, 0],
        [{ en: 'sessionStorage data normally ends with the tab’s page session.', da: 'sessionStorage-data slutter normalt med fanens session.' }, 0],
        [{ en: 'Tabs on the same origin normally share the same localStorage area.', da: 'Faner på samme origin deler normalt det samme localStorage-område.' }, 0],
        [{ en: 'Each tab has its own separate sessionStorage area.', da: 'Hver fane har sit eget adskilte sessionStorage-område.' }, 0],
        [{ en: 'An origin includes the path of the URL.', da: 'En origin indeholder URL’ens sti.' }, 1],
      ],
      explanation: {
        en: 'localStorage lives on the origin and survives reloads; sessionStorage is kept per tab and normally ends with the tab’s page session. An origin is scheme, host and port — the path is not part of it.',
        da: 'localStorage lever på origin og overlever genindlæsning; sessionStorage holdes pr. fane og slutter normalt med fanens session. En origin er skema, vært og port — stien er ikke en del af den.',
      },
    }),
    {
      ...b.single({
        slug: 'origin-path-does-not-count',
        section: 'Local and session storage',
        prompt: {
          en: 'Page A is at https://notes.example.com/app/index.html and page B at https://notes.example.com/admin/index.html. Page A runs localStorage.setItem("notes:theme", "dark"). What can page B read?',
          da: 'Side A ligger på https://notes.example.com/app/index.html og side B på https://notes.example.com/admin/index.html. Side A udfører localStorage.setItem("notes:theme", "dark"). Hvad kan side B læse?',
        },
        options: [
          {
            en: 'It reads "dark", because both pages have the same origin — the path does not count.',
            da: 'Den læser "dark", fordi begge sider har samme origin — stien tæller ikke.',
          },
          {
            en: 'Nothing, because different directories are different origins.',
            da: 'Intet, fordi forskellige mapper er forskellige origins.',
          },
          {
            en: 'Nothing, because only the page that wrote a key may read it.',
            da: 'Intet, fordi kun den side, der skrev en nøgle, må læse den.',
          },
          {
            en: '"dark", but only while both pages are open in the same tab.',
            da: '"dark", men kun mens begge sider er åbne i samme fane.',
          },
        ],
        answer: 0,
        explanation: {
          en: 'An origin is scheme, host and effective port, so pages with the same scheme, host, and effective port share the storage area; paths do not count. That is also why descriptive or namespaced keys are a good idea.',
          da: 'En origin er skema, vært og effektiv port, så sider med samme skema, vært og effektive port deler storage-området; stier tæller ikke. Det er derfor også en god idé med beskrivende eller navnerumsopdelte nøgler.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'origin-path-does-not-count.v2',
      section: 'Local and session storage',
      prompt: {
        en: 'Page A is at `https://notes.example.com/app/index.html` and page B at `https://notes.example.com/admin/index.html`. Page A runs `localStorage.setItem("notes:theme", "dark")`. What can page B read from localStorage?',
        da: 'Side A ligger på `https://notes.example.com/app/index.html` og side B på `https://notes.example.com/admin/index.html`. Side A udfører `localStorage.setItem("notes:theme", "dark")`. Hvad kan side B læse fra localStorage?',
      },
      options: [
        { en: 'It reads "dark".', da: 'Den læser "dark".' },
        { en: 'It reads nothing because the directories differ.', da: 'Den læser intet, fordi mapperne er forskellige.' },
        { en: 'It reads nothing because only the writer can read it.', da: 'Den læser intet, fordi kun skribenten kan læse den.' },
        { en: 'It reads "dark" only while both pages are in the same tab.', da: 'Den læser "dark" kun, mens begge sider er i samme fane.' },
      ],
      answer: 0,
      explanation: {
        en: 'An origin is scheme, host and effective port, so both pages share the storage area; the path does not count. A namespaced key such as `notes:theme` still helps avoid collisions with other apps on the same origin.',
        da: 'En origin er skema, vært og effektiv port, så begge sider deler storage-området; stien tæller ikke. En navnerumsopdelt nøgle som `notes:theme` hjælper stadig med at undgå kollisioner med andre apps på samme origin.',
      },
    }),
    {
      ...b.categorise({
        slug: 'typical-use',
        section: 'Local and session storage',
        prompt: {
          en: 'Sort each task into the storage area that fits it.',
          da: 'Sortér hver opgave i det storage-område, der passer til den.',
        },
        categories: [
          { en: 'localStorage', da: 'localStorage' },
          { en: 'sessionStorage', da: 'sessionStorage' },
        ],
        items: [
          [{ en: 'Remember the chosen language between visits', da: 'Husk det valgte sprog på tværs af besøg' }, 0],
          [{ en: 'Store the dark/light theme across visits', da: 'Gem det mørke/lyse tema på tværs af besøg' }, 0],
          [{ en: 'Keep a draft of a comment while the tab is open', da: 'Behold en kommentarklade, mens fanen er åben' }, 1],
          [
            { en: 'A temporary form draft that should disappear when the tab closes', da: 'Et midlertidigt udkast i en formular, der skal forsvinde, når fanen lukkes' },
            1,
          ],
        ],
        explanation: {
          en: 'Preferences that should normally remain between visits belong in localStorage; data tied to one tab’s page session belongs in sessionStorage.',
          da: 'Præferencer, der normalt skal bestå på tværs af besøg, hører hjemme i localStorage; data bundet til den enkelte fanes session hører hjemme i sessionStorage.',
        },
      }),
      retired: true,
    },
    b.categorise({
      slug: 'typical-use.v2',
      section: 'Local and session storage',
      prompt: {
        en: 'The notes app stores four pieces of state. Sort each task into the storage area that fits it.',
        da: 'Notes-appen gemmer fire stykker tilstand. Sortér hver opgave i det storage-område, der passer til den.',
      },
      categories: [
        { en: 'localStorage', da: 'localStorage' },
        { en: 'sessionStorage', da: 'sessionStorage' },
      ],
      items: [
        [{ en: 'Remember the chosen theme between visits', da: 'Husk det valgte tema på tværs af besøg' }, 0],
        [{ en: 'Remember the chosen interface language between visits', da: 'Husk det valgte grænsefladesprog på tværs af besøg' }, 0],
        [{ en: 'Keep an unsent comment draft while the tab is open', da: 'Behold en ikke-sendt kommentarklade, mens fanen er åben' }, 1],
        [{ en: 'Keep a one-time table filter for the current tab session', da: 'Behold et engangsfilter til tabellen i den aktuelle fanesession' }, 1],
      ],
      explanation: {
        en: 'Preferences that should survive future visits belong in localStorage. Drafts and one-time view state tied to the current tab session belong in sessionStorage.',
        da: 'Præferencer, der skal overleve fremtidige besøg, hører hjemme i localStorage. Kladder og midlertidig visningstilstand bundet til den aktuelle fanesession hører hjemme i sessionStorage.',
      },
    }),
    b.output({
      slug: 'set-get-remove',
      section: 'Storage methods',
      code: 'localStorage.setItem("notes:theme", "dark");\nconsole.log(localStorage.getItem("notes:theme"));\n\nlocalStorage.removeItem("notes:theme");\nconsole.log(localStorage.getItem("notes:theme"));',
      run: `${fakeStorage()}\nlocalStorage.setItem("notes:theme", "dark");\nconsole.log(localStorage.getItem("notes:theme"));\n\nlocalStorage.removeItem("notes:theme");\nconsole.log(localStorage.getItem("notes:theme"));`,
      options: ['dark\nnull', 'dark\ndark', 'null\nnull', 'dark\nundefined'],
      answer: 0,
      explanation: {
        en: 'setItem stores "dark", so the first log prints it. removeItem deletes the key, and a missing key reads as the value null.',
        da: 'setItem gemmer "dark", så den første log udskriver den. removeItem sletter nøglen, og en manglende nøgle læses som værdien null.',
      },
    }),
    b.typed({
      slug: 'remove-the-draft',
      section: 'Storage methods',
      prompt: {
        en: 'The draft was saved, and now it must be removed again. Write the statement that deletes the "notes:draft" key from sessionStorage.',
        da: 'Kladden er gemt, og nu skal den fjernes igen. Skriv sætningen, der sletter nøglen "notes:draft" fra sessionStorage.',
      },
      code: 'sessionStorage.setItem("notes:draft", "Hello");\n{{answer}}',
      expected: 'sessionStorage.removeItem("notes:draft");',
      alternatives: [
        'sessionStorage.removeItem("notes:draft")',
        "sessionStorage.removeItem('notes:draft');",
        "sessionStorage.removeItem('notes:draft')",
      ],
      codeCheck:
        'const saved = new Map([["notes:theme", "dark"]]);\n'
        + 'globalThis.sessionStorage = {\n'
        + '  setItem: (key, value) => { saved.set(key, String(value)); },\n'
        + '  getItem: (key) => (saved.has(key) ? saved.get(key) : null),\n'
        + '  removeItem: (key) => { saved.delete(key); },\n'
        + '};\n'
        + 'sessionStorage.setItem("notes:draft", "Hello");\n'
        + '{{answer}}\n'
        + 'if (sessionStorage.getItem("notes:draft") !== null) throw new Error("draft is still there");\n'
        + 'if (sessionStorage.getItem("notes:theme") !== "dark") throw new Error("other entries must survive");',
      explanation: {
        en: 'removeItem deletes exactly the given key and leaves the other entries alone. Afterwards getItem returns null for the deleted key.',
        da: 'removeItem sletter præcis den angivne nøgle og lader de andre lagerposter stå. Bagefter returnerer getItem null for den slettede nøgle.',
      },
    }),
    b.single({
      slug: 'missing-key-is-null',
      section: 'Storage methods',
      prompt: {
        en: 'The key "notes:search" was never saved. What is draft?',
        da: 'Nøglen "notes:search" er aldrig blevet gemt. Hvad er draft?',
      },
      code: 'sessionStorage.setItem("notes:draft", "Hello");\nconst draft = sessionStorage.getItem("notes:search");',
      options: [
        { en: 'The value null', da: 'Værdien null' },
        { en: 'The string "null"', da: 'Strengen "null"' },
        { en: 'undefined', da: 'undefined' },
        { en: 'An empty string', da: 'En tom streng' },
      ],
      answer: 0,
      explanation: {
        en: 'getItem returns the stored string, or the value null when the key is missing. It never returns undefined or an empty string for a missing key.',
        da: 'getItem returnerer den gemte streng eller værdien null, når nøglen mangler. Den returnerer aldrig undefined eller en tom streng for en manglende nøgle.',
      },
    }),
    b.multi({
      slug: 'clear-length-key',
      section: 'Storage methods',
      prompt: {
        en: 'Which statements about the storage methods are true? Select all that apply.',
        da: 'Hvilke udsagn om storage-metoderne er sande? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'clear() removes every entry in the area, including entries your page did not create.',
          da: 'clear() fjerner alle lagerposter i området, også lagerposter din side ikke har oprettet.',
        },
        { en: 'length counts all keys in that storage area.', da: 'length tæller alle nøgler i det storage-område.' },
        {
          en: 'key(index) returns a key, or null when the index is out of range.',
          da: 'key(index) returnerer en nøgle eller null, når indekset er uden for området.',
        },
        {
          en: 'clear() only removes entries the current page created.',
          da: 'clear() fjerner kun lagerposter, som den aktuelle side har oprettet.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`clear()` empties the whole area, so it also deletes other pages’ entries on the same origin. `length` counts every key in the area, and `key(index)` returns the key at that index or `null` when the index is out of range. Remove individual keys when that is the intended scope.',
        da: '`clear()` tømmer hele området, så den sletter også andre siders lagerposter på samme origin. `length` tæller alle nøgler i området, og `key(index)` returnerer nøglen på det indeks eller `null`, når indekset er uden for området. Fjern enkelte nøgler, når det er det tilsigtede omfang.',
      },
    }),

    // Numbers and booleans
    b.output({
      slug: 'numbers-are-strings',
      section: 'Numbers and booleans',
      code: 'localStorage.setItem("notes:fontSize", 18);\nlocalStorage.setItem("notes:muted", false);\n\nconst rawSize = localStorage.getItem("notes:fontSize");\nconst size = rawSize === null ? 16 : Number(rawSize);\nconst muted = localStorage.getItem("notes:muted") === "true";\n\nconsole.log(typeof rawSize);\nconsole.log(size + 2);\nconsole.log(muted);',
      run: `${fakeStorage()}\nlocalStorage.setItem("notes:fontSize", 18);\nlocalStorage.setItem("notes:muted", false);\n\nconst rawSize = localStorage.getItem("notes:fontSize");\nconst size = rawSize === null ? 16 : Number(rawSize);\nconst muted = localStorage.getItem("notes:muted") === "true";\n\nconsole.log(typeof rawSize);\nconsole.log(size + 2);\nconsole.log(muted);`,
      options: ['string\n20\nfalse', 'number\n20\nfalse', 'string\n18\nfalse', 'string\n20\ntrue'],
      answer: 0,
      explanation: {
        en: 'setItem converts every value to a string, so rawSize is the string "18" and typeof says string. Reading converts with Number, and the boolean is decoded by comparing with the string "true".',
        da: 'setItem konverterer alle værdier til strenge, så rawSize er strengen "18", og typeof siger string. Ved læsning konverteres med Number, og den booleske værdi afkodes ved at sammenligne med strengen "true".',
      },
    }),
    b.typed({
      slug: 'decode-boolean',
      section: 'Numbers and booleans',
      prompt: {
        en: 'Complete the line so muted is true only when the stored value is the string "true", and false otherwise — also when the key is missing.',
        da: 'Udfyld linjen, så muted kun er true, når den gemte værdi er strengen "true", og ellers false — også når nøglen mangler.',
      },
      code: 'const raw = localStorage.getItem("notes:muted");\nconst muted = {{answer}};\nconsole.log(muted);',
      expected: 'raw === "true"',
      alternatives: ["raw === 'true'"],
      codeCheck:
        `${fakeStorage()}\n`
        + 'function readMuted() {\n'
        + '  const raw = localStorage.getItem("notes:muted");\n'
        + '  return {{answer}};\n'
        + '}\n'
        + 'saved.set("notes:muted", "true");\n'
        + 'if (readMuted() !== true) throw new Error(`stored "true" gave ${readMuted()}`);\n'
        + 'saved.set("notes:muted", "false");\n'
        + 'if (readMuted() !== false) throw new Error(`stored "false" gave ${readMuted()}`);\n'
        + 'saved.delete("notes:muted");\n'
        + 'if (readMuted() !== false) throw new Error(`missing key gave ${readMuted()}`);',
      explanation: {
        en: 'The stored value is the string "true" or "false", so compare the string directly. Boolean(raw) would make "false" truthy, and a missing key must decode to false, not to an error.',
        da: 'Den gemte værdi er strengen "true" eller "false", så sammenlign direkte med strengen. Boolean(raw) ville gøre "false" truthy, og en manglende nøgle skal afkodes til false, ikke give en fejl.',
      },
    }),
    b.single({
      slug: 'boolean-string-is-truthy',
      section: 'Numbers and booleans',
      prompt: {
        en: 'The stored value is the string "false". What is muted?',
        da: 'Den gemte værdi er strengen "false". Hvad er muted?',
      },
      code: 'localStorage.setItem("notes:muted", false);\nconst muted = Boolean(localStorage.getItem("notes:muted"));',
      options: [
        { en: 'true — the string "false" is truthy', da: 'true — strengen "false" er truthy' },
        { en: 'false — Boolean reads the value as false', da: 'false — Boolean læser værdien som false' },
        { en: 'false — setItem removed the value', da: 'false — setItem fjernede værdien' },
        { en: 'null — getItem could not find the value', da: 'null — getItem kunne ikke finde værdien' },
      ],
      answer: 0,
      explanation: {
        en: 'setItem converted false to the string "false", and any non-empty string is truthy, so Boolean gives true. Decode a stored boolean with a comparison such as raw === "true" instead.',
        da: 'setItem konverterede false til strengen "false", og enhver ikke-tom streng er truthy, så Boolean giver true. Afkod en gemt boolesk værdi med en sammenligning som raw === "true" i stedet.',
      },
    }),

    // Objects and arrays
    b.output({
      slug: 'object-round-trip',
      section: 'Objects and arrays',
      code: 'const settings = { theme: "dark", fontSize: 18 };\nlocalStorage.setItem("notes:settings", JSON.stringify(settings));\n\nconst raw = localStorage.getItem("notes:settings");\nconst loaded = raw === null ? null : JSON.parse(raw);\nconsole.log(loaded?.theme);',
      run: `${fakeStorage()}\nconst settings = { theme: "dark", fontSize: 18 };\nlocalStorage.setItem("notes:settings", JSON.stringify(settings));\n\nconst raw = localStorage.getItem("notes:settings");\nconst loaded = raw === null ? null : JSON.parse(raw);\nconsole.log(loaded?.theme);`,
      options: ['dark', '[object Object]', 'undefined', 'null'],
      answer: 0,
      explanation: {
        en: 'The object is saved as JSON text and parsed back into an object, so loaded?.theme is "dark". The conditional checks raw for null before parsing, and the optional chain handles a nullish loaded.',
        da: 'Objektet gemmes som JSON-tekst og parses tilbage til et objekt, så loaded?.theme er "dark". Betingelsen kontrollerer raw for null, før den parser, og den valgfri kæde håndterer en nullish loaded.',
      },
    }),
    b.single({
      slug: 'direct-object-becomes-string',
      section: 'Objects and arrays',
      prompt: {
        en: 'What does localStorage.getItem("notes:settings") return afterwards?',
        da: 'Hvad returnerer localStorage.getItem("notes:settings") bagefter?',
      },
      code: 'const settings = { theme: "dark", fontSize: 18 };\nlocalStorage.setItem("notes:settings", settings);',
      options: [
        { en: 'The string "[object Object]"', da: 'Strengen "[object Object]"' },
        { en: 'The object’s JSON text', da: 'Objektets JSON-tekst' },
        { en: 'undefined, because objects cannot be stored', da: 'undefined, fordi objekter ikke kan gemmes' },
        { en: 'A live reference to the settings object', da: 'En levende reference til settings-objektet' },
      ],
      answer: 0,
      explanation: {
        en: 'setItem stringifies its value, and an ordinary object becomes "[object Object]". Wrap the value in JSON.stringify to store real data.',
        da: 'setItem laver sin værdi om til en streng, og et almindeligt objekt bliver til "[object Object]". Brug JSON.stringify om værdien for at gemme rigtige data.',
      },
    }),
    b.typed({
      slug: 'stringify-when-saving',
      section: 'Objects and arrays',
      prompt: {
        en: 'Write the statement that saves the settings object as JSON text under the key "notes:settings".',
        da: 'Skriv sætningen, der gemmer settings-objektet som JSON-tekst under nøglen "notes:settings".',
      },
      code: 'const settings = { theme: "dark", fontSize: 18 };\n{{answer}}',
      expected: 'localStorage.setItem("notes:settings", JSON.stringify(settings));',
      alternatives: [
        'localStorage.setItem("notes:settings", JSON.stringify(settings))',
        "localStorage.setItem('notes:settings', JSON.stringify(settings));",
        "localStorage.setItem('notes:settings', JSON.stringify(settings))",
      ],
      codeCheck:
        `${fakeStorage()}\n`
        + 'const settings = { theme: "dark", fontSize: 18 };\n'
        + '{{answer}}\n'
        + 'const stored = localStorage.getItem("notes:settings");\n'
        + 'if (stored !== \'{"theme":"dark","fontSize":18}\') throw new Error(`stored: ${stored}`);',
      explanation: {
        en: 'JSON.stringify turns the object into JSON text, which setItem can store. Saving the object directly would store "[object Object]" instead.',
        da: 'JSON.stringify laver objektet om til JSON-tekst, som setItem kan gemme. Gemte man objektet direkte, blev der gemt "[object Object]" i stedet.',
      },
    }),
    b.bug({
      slug: 'name-crashes-when-missing',
      section: 'Objects and arrays',
      prompt: {
        en: 'loadName() must return the saved user’s name, or null when nothing is saved yet. On the very first visit it crashes instead. Mark the line with the bug.',
        da: 'loadName() skal returnere den gemte brugers navn eller null, når der endnu ikke er gemt noget. Ved det allerførste besøg går den ned i stedet. Markér linjen med fejlen.',
      },
      code: 'function loadName() {\n    const raw = localStorage.getItem("notes:user");\n    const loaded = JSON.parse(raw);\n    return loaded.name;\n}',
      line: 4,
      explanation: {
        en: 'When nothing is saved, `raw` is `null` and `JSON.parse(null)` is `null`, so `loaded.name` throws. Line 4 must handle the missing value, for example `return loaded === null ? null : loaded.name;`',
        da: 'Når der ikke er gemt noget, er `raw` `null`, og `JSON.parse(null)` er `null`, så `loaded.name` kaster en fejl. Linje 4 skal håndtere den manglende værdi, for eksempel `return loaded === null ? null : loaded.name;`',
      },
    }),

    // Unavailable or invalid storage
    b.typed({
      slug: 'catch-write-failure',
      section: 'Unavailable or invalid storage',
      prompt: {
        en: 'A browser policy can make the write fail. Complete the catch block so saveTheme reports failure with false.',
        da: 'En browser-politik kan få skrivningen til at mislykkes. Udfyld catch-blokken, så saveTheme rapporterer fejl med false.',
      },
      code: 'function saveTheme(theme) {\n    try {\n        localStorage.setItem("notes:theme", theme);\n        return true;\n    } catch {\n{{answer}}\n    }\n}',
      expected: 'return false;',
      alternatives: ['return false'],
      codeCheck:
        'const blocked = {\n'
        + '  setItem: () => { throw new Error("access blocked"); },\n'
        + '  getItem: () => null,\n'
        + '};\n'
        + 'const working = {\n'
        + '  setItem: () => {},\n'
        + '  getItem: () => null,\n'
        + '};\n'
        + 'function saveTheme(theme) {\n'
        + '    try {\n'
        + '        localStorage.setItem("notes:theme", theme);\n'
        + '        return true;\n'
        + '    } catch {\n'
        + '{{answer}}\n'
        + '    }\n'
        + '}\n'
        + 'globalThis.localStorage = blocked;\n'
        + 'if (saveTheme("dark") !== false) throw new Error("blocked storage must give false");\n'
        + 'globalThis.localStorage = working;\n'
        + 'if (saveTheme("dark") !== true) throw new Error("working storage must give true");',
      explanation: {
        en: 'When setItem throws — for example because access is blocked — the catch block runs and returns false, while a working store returns true.',
        da: 'Når setItem kaster en fejl — for eksempel fordi adgangen er blokeret — kører catch-blokken og returnerer false, mens et fungerende lager returnerer true.',
      },
    }),
    b.single({
      slug: 'read-needs-a-fallback',
      section: 'Unavailable or invalid storage',
      prompt: {
        en: 'On some school computers the browser blocks storage access entirely. loadDraft() reads the last draft from localStorage when the page opens. What should loadDraft() do?',
        da: 'På nogle skolecomputere blokerer browseren adgangen til storage helt. loadDraft() læser den seneste kladdetekst fra localStorage, når siden åbner. Hvad bør loadDraft() gøre?',
      },
      options: [
        { en: 'Catch the error and open with an empty draft.', da: 'Fange fejlen og åbne med en tom kladdetekst.' },
        { en: 'Let the error stop the page, so the problem is visible.', da: 'Lade fejlen stoppe siden, så problemet bliver synligt.' },
        { en: 'Catch the error and show a draft that was never saved.', da: 'Fange fejlen og vise en kladdetekst, der aldrig blev gemt.' },
        { en: 'Read the draft from sessionStorage instead, which never fails.', da: 'Læse kladdeteksten fra sessionStorage i stedet, som aldrig fejler.' },
      ],
      answer: 0,
      explanation: {
        en: 'Access can fail because of policy or storage limits, so reads need error handling too. Catching and falling back to an empty draft keeps the app working; persistence is optional.',
        da: 'Adgang kan fejle på grund af politik eller lagringsgrænser, så også læsning skal have fejlhåndtering. At fange fejlen og falde tilbage på en tom kladdetekst holder appen kørende; det er i orden, at gemningen ikke lykkes.',
      },
    }),
    b.single({
      slug: 'large-data-indexeddb',
      section: 'Unavailable or invalid storage',
      prompt: {
        en: 'The notes app must cache a 40 MB sound library offline. Which storage fits best?',
        da: 'Notes-appen skal cache et lydbibliotek på 40 MB offline. Hvilket lager passer bedst?',
      },
      options: [
        { en: 'IndexedDB', da: 'IndexedDB' },
        { en: 'localStorage', da: 'localStorage' },
        { en: 'sessionStorage', da: 'sessionStorage' },
        { en: 'Two localStorage keys, split in half', da: 'To localStorage-nøgler, delt i to' },
      ],
      answer: 0,
      explanation: {
        en: 'Web Storage is synchronous and intended for small amounts of data. Large data sets are better suited to an asynchronous storage API such as IndexedDB.',
        da: 'Web Storage er synkront og beregnet til små mængder data. Store datamængder passer bedre til en asynkron storage-API som IndexedDB.',
      },
    }),
    b.matrix({
      slug: 'failure-facts',
      section: 'Unavailable or invalid storage',
      prompt: {
        en: 'A notes app writes a large draft, storage is blocked on a school computer, and the user opens the app in a private window. Is each statement about storage failures true or false?',
        da: 'En notes-app skriver et stort udkast, storage er blokeret på en skolecomputer, og brugeren åbner appen i et privat vindue. Er hvert udsagn om storage-fejl sandt eller falsk?',
      },
      rows: [
        [{ en: 'A write can fail when it would exceed the storage quota.', da: 'En skrivning kan fejle, når den ville overskride kvoten.' }, 0],
        [
          { en: 'Reading from localStorage can throw when the browser blocks storage access.', da: 'Læsning fra localStorage kan kaste en fejl, når browseren blokerer adgang til storage.' },
          0,
        ],
        [{ en: 'Web Storage is asynchronous, so saving never delays the page.', da: 'Web Storage er asynkront, så gemning forsinker aldrig siden.' }, 1],
        [
          { en: 'Private browsing can shorten how long saved data survives.', da: 'Privat browsing kan forkorte, hvor længe gemte data overlever.' },
          0,
        ],
      ],
      explanation: {
        en: 'Storage access and writes can fail, and the API is synchronous. Persistence is also limited by private browsing and user cleanup.',
        da: 'Adgang til storage og skrivninger kan fejle, og API’et er synkront. Vedvarende gemning begrænses også af privat browsing og brugerens oprydning.',
      },
    }),
    b.multi({
      slug: 'defensive-advice',
      section: 'Unavailable or invalid storage',
      prompt: {
        en: 'The app treats saved settings as optional data. Which pieces of advice should you follow? Select all that apply.',
        da: 'Appen behandler gemte indstillinger som valgfrie data. Hvilke råd bør du følge? Vælg alle, der passer.',
      },
      options: [
        { en: 'Handle errors both when reading and when writing.', da: 'Håndtér fejl både ved læsning og ved skrivning.' },
        {
          en: 'Check a loaded value’s type and allowed range before using it.',
          da: 'Kontrollér en indlæst værdis type og tilladte interval, før du bruger den.',
        },
        { en: 'Assume everything saved yesterday is still there today.', da: 'Antag, at alt, der blev gemt i går, stadig er der i dag.' },
        { en: 'Keep large data in an asynchronous store such as IndexedDB.', da: 'Hold store datamængder i et asynkront lager som IndexedDB.' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Persistence can fail or disappear, and loaded values are untrusted input that must be validated. Web Storage itself stays for small values; large data belongs in IndexedDB.',
        da: 'Gemning kan fejle eller forsvinde, og indlæste værdier er upålideligt input, der skal valideres. Web Storage selv bruges til små værdier; store datamængder hører hjemme i IndexedDB.',
      },
    }),

    // The `storage` event
    {
      ...b.single({
        slug: 'event-fires-elsewhere',
        section: 'The `storage` event',
        prompt: {
          en: 'Tabs A and B share localStorage at https://notes.example.com. Both have a storage listener. The stored notes:theme is "light". Tab A calls localStorage.setItem("notes:theme", "dark"). Where does the listener run?',
          da: 'Fane A og B deler localStorage på https://notes.example.com. Begge har en storage-lytter. Den gemte værdi for notes:theme er "light". Fane A kalder localStorage.setItem("notes:theme", "dark"). Hvor kører lytteren?',
        },
        options: [
          {
            en: 'Only in tab B — the event fires in the other documents sharing the changed area.',
            da: 'Kun i fane B — hændelsen udløses i de andre dokumenter, der deler det ændrede område.',
          },
          { en: 'Only in tab A — the page that made the change.', da: 'Kun i fane A — siden, der lavede ændringen.' },
          { en: 'In both tabs at the same time.', da: 'I begge faner på samme tid.' },
          { en: 'In neither tab, because localStorage changes do not fire events.', da: 'I ingen af fanerne, fordi localStorage-ændringer ikke udløser hændelser.' },
        ],
        answer: 0,
        explanation: {
          en: 'The storage event fires in other documents sharing the changed area, never in the document making the change.',
          da: 'Storage-hændelsen udløses i de andre dokumenter, der deler det ændrede område, aldrig i det dokument, der laver ændringen.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'event-fires-elsewhere.v2',
      section: 'The `storage` event',
      prompt: {
        en: 'Tabs A and B share localStorage at https://notes.example.com. Both have a storage listener. The stored notes:theme is "light". Tab A calls localStorage.setItem("notes:theme", "dark"). In which tab does the storage listener run?',
        da: 'Fane A og B deler localStorage på https://notes.example.com. Begge har en storage-lytter. Den gemte værdi for notes:theme er "light". Fane A kalder localStorage.setItem("notes:theme", "dark"). I hvilken fane kører storage-lytteren?',
      },
      options: [
        { en: 'Only in tab B.', da: 'Kun i fane B.' },
        { en: 'Only in tab A.', da: 'Kun i fane A.' },
        { en: 'In both tabs.', da: 'I begge faner.' },
        { en: 'In neither tab.', da: 'I ingen af fanerne.' },
      ],
      answer: 0,
      explanation: {
        en: 'The `storage` event fires in the other documents that share the changed area, not in the document that made the change. Tab B receives it; tab A does not.',
        da: '`storage`-hændelsen udløses i de andre dokumenter, der deler det ændrede område, ikke i det dokument, der lavede ændringen. Fane B modtager den; fane A gør ikke.',
      },
    }),
    b.match({
      slug: 'event-properties',
      section: 'The `storage` event',
      prompt: {
        en: 'In a "storage" listener, match each property to what it tells you.',
        da: 'I en "storage"-lytter, match hver egenskab med, hvad den fortæller dig.',
      },
      pairs: [
        [{ code: 'event.key' }, { en: 'The storage key that changed', da: 'Storage-nøglen, der blev ændret' }],
        [{ code: 'event.newValue' }, { en: 'The value after the change', da: 'Værdien efter ændringen' }],
        [{ code: 'event.oldValue' }, { en: 'The value before the change', da: 'Værdien før ændringen' }],
      ],
      explanation: {
        en: 'key names the storage entry that changed and is null for clear(). newValue is the new string, or null when the entry was removed or storage was cleared. oldValue is the previous string, or null when the entry is new.',
        da: 'key navngiver den ændrede lagerpost og er null ved clear(). newValue er den nye streng eller null, når lagerposten blev fjernet eller storage blev tømt. oldValue er den forrige streng eller null, når lagerposten er ny.',
      },
    }),

    // Visibility and security
    b.multi({
      slug: 'never-store-secrets',
      section: 'Visibility and security',
      prompt: {
        en: 'Which data must never be saved in Web Storage? Select all that apply.',
        da: 'Hvilke data må aldrig gemmes i Web Storage? Vælg alle, der passer.',
      },
      options: [
        { en: 'Passwords', da: 'Adgangskoder' },
        { en: 'Private API keys', da: 'Private API-nøgler' },
        { en: 'The chosen interface language', da: 'Det valgte grænsefladesprog' },
        { en: 'Session tokens', da: 'Session-tokens' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Scripts on the same page can read the stored values, and the developer tools can inspect and edit them. Secrets do not belong there; preferences such as the chosen language are fine.',
        da: 'Scripts på samme side kan læse de gemte værdier, og udviklerværktøjerne kan se og redigere dem. Hemmeligheder hører ikke hjemme der; præferencer som det valgte sprog er i orden.',
      },
    }),
    {
      ...b.single({
        slug: 'why-not-passwords',
        section: 'Visibility and security',
        prompt: {
          en: 'A classmate suggests saving the user’s password in localStorage so the login form can fill it in again. Why is that a bad idea?',
          da: 'En medstuderende foreslår at gemme brugerens adgangskode i localStorage, så login-formularen kan udfylde den igen. Hvorfor er det en dårlig idé?',
        },
        options: [
          {
            en: 'Any script on the same page can read the value, and the developer tools can show and edit the stored entries.',
            da: 'Ethvert script på samme side kan læse værdien, og udviklerværktøjerne kan vise og redigere de gemte lagerposter.',
          },
          {
            en: 'Browsers encrypt localStorage with the user’s password, so it is safe.',
            da: 'Browsere krypterer localStorage med brugerens adgangskode, så det er sikkert.',
          },
          {
            en: 'localStorage is deleted when the page reloads, so the password would be lost.',
            da: 'localStorage slettes, når siden genindlæses, så adgangskoden ville gå tabt.',
          },
          {
            en: 'Only the exact statement that wrote the key can read it again.',
            da: 'Kun den præcise sætning, der skrev nøglen, kan læse den igen.',
          },
        ],
        answer: 0,
        explanation: {
          en: 'Web Storage gives no protection against other scripts on the page or against someone inspecting the entries, so secrets must not be stored there.',
          da: 'Web Storage giver ingen beskyttelse over for andre scripts på siden eller for en, der kigger på lagerposterne, så hemmeligheder må ikke gemmes der.',
        },
      }),
      retired: true,
    },
    b.single({
      slug: 'why-not-passwords.v2',
      section: 'Visibility and security',
      prompt: {
        en: 'A classmate suggests saving the user’s password in localStorage so the login form can fill it in again. What is the main security problem?',
        da: 'En medstuderende foreslår at gemme brugerens adgangskode i localStorage, så login-formularen kan udfylde den igen. Hvad er det største sikkerhedsproblem?',
      },
      options: [
        { en: 'Any script on the page can read it.', da: 'Ethvert script på siden kan læse den.' },
        { en: 'Browsers encrypt localStorage with the password.', da: 'Browsere krypterer localStorage med adgangskoden.' },
        { en: 'localStorage is deleted on reload.', da: 'localStorage slettes ved genindlæsning.' },
        { en: 'Only the writing statement can read it.', da: 'Kun den skrivende sætning kan læse den.' },
      ],
      answer: 0,
      explanation: {
        en: 'Scripts on the same page can read Web Storage, and the developer tools can inspect and edit the entries. A password stored there is exposed to any injected or third-party script; the browser’s password manager is the appropriate tool.',
        da: 'Scripts på samme side kan læse Web Storage, og udviklerværktøjerne kan inspicere og redigere lagerposterne. En adgangskode, der gemmes der, er udsat for ethvert injiceret eller tredjeparts-script; browserens adgangskodehåndtering er det rette værktøj.',
      },
    }),
    b.single({
      slug: 'inspect-in-devtools',
      section: 'Visibility and security',
      prompt: {
        en: 'You want to see and edit the entries the app has saved. Where in the browser developer tools do you look?',
        da: 'Du vil se og redigere de lagerposter, appen har gemt. Hvor i browserens udviklerværktøjer kigger du?',
      },
      options: [
        { en: 'The Application (Storage) panel', da: 'Panelet Application (Storage)' },
        { en: 'The Network panel', da: 'Panelet Network' },
        { en: 'The Performance panel', da: 'Panelet Performance' },
        { en: 'The Lighthouse panel', da: 'Panelet Lighthouse' },
      ],
      answer: 0,
      explanation: {
        en: 'The Application/Storage panel shows the stored entries and lets you edit them; the other panels cover network traffic, performance and audits.',
        da: 'Panelet Application (Storage) viser de gemte lagerposter og lader dig redigere dem; de andre paneler dækker netværkstrafik, ydelse og revisioner.',
      },
    }),
  ],
};
