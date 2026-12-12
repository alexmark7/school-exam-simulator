import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.13-string-methods';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s02']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `length()`
    b.output({
      slug: 'length-hello',
      section: '`length()`',
      code: 'String text = "Hello";\nSystem.out.println(text.length());',
      options: ['5', '4', '6', 'Hello'],
      answer: 0,
      explanation: {
        en: 'length() counts the UTF-16 code units of the String, and each letter in "Hello" takes one, so "Hello" holds 5. The method returns an int, so 5 is printed, not the text itself.',
        da: 'length() tæller strengens UTF-16-kodeenheder, og hvert bogstav i "Hello" fylder én, så "Hello" indeholder 5. Metoden returnerer et int, så der udskrives 5 og ikke selve teksten.',
      },
    }),
    b.single({
      slug: 'length-emoji',
      section: '`length()`',
      prompt: {
        en: 'This line prints 5, not 4. Why?',
        da: 'Denne linje udskriver 5 og ikke 4. Hvorfor?',
      },
      code: 'System.out.println("Hi 😀".length());',
      options: [
        {
          en: 'The 😀 takes up two UTF-16 code units; each of the other characters takes one.',
          da: '😀 fylder to UTF-16-kodeenheder; hvert af de andre tegn fylder én.',
        },
        {
          en: 'length() counts UTF-8 bytes, and the emoji fills four of them.',
          da: 'length() tæller UTF-8-bytes, og emojien fylder fire af dem.',
        },
        {
          en: 'length() counts words, and "Hi" and the emoji make two.',
          da: 'length() tæller ord, og "Hi" og emojien giver to.',
        },
        { en: 'The space is counted twice.', da: 'Mellemrummet tælles dobbelt.' },
      ],
      answer: 0,
      explanation: {
        en: 'length() counts UTF-16 code units, and an emoji such as 😀 is stored as two of them, so 1 + 1 + 1 + 2 = 5. Bytes and words are not what it counts.',
        da: 'length() tæller UTF-16-kodeenheder, og en emoji som 😀 gemmes som to af dem, så 1 + 1 + 1 + 2 = 5. Bytes og ord er ikke det, den tæller.',
      },
    }),

    // `toUpperCase()`
    b.output({
      slug: 'uppercase-discarded',
      section: '`toUpperCase()`',
      code: 'String name = "Alice";\nname.toUpperCase();\nSystem.out.println(name);',
      options: ['Alice', 'ALICE', 'alice', 'null'],
      answer: 0,
      explanation: {
        en: 'Strings are immutable: toUpperCase() returns a String that contains the uppercase text and leaves the original unchanged, and here the result is discarded, so name still holds "Alice". To keep the change, write name = name.toUpperCase().',
        da: 'Strenge er immutable (uforanderlige): toUpperCase() returnerer en String med den store tekst og efterlader originalen uændret, og her bliver resultatet kasseret, så name indeholder stadig "Alice". Vil man gemme resultatet, skal der stå name = name.toUpperCase().',
      },
    }),
    b.single({
      slug: 'uppercase-assign',
      section: '`toUpperCase()`',
      prompt: {
        en: 'Assume the default locale is English. Which statement makes name hold "ALICE"?',
        da: 'Antag, at standardlokaliteten er engelsk. Hvilken sætning får name til at indeholde "ALICE"?',
      },
      code: 'String name = "alice";',
      options: [
        { en: 'name = name.toUpperCase();', da: 'name = name.toUpperCase();' },
        { en: 'name.toUpperCase();', da: 'name.toUpperCase();' },
        { en: 'name = toUpperCase(name);', da: 'name = toUpperCase(name);' },
        { en: 'toUpperCase(name);', da: 'toUpperCase(name);' },
      ],
      answer: 0,
      explanation: {
        en: 'With an English default locale, name.toUpperCase() returns "ALICE". Assign the result back to name to keep it. There is no separate toUpperCase(name) method in this example.',
        da: 'Med engelsk som standardsprog returnerer name.toUpperCase() "ALICE". Tildel resultatet til name for at gemme det. Der findes ingen separat toUpperCase(name)-metode i eksemplet.',
      },
    }),

    // `toLowerCase()`
    b.typed({
      slug: 'lowercase-accepts-any-case',
      section: '`toLowerCase()`',
      prompt: {
        en: 'Complete the method so "YES", "yes" and "Yes" all count as yes. The answer is one call to toLowerCase() with no arguments. The input is not null.',
        da: 'Færdiggør metoden, så "YES", "yes" og "Yes" alle tæller som ja. Svaret er ét kald til toLowerCase() uden argumenter. Inputtet er ikke null.',
      },
      code: 'static boolean isYes(String input) {\n    return input.{{answer}}.equals("yes");\n}',
      expected: 'toLowerCase()',
      codeCheck:
        'public class Main {\n    static boolean isYes(String input) {\n        return input.{{answer}}.equals("yes");\n    }\n\n    public static void main(String[] args) {\n        if (!isYes("YES")) throw new AssertionError("YES should count as yes");\n        if (!isYes("yes")) throw new AssertionError("yes should count as yes");\n        if (!isYes("Yes")) throw new AssertionError("Yes should count as yes");\n        if (isYes("no")) throw new AssertionError("no should not count as yes");\n        if (isYes("")) throw new AssertionError("empty should not count as yes");\n    }\n}',
      explanation: {
        en: 'toLowerCase() returns the lowercase form, so every capitalisation becomes "yes" before the comparison. A direct "YES".equals("yes") would be false, because comparisons are case-sensitive.',
        da: 'toLowerCase() returnerer formen med små bogstaver, så alle varianter bliver "yes", før der sammenlignes. En direkte "YES".equals("yes") ville give false, fordi sammenligningen skelner mellem store og små bogstaver.',
      },
    }),
    b.output({
      slug: 'lowercase-email',
      section: '`toLowerCase()`',
      code: 'String email = "Alex@Example.dk";\nSystem.out.println(email.toLowerCase());',
      options: ['alex@example.dk', 'ALEX@EXAMPLE.DK', 'Alex@example.dk', 'Alex@Example.dk'],
      answer: 0,
      explanation: {
        en: 'toLowerCase() turns every letter into its lowercase form, so the capital A and the capital E of the domain become lowercase too. Punctuation such as @ and the dot is unchanged.',
        da: 'toLowerCase() gør alle bogstaver små, så det store A og domænets store E også bliver små. Tegnsætning som @ og punktum ændres ikke.',
      },
    }),

    // `contains()`
    b.matrix({
      slug: 'contains-true-false',
      section: '`contains()`',
      prompt: {
        en: 'Given `String text = "Hello";`, is each expression true or false?',
        da: 'For `String text = "Hello";`: Er hvert udtryk sandt eller falsk?',
      },
      rows: [
        [{ en: 'text.contains("ell")', da: 'text.contains("ell")' }, 0],
        [{ en: 'text.contains("EL")', da: 'text.contains("EL")' }, 1],
        [{ en: 'text.contains("hello")', da: 'text.contains("hello")' }, 1],
        [{ en: 'text.contains("Hello")', da: 'text.contains("Hello")' }, 0],
      ],
      explanation: {
        en: 'contains() searches for the exact sequence anywhere in the String and compares characters exactly: "ell" and "Hello" occur, while "EL" and "hello" have different cases.',
        da: 'contains() søger efter den præcise sekvens et vilkårligt sted i strengen og sammenligner tegnene præcist: "ell" og "Hello" optræder, mens "EL" og "hello" har andre store og små bogstaver.',
      },
    }),
    b.single({
      slug: 'contains-invalid-email',
      section: '`contains()`',
      prompt: {
        en: 'A form field is invalid when the typed email does not contain an "@". Which condition tests exactly that?',
        da: 'Et formularfelt er ugyldigt, når den indtastede e-mail ikke indeholder et "@". Hvilken betingelse tester præcis det?',
      },
      options: [
        { en: '!email.contains("@")', da: '!email.contains("@")' },
        { en: 'email.startsWith("@")', da: 'email.startsWith("@")' },
        { en: 'email.contains("@")', da: 'email.contains("@")' },
        { en: 'email.contains("@") == -1', da: 'email.contains("@") == -1' },
      ],
      answer: 0,
      explanation: {
        en: 'contains() returns a boolean that is true when "@" is found, so the negation ! is true exactly when it is missing. startsWith() only examines the start, and a boolean cannot be compared with the number -1.',
        da: 'contains() returnerer en boolean, der er true, når "@" findes, så negationen ! er sand, netop når den mangler. startsWith() ser kun på begyndelsen, og en boolean kan ikke sammenlignes med tallet -1.',
      },
    }),

    // `startsWith()` and `endsWith()`
    b.matrix({
      slug: 'startsend-true-false',
      section: '`startsWith()` and `endsWith()`',
      prompt: {
        en: 'Given `String file = "report.txt";`, is each expression true or false?',
        da: 'For `String file = "report.txt";`: Er hvert udtryk sandt eller falsk?',
      },
      rows: [
        [{ en: 'file.startsWith("re")', da: 'file.startsWith("re")' }, 0],
        [{ en: 'file.endsWith(".txt")', da: 'file.endsWith(".txt")' }, 0],
        [{ en: 'file.endsWith("txt.")', da: 'file.endsWith("txt.")' }, 1],
        [{ en: 'file.startsWith(".txt")', da: 'file.startsWith(".txt")' }, 1],
      ],
      explanation: {
        en: 'startsWith() checks the first characters and endsWith() the last. The name starts with "re" and ends with ".txt"; "txt." and ".txt" in the wrong places do not match.',
        da: 'startsWith() tjekker de første tegn, og endsWith() tjekker de sidste. Navnet begynder med "re" og slutter med ".txt"; "txt." og ".txt" på de forkerte steder passer ikke.',
      },
    }),
    b.single({
      slug: 'endswith-pdf',
      section: '`startsWith()` and `endsWith()`',
      prompt: {
        en: 'A download is accepted only when the file name ends with ".pdf". Which call should the check use?',
        da: 'En download accepteres kun, når filnavnet slutter med ".pdf". Hvilket kald skal kontrollen bruge?',
      },
      options: [
        { en: 'name.endsWith(".pdf")', da: 'name.endsWith(".pdf")' },
        { en: 'name.contains(".pdf")', da: 'name.contains(".pdf")' },
        { en: 'name.startsWith(".pdf")', da: 'name.startsWith(".pdf")' },
        { en: 'name.equals(".pdf")', da: 'name.equals(".pdf")' },
      ],
      answer: 0,
      explanation: {
        en: '"Ends with .pdf" is exactly what endsWith() tests on the last characters. contains() would also accept "notes.pdf.bak", startsWith() looks at the beginning, and equals() demands the whole name to be ".pdf".',
        da: '"Slutter med .pdf" er præcis det, endsWith() tester på de sidste tegn. contains() ville også acceptere "notes.pdf.bak", startsWith() kigger på begyndelsen, og equals() kræver, at hele navnet er ".pdf".',
      },
    }),

    // `charAt()`
    b.output({
      slug: 'charat-indexes',
      section: '`charAt()`',
      code: 'String text = "Exam";\nSystem.out.println(text.charAt(0));\nSystem.out.println(text.charAt(3));',
      options: ['E\nm', 'E\na', 'x\nm', 'a\nm'],
      answer: 0,
      explanation: {
        en: 'Indexes start at 0: charAt(0) is the first character "E" and charAt(3) is the fourth character "m". "Exam" uses the indexes 0 to 3.',
        da: 'Indeks starter ved 0: charAt(0) er det første tegn "E", og charAt(3) er det fjerde tegn "m". "Exam" bruger indeks 0 til 3.',
      },
    }),
    b.bug({
      slug: 'charat-first-letter',
      section: '`charAt()`',
      prompt: {
        en: 'The program should print the first letter of the name ("N"). Mark the line with the bug.',
        da: 'Programmet skal udskrive det første bogstav i navnet ("N"). Markér linjen med fejlen.',
      },
      code: '// Print the first letter of the name\nString name = "Nadia";\nSystem.out.println(name.charAt(1));',
      line: 3,
      explanation: {
        en: 'Line 3 reads index 1, which is the second letter "a". Indexes start at 0, so the first letter is name.charAt(0).',
        da: 'Linje 3 læser indeks 1, som er det andet bogstav "a". Indeks starter ved 0, så det første bogstav er name.charAt(0).',
      },
    }),
    b.typed({
      slug: 'charat-last-character',
      section: '`charAt()`',
      prompt: {
        en: 'Complete the index expression so last becomes the last UTF-16 code unit of text, no matter how long text is. The text is not empty.',
        da: 'Færdiggør indeksudtrykket, så last bliver den sidste UTF-16-kodeenhed i text, uanset hvor lang den er. Strengen text er ikke tom.',
      },
      code: 'String text = "Hello";\nchar last = text.charAt({{answer}});',
      expected: 'text.length() - 1',
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        String text = "Hello";\n        char last = text.charAt({{answer}});\n        if (last != \'o\') throw new AssertionError("last of Hello: " + last);\n        text = "AB";\n        if (text.charAt({{answer}}) != \'B\') throw new AssertionError("last of AB");\n    }\n}',
      explanation: {
        en: 'The last code unit sits one below the length: for "Hello" length() is 5 and the last index is 4. charAt(text.length()) would fall outside the String and crash. An empty String has no last index, and some characters take two code units.',
        da: 'Den sidste kodeenhed ligger én under længden: for "Hello" er length() 5, og det sidste indeks er 4. charAt(text.length()) ville falde uden for strengen og give en fejl. En tom streng har intet sidste indeks, og nogle tegn fylder to kodeenheder.',
      },
    }),

    // `substring()`
    b.output({
      slug: 'substring-ell',
      section: '`substring()`',
      code: 'String text = "Hello";\nSystem.out.println(text.substring(1, 4));',
      options: ['ell', 'ello', 'el', 'Hell'],
      answer: 0,
      explanation: {
        en: 'substring(1, 4) starts at index 1 (included) and stops before index 4 (not included), giving e, l, l. Including index 4 would give "ello".',
        da: 'substring(1, 4) starter på indeks 1 (medregnet) og stopper før indeks 4 (ikke medregnet), så der kommer e, l, l. Med indeks 4 med ville resultatet være "ello".',
      },
    }),
    retire(b.typed({
      slug: 'substring-first-name',
      section: '`substring()`',
      prompt: {
        en: 'Complete the call so firstName becomes "Anna" while fullName stays unchanged.',
        da: 'Færdiggør kaldet, så firstName bliver "Anna", mens fullName forbliver uændret.',
      },
      code: 'String fullName = "Anna Jensen";\nString firstName = fullName.substring({{answer}});',
      expected: '0, 4',
      alternatives: ['0, fullName.indexOf(" ")'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        String fullName = "Anna Jensen";\n        String firstName = fullName.substring({{answer}});\n        if (!"Anna".equals(firstName)) throw new AssertionError("firstName: " + firstName);\n        if (!fullName.equals("Anna Jensen")) throw new AssertionError("fullName changed: " + fullName);\n    }\n}',
      explanation: {
        en: 'The start index is included and the end index is not, so the letters at indexes 0-3 are kept: "Anna". substring returns a new String and leaves fullName alone.',
        da: 'Startindekset er medregnet, og slutindekset er ikke, så bogstaverne på indeks 0-3 beholdes: "Anna". substring returnerer en ny String og efterlader fullName uændret.',
      },
    })),
    b.typed({
      slug: 'substring-first-name-equivalents',
      section: '`substring()`',
      prompt: {
        en: 'Complete the call so `firstName` becomes `"Anna"` and `fullName` stays unchanged. Use `0` as the starting index. You can also find the end index with `indexOf` or `lastIndexOf`.',
        da: 'Fuldfør kaldet, så `firstName` bliver `"Anna"`, og `fullName` beholder sin værdi. Brug `0` som startindeks. Du kan også finde slutindekset med `indexOf` eller `lastIndexOf`.',
      },
      code: 'String fullName = "Anna Jensen";\nString firstName = fullName.substring({{answer}});',
      expected: '0, 4',
      alternatives: ['0, fullName.indexOf(" ")', '0, fullName.lastIndexOf(" ")'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        String fullName = "Anna Jensen";\n        String firstName = fullName.substring({{answer}});\n        if (!"Anna".equals(firstName)) throw new AssertionError("firstName: " + firstName);\n        if (!fullName.equals("Anna Jensen")) throw new AssertionError("fullName changed: " + fullName);\n    }\n}',
      explanation: {
        en: 'The start index is included and the end index is not, so the letters at indexes 0-3 are kept: "Anna". The end index can also be found with indexOf(" ") or lastIndexOf(" "), because this name has only one space. substring returns a new String and leaves fullName alone.',
        da: 'Startindekset er medregnet, og slutindekset er ikke, så bogstaverne på indeks 0-3 beholdes: "Anna". Slutindekset kan også findes med indexOf(" ") eller lastIndexOf(" "), fordi navnet kun har ét mellemrum. substring returnerer en ny String og efterlader fullName uændret.',
      },
    }),
    b.bug({
      slug: 'substring-first-two',
      section: '`substring()`',
      prompt: {
        en: 'start should hold the first two letters of text ("He"). Mark the line with the bug.',
        da: 'start skal indeholde de to første bogstaver i text ("He"). Markér linjen med fejlen.',
      },
      code: '// start should hold "He"\nString text = "Hello";\nString start = text.substring(1, 2);\nSystem.out.println(start);',
      line: 3,
      explanation: {
        en: 'Line 3 takes the characters from index 1 up to (not including) 2, which is only "e". Indexes start at 0, so the first two letters are text.substring(0, 2).',
        da: 'Linje 3 tager tegnene fra indeks 1 til (men ikke med) 2, hvilket kun er "e". Indeks starter ved 0, så de to første bogstaver er text.substring(0, 2).',
      },
    }),

    // `indexOf()`
    b.output({
      slug: 'indexof-first-occurrence',
      section: '`indexOf()`',
      code: 'String text = "Hello";\nSystem.out.println(text.indexOf("l"));',
      options: ['2', '3', '-1', '0'],
      answer: 0,
      explanation: {
        en: 'indexOf() returns the index of the first occurrence: the first "l" sits at index 2. The second "l" at index 3 is not reported.',
        da: 'indexOf() returnerer indekset for den første forekomst: det første "l" ligger på indeks 2. Det andet "l" på indeks 3 bliver ikke rapporteret.',
      },
    }),
    b.output({
      slug: 'indexof-not-found',
      section: '`indexOf()`',
      code: 'String text = "banana";\nSystem.out.println(text.indexOf("kiwi"));',
      options: ['-1', '0', '6', 'null'],
      answer: 0,
      explanation: {
        en: 'When the text cannot be found, indexOf() returns -1 as a signal. It never returns 0, null or the length for a missing text.',
        da: 'Når teksten ikke findes, returnerer indexOf() -1 som signal. Den returnerer aldrig 0, null eller længden for en manglende tekst.',
      },
    }),
    b.multi({
      slug: 'indexof-print-2',
      section: '`indexOf()`',
      prompt: {
        en: 'Which statements print 2? Select all that apply.',
        da: 'Hvilke sætninger udskriver 2? Vælg alle, der passer.',
      },
      code: 'String text = "Hello";',
      options: [
        { en: 'System.out.println(text.indexOf("l"));', da: 'System.out.println(text.indexOf("l"));' },
        { en: 'System.out.println(text.indexOf("ll"));', da: 'System.out.println(text.indexOf("ll"));' },
        { en: 'System.out.println(text.indexOf("L"));', da: 'System.out.println(text.indexOf("L"));' },
        { en: 'System.out.println(text.charAt(2));', da: 'System.out.println(text.charAt(2));' },
        { en: 'System.out.println(text.length());', da: 'System.out.println(text.length());' },
      ],
      answers: [0, 1],
      explanation: {
        en: '"l" and "ll" both first occur at index 2, so both print 2. "L" is not found (-1), charAt(2) prints the character l, and length() prints 5.',
        da: '"l" og "ll" optræder begge første gang på indeks 2, så begge udskriver 2. "L" findes ikke (-1), charAt(2) udskriver tegnet l, og length() udskriver 5.',
      },
    }),
    b.single({
      slug: 'indexof-presence-test',
      section: '`indexOf()`',
      prompt: {
        en: 'Which condition is true exactly when text contains the substring "java" somewhere?',
        da: 'Hvilken betingelse er sand, netop når text indeholder delstrengen "java" et vilkårligt sted?',
      },
      options: [
        { en: 'text.indexOf("java") != -1', da: 'text.indexOf("java") != -1' },
        { en: 'text.indexOf("java") > 0', da: 'text.indexOf("java") > 0' },
        { en: 'text.indexOf("java") == 0', da: 'text.indexOf("java") == 0' },
        { en: 'text.indexOf("java") != 0', da: 'text.indexOf("java") != 0' },
      ],
      answer: 0,
      explanation: {
        en: 'A hit gives its index, and -1 means "not found", so != -1 is true exactly when the substring is present. The search is case-sensitive, and it also matches inside "javascript". > 0 misses the text at index 0, == 0 only accepts the very first position, and != 0 is also true when the text is missing (-1 is not 0).',
        da: 'Et hit giver sit indeks, og -1 betyder "ikke fundet", så != -1 er sand, netop når delstrengen er der. Søgningen skelner mellem store og små bogstaver, og den rammer også inde i "javascript". > 0 misser teksten på indeks 0, == 0 accepterer kun den allerførste position, og != 0 er også sand, når teksten mangler (-1 er ikke 0).',
      },
    }),

    // `replace()`
    b.output({
      slug: 'replace-all-occurrences',
      section: '`replace()`',
      code: 'String word = "hello";\nSystem.out.println(word.replace("l", "L"));',
      options: ['heLLo', 'heLlo', 'hello', 'heLo'],
      answer: 0,
      explanation: {
        en: 'replace() swaps every occurrence of the old text for the new one: both l characters become L, giving heLLo. The original word is untouched.',
        da: 'replace() bytter hver forekomst af den gamle tekst ud med den nye: begge l-tegn bliver til L, så der kommer heLLo. word selv ændres ikke.',
      },
    }),
    b.output({
      slug: 'replace-no-match',
      section: '`replace()`',
      code: 'String text = "Hello";\nString result = text.replace("z", "y");\nSystem.out.println(result);',
      options: ['Hello', 'Helly', 'null', 'Helo'],
      answer: 0,
      explanation: {
        en: 'No character matches "z", so replace() has nothing to change: it returns a String with the same content as the original. The result is never null.',
        da: 'Ingen tegn passer med "z", så replace() har intet at ændre: den returnerer en String med samme indhold som originalen. Resultatet er aldrig null.',
      },
    }),
    b.bug({
      slug: 'replace-discarded',
      section: '`replace()`',
      prompt: {
        en: 'clean should return the text with every space changed to a hyphen, but it returns the text unchanged. Mark the line with the bug.',
        da: 'clean skal returnere teksten med hvert mellemrum lavet om til en bindestreg, men den returnerer teksten uændret. Markér linjen med fejlen.',
      },
      code: 'static String clean(String text) {\n    text.replace(" ", "-");\n    return text;\n}',
      line: 2,
      explanation: {
        en: 'Line 2 computes the replaced String and discards it: Strings are immutable, so text never changes by itself. Store the result, for example text = text.replace(" ", "-"), and return it.',
        da: 'Linje 2 beregner den erstattede String og kasserer den: strenge er immutable, så text ændrer sig aldrig af sig selv. Gem resultatet, for eksempel text = text.replace(" ", "-"), og returnér det.',
      },
    }),

    // `trim()`
    b.output({
      slug: 'trim-both-ends',
      section: '`trim()`',
      code: 'String text = "  Hello  ";\nSystem.out.println("[" + text.trim() + "]");',
      options: ['[Hello]', '[  Hello  ]', '[Hello  ]', '[  Hello]'],
      answer: 0,
      explanation: {
        en: 'trim() removes the spaces at both ends; the brackets show that the result starts and ends with H and o. The original text keeps its spaces.',
        da: 'trim() fjerner mellemrummene i begge ender; klammerne viser, at resultatet begynder og slutter med H og o. Den oprindelige tekst beholder sine mellemrum.',
      },
    }),
    b.output({
      slug: 'trim-tabs-and-inner-spaces',
      section: '`trim()`',
      code: 'String text = "\\t Hi  there \\n";\nSystem.out.println("[" + text.trim() + "]");',
      options: ['[Hi  there]', '[Hi there]', '[Hi  there ]', '[Hi there ]'],
      answer: 0,
      explanation: {
        en: 'trim() removes the leading and trailing code units at or below U+0020, so the space, the tab and the line break disappear too. The two spaces inside are kept, and trim() does not remove every kind of Unicode whitespace.',
        da: 'trim() fjerner de ledende og afsluttende kodeenheder på eller under U+0020, så mellemrummet, tabulatoren og linjeskiftet forsvinder også. De to mellemrum indeni bliver, og trim() fjerner ikke al slags Unicode-hvidrum.',
      },
    }),

    // Return Types
    b.match({
      slug: 'return-type-of-call',
      section: 'Return Types',
      prompt: {
        en: 'Match each call to the type of its result.',
        da: 'Match hvert kald med typen af dets resultat.',
      },
      pairs: [
        [{ code: 'text.length()' }, { en: 'int', da: 'int' }],
        [{ code: 'text.charAt(2)' }, { en: 'char', da: 'char' }],
        [{ code: 'text.contains("a")' }, { en: 'boolean', da: 'boolean' }],
        [{ code: 'text.substring(0, 2)' }, { en: 'String', da: 'String' }],
      ],
      explanation: {
        en: 'length() returns an int, charAt() returns a char, contains() returns a boolean, and substring() returns a String.',
        da: 'length() returnerer et int, charAt() returnerer et char, contains() returnerer en boolean, og substring() returnerer en String.',
      },
    }),
    b.categorise({
      slug: 'return-type-sort',
      section: 'Return Types',
      prompt: {
        en: 'Sort each method by the type it returns.',
        da: 'Sortér hver metode efter den type, den returnerer.',
      },
      categories: [
        { en: 'int', da: 'int' },
        { en: 'boolean', da: 'boolean' },
        { en: 'String', da: 'String' },
      ],
      items: [
        [{ en: 'length()', da: 'length()' }, 0],
        [{ en: 'indexOf()', da: 'indexOf()' }, 0],
        [{ en: 'contains()', da: 'contains()' }, 1],
        [{ en: 'startsWith()', da: 'startsWith()' }, 1],
        [{ en: 'endsWith()', da: 'endsWith()' }, 1],
        [{ en: 'toUpperCase()', da: 'toUpperCase()' }, 2],
        [{ en: 'replace()', da: 'replace()' }, 2],
        [{ en: 'trim()', da: 'trim()' }, 2],
      ],
      explanation: {
        en: 'The counting and searching methods (length, indexOf) return int, the checking methods (contains, startsWith, endsWith) return boolean, and the methods producing new text (toUpperCase, replace, trim) return String.',
        da: 'Metoderne, der tæller og søger (length, indexOf), returnerer int, metoderne, der tjekker noget (contains, startsWith, endsWith), returnerer boolean, og metoderne, der laver ny tekst (toUpperCase, replace, trim), returnerer String.',
      },
    }),
    b.single({
      slug: 'return-type-int-variable',
      section: 'Return Types',
      prompt: {
        en: 'Which declaration compiles?',
        da: 'Hvilken deklaration kompilerer?',
      },
      code: 'String text = "Hello";',
      options: [
        { en: 'int n = text.length();', da: 'int n = text.length();' },
        { en: 'int n = text.contains("a");', da: 'int n = text.contains("a");' },
        { en: 'int n = text.toUpperCase();', da: 'int n = text.toUpperCase();' },
        { en: 'int n = text.trim();', da: 'int n = text.trim();' },
      ],
      answer: 0,
      explanation: {
        en: 'length() returns an int, so it fits in an int variable. contains() returns a boolean, and toUpperCase() and trim() return Strings — neither can be stored in an int.',
        da: 'length() returnerer et int, så det kan gemmes i en int-variabel. contains() returnerer en boolean, og toUpperCase() og trim() returnerer Strings — ingen af delene kan gemmes som int.',
      },
    }),
  ],
};
