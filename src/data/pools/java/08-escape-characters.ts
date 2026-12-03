import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'java.08-escape-characters';
const b = poolBuilder('pro1', noteId, ['pro1.s02']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Common Escape Characters
    b.single({
      slug: 'path-with-backslashes',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Which String literal prints exactly the path C:\\temp\\notes?',
        da: 'Hvilken String-literale udskriver præcis stien C:\\temp\\notes?',
      },
      options: [
        { en: '"C:\\\\temp\\\\notes"', da: '"C:\\\\temp\\\\notes"' },
        { en: '"C:\\temp\\notes"', da: '"C:\\temp\\notes"' },
        { en: '"C:\\\\temp\\notes"', da: '"C:\\\\temp\\notes"' },
        { en: '"C:\\\\temp\\\\notes\\\\"', da: '"C:\\\\temp\\\\notes\\\\"' },
      ],
      answer: 0,
      explanation: {
        en: 'Every backslash that should be printed is written as \\\\ in the literal, so C:\\\\temp\\\\notes prints C:\\temp\\notes. With single backslashes, \\t becomes a tab and \\n starts a new line instead.',
        da: 'Hver backslash, der skal udskrives, skrives som \\\\ i literalen, så C:\\\\temp\\\\notes udskriver C:\\temp\\notes. Med enkelte backslashes bliver \\t til en tabulator, og \\n starter en ny linje i stedet.',
      },
    }),
    b.output({
      slug: 'quotes-and-backslash-output',
      section: 'Common Escape Characters',
      code: 'System.out.println("He said, \\"Run!\\"");\nSystem.out.println("Path: C:\\\\Java\\\\bin");',
      options: [
        'He said, "Run!"\nPath: C:\\Java\\bin',
        'He said, \\"Run!\\"\nPath: C:\\Java\\bin',
        'He said, "Run!"\nPath: C:\\\\Java\\\\bin',
        'He said, \\"Run!\\"\nPath: C:\\\\Java\\\\bin',
      ],
      answer: 0,
      explanation: {
        en: '\\" is replaced by an ordinary double quote, and each \\\\ by one backslash, so the escape backslashes disappear from the output. Nothing is printed with the backslash still in front of the quote or the path.',
        da: '\\" erstattes af et almindeligt dobbelt anførselstegn, og hver \\\\ af én backslash, så escape-backslashene forsvinder fra outputtet. Intet udskrives med backslashen foran anførselstegnet eller stien.',
      },
    }),
    b.output({
      slug: 'doubled-backslash-before-n',
      section: 'Common Escape Characters',
      code: 'System.out.println("A\\\\nB");\nSystem.out.println("C\\nD");',
      options: ['A\\nB\nC\nD', 'A\nB\nC\nD', 'A\\\\nB\nC\nD', 'AnB\nC\nD'],
      answer: 0,
      explanation: {
        en: 'In "A\\\\nB" the first backslash escapes the second, so one backslash is printed and the n is an ordinary letter. Only the single \\n in the second line is the newline escape.',
        da: 'I "A\\\\nB" escaper den første backslash den anden, så der udskrives én backslash, og n er et almindeligt bogstav. Kun det enkelte \\n på den anden linje er escape-sekvensen for en ny linje.',
      },
    }),
    b.typed({
      slug: 'char-apostrophe',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Declare a char variable named apostrophe that holds a single quote character.',
        da: 'Deklarér en char-variabel med navnet apostrophe, der indeholder tegnet apostrof.',
      },
      code: 'static void printApostrophe() {\n{{answer}}\n    System.out.println(apostrophe);\n}',
      expected: "char apostrophe = '\\'';",
      codeCheck:
        "public class Main {\n    static void printApostrophe() {\n        {{answer}}\n        if (apostrophe != '\\'') throw new AssertionError(\"apostrophe\");\n        System.out.println(apostrophe);\n    }\n\n    public static void main(String[] args) {\n        printApostrophe();\n    }\n}",
      explanation: {
        en: "A char literal is wrapped in single quotes, so the apostrophe itself must be escaped as \\'. Writing ''' would leave an empty char literal and an extra quote.",
        da: "En char-literale er omgivet af enkelte anførselstegn, så apostroffen skal skrives som \\'. Skriver man ''', får man en tom char-literale og et ekstra anførselstegn.",
      },
    }),
    b.typed({
      slug: 'string-with-double-quotes',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Declare a String variable named message containing exactly: She said, "Hello!"',
        da: 'Deklarér en String-variabel med navnet message, der indeholder præcis: She said, "Hello!"',
      },
      code: 'static void printMessage() {\n{{answer}}\n    System.out.println(message);\n}',
      expected: 'String message = "She said, \\"Hello!\\"";',
      codeCheck:
        'public class Main {\n    static void printMessage() {\n        {{answer}}\n        if (!message.equals("She said, \\"Hello!\\"")) throw new AssertionError("message");\n        System.out.println(message);\n    }\n\n    public static void main(String[] args) {\n        printMessage();\n    }\n}',
      explanation: {
        en: 'The double quotes around Hello! are part of the text, so they are escaped with \\". The outer quotes only delimit the String and are never printed.',
        da: 'Dobbeltanførselstegnene omkring Hello! er en del af teksten og skal derfor skrives med escape som \\". De yderste anførselstegn afgrænser kun Stringen og bliver ikke udskrevet.',
      },
    }),
    b.bug({
      slug: 'unescaped-inner-quotes',
      section: 'Common Escape Characters',
      prompt: {
        en: 'The method should print She said, "Hello!", but the code does not compile. Mark the line with the bug.',
        da: 'Metoden skal udskrive She said, "Hello!", men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void printQuote() {\n    System.out.println("She said, "Hello!"");\n    System.out.println("Done");\n}',
      line: 2,
      explanation: {
        en: 'The compiler reads the String as "She said, " and then expects a + or ;, so the inner quotes must be escaped as \\"Hello!\\". The last println is fine.',
        da: 'Compileren læser Stringen som "She said, " og forventer derefter et + eller ;, så de indre anførselstegn skal skrives som \\"Hello!\\". Den sidste println er korrekt.',
      },
    }),
    b.match({
      slug: 'escapes-to-characters',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Match each escape sequence with the character it represents.',
        da: 'Match hver escape-sekvens med det tegn, den repræsenterer.',
      },
      pairs: [
        [{ code: '\\"' }, { en: 'Double quote "', da: 'Dobbelt anførselstegn "' }],
        [{ code: "\\'" }, { en: "Single quote '", da: "Enkelt anførselstegn '" }],
        [{ code: '\\\\' }, { en: 'Backslash \\', da: 'Backslash \\' }],
        [{ code: '\\n' }, { en: 'New line', da: 'Ny linje' }],
        [{ code: '\\t' }, { en: 'Tab', da: 'Tabulator' }],
      ],
      explanation: {
        en: 'A backslash introduces each escape: \\" gives a double quote, \\\' a single quote, \\\\ a backslash, \\n a new line and \\t a tab.',
        da: 'En backslash indleder hver escape: \\" giver et dobbelt anførselstegn, \\\' en apostrof, \\\\ en backslash, \\n en ny linje og \\t en tabulator.',
      },
    }),
    b.matrix({
      slug: 'escape-facts',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Is each statement about escape sequences true or false?',
        da: 'Er hvert udsagn om escape-sekvenser sandt eller falsk?',
      },
      rows: [
        [{ en: 'An escape sequence starts with a backslash.', da: 'En escape-sekvens starter med en backslash.' }, 0],
        [{ en: 'The escape \\\\ prints a single backslash.', da: 'Escapen \\\\ udskriver én backslash.' }, 0],
        [{ en: 'The escape \\n starts a new line in the output.', da: 'Escapen \\n starter en ny linje i output.' }, 0],
        [
          {
            en: 'A single quote inside a double-quoted String must be escaped.',
            da: 'En apostrof inde i en String med dobbelte anførselstegn skal skrives med en escape.',
          },
          1,
        ],
        [
          {
            en: "The escape \\' is useful in a char literal for an apostrophe.",
            da: "Escapen \\' er nyttig i en char-literale til en apostrof.",
          },
          0,
        ],
      ],
      explanation: {
        en: 'Escapes begin with a backslash: \\\\ prints one backslash and \\n starts a new line. An apostrophe needs no escape inside a double-quoted String, but it does inside a char literal.',
        da: 'Escape-sekvenser begynder med en backslash: \\\\ udskriver én backslash, og \\n starter en ny linje. En apostrof kræver ingen escape inde i en String med dobbelte anførselstegn, men det gør den i en char-literale.',
      },
    }),
    b.multi({
      slug: 'literals-that-compile',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Which of these declarations are valid Java? Select all that apply.',
        da: 'Hvilke af disse deklarationer er gyldige i Java? Vælg alle, der passer.',
      },
      options: [
        { en: "char backslash = '\\\\';", da: "char backslash = '\\\\';" },
        { en: 'String name = "It\'s Alex";', da: 'String name = "It\'s Alex";' },
        { en: "char tab = '\\t';", da: "char tab = '\\t';" },
        { en: 'String quote = "She said "hi"";', da: 'String quote = "She said "hi"";' },
        { en: 'String path = "C:\\Users";', da: 'String path = "C:\\Users";' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: "A char can hold an escaped backslash or tab, and an apostrophe is legal inside a double-quoted String. The fourth option ends the String at the inner quotes, and \\U is not a valid escape, so the last two do not compile.",
        da: "En char kan indeholde en escapet backslash eller en tabulator, og en apostrof er lovlig inde i en String med dobbelte anførselstegn. Den fjerde mulighed afslutter Stringen ved de indre anførselstegn, og \\U er ikke en gyldig escape, så de sidste to kan ikke kompilere.",
      },
    }),
    b.categorise({
      slug: 'valid-or-invalid-literals',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Decide whether each literal is valid Java or would fail to compile.',
        da: 'Afgør, om hver literale er gyldig Java, eller om den ikke kan kompilere.',
      },
      categories: [
        { en: 'Valid', da: 'Gyldig' },
        { en: 'Does not compile', da: 'Kan ikke kompilere' },
      ],
      items: [
        [{ en: '"First\\nSecond"', da: '"First\\nSecond"' }, 0],
        [{ en: '"It\'s fine"', da: '"It\'s fine"' }, 0],
        [{ en: '"100% \\\\ done"', da: '"100% \\\\ done"' }, 0],
        [{ en: '"C:\\temp"', da: '"C:\\temp"' }, 0],
        [{ en: "char c = ''';", da: "char c = ''';" }, 1],
        [{ en: '"Ends with \\"', da: '"Ends with \\"' }, 1],
      ],
      explanation: {
        en: "The escapes \\n, \\' and \\\\ are legal, and \\t is legal too, so \"C:\\temp\" compiles even though it does not print the path. An empty char literal and a String whose closing quote is escaped do not compile.",
        da: "Escape-sekvenserne \\n, \\' og \\\\ er lovlige, og \\t er også lovlig, så \"C:\\temp\" kompilerer, selv om den ikke udskriver stien. En tom char-literale og en String, hvor det afsluttende anførselstegn er escapet, kan ikke kompilere.",
      },
    }),
    b.annotate({
      slug: 'label-escaped-parts',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'String quote = "She said, \\"Hi!\\"";\nString path = "C:\\\\temp";\nchar tab = \'\\t\';',
      targets: [
        { text: '\\"Hi!\\"', label: 'the escaped quotes' },
        { text: 'C:\\\\temp', label: 'the path' },
        { text: "'\\t'", label: 'the tab char' },
      ],
      annotations: [
        {
          en: 'Contains escaped double quotes, so they are printed as part of the text',
          da: 'Indeholder escapede dobbeltanførselstegn, så de udskrives som en del af teksten',
        },
        {
          en: 'Contains a doubled backslash, which prints one backslash',
          da: 'Indeholder en fordoblet backslash, som udskriver én backslash',
        },
        {
          en: 'A char literal holding a tab character',
          da: 'En char-literale, der indeholder et tabulator-tegn',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The quote marks around Hi! must be escaped to stay inside the String, \\\\ in the path prints one backslash, and \\t inside a char literal is a single tab character.',
        da: 'Anførselstegnene omkring Hi! skal skrives med escape for at blive inde i Stringen, \\\\ i stien udskriver én backslash, og \\t i en char-literale er ét tabulator-tegn.',
      },
    }),
    b.tokens({
      slug: 'newline-escape-token',
      section: 'Common Escape Characters',
      prompt: {
        en: 'Complete the statement so First and Second are printed on two separate lines.',
        da: 'Udfyld sætningen, så First og Second bliver udskrevet på to forskellige linjer.',
      },
      code: 'System.out.println("First{{esc}}Second");',
      tokens: ['\\n', '\\t', '\\\\', '\\"'],
      answers: { esc: 0 },
      explanation: {
        en: '\\n is the escape for a new line, so Second starts on the next line. \\t would keep both words on one line with a tab between them.',
        da: '\\n er escape-sekvensen for en ny linje, så Second starter på næste linje. \\t ville beholde begge ord på samme linje med en tabulator imellem.',
      },
    }),
    b.single({
      slug: 'length-of-double-backslash-n',
      section: 'Common Escape Characters',
      prompt: {
        en: 'How many characters does the String literal "\\\\n" contain?',
        da: 'Hvor mange tegn indeholder String-literalen "\\\\n"?',
      },
      code: 'String text = "\\\\n";',
      options: [
        { en: '2: a backslash and the letter n', da: '2: en backslash og bogstavet n' },
        { en: '1: a newline character', da: '1: et linjeskifttegn' },
        { en: '3: two backslashes and the letter n', da: '3: to backslashes og bogstavet n' },
        { en: 'It does not compile, because a String cannot contain a backslash.', da: 'Den kan ikke kompilere, fordi en String ikke kan indeholde en backslash.' },
      ],
      answer: 0,
      explanation: {
        en: 'The first backslash escapes the second, so the String holds one backslash followed by an ordinary n. Only a single \\n would be the one-character newline escape.',
        da: 'Den første backslash escaper den anden, så Stringen indeholder én backslash efterfulgt af et almindeligt n. Kun et enkelt \\n ville være escape-sekvensen for ét linjeskifttegn.',
      },
    }),
    b.bug({
      slug: 'tab-in-path',
      section: 'Common Escape Characters',
      prompt: {
        en: 'The method should print the path C:\\temp on one line, but it prints C: followed by a tab and then emp. Mark the line with the bug.',
        da: 'Metoden skal udskrive stien C:\\temp på én linje, men den udskriver C: efterfulgt af en tabulator og derefter emp. Markér linjen med fejlen.',
      },
      code: 'static void printPath() {\n    System.out.println("C:\\temp");\n    System.out.println("End");\n}',
      line: 2,
      explanation: {
        en: 'In "C:\\temp" the sequence \\t is read as a tab, not as a backslash and a t. The backslash must be doubled: "C:\\\\temp".',
        da: 'I "C:\\temp" læses sekvensen \\t som en tabulator og ikke som en backslash og et t. Backslashen skal fordobles: "C:\\\\temp".',
      },
    }),
    b.output({
      slug: 'tab-between-columns',
      section: 'Common Escape Characters',
      prompt: {
        en: 'The tab is shown as → in the options.',
        da: 'Tabulatoren vises som → i svarmulighederne.',
      },
      code: 'System.out.println("Name\\tAge");\nSystem.out.println("Alex\\t25");',
      run: 'System.out.println("Name\\tAge".replace("\\t", "\\u2192"));\nSystem.out.println("Alex\\t25".replace("\\t", "\\u2192"));',
      options: ['Name→Age\nAlex→25', 'Name\\tAge\nAlex\\t25', 'Name Age\nAlex 25', 'Name→AgeAlex→25'],
      answer: 0,
      explanation: {
        en: '\\t inserts one tab character between the two words, so they line up in two columns. It is not printed as the letters backslash and t, and println still ends each line.',
        da: '\\t indsætter ét tabulator-tegn mellem de to ord, så de står i to kolonner. Det udskrives ikke som bogstaverne backslash og t, og println afslutter stadig hver linje.',
      },
    }),
    b.output({
      slug: 'newline-inside-println',
      section: 'Common Escape Characters',
      prompt: {
        en: 'The first statement uses print instead of println.',
        da: 'Den første sætning bruger print i stedet for println.',
      },
      code: 'System.out.print("A\\nB");\nSystem.out.println("C");\nSystem.out.println("D\\nE");',
      options: ['A\nBC\nD\nE', 'A\nB\nC\nD\nE', 'AB\nC\nDE', 'A\\nB\nC\nD\\nE'],
      answer: 0,
      explanation: {
        en: 'The \\n in the text breaks the line, but print adds no break after B, so C continues on that same line. The last println adds its own break after E.',
        da: '\\n i teksten bryder linjen, men print tilføjer ikke et skift efter B, så C fortsætter på samme linje. Den sidste println tilføjer selv et skift efter E.',
      },
    }),
  ],
};
