import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.01-main-method';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s01']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Compact source files (Java 25+)
    b.single({
      slug: 'compact-implicit-class',
      section: 'Compact source files (Java 25+)',
      prompt: {
        en: 'This file has no class declaration, yet it compiles and runs. Why?',
        da: 'Denne fil har ingen klasseerklæring, men den kompilerer og kører alligevel. Hvorfor?',
      },
      code: 'void main() {\n    IO.println("Hello, world!");\n}',
      options: [
        { en: 'The compiler supplies an implicit class that contains main.', da: 'Compileren leverer en implicit klasse, der indeholder main.' },
        { en: 'Java treats the file as a script, so no class is needed.', da: 'Java behandler filen som et script, så der behøves ingen klasse.' },
        { en: 'The class is only implicit when the file is named Main.java.', da: 'Klassen er kun implicit, hvis filen hedder Main.java.' },
        { en: 'IO.println creates the class while the program runs.', da: 'IO.println opretter klassen, mens programmet kører.' },
      ],
      answer: 0,
      explanation: {
        en: 'In a compact source file the compiler writes the surrounding class for you. The file is still compiled into a normal class; neither the file name nor IO.println has anything to do with it.',
        da: 'I en kompakt kildefil skriver compileren den omgivende klasse for dig. Filen kompileres stadig til en almindelig klasse; hverken filnavnet eller IO.println har noget med det at gøre.',
      },
    }),
    retire(b.multi({
      slug: 'compact-optional-parts',
      section: 'Compact source files (Java 25+)',
      prompt: {
        en: 'In the compact form (Java 25+), which parts of the conventional main method can you leave out? Select all that apply.',
        da: 'I den kompakte form (Java 25+), hvilke dele af den konventionelle main-metode kan udelades? Vælg alle, der passer.',
      },
      options: [
        { en: 'A class declaration of its own', da: 'En selvstændig klasseerklæring' },
        { en: 'The keyword public', da: 'Nøgleordet public' },
        { en: 'The keyword static', da: 'Nøgleordet static' },
        { en: 'The keyword void', da: 'Nøgleordet void' },
        { en: 'The name main', da: 'Navnet main' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The compiler supplies the class, and in this form main needs neither public nor static. But the method must still be called main, and a launchable main returns no value, so void stays. Retired: the question omitted String[] args as an answer option even though that parameter can also be left out.',
        da: 'Compileren leverer klassen, og i denne form behøver main hverken public eller static. Men metoden skal stadig hedde main, og en main, der kan startes, returnerer ingen værdi, så void er stadig nødvendig. Udgået: Spørgsmålet manglede String[] args som svarmulighed, selv om parameteren også kan udelades.',
      },
    })),
    b.multi({
      slug: 'compact-optional-parts-complete',
      section: 'Compact source files (Java 25+)',
      prompt: {
        en: 'In the compact form (Java 25+), which parts of the conventional class-and-main structure can you leave out? Select all that apply.',
        da: 'I den kompakte form (Java 25+), hvilke dele af den konventionelle klasse- og main-struktur kan udelades? Vælg alle, der passer.',
      },
      options: [
        { en: 'A class declaration of its own', da: 'En selvstændig klasseerklæring' },
        { en: 'The keyword public', da: 'Nøgleordet public' },
        { en: 'The keyword static', da: 'Nøgleordet static' },
        { en: 'The String[] args parameter', da: 'String[] args-parameteren' },
        { en: 'The keyword void', da: 'Nøgleordet void' },
        { en: 'The name main', da: 'Navnet main' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'The compiler supplies the class; compact main needs neither public, static, nor the String[] args parameter. It must still be named main and return no value, so main and void remain.',
        da: 'Compileren leverer klassen; main-metoden i kompakt form behøver hverken public, static eller String[] args-parameteren. Den skal stadig hedde main og ikke returnere en værdi, så navnet main og nøgleordet void skal være med.',
      },
    }),
    b.single({
      slug: 'compact-version',
      section: 'Compact source files (Java 25+)',
      prompt: {
        en: 'A student with Java 21 and preview features disabled writes this file and runs it. What happens?',
        da: 'En studerende med Java 21 og uden preview-funktioner skriver denne fil og kører den. Hvad sker der?',
      },
      code: 'void main() {\n    IO.println("Hello, world!");\n}',
      options: [
        { en: 'It fails: the form was finalized in Java 25, so the program must be written in the traditional class-based form.', da: 'Det fejler: formen blev færdiggjort i Java 25, så programmet må skrives i den traditionelle klasseform.' },
        { en: 'It runs, because IO.println works in every Java version.', da: 'Det kører, fordi IO.println virker i alle Java-versioner.' },
        { en: 'It runs, but only if the file is named Main.java.', da: 'Det kører, men kun hvis filen hedder Main.java.' },
        { en: 'It compiles, but prints nothing, because main is not public.', da: 'Det kompilerer, men udskriver ingenting, fordi main ikke er public.' },
      ],
      answer: 0,
      explanation: {
        en: 'The compact form and the java.lang.IO API became standard in Java 25. Java 21 has neither, so this file does not compile: it needs a named class and System.out.println. Java 21 offered an early preview of unnamed classes, but not this API, so the available form depends on the Java version and its preview features.',
        da: 'Den kompakte form og API’en java.lang.IO blev standard i Java 25. Java 21 har hverken eller det andet, så denne fil kan ikke kompilere: den kræver en navngiven klasse og System.out.println. Java 21 havde en tidlig preview af navnløse klasser, men ikke dette API, så den tilgængelige form afhænger af Java-versionen og dens preview-funktioner.',
      },
    }),
    b.output({
      slug: 'compact-println-lines',
      section: 'Compact source files (Java 25+)',
      code: 'void main() {\n    IO.println("Hello,");\n    IO.println("world!");\n}',
      options: ['Hello,\nworld!', 'Hello, world!', 'Hello,world!', 'world!\nHello,'],
      answer: 0,
      explanation: {
        en: 'Each IO.println prints its text and then starts a new line, so the two texts come out on separate lines.',
        da: 'Hvert IO.println udskriver sin tekst og begynder derefter en ny linje, så de to tekster kommer på hver deres linje.',
      },
      // IO.println only exists from Java 25, and the checker runs output code
      // with `javac --release 17`, so this equivalent Java 17 program proves
      // the keyed output by printing the same lines.
      run: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello,");\n        System.out.println("world!");\n    }\n}',
    }),
    b.matrix({
      slug: 'compact-claims',
      section: 'Compact source files (Java 25+)',
      prompt: {
        en: 'Is each statement about the compact form true or false?',
        da: 'Er hvert udsagn om den kompakte form sandt eller falsk?',
      },
      rows: [
        [{ en: 'The compiler supplies an implicit class.', da: 'Compileren leverer en implicit klasse.' }, 0],
        [{ en: 'In the compact form, main needs no String[] args parameter.', da: 'I den kompakte form behøver main ingen String[] args-parameter.' }, 0],
        [{ en: 'IO.println is available from Java 25 and later.', da: 'IO.println er tilgængelig fra Java 25 og frem.' }, 0],
        [{ en: 'The compact form was already standard in Java 17.', da: 'Den kompakte form var allerede standard i Java 17.' }, 1],
        [{ en: 'From Java 25, the traditional class-based form no longer works.', da: 'Fra Java 25 virker den traditionelle klasseform ikke længere.' }, 1],
      ],
      explanation: {
        en: 'The compact form was finalized in Java 25 together with IO.println, and the traditional class-based form keeps working. In the compact form the compiler writes the class, and the args parameter is not needed.',
        da: 'Den kompakte form blev færdiggjort i Java 25 sammen med IO.println, og den traditionelle klasseform virker stadig. I den kompakte form skriver compileren klassen, og args-parameteren er ikke nødvendig.',
      },
    }),

    // Traditional class-based form
    retire(b.single({
      slug: 'static-no-object',
      section: 'Traditional class-based form',
      prompt: {
        en: 'This program is started with `java Main`. Nothing in the code creates a Main object, yet main runs. Why?',
        da: 'Dette program startes med `java Main`. Ingen steder i koden oprettes et Main-objekt, men main kører alligevel. Hvorfor?',
      },
      code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Ready");\n    }\n}',
      options: [
        { en: 'static puts the method on the class itself, so it can run without creating a Main object.', da: 'static hører til selve klassen, så metoden kan køre uden at oprette et Main-objekt.' },
        { en: 'The JVM creates a hidden Main object before calling main.', da: 'JVM’en opretter et skjult Main-objekt, før den kalder main.' },
        { en: 'void methods do not need an object to run.', da: 'void-metoder behøver ikke et objekt for at køre.' },
        { en: 'The args parameter contains the Main object.', da: 'args-parameteren indeholder Main-objektet.' },
      ],
      answer: 0,
      explanation: {
        en: 'static belongs to the class rather than to an object, so the JVM calls main directly on Main. void only describes the return value, and args carries the command-line arguments, not an object.',
        da: 'static hører til klassen og ikke til et objekt, så JVM’en kalder main direkte på Main. void beskriver kun returværdien, og args bærer kommandolinjeargumenterne, ikke et objekt.',
      },
    })),
    b.single({
      slug: 'static-method-belongs-to-class',
      section: 'Traditional class-based form',
      prompt: {
        en: 'This program is started with `java Main`. Nothing in the code creates a Main instance, yet main runs. Why?',
        da: 'Dette program startes med `java Main`. Ingen steder i koden oprettes en Main-instans, men main kører alligevel. Hvorfor?',
      },
      code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Ready");\n    }\n}',
      options: [
        { en: 'A static method belongs to the class, so it can run without creating a Main instance.', da: 'En statisk metode tilhører klassen, så den kan køre uden at oprette en Main-instans.' },
        { en: 'The JVM creates a hidden Main object before calling main.', da: 'JVM’en opretter et skjult Main-objekt, før den kalder main.' },
        { en: 'void methods do not need an object to run.', da: 'void-metoder behøver ikke et objekt for at køre.' },
        { en: 'The args parameter contains the Main object.', da: 'args-parameteren indeholder Main-objektet.' },
      ],
      answer: 0,
      explanation: {
        en: 'A static method belongs to the class, so the JVM calls main directly on Main. void only describes the return value: there is no value to return. args holds an array of the command-line arguments, so it is an object itself, but not a Main instance.',
        da: 'En statisk metode tilhører klassen, så JVM’en kalder main direkte på Main. void beskriver kun returværdien: der er ingen værdi at returnere. args holder et array med kommandolinjeargumenterne, så det er selv et objekt, men ikke en Main-instans.',
      },
    }),
    retire(b.multi({
      slug: 'launchable-forms',
      section: 'Traditional class-based form',
      prompt: {
        en: 'Which programs can the java command start on modern Java (25+)? Select all that apply.',
        da: 'Hvilke programmer kan java-kommandoen starte på moderne Java (25+)? Vælg alle, der passer.',
      },
      options: [
        { en: 'A named class with public static void main(String[] args)', da: 'En navngiven klasse med public static void main(String[] args)' },
        { en: 'A named class where main is a non-static (instance) method', da: 'En navngiven klasse, hvor main er en ikke-statisk (instans)metode' },
        { en: 'A compact source file where main is just void main()', da: 'En kompakt kildefil, hvor main bare er void main()' },
        { en: 'A class where the entry method is written Main with a capital M', da: 'En klasse, hvor indgangsmetoden er skrevet Main med stort M' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The conventional public static main still works, and modern Java also launches instance main methods in named classes and main in compact source files. The entry point must be called main in lower case; the JVM does not find Main.',
        da: 'Den konventionelle public static main virker stadig, og moderne Java starter også instans-main-metoder i navngivne klasser og main i kompakte kildefiler. Indgangspunktet skal hedde main med små bogstaver; JVM’en finder ikke Main.',
      },
    })),
    b.multi({
      slug: 'launchable-forms-instance-main',
      section: 'Traditional class-based form',
      prompt: {
        en: 'Which programs can the java command start on modern Java (25+)? Select all that apply. An instance main method also needs a class that can be instantiated.',
        da: 'Hvilke programmer kan java-kommandoen starte på moderne Java (25+)? Vælg alle, der passer. En instans-main-metode kræver også en klasse, der kan instansieres.',
      },
      options: [
        { en: 'A named class with public static void main(String[] args)', da: 'En navngiven klasse med public static void main(String[] args)' },
        { en: 'A named class that can be instantiated, with an accessible no-argument constructor and a non-private void main() instance method', da: 'En navngiven klasse, der kan instansieres, med en tilgængelig konstruktør uden argumenter og en ikke-privat void main()-instansmetode' },
        { en: 'A compact source file where main is just void main()', da: 'En kompakt kildefil, hvor main bare er void main()' },
        { en: 'A class where the entry method is written Main with a capital M', da: 'En klasse, hvor indgangsmetoden er skrevet Main med stort M' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The conventional public static main still works. Modern Java also launches an instance main method in a named class, but only when the class can be instantiated: it needs an accessible no-argument constructor, and main itself must not be private. The compact form supplies its own class. In every case the entry point must be called main in lower case; the JVM does not find Main.',
        da: 'Den konventionelle public static main virker stadig. Moderne Java starter også en instans-main-metode i en navngiven klasse, men kun hvis klassen kan instansieres: den kræver en tilgængelig konstruktør uden argumenter, og main må ikke være private. Den kompakte form leverer sin egen klasse. I alle tilfælde skal indgangspunktet hedde main med små bogstaver; JVM’en finder ikke Main.',
      },
    }),
    b.match({
      slug: 'main-parts',
      section: 'Traditional class-based form',
      prompt: {
        en: 'Match each piece of code from the traditional form with what it does.',
        da: 'Match hvert stykke kode fra den traditionelle form med, hvad det gør.',
      },
      pairs: [
        [{ code: 'void' }, { en: 'Means the method returns no value', da: 'Betyder, at metoden ikke returnerer nogen værdi' }],
        [{ code: 'String[] args' }, { en: 'Holds the command-line arguments', da: 'Indeholder kommandolinjeargumenterne' }],
        [{ code: 'main' }, { en: 'The name the JVM looks for as the entry point', da: 'Navnet, som JVM’en leder efter som indgangspunkt' }],
        [{ code: 'public class Main { ... }' }, { en: 'The explicit class declaration around main in the traditional form', da: 'Den eksplicitte klasseerklæring omkring main i den traditionelle form' }],
      ],
      explanation: {
        en: 'In the traditional form main sits in an explicit class: void says the method returns nothing, String[] args carries the command-line arguments, and main is the name the JVM starts the program from.',
        da: 'I den traditionelle form ligger main i en eksplicit klasse: void siger, at metoden ikke returnerer noget, String[] args bærer kommandolinjeargumenterne, og main er navnet, som JVM’en starter programmet fra.',
      },
    }),
    retire(b.typed({
      slug: 'args-parameter-type',
      section: 'Traditional class-based form',
      prompt: {
        en: 'The JVM puts the command-line arguments in args. Complete the parameter’s type, so `java Echo` can launch the class.',
        da: 'JVM’en lægger kommandolinjeargumenterne i args. Udfyld parameterens type, så `java Echo` kan starte klassen.',
      },
      code: 'public class Echo {\n    public static void main({{answer}} args) {\n        System.out.println("Launched");\n    }\n}',
      expected: 'String[]',
      alternatives: ['String...', 'java.lang.String[]'],
      codeCheck:
        'public class Main {\n    public static void main({{answer}} args) {\n        System.out.println("Launched");\n    }\n}',
      explanation: {
        en: 'In the conventional header the args parameter is a String[]: the command-line arguments arrive as an array of strings. A plain String would compile, but the launcher would not find a main it can start.',
        da: 'I det konventionelle hoved er args-parameteren en String[]: kommandolinjeargumenterne kommer som et array af strenge. En almindelig String ville kompilere, men java-kommandoen ville ikke finde en main, den kan starte.',
      },
    })),
    b.typed({
      slug: 'args-parameter-type-spellings',
      section: 'Traditional class-based form',
      prompt: {
        en: 'The JVM puts the command-line arguments in args. Complete the parameter’s type with an array of strings, so `java Echo` can launch the class.',
        da: 'JVM’en lægger kommandolinjeargumenterne i args. Udfyld parameterens type med et array af strenge, så `java Echo` kan starte klassen.',
      },
      code: 'public class Echo {\n    public static void main({{answer}} args) {\n        System.out.println("Launched");\n    }\n}',
      expected: 'String[]',
      alternatives: ['String...', 'java.lang.String[]', 'java.lang.String...'],
      codeCheck:
        'public class Main {\n    public static void main({{answer}} args) {\n        System.out.println("Launched");\n    }\n}',
      explanation: {
        en: 'In the conventional method declaration the args parameter is a String[]: the command-line arguments arrive as an array of strings. The equivalent spellings String... and java.lang.String... declare the same array, and java.lang.String[] names the same type in full. A plain String would compile, but the launcher would not find a main it can start.',
        da: 'I den konventionelle metodeerklæring er args-parameteren en String[]: kommandolinjeargumenterne kommer som et array af strenge. Skrivemåderne String... og java.lang.String... erklærer det samme array, og java.lang.String[] navngiver den samme type fuldt ud. En almindelig String ville kompilere, men java-kommandoen ville ikke finde en main, den kan starte.',
      },
    }),
    b.bug({
      slug: 'wrong-return-type',
      section: 'Traditional class-based form',
      prompt: {
        en: 'This class compiles, but `java Timer` refuses to start it because main has the wrong return type. The exact launcher message depends on the JDK version. Mark the method declaration whose return type prevents launching.',
        da: 'Denne klasse kompilerer, men `java Timer` nægter at starte den, fordi main har den forkerte returtype. Den præcise melding fra java-kommandoen afhænger af JDK-versionen. Markér metodeerklæringen, hvis returtype forhindrer start.',
      },
      code: 'public class Timer {\n    public static int main(String[] args) {\n        System.out.println("Starting");\n        return 0;\n    }\n}',
      line: 2,
      explanation: {
        en: 'Line 2 declares int as the return type, but a launchable main returns nothing: void means no value. With int the JVM does not recognise the method as its entry point. To repair the class, change the return type to void and also remove the return 0; on line 4, because a void method cannot return a value.',
        da: 'Linje 2 erklærer int som returværditype, men en main, der kan startes, returnerer ingenting: void betyder ingen værdi. Med int genkender JVM’en ikke metoden som sit indgangspunkt. For at reparere klassen skal returtypen ændres til void, og return 0; på linje 4 skal også fjernes, fordi en void-metode ikke kan returnere en værdi.',
      },
    }),
    b.output({
      slug: 'only-main-runs',
      section: 'Traditional class-based form',
      code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.print("M");\n    }\n\n    public static void other(String[] args) {\n        System.out.print("O");\n    }\n}',
      options: ['M', 'MO', 'OM', 'M\nO'],
      answer: 0,
      explanation: {
        en: 'The JVM starts the program at main. main prints M and never calls other, so only M is printed. Static initializers would run before main, but this class has none.',
        da: 'JVM’en starter programmet ved main. main udskriver M og kalder aldrig other, så kun M bliver udskrevet. Statiske initialisere kører før main, men denne klasse har ingen.',
      },
    }),
  ],
};
