import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const retire = (question: Question): Question => ({ ...question, retired: true });

const noteId = 'web.js.18-dates';
const b = poolBuilder('web1', noteId, ['web1.js-dates-regex-timers']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Creating dates
    b.output({
      slug: 'epoch-iso',
      section: 'Creating dates',
      code: 'const epoch = new Date(0);\nconsole.log(epoch.toISOString());',
      options: ['1970-01-01T00:00:00.000Z', '1970-01-01T01:00:00.000Z', '2026-11-09T00:00:00.000Z', '0'],
      answer: 0,
      explanation: {
        en: '`new Date(0)` is the epoch, `0` milliseconds after 1 January 1970 at `00:00:00` UTC, and `toISOString()` prints it in UTC.',
        da: '`new Date(0)` er epoken, `0` millisekunder efter 1. januar 1970 kl. `00:00:00` UTC, og `toISOString()` udskriver den i UTC.',
      },
    }),
    b.single({
      slug: 'local-constructor-month',
      section: 'Creating dates',
      prompt: {
        en: 'The multi-argument constructor is called as shown. Which instant do the arguments describe?',
        da: 'Konstruktøren med flere argumenter kaldes som vist. Hvilket tidspunkt beskriver argumenterne?',
      },
      code: 'const date = new Date(2026, 10, 9, 12, 30);',
      options: [
        { en: '9 November 2026 at 12:30 in the local time zone', da: '9. november 2026 kl. 12:30 i den lokale tidszone' },
        { en: '9 October 2026 at 12:30 in the local time zone', da: '9. oktober 2026 kl. 12:30 i den lokale tidszone' },
        { en: '9 November 2026 at 12:30 UTC', da: '9. november 2026 kl. 12:30 UTC' },
        { en: 'Nothing, because month 10 does not exist', da: 'Intet, fordi måned 10 ikke findes' },
      ],
      answer: 0,
      explanation: {
        en: 'The multi-argument constructor uses local time, and months count from `0`, so `10` is November. `Date.UTC()` would use UTC instead.',
        da: 'Konstruktøren med flere argumenter bruger lokal tid, og måneder tælles fra `0`, så `10` er november. `Date.UTC()` ville i stedet bruge UTC.',
      },
    }),
    b.typed({
      slug: 'utc-constructor',
      section: 'Creating dates',
      prompt: {
        en: 'Complete the expression that gives the timestamp for 9 November 2026 at 12:30 UTC. Use `Date.UTC` with months counted from `0`.',
        da: 'Fuldfør udtrykket, der giver tidsstemplet for 9. november 2026 kl. 12:30 UTC. Brug `Date.UTC` med måneder talt fra `0`.',
      },
      code: 'const timestamp = {{answer}};\nconst date = new Date(timestamp);',
      expected: 'Date.UTC(2026, 10, 9, 12, 30)',
      alternatives: ['Date.UTC(2026, 10, 9, 12, 30, 0, 0)'],
      codeCheck:
        'const timestamp = {{answer}};\nconst date = new Date(timestamp);\nif (date.toISOString() !== "2026-11-09T12:30:00.000Z") throw new Error("wrong instant");\nif (date.getUTCMonth() !== 10 || date.getUTCDate() !== 9) throw new Error("wrong month or day");\nif (date.getUTCHours() !== 12 || date.getUTCMinutes() !== 30) throw new Error("wrong time");',
      explanation: {
        en: '`Date.UTC()` counts months from `0`, so November is `10`, and returns a timestamp for 12:30 UTC. The local constructor would shift the instant by the machine’s offset.',
        da: '`Date.UTC()` tæller måneder fra `0`, så november er `10`, og returnerer et tidsstempel for 12:30 UTC. Den lokale konstruktør ville flytte tidspunktet med maskinens offset.',
      },
    }),

    // Parsing strings
    b.output({
      slug: 'offset-normalizes-to-utc',
      section: 'Parsing strings',
      code: 'const date = new Date("2026-11-09T13:30:00+01:00");\nconsole.log(date.toISOString());',
      options: [
        '2026-11-09T12:30:00.000Z',
        '2026-11-09T13:30:00.000Z',
        '2026-11-09T14:30:00.000Z',
        'Invalid Date',
      ],
      answer: 0,
      explanation: {
        en: '`+01:00` means the written clock time is one hour ahead of UTC. Subtract an hour: `13:30` at `+01:00` is `12:30Z`.',
        da: '`+01:00` betyder, at det skrevne klokkeslæt er en time foran UTC. Træk en time fra: `13:30` ved `+01:00` er `12:30Z`.',
      },
    }),
    b.output({
      slug: 'date-only-is-utc',
      section: 'Parsing strings',
      code: 'const date = new Date("2026-11-09");\nconsole.log(date.toISOString());',
      options: [
        '2026-11-09T00:00:00.000Z',
        '2026-11-08T23:00:00.000Z',
        '2026-11-09T12:00:00.000Z',
        'Invalid Date',
      ],
      answer: 0,
      explanation: {
        en: 'A date-only ISO string is interpreted as UTC, so it becomes midnight at the start of 9 November UTC.',
        da: 'En ISO-streng med kun dato fortolkes som UTC, så den bliver midnat ved starten af 9. november UTC.',
      },
    }),
    b.single({
      slug: 'no-offset-is-local',
      section: 'Parsing strings',
      prompt: {
        en: 'The string has no time-zone offset. How is it interpreted?',
        da: 'Strengen har intet tidszone-offset. Hvordan fortolkes den?',
      },
      code: 'const date = new Date("2026-11-09T12:30:00");',
      options: [
        { en: 'As 12:30 local time', da: 'Som 12:30 lokal tid' },
        { en: 'As 12:30 UTC', da: 'Som 12:30 UTC' },
        { en: 'As invalid, because an offset is required', da: 'Som ugyldig, fordi et offset er påkrævet' },
        { en: 'As midnight UTC at the start of that date', da: 'Som midnat UTC ved starten af den dato' },
      ],
      answer: 0,
      explanation: {
        en: 'A date-time string without an offset is interpreted as local time. Add Z or an explicit offset when the instant must be unambiguous.',
        da: 'En dato-tid-streng uden offset fortolkes som lokal tid. Tilføj Z eller et eksplicit offset, når tidspunktet skal være entydigt.',
      },
    }),
    b.output({
      slug: 'invalid-date-time',
      section: 'Parsing strings',
      code: 'const date = new Date("not a date");\nconsole.log(date.getTime());',
      options: ['NaN', '0', 'Invalid Date', 'undefined'],
      answer: 0,
      explanation: {
        en: 'An unparseable string produces an invalid `Date`, and `getTime()` then returns `NaN`. `Number.isNaN(date.getTime())` can be used to detect it.',
        da: 'En streng, der ikke kan fortolkes som en dato, giver en ugyldig `Date`, og `getTime()` returnerer derefter `NaN`. `Number.isNaN(date.getTime())` kan bruges til at opdage det.',
      },
    }),

    // Getters and setters
    retire(b.matrix({
      slug: 'getter-ranges',
      section: 'Getters and setters',
      prompt: {
        en: 'For a valid Date, is each statement about its getters true or false?',
        da: 'Er hvert udsagn om metoderne på et gyldigt Date-objekt sandt eller falsk?',
      },
      rows: [
        [{ en: 'getMonth() returns 0 for January.', da: 'getMonth() returnerer 0 for januar.' }, 0],
        [{ en: 'getDate() returns the day of the month from 1 to 31.', da: 'getDate() returnerer dag i måneden fra 1 til 31.' }, 0],
        [{ en: 'getDay() returns 0 for Sunday.', da: 'getDay() returnerer 0 for søndag.' }, 0],
        [{ en: 'getHours() returns a value from 0 to 23.', da: 'getHours() returnerer en værdi fra 0 til 23.' }, 0],
        [{ en: 'getMonth() returns 1 for January.', da: 'getMonth() returnerer 1 for januar.' }, 1],
      ],
      explanation: {
        en: 'Months and weekdays count from 0, while the day of the month and hours start at 1 and 0 respectively. January is month 0, not 1.',
        da: 'Måneder og ugedage tælles fra 0, mens dag i måneden og timer starter på henholdsvis 1 og 0. Januar er måned 0, ikke 1.',
      },
    })),
    b.output({
      slug: 'utc-getter-trace',
      section: 'Getters and setters',
      prompt: {
        en: 'Give the four logged values in order.',
        da: 'Giv de fire loggede værdier i rækkefølge.',
      },
      code: 'const date = new Date("2026-11-09T12:30:00Z");\nconsole.log(date.getUTCMonth());\nconsole.log(date.getUTCDate());\nconsole.log(date.getUTCDay());\nconsole.log(date.getUTCHours());',
      options: ['10\n9\n1\n12', '11\n9\n1\n12', '10\n9\n0\n12', '10\n8\n1\n13'],
      answer: 0,
      explanation: {
        en: '9 November 2026 is a Monday. `getUTCMonth()` is `0`-based, so November is `10`; `getUTCDate()` is `9`; `getUTCDay()` is `1` for Monday (`0` is Sunday); `getUTCHours()` is `12`.',
        da: '9. november 2026 er en mandag. `getUTCMonth()` tæller fra `0`, så november er `10`; `getUTCDate()` er `9`; `getUTCDay()` er `1` for mandag (`0` er søndag); `getUTCHours()` er `12`.',
      },
    }),
    b.output({
      slug: 'setutcdate-rollover',
      section: 'Getters and setters',
      code: 'const date = new Date("2026-11-30T12:00:00Z");\ndate.setUTCDate(date.getUTCDate() + 1);\nconsole.log(date.toISOString());',
      options: [
        '2026-12-01T12:00:00.000Z',
        '2026-11-31T12:00:00.000Z',
        '2026-11-30T12:00:00.000Z',
        'Invalid Date',
      ],
      answer: 0,
      explanation: {
        en: 'The setter normalizes the overflowing day into the next month, so 30 November plus one day becomes 1 December at the same time.',
        da: 'Sætteren normaliserer den overskridende dag til den næste måned, så 30. november plus én dag bliver 1. december på samme tidspunkt.',
      },
    }),
    b.output({
      slug: 'setter-normalizes-month',
      section: 'Getters and setters',
      code: 'const date = new Date("2026-01-15T00:00:00Z");\ndate.setUTCMonth(12);\nconsole.log(date.toISOString());',
      options: [
        '2027-01-15T00:00:00.000Z',
        '2026-12-15T00:00:00.000Z',
        'Invalid Date',
        '2026-02-15T00:00:00.000Z',
      ],
      answer: 0,
      explanation: {
        en: 'Month `12` is one past December, so the setter normalizes it to January of the following year. This is arithmetic, not validation of user input.',
        da: 'Måned `12` er én efter december, så sætteren normaliserer den til januar året efter. Det er aritmetik, ikke validering af brugerinput.',
      },
    }),

    // Timestamps and elapsed time
    b.output({
      slug: 'elapsed-hours',
      section: 'Timestamps and elapsed time',
      code: 'const start = new Date("2026-11-09T08:15:00Z");\nconst end = new Date("2026-11-09T11:45:00Z");\nconst hours = (end.getTime() - start.getTime()) / 3_600_000;\nconsole.log(hours);',
      options: ['3.5', '3.25', '4.5', '210'],
      answer: 0,
      explanation: {
        en: '`getTime()` gives milliseconds, and dividing the difference by `3,600,000` converts it to hours. The difference is three and a half hours.',
        da: '`getTime()` giver millisekunder, og forskellen divideret med `3.600.000` omregnes til timer. Forskellen er tre og en halv time.',
      },
    }),
    b.single({
      slug: 'monotonic-clock',
      section: 'Timestamps and elapsed time',
      prompt: {
        en: 'A stopwatch measures how long an animation takes, and the system clock may be adjusted during the measurement. Which clock should it use?',
        da: 'Et stopur måler, hvor lang tid en animation tager, og systemets klokkeslæt kan blive justeret under målingen. Hvilket ur skal det bruge?',
      },
      options: [
        { en: 'performance.now()', da: 'performance.now()' },
        { en: 'Date.now()', da: 'Date.now()' },
        { en: 'new Date().getTime()', da: 'new Date().getTime()' },
        { en: 'Date.UTC()', da: 'Date.UTC()' },
      ],
      answer: 0,
      explanation: {
        en: '`performance.now()` is monotonic and suited to short durations. `Date` timestamps follow the wall clock, so a clock adjustment could make the measurement wrong.',
        da: '`performance.now()` er monoton og velegnet til korte varigheder. `Date`-tidsstempler følger systemets klokkeslæt, så en justering af uret kan gøre målingen forkert.',
      },
    }),
    b.typed({
      slug: 'date-now',
      section: 'Timestamps and elapsed time',
      prompt: {
        en: 'Complete the statement so started holds the current time as milliseconds since the epoch. Write one expression.',
        da: 'Fuldfør sætningen, så started indeholder det aktuelle tidspunkt som millisekunder siden epoken. Skriv ét udtryk.',
      },
      code: 'const started = {{answer}};',
      expected: 'Date.now()',
      alternatives: ['new Date().getTime()', 'new Date().valueOf()'],
      codeCheck:
        'const started = {{answer}};\nif (typeof started !== "number") throw new Error("not a number");\nif (!Number.isFinite(started)) throw new Error("not finite");\nif (Math.abs(started - Date.now()) > 60000) throw new Error("not the current time");',
      explanation: {
        en: '`Date.now()` returns the current timestamp directly. `new Date().getTime()` gives the same kind of number, but it creates an object first.',
        da: '`Date.now()` returnerer det aktuelle tidsstempel direkte. `new Date().getTime()` giver samme slags tal, men opretter først et objekt.',
      },
    }),

    // Calendar days and daylight saving
    b.single({
      slug: 'dst-milliseconds',
      section: 'Calendar days and daylight saving',
      prompt: {
        en: 'When you add 86,400,000 milliseconds to a Date’s timestamp around a daylight-saving transition, what is guaranteed?',
        da: 'Når du lægger 86.400.000 millisekunder til et Date-tidsstempel omkring et skift til eller fra sommertid, hvad er så garanteret?',
      },
      options: [
        {
          en: 'Exactly 24 hours later in absolute time, but not necessarily the same local clock time',
          da: 'Præcis 24 timer senere i absolut tid, men ikke nødvendigvis samme lokale klokkeslæt',
        },
        { en: 'The same local clock time on the next calendar day', da: 'Samme lokale klokkeslæt på den næste kalenderdag' },
        { en: 'Exactly 23 hours later, because a day is shorter', da: 'Præcis 23 timer senere, fordi et døgn er kortere' },
        { en: 'An invalid Date, because the transition blocks arithmetic', da: 'En ugyldig Date, fordi overgangen blokerer aritmetik' },
      ],
      answer: 0,
      explanation: {
        en: 'A fixed number of milliseconds advances absolute time. A daylight-saving day can be 23 or 25 hours long, so the local clock time may shift.',
        da: 'Et fast antal millisekunder flytter den absolutte tid. Et sommertidsdøgn kan være 23 eller 25 timer langt, så det lokale klokkeslæt kan ændre sig.',
      },
    }),
    b.typed({
      slug: 'next-local-day',
      section: 'Calendar days and daylight saving',
      prompt: {
        en: 'Complete the statement that moves `date` to the same local clock time on the following local calendar day, when that time exists on the target day. `date` is a `Date` object.',
        da: 'Fuldfør sætningen, der flytter `date` til samme lokale klokkeslæt på den næste lokale kalenderdag, når klokkeslættet findes den dag. `date` er et `Date`-objekt.',
      },
      code: '{{answer}}\nconsole.log(date.toISOString());',
      expected: 'date.setDate(date.getDate() + 1);',
      alternatives: ['date.setDate(date.getDate() + 1)', 'date.setDate(1 + date.getDate());'],
      codeCheck:
        'const date = new Date(2026, 0, 31, 12, 0);\n{{answer}}\nif (date.getFullYear() !== 2026 || date.getMonth() !== 1 || date.getDate() !== 1) throw new Error("not the next calendar day");\nif (date.getHours() !== 12 || date.getMinutes() !== 0) throw new Error("local clock time changed");',
      explanation: {
        en: '`date.setDate(date.getDate() + 1)` advances by a local calendar day, including month ends and daylight-saving transitions. If the target local time is skipped or ambiguous, JavaScript normalizes it according to `Date`’s local-time rules. Adding `86,400,000` milliseconds adds exactly 24 hours instead.',
        da: '`date.setDate(date.getDate() + 1)` går én lokal kalenderdag frem, også over månedsskift og sommertidsovergange. Hvis det lokale klokkeslæt springes over eller er tvetydigt, normaliserer JavaScript det efter `Date`-objektets regler for lokal tid. At lægge `86.400.000` millisekunder til giver i stedet præcis 24 timer.',
      },
    }),
    b.bug({
      slug: 'add-one-day-bug',
      section: 'Calendar days and daylight saving',
      prompt: {
        en: 'addOneDay should return the same local clock time on the following calendar day. It can be one hour off around daylight-saving transitions. Mark the line with the bug.',
        da: 'addOneDay skal returnere samme lokale klokkeslæt på den næste kalenderdag. Omkring overgangen til eller fra sommertid kan klokkeslættet afvige med en time. Markér linjen med fejlen.',
      },
      code: 'function addOneDay(date) {\n    return new Date(date.getTime() + 86_400_000);\n}',
      line: 2,
      explanation: {
        en: 'Line 2 adds exactly 24 hours. A local calendar day can be 23 or 25 hours around a daylight-saving transition. If `addOneDay` should return a new `Date` without changing its argument, clone the date, call `setDate(date.getDate() + 1)` on the clone, and return the clone. A skipped or ambiguous target time is still normalized by JavaScript.',
        da: 'Linje 2 lægger præcis 24 timer til. Et lokalt døgn kan være 23 eller 25 timer omkring en sommertidsovergang. Hvis `addOneDay` skal returnere en ny `Date` uden at ændre sit argument, klon datoen, kald `setDate(date.getDate() + 1)` på klonen, og returnér klonen. JavaScript normaliserer stadig et klokkeslæt, der springes over eller er tvetydigt.',
      },
    }),
    b.match({
      slug: 'local-and-utc-operations',
      section: 'Calendar days and daylight saving',
      prompt: {
        en: 'Match each expression with the calendar operation it performs.',
        da: 'Match hvert udtryk med den kalenderoperation, det udfører.',
      },
      pairs: [
        [{ code: 'date.getDate()' }, { en: 'Day of the month in local time', da: 'Dag i måneden i lokal tid' }],
        [{ code: 'date.getUTCDate()' }, { en: 'Day of the month in UTC', da: 'Dag i måneden i UTC' }],
        [{ code: 'date.setDate(date.getDate() + 1)' }, { en: 'Moves to the next local calendar day', da: 'Flytter til den næste lokale kalenderdag' }],
        [{ code: 'date.setUTCDate(date.getUTCDate() + 1)' }, { en: 'Moves to the next UTC calendar day', da: 'Flytter til den næste UTC-kalenderdag' }],
      ],
      explanation: {
        en: 'Local getters and setters belong together, and UTC getters and setters belong together. Mixing the two kinds for one calendar operation gives inconsistent results.',
        da: 'Lokale getters og setters hører sammen, og UTC-getters og UTC-setters hører sammen. At blande de to slags i én kalenderoperation giver inkonsistente resultater.',
      },
    }),

    // Copying, comparing, and formatting
    b.output({
      slug: 'identity-versus-time',
      section: 'Copying, comparing, and formatting',
      prompt: {
        en: 'Give both results in order.',
        da: 'Giv begge resultater i rækkefølge.',
      },
      code: 'const first = new Date("2026-11-09T12:30:00Z");\nconst copy = new Date(first.getTime());\nconsole.log(first === copy);\nconsole.log(first.getTime() === copy.getTime());',
      options: ['false\ntrue', 'true\ntrue', 'false\nfalse', 'true\nfalse'],
      answer: 0,
      explanation: {
        en: 'The two `Date` objects are different objects, so `===` is `false`. They represent the same instant, so their timestamps are equal.',
        da: 'De to `Date`-objekter er forskellige objekter, så `===` er `false`. De repræsenterer samme tidspunkt, så deres tidsstempler er ens.',
      },
    }),
    b.single({
      slug: 'independent-copy',
      section: 'Copying, comparing, and formatting',
      prompt: {
        en: 'A function receives a `Date` and must change its own copy without changing the caller’s `Date`. Which line creates an independent copy?',
        da: 'En funktion modtager en `Date` og skal ændre sin egen kopi uden at ændre den kaldende kodes `Date`. Hvilken linje opretter en uafhængig kopi?',
      },
      code: 'function nextWeek(original) {\n    // ...\n}',
      options: [
        { en: 'const copy = new Date(original.getTime());', da: 'const copy = new Date(original.getTime());' },
        { en: 'const copy = original;', da: 'const copy = original;' },
        { en: 'const copy = new Date();', da: 'const copy = new Date();' },
        { en: 'const copy = original.toISOString();', da: 'const copy = original.toISOString();' },
      ],
      answer: 0,
      explanation: {
        en: 'Passing the timestamp to a new `Date` creates a new object with the same instant. Assigning `original` directly copies only the reference, and the last option creates a string.',
        da: 'At give tidsstemplet til en ny `Date` opretter et nyt objekt med samme tidspunkt. At tildele `original` direkte kopierer kun referencen, og den sidste mulighed giver en streng.',
      },
    }),
    b.single({
      slug: 'stable-utc-format',
      section: 'Copying, comparing, and formatting',
      prompt: {
        en: 'An API expects a stable text representation of an instant in UTC. Which method produces it?',
        da: 'En API forventer en stabil tekstrepræsentation af et tidspunkt i UTC. Hvilken metode giver den?',
      },
      options: [
        { en: 'toISOString()', da: 'toISOString()' },
        { en: 'toLocaleString()', da: 'toLocaleString()' },
        { en: 'toString()', da: 'toString()' },
        { en: 'getTime()', da: 'getTime()' },
      ],
      answer: 0,
      explanation: {
        en: '`toISOString()` gives a stable UTC representation ending in `Z`. Locale and `toString` output depend on the environment and time zone, and `getTime()` gives a number.',
        da: '`toISOString()` giver en stabil UTC-repræsentation, der slutter med `Z`. Locale- og `toString`-output afhænger af miljøet og tidszonen, og `getTime()` giver et tal.',
      },
    }),
    retire(b.multi({
      slug: 'comparing-and-formatting',
      section: 'Copying, comparing, and formatting',
      prompt: {
        en: 'Which statements about comparing and formatting Date objects are true? Select all that apply.',
        da: 'Hvilke udsagn om sammenligning og formatering af Date-objekter er sande? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'first === second is true only when both variables reference the same Date object.',
          da: 'first === second er kun sand, når begge variabler refererer til det samme Date-objekt.',
        },
        {
          en: 'first.getTime() === second.getTime() can be true for two different Date objects.',
          da: 'first.getTime() === second.getTime() kan være sand for to forskellige Date-objekter.',
        },
        {
          en: 'toISOString() returns local time with an offset.',
          da: 'toISOString() returnerer lokal tid med et offset.',
        },
        {
          en: 'toLocaleString() is suited to human-readable display.',
          da: 'toLocaleString() er velegnet til menneskelæsbar visning.',
        },
        {
          en: 'first == second compares the instants rather than the references.',
          da: 'first == second sammenligner tidspunkterne i stedet for referencerne.',
        },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: '`Date` equality with `===` or `==` compares object identity, so compare timestamps instead. `toISOString()` is UTC, while locale formatting is for people.',
        da: 'Lighed med `===` eller `==` på `Date` sammenligner objektidentitet, så sammenlign i stedet tidsstempler. `toISOString()` er UTC, mens locale-formatering er til mennesker.',
      },
    })),
  ],
};
