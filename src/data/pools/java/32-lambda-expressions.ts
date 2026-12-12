import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.32-lambda-expressions';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.lambdas']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Anonymous class and lambda
    b.single({
      slug: 'lambda-needs-functional-interface',
      section: 'Anonymous class and lambda',
      prompt: {
        en: 'A class has one abstract method but is declared as an abstract class. Can a lambda expression implement it directly?',
        da: 'En klasse har én abstrakt metode, men er erklæret som en abstrakt klasse. Kan et lambda-udtryk implementere den direkte?',
      },
      code: 'abstract class Task {\n    abstract void run();\n}',
      options: [
        { en: 'No. A lambda needs a functional interface, not an abstract class.', da: 'Nej. En lambda kræver et funktionelt interface, ikke en abstrakt klasse.' },
        { en: 'Yes, because the class has exactly one abstract method.', da: 'Ja, fordi klassen har præcis én abstrakt metode.' },
        { en: 'Yes, but only if the lambda has no parameters.', da: 'Ja, men kun hvis lambdaen ikke har nogen parametre.' },
        { en: 'No, because the class has no constructor.', da: 'Nej, fordi klassen ikke har nogen konstruktør.' },
      ],
      answer: 0,
      explanation: {
        en: 'A lambda supplies the single abstract method of a functional interface. It cannot be the body of an abstract class, even when that class has only one abstract method.',
        da: 'En lambda leverer den eneste abstrakte metode i et funktionelt interface. Den kan ikke være kroppen af en abstrakt klasse, selv når klassen kun har én abstrakt metode.',
      },
    }),
    b.output({
      slug: 'anonymous-and-lambda-print',
      section: 'Anonymous class and lambda',
      code: 'import java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> anonymousPrinter = new Consumer<String>() {\n            @Override\n            public void accept(String name) {\n                System.out.println(name);\n            }\n        };\n\n        Consumer<String> lambdaPrinter = name -> System.out.println(name);\n\n        anonymousPrinter.accept("Alice");\n        lambdaPrinter.accept("Bob");\n    }\n}',
      options: ['Alice\nBob', 'Alice\nAlice', 'Bob\nAlice', 'Nothing'],
      optionLabelsDa: { Nothing: 'Intet' },
      answer: 0,
      explanation: {
        en: 'Both implementations print the value passed to accept. The anonymous class is used for Alice and the lambda for Bob, so the output is Alice then Bob.',
        da: 'Begge implementeringer udskriver værdien, der gives til accept. Den anonyme klasse bruges til Alice, og lambdaen bruges til Bob, så udskriften er Alice og derefter Bob.',
      },
    }),
    b.annotate({
      slug: 'anonymous-class-parts',
      section: 'Anonymous class and lambda',
      prompt: {
        en: 'Label each marked part of the anonymous class.',
        da: 'Sæt den rigtige forklaring på hver markeret del af den anonyme klasse.',
      },
      code: 'Consumer<String> printer = new Consumer<String>() {\n    @Override\n    public void accept(String name) {\n        System.out.println(name);\n    }\n};',
      targets: [
        { text: 'new Consumer<String>()', label: 'the anonymous class' },
        { text: 'accept', label: 'the abstract method' },
        { text: 'System.out.println(name);', label: 'the behaviour' },
      ],
      annotations: [
        { en: 'Creates an instance of an unnamed class', da: 'Opretter en instans af en klasse uden navn' },
        { en: 'The single abstract method being implemented', da: 'Den eneste abstrakte metode, der implementeres' },
        { en: 'Runs whenever accept is called', da: 'Kører, hver gang accept kaldes' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The anonymous class is declared and instantiated at the same time. It implements accept, and the method body is the behaviour that runs for each call.',
        da: 'Den anonyme klasse erklæres og instantieres på samme tid. Den implementerer accept, og metodens krop er den adfærd, der kører ved hvert kald.',
      },
    }),
    b.output({
      slug: 'lambda-not-run-on-creation',
      section: 'Anonymous class and lambda',
      code: 'import java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> printer = name -> System.out.println("Hello, " + name);\n        System.out.println("Handler ready");\n    }\n}',
      options: ['Handler ready', 'Hello, Handler ready', 'Hello, Alice', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Der udskrives intet' },
      answer: 0,
      explanation: {
        en: 'Creating a lambda does not execute its body. Since printer is never called, only Handler ready is printed.',
        da: 'Det at oprette en lambda udfører ikke dens krop. Fordi printer aldrig kaldes, udskrives kun Handler ready.',
      },
    }),

    b.typed({
      slug: 'runnable-hello-lambda',
      section: 'Anonymous class and lambda',
      prompt: {
        en: 'Rewrite the anonymous class as a lambda that prints Ready from run(). Use an empty parameter list.',
        da: 'Omskriv den anonyme klasse til en lambda, der udskriver Ready fra run(). Brug en tom parameterliste.',
      },
      code: 'Runnable task = new Runnable() {\n    @Override\n    public void run() {\n        System.out.println("Ready");\n    }\n};\n\n// The same behaviour written as a lambda:\nRunnable lambdaTask = {{answer}};',
      expected: '() -> System.out.println("Ready")',
      alternatives: ['() -> { System.out.println("Ready"); }', '() -> { System.out.println("Ready"); return; }'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) throws Exception {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        Runnable task = {{answer}};\n        task.run();\n        task.run();\n        System.setOut(original);\n        String printed = buffer.toString().replace("\\r\\n", "\\n");\n        if (!printed.equals("Ready\\nReady\\n")) throw new AssertionError("printed: " + printed);\n    }\n}',
      explanation: {
        en: 'Runnable.run takes no arguments and returns nothing, so the lambda has an empty parameter list. The expression body calls println, which is a valid void-compatible statement.',
        da: 'Runnable.run tager ingen argumenter og returnerer intet, så lambdaen har en tom parameterliste. Udtrykskroppen kalder println, som er en gyldig void-kompatibel sætning.',
      },
    }),

    b.output({
      slug: 'same-lambda-called-twice',
      section: 'Anonymous class and lambda',
      code: 'import java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> printer = text -> System.out.println("Name: " + text);\n        printer.accept("Alice");\n        printer.accept("Bob");\n    }\n}',
      options: ['Name: Alice\nName: Bob', 'Name: Alice', 'Name: Bob\nName: Alice', 'Name: Alice\nName: Alice'],
      answer: 0,
      explanation: {
        en: 'One lambda object can be called many times. Each accept passes its own argument, so the body runs once per call with Alice and then Bob.',
        da: 'Ét lambda-objekt kan kaldes mange gange. Hvert accept giver sit eget argument, så kroppen kører én gang pr. kald med Alice og derefter Bob.',
      },
    }),

    // Functional interfaces
    b.single({
      slug: 'which-interface-not-functional',
      section: 'Functional interfaces',
      prompt: {
        en: 'Which interface cannot be the target type of a lambda expression?',
        da: 'Hvilket interface kan ikke være måltype for et lambda-udtryk?',
      },
      code: 'interface A { void run(); }\n\ninterface B {\n    void start();\n    void stop();\n}\n\ninterface C {\n    void run();\n    default void reset() { }\n}\n\ninterface D {\n    void run();\n    boolean equals(Object other);\n}',
      options: [
        { en: 'B, because it declares two abstract methods', da: 'B, fordi den erklærer to abstrakte metoder' },
        { en: 'C, because it has a default method', da: 'C, fordi den har en default-metode' },
        { en: 'D, because it declares equals(Object)', da: 'D, fordi den erklærer equals(Object)' },
        { en: 'A, because it declares no fields', da: 'A, fordi den ikke erklærer nogen felter' },
      ],
      answer: 0,
      explanation: {
        en: 'A functional interface has one abstract method contract. B declares two unrelated methods, so a lambda cannot implement it. Default methods and declarations matching public Object methods do not count as extra abstract methods, and compatible inherited declarations that describe the same contract do not count twice.',
        da: 'Et funktionelt interface har én abstrakt metodekontrakt. B erklærer to uforenelige metoder, så en lambda kan ikke implementere den. Default-metoder og erklæringer, der matcher offentlige Object-metoder, tæller ikke som ekstra abstrakte metoder, og kompatible nedarvede erklæringer, der beskriver samme kontrakt, tæller ikke to gange.',
      },
    }),
    retire(b.matrix({
      slug: 'annotation-and-inheritance',
      section: 'Functional interfaces',
      prompt: {
        en: 'Are these statements about functional interfaces true or false?',
        da: 'Er disse udsagn om funktionelle interfaces sande eller falske?',
      },
      rows: [
        [{ en: '@FunctionalInterface is optional.', da: '@FunctionalInterface er valgfri.' }, 0],
        [{ en: '@FunctionalInterface makes the compiler check the single-method rule.', da: '@FunctionalInterface får compileren til at kontrollere reglen om én abstrakt metode.' }, 0],
        [{ en: 'Inherited abstract methods count towards the single abstract method.', da: 'Nedarvede abstrakte metoder tæller med i den eneste abstrakte metode.' }, 0],
        [{ en: 'An interface with two abstract methods can be marked @FunctionalInterface.', da: 'Et interface med to abstrakte metoder kan markeres med @FunctionalInterface.' }, 1],
        [{ en: 'A static helper method on an interface adds an abstract requirement.', da: 'En statisk hjælpemetode på et interface tilføjer et abstrakt krav.' }, 1],
      ],
      explanation: {
        en: 'The annotation is optional; its only job is to make the compiler reject an interface that does not have exactly one abstract method. Inherited abstract methods count, so they can break the rule even when the interface declares none itself. Static, default and private methods add no abstract requirement.',
        da: 'Annotationen er valgfri; dens eneste opgave er at få compileren til at afvise et interface, der ikke har præcis én abstrakt metode. Nedarvede abstrakte metoder tæller med, så de kan bryde reglen, selv når interfacet ikke selv erklærer nogen. Statiske, default- og private metoder tilføjer intet abstrakt krav.',
      },
    })),
    b.matrix({
      slug: 'annotation-and-inheritance-contract',
      section: 'Functional interfaces',
      prompt: {
        en: 'Are these statements about the @FunctionalInterface annotation and the one-abstract-method-contract rule true or false?',
        da: 'Er disse udsagn om @FunctionalInterface-annotationen og reglen om én abstrakt metodekontrakt sande eller falske?',
      },
      rows: [
        [{ en: '@FunctionalInterface is optional.', da: '@FunctionalInterface er valgfri.' }, 0],
        [{ en: '@FunctionalInterface makes the compiler check the single-method rule.', da: '@FunctionalInterface får compileren til at kontrollere reglen om én abstrakt metode.' }, 0],
        [
          {
            en: 'Inherited abstract methods count towards the one abstract method contract, unless they are compatible and describe the same contract.',
            da: 'Nedarvede abstrakte metoder tæller med i den ene abstrakte metodekontrakt, medmindre de er kompatible og beskriver samme kontrakt.',
          },
          0,
        ],
        [
          {
            en: 'An interface with two unrelated abstract methods can be marked @FunctionalInterface.',
            da: 'Et interface med to uforenelige abstrakte metoder kan markeres med @FunctionalInterface.',
          },
          1,
        ],
        [{ en: 'A static helper method on an interface adds an abstract requirement.', da: 'En statisk hjælpemetode på et interface tilføjer et abstrakt krav.' }, 1],
      ],
      explanation: {
        en: 'The annotation is optional; its only job is to make the compiler reject an interface that does not have exactly one abstract method contract. Inherited abstract methods count, so unrelated ones can break the rule even when the interface declares none itself; compatible inherited declarations that describe the same contract do not. Static, default and private methods add no abstract requirement.',
        da: 'Annotationen er valgfri; dens eneste opgave er at få compileren til at afvise et interface, der ikke har præcis én abstrakt metodekontrakt. Nedarvede abstrakte metoder tæller med, så uforenelige kan bryde reglen, selv når interfacet ikke selv erklærer nogen; kompatible nedarvede erklæringer, der beskriver samme kontrakt, gør ikke. Statiske, default- og private metoder tilføjer intet abstrakt krav.',
      },
    }),
    b.single({
      slug: 'var-lambda-no-target',
      section: 'Functional interfaces',
      prompt: {
        en: 'What happens with this declaration?',
        da: 'Hvad sker der med denne deklaration?',
      },
      code: 'var printer = name -> System.out.println(name);',
      options: [
        { en: 'It does not compile: the lambda has no target type, so name has no type.', da: 'Den kan ikke kompilere: lambdaen har ingen måltype, så name har ingen type.' },
        { en: 'It compiles and printer becomes a Consumer<String>.', da: 'Den kompilerer, og printer bliver en Consumer<String>.' },
        { en: 'It compiles and printer becomes a Function<String, String>.', da: 'Den kompilerer, og printer bliver en Function<String, String>.' },
        { en: 'It compiles, but only if name is also declared with a type.', da: 'Den kompilerer, men kun hvis name også erklæres med en type.' },
      ],
      answer: 0,
      explanation: {
        en: 'A lambda alone does not provide enough type information for var. The target type must come from an assignment to a known functional-interface type, a method argument or a cast.',
        da: 'En lambda alene giver ikke nok typeinformation til var. Måltypen skal komme fra en tildeling til en kendt funktionel interface-type, et metodekald eller en cast.',
      },
    }),
    b.multi({
      slug: 'target-type-sources',
      section: 'Functional interfaces',
      prompt: {
        en: 'Which of these can give a lambda its target type? Select all that apply.',
        da: 'Hvilke af disse kan give en lambda sin måltype? Vælg alle, der passer.',
      },
      options: [
        { en: 'Assigning it to a variable of a functional-interface type', da: 'At tildele den til en variabel af en funktionel interface-type' },
        { en: 'Passing it as an argument to a method that expects a functional interface', da: 'At give den som argument til en metode, der forventer et funktionelt interface' },
        { en: 'Casting it to a functional-interface type', da: 'At caste den til en funktionel interface-type' },
        { en: 'Declaring it with var', da: 'At erklære den med var' },
        { en: 'Calling it immediately with .run()', da: 'At kalde den med det samme med .run()' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Assignment, method arguments and casts all state the required interface, which determines the parameter and return types. var gives no such information, and a lambda has no .run() method of its own.',
        da: 'Tildeling, metodeargumenter og casts angiver alle den krævede interface, som bestemmer parameter- og returtyperne. var giver ingen sådan information, og en lambda har ikke sin egen .run()-metode.',
      },
    }),
    b.bug({
      slug: 'two-abstract-methods',
      section: 'Functional interfaces',
      prompt: {
        en: 'The interface should be usable as the target type of a lambda, but it does not compile. Mark the line with the bug.',
        da: 'Interfacet skal kunne bruges som måltype for en lambda, men det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: '@FunctionalInterface\ninterface Formatter {\n    String format(String text);\n    String describe();\n}',
      line: 4,
      explanation: {
        en: 'A functional interface may have only one abstract method, and @FunctionalInterface makes the compiler enforce it. describe() is a second abstract method, so line 4 must be removed or given a body.',
        da: 'Et funktionelt interface må kun have én abstrakt metode, og @FunctionalInterface får compileren til at håndhæve det. describe() er en anden abstrakt metode, så linje 4 skal fjernes eller have en krop.',
      },
    }),

    // Parameters and bodies
    b.matrix({
      slug: 'parentheses-rules',
      section: 'Parameters and bodies',
      prompt: {
        en: 'Is each lambda parameter list valid Java?',
        da: 'Er hver af disse lambda-parameterlister gyldig Java?',
      },
      rows: [
        [{ en: '() -> 42', da: '() -> 42' }, 0],
        [{ en: 'x -> x * 2', da: 'x -> x * 2' }, 0],
        [{ en: '(String name) -> name.length()', da: '(String name) -> name.length()' }, 0],
        [{ en: 'x, y -> x + y', da: 'x, y -> x + y' }, 1],
        [{ en: '(x) -> x + 1', da: '(x) -> x + 1' }, 0],
      ],
      columns: [
        { en: 'Valid', da: 'Gyldig' },
        { en: 'Invalid', da: 'Ugyldig' },
      ],
      explanation: {
        en: 'Parentheses may be omitted only for a single parameter with an inferred type. They are required for no parameters, multiple parameters and explicitly typed parameters, and they are always allowed.',
        da: 'Parenteser kan kun udelades ved én parameter med en udledt type. De er påkrævede ved ingen parametre, flere parametre og eksplicit typede parametre, og de er altid tilladte.',
      },
    }),
    b.typed({
      slug: 'function-length-lambda',
      section: 'Parameters and bodies',
      prompt: {
        en: 'Complete the lambda so length maps a String to its number of characters. Use text as the parameter name.',
        da: 'Udfyld lambdaen, så length mapper en String til antallet af tegn. Brug text som parameternavn.',
      },
      code: 'Function<String, Integer> length = {{answer}};\nSystem.out.println(length.apply("Java"));',
      expected: 'text -> text.length()',
      alternatives: ['(text) -> text.length()', '(String text) -> text.length()'],
      codeCheck:
        'import java.util.function.Function;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> length = {{answer}};\n        if (length.apply("Java") != 4) throw new AssertionError("Java");\n        if (length.apply("") != 0) throw new AssertionError("empty");\n        if (length.apply("Lambda") != 6) throw new AssertionError("Lambda");\n    }\n}',
      explanation: {
        en: 'The expression text.length() is the result, so no return keyword is needed. The parameter type comes from Function<String, Integer>, which is why text needs no declaration.',
        da: 'Udtrykket text.length() er resultatet, så nøgleordet return er ikke nødvendigt. Parametertypen kommer fra Function<String, Integer>, og derfor behøver text ingen deklaration.',
      },
    }),
    b.output({
      slug: 'expression-and-block-body',
      section: 'Parameters and bodies',
      code: 'import java.util.function.IntBinaryOperator;\n\npublic class Main {\n    public static void main(String[] args) {\n        IntBinaryOperator add = (a, b) -> a + b;\n\n        IntBinaryOperator addAndPrint = (a, b) -> {\n            int sum = a + b;\n            System.out.println("Sum: " + sum);\n            return sum;\n        };\n\n        System.out.println(add.applyAsInt(2, 3));\n        System.out.println(addAndPrint.applyAsInt(2, 3));\n    }\n}',
      options: ['5\nSum: 5\n5', 'Sum: 5\n5\n5', '5\n5\nSum: 5', '5\nSum: 5\nSum: 5'],
      answer: 0,
      explanation: {
        en: 'add returns 5 without printing. addAndPrint prints Sum: 5 and returns 5, which the last println prints. The block body needs its explicit return.',
        da: 'add returnerer 5 uden at udskrive. addAndPrint udskriver Sum: 5 og returnerer 5, som den sidste println udskriver. Blok-kroppen kræver sit eksplicitte return.',
      },
    }),
    b.bug({
      slug: 'block-body-missing-return',
      section: 'Parameters and bodies',
      prompt: {
        en: 'add should return the sum of its two arguments, but the lambda does not compile. Mark the line with the bug.',
        da: 'add skal returnere summen af sine to argumenter, men lambdaen kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'IntBinaryOperator add = (a, b) -> {\n    int sum = a + b;\n    sum;\n};',
      line: 3,
      explanation: {
        en: 'sum; is not a valid Java statement. Write return sum; to return the computed value from the lambda block.',
        da: 'sum; er ikke en gyldig Java-sætning. Skriv return sum; for at returnere den beregnede værdi fra lambdablokken.',
      },
    }),
    b.single({
      slug: 'invalid-function-lambda',
      section: 'Parameters and bodies',
      prompt: {
        en: 'Function<String, String> has the method String apply(String value). Which lambda does not compile as its implementation?',
        da: 'Function<String, String> har metoden String apply(String value). Hvilken lambda kan ikke kompilere som dens implementering?',
      },
      options: [
        { en: 's -> { s.trim(); }', da: 's -> { s.trim(); }' },
        { en: 's -> s.trim()', da: 's -> s.trim()' },
        { en: 's -> { return s.trim(); }', da: 's -> { return s.trim(); }' },
        { en: '(String s) -> s.trim()', da: '(String s) -> s.trim()' },
      ],
      answer: 0,
      explanation: {
        en: 'The block calls trim but never returns its result, so the value-returning method has no value on that path. The other three supply the trimmed string as the result.',
        da: 'Blokken kalder trim, men returnerer aldrig resultatet, så den værdireturnerende metode har ingen værdi på det forløb. De tre andre giver den trimmede streng som resultat.',
      },
    }),
    b.typed({
      slug: 'supplier-guest-lambda',
      section: 'Parameters and bodies',
      prompt: {
        en: 'Complete the lambda so defaultName produces the text Guest when get() is called. Use no parameters.',
        da: 'Udfyld lambdaen, så defaultName giver teksten Guest, når get() kaldes. Brug ingen parametre.',
      },
      code: 'Supplier<String> defaultName = {{answer}};\nSystem.out.println(defaultName.get());',
      expected: '() -> "Guest"',
      alternatives: ['() -> { return "Guest"; }', '() -> ("Guest")'],
      codeCheck:
        'import java.util.function.Supplier;\n\npublic class Main {\n    public static void main(String[] args) {\n        Supplier<String> defaultName = {{answer}};\n        if (!"Guest".equals(defaultName.get())) throw new AssertionError("first call");\n        if (!"Guest".equals(defaultName.get())) throw new AssertionError("second call");\n    }\n}',
      explanation: {
        en: 'A Supplier takes no arguments, so the parameter list is the empty (). The expression body "Guest" is returned by get().',
        da: 'En Supplier tager ingen argumenter, så parameterlisten er den tomme (). Udtrykskroppen "Guest" returneres af get().',
      },
    }),

    b.tokens({
      slug: 'lambda-arrow-token',
      section: 'Parameters and bodies',
      prompt: {
        en: 'Complete the lambda so it doubles each number.',
        da: 'Udfyld lambdaen, så den fordobler hvert tal.',
      },
      code: 'UnaryOperator<Integer> doubleIt = number {{arrow}} number * 2;',
      tokens: ['->', '=>', '::', '<-'],
      answers: { arrow: 0 },
      explanation: {
        en: 'The arrow -> separates the parameter list from the body. => belongs to JavaScript-style arrows, and :: creates a method reference rather than a lambda.',
        da: 'Pilen -> adskiller parameterlisten fra kroppen. => hører til JavaScript-agtige pile, og :: opretter en metodereference i stedet for en lambda.',
      },
    }),
    b.single({
      slug: 'void-lambda-bare-return',
      section: 'Parameters and bodies',
      prompt: {
        en: 'A Consumer lambda has a block body and should stop early for blank input. Which body is legal?',
        da: 'En Consumer-lambda har en blok-krop og skal stoppe tidligt ved tomt input. Hvilken krop er lovlig?',
      },
      options: [
        { en: 'text -> { if (text.isBlank()) { return; } System.out.println(text); }', da: 'text -> { if (text.isBlank()) { return; } System.out.println(text); }' },
        { en: 'text -> { if (text.isBlank()) { return text; } System.out.println(text); }', da: 'text -> { if (text.isBlank()) { return text; } System.out.println(text); }' },
        { en: 'text -> { if (text.isBlank()) { return null; } System.out.println(text); }', da: 'text -> { if (text.isBlank()) { return null; } System.out.println(text); }' },
        { en: 'text -> { if (text.isBlank()) { break; } System.out.println(text); }', da: 'text -> { if (text.isBlank()) { break; } System.out.println(text); }' },
      ],
      answer: 0,
      explanation: {
        en: 'A void lambda returns no value, but a bare return; may leave it early. Returning text or null gives a value, which accept does not allow, and break is only for loops and switch.',
        da: 'En void-lambda returnerer ingen værdi, men en bar return; kan forlade den tidligt. At returnere text eller null giver en værdi, som accept ikke tillader, og break hører kun til løkker og switch.',
      },
    }),

    b.output({
      slug: 'foreach-names-output',
      section: 'Anonymous class and lambda',
      code: 'import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = List.of("Alice", "Bob", "Charlie");\n        names.forEach(name -> System.out.println(name));\n    }\n}',
      options: ['Alice\nBob\nCharlie', 'Alice', 'Alice\nBob\nCharlie\nAlice\nBob\nCharlie', 'Nothing'],
      optionLabelsDa: { Nothing: 'Intet' },
      answer: 0,
      explanation: {
        en: 'forEach calls the lambda once per element, in list order, so each name is printed once. The lambda body runs three times, not once at creation.',
        da: 'forEach kalder lambdaen én gang pr. element i listens rækkefølge, så hvert navn udskrives én gang. Lambdaens krop kører tre gange, ikke én gang ved oprettelsen.',
      },
    }),
    b.single({
      slug: 'throwing-path-no-return',
      section: 'Parameters and bodies',
      prompt: {
        en: 'Function<String, Integer> must return an Integer. Why does this block body compile?',
        da: 'Function<String, Integer> skal returnere en Integer. Hvorfor kompilerer denne blok-krop?',
      },
      code: 'Function<String, Integer> parse = text -> {\n    if (text.isBlank()) {\n        throw new IllegalArgumentException("blank");\n    }\n    return Integer.parseInt(text);\n};',
      options: [
        { en: 'The throwing path never reaches the closing brace, so every path that completes returns a value.', da: 'Det kastende forløb når aldrig den afsluttende klamme, så alle forløb, der afsluttes, returnerer en værdi.' },
        { en: 'A block body in a lambda may always omit return when it has an if statement.', da: 'En blok-krop i en lambda må altid udelade return, når den har en if-sætning.' },
        { en: 'Because parseInt throws an exception instead of returning.', da: 'Fordi parseInt kaster en undtagelse i stedet for at returnere.' },
        { en: 'Because the lambda parameter text supplies the return value.', da: 'Fordi lambda-parameteren text leverer returværdien.' },
      ],
      answer: 0,
      explanation: {
        en: 'A value-returning block must return on every path that completes normally, but a path that throws is exempt because it leaves the method. The if branch throws, and the remaining path returns the parse result: Integer.parseInt returns an int, which Java boxes automatically into an Integer.',
        da: 'En værdireturnerende blok skal returnere på alle forløb, der afsluttes normalt, men et forløb, der kaster en undtagelse, er undtaget, fordi det forlader metoden. If-grenen kaster, og det resterende forløb returnerer resultatet af parsingen: `Integer.parseInt` returnerer en `int`, som Java automatisk pakker i en `Integer`.',
      },
    }),

    // Standard funktionelle interfaces
    b.match({
      slug: 'interface-abstract-methods',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'Match each standard functional interface to its abstract method.',
        da: 'Match hvert standard-funktionelt interface med dets abstrakte metode.',
      },
      pairs: [
        [{ code: 'Consumer<T>' }, { en: 'void accept(T value)', da: 'void accept(T value)' }],
        [{ code: 'Supplier<T>' }, { en: 'T get()', da: 'T get()' }],
        [{ code: 'Function<T, R>' }, { en: 'R apply(T value)', da: 'R apply(T value)' }],
        [{ code: 'Predicate<T>' }, { en: 'boolean test(T value)', da: 'boolean test(T value)' }],
        [{ code: 'UnaryOperator<T>' }, { en: 'T apply(T value)', da: 'T apply(T value)' }],
      ],
      explanation: {
        en: 'Consumer acts without returning, Supplier produces, Function and UnaryOperator transform, and Predicate answers a yes/no question. UnaryOperator is the same-type variant of Function.',
        da: 'Consumer udfører en handling uden at returnere, Supplier producerer, Function og UnaryOperator transformerer, og Predicate svarer ja eller nej. UnaryOperator er samme-type-varianten af Function.',
      },
    }),
    b.output({
      slug: 'standard-interfaces-output',
      section: 'Standard functional interfaces',
      code: 'import java.util.ArrayList;\nimport java.util.List;\nimport java.util.function.Consumer;\nimport java.util.function.Function;\nimport java.util.function.Predicate;\nimport java.util.function.Supplier;\nimport java.util.function.UnaryOperator;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> printer = message -> System.out.println(message);\n        Supplier<String> defaultName = () -> "Guest";\n        Function<String, Integer> length = text -> text.length();\n        Predicate<Integer> negative = number -> number < 0;\n        UnaryOperator<Integer> doubleIt = number -> number * 2;\n\n        printer.accept(defaultName.get());\n        System.out.println(length.apply("Java"));\n        System.out.println(negative.test(-2));\n        System.out.println(doubleIt.apply(5));\n\n        ArrayList<Integer> numbers = new ArrayList<>(List.of(-2, 0, 3));\n        numbers.removeIf(negative);\n        System.out.println(numbers);\n    }\n}',
      options: ['Guest\n4\ntrue\n10\n[0, 3]', 'Guest\n4\nfalse\n10\n[-2, 0, 3]', 'Guest\n4\ntrue\n10\n[-2]', '[Guest]\n4\ntrue\n10\n[0, 3]'],
      answer: 0,
      explanation: {
        en: 'defaultName.get() returns Guest, Java has length 4, -2 is negative, and 5 doubles to 10. removeIf removes the negative element, leaving [0, 3].',
        da: 'defaultName.get() returnerer Guest, Java har længden 4, -2 er negativ, og 5 fordobles til 10. removeIf fjerner det negative element, så [0, 3] er tilbage.',
      },
    }),
    b.output({
      slug: 'removeif-even-output',
      section: 'Standard functional interfaces',
      code: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> numbers = new ArrayList<>(List.of(1, 2, 3, 4));\n        numbers.removeIf(number -> number % 2 == 0);\n        System.out.println(numbers);\n    }\n}',
      options: ['[1, 3]', '[2, 4]', '[1, 2, 3, 4]', '[]'],
      answer: 0,
      explanation: {
        en: 'removeIf removes the elements for which the predicate returns true. The even numbers 2 and 4 are removed, so the odd numbers remain.',
        da: 'removeIf fjerner de elementer, hvor predicate returnerer true. De lige tal 2 og 4 fjernes, så de ulige tal er tilbage.',
      },
    }),
    b.bug({
      slug: 'removeif-immutable-bug',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'The code should print [0, 3], but removeIf throws UnsupportedOperationException. Mark the line that causes it.',
        da: 'Koden skal udskrive [0, 3], men removeIf kaster UnsupportedOperationException. Markér linjen, der forårsager det.',
      },
      code: 'List<Integer> numbers = List.of(-2, 0, 3);\nnumbers.removeIf(number -> number < 0);\nSystem.out.println(numbers);',
      line: 1,
      explanation: {
        en: 'List.of creates an immutable list, so removeIf throws UnsupportedOperationException. Line 1 must use new ArrayList<>(List.of(...)) to allow removal.',
        da: 'List.of opretter en uforanderlig liste, så removeIf kaster UnsupportedOperationException. Linje 1 skal bruge new ArrayList<>(List.of(...)) for at tillade fjernelse.',
      },
    }),
    b.single({
      slug: 'supplier-scenario',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'A method needs a piece of code that produces a default name only when asked, and it takes no input. Which standard interface fits?',
        da: 'En metode skal bruge et stykke kode, der først producerer et standardnavn, når det bliver spurgt, og som ikke tager noget input. Hvilket standard-interface passer?',
      },
      options: [
        { en: 'Supplier<String>', da: 'Supplier<String>' },
        { en: 'Consumer<String>', da: 'Consumer<String>' },
        { en: 'Function<String, String>', da: 'Function<String, String>' },
        { en: 'Predicate<String>', da: 'Predicate<String>' },
      ],
      answer: 0,
      explanation: {
        en: 'Supplier.get() takes no argument and returns a value, which matches producing a name on demand. Consumer needs an input and returns nothing.',
        da: 'Supplier.get() tager ingen argumenter og returnerer en værdi, hvilket passer til at producere et navn efter behov. Consumer kræver et input og returnerer intet.',
      },
    }),
    b.categorise({
      slug: 'lambda-return-categories',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'Sort each lambda by the standard interface it most directly implements.',
        da: 'Sortér hver lambda efter det standard-interface, den mest direkte implementerer.',
      },
      categories: [
        { en: 'Returns boolean', da: 'Returnerer boolean' },
        { en: 'Returns the same type', da: 'Returnerer samme type' },
        { en: 'Takes no input', da: 'Tager intet input' },
      ],
      items: [
        [{ en: 'number -> number > 0', da: 'number -> number > 0' }, 0],
        [{ en: 'text -> text.toUpperCase()', da: 'text -> text.toUpperCase()' }, 1],
        [{ en: '() -> "Guest"', da: '() -> "Guest"' }, 2],
        [{ en: 'word -> word.startsWith("A")', da: 'word -> word.startsWith("A")' }, 0],
        [{ en: 'value -> value * 2', da: 'value -> value * 2' }, 1],
        [{ en: '() -> new ArrayList<String>()', da: '() -> new ArrayList<String>()' }, 2],
      ],
      explanation: {
        en: 'Predicate.test returns boolean, UnaryOperator.apply returns a value of the same type, and Supplier.get takes no argument. The two boolean lambdas and the two no-input lambdas show the pattern is about shape, not the exact expression.',
        da: 'Predicate.test returnerer boolean, UnaryOperator.apply returnerer en værdi af samme type, og Supplier.get tager ingen argumenter. De to boolean-lambdaer og de to lambdaer uden input viser, at mønstret handler om formen, ikke det præcise udtryk.',
      },
    }),
    b.single({
      slug: 'removeif-vs-filter',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'Which statement about removeIf() and Stream.filter() is correct?',
        da: 'Hvilket udsagn om removeIf() og Stream.filter() er korrekt?',
      },
      options: [
        { en: 'removeIf() removes elements that match the predicate; filter() keeps elements that match it.', da: 'removeIf() fjerner elementer, der matcher predicate; filter() beholder elementer, der matcher det.' },
        { en: 'Both remove elements that match the predicate.', da: 'Begge fjerner elementer, der matcher predicate.' },
        { en: 'Both keep elements that match the predicate.', da: 'Begge beholder elementer, der matcher predicate.' },
        { en: 'removeIf() keeps elements that match the predicate; filter() removes them.', da: 'removeIf() beholder elementer, der matcher predicate; filter() fjerner dem.' },
      ],
      answer: 0,
      explanation: {
        en: 'The two operations have opposite effect on the matching elements. filter() is a stream operation that retains matches, while removeIf() mutates the list by deleting them.',
        da: 'De to operationer har modsat effekt på de matchende elementer. filter() er en stream-operation, der beholder matches, mens removeIf() ændrer listen ved at slette dem.',
      },
    }),
    b.multi({
      slug: 'standard-interfaces-facts',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'Which statements about the standard functional interfaces are true? Select all that apply.',
        da: 'Hvilke udsagn om standard-funktionelle interfaces er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'Consumer’s accept returns void.', da: 'Metoden `accept` på `Consumer` returnerer void.' },
        { en: 'Supplier’s get takes no parameters.', da: 'Metoden `get` på `Supplier` tager ingen parametre.' },
        { en: 'Function’s apply may return a different type than its input.', da: 'Metoden `apply` på `Function` kan returnere en anden type end sit input.' },
        { en: 'Predicate’s test returns a String.', da: 'Metoden `test` på `Predicate` returnerer en `String`.' },
        { en: 'UnaryOperator’s apply takes two arguments.', da: 'Metoden `apply` på `UnaryOperator` tager to argumenter.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Consumer performs an action, Supplier produces without input, and Function can change the type. Predicate returns boolean, and UnaryOperator takes one argument of the same type it returns.',
        da: 'Consumer udfører en handling, Supplier producerer uden input, og Function kan skifte type. Predicate returnerer boolean, og UnaryOperator tager ét argument af samme type, som den returnerer.',
      },
    }),

    b.matrix({
      slug: 'two-argument-variants',
      section: 'Standard functional interfaces',
      prompt: {
        en: 'Are these statements about two-argument and primitive functional interfaces true or false?',
        da: 'Er disse udsagn om funktionelle interfaces med to argumenter og primitive varianter sande eller falske?',
      },
      rows: [
        [{ en: 'BiFunction<T, U, R> has the method R apply(T value, U other).', da: 'BiFunction<T, U, R> har metoden R apply(T value, U other).' }, 0],
        [{ en: 'BiConsumer<T, U> has the method void accept(T value, U other).', da: 'BiConsumer<T, U> har metoden void accept(T value, U other).' }, 0],
        [{ en: 'BiPredicate<T, U> has the method boolean test(T value, U other).', da: 'BiPredicate<T, U> har metoden boolean test(T value, U other).' }, 0],
        [{ en: 'The Bi variants take one argument and return two values.', da: 'Bi-varianterne tager ét argument og returnerer to værdier.' }, 1],
        [{ en: 'IntBinaryOperator avoids boxing primitive int inputs and results.', da: 'IntBinaryOperator undgår boxing af primitive int-input og -resultater.' }, 0],
      ],
      explanation: {
        en: 'The Bi prefix means two arguments, not two return values. Primitive specialisations such as IntBinaryOperator exist so int values need not be boxed into Integer.',
        da: 'Præfikset Bi betyder to argumenter, ikke to returværdier. Primitive specialiseringer som IntBinaryOperator findes, så int-værdier ikke skal boxes til Integer.',
      },
    }),

    // JavaFX event handlers
    b.single({
      slug: 'change-listener-arity',
      section: 'JavaFX event handlers',
      prompt: {
        en: 'A JavaFX ChangeListener needs both the old and new values of a text field. How many parameters does its lambda have?',
        da: 'En ChangeListener i JavaFX skal modtage både den gamle og den nye værdi fra et tekstfelt. Hvor mange parametre har lambdaen?',
      },
      options: [
        { en: 'Three: observable, oldValue and newValue', da: 'Tre: observable, oldValue og newValue' },
        { en: 'One: the new value', da: 'Én: den nye værdi' },
        { en: 'Two: the old value and the new value', da: 'To: den gamle værdi og den nye værdi' },
        { en: 'None, because a listener only observes', da: 'Ingen, fordi en listener kun observerer' },
      ],
      answer: 0,
      explanation: {
        en: 'The lambda implements ChangeListener.changed(observable, oldValue, newValue), which has three parameters. A one- or two-parameter lambda does not match that method.',
        da: 'Lambdaen implementerer ChangeListener.changed(observable, oldValue, newValue), som har tre parametre. En lambda med én eller to parametre matcher ikke den metode.',
      },
    }),
    b.single({
      slug: 'action-handler-arity',
      section: 'JavaFX event handlers',
      prompt: {
        en: 'Button.setOnAction() expects an EventHandler<ActionEvent>, whose method is handle(ActionEvent event). Which lambda fits?',
        da: 'Button.setOnAction() forventer en EventHandler<ActionEvent>, hvis metode er handle(ActionEvent event). Hvilken lambda passer?',
      },
      options: [
        { en: 'event -> System.out.println("Saved")', da: 'event -> System.out.println("Saved")' },
        { en: '() -> System.out.println("Saved")', da: '() -> System.out.println("Saved")' },
        { en: '(a, b) -> System.out.println("Saved")', da: '(a, b) -> System.out.println("Saved")' },
        { en: '(a, b, c) -> System.out.println("Saved")', da: '(a, b, c) -> System.out.println("Saved")' },
      ],
      answer: 0,
      explanation: {
        en: 'handle takes exactly one ActionEvent, so the lambda must declare one parameter. A no-parameter lambda fits a method such as Supplier.get, not an event handler.',
        da: 'handle tager præcis én ActionEvent, så lambdaen skal erklære én parameter. En lambda uden parametre passer til en metode som Supplier.get, ikke til en event handler.',
      },
    }),
    b.single({
      slug: 'programmatic-change-listener',
      section: 'JavaFX event handlers',
      prompt: {
        en: 'The checkbox starts unselected, and the code then calls setSelected(true) without any user interaction. What is printed?',
        da: 'Checkboxen starter som ikke-valgt, og koden kalder derefter setSelected(true) uden brugerinteraktion. Hvad udskrives?',
      },
      code: 'CheckBox checkBox = new CheckBox("Receive updates");\ncheckBox.selectedProperty().addListener((observable, oldValue, newValue) ->\n    System.out.println("Selected: " + newValue));\ncheckBox.setSelected(true);',
      options: [
        { en: 'Selected: true', da: 'Selected: true' },
        { en: 'Nothing, because the user did not click the checkbox', da: 'Intet, fordi brugeren ikke klikkede på checkboxen' },
        { en: 'Selected: false', da: 'Selected: false' },
        { en: 'Selected: true, then Selected: false', da: 'Selected: true og derefter Selected: false' },
      ],
      answer: 0,
      explanation: {
        en: 'A property listener responds to programmatic changes as well as user interaction. setSelected(true) changes the property, so the listener prints the new value true.',
        da: 'En property listener reagerer både på programmatiske ændringer og på brugerinteraktion. setSelected(true) ændrer egenskaben, så listeneren udskriver den nye værdi true.',
      },
    }),
    b.match({
      slug: 'javafx-handler-match',
      section: 'JavaFX event handlers',
      prompt: {
        en: 'Match each JavaFX registration to what it prints.',
        da: 'Match hver JavaFX-registrering med det, den udskriver.',
      },
      pairs: [
        [{ code: 'button.setOnAction(event ->\n    System.out.println("Saved"));' }, { en: 'Prints Saved when the button is activated', da: 'Udskriver Saved, når knappen aktiveres' }],
        [{ code: 'textField.textProperty().addListener(\n    (observable, oldValue, newValue) ->\n        System.out.println("Text: " + newValue));' }, { en: 'Prints the new text after every change', da: 'Udskriver den nye tekst efter hver ændring' }],
        [{ code: 'checkBox.selectedProperty().addListener(\n    (observable, oldValue, newValue) ->\n        System.out.println("Selected: " + newValue));' }, { en: 'Prints Selected: true or Selected: false when toggled', da: 'Udskriver Selected: true eller Selected: false ved skift' }],
      ],
      explanation: {
        en: 'The action handler runs on activation, and the two property listeners receive observable, oldValue and newValue. The checkbox prints the new Boolean value.',
        da: 'Action-handleren kører ved aktivering, og de to property listeners modtager observable, oldValue og newValue. Checkboxen udskriver den nye Boolean-værdi.',
      },
    }),
    b.matrix({
      slug: 'javafx-facts',
      section: 'JavaFX event handlers',
      prompt: {
        en: 'Are these statements about JavaFX handlers true or false?',
        da: 'Er disse udsagn om JavaFX-handlere sande eller falske?',
      },
      rows: [
        [{ en: 'JavaFX is part of the standard JDK.', da: 'JavaFX er en del af standard-JDK\'en.' }, 1],
        [{ en: 'Controls must be added to the scene to appear on screen.', da: 'Kontroller skal føjes til scenen for at vises på skærmen.' }, 0],
        [{ en: 'A handler’s body runs when the handler is registered.', da: 'En handlers krop kører, når handleren registreres.' }, 1],
        [{ en: 'Property listeners also react to programmatic changes.', da: 'Property listeners reagerer også på programmatiske ændringer.' }, 0],
        [{ en: 'A button action can come from keyboard activation, not only a mouse click.', da: 'En knaphandling kan komme fra tastatur aktivering, ikke kun et museklik.' }, 0],
      ],
      explanation: {
        en: 'JavaFX is a separate dependency, so it is not in the standard JDK. Controls must be placed in the scene to be visible. Handlers run on the event, not at registration; property listeners respond to any change, and button actions also work from the keyboard.',
        da: 'JavaFX er en separat afhængighed og dermed ikke en del af standard-JDK\'en. Kontroller skal placeres i scenen for at være synlige. Handlere kører ved hændelsen, ikke ved registreringen; property listeners reagerer på enhver ændring, og knaphandlinger virker også fra tastaturet.',
      },
    }),
    b.bug({
      slug: 'setonaction-no-parameter-bug',
      section: 'JavaFX event handlers',
      prompt: {
        en: 'The code should print Saved when the button is activated, but it does not compile. Mark the line with the bug.',
        da: 'Koden skal udskrive Saved, når knappen aktiveres, men den kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'Button button = new Button("Save");\nbutton.setOnAction(() -> System.out.println("Saved"));',
      line: 2,
      explanation: {
        en: 'EventHandler<ActionEvent> has the method handle(ActionEvent event), which takes one argument. The lambda on line 2 must declare a parameter, for example event ->.',
        da: 'EventHandler<ActionEvent> har metoden handle(ActionEvent event), som tager ét argument. Lambdaen på linje 2 skal erklære en parameter, for eksempel event ->.',
      },
    }),

    // Unnamed parameters
    b.single({
      slug: 'underscore-meaning',
      section: 'Unnamed parameters',
      prompt: {
        en: 'Since Java 22, what does _ mean in this handler?',
        da: 'Siden Java 22: hvad betyder _ i denne handler?',
      },
      code: 'button.setOnAction(_ -> System.out.println("Button clicked!"));',
      options: [
        { en: 'An unnamed parameter whose value is intentionally unused', da: 'En navnløs parameter, hvis værdi bevidst ikke bruges' },
        { en: 'A wildcard that accepts every type', da: 'Et wildcard, der accepterer enhver type' },
        { en: 'A normal variable that can be read in the body', da: 'En normal variabel, der kan læses i kroppen' },
        { en: 'An operator that discards the method call', da: 'En operator, der kasserer metodekaldet' },
      ],
      answer: 0,
      explanation: {
        en: '_ marks an unnamed parameter and makes the unused event explicit. It is not an operator, and its value cannot be read in the lambda body.',
        da: '_ markerer en navnløs parameter og gør den ubrugte event eksplicit. Det er ikke en operator, og dens værdi kan ikke læses i lambdaens krop.',
      },
    }),
    b.matrix({
      slug: 'underscore-rules',
      section: 'Unnamed parameters',
      prompt: {
        en: 'Are these statements about the unnamed parameter _ in Java 22 or later true or false?',
        da: 'Er disse udsagn om den navnløse parameter _ i Java 22 eller nyere sande eller falske?',
      },
      rows: [
        [{ en: '_ marks a lambda parameter whose value is intentionally unused.', da: '_ markerer en lambda-parameter, hvis værdi bevidst ikke bruges.' }, 0],
        [{ en: '_ can be read inside the lambda body.', da: '_ kan læses inde i lambdaens krop.' }, 1],
        [{ en: '_ is an operator, not a parameter.', da: '_ er en operator, ikke en parameter.' }, 1],
        [{ en: 'A named parameter such as event works on Java versions without unnamed parameters.', da: 'En navngivet parameter som event virker på Java-versioner uden navnløse parametre.' }, 0],
      ],
      explanation: {
        en: 'The underscore is a marker for an unnamed parameter that declares the value unused. It cannot be read, and Java versions before 22 need a normal name such as event.',
        da: 'Underscore er en markør for en unavngiven parameter, der erklærer værdien ubrugt. Den kan ikke læses, og Java-versioner før 22 kræver et normalt navn som event.',
      },
    }),
    b.single({
      slug: 'replaced-handler',
      section: 'Unnamed parameters',
      prompt: {
        en: 'Both handlers are registered in sequence, and then the button is clicked once. What is printed?',
        da: 'Begge handlere registreres efter hinanden, og derefter klikkes der én gang på knappen. Hvad udskrives?',
      },
      code: 'button.setOnAction(event -> System.out.println("First"));\nbutton.setOnAction(event -> System.out.println("Second"));',
      options: [
        { en: 'Second', da: 'Second' },
        { en: 'First\nSecond', da: 'First\nSecond' },
        { en: 'First', da: 'First' },
        { en: 'Nothing, because the handlers cancel each other', da: 'Intet, fordi handlerne annullerer hinanden' },
      ],
      answer: 0,
      explanation: {
        en: 'Registering a second onAction handler replaces the first; it does not add another handler. Only the second handler runs when the button is activated.',
        da: 'Registrering af en anden onAction-handler erstatter den første; den tilføjer ikke endnu en handler. Kun den anden handler kører, når knappen aktiveres.',
      },
    }),
    b.bug({
      slug: 'underscore-read-bug',
      section: 'Unnamed parameters',
      prompt: {
        en: 'The handler should print Clicked when the button is activated, but it does not compile. Mark the line with the bug.',
        da: 'Handleren skal udskrive Clicked, når knappen aktiveres, men den kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'Button button = new Button("Save");\nbutton.setOnAction(_ -> System.out.println("Clicked: " + _));',
      line: 2,
      explanation: {
        en: 'An unnamed parameter cannot be read in the lambda body, so the concatenation on line 2 is illegal. If the event value is needed, the parameter must have a usable name such as event.',
        da: 'En navnløs parameter kan ikke læses i lambdaens krop, så sammensætningen på linje 2 er ulovlig. Hvis event-værdien skal bruges, skal parameteren have et brugbart navn som event.',
      },
    }),

    b.single({
      slug: 'unnamed-parameter-older-java',
      section: 'Unnamed parameters',
      prompt: {
        en: 'A project must compile on Java 17 and still react to a button. The code currently uses _. What is the correct replacement?',
        da: 'Et projekt skal kunne kompilere på Java 17 og stadig reagere på en knap. Koden bruger i øjeblikket _. Hvad er den korrekte erstatning?',
      },
      code: 'button.setOnAction(_ -> System.out.println("Clicked"));',
      options: [
        { en: 'button.setOnAction(event -> System.out.println("Clicked"));', da: 'button.setOnAction(event -> System.out.println("Clicked"));' },
        { en: 'button.setOnAction(() -> System.out.println("Clicked"));', da: 'button.setOnAction(() -> System.out.println("Clicked"));' },
        { en: 'button.setOnAction(new ActionEvent() -> System.out.println("Clicked"));', da: 'button.setOnAction(new ActionEvent() -> System.out.println("Clicked"));' },
        { en: 'button.setOnAction(void -> System.out.println("Clicked"));', da: 'button.setOnAction(void -> System.out.println("Clicked"));' },
      ],
      answer: 0,
      explanation: {
        en: 'Unnamed parameters exist only since Java 22, so on Java 17 the handler needs a normal parameter name such as event. The parameter must still be present because handle takes an ActionEvent.',
        da: 'Navnløse parametre findes kun fra Java 22, så på Java 17 skal handleren have et normalt parameternavn som event. Parameteren skal stadig være der, fordi handle tager en ActionEvent.',
      },
    }),

    // Captured variables
    b.single({
      slug: 'reassigned-capture-compile',
      section: 'Captured variables',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: 'String prefix = "Hello, ";\nConsumer<String> greeter = name -> System.out.println(prefix + name);\nprefix = "Hi, ";\ngreeter.accept("Alice");',
      options: [
        { en: 'It does not compile: prefix is reassigned after being captured.', da: 'Den kan ikke kompilere: prefix tildeles igen, efter den er fanget.' },
        { en: 'It prints Hi, Alice, because the lambda reads prefix when called.', da: 'Den udskriver Hi, Alice, fordi lambdaen læser prefix, når den kaldes.' },
        { en: 'It prints Hello, Alice, because the lambda froze the first value.', da: 'Den udskriver Hello, Alice, fordi lambdaen fastfrøs den første værdi.' },
        { en: 'It prints nothing, because prefix is no longer final.', da: 'Den udskriver intet, fordi prefix ikke længere er final.' },
      ],
      answer: 0,
      explanation: {
        en: 'A captured local variable must be final or effectively final. Reassigning prefix on the third line makes it non-effectively-final, so the lambda is rejected at compile time.',
        da: 'En fanget lokal variabel skal være final eller effectively final. Når prefix tildeles igen på tredje linje, er den ikke længere effectively final, og lambdaen afvises ved kompilering.',
      },
    }),
    b.bug({
      slug: 'count-increment-bug',
      section: 'Captured variables',
      prompt: {
        en: 'The task should increment count each time it runs, but the code does not compile. Mark the line with the bug.',
        da: 'Tasken skal øge count, hver gang den kører, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'int count = 0;\nRunnable task = () -> count++;\ntask.run();',
      line: 2,
      explanation: {
        en: 'count is a captured local variable, and count++ reassigns it, so it is not effectively final. The lambda on line 2 is rejected; a mutable object such as an int[] element or a field can be changed instead.',
        da: 'count er en fanget lokal variabel, og count++ tildeler den igen, så den er ikke effectively final. Lambdaen på linje 2 afvises; et mutabelt objekt som et int[]-element eller et felt kan ændres i stedet.',
      },
    }),
    b.matrix({
      slug: 'capture-rules',
      section: 'Captured variables',
      prompt: {
        en: 'Are these statements about captured variables true or false?',
        da: 'Er disse udsagn om fangne variabler sande eller falske?',
      },
      rows: [
        [{ en: 'A captured local variable must be final or effectively final.', da: 'En fanget lokal variabel skal være final eller effectively final.' }, 0],
        [{ en: 'A lambda may reassign a captured local variable.', da: 'En lambda må tildele en fanget lokal variabel igen.' }, 1],
        [{ en: 'A lambda may change the state of a captured object through its own methods.', da: 'En lambda må ændre tilstanden af et fanget objekt gennem objektets egne metoder.' }, 0],
        [{ en: 'A lambda introduces its own this.', da: 'En lambda indfører sin egen this.' }, 1],
        [{ en: 'An anonymous class has its own this, unlike a lambda.', da: 'En anonym klasse har sin egen this, i modsætning til en lambda.' }, 0],
      ],
      explanation: {
        en: 'The restriction is on the local variable itself, not on the object it references, so list.add or an array element is allowed while reassigning the variable is not. A lambda keeps the surrounding this; an anonymous class does not.',
        da: 'Begrænsningen gælder den lokale variabel selv, ikke objektet den refererer til, så list.add eller et array-element er tilladt, mens gentildeling af variablen ikke er. En lambda beholder den omgivende this; en anonym klasse gør ikke.',
      },
    }),

    b.single({
      slug: 'field-mutation-allowed',
      section: 'Captured variables',
      prompt: {
        en: 'count is an instance field. Does this lambda compile and run?',
        da: 'count er et instansfelt. Kan denne lambda kompilere og køre?',
      },
      code: 'class Counter {\n    private int count = 0;\n\n    Runnable task() {\n        return () -> count++;\n    }\n}',
      options: [
        { en: 'Yes. The effectively-final rule applies to captured local variables, not to fields.', da: 'Ja. Reglen om effectively final gælder for fangne lokale variabler, ikke for felter.' },
        { en: 'No, because count is reassigned inside the lambda.', da: 'Nej, fordi count tildeles igen inde i lambdaen.' },
        { en: 'No, because a lambda cannot access fields of its enclosing class.', da: 'Nej, fordi en lambda ikke kan tilgå felter i sin omsluttende klasse.' },
        { en: 'Only if count is declared final.', da: 'Kun hvis count erklæres final.' },
      ],
      answer: 0,
      explanation: {
        en: 'count is a field, not a captured local variable, so the effectively-final restriction does not apply and count++ is fine. Only local variables from the surrounding method must be final or effectively final.',
        da: 'count er et felt og ikke en fanget lokal variabel, så begrænsningen om effectively final gælder ikke, og count++ er tilladt. Kun lokale variabler fra den omgivende metode skal være final eller effectively final.',
      },
    }),

    b.single({
      slug: 'unbound-vs-bound-reference',
      section: 'Method references',
      prompt: {
        en: 'Both declarations compile. What is the difference between them?',
        da: 'Begge deklarationer kompilerer. Hvad er forskellen mellem dem?',
      },
      code: 'String prefix = "Java";\nSupplier<Integer> a = prefix::length;\nFunction<String, Integer> b = String::length;',
      options: [
        { en: 'a calls length() on the existing prefix object; b calls it on the string supplied as the argument.', da: 'a kalder length() på det eksisterende prefix-objekt; b kalder den på den streng, der gives som argument.' },
        { en: 'a calls length() on a new String; b calls it on prefix.', da: 'a kalder length() på en ny String; b kalder den på prefix.' },
        { en: 'a is a constructor reference; b is a static method reference.', da: 'a er en konstruktørreference; b er en statisk metodereference.' },
        { en: 'There is none; both always return the length of prefix.', da: 'Der er ingen; begge returnerer altid længden af prefix.' },
      ],
      answer: 0,
      explanation: {
        en: 'prefix::length is bound to one object and takes no argument, so it fits Supplier. String::length is unbound: the argument of apply() supplies the receiver, so it fits Function<String, Integer>.',
        da: 'prefix::length er bundet til ét objekt og tager ingen argumenter, så den passer til Supplier. String::length er ubundet: argumentet til apply() leverer modtageren, så den passer til Function<String, Integer>.',
      },
    }),

    // Method references
    b.match({
      slug: 'method-reference-forms',
      section: 'Method references',
      prompt: {
        en: 'Match each method reference to the kind of method it uses.',
        da: 'Match hver metodereference med den slags metode, den bruger.',
      },
      pairs: [
        [{ code: 'Integer::parseInt' }, { en: 'A static method', da: 'En statisk metode' }],
        [{ code: 'prefix::concat' }, { en: 'An instance method on an existing object', da: 'En instansmetode på et eksisterende objekt' }],
        [{ code: 'String::length' }, { en: 'An instance method on the argument', da: 'En instansmetode på argumentet' }],
        [{ code: 'ArrayList<String>::new' }, { en: 'A constructor', da: 'En konstruktør' }],
      ],
      explanation: {
        en: 'Static references name the class, bound references name an existing object, unbound instance references take the receiver from the argument, and constructor references use new. The method or constructor is not called when the reference is created.',
        da: 'Statiske referencer angiver klassen, bundne referencer angiver et eksisterende objekt, ubundne instansreferencer tager modtageren fra argumentet, og konstruktørreferencer bruger new. Metoden eller konstruktøren kaldes ikke, når referencen oprettes.',
      },
    }),
    b.output({
      slug: 'method-reference-output',
      section: 'Method references',
      code: 'import java.util.ArrayList;\nimport java.util.function.Consumer;\nimport java.util.function.Function;\nimport java.util.function.Supplier;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> parser = Integer::parseInt;\n\n        String prefix = "Hello, ";\n        Function<String, String> greeter = prefix::concat;\n\n        Consumer<String> printer = System.out::println;\n        Function<String, Integer> length = String::length;\n        Supplier<ArrayList<String>> newList = ArrayList<String>::new;\n\n        printer.accept(greeter.apply("Alice"));\n        System.out.println(parser.apply("42"));\n        System.out.println(length.apply("Java"));\n        System.out.println(newList.get().isEmpty());\n    }\n}',
      options: ['Hello, Alice\n42\n4\ntrue', 'Hello, Alice\n42\n4\nfalse', 'Alice\n42\n4\ntrue', 'Hello, Alice\nInteger\n4\ntrue'],
      answer: 0,
      explanation: {
        en: 'prefix::concat joins Hello, with Alice, parseInt turns 42 into an int, String::length returns 4, and the constructor reference produces a new empty list.',
        da: 'prefix::concat sammensætter Hello, med Alice, parseInt laver 42 om til en int, String::length returnerer 4, og konstruktørreferencen producerer en ny tom liste.',
      },
    }),
    b.typed({
      slug: 'println-method-reference',
      section: 'Method references',
      prompt: {
        en: 'Replace the lambda with a method reference that prints each name with a line break.',
        da: 'Erstat lambdaen med en metodereference, der udskriver hvert navn med et linjeskift.',
      },
      code: 'Consumer<String> printer = {{answer}};\nprinter.accept("Alice");',
      expected: 'System.out::println',
      alternatives: ['java.lang.System.out::println'],
      codeCheck:
        'import java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        Consumer<String> printer = {{answer}};\n        printer.accept("Alice");\n        printer.accept("Bob");\n        System.setOut(original);\n        String printed = buffer.toString().replace("\\r\\n", "\\n");\n        if (!printed.equals("Alice\\nBob\\n")) throw new AssertionError("printed: " + printed);\n    }\n}',
      explanation: {
        en: 'System.out::println supplies println as the Consumer implementation, so accept("Alice") calls println("Alice"). The method is only called when the functional interface method runs.',
        da: 'System.out::println leverer println som Consumer-implementeringen, så accept("Alice") kalder println("Alice"). Metoden kaldes først, når det funktionelle interfaces metode kører.',
      },
    }),
    b.single({
      slug: 'constructor-reference-timing',
      section: 'Method references',
      prompt: {
        en: 'What happens when this line executes?',
        da: 'Hvad sker der, når denne linje kører?',
      },
      code: 'Supplier<ArrayList<String>> newList = ArrayList<String>::new;',
      options: [
        { en: 'A Supplier is created; no list exists until get() is called.', da: 'En Supplier oprettes; der findes ingen liste, før get() kaldes.' },
        { en: 'An empty ArrayList is created immediately and stored in the supplier.', da: 'En tom ArrayList oprettes med det samme og gemmes i supplieren.' },
        { en: 'The code does not compile, because constructors cannot be referenced.', da: 'Koden kan ikke kompilere, fordi konstruktører ikke kan refereres.' },
        { en: 'An ArrayList containing the text new is created.', da: 'En ArrayList med teksten new oprettes.' },
      ],
      answer: 0,
      explanation: {
        en: 'A method reference does not call the method or constructor where it is created. The ArrayList is instantiated on each get() call.',
        da: 'En metodereference kalder ikke metoden eller konstruktøren der, hvor den oprettes. ArrayListen instantieres ved hvert kald til get().',
      },
    }),
    b.bug({
      slug: 'formatting-lambda-bug',
      section: 'Method references',
      prompt: {
        en: 'The code should print the prefix `Name: ` before each name, but it prints only the names. Mark the line with the bug.',
        da: 'Koden skal udskrive hvert navn med `Name: ` foran, men den udskriver kun navnene. Markér linjen med fejlen.',
      },
      code: 'List<String> names = List.of("Alice", "Bob");\nnames.forEach(System.out::println);',
      line: 2,
      explanation: {
        en: 'System.out::println passes the name straight to println without any formatting. Line 2 needs a lambda such as name -> System.out.println("Name: " + name).',
        da: 'System.out::println sender navnet direkte videre til println uden formatering. Linje 2 kræver en lambda som name -> System.out.println("Name: " + name).',
      },
    }),
  ],
};
