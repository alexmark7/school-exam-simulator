import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.js.14-strings';
const b = poolBuilder('web1', noteId, ['web1.js-variables-scope']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Quotes and template literals
    b.output({
      slug: 'template-interpolation',
      section: 'Quotes and template literals',
      code: 'const name = "Alex";\nconst price = 20;\nconsole.log(`${name} pays ${price + 5} kr.`);',
      options: ['Alex pays 25 kr.', 'Alex pays 20 + 5 kr.', '${name} pays ${price + 5} kr.', 'Alex pays price kr.'],
      answer: 0,
      explanation: {
        en: 'A template literal evaluates every ${...} expression, so price + 5 becomes 25. Ordinary quotes would print the text literally instead.',
        da: 'En template literal evaluerer hvert ${...}-udtryk, så price + 5 bliver 25. Almindelige anførselstegn ville udskrive teksten bogstaveligt i stedet.',
      },
    }),
    b.single({
      slug: 'escape-newline',
      section: 'Quotes and template literals',
      prompt: {
        en: 'Which string makes console.log print first on one line and second on the next line?',
        da: 'Hvilken streng får console.log til at udskrive first på én linje og second på den næste?',
      },
      options: [
        { en: '"first\\nsecond"', da: '"first\\nsecond"' },
        { en: '"first\\tsecond"', da: '"first\\tsecond"' },
        { en: '"first\\\\nsecond"', da: '"first\\\\nsecond"' },
        { en: '"first second"', da: '"first second"' },
      ],
      answer: 0,
      explanation: {
        en: '\\n is the escape sequence for a newline. \\t inserts a tab, a doubled backslash produces a literal backslash, and a plain space stays on the same line.',
        da: '\\n er escape-sekvensen for et linjeskift. \\t indsætter en tab, en dobbelt backslash giver en bogstavelig backslash, og et almindeligt mellemrum bliver på samme linje.',
      },
    }),
    b.bug({
      slug: 'template-uses-single-quotes',
      section: 'Quotes and template literals',
      prompt: {
        en: 'The code should log Hi, Alex!, but it logs the placeholder text unchanged. Mark the line with the bug.',
        da: 'Koden skal logge Hi, Alex!, men den logger pladsholderteksten uændret. Markér linjen med fejlen.',
      },
      code: 'const name = "Alex";\nconst greeting = \'Hi, ${name}!\';\nconsole.log(greeting);',
      line: 2,
      explanation: {
        en: 'With single quotes, `${name}` is printed as text. Replace both single quotes around the greeting with backticks so JavaScript inserts the value of `name`.',
        da: 'Med enkelte anførselstegn udskrives `${name}` som tekst. Erstat begge anførselstegn omkring hilsenen med backticks, så JavaScript indsætter værdien af `name`.',
      },
    }),
    b.single({
      slug: 'newline-in-template',
      section: 'Quotes and template literals',
      prompt: {
        en: 'Which string can contain a literal line break without an escape sequence?',
        da: 'Hvilken streng kan indeholde et rigtigt linjeskift uden en escape-sekvens?',
      },
      options: [
        { en: 'A template literal in backticks', da: 'En template literal i backticks' },
        { en: 'A string in single quotes', da: 'En streng i enkelte anførselstegn' },
        { en: 'A string in double quotes', da: 'En streng i dobbelte anførselstegn' },
        { en: 'Only a string built with String.fromCharCode', da: 'Kun en streng bygget med String.fromCharCode' },
      ],
      answer: 0,
      explanation: {
        en: 'A template literal may span several lines, and the line break becomes part of the string. Ordinary quoted strings need \\n for a newline.',
        da: 'En template literal kan spænde over flere linjer, og linjeskiftet bliver en del af strengen. Almindelige strenge med anførselstegn kræver \\n for et linjeskift.',
      },
    }),

    // `length` and indexing
    b.output({
      slug: 'length-and-indexes',
      section: '`length` and indexing',
      prompt: {
        en: 'The final console.log prints an empty line.',
        da: 'Det sidste console.log udskriver en tom linje.',
      },
      code: 'const text = "Hello";\nconsole.log(text.length);\nconsole.log(text[1]);\nconsole.log(text.at(-1));\nconsole.log(text.charAt(20));',
      options: ['5\ne\no\n', '5\nH\no\nundefined', '4\ne\no\n', '5\ne\nH\n'],
      answer: 0,
      explanation: {
        en: '`length` is `5`, index `1` is `e`, `at(-1)` counts from the end and gives `o`. `charAt` outside the string returns an empty string, so the last line is blank.',
        da: '`length` er `5`, indeks `1` er `e`, `at(-1)` tæller fra slutningen og giver `o`. `charAt` uden for strengen returnerer en tom streng, så den sidste linje er tom.',
      },
    }),
    b.single({
      slug: 'out-of-range-bracket',
      section: '`length` and indexing',
      prompt: {
        en: 'What is the difference between text[20] and text.charAt(20) for a five-character string?',
        da: 'Hvad er forskellen på text[20] og text.charAt(20) for en streng på fem tegn?',
      },
      options: [
        { en: 'text[20] is undefined; text.charAt(20) is an empty string.', da: 'text[20] er undefined; text.charAt(20) er en tom streng.' },
        { en: 'Both are undefined.', da: 'Begge er undefined.' },
        { en: 'text[20] is an empty string; text.charAt(20) is undefined.', da: 'text[20] er en tom streng; text.charAt(20) er undefined.' },
        { en: 'Both throw a RangeError.', da: 'Begge kaster en RangeError.' },
      ],
      answer: 0,
      explanation: {
        en: 'Bracket access and at() give undefined for an index outside the string, while charAt() returns "". Neither throws.',
        da: 'Klammeadgang og at() giver undefined for et indeks uden for strengen, mens charAt() returnerer "". Ingen af dem kaster en fejl.',
      },
    }),
    b.single({
      slug: 'emoji-length',
      section: '`length` and indexing',
      prompt: {
        en: 'Why is "😀".length 2 rather than 1?',
        da: 'Hvorfor er "😀".length 2 og ikke 1?',
      },
      options: [
        { en: 'length counts UTF-16 code units, and this character needs two.', da: 'length tæller UTF-16-kodeenheder, og dette tegn kræver to.' },
        { en: 'The emoji is stored as two separate characters with a space between.', da: 'Emojien gemmes som to separate tegn med et mellemrum imellem.' },
        { en: 'length always adds one for the string terminator.', da: 'length lægger altid én til for strengens afslutning.' },
        { en: 'Emoji are excluded from length and counted twice instead.', da: 'Emoji er udelukket fra length og tælles i stedet dobbelt.' },
      ],
      answer: 0,
      explanation: {
        en: 'A JavaScript string is a sequence of UTF-16 code units, not visible characters. This emoji lies outside the basic plane and takes two code units, so length is 2.',
        da: 'En JavaScript-streng er en sekvens af UTF-16-kodeenheder, ikke synlige tegn. Denne emoji ligger uden for det grundlæggende plan og fylder to kodeenheder, så length er 2.',
      },
    }),
    b.typed({
      slug: 'last-character',
      section: '`length` and indexing',
      prompt: {
        en: 'Assume text is nonempty and contains only ASCII characters. Get its last character with at(-1), slice(-1), or an index based on text.length.',
        da: 'Antag, at text ikke er tom og kun indeholder ASCII-tegn. Hent det sidste tegn med at(-1), slice(-1) eller et indeks beregnet ud fra text.length.',
      },
      code: 'const last = {{answer}};',
      expected: 'text.at(-1)',
      alternatives: ['text.slice(-1)', 'text[text.length - 1]'],
      codeCheck:
        'const text = "Hello";\nconst last = {{answer}};\nif (last !== "o") throw new Error(`last was ${last}`);',
      explanation: {
        en: 'at(-1) counts one step from the end. slice(-1) and text[text.length - 1] are equally correct ways to reach the same character.',
        da: 'at(-1) tæller et skridt fra slutningen. slice(-1) og text[text.length - 1] er lige så korrekte måder at nå det samme tegn.',
      },
    }),

    // Searching
    b.output({
      slug: 'search-results',
      section: 'Searching',
      code: 'const text = "Hello world";\nconsole.log(text.includes("World"));\nconsole.log(text.startsWith("He"));\nconsole.log(text.indexOf("world"));\nconsole.log(text.indexOf("Java"));',
      options: ['false\ntrue\n6\n-1', 'true\ntrue\n6\n-1', 'false\ntrue\n-1\n-1', 'false\ntrue\n6\n0'],
      answer: 0,
      explanation: {
        en: 'The searches are case-sensitive. "World" does not match "world", and "He" matches the start. indexOf finds "world" at index 6 and returns -1 for the missing "Java".',
        da: 'Søgningerne skelner mellem store og små bogstaver. "World" matcher ikke "world", og "He" matcher starten. indexOf finder "world" ved indeks 6 og giver -1, fordi "Java" mangler.',
      },
    }),
    b.single({
      slug: 'index-zero-falsy',
      section: 'Searching',
      prompt: {
        en: 'Why is `if (text.indexOf("Hi"))` a bug when `text` may start with `"Hi"`?',
        da: 'Hvorfor er `if (text.indexOf("Hi"))` en fejl, når `text` kan starte med `"Hi"`?',
      },
      options: [
        { en: 'indexOf returns 0 for a match at the start, and 0 is falsy.', da: 'indexOf returnerer 0 for et match i starten, og 0 bliver til false i en betingelse.' },
        { en: 'indexOf returns undefined for a match at the start.', da: 'indexOf returnerer undefined for et match i starten.' },
        { en: 'indexOf returns -1 for a match at the start.', da: 'indexOf returnerer -1 for et match i starten.' },
        { en: 'indexOf returns a string, which is always truthy.', da: 'indexOf returnerer en streng, som altid er sand.' },
      ],
      answer: 0,
      explanation: {
        en: 'A match at position `0` gives `0`, which is falsy, so the condition takes the false branch. A missing substring gives `-1`, which is truthy, so it takes the true branch. Compare with `!== -1`, or use `includes()`.',
        da: 'Et match på position `0` giver `0`, som bliver til false, så betingelsen vælger den falske gren. En manglende delstreng giver `-1`, som er truthy, så den vælger den sande gren. Sammenlign med `!== -1`, eller brug `includes()`.',
      },
    }),
    { ...b.multi({
      slug: 'search-methods',
      section: 'Searching',
      prompt: {
        en: 'Which methods return a boolean that says whether a string contains, starts with, or ends with the given text? Select all that apply.',
        da: 'Hvilke metoder returnerer en boolesk værdi, der angiver, om en streng indeholder, begynder med eller slutter med den angivne tekst? Vælg alle relevante svar.',
      },
      options: [
        { en: 'includes()', da: 'includes()' },
        { en: 'startsWith()', da: 'startsWith()' },
        { en: 'endsWith()', da: 'endsWith()' },
        { en: 'indexOf()', da: 'indexOf()' },
        { en: 'charAt()', da: 'charAt()' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'includes, startsWith and endsWith return true or false. indexOf returns a number position, and charAt returns a character.',
        da: 'includes, startsWith og endsWith returnerer true eller false. indexOf returnerer en numerisk position, og charAt returnerer et tegn.',
      },
    }), retired: true },
    b.multi({
      slug: 'search-methods.v2',
      section: 'Searching',
      prompt: {
        en: 'Which expressions evaluate to true? Select all that apply.',
        da: 'Hvilke udtryk evaluerer til true? Vælg alle, der passer.',
      },
      code: 'const file = "report.pdf";',
      options: [
        { en: 'file.startsWith("rep")', da: 'file.startsWith("rep")' },
        { en: 'file.endsWith(".PDF")', da: 'file.endsWith(".PDF")' },
        { en: 'file.includes("port")', da: 'file.includes("port")' },
        { en: 'file.indexOf(".pdf") === 6', da: 'file.indexOf(".pdf") === 6' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'startsWith("rep") is true. endsWith(".PDF") is false because search methods are case-sensitive; the file ends with .pdf. includes("port") is true, and indexOf(".pdf") returns 6, so the equality is true.',
        da: 'startsWith("rep") er sand. endsWith(".PDF") er falsk, fordi søgningen skelner mellem store og små bogstaver; filen slutter med .pdf. includes("port") er sand, og indexOf(".pdf") returnerer 6, så ligheden er sand.',
      },
    }),

    // `slice()` and `substring()`
    b.output({
      slug: 'slice-negative-and-substring',
      section: '`slice()` and `substring()`',
      code: 'const text = "JavaScript";\nconsole.log(text.slice(0, 4));\nconsole.log(text.slice(-6));\nconsole.log(text.substring(4, 10));\nconsole.log(text.substring(10, 4));',
      options: ['Java\nScript\nScript\nScript', 'Java\nScript\nScript\nJava', 'Java\nScript\ntext\nScript', 'Java\nvaScript\nScript\nScript'],
      answer: 0,
      explanation: {
        en: 'slice(0, 4) gives Java, and slice(-6) gives Script. substring(4, 10) gives Script, and substring swaps its arguments when start is greater, so substring(10, 4) gives Script too.',
        da: 'slice(0, 4) giver Java, og slice(-6) giver Script. substring(4, 10) giver Script, og substring bytter argumenterne, når start er størst, så substring(10, 4) også giver Script.',
      },
    }),
    b.single({
      slug: 'substring-negative-index',
      section: '`slice()` and `substring()`',
      prompt: {
        en: 'What does "JavaScript".substring(-3) return?',
        da: 'Hvad returnerer "JavaScript".substring(-3)?',
      },
      options: [
        { en: 'The whole string, because a negative index is treated as 0.', da: 'Hele strengen, fordi et negativt indeks behandles som 0.' },
        { en: 'The last three characters, because the index counts from the end.', da: 'De sidste tre tegn, fordi indekset tæller fra slutningen.' },
        { en: 'An empty string, because a negative index is invalid.', da: 'En tom streng, fordi et negativt indeks er ugyldigt.' },
        { en: 'It throws a RangeError.', da: 'Den kaster en RangeError.' },
      ],
      answer: 0,
      explanation: {
        en: 'substring treats negative indexes as 0, so substring(-3) is substring(0) and returns the whole string. slice(-3) would return the last three characters.',
        da: 'substring behandler negative indeks som 0, så substring(-3) er substring(0) og returnerer hele strengen. slice(-3) ville returnere de sidste tre tegn.',
      },
    }),
    b.single({
      slug: 'slice-end-exclusive',
      section: '`slice()` and `substring()`',
      prompt: {
        en: 'What is "abcdef".slice(1, 3)?',
        da: 'Hvad er "abcdef".slice(1, 3)?',
      },
      options: [
        { en: '"bc"', da: '"bc"' },
        { en: '"bcd"', da: '"bcd"' },
        { en: '"ab"', da: '"ab"' },
        { en: '"c"', da: '"c"' },
      ],
      answer: 0,
      explanation: {
        en: 'slice starts at index 1 (b) and stops before index 3 (d), so the result is bc. Both slice and substring exclude the end index.',
        da: 'slice starter på indeks 1 (b) og stopper før indeks 3 (d), så resultatet er bc. Både slice og substring udelader slutindekset.',
      },
    }),
    b.bug({
      slug: 'substring-negative-intent',
      section: '`slice()` and `substring()`',
      prompt: {
        en: 'The code should log the last four characters, "ript", but it logs the whole string. Mark the line with the bug.',
        da: 'Koden skal logge de sidste fire tegn, "ript", men den logger hele strengen. Markér linjen med fejlen.',
      },
      code: 'const text = "JavaScript";\nconst tail = text.substring(-4);\nconsole.log(tail);',
      line: 2,
      explanation: {
        en: 'substring turns a negative index into 0, so it returns everything. Counting from the end needs slice(-4).',
        da: 'substring gør et negativt indeks til 0 og returnerer derfor alt. Optælling fra slutningen kræver slice(-4).',
      },
    }),

    // Case and whitespace
    b.output({
      slug: 'trim-and-case',
      section: 'Case and whitespace',
      code: 'const text = "  Hello  ";\nconsole.log(`[${text.trim()}]`);\nconsole.log(text.trim().toLowerCase());\nconsole.log(`[${text.trimStart()}]`);',
      options: ['[Hello]\nhello\n[Hello  ]', '[Hello]\nhello\n[Hello]', '[  Hello]\nhello\n[Hello  ]', '[Hello]\nHELLO\n[Hello  ]'],
      answer: 0,
      explanation: {
        en: 'trim removes whitespace on both sides, and toLowerCase lowercases the result. trimStart removes only the leading spaces, so two trailing spaces remain.',
        da: 'trim fjerner mellemrum på begge sider, og toLowerCase gør resultatet med små bogstaver. trimStart fjerner kun de ledende mellemrum, så to afsluttende mellemrum er tilbage.',
      },
    }),
    b.single({
      slug: 'trim-internal-space',
      section: 'Case and whitespace',
      prompt: {
        en: 'What does "a  b".trim() return?',
        da: 'Hvad returnerer "a  b".trim()?',
      },
      options: [
        { en: '"a  b"', da: '"a  b"' },
        { en: '"a b"', da: '"a b"' },
        { en: '"ab"', da: '"ab"' },
        { en: '"  a  b  "', da: '"  a  b  "' },
      ],
      answer: 0,
      explanation: {
        en: 'trim removes whitespace only at the start and end. The double space inside the string is untouched.',
        da: 'trim fjerner kun mellemrum i starten og slutningen. Det dobbelte mellemrum inde i strengen er urørt.',
      },
    }),
    { ...b.matrix({
      slug: 'case-and-whitespace-facts',
      section: 'Case and whitespace',
      prompt: {
        en: 'Is each statement about strings true or false?',
        da: 'Er hvert udsagn om strenge sandt eller falsk?',
      },
      rows: [
        [{ en: 'toUpperCase() changes the original string.', da: 'toUpperCase() ændrer den oprindelige streng.' }, 1],
        [{ en: 'trimEnd() removes whitespace only from the end.', da: 'trimEnd() fjerner kun mellemrum i slutningen.' }, 0],
        [{ en: 'A string method can return a new string and leave the original intact.', da: 'En strengmetode kan returnere en ny streng og lade originalen være uændret.' }, 0],
        [{ en: 'toLowerCase() converts digits to letters.', da: 'toLowerCase() konverterer cifre til bogstaver.' }, 1],
      ],
      explanation: {
        en: 'Strings are immutable, so case methods return new strings. trimEnd affects one side only, and toLowerCase leaves digits and other non-letters alone.',
        da: 'Strenge er immutable, så metoder til store og små bogstaver returnerer nye strenge. trimEnd påvirker kun den ene side, og toLowerCase lader cifre og andre ikke-bogstaver være.',
      },
    }), retired: true },
    b.multi({
      slug: 'case-and-whitespace-facts.v2',
      section: 'Case and whitespace',
      prompt: {
        en: 'Which statements about the code are true? Select all that apply.',
        da: 'Hvilke udsagn om koden er sande? Vælg alle, der passer.',
      },
      code: 'const text = "  Hello  ";\nconst upper = text.toUpperCase();\nconst trimmed = text.trimEnd();\nconsole.log(text === upper);\nconsole.log(trimmed);\nconsole.log("A1".toLowerCase());',
      options: [
        { en: 'text is unchanged after toUpperCase().', da: 'text er uændret efter toUpperCase().' },
        { en: 'trimEnd() removes the leading spaces.', da: 'trimEnd() fjerner de ledende mellemrum.' },
        { en: 'trimEnd() removes the trailing spaces.', da: 'trimEnd() fjerner de afsluttende mellemrum.' },
        { en: '"A1".toLowerCase() returns "a1".', da: '"A1".toLowerCase() returnerer "a1".' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'Strings are immutable, so upper is a new string and text still has its original spaces. trimEnd() removes only the trailing spaces, leaving the leading ones. toLowerCase() changes letters and leaves the digit 1 unchanged.',
        da: 'Strenge er immutable, så upper er en ny streng, og text har stadig sine oprindelige mellemrum. trimEnd() fjerner kun de afsluttende mellemrum og lader de ledende være. toLowerCase() ændrer bogstaver og lader cifferet 1 være.',
      },
    }),

    // Replacing text
    b.output({
      slug: 'replace-first-only',
      section: 'Replacing text',
      code: 'const text = "red red blue";\nconsole.log(text.replace("red", "green"));\nconsole.log(text.replaceAll("red", "green"));',
      options: ['green red blue\ngreen green blue', 'green green blue\ngreen green blue', 'green red blue\ngreen red blue', 'red red blue\ngreen green blue'],
      answer: 0,
      explanation: {
        en: 'replace with a string search changes only the first match. replaceAll changes every match, and the original text is unchanged either way.',
        da: 'replace med en strengsøgning ændrer kun det første match. replaceAll ændrer alle match, og den oprindelige tekst er uændret i begge tilfælde.',
      },
    }),
    b.single({
      slug: 'global-regex-replace',
      section: 'Replacing text',
      prompt: {
        en: 'Which call replaces every "a" in text without using replaceAll?',
        da: 'Hvilket kald erstatter hvert "a" i text uden at bruge replaceAll?',
      },
      options: [
        { en: 'text.replace(/a/g, "-")', da: 'text.replace(/a/g, "-")' },
        { en: 'text.replace(/a/, "-")', da: 'text.replace(/a/, "-")' },
        { en: 'text.replace("a", "-")', da: 'text.replace("a", "-")' },
        { en: 'text.replaceAll(/a/, "-")', da: 'text.replaceAll(/a/, "-")' },
      ],
      answer: 0,
      explanation: {
        en: 'A regex with the g flag replaces every match. Without g only the first match changes, and replaceAll rejects a non-global regex with a TypeError.',
        da: 'Et regex med g-flag erstatter alle match. Uden g ændres kun det første match, og replaceAll afviser et regex uden g med en TypeError.',
      },
    }),
    b.bug({
      slug: 'replaceall-nonglobal-regex',
      section: 'Replacing text',
      prompt: {
        en: 'The code should replace all dashes, but it throws a TypeError. Mark the line with the bug.',
        da: 'Koden skal erstatte alle bindestreger, men den kaster en TypeError. Markér linjen med fejlen.',
      },
      code: 'const text = "a-b-c";\nconst result = text.replaceAll(/-/, "*");\nconsole.log(result);',
      line: 2,
      explanation: {
        en: 'replaceAll with a regex requires the global flag. /-/ is not global, so it needs to be /-/g or a plain string "-".',
        da: 'replaceAll med et regex kræver det globale flag. /-/ er ikke globalt, så det skal være /-/g eller en almindelig streng "-".',
      },
    }),

    // Splitting and joining
    b.output({
      slug: 'split-then-join',
      section: 'Splitting and joining',
      code: 'const words = "HTML CSS JavaScript".split(" ");\nconsole.log(words.length);\nconsole.log(words.join(" / "));\nconsole.log("a,b,c".split(",").join("-"));',
      options: ['3\nHTML / CSS / JavaScript\na-b-c', '3\nHTML / CSS / JavaScript\na,b,c', '2\nHTML / CSS / JavaScript\na-b-c', '3\nHTMLCSSJavaScript\na-b-c'],
      answer: 0,
      explanation: {
        en: 'split returns an array of three words, and join puts the given separator between them. Splitting on comma and joining on dash chains a new string.',
        da: 'split returnerer et array med tre ord, og join sætter den angivne separator mellem dem. Split på komma og join på bindestreg giver en ny streng.',
      },
    }),
    b.single({
      slug: 'join-empty-separator',
      section: 'Splitting and joining',
      prompt: {
        en: 'What is ["a", "b", "c"].join("")?',
        da: 'Hvad er ["a", "b", "c"].join("")?',
      },
      options: [
        { en: '"abc"', da: '"abc"' },
        { en: '"a b c"', da: '"a b c"' },
        { en: '"a,b,c"', da: '"a,b,c"' },
        { en: 'An array of three strings', da: 'Et array med tre strenge' },
      ],
      answer: 0,
      explanation: {
        en: 'join is an array method that returns a string. An empty separator places nothing between the items, giving "abc".',
        da: 'join er en array-metode, der returnerer en streng. En tom separator sætter intet mellem elementerne, hvilket giver "abc".',
      },
    }),
    b.typed({
      slug: 'split-words',
      section: 'Splitting and joining',
      prompt: {
        en: 'Write the expression that splits text into words on single spaces.',
        da: 'Skriv udtrykket, der splitter text i ord på enkelte mellemrum.',
      },
      code: 'const words = {{answer}};',
      expected: 'text.split(" ")',
      alternatives: ["text.split(' ')"],
      codeCheck:
        'const text = "one two three";\nconst words = {{answer}};\nif (!Array.isArray(words) || words.length !== 3 || words[2] !== "three") throw new Error("split words");',
      explanation: {
        en: 'text.split(" ") splits at each space and returns the pieces in an array. words.join(" ") puts one space between the pieces to rebuild the original string.',
        da: 'text.split(" ") deler teksten ved hvert mellemrum og returnerer delene i et array. words.join(" ") sætter et mellemrum mellem delene og samler den oprindelige streng igen.',
      },
    }),

    // Padding and repeating
    b.output({
      slug: 'padding-and-repeat',
      section: 'Padding and repeating',
      code: 'console.log("7".padStart(3, "0"));\nconsole.log("Hi".padEnd(5, "."));\nconsole.log("ha".repeat(3));',
      options: ['007\nHi...\nhahaha', '0007\nHi..\nhahaha', '007\nHi.\nhaha', '7\nHi...\nhahaha'],
      answer: 0,
      explanation: {
        en: 'padStart and padEnd take the target total length, not the number of characters to add. repeat takes a repetition count.',
        da: 'padStart og padEnd tager den samlede mållængde, ikke antallet af tegn der skal tilføjes. repeat tager et antal gentagelser.',
      },
    }),
    b.single({
      slug: 'padding-already-long',
      section: 'Padding and repeating',
      prompt: {
        en: 'What is "12345".padStart(3, "0")?',
        da: 'Hvad er "12345".padStart(3, "0")?',
      },
      options: [
        { en: '"12345", because padding never shortens a string', da: '"12345", fordi padding aldrig forkorter en streng' },
        { en: '"00012345", because three zeros are added', da: '"00012345", fordi der tilføjes tre nuller' },
        { en: '"345", because the string is cut to the target length', da: '"345", fordi strengen klippes til mållængden' },
        { en: '"12345000", because padding fills from the other side', da: '"12345000", fordi padding fylder fra den anden side' },
      ],
      answer: 0,
      explanation: {
        en: 'Padding adds characters only until the target length is reached. A string that is already longer is returned unchanged.',
        da: 'Padding tilføjer kun tegn, indtil mållængden er nået. En streng, der allerede er længere, returneres uændret.',
      },
    }),
    b.multi({
      slug: 'pad-vs-repeat',
      section: 'Padding and repeating',
      prompt: {
        en: 'Which returns a string of total length 5 starting from "ab"? Select all that apply.',
        da: 'Hvilke returnerer en streng med samlet længde 5 ud fra "ab"? Vælg alle, der passer.',
      },
      code: 'const text = "ab";',
      options: [
        { en: 'text.padEnd(5, "x")', da: 'text.padEnd(5, "x")' },
        { en: 'text.repeat(5)', da: 'text.repeat(5)' },
        { en: 'text.padStart(5, "0")', da: 'text.padStart(5, "0")' },
        { en: 'text.padEnd(3, "x")', da: 'text.padEnd(3, "x")' },
        { en: 'text.repeat(3)', da: 'text.repeat(3)' },
      ],
      answers: [0, 2],
      explanation: {
        en: 'padEnd(5, "x") gives "abxxx" and padStart(5, "0") gives "000ab". padEnd(3, "x") gives three characters. repeat(5) and repeat(3) give ten and six, respectively.',
        da: 'padEnd(5, "x") giver "abxxx", og padStart(5, "0") giver "000ab". padEnd(3, "x") giver tre tegn. repeat(5) og repeat(3) giver henholdsvis ti og seks.',
      },
    }),

    // Comparing and converting
    b.output({
      slug: 'string-number-addition',
      section: 'Comparing and converting',
      code: 'const quantity = "5";\nconsole.log(quantity + 2);\nconsole.log(Number(quantity) + 2);',
      options: ['52\n7', '7\n7', '52\n52', 'NaN\n7'],
      answer: 0,
      explanation: {
        en: 'With a string on the left, + concatenates, so "5" + 2 gives "52". Number("5") converts first, so the second result is numeric 7.',
        da: 'Med en streng til venstre sammenkæder +, så "5" + 2 giver "52". Number("5") konverterer først, så det andet resultat er tallet 7.',
      },
    }),
    b.single({
      slug: 'locale-compare-sorting',
      section: 'Comparing and converting',
      prompt: {
        en: 'Why sort names with (a, b) => a.localeCompare(b) instead of default sort?',
        da: 'Hvorfor sortere navne med (a, b) => a.localeCompare(b) i stedet for standard-sort?',
      },
      options: [
        { en: 'localeCompare compares in a language-aware way, while default sort uses code-unit order.', da: 'localeCompare sammenligner sprogbevidst, mens standard-sort bruger kodeenhedsrækkefølge.' },
        { en: 'localeCompare is the only comparator that accepts two strings.', da: 'localeCompare er den eneste komparator, der accepterer to strenge.' },
        { en: 'Default sort cannot order strings at all, only numbers.', da: 'Standard-sort kan slet ikke sortere strenge, kun tal.' },
        { en: 'localeCompare changes both strings to uppercase first.', da: 'localeCompare ændrer først begge strenge til store bogstaver.' },
      ],
      answer: 0,
      explanation: {
        en: 'Default sort orders by UTF-16 code units, which can put accented or differently cased letters in surprising places. localeCompare follows the language rules.',
        da: 'Standard-sort sorterer efter UTF-16-kodeenheder, hvilket kan placere bogstaver med accent eller forskellige store og små bogstaver overraskende. localeCompare følger sprogets regler.',
      },
    }),
    b.bug({
      slug: 'concat-instead-of-add',
      section: 'Comparing and converting',
      prompt: {
        en: 'The total should be the number 7, but it becomes the text 52. Mark the line with the bug.',
        da: 'Totalen skal være tallet 7, men den bliver teksten 52. Markér linjen med fejlen.',
      },
      code: 'const quantity = "5";\nconst total = quantity + 2;\nconsole.log(total);',
      line: 2,
      explanation: {
        en: 'With a string on one side, + concatenates instead of adding. Convert first, for example Number(quantity) + 2, so the result is numeric 7.',
        da: 'Med en streng på den ene side sammenkæder + i stedet for at lægge sammen. Konverter først, for eksempel Number(quantity) + 2, så resultatet er tallet 7.',
      },
    }),
    b.output({
      slug: 'exact-string-equality',
      section: 'Comparing and converting',
      code: 'const a = "Hello";\nconst b = "hello";\nconsole.log(a === b);\nconsole.log(a === "Hello");',
      options: ['false\ntrue', 'true\ntrue', 'false\nfalse', 'true\nfalse'],
      answer: 0,
      explanation: {
        en: '=== compares exact string contents, and the two values differ in case, so a === b is false. Comparing a with identical contents gives true.',
        da: '=== sammenligner det nøjagtige strengindhold, og de to værdier er forskellige i store og små bogstaver, så a === b er false. Sammenligning af a med identisk indhold giver true.',
      },
    }),
  ],
};
