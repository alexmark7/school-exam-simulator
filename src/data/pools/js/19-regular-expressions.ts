import { poolBuilder } from '../builders';
import type { NotePool } from '../types';
import type { Question } from '../../../domain/types';

const noteId = 'web.js.19-regular-expressions';
const b = poolBuilder('web1', noteId, ['web1.js-dates-regex-timers']);
const retire = (question: Question): Question => ({ ...question, retired: true });

export const pool: NotePool = {
  noteId,
  questions: [
    // Literals and the constructor
    b.output({
      slug: 'literal-and-constructor',
      section: 'Literals and the constructor',
      prompt: {
        en: 'Give both results in order.',
        da: 'Giv begge resultater i rækkefølge.',
      },
      code: String.raw`const literal = /\d+/;
const constructed = new RegExp("\\d+");

console.log(literal.test("Room 12"));
console.log(constructed.test("Room 12"));`,
      options: ['true\ntrue', 'true\nfalse', 'false\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: 'Both patterns describe one or more digits; the constructor receives the pattern text `\\d+` because the string literal contains the doubled backslash.',
        da: 'Begge mønstre beskriver ét eller flere cifre; konstruktøren modtager mønsterteksten `\\d+`, fordi strengen indeholder den dobbelte baglæns skråstreg.',
      },
    }),
    b.output({
      slug: 'constructor-string-trap',
      section: 'Literals and the constructor',
      code: String.raw`const pattern = new RegExp("\d+");
console.log(pattern.source);`,
      options: ['d+', '\\d+', 'd\\+', '\\\\d+'],
      answer: 0,
      explanation: {
        en: 'In the string `"\\d+"`, the `\\d` escape is not recognised, so the regex receives only `d+`. Use the literal `/\\d+/` or write `"\\\\d+"` with a doubled backslash.',
        da: 'I strengen `"\\d+"` genkendes `\\d`-escape\'en ikke, så mønstret får kun `d+`. Brug literalen `/\\d+/` eller skriv `"\\\\d+"` med dobbelt backslash.',
      },
    }),

    // Flags
    b.match({
      slug: 'flag-meanings',
      section: 'Flags',
      prompt: {
        en: 'Match each flag with what it does.',
        da: 'Match hvert flag med, hvad det gør.',
      },
      pairs: [
        [{ en: 'g', da: 'g' }, { en: 'Find several matches; keeps lastIndex with test() and exec().', da: 'Finder flere matches; holder lastIndex med test() og exec().' }],
        [{ en: 'i', da: 'i' }, { en: 'Ignore case.', da: 'Ignorerer store og små bogstaver.' }],
        [{ en: 'm', da: 'm' }, { en: 'Let ^ and $ also match at line boundaries.', da: 'Lader ^ og $ også matche ved linjegrænser.' }],
        [{ en: 's', da: 's' }, { en: 'Let . match line terminators too.', da: 'Lader . også matche linjeskift-tegn.' }],
        [{ en: 'y', da: 'y' }, { en: 'Match exactly at lastIndex.', da: 'Matcher præcis ved lastIndex.' }],
      ],
      explanation: {
        en: '`g` finds every match and updates `lastIndex` when `test()` or `exec()` runs; `i` ignores case; `m` lets `^` and `$` match line boundaries; `s` lets `.` match line terminators; `y` matches only at `lastIndex`. Flags follow the closing slash, as in `/word/gi`.',
        da: '`g` finder alle matches og opdaterer `lastIndex`, når `test()` eller `exec()` kører; `i` ignorerer store og små bogstaver; `m` lader `^` og `$` matche linjegrænser; `s` lader `.` matche linjeskift; `y` matcher kun ved `lastIndex`. Flagene står efter den afsluttende skråstreg, som i `/word/gi`.',
      },
    }),
    b.single({
      slug: 'u-v-conflict',
      section: 'Flags',
      prompt: {
        en: 'You need Unicode set mode for a pattern. Which flag combination is invalid?',
        da: 'Du skal bruge Unicode set-tilstand til et mønster. Hvilken flagkombination er ugyldig?',
      },
      options: [
        { en: 'u and v on the same pattern', da: 'u og v på samme mønster' },
        { en: 'g and i on the same pattern', da: 'g og i på samme mønster' },
        { en: 'm and s on the same pattern', da: 'm og s på samme mønster' },
        { en: 'y and d on the same pattern', da: 'y og d på samme mønster' },
      ],
      answer: 0,
      explanation: {
        en: 'v is the Unicode sets mode and cannot be combined with u; the other flags combine freely.',
        da: 'v er Unicode set-tilstand og kan ikke kombineres med u; de andre flags kan kombineres frit.',
      },
    }),
    b.output({
      slug: 'replace-first-vs-all',
      section: 'Flags',
      prompt: {
        en: 'Give both results in order.',
        da: 'Giv begge resultater i rækkefølge.',
      },
      code: 'console.log("a-b-c".replace(/-/, "+"));\nconsole.log("a-b-c".replace(/-/g, "+"));',
      options: ['a+b-c\na+b+c', 'a+b+c\na+b-c', 'a+b+c\na+b+c', 'a+b-c\na-b-c'],
      answer: 0,
      explanation: {
        en: 'Without `g`, `replace` changes only the first match; with `g` it replaces every match.',
        da: 'Uden `g` ændrer `replace` kun det første match; med `g` erstattes alle matches.',
      },
    }),
    b.single({
      slug: 'indices-flag',
      section: 'Flags',
      prompt: {
        en: 'A match result should also expose the start and end positions of the whole match and its groups. Which flag adds those indices?',
        da: 'Et match-resultat skal også vise start- og slutpositionen for hele matchet og dets grupper. Hvilket flag tilføjer de indekser?',
      },
      options: [
        { en: 'd', da: 'd' },
        { en: 'g', da: 'g' },
        { en: 'y', da: 'y' },
        { en: 's', da: 's' },
      ],
      answer: 0,
      explanation: {
        en: 'The `d` flag includes match indices; `g` finds multiple matches, `y` matches exactly at `lastIndex`, and `s` lets `.` match line terminators.',
        da: 'Flaget `d` medtager match-indekser; `g` finder flere matches, `y` matcher præcis ved `lastIndex`, og `s` lader `.` matche linjeskift.',
      },
    }),

    // Character classes and escapes
    b.output({
      slug: 'class-tests',
      section: 'Character classes and escapes',
      prompt: {
        en: 'Give all three results in order.',
        da: 'Giv alle tre resultater i rækkefølge.',
      },
      code: String.raw`console.log(/[a-z]+/.test("ABC"));
console.log(/[A-Za-z]+/.test("ABC"));
console.log(/\d/.test("42"));`,
      options: ['false\ntrue\ntrue', 'true\ntrue\ntrue', 'false\nfalse\ntrue', 'false\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: '`[a-z]` covers only lowercase ASCII letters, so `ABC` fails there; the wider class and `\\d` both match.',
        da: '`[a-z]` dækker kun små ASCII-bogstaver, så `ABC` fejler dér; den bredere klasse og `\\d` matcher begge.',
      },
    }),
    b.match({
      slug: 'class-meanings',
      section: 'Character classes and escapes',
      prompt: {
        en: 'Match each pattern with what it matches.',
        da: 'Match hvert mønster med, hvad det matcher.',
      },
      pairs: [
        [{ en: '\\d', da: '\\d' }, { en: 'One ASCII digit', da: 'Ét ASCII-ciffer' }],
        [{ en: '\\w', da: '\\w' }, { en: 'One word character, primarily ASCII-oriented', da: 'Ét ordtegn, primært ASCII-orienteret' }],
        [{ en: '\\s', da: '\\s' }, { en: 'One whitespace character', da: 'Ét blanktegn' }],
        [{ en: '[^abc]', da: '[^abc]' }, { en: 'One character that is not a, b or c', da: 'Ét tegn, der ikke er a, b eller c' }],
        [{ en: '.', da: '.' }, { en: 'Any character except a line terminator', da: 'Ethvert tegn undtagen et linjeskift' }],
      ],
      explanation: {
        en: '`\\d` matches one ASCII digit; `\\w` matches one word character, primarily ASCII-oriented; `\\s` matches one whitespace character; `[^abc]` matches one character that is not `a`, `b` or `c`; `.` matches any character except a line terminator unless the `s` flag is used. For Unicode letters, use `\\p{L}` with `u` or `v`.',
        da: '`\\d` matcher ét ASCII-ciffer; `\\w` matcher ét ordtegn, primært ASCII-orienteret; `\\s` matcher ét blanktegn; `[^abc]` matcher ét tegn, der ikke er `a`, `b` eller `c`; `.` matcher ethvert tegn undtagen et linjeskift, medmindre flaget `s` bruges. Til Unicode-bogstaver kan du bruge `\\p{L}` med `u` eller `v`.',
      },
    }),
    b.single({
      slug: 'unicode-letters',
      section: 'Character classes and escapes',
      prompt: {
        en: 'You must match any letter, including æ, ø, å and letters from other alphabets. Which regex does that?',
        da: 'Du skal matche ethvert bogstav, også æ, ø, å og bogstaver fra andre alfabeter. Hvilket regex gør det?',
      },
      options: [
        { en: '/\\p{L}/u', da: '/\\p{L}/u' },
        { en: '/[A-Za-z]/', da: '/[A-Za-z]/' },
        { en: '/\\w/', da: '/\\w/' },
        { en: '/\\p{L}/', da: '/\\p{L}/' },
      ],
      answer: 0,
      explanation: {
        en: 'With `u` or `v`, `\\p{L}` matches Unicode letters. Without either flag, this pattern matches the literal text `p{L}`. `[A-Za-z]` and `\\w` in the other choices only match ASCII characters.',
        da: 'Med `u` eller `v` matcher `\\p{L}` Unicode-bogstaver. Uden et af de to flag matcher mønstret den bogstavelige tekst `p{L}`. `[A-Za-z]` og `\\w` i de andre svarmuligheder matcher kun ASCII-tegn.',
      },
    }),

    // Anchors and boundaries
    b.output({
      slug: 'anchor-tests',
      section: 'Anchors and boundaries',
      prompt: {
        en: 'Give all three results in order.',
        da: 'Giv alle tre resultater i rækkefølge.',
      },
      code: String.raw`console.log(/^cat$/.test("cats"));
console.log(/\bcat\b/.test("cats"));
console.log(/^cat/.test("cats"));`,
      options: ['false\nfalse\ntrue', 'true\nfalse\ntrue', 'false\ntrue\ntrue', 'true\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: '`^cat$` requires the entire input to be `cat`. `\\bcat\\b` fails because there is no word boundary between `t` and `s` in `cats`. `^cat` only checks the start, so it matches.',
        da: '`^cat$` kræver, at hele teksten er `cat`. `\\bcat\\b` matcher ikke, fordi der ikke er en ordgrænse mellem `t` og `s` i `cats`. `^cat` tjekker kun starten og matcher derfor.',
      },
    }),
    b.single({
      slug: 'whole-word-cat',
      section: 'Anchors and boundaries',
      prompt: {
        en: 'You want to match the word cat wherever it stands alone in a longer text, not inside category or tomcat. Which pattern fits?',
        da: 'Du vil matche ordet cat, hvor det står selvstændigt i en længere tekst, ikke inde i category eller tomcat. Hvilket mønster passer?',
      },
      options: [
        { en: '/\\bcat\\b/', da: '/\\bcat\\b/' },
        { en: '/cat/', da: '/cat/' },
        { en: '/^cat$/', da: '/^cat$/' },
        { en: '/cat\\b/', da: '/cat\\b/' },
      ],
      answer: 0,
      explanation: {
        en: '`\\b` asserts a word boundary on both sides without consuming characters; `/cat\\b/` still matches the `cat` in `tomcat`, and `/^cat$/` only accepts the exact text `cat`.',
        da: '`\\b` kræver en ordgrænse på begge sider uden at bruge tegn; `/cat\\b/` matcher stadig `cat` i `tomcat`, og `/^cat$/` accepterer kun den præcise tekst `cat`.',
      },
    }),
    b.matrix({
      slug: 'anchor-facts',
      section: 'Anchors and boundaries',
      prompt: {
        en: 'Is each statement about anchors and boundaries true or false?',
        da: 'Er hvert udsagn om forankring og grænser sandt eller falsk?',
      },
      rows: [
        [
          { en: '^ matches the start of the input, or of a line with the m flag.', da: '^ matcher starten af input, eller en linjes start med flaget m.' },
          0,
        ],
        [
          { en: '\\b consumes one character of the text.', da: '\\b bruger ét tegn af teksten.' },
          1,
        ],
        [
          { en: '\\B asserts a word boundary.', da: '\\B kræver en ordgrænse.' },
          1,
        ],
        [
          { en: '$ matches the end of the input, or of a line with the m flag.', da: '$ matcher slutningen af input, eller en linjes slutning med flaget m.' },
          0,
        ],
      ],
      explanation: {
        en: '`^` and `$` anchor to input or line boundaries with `m`. `\\b` and `\\B` are zero-width assertions: `\\b` succeeds at a word boundary, and `\\B` succeeds where no word boundary is present; neither consumes characters.',
        da: '`^` og `$` forankrer til input- eller linjegrænser med `m`. `\\b` og `\\B` er assertioner uden bredde: `\\b` lykkes ved en ordgrænse, og `\\B` lykkes, hvor der ikke er nogen ordgrænse; ingen af dem bruger tegn.',
      },
    }),

    // Quantifiers
    b.output({
      slug: 'greedy-vs-lazy',
      section: 'Quantifiers',
      prompt: {
        en: 'Give both matches in order.',
        da: 'Giv begge matches i rækkefølge.',
      },
      code: 'console.log("<b>text</b>".match(/<.+>/)[0]);\nconsole.log("<b>text</b>".match(/<.+?>/)[0]);',
      options: ['<b>text</b>\n<b>', '<b>\n<b>text</b>', '<b>text</b>\n<b>text</b>', '<b>\n<b>'],
      answer: 0,
      explanation: {
        en: 'The first quantifier is greedy and takes everything up to the last >; adding ? makes it lazy, so it stops at the first >.',
        da: 'Den første kvantifikator er grådig og tager alt frem til sidste >; tilføjes ?, bliver den doven og stopper ved det første >.',
      },
    }),
    b.match({
      slug: 'quantifier-counts',
      section: 'Quantifiers',
      prompt: {
        en: 'Match each quantifier with how many repetitions it allows.',
        da: 'Match hver kvantifikator med, hvor mange gentagelser den tillader.',
      },
      pairs: [
        [{ en: 'a*', da: 'a*' }, { en: 'Zero or more', da: 'Nul eller flere' }],
        [{ en: 'a+', da: 'a+' }, { en: 'One or more', da: 'Én eller flere' }],
        [{ en: 'a?', da: 'a?' }, { en: 'Zero or one', da: 'Nul eller ét' }],
        [{ en: 'a{3}', da: 'a{3}' }, { en: 'Exactly three', da: 'Præcis tre' }],
        [{ en: 'a{2,5}', da: 'a{2,5}' }, { en: 'Between two and five', da: 'To til fem' }],
      ],
      explanation: {
        en: '`a*` allows zero or more repetitions, `a+` one or more, `a?` zero or one, `a{3}` exactly three, and `a{2,5}` between two and five. `a{2,}` would mean at least two; adding `?` makes a quantifier lazy.',
        da: '`a*` tillader nul eller flere gentagelser, `a+` én eller flere, `a?` nul eller ét, `a{3}` præcis tre, og `a{2,5}` mellem to og fem. `a{2,}` ville betyde mindst to; tilføjes `?`, bliver kvantifikatoren doven.',
      },
    }),
    b.single({
      slug: 'lazy-question-mark',
      section: 'Quantifiers',
      prompt: {
        en: 'In /<.+?>/, what does the ? after the + do?',
        da: 'I /<.+?>/, hvad gør ? efter +?',
      },
      options: [
        { en: 'It makes the quantifier lazy: match as little as possible.', da: 'Den gør kvantifikatoren doven: match så lidt som muligt.' },
        { en: 'It makes the + optional: the > may be missing.', da: 'Den gør + valgfri: > må mangle.' },
        { en: 'It matches the literal character ?.', da: 'Den matcher selve tegnet ?.' },
        { en: 'It repeats the whole pattern once more.', da: 'Den gentager hele mønsteret én gang mere.' },
      ],
      answer: 0,
      explanation: {
        en: '`+?` takes as few characters as it can while still letting the final `>` match. It must take at least one character, so in `"<>text>"` the first `>` cannot end the match.',
        da: '`+?` matcher så få tegn som muligt, så længe det afsluttende `>` stadig kan matche. Det skal matche mindst ét tegn, så det første `>` i `"<>text>"` kan ikke afslutte matchet.',
      },
    }),

    // Groups and alternatives
    b.output({
      slug: 'date-groups',
      section: 'Groups and alternatives',
      prompt: {
        en: 'Give the three logged values in order.',
        da: 'Giv de tre loggede værdier i rækkefølge.',
      },
      code: 'const match = "2026-11-09".match(/(\\d{4})-(\\d{2})-(\\d{2})/);\nconsole.log(match[1]);\nconsole.log(match[2]);\nconsole.log("2026-11-09".replace(/(\\d{4})-(\\d{2})-(\\d{2})/, "$3/$2/$1"));',
      options: ['2026\n11\n09/11/2026', '2026\n11\n09', '11\n09\n2026/11/09', '2026\n09\n09/11/2026'],
      answer: 0,
      explanation: {
        en: '`match[0]` is the whole match and `match[1]`, `match[2]` are the captured groups; in the replacement, `$1`, `$2` and `$3` refer to the groups.',
        da: '`match[0]` er hele matchet, og `match[1]` og `match[2]` er de fangede grupper; i erstatningen henviser `$1`, `$2` og `$3` til grupperne.',
      },
    }),
    b.output({
      slug: 'non-capturing-group',
      section: 'Groups and alternatives',
      prompt: {
        en: 'Give both logged values in order.',
        da: 'Giv begge loggede værdier i rækkefølge.',
      },
      code: 'const match = "ababab".match(/(?:ab)+/);\nconsole.log(match[0]);\nconsole.log(match[1]);',
      options: ['ababab\nundefined', 'ababab\nab', 'ababab\nababab', 'undefined\nundefined'],
      answer: 0,
      explanation: {
        en: '`(?:...)` groups without capturing, so the array holds only the whole match; `match[1]` is `undefined`.',
        da: '`(?:...)` grupperer uden at fange, så arrayet indeholder kun hele matchet; `match[1]` er `undefined`.',
      },
    }),
    b.typed({
      slug: 'cat-or-dog',
      section: 'Groups and alternatives',
      prompt: {
        en: 'Write a regular expression using cat and dog as alternatives, with no flags. Use a literal or the RegExp constructor.',
        da: 'Skriv et regulært udtryk med cat og dog som alternativer uden flag. Brug et regex-literal eller RegExp-konstruktøren.',
      },
      code: 'const pattern = {{answer}};',
      expected: '/cat|dog/',
      alternatives: [
        '/dog|cat/',
        '/(?:cat|dog)/',
        '/(cat|dog)/',
        'new RegExp("cat|dog")',
      ],
      codeCheck:
        'const pattern = {{answer}};\nif (!pattern.test("a cat sleeps")) throw new Error("cat was not matched");\nif (!pattern.test("a dog sleeps")) throw new Error("dog was not matched");\nif (pattern.test("a cow sleeps")) throw new Error("cow was matched");\nconsole.log("ok");',
      explanation: {
        en: 'cat|dog matches either alternative; a group such as (?:cat|dog) would also work, but the alternation alone is enough here.',
        da: 'cat|dog matcher enten cat eller dog; en gruppe som (?:cat|dog) ville også virke, men alternationen alene er nok her.',
      },
    }),
    b.single({
      slug: 'backreference-same-word',
      section: 'Groups and alternatives',
      prompt: {
        en: 'What does the pattern /^(\\w+)\\s+\\1$/ match?',
        da: 'Hvad matcher mønstret /^(\\w+)\\s+\\1$/?',
      },
      options: [
        {
          en: 'Two identical words separated by whitespace, such as "echo echo"',
          da: 'To ens ord adskilt af blanktegn, for eksempel "echo echo"',
        },
        { en: 'Any two words separated by whitespace', da: 'To vilkårlige ord adskilt af blanktegn' },
        { en: 'One word followed by the digit 1', da: 'Ét ord efterfulgt af tallet 1' },
        { en: 'The word echo followed by any number', da: 'Ordet echo efterfulgt af et vilkårligt tal' },
      ],
      answer: 0,
      explanation: {
        en: '`\\1` is a backreference: it matches exactly the text group 1 captured, so the second word must equal the first.',
        da: '`\\1` er en backreference: den matcher præcis den tekst, gruppe 1 fangede, så det andet ord skal være lig det første.',
      },
    }),

    // Lookarounds
    b.output({
      slug: 'lookaround-examples',
      section: 'Lookarounds',
      prompt: {
        en: 'Give both matches in order.',
        da: 'Giv begge matches i rækkefølge.',
      },
      code: String.raw`console.log("Price: 49 kr".match(/\d+(?= kr)/)[0]);
console.log("mail@example".match(/(?<=@)\w+/)[0]);`,
      options: ['49\nexample', '49 kr\n@example', '49\n@example', '49 kr\nexample'],
      answer: 0,
      explanation: {
        en: 'The lookahead `(?= kr)` and the lookbehind `(?<=@)` assert the surrounding text without including it, so only `49` and `example` are matched.',
        da: 'Lookahead\'en `(?= kr)` og lookbehind\'en `(?<=@)` kræver den omliggende tekst uden at tage den med, så der matches kun `49` og `example`.',
      },
    }),
    retire(b.single({
      slug: 'lookaround-not-included',
      section: 'Lookarounds',
      prompt: {
        en: 'Why does "Price: 49 kr".match(/\\d+(?= kr)/)[0] give "49" and not "49 kr"?',
        da: 'Hvorfor giver "Price: 49 kr".match(/\\d+(?= kr)/)[0] "49" og ikke "49 kr"?',
      },
      options: [
        {
          en: 'Lookarounds only assert that the text is there; they are not part of the match.',
          da: 'Lookarounds tjekker kun, at teksten er der; de bliver ikke en del af matchet.',
        },
        { en: 'match() always strips whitespace from the result.', da: 'match() fjerner altid blanktegn fra resultatet.' },
        { en: 'The + quantifier only matches one digit.', da: 'Kvantifikatoren + matcher kun ét ciffer.' },
        { en: 'The space before kr makes the rest of the match invisible.', da: 'Blanktegnet før kr gør resten af matchet usynligt.' },
      ],
      answer: 0,
      explanation: {
        en: '(?=...) asserts what follows without consuming it, so the match itself stays 49.',
        da: '(?=...) kræver, hvad der kommer bagefter, uden at bruge det, så selve matchet forbliver 49.',
      },
    })),

    // Matching methods
    b.output({
      slug: 'global-test-lastindex',
      section: 'Matching methods',
      prompt: {
        en: 'Give both results in order.',
        da: 'Giv begge resultater i rækkefølge.',
      },
      code: 'const pattern = /a/g;\nconsole.log(pattern.test("xa"));\nconsole.log(pattern.test("xa"));',
      options: ['true\nfalse', 'true\ntrue', 'false\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: 'With `g`, `test()` continues from `lastIndex` after each call, so the second test starts after the first match and finds nothing. Use a non-global regex for independent yes/no checks.',
        da: 'Med `g` fortsætter `test()` fra `lastIndex` efter hvert kald, så det andet kald starter efter det første match og finder intet. Brug et ikke-globalt regex til uafhængige ja/nej-tjek.',
      },
    }),
    b.bug({
      slug: 'global-regex-reuse',
      section: 'Matching methods',
      prompt: {
        en: 'Both calls should log true, but the second logs false because the regex keeps state between calls. Mark the line with the flag that causes this.',
        da: 'Begge kald skal logge true, men det andet logger false, fordi regexen holder tilstand mellem kaldene. Markér linjen med det flag, der forårsager det.',
      },
      code: String.raw`const pattern = /^\d+$/g;

function isValid(text) {
    return pattern.test(text);
}

console.log(isValid("123"));
console.log(isValid("123"));`,
      line: 1,
      explanation: {
        en: 'The g flag makes test() continue from lastIndex, so the second call starts after the match; use a non-global regex for independent yes/no checks.',
        da: 'Flaget g får test() til at fortsætte fra lastIndex, så det andet kald starter efter matchet; brug et ikke-globalt regex til uafhængige ja/nej-tjek.',
      },
    }),
    b.match({
      slug: 'method-results',
      section: 'Matching methods',
      prompt: {
        en: 'Match each method with its result.',
        da: 'Match hver metode med dens resultat.',
      },
      pairs: [
        [{ en: 'regex.test(text)', da: 'regex.test(text)' }, { en: 'true or false', da: 'true eller false' }],
        [
          { en: 'regex.exec(text)', da: 'regex.exec(text)' },
          { en: 'A match array with captures, or null', da: 'Et match-array med grupper, eller null' },
        ],
        [
          { en: 'text.search(regex)', da: 'text.search(regex)' },
          { en: 'The index of the first match, or -1', da: 'Indekset for det første match eller -1' },
        ],
        [
          { en: 'text.split(regex)', da: 'text.split(regex)' },
          { en: 'An array split at the matches', da: 'Et array delt ved matchene' },
        ],
        [
          { en: 'text.replace(regex, replacement)', da: 'text.replace(regex, replacement)' },
          { en: 'A new string; every match when the regex has g', da: 'En ny streng; alle matches, når regex\'en har g' },
        ],
      ],
      explanation: {
        en: '`test` returns `true` or `false`; `exec` returns a match array with captures or `null`; `search` returns the index of the first match or `-1`; `split` returns an array split at the matches; `replace` returns a new string and replaces every match when the regex has `g`.',
        da: '`test` returnerer `true` eller `false`; `exec` returnerer et match-array med grupper eller `null`; `search` returnerer indekset for det første match eller `-1`; `split` returnerer et array delt ved matchene; `replace` returnerer en ny streng og erstatter alle matches, når regex\'en har `g`.',
      },
    }),
    b.output({
      slug: 'match-null-fallback',
      section: 'Matching methods',
      code: 'const result = "banana".match(/kiwi/);\nconsole.log(result?.[0] ?? "none");',
      options: ['none', 'null', 'undefined', 'banana'],
      answer: 0,
      explanation: {
        en: 'match() returns null when nothing matches; optional chaining and ?? turn that into the fallback text.',
        da: 'match() returnerer null, når intet matcher; optional chaining og ?? gør det til fallback-teksten.',
      },
    }),
    b.single({
      slug: 'matchall-needs-g',
      section: 'Matching methods',
      prompt: {
        en: 'What happens when "abc".matchAll(/b/) is called without the g flag?',
        da: 'Hvad sker der, når "abc".matchAll(/b/) kaldes uden flaget g?',
      },
      options: [
        { en: 'It throws a TypeError: matchAll requires g.', da: 'Den kaster en TypeError: matchAll kræver g.' },
        { en: 'It returns an iterator with one match.', da: 'Den returnerer en iterator med ét match.' },
        { en: 'It returns null.', da: 'Den returnerer null.' },
        { en: 'It returns the same as match().', da: 'Den returnerer det samme som match().' },
      ],
      answer: 0,
      explanation: {
        en: 'When you pass a regular expression to `matchAll()`, it must have the `g` flag. Use `/b/g` to get an iterator of matches.',
        da: 'Når du giver `matchAll()` et regulært udtryk, skal det have flaget `g`. Brug `/b/g` for at få en iterator over matchene.',
      },
    }),

    // HTML `pattern`
    b.single({
      slug: 'pattern-no-delimiters',
      section: 'HTML `pattern`',
      prompt: {
        en: 'An input must contain exactly four digits. Which pattern attribute is right?',
        da: 'Et inputfelt skal indeholde præcis fire cifre. Hvilken pattern-attribut er rigtig?',
      },
      options: [
        { en: 'pattern="\\d{4}"', da: 'pattern="\\d{4}"' },
        { en: 'pattern="/\\d{4}/"', da: 'pattern="/\\d{4}/"' },
        { en: 'pattern="/\\d{4}/i"', da: 'pattern="/\\d{4}/i"' },
        { en: 'pattern="\\d*"', da: 'pattern="\\d*"' },
      ],
      answer: 0,
      explanation: {
        en: 'HTML patterns are written without `/` delimiters or flags; `\\d{4}` is the pattern text, and the browser matches it against the entire value.',
        da: 'HTML-mønstre skrives uden skråstreger eller flags; `\\d{4}` er mønsterteksten, og browseren matcher den mod hele værdien.',
      },
    }),
    b.single({
      slug: 'pattern-empty-allowed',
      section: 'HTML `pattern`',
      prompt: {
        en: 'An input has pattern="\\d{4}" but no required attribute. The user leaves the field empty and submits. What happens?',
        da: 'Et inputfelt har pattern="\\d{4}", men ikke required. Brugeren lader feltet stå tomt og sender. Hvad sker der?',
      },
      options: [
        {
          en: 'The empty value is accepted; the pattern only applies to nonempty values.',
          da: 'Den tomme værdi accepteres; mønstret gælder kun ikke-tomme værdier.',
        },
        { en: 'The form is rejected, because "" does not match \\d{4}.', da: 'Formularen afvises, fordi "" ikke matcher \\d{4}.' },
        { en: 'The browser fills the field with 0000.', da: 'Browseren udfylder feltet med 0000.' },
        { en: 'The pattern attribute is ignored unless required is also present.', da: 'Pattern-attributten ignoreres, medmindre required også er der.' },
      ],
      answer: 0,
      explanation: {
        en: 'An HTML pattern matches the entire nonempty value; empty input passes unless `required` is present.',
        da: 'Et HTML-mønster matcher hele den ikke-tomme værdi; tomt input accepteres, medmindre `required` er sat.',
      },
    }),
    b.single({
      slug: 'pattern-entire-value',
      section: 'HTML `pattern`',
      prompt: {
        en: 'A text input has pattern="[A-Z]{2}". The user types AB12 and submits the form with validation enabled. What happens?',
        da: 'Et tekstfelt har pattern="[A-Z]{2}". Brugeren skriver AB12 og indsender formularen med validering slået til. Hvad sker der?',
      },
      options: [
        {
          en: 'It rejects the value: the pattern must match the entire value, not just part of it.',
          da: 'Den afviser værdien: mønstret skal matche hele værdien, ikke kun en del af den.',
        },
        { en: 'It accepts the value, because AB matches the pattern.', da: 'Den accepterer værdien, fordi AB matcher mønstret.' },
        {
          en: 'It accepts the value, because the value contains two uppercase letters.',
          da: 'Den accepterer værdien, fordi værdien indeholder to store bogstaver.',
        },
        { en: 'It strips the digits before checking the pattern.', da: 'Den fjerner cifrene, før mønstret tjekkes.' },
      ],
      answer: 0,
      explanation: {
        en: 'HTML patterns match the entire value, so `AB12` fails even though it starts with two uppercase letters.',
        da: 'HTML-mønstre matcher hele værdien, så `AB12` fejler, selv om den begynder med to store bogstaver.',
      },
    }),
    retire(b.multi({
      slug: 'pattern-scope',
      section: 'HTML `pattern`',
      prompt: {
        en: 'Which statements about HTML pattern validation are right? Select all that apply.',
        da: 'Hvilke udsagn om validering med HTML pattern passer? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A pattern check is a format check: four digits can still be an invalid postal code.',
          da: 'Et pattern-tjek er et formattjek: fire cifre kan stadig være en ugyldig postkode.',
        },
        {
          en: 'Native input types such as email and date are preferable where they fit.',
          da: 'Indbyggede inputtyper som email og date er at foretrække, hvor de passer.',
        },
        { en: 'Submitted data must also be validated on the server.', da: 'De sendte data skal også valideres på serveren.' },
        {
          en: 'A pattern attribute removes the need for server-side validation.',
          da: 'En pattern-attribut gør validering på serveren unødvendig.',
        },
        { en: 'HTML patterns need the /.../ delimiters to work.', da: 'HTML-mønstre skal have afgrænserne /.../ for at virke.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Pattern is only a format check; semantic correctness and security need the right input types and server-side validation.',
        da: 'Pattern er kun et formattjek; semantisk korrekthed og sikkerhed kræver de rigtige inputtyper og validering på serveren.',
      },
    })),
    b.multi({
      slug: 'pattern-scope-and-limits',
      section: 'HTML `pattern`',
      prompt: {
        en: 'A registration form uses this postal-code field. Which statements about the validation are correct? Select all that apply.',
        da: 'En registreringsformular bruger dette postnummerfelt. Hvilke udsagn om valideringen er korrekte? Vælg alle, der passer.',
      },
      code: '<label for="postal">Postal code</label>\n<input id="postal" name="postal" pattern="\\d{4}" required>',
      language: 'html',
      options: [
        {
          en: 'The pattern accepts any four digits, including 0000 and 9999.',
          da: 'Mønstret accepterer alle fire cifre, også 0000 og 9999.',
        },
        {
          en: 'The pattern is matched against the entire nonempty value.',
          da: 'Mønstret matches mod hele den ikke-tomme værdi.',
        },
        {
          en: 'The server must validate the submitted postal code again.',
          da: 'Serveren skal validere det indsendte postnummer igen.',
        },
        {
          en: 'The pattern makes server-side validation unnecessary.',
          da: 'Mønstret gør validering på serveren unødvendig.',
        },
        {
          en: 'The pattern needs /.../ delimiters and flags.',
          da: 'Mønstret kræver /.../-afgrænsere og flags.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`\\d{4}` is a format check: `0000` and `9999` pass even if they are not real postal codes, and it must match the whole value. Validation on the server is still required because client-side checks can be bypassed. HTML pattern text has no `/.../` delimiters or flags; the browser compiles it in `v` mode.',
        da: '`\\d{4}` er et formattjek: `0000` og `9999` går igennem, selv om de ikke er rigtige postnumre, og mønstret skal matche hele værdien. Validering på serveren er stadig nødvendig, fordi klienttjek kan omgås. HTML-patterntekst har ingen `/.../`-afgrænsere eller flags; browseren kompilerer den i `v`-tilstand.',
      },
    }),
  ],
};
