/**
 * Practice questions for the note "Java Components / 03 Commands".
 *
 * The checker compiles Java with `javac --release 17`, so the Java 25+ `IO`
 * class may only appear in code that is shown to the learner, never in code
 * that the checker runs. The one output question that shows `IO.println`
 * proves its keyed output with a `run:` program that prints the same lines
 * using `System.out.println`.
 */
import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'java.03-commands';
const b = poolBuilder('pro1', noteId, ['pro1.s01']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Output
    b.output({
      slug: 'io-and-system-print',
      section: 'Output',
      code: 'IO.println("Hello");\nSystem.out.println("Hello");',
      run: 'System.out.println("Hello");\nSystem.out.println("Hello");',
      options: ['Hello\nHello', 'HelloHello', 'Hello', 'Hello Hello'],
      answer: 0,
      explanation: {
        en: 'Both statements print Hello and then a line break. IO.println is the Java 25 way of doing what System.out.println has always done.',
        da: 'Begge sætninger udskriver Hello og derefter et linjeskift. IO.println er Java 25-måden at gøre det, som System.out.println altid har gjort.',
      },
    }),
    b.single({
      slug: 'older-java-print',
      section: 'Output',
      prompt: {
        en: 'The program must also run on Java versions older than 25, before the IO class existed. Which line prints Hello?',
        da: 'Programmet skal også kunne køre på Java-versioner ældre end 25, før IO-klassen fandtes. Hvilken linje udskriver Hello?',
      },
      options: [
        { en: 'System.out.println("Hello");', da: 'System.out.println("Hello");' },
        { en: 'IO.println("Hello");', da: 'IO.println("Hello");' },
        { en: 'System.println("Hello");', da: 'System.println("Hello");' },
        { en: 'console.println("Hello");', da: 'console.println("Hello");' },
      ],
      answer: 0,
      explanation: {
        en: 'IO.println was introduced in Java 25. System.out.println works in older Java versions too, so it is the safe choice. The last two lines do not exist in Java.',
        da: 'IO.println blev introduceret i Java 25. System.out.println virker også i ældre Java-versioner, så det er det sikre valg. De to sidste linjer findes ikke i Java.',
      },
    }),
    b.typed({
      slug: 'print-hello-statement',
      section: 'Output',
      prompt: {
        en: 'Write the statement that prints Hello on its own line using System.out.',
        da: 'Skriv sætningen, der udskriver Hello på sin egen linje med System.out.',
      },
      code: 'public class Main {\n    public static void main(String[] args) {\n        {{answer}}\n    }\n}',
      expected: 'System.out.println("Hello");',
      alternatives: ['System.out.print("Hello\\n");'],
      codeCheck:
        'import java.io.ByteArrayOutputStream;\nimport java.io.PrintStream;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream original = System.out;\n        ByteArrayOutputStream buffer = new ByteArrayOutputStream();\n        System.setOut(new PrintStream(buffer, true));\n        {{answer}}\n        System.setOut(original);\n        String printed = buffer.toString().replace("\\r\\n", "\\n");\n        if (!printed.equals("Hello\\n")) throw new AssertionError("printed: <" + printed + ">");\n    }\n}',
      explanation: {
        en: 'System.out.println prints its text and then a line break, so Hello stands alone on the line. The text must be in double quotes.',
        da: 'System.out.println udskriver sin tekst og derefter et linjeskift, så Hello står alene på linjen. Teksten skal stå i dobbelte anførselstegn.',
      },
    }),

    // Comments
    b.output({
      slug: 'block-comment-skips-code',
      section: 'Comments',
      code: 'System.out.println("A");\n/* System.out.println("B");\nSystem.out.println("C"); */\nSystem.out.println("D");',
      options: ['A\nD', 'A\nB\nD', 'A\nB\nC\nD', 'AD'],
      answer: 0,
      explanation: {
        en: 'Everything between /* and */ is a comment, even the two println calls. Only the calls outside the comment run, so A and D are printed.',
        da: 'Alt mellem /* og */ er en kommentar, også de to println-kald. Kun kaldene uden for kommentaren kører, så A og D bliver udskrevet.',
      },
    }),
    b.bug({
      slug: 'unterminated-comment',
      section: 'Comments',
      prompt: {
        en: 'half(4) should return 2.0, but the file does not compile. Mark the line with the bug.',
        da: 'half(4) skal returnere 2.0, men filen kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static double half(int n) {\n    /* divide by two\n    return n / 2.0;\n}',
      line: 2,
      explanation: {
        en: 'The block comment opened on line 2 is never closed with */, so the return statement and the closing brace become part of the comment and the method has no return statement.',
        da: 'Blokkommentaren fra linje 2 bliver aldrig lukket med */, så return-sætningen og den afsluttende klamme bliver en del af kommentaren, og metoden mangler sin return-sætning.',
      },
    }),
    b.matrix({
      slug: 'comment-rules',
      section: 'Comments',
      prompt: {
        en: 'Are the statements about Java comments true or false?',
        da: 'Er udsagnene om Java-kommentarer sande eller falske?',
      },
      rows: [
        [{ en: 'A comment that starts with // lasts until the end of the line.', da: 'En kommentar, der starter med //, gælder til slutningen af linjen.' }, 0],
        [{ en: 'A comment between /* and */ can span several lines.', da: 'En kommentar mellem /* og */ kan strække sig over flere linjer.' }, 0],
        [{ en: 'A comment that starts with // also covers the next line.', da: 'En kommentar, der starter med //, gælder også næste linje.' }, 1],
        [{ en: 'A block comment is closed with /*.', da: 'En blokkommentar lukkes med /*.' }, 1],
        [{ en: 'The /* and */ markers can also be used for a comment on a single line.', da: 'Tegnene /* og */ kan også bruges til en kommentar på én linje.' }, 0],
      ],
      explanation: {
        en: '// reaches to the end of its own line, and /* */ reaches until its own closing */, on one line or across several.',
        da: '// gælder til slutningen af sin egen linje, og /* */ gælder til sin egen afsluttende */, på én linje eller over flere.',
      },
    }),
    b.match({
      slug: 'comment-forms',
      section: 'Comments',
      prompt: {
        en: 'Match each fragment with what it is.',
        da: 'Match hver del med det, den er.',
      },
      pairs: [
        [{ code: '// Count the points' }, { en: 'A one-line comment', da: 'En kommentar på én linje' }],
        [{ code: '/* Count the points\n   from all rounds */' }, { en: 'A comment over several lines', da: 'En kommentar over flere linjer' }],
        [{ code: 'IO.println("Counting...");' }, { en: 'A statement the program executes', da: 'En sætning, som programmet udfører' }],
      ],
      explanation: {
        en: 'The // form comments one line, the /* ... */ form can hold several lines, and IO.println(...) is code the program runs, not a comment.',
        da: 'Formen // kommenterer én linje, formen /* ... */ kan rumme flere linjer, og IO.println(...) er kode, som programmet udfører — ikke en kommentar.',
      },
    }),

    // Input and conversion
    b.typed({
      slug: 'parse-input-int',
      section: 'Input and conversion',
      prompt: {
        en: 'Complete the line that turns the user’s input into an int.',
        da: 'Udfyld linjen, der gør brugerens input om til en int.',
      },
      code: 'String input = IO.readln("Enter your age: ");\nint age = {{answer}};',
      expected: 'Integer.parseInt(input)',
      codeCheck:
        'public class Main {\n    static int toAge(String input) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (toAge("42") != 42) throw new AssertionError("42");\n        if (toAge("0") != 0) throw new AssertionError("0");\n        if (toAge("-7") != -7) throw new AssertionError("-7");\n    }\n}',
      explanation: {
        en: 'IO.readln always gives a String. Integer.parseInt converts that text to an int so it can be used as a number.',
        da: 'IO.readln giver altid en String. Integer.parseInt konverterer teksten til en int, så den kan bruges som et tal.',
      },
    }),
    b.output({
      slug: 'string-plus-number',
      section: 'Input and conversion',
      code: 'String text = "42";\nSystem.out.println(text + 1);',
      options: ['421', '43', '42', '42 1'],
      answer: 0,
      explanation: {
        en: 'text is a String, so + joins the text and the number into a new text: "42" and 1 become "421". Parsing first with Integer.parseInt(text) would give the number 42 and print 43.',
        da: 'text er en String, så + sætter teksten og tallet sammen til en ny tekst: "42" og 1 bliver til "421". Konverterede man teksten først med Integer.parseInt(text), fik man tallet 42, og programmet udskrev 43.',
      },
    }),
    b.single({
      slug: 'invalid-text-throws',
      section: 'Input and conversion',
      prompt: {
        en: 'The user types abc and presses Enter. What happens?',
        da: 'Brugeren taster abc og trykker på Enter. Hvad sker der?',
      },
      code: 'String input = IO.readln("Enter your age: ");\nint age = Integer.parseInt(input);\nSystem.out.println("Age: " + age);',
      options: [
        { en: 'The program stops with a NumberFormatException.', da: 'Programmet stopper med en NumberFormatException.' },
        { en: 'The program prints "Age: abc".', da: 'Programmet udskriver "Age: abc".' },
        { en: 'The program prints "Age: 0".', da: 'Programmet udskriver "Age: 0".' },
        { en: 'The program asks the user for a new age.', da: 'Programmet beder brugeren om en ny alder.' },
      ],
      answer: 0,
      explanation: {
        en: '"abc" is not a valid int, so Integer.parseInt throws a NumberFormatException and the println line is never reached.',
        da: '"abc" er ikke en gyldig int, så Integer.parseInt kaster en NumberFormatException, og println-linjen nås aldrig.',
      },
    }),
    b.match({
      slug: 'read-convert-print-roles',
      section: 'Input and conversion',
      prompt: {
        en: 'Match each line with its job in the program.',
        da: 'Match hver linje med dens opgave i programmet.',
      },
      pairs: [
        [{ code: 'String input = IO.readln("Enter your age: ");' }, { en: 'Reads one line from the user', da: 'Læser én linje fra brugeren' }],
        [{ code: 'int age = Integer.parseInt(input);' }, { en: 'Converts the text to an int', da: 'Konverterer teksten til en int' }],
        [{ code: 'boolean adult = Boolean.parseBoolean("true");' }, { en: 'Converts the text to a boolean', da: 'Konverterer teksten til en boolean' }],
        [{ code: 'System.out.println("Age: " + age);' }, { en: 'Prints the converted number', da: 'Udskriver det konverterede tal' }],
      ],
      explanation: {
        en: 'The input arrives as text, the parse methods convert it to an int or a boolean, and the print shows the result to the user.',
        da: 'Inputtet kommer som tekst, parse-metoderne konverterer det til en int eller en boolean, og udskriften viser resultatet til brugeren.',
      },
    }),
    b.tokens({
      slug: 'parsedouble-class-name',
      section: 'Input and conversion',
      prompt: {
        en: 'Complete the conversion of the price to a double.',
        da: 'Udfyld konverteringen af prisen til en double.',
      },
      code: 'double price = {{wrapper}}.parseDouble("4.75");',
      tokens: ['Double', 'double', 'Integer', 'Boolean'],
      answers: { wrapper: 0 },
      explanation: {
        en: 'parseDouble is a method on the Double class. The lowercase double is the primitive type name and has no such method; Integer and Boolean parse other types of text.',
        da: 'parseDouble er en metode på Double-klassen. double med små bogstaver er navnet på den primitive type og har ikke den metode; Integer og Boolean konverterer andre typer tekst.',
      },
    }),
    b.multi({
      slug: 'input-facts',
      section: 'Input and conversion',
      prompt: {
        en: 'Which statements about input and conversion are true? Select all that apply.',
        da: 'Hvilke udsagn om input og konvertering er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'IO.readln returns the user’s input as a String.', da: 'IO.readln returnerer brugerens input som en String.' },
        { en: 'IO.readln reads a number directly, so Integer.parseInt is never needed.', da: 'IO.readln læser direkte et tal, så Integer.parseInt er aldrig nødvendig.' },
        { en: 'Integer.parseInt("-7") gives the int -7.', da: 'Integer.parseInt("-7") giver heltallet -7.' },
        { en: 'Integer.parseInt("42") gives the text "42".', da: 'Integer.parseInt("42") giver teksten "42".' },
        { en: 'Integer.parseInt("abc") throws a NumberFormatException.', da: 'Integer.parseInt("abc") kaster en NumberFormatException.' },
      ],
      answers: [0, 2, 4],
      explanation: {
        en: 'readln always returns a String, so the text must be parsed before it can be used as a number. Parsing gives a real int, and parseInt throws when the text is not a valid int.',
        da: 'readln returnerer altid en String, så teksten skal konverteres, før den kan bruges som et tal. Konverteringen giver et rigtigt heltal, og parseInt kaster en undtagelse, når teksten ikke er et gyldigt heltal.',
      },
    }),
    b.bug({
      slug: 'wrong-parser-type',
      section: 'Input and conversion',
      prompt: {
        en: 'The program should print the age as a whole number, but for the input 25 it prints "Age: 25.0". Mark the line with the bug.',
        da: 'Programmet skal udskrive alderen som et helt tal, men ved input 25 udskriver det "Age: 25.0". Markér linjen med fejlen.',
      },
      code: 'String input = IO.readln("Enter your age: ");\ndouble age = Double.parseDouble(input);\nSystem.out.println("Age: " + age);',
      line: 2,
      explanation: {
        en: 'The age should be an int parsed with Integer.parseInt. Double.parseDouble gives a double, and a double is printed with decimals, so 25 becomes 25.0.',
        da: 'Alderen skal være en int, der er konverteret med Integer.parseInt. Double.parseDouble giver en double, og en double udskrives med decimaler, så 25 bliver til 25.0.',
      },
    }),
    b.matrix({
      slug: 'parser-validity',
      section: 'Input and conversion',
      prompt: {
        en: 'Are the statements about the parse methods true or false?',
        da: 'Er udsagnene om parse-metoderne sande eller falske?',
      },
      rows: [
        [{ en: 'Integer.parseInt("4.75") throws a NumberFormatException.', da: 'Integer.parseInt("4.75") kaster en NumberFormatException.' }, 0],
        [{ en: 'Double.parseDouble("4.75") throws a NumberFormatException.', da: 'Double.parseDouble("4.75") kaster en NumberFormatException.' }, 1],
        [{ en: 'Double.parseDouble("42") gives the double 42.0.', da: 'Double.parseDouble("42") giver en double med værdien 42.0.' }, 0],
        [{ en: 'Boolean.parseBoolean("true") gives the boolean true.', da: 'Boolean.parseBoolean("true") giver den boolske værdi true.' }, 0],
      ],
      explanation: {
        en: 'Text is only parsed when it is a valid number for the requested type: "4.75" is a valid double but not a valid int. "42" is a valid double, and "true" gives the boolean true.',
        da: 'Teksten kan kun konverteres, hvis den er et gyldigt tal for den ønskede type: "4.75" er et gyldigt kommatal, men ikke et gyldigt heltal. "42" er et gyldigt kommatal, og "true" giver den boolske værdi true.',
      },
    }),
  ],
};
