import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.26-exceptions';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s09']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Exceptions vs Errors
    b.single({
      slug: 'error-not-exception',
      section: 'Exceptions vs Errors',
      prompt: {
        en: 'Which of these is an Error rather than an Exception?',
        da: 'Hvilken af disse er en Error og ikke en Exception?',
      },
      options: [
        { en: 'StackOverflowError', da: 'StackOverflowError' },
        { en: 'NullPointerException', da: 'NullPointerException' },
        { en: 'IOException', da: 'IOException' },
        { en: 'IllegalStateException', da: 'IllegalStateException' },
      ],
      answer: 0,
      explanation: {
        en: 'StackOverflowError extends Error: a serious problem the application normally does not try to recover from. The other three are exceptions.',
        da: 'StackOverflowError arver fra Error: et alvorligt problem, som programmet normalt ikke forsøger at komme sig over. De tre andre er undtagelser (exceptions).',
      },
    }),
    b.matrix({
      slug: 'throwable-hierarchy',
      section: 'Exceptions vs Errors',
      prompt: {
        en: 'Is each statement about the Throwable hierarchy true or false?',
        da: 'Er hvert udsagn om Throwable-hierarkiet sandt eller falsk?',
      },
      rows: [
        [{ en: 'Exception and Error both inherit from Throwable.', da: 'Exception og Error arver begge fra Throwable.' }, 0],
        [{ en: 'RuntimeException is a subclass of Exception.', da: 'RuntimeException er en subklasse af Exception.' }, 0],
        [{ en: 'FileNotFoundException is a subclass of IOException.', da: 'FileNotFoundException er en subklasse af IOException.' }, 0],
        [
          { en: 'Programs normally catch OutOfMemoryError and carry on.', da: 'Programmer fanger normalt OutOfMemoryError og kører videre.' },
          1,
        ],
      ],
      explanation: {
        en: 'Throwable has two branches, Error and Exception; RuntimeException and IOException sit under Exception. Errors such as OutOfMemoryError are normally not handled.',
        da: 'Throwable har to grene, Error og Exception; RuntimeException og IOException ligger under Exception. Fejl som OutOfMemoryError bliver normalt ikke håndteret.',
      },
    }),

    // Checked vs Unchecked Exceptions
    b.categorise({
      slug: 'checked-or-unchecked',
      section: 'Checked vs Unchecked Exceptions',
      prompt: {
        en: 'Sort each exception into checked or unchecked.',
        da: 'Sortér hver undtagelse som checked (kontrolleret) eller unchecked (ukontrolleret).',
      },
      categories: [
        { en: 'Checked: must be caught or declared', da: 'Checked: skal fanges eller erklæres' },
        { en: 'Unchecked: the compiler does not insist', da: 'Unchecked: compileren kræver det ikke' },
      ],
      items: [
        [{ en: 'IOException', da: 'IOException' }, 0],
        [{ en: 'InterruptedException', da: 'InterruptedException' }, 0],
        [{ en: 'FileNotFoundException', da: 'FileNotFoundException' }, 0],
        [{ en: 'NumberFormatException', da: 'NumberFormatException' }, 1],
        [{ en: 'IllegalArgumentException', da: 'IllegalArgumentException' }, 1],
        [{ en: 'ArithmeticException', da: 'ArithmeticException' }, 1],
      ],
      explanation: {
        en: 'RuntimeException, Error and their subclasses are unchecked. Other exceptions, such as IOException and InterruptedException, are checked.',
        da: 'RuntimeException, Error og deres subklasser er unchecked. Andre undtagelser, som IOException og InterruptedException, er checked.',
      },
    }),
    b.single({
      slug: 'checked-compile-rule',
      section: 'Checked vs Unchecked Exceptions',
      prompt: {
        en: 'pause() calls Thread.sleep(1000), which can throw InterruptedException. pause() neither catches it nor declares it. What happens?',
        da: 'pause() kalder Thread.sleep(1000), som kan kaste InterruptedException. pause() hverken fanger eller erklærer den. Hvad sker der?',
      },
      code: 'void pause() {\n    Thread.sleep(1000);\n}',
      options: [
        { en: 'The code does not compile.', da: 'Koden kan ikke kompilere.' },
        { en: 'It compiles; the program crashes only if the sleep is interrupted.', da: 'Den kompilerer; programmet går kun ned, hvis pausen bliver afbrudt.' },
        { en: 'It compiles, and Java silently ignores the exception.', da: 'Den kompilerer, og Java ignorerer stille undtagelsen.' },
        { en: 'It compiles with a warning, because sleep is unchecked.', da: 'Den kompilerer med en advarsel, fordi sleep er unchecked.' },
      ],
      answer: 0,
      explanation: {
        en: 'InterruptedException is checked, so the compiler requires a try-catch or a throws clause. Without one the code does not compile.',
        da: 'InterruptedException er checked, så compileren kræver en try-catch eller en throws-erklæring. Uden en af dem kan koden ikke kompilere.',
      },
    }),

    // Stack Traces
    b.single({
      slug: 'trace-origin',
      section: 'Stack Traces',
      prompt: {
        en: 'Read the stack trace. Where did the exception occur?',
        da: 'Læs staksporet (stack trace). Hvor opstod undtagelsen?',
      },
      code: 'java.lang.ArithmeticException: / by zero\n    at Calculator.divide(Calculator.java:6)\n    at MathHelper.average(MathHelper.java:10)\n    at Main.main(Main.java:7)',
      language: 'java',
      options: [
        { en: 'Calculator.java, line 6, in divide', da: 'Calculator.java, linje 6, i divide' },
        { en: 'Main.java, line 7, in main', da: 'Main.java, linje 7, i main' },
        { en: 'MathHelper.java, line 10, in average', da: 'MathHelper.java, linje 10, i average' },
        { en: 'The trace does not say where', da: 'Det fremgår ikke af tracen' },
      ],
      answer: 0,
      explanation: {
        en: 'The top line under the message is where the exception was thrown. The lines below show the calls that led there: main called average, which called divide.',
        da: 'Den øverste linje under beskeden viser, hvor undtagelsen blev kastet. Linjerne nedenunder viser kaldene, der førte dertil: main kaldte average, som kaldte divide.',
      },
    }),
    retire(b.multi({
      slug: 'trace-contents',
      section: 'Stack Traces',
      prompt: {
        en: 'Which pieces of information does a stack trace give you? Select all that apply.',
        da: 'Hvilke oplysninger giver en stack trace dig? Vælg alle, der passer.',
      },
      options: [
        { en: 'The type of exception', da: 'Undtagelsens type' },
        { en: 'The exception message', da: 'Undtagelsens besked' },
        { en: 'The chain of method calls that led to it', da: 'Kæden af metodekald, der førte til den' },
        { en: 'The values of the local variables', da: 'De lokale variablers værdier' },
        { en: 'The fix for the bug', da: 'Rettelsen af fejlen' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A stack trace shows what went wrong, the message, where it happened and the call chain. It does not show variable values or how to fix the problem.',
        da: 'En stack trace viser, hvad der gik galt, beskeden, hvor det skete, og kaldkæden. Den viser ikke variablernes værdier eller hvordan problemet rettes.',
      },
    })),
    b.multi({
      slug: 'trace-contents-message',
      section: 'Stack Traces',
      prompt: {
        en: 'Which details can a typical Java stack trace show? Select all that apply.',
        da: 'Hvilke oplysninger kan et typisk stakspor (stack trace) i Java vise? Vælg alle, der passer.',
      },
      options: [
        { en: 'The type of exception', da: 'Undtagelsens type' },
        { en: 'The exception message, if present', da: 'Undtagelsens meddelelse, hvis den findes' },
        { en: 'The chain of method calls that led to it', da: 'Kæden af metodekald, der førte til den' },
        { en: 'The values of the local variables', da: 'De lokale variablers værdier' },
        { en: 'The fix for the bug', da: 'Rettelsen af fejlen' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A stack trace can tell you what exception occurred, its message if it has one, and which calls led to it. It does not list local variable values or tell you how to fix the bug.',
        da: 'Et stakspor kan vise, hvilken undtagelse der opstod, dens eventuelle meddelelse, og hvilke kald der førte til den. Det viser ikke de lokale variablers værdier eller en løsning på fejlen.',
      },
    }),

    // Try-Catch
    b.typed({
      slug: 'catch-parse-fallback',
      section: 'Try-Catch',
      prompt: {
        en: 'Write the catch block that handles NumberFormatException by returning -1. Name the parameter e, ex or exception.',
        da: 'Skriv catch-blokken, der håndterer NumberFormatException ved at returnere -1. Kald parameteren e, ex eller exception.',
      },
      code: 'static int parseOrDefault(String text) {\n    try {\n        return Integer.parseInt(text);\n    }\n{{answer}}\n}',
      expected: 'catch (NumberFormatException e) { return -1; }',
      alternatives: [
        'catch (NumberFormatException ex) { return -1; }',
        'catch (NumberFormatException exception) { return -1; }',
      ],
      codeCheck:
        'public class Main {\n    static int parseOrDefault(String text) {\n        try {\n            return Integer.parseInt(text);\n        }\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (parseOrDefault("42") != 42) throw new AssertionError("valid input");\n        if (parseOrDefault("x") != -1) throw new AssertionError("fallback");\n    }\n}',
      explanation: {
        en: 'Catch only NumberFormatException and return the fallback. A successful parse returns from the try block, so the catch never runs.',
        da: 'Fang kun NumberFormatException, og returnér standardværdien. En vellykket konvertering returnerer fra try-blokken, så catch-blokken kører aldrig.',
      },
    }),
    b.output({
      slug: 'skip-rest-of-try',
      section: 'Try-Catch',
      code: 'try {\n    int[] numbers = {10, 20, 30};\n    System.out.print(numbers[1]);\n    System.out.print(numbers[3]);\n    System.out.print("X");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.print("!");\n}\nSystem.out.print("end");',
      options: ['20!end', '20X!end', '!end', '2030Xend'],
      answer: 0,
      explanation: {
        en: 'numbers[1] prints 20. numbers[3] throws, so the rest of the try block (X) is skipped, the catch prints !, and execution continues after the try-catch.',
        da: 'numbers[1] udskriver 20. numbers[3] kaster en undtagelse, så resten af try-blokken (X) springes over, catch udskriver !, og programmet fortsætter efter try-catch.',
      },
    }),

    // Multiple Catch Blocks
    b.output({
      slug: 'first-matching-catch',
      section: 'Multiple Catch Blocks',
      code: 'try {\n    String text = null;\n    System.out.print("1");\n    System.out.print(text.length());\n} catch (NullPointerException e) {\n    System.out.print("N");\n} catch (RuntimeException e) {\n    System.out.print("R");\n} finally {\n    System.out.print("F");\n}',
      options: ['1NF', '1NRF', '1RF', 'NF'],
      answer: 0,
      explanation: {
        en: 'Only the first matching catch block runs. NullPointerException matches the first catch, so R is never printed; finally still prints F.',
        da: 'Kun den første catch-blok, der passer, kører. NullPointerException passer på den første, så R udskrives aldrig; finally udskriver stadig F.',
      },
    }),
    b.matrix({
      slug: 'catch-order-valid',
      section: 'Multiple Catch Blocks',
      prompt: {
        en: 'The try block can throw IOException. Is each order of catch blocks valid?',
        da: 'try-blokken kan kaste IOException. Er hver rækkefølge af catch-blokke gyldig?',
      },
      rows: [
        [{ en: 'FileNotFoundException, then IOException', da: 'FileNotFoundException, derefter IOException' }, 0],
        [{ en: 'IOException, then FileNotFoundException', da: 'IOException, derefter FileNotFoundException' }, 1],
        [{ en: 'IOException, then Exception', da: 'IOException, derefter Exception' }, 0],
        [{ en: 'Exception, then IOException', da: 'Exception, derefter IOException' }, 1],
      ],
      columns: [
        { en: 'Valid', da: 'Gyldig' },
        { en: 'Does not compile', da: 'Kan ikke kompilere' },
      ],
      explanation: {
        en: 'More specific exceptions must come before more general ones. A broader catch first makes the later, narrower catch unreachable, which is a compile error.',
        da: 'Mere specifikke undtagelser skal stå før mere generelle. Står den bredeste catch først, kan den senere, smallere catch aldrig nås, og det giver en kompileringsfejl.',
      },
    }),
    retire(b.match({
      slug: 'catch-block-jobs',
      section: 'Multiple Catch Blocks',
      prompt: {
        en: 'Match each block to its job. Assume the helper methods exist.',
        da: 'Match hver blok med dens opgave. Antag, at hjælpemetoderne findes.',
      },
      pairs: [
        [{ code: 'catch (FileNotFoundException e) {\n    openExample();\n}' }, { en: 'Falls back to an example file', da: 'Åbner en eksempelfil i stedet' }],
        [{ code: 'catch (IOException e) {\n    log(e);\n}' }, { en: 'Logs any other I/O failure', da: 'Logger enhver anden I/O-fejl' }],
        [{ code: 'finally {\n    closeReader();\n}' }, { en: 'Cleans up on every path', da: 'Rydder op uanset forløbet' }],
      ],
      explanation: {
        en: 'The narrower FileNotFoundException is caught first, IOException catches the remaining I/O problems, and finally runs whether or not an exception occurred.',
        da: 'Den smallere FileNotFoundException fanges først, IOException fanger de øvrige I/O-problemer, og finally kører, uanset om der opstod en undtagelse.',
      },
    })),
    b.match({
      slug: 'catch-block-jobs-finally-scope',
      section: 'Multiple Catch Blocks',
      prompt: {
        en: 'Match each block to its job. Assume the helper methods exist, and that the try block may throw an IOException.',
        da: 'Match hver blok med dens opgave. Antag, at hjælpemetoderne findes, og at try-blokken kan kaste en IOException.',
      },
      pairs: [
        [{ code: 'catch (FileNotFoundException e) {\n    openExample();\n}' }, { en: 'Falls back to an example file', da: 'Åbner en eksempelfil i stedet' }],
        [{ code: 'catch (IOException e) {\n    log(e);\n}' }, { en: 'Logs any other I/O failure', da: 'Logger enhver anden I/O-fejl' }],
        [
          { code: 'finally {\n    closeReader();\n}' },
          {
            en: 'Cleans up when control leaves this try or catch, normally or because of an exception',
            da: 'Rydder op, når kontrollen forlader denne try eller catch, normalt eller på grund af en undtagelse',
          },
        ],
      ],
      explanation: {
        en: 'The narrower FileNotFoundException is caught first, IOException catches the remaining I/O problems, and finally runs when control leaves this try or catch, normally or because of an exception.',
        da: 'Den smallere FileNotFoundException fanges først, IOException fanger de øvrige I/O-problemer, og finally kører, når kontrollen forlader denne try eller catch, normalt eller på grund af en undtagelse.',
      },
    }),
    b.tokens({
      slug: 'multi-catch-separator',
      section: 'Multiple Catch Blocks',
      prompt: {
        en: 'Complete the multi-catch so both exceptions are handled the same way.',
        da: 'Udfyld multi-catch-blokken, så begge undtagelser håndteres på samme måde.',
      },
      code: 'try {\n    int result = Integer.parseInt(a) / Integer.parseInt(b);\n} catch (NumberFormatException {{separator}} ArithmeticException e) {\n    System.out.println("Invalid operation: " + e.getMessage());\n}',
      tokens: ['|', '||', ',', '&'],
      answers: { separator: 0 },
      explanation: {
        en: 'A multi-catch lists the exception types separated by a single |. Both types then share one catch block and one parameter.',
        da: 'En multi-catch skriver undtagelsestyperne adskilt af ét |. Begge typer deler derefter én catch-blok og én parameter.',
      },
    }),

    // finally
    b.output({
      slug: 'finally-after-catch',
      section: '`finally`',
      code: 'try {\n    System.out.print("A");\n    Integer.parseInt("bad");\n    System.out.print("B");\n} catch (NumberFormatException e) {\n    System.out.print("C");\n} finally {\n    System.out.print("F");\n}',
      options: ['ACF', 'ABCF', 'AF', 'AC'],
      answer: 0,
      explanation: {
        en: 'parseInt throws, so B is skipped. The catch prints C, and finally prints F when control leaves this try or catch, normally or because of an exception.',
        da: 'parseInt kaster en undtagelse, så B springes over. catch udskriver C, og finally udskriver F, når kontrollen forlader denne try eller catch, normalt eller på grund af en undtagelse.',
      },
    }),
    b.matrix({
      slug: 'finally-paths',
      section: '`finally`',
      prompt: {
        en: 'Does the finally block run on each path?',
        da: 'Kører finally-blokken i hvert forløb?',
      },
      rows: [
        [{ en: 'The try block completes normally.', da: 'try-blokken afsluttes normalt.' }, 0],
        [{ en: 'An exception is caught by a catch block.', da: 'En undtagelse bliver fanget af en catch-blok.' }, 0],
        [{ en: 'The try block executes return.', da: 'try-blokken udfører return.' }, 0],
        [{ en: 'System.exit(0) stops the JVM inside try.', da: 'System.exit(0) stopper JVM’en inde i try.' }, 1],
      ],
      columns: [
        { en: 'Runs', da: 'Kører' },
        { en: 'Does not run', da: 'Kører ikke' },
      ],
      explanation: {
        en: 'finally runs after normal completion, after a catch and even after return. Stopping the JVM with System.exit prevents it.',
        da: 'finally kører efter normal afslutning, efter en catch og endda efter return. Stoppes JVM’en med System.exit, kører den ikke.',
      },
    }),
    retire(b.annotate({
      slug: 'try-with-resources-parts',
      section: '`finally`',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'try (var scanner = new Scanner(new File("data.txt"))) {\n    System.out.println(scanner.nextLine());\n} catch (FileNotFoundException e) {\n    System.out.println("File not found.");\n} finally {\n    System.out.println("Done.");\n}',
      targets: [
        { text: 'var scanner = new Scanner(new File("data.txt"))', label: 'the resource' },
        { text: 'catch (FileNotFoundException e)', label: 'the catch' },
        { text: 'finally', label: 'the finally' },
      ],
      annotations: [
        { en: 'Closed automatically when the block ends', da: 'Lukkes automatisk, når blokken slutter' },
        { en: 'Runs only if the file is missing', da: 'Kører kun, hvis filen mangler' },
        { en: 'Runs on both paths', da: 'Kører i begge forløb' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A resource declared in try ( ) is closed automatically. The catch handles the missing file, and finally runs whether or not it was found.',
        da: 'En ressource, der erklæres i try ( ), lukkes automatisk. catch håndterer den manglende fil, og finally kører, uanset om filen blev fundet.',
      },
    })),
    b.annotate({
      slug: 'try-with-resources-parts-catch',
      section: '`finally`',
      prompt: {
        en: 'Label each marked part of the try-with-resources code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af try-with-resources-koden.',
      },
      code: 'try (var scanner = new Scanner(new File("data.txt"))) {\n    System.out.println(scanner.nextLine());\n} catch (FileNotFoundException e) {\n    System.out.println("File not found.");\n} finally {\n    System.out.println("Done.");\n}',
      targets: [
        { text: 'var scanner = new Scanner(new File("data.txt"))', label: 'the resource' },
        { text: 'catch (FileNotFoundException e)', label: 'the catch' },
        { text: 'finally', label: 'the finally' },
      ],
      annotations: [
        { en: 'Closed automatically when the block ends', da: 'Lukkes automatisk, når blokken slutter' },
        { en: 'Handles FileNotFoundException if the file cannot be opened', da: 'Håndterer FileNotFoundException, hvis filen ikke kan åbnes' },
        { en: 'Runs on both paths', da: 'Kører i begge forløb' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A resource declared in try ( ) is closed automatically. The catch handles the file that cannot be opened, and finally runs whether or not the file was found.',
        da: 'En ressource, der erklæres i try ( ), lukkes automatisk. catch håndterer den fil, der ikke kan åbnes, og finally kører, uanset om filen blev fundet.',
      },
    }),

    // Throwing Exceptions
    b.typed({
      slug: 'guard-seats',
      section: 'Throwing Exceptions',
      prompt: {
        en: 'Write the guard that throws an IllegalArgumentException with the message "seats" when seats is less than 1. Valid values must pass.',
        da: 'Skriv kontrollen, der kaster en IllegalArgumentException med beskeden "seats", når seats er mindre end 1. Gyldige værdier skal slippe igennem.',
      },
      code: 'static void reserve(int seats) {\n{{answer}}\n    book(seats);\n}',
      expected: 'if (seats < 1) { throw new IllegalArgumentException("seats"); }',
      alternatives: [
        'if (seats < 1) throw new IllegalArgumentException("seats");',
        'if (seats <= 0) { throw new IllegalArgumentException("seats"); }',
        'if (seats <= 0) throw new IllegalArgumentException("seats");',
        'if (0 >= seats) { throw new IllegalArgumentException("seats"); }',
        'if (1 > seats) { throw new IllegalArgumentException("seats"); }',
      ],
      codeCheck:
        'public class Main {\n    static void check(int seats) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        check(1);\n        check(5);\n        try {\n            check(0);\n            throw new AssertionError("no exception for 0");\n        } catch (IllegalArgumentException e) {\n            if (!"seats".equals(e.getMessage())) throw new AssertionError("message");\n        }\n        try {\n            check(-3);\n            throw new AssertionError("no exception for -3");\n        } catch (IllegalArgumentException e) {\n            // expected\n        }\n    }\n}',
      explanation: {
        en: 'Check the lower limit first and throw with new. throw stops the method at once, so book is never reached for an invalid value.',
        da: 'Kontrollér den nedre grænse først, og kast med new. throw stopper metoden med det samme, så book aldrig nås for en ugyldig værdi.',
      },
    }),
    b.bug({
      slug: 'missing-throw',
      section: 'Throwing Exceptions',
      prompt: {
        en: 'Negative ages are still accepted. Mark the line with the bug.',
        da: 'Negative aldre bliver stadig accepteret. Markér linjen med fejlen.',
      },
      code: 'static void validateAge(int age) {\n    if (age < 0) {\n        new IllegalArgumentException("Age cannot be negative: " + age);\n    }\n    System.out.println("Age OK");\n}',
      line: 3,
      explanation: {
        en: 'Line 3 creates the exception object but never throws it. It needs throw in front: throw new IllegalArgumentException(...).',
        da: 'Linje 3 opretter undtagelsesobjektet, men kaster det aldrig. Der mangler throw foran: throw new IllegalArgumentException(...).',
      },
    }),
    b.single({
      slug: 'state-vs-argument',
      section: 'Throwing Exceptions',
      prompt: {
        en: 'drive() is called while the car’s engine is not running. The method takes no arguments. Which exception fits best?',
        da: 'drive() bliver kaldt, mens bilens motor ikke kører. Metoden tager ingen argumenter. Hvilken undtagelse passer bedst?',
      },
      options: [
        { en: 'IllegalStateException', da: 'IllegalStateException' },
        { en: 'IllegalArgumentException', da: 'IllegalArgumentException' },
        { en: 'NullPointerException', da: 'NullPointerException' },
        { en: 'StackOverflowError', da: 'StackOverflowError' },
      ],
      answer: 0,
      explanation: {
        en: 'The object is in the wrong state for the call, so IllegalStateException fits. IllegalArgumentException is for a bad argument, and there is none here.',
        da: 'Objektet er i den forkerte tilstand til kaldet, så IllegalStateException passer. IllegalArgumentException bruges ved et ugyldigt argument, og der er ingen her.',
      },
    }),

    // throw vs throws
    b.typed({
      slug: 'declare-io',
      section: '`throw` vs `throws`',
      prompt: {
        en: 'Complete the header so read passes IOException on to its caller without catching it. IOException is imported and load() exists.',
        da: 'Udfyld metodehovedet, så read sender IOException videre til den kaldende kode uden at fange den. IOException er importeret, og load() findes.',
      },
      code: 'static void read() {{answer}} {\n    load(); // load declares IOException\n}',
      expected: 'throws IOException',
      alternatives: ['throws java.io.IOException'],
      codeCheck:
        'import java.io.IOException;\n\npublic class Main {\n    static void load() throws IOException {\n        throw new IOException("disk");\n    }\n\n    static void read() {{answer}} {\n        load();\n    }\n\n    public static void main(String[] args) {\n        try {\n            read();\n            throw new AssertionError("IOException did not reach the caller");\n        } catch (IOException e) {\n            // expected\n        }\n    }\n}',
      explanation: {
        en: 'throws in the method header declares that the checked exception may leave the method. throw is the statement that actually throws one.',
        da: 'throws i metodehovedet erklærer, at den kontrollerede undtagelse kan forlade metoden. throw er sætningen, der rent faktisk kaster en.',
      },
    }),
    b.match({
      slug: 'throw-roles',
      section: '`throw` vs `throws`',
      prompt: {
        en: 'Match each piece of code to its role in exception handling.',
        da: 'Match hvert stykke kode med dets rolle i håndteringen af undtagelser.',
      },
      pairs: [
        [{ code: 'throw new IOException("Missing");' }, { en: 'Throws an exception now', da: 'Kaster en undtagelse nu' }],
        [{ code: 'void load() throws IOException' }, { en: 'Declares that it may leave the method', da: 'Erklærer, at den kan forlade metoden' }],
        [{ code: 'catch (IOException ex) { log(ex); }' }, { en: 'Handles a matching exception', da: 'Håndterer en undtagelse af passende type' }],
      ],
      explanation: {
        en: 'throw signals a failure, throws declares what may leave a method, and catch handles a matching type.',
        da: 'throw signalerer en fejl, throws erklærer, hvad der kan forlade en metode, og catch håndterer en passende type.',
      },
    }),
    b.bug({
      slug: 'throw-in-header',
      section: '`throw` vs `throws`',
      prompt: {
        en: 'This method does not compile. Mark the line with the bug.',
        da: 'Denne metode kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void pause() throw InterruptedException {\n    Thread.sleep(1000);\n    System.out.println("Awake");\n}',
      line: 1,
      explanation: {
        en: 'A method header declares exceptions with throws, not throw. Line 1 must read pause() throws InterruptedException.',
        da: 'Et metodehoved erklærer undtagelser med throws, ikke throw. Linje 1 skal være pause() throws InterruptedException.',
      },
    }),

    // Exception Propagation
    b.output({
      slug: 'propagate-to-main',
      section: 'Exception Propagation',
      code: 'static void c() {\n    System.out.print("C");\n    throw new RuntimeException("x");\n}\n\nstatic void b() {\n    System.out.print("B");\n    c();\n    System.out.print("b");\n}\n\npublic static void main(String[] args) {\n    try {\n        b();\n        System.out.print("M");\n    } catch (RuntimeException e) {\n        System.out.print("E");\n    }\n    System.out.print("!");\n}',
      options: ['BCE!', 'BCbE!', 'BCbM!', 'BC'],
      answer: 0,
      explanation: {
        en: 'c throws, so c and b stop at once and b never prints b. The exception travels up to main, where the catch prints E, and execution continues with !.',
        da: 'c kaster en undtagelse, så c og b stopper med det samme, og b udskriver aldrig b. Undtagelsen bevæger sig op til main, hvor catch udskriver E, og programmet fortsætter med !.',
      },
    }),
    b.single({
      slug: 'uncaught-ending',
      section: 'Exception Propagation',
      prompt: {
        en: 'An unchecked exception is thrown, and no method on the call stack catches it. Assume only the main thread is running and Java uses its default exception handler. What happens?',
        da: 'En unchecked undtagelse bliver kastet, og ingen metode på kaldstakken fanger den. Antag, at kun hovedtråden kører, og at Java bruger sin standardhåndtering af undtagelser. Hvad sker der?',
      },
      options: [
        { en: 'The program terminates and prints a stack trace.', da: 'Programmet stopper og udskriver en stack trace.' },
        { en: 'Java skips the failing line and continues.', da: 'Java springer den fejlende linje over og fortsætter.' },
        { en: 'The compiler refuses to compile the program.', da: 'Compileren nægter at kompilere programmet.' },
        { en: 'The exception is ignored because it is unchecked.', da: 'Undtagelsen ignoreres, fordi den er unchecked.' },
      ],
      answer: 0,
      explanation: {
        en: 'Java walks back through the call stack looking for a matching catch. If none is found, the current thread ends and the default handler reports the exception with a stack trace. Other non-daemon threads would keep the JVM alive.',
        da: 'Java går baglæns gennem kaldstakken og leder efter en passende catch. Findes der ingen, slutter den aktuelle tråd, og standardhåndteringen rapporterer undtagelsen med en stack trace. Andre tråde, der ikke er daemon-tråde, ville holde JVM’en i live.',
      },
    }),

    // Creating Custom Exceptions
    b.typed({
      slug: 'custom-unchecked',
      section: 'Creating Custom Exceptions',
      prompt: {
        en: 'Complete the class header so InvalidAgeException is an unchecked exception.',
        da: 'Udfyld klassehovedet, så InvalidAgeException bliver en unchecked undtagelse.',
      },
      code: 'class InvalidAgeException {{answer}} {\n    InvalidAgeException(String message) {\n        super(message);\n    }\n}',
      expected: 'extends RuntimeException',
      alternatives: ['extends java.lang.RuntimeException'],
      codeCheck:
        'class InvalidAgeException {{answer}} {\n    InvalidAgeException(String message) {\n        super(message);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Object e = new InvalidAgeException("Age");\n        if (!(e instanceof RuntimeException)) throw new AssertionError("not unchecked");\n        if (!"Age".equals(((Throwable) e).getMessage())) throw new AssertionError("message lost");\n    }\n}',
      explanation: {
        en: 'Extending RuntimeException makes a custom exception unchecked. Extending Exception would make it checked.',
        da: 'Arver en egen undtagelse fra RuntimeException, bliver den unchecked. Arver den fra Exception, bliver den checked.',
      },
    }),
    b.single({
      slug: 'custom-checked-header',
      section: 'Creating Custom Exceptions',
      prompt: {
        en: 'InvalidAgeException extends Exception. validateAge throws it without catching it. Which method header compiles?',
        da: 'InvalidAgeException arver fra Exception. validateAge kaster den uden at fange den. Hvilket metodehoved kan kompilere?',
      },
      options: [
        { en: 'void validateAge(int age) throws InvalidAgeException', da: 'void validateAge(int age) throws InvalidAgeException' },
        { en: 'void validateAge(int age)', da: 'void validateAge(int age)' },
        { en: 'void validateAge(int age) throw InvalidAgeException', da: 'void validateAge(int age) throw InvalidAgeException' },
        { en: 'void validateAge(int age) extends InvalidAgeException', da: 'void validateAge(int age) extends InvalidAgeException' },
      ],
      answer: 0,
      explanation: {
        en: 'A custom exception that extends Exception is checked, so a method that lets it escape must declare it with throws.',
        da: 'En egen undtagelse, der arver fra Exception, er checked, så en metode, der lader den slippe ud, skal erklære den med throws.',
      },
    }),
    b.bug({
      slug: 'cause-dropped',
      section: 'Creating Custom Exceptions',
      prompt: {
        en: 'SaveException should keep the original exception as its cause, but getCause() returns null. Mark the line with the bug.',
        da: 'SaveException skal gemme den oprindelige undtagelse som årsag, men getCause() returnerer null. Markér linjen med fejlen.',
      },
      code: 'class SaveException extends RuntimeException {\n    SaveException(String message, Throwable cause) {\n        super(message);\n    }\n}',
      line: 3,
      explanation: {
        en: 'The constructor receives the cause but only passes the message on. Line 3 must call super(message, cause) to keep the original error.',
        da: 'Konstruktøren modtager årsagen, men sender kun beskeden videre. Linje 3 skal kalde super(message, cause) for at bevare den oprindelige fejl.',
      },
    }),

    // Rethrowing Exceptions
    b.typed({
      slug: 'rethrow-with-cause',
      section: 'Rethrowing Exceptions',
      prompt: {
        en: 'Write the statement that throws a RuntimeException with the message "Failed to save data." and keeps e as its cause.',
        da: 'Skriv sætningen, der kaster en RuntimeException med beskeden "Failed to save data." og beholder e som årsag.',
      },
      code: 'static void save() {\n    try {\n        writeData();\n    } catch (IOException e) {\n{{answer}}\n    }\n}',
      expected: 'throw new RuntimeException("Failed to save data.", e);',
      codeCheck:
        'import java.io.IOException;\n\npublic class Main {\n    static void writeData() throws IOException {\n        throw new IOException("disk full");\n    }\n\n    static void save() {\n        try {\n            writeData();\n        } catch (IOException e) {\n            {{answer}}\n        }\n    }\n\n    public static void main(String[] args) {\n        try {\n            save();\n            throw new AssertionError("nothing was thrown");\n        } catch (RuntimeException e) {\n            if (!"Failed to save data.".equals(e.getMessage())) throw new AssertionError("message");\n            if (!(e.getCause() instanceof IOException)) throw new AssertionError("cause lost");\n        }\n    }\n}',
      explanation: {
        en: 'Pass the caught exception as the second constructor argument. The new exception is unchecked, and getCause() still gives the original IOException.',
        da: 'Giv den fangede undtagelse med som konstruktørens andet argument. Den nye undtagelse er unchecked, og getCause() giver stadig den oprindelige IOException.',
      },
    }),
    b.single({
      slug: 'why-rethrow',
      section: 'Rethrowing Exceptions',
      prompt: {
        en: 'Why would save() catch an IOException and throw a new RuntimeException with the IOException as its cause?',
        da: 'Hvorfor skulle save() fange en IOException og kaste en ny RuntimeException med IOException som årsag?',
      },
      options: [
        {
          en: 'To give callers a more meaningful exception while keeping the original details.',
          da: 'For at give den kaldende kode en mere meningsfuld undtagelse og samtidig bevare de oprindelige detaljer.',
        },
        { en: 'To make sure no caller can ever catch the problem.', da: 'For at sikre, at ingen kaldende kode nogensinde kan fange problemet.' },
        { en: 'To turn the problem into an Error that ends the program.', da: 'For at gøre problemet til en Error, der stopper programmet.' },
        { en: 'Because a catch block is not allowed to log an exception.', da: 'Fordi en catch-blok ikke må logge en undtagelse.' },
      ],
      answer: 0,
      explanation: {
        en: 'Rethrowing replaces a too technical low-level exception with an application-level one, to be handled higher up. Keeping the cause preserves the original information.',
        da: 'Ved at kaste videre erstattes en for teknisk undtagelse fra et lavere niveau med en på applikationsniveau, som håndteres længere oppe. Årsagen bevarer de oprindelige oplysninger.',
      },
    }),

    // Best Practices
    b.multi({
      slug: 'good-habits',
      section: 'Best Practices',
      prompt: {
        en: 'Which of these follow good exception-handling practice? Select all that apply.',
        da: 'Hvilke af disse følger god praksis for håndtering af undtagelser? Vælg alle, der passer.',
      },
      options: [
        { en: 'Validate important inputs at the start of a method (throw early).', da: 'Validér vigtige input i starten af en metode (kast tidligt).' },
        { en: 'Give exceptions messages such as "Age cannot be negative: -5".', da: 'Giv undtagelser beskeder som "Age cannot be negative: -5".' },
        { en: 'Use try-with-resources for resources that must be closed.', da: 'Brug try-with-resources til ressourcer, der skal lukkes.' },
        { en: 'Leave a catch block empty so the program never crashes.', da: 'Lad en catch-blok være tom, så programmet aldrig går ned.' },
        {
          en: 'Catch Exception instead of NumberFormatException when the expected problem is known.',
          da: 'Fang Exception i stedet for NumberFormatException, selv om det forventede problem er kendt.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Throw early, use meaningful messages and prefer try-with-resources. Empty catch blocks hide problems, and catching the specific exception is better when it is known.',
        da: 'Kast tidligt, brug meningsfulde beskeder, og foretræk try-with-resources. Tomme catch-blokke skjuler problemer, og det er bedre at fange den specifikke undtagelse, når den er kendt.',
      },
    }),
    b.single({
      slug: 'when-not-to-catch',
      section: 'Best Practices',
      prompt: {
        en: 'A helper method cannot do anything useful when the file it reads is missing. What should it do with the exception?',
        da: 'En hjælpemetode kan ikke gøre noget fornuftigt, når filen, den læser, mangler. Hvad skal den gøre med undtagelsen?',
      },
      options: [
        { en: 'Let it propagate to a caller that can deal with it.', da: 'Lade den bevæge sig videre til en kaldende metode, der kan håndtere den.' },
        { en: 'Catch it and do nothing, so the caller never notices.', da: 'Fange den og ikke gøre noget, så den kaldende kode aldrig opdager det.' },
        { en: 'Catch it and return a made-up value.', da: 'Fange den og returnere en opfundet værdi.' },
        { en: 'Call System.exit(0) at once.', da: 'Kalde System.exit(0) med det samme.' },
      ],
      answer: 0,
      explanation: {
        en: 'If the current method cannot meaningfully handle the problem, let the exception propagate to code that can, for example by declaring it with throws.',
        da: 'Kan den aktuelle metode ikke håndtere problemet meningsfuldt, skal undtagelsen bevæge sig videre til kode, der kan, for eksempel ved at erklære den med throws.',
      },
    }),
  ],
};
