import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.16-enums';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s04']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Using an Enum
    b.single({
      slug: 'only-declared-constants',
      section: 'Using an Enum',
      prompt: {
        en: 'A method takes a parameter of type Day. The method is written outside the enum, without a static import. Which argument can be passed to the method?',
        da: 'En metode tager en parameter af typen Day. Metoden er skrevet uden for enum’en og uden statisk import. Hvilket argument kan sendes til metoden?',
      },
      code: 'enum Day {\n    MONDAY,\n    TUESDAY,\n    WEDNESDAY,\n    THURSDAY,\n    FRIDAY,\n    SATURDAY,\n    SUNDAY\n}',
      options: [
        { en: 'Day.MONDAY', da: 'Day.MONDAY' },
        { en: '"MONDAY"', da: '"MONDAY"' },
        { en: 'MONDAY', da: 'MONDAY' },
        { en: 'new Day("MONDAY")', da: 'new Day("MONDAY")' },
      ],
      answer: 0,
      explanation: {
        en: 'A variable of enum type can hold one of the declared constants, or null. Without a static import, calling code outside Day writes the constant as Day.MONDAY. A String is a different type, a bare MONDAY is declared but out of scope in such code, and enum constants are not created with new.',
        da: 'En variabel af enum-typen kan indeholde en af de erklærede konstanter eller null. Uden en statisk import skriver kaldende kode uden for Day konstanten som Day.MONDAY. En String er en anden type, et bart MONDAY er erklæret, men uden for scope i sådan kode, og enum-konstanter oprettes ikke med new.',
      },
    }),
    b.output({
      slug: 'print-enum-constant',
      section: 'Using an Enum',
      code: 'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    public static void main(String[] args) {\n        Day today = Day.FRIDAY;\n        System.out.println(today);\n    }\n}',
      options: ['FRIDAY', 'Day.FRIDAY', 'Friday', '5'],
      answer: 0,
      explanation: {
        en: 'For this enum, toString() gives the name of the constant, so FRIDAY is printed. An enum can override toString(), but this one does not. The type name Day. is not part of the output, and ordinal() would give the number 4 rather than the name.',
        da: 'For denne enum giver toString() konstantens navn, så FRIDAY udskrives. En enum kan overskrive toString(), men denne gør ikke. Typenavnet Day. er ikke en del af output, og ordinal() ville give tallet 4 i stedet for navnet.',
      },
    }),
    b.annotate({
      slug: 'declaration-parts',
      section: 'Using an Enum',
      prompt: {
        en: 'Label each marked part of the enum declaration.',
        da: 'Sæt den rigtige forklaring på hver markeret del af enum-deklarationen.',
      },
      code: 'enum Day {\n    MONDAY,\n    TUESDAY,\n    WEDNESDAY\n}',
      targets: [
        { text: 'enum', label: 'the keyword' },
        { text: 'Day', label: 'the type name' },
        { text: 'MONDAY', label: 'a constant' },
      ],
      annotations: [
        { en: 'Declares an enum type', da: 'Erklærer en enum-type' },
        { en: 'The name of the enum type', da: 'Navnet på enum-typen' },
        { en: 'One of the fixed values', da: 'En af de faste værdier' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The keyword enum introduces the type, Day names it, and each value inside the braces is a constant. Constants are normally uppercase.',
        da: 'Nøgleordet enum indfører typen, Day giver den navn, og hver værdi inden for klammeparenteserne er en konstant. Konstanter skrives normalt med store bogstaver.',
      },
    }),
    b.tokens({
      slug: 'complete-enum-variable',
      section: 'Using an Enum',
      prompt: {
        en: 'Complete the variable declaration so today holds the FRIDAY constant. The enum is declared above it, and the code is outside the enum without a static import.',
        da: 'Fuldfør variabeldeklarationen, så today indeholder konstanten FRIDAY. Enum’en er erklæret ovenover, og koden er skrevet uden for enum’en uden statisk import.',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n{{type}} today = {{value}};',
      tokens: ['Day', 'Day.FRIDAY', 'String', '"FRIDAY"', 'FRIDAY'],
      answers: { type: 0, value: 1 },
      explanation: {
        en: 'The variable type is the enum name Day, and the constant is written with the enum name in front: Day.FRIDAY. A bare FRIDAY is declared, but out of scope in code outside Day without a static import, and "FRIDAY" is a String.',
        da: 'Variablens type er enum-navnet Day, og konstanten skrives med enum-navnet foran: Day.FRIDAY. Et bart FRIDAY er erklæret, men uden for scope i kode uden for Day uden statisk import, og "FRIDAY" er en String.',
      },
    }),
    b.bug({
      slug: 'string-into-enum',
      section: 'Using an Enum',
      prompt: {
        en: 'The program should store FRIDAY and print it, but it does not compile. Mark the line with the bug.',
        da: 'Programmet skal gemme FRIDAY og udskrive den, men det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY }\n\npublic class Main {\n    public static void main(String[] args) {\n        Day today = "FRIDAY";\n        System.out.println(today);\n    }\n}',
      line: 5,
      explanation: {
        en: 'An arbitrary String cannot be assigned to a variable of enum type, so line 5 does not compile. It must be Day today = Day.FRIDAY;.',
        da: 'En vilkårlig String kan ikke tildeles en variabel af enum-typen, så linje 5 kan ikke kompilere. Den skal være Day today = Day.FRIDAY;.',
      },
    }),

    // Enum in Its Own File
    b.output({
      slug: 'own-file-concatenation',
      section: 'Enum in Its Own File',
      prompt: {
        en: 'The enum Day is declared in its own file, Day.java. The program file contains the code below. Both files are in the same package, and the example uses Java 25. What is printed?',
        da: 'Enum’en Day er erklæret i sin egen fil, Day.java. Programmets fil indeholder koden nedenfor. Begge filer er i samme pakke, og eksemplet bruger Java 25. Hvad bliver udskrevet?',
      },
      code: 'void main() {\n    Day today = Day.MONDAY;\n\n    IO.println("Today is: " + today);\n}',
      run: 'enum Day {\n    MONDAY,\n    TUESDAY,\n    WEDNESDAY\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Day today = Day.MONDAY;\n        System.out.println("Today is: " + today);\n    }\n}',
      options: ['Today is: MONDAY', 'Today is: Day.MONDAY', 'Today is: 0', 'Today is: today'],
      answer: 0,
      explanation: {
        en: 'String concatenation uses the enum constant’s text form. For this enum, toString() gives the name of the constant, so the line prints Today is: MONDAY. The type name and the ordinal are not used.',
        da: 'Strengsammenkædning bruger enum-konstantens tekstform. For denne enum giver toString() konstantens navn, så linjen udskriver Today is: MONDAY. Typenavnet og ordinalet bruges ikke.',
      },
    }),
    retire(b.matrix({
      slug: 'own-file-statements',
      section: 'Enum in Its Own File',
      prompt: {
        en: 'Day is an enum saved in its own file. Is each statement true or false?',
        da: 'Day er en enum, der er gemt i sin egen fil. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The file is normally named Day.java.', da: 'Filen hedder normalt Day.java.' }, 0],
        [{ en: 'Another file in the same project can declare a variable of type Day.', da: 'En anden fil i samme projekt kan erklære en variabel af typen Day.' }, 0],
        [{ en: 'The enum must be written inside the class that uses it.', da: 'Enum’en skal skrives inde i den klasse, der bruger den.' }, 1],
        [{ en: 'The constants are normally written in uppercase.', da: 'Konstanterne skrives normalt med store bogstaver.' }, 0],
        [{ en: 'The enum can only be used by the main method in the same file as the enum.', da: 'Enum’en kan kun bruges af main-metoden i samme fil som enum’en.' }, 1],
      ],
      explanation: {
        en: 'An enum often lives in its own file named after the type, and other files in the project can then use Day.MONDAY. It does not need to sit inside the class that uses it, and constants are normally uppercase.',
        da: 'En enum ligger ofte i sin egen fil opkaldt efter typen, og andre filer i projektet kan derefter bruge Day.MONDAY. Den behøver ikke ligge inde i klassen, der bruger den, og konstanterne skrives normalt med store bogstaver.',
      },
    })),
    b.matrix({
      slug: 'own-file-statements-same-package',
      section: 'Enum in Its Own File',
      prompt: {
        en: 'Day is an enum saved in its own file, Day.java. Is each statement true or false?',
        da: 'Day er en enum, der er gemt i sin egen fil, Day.java. Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'The file is normally named Day.java.', da: 'Filen hedder normalt Day.java.' }, 0],
        [{ en: 'Another source file in the same package can declare a variable of type Day.', da: 'En anden kildefil i samme pakke kan erklære en variabel af typen Day.' }, 0],
        [{ en: 'The enum must be written inside the class that uses it.', da: 'Enum’en skal skrives inde i den klasse, der bruger den.' }, 1],
        [{ en: 'The constants are normally written in uppercase.', da: 'Konstanterne skrives normalt med store bogstaver.' }, 0],
        [{ en: 'The enum can only be used by the main method in the same file as the enum.', da: 'Enum’en kan kun bruges af main-metoden i samme fil som enum’en.' }, 1],
      ],
      explanation: {
        en: 'An enum often lives in its own file named after the type, and another source file in the same package can then use Day.MONDAY. Belonging to the same project is not enough on its own: the file has to be in the same package. The enum does not need to sit inside the class that uses it, and constants are normally uppercase.',
        da: 'En enum ligger ofte i sin egen fil opkaldt efter typen, og en anden kildefil i samme pakke kan derefter bruge Day.MONDAY. At høre til samme projekt er ikke nok i sig selv: filen skal være i samme pakke. Enum’en behøver ikke ligge inde i klassen, der bruger den, og konstanterne skrives normalt med store bogstaver.',
      },
    }),

    // Why Use Enums?
    b.single({
      slug: 'typo-caught-at-compile-time',
      section: 'Why Use Enums?',
      prompt: {
        en: 'The String below compiles even though Mondya is misspelled. The code is written outside the enum, without a static import. What would happen if the programmer tried to write the same value as the enum constant Day.Mondya?',
        da: 'String’en nedenfor kompilerer, selv om Mondya er stavet forkert. Koden er skrevet uden for enum’en og uden statisk import. Hvad ville der ske, hvis programmøren forsøgte at skrive den samme værdi som enum-konstanten Day.Mondya?',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY }\n\npublic class Main {\n    public static void main(String[] args) {\n        String day = "Mondya"; // compiles, Java cannot see the mistake\n        System.out.println(day);\n    }\n}',
      options: [
        { en: 'The compiler would reject Day.Mondya, because only the declared constants exist.', da: 'Compileren ville afvise Day.Mondya, fordi kun de erklærede konstanter findes.' },
        { en: 'valueOf would throw IllegalArgumentException when the line runs.', da: 'valueOf ville kaste IllegalArgumentException, når linjen kører.' },
        { en: 'The enum would correct the spelling to MONDAY automatically.', da: 'Enum’en ville automatisk rette stavefejlen til MONDAY.' },
        { en: 'It would compile and print Mondya exactly like the String.', da: 'Den ville kompilere og udskrive Mondya præcis som String’en.' },
      ],
      answer: 0,
      explanation: {
        en: 'An enum restricts a variable to its declared constants, or null, so a misspelled constant is a compile error. The bare name Mondya is also out of scope in this caller, which is outside Day and has no static import. valueOf only matters when converting a String at runtime, which this declaration does not do.',
        da: 'En enum begrænser en variabel til de erklærede konstanter eller null, så en fejlstavet konstant giver en kompileringsfejl. Det bare navn Mondya er også uden for scope i denne kaldende kode, som ligger uden for Day og uden statisk import. valueOf er kun relevant ved konvertering af en String under kørsel, hvilket denne deklaration ikke gør.',
      },
    }),
    b.multi({
      slug: 'benefits-of-enums',
      section: 'Why Use Enums?',
      prompt: {
        en: 'Enums provide type safety. Which of these are benefits of using an enum instead of a String? Select all that apply.',
        da: 'Enums giver typesikkerhed. Hvilke af disse er fordele ved at bruge en enum i stedet for en String? Vælg alle, der passer.',
      },
      options: [
        { en: 'The code becomes easier to read.', da: 'Koden bliver lettere at læse.' },
        { en: 'The code becomes harder to misuse.', da: 'Koden bliver sværere at misbruge.' },
        { en: 'The code becomes easier to maintain.', da: 'Koden bliver lettere at vedligeholde.' },
        { en: 'The program runs faster than with Strings.', da: 'Programmet kører hurtigere end med Strings.' },
        { en: 'The program uses less memory than with Strings.', da: 'Programmet bruger mindre hukommelse end med Strings.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Type safety makes the code easier to read, harder to misuse and easier to maintain. Nothing about speed or memory follows from the type itself.',
        da: 'Typesikkerhed gør koden lettere at læse, sværere at misbruge og lettere at vedligeholde. Der følger intet om hastighed eller hukommelse af selve typen.',
      },
    }),

    // String to Enum — `valueOf()`
    b.single({
      slug: 'valueof-case-sensitive',
      section: 'String to Enum — `valueOf()`',
      prompt: {
        en: 'What happens when the assignment in main runs?',
        da: 'Hvad sker der, når tildelingen i main kører?',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY }\n\npublic class Main {\n    public static void main(String[] args) {\n        Day day = Day.valueOf("monday");\n        System.out.println(day);\n    }\n}',
      options: [
        { en: 'It throws IllegalArgumentException.', da: 'Den kaster IllegalArgumentException.' },
        { en: 'It returns Day.MONDAY.', da: 'Den returnerer Day.MONDAY.' },
        { en: 'It returns null.', da: 'Den returnerer null.' },
        { en: 'It does not compile.', da: 'Den kan ikke kompilere.' },
      ],
      answer: 0,
      explanation: {
        en: 'valueOf is case-sensitive, so "monday" matches no constant and Java throws IllegalArgumentException at runtime. The code compiles because the argument is a String.',
        da: 'valueOf skelner mellem store og små bogstaver, så "monday" matcher ingen konstant, og Java kaster IllegalArgumentException under kørsel. Koden kompilerer, fordi argumentet er en String.',
      },
    }),
    b.typed({
      slug: 'valueof-lookup',
      section: 'String to Enum — `valueOf()`',
      prompt: {
        en: 'Complete the method so it converts the String text to a Day. Use Day.valueOf. The text is not null and must match a constant exactly.',
        da: 'Fuldfør metoden, så den konverterer String’en text til en Day. Brug Day.valueOf. Teksten er ikke null og skal matche en konstant præcist.',
      },
      code: 'static Day parse(String text) {\n    return {{answer}};\n}',
      expected: 'Day.valueOf(text)',
      codeCheck:
        'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    static Day parse(String text) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (parse("MONDAY") != Day.MONDAY) throw new AssertionError("MONDAY");\n        if (parse("SUNDAY") != Day.SUNDAY) throw new AssertionError("SUNDAY");\n        boolean threw = false;\n        try {\n            parse("monday");\n        } catch (IllegalArgumentException e) {\n            threw = true;\n        }\n        if (!threw) throw new AssertionError("lowercase was accepted");\n    }\n}',
      explanation: {
        en: 'valueOf looks up the constant whose name equals the String. A name that differs in case or spelling throws IllegalArgumentException. The equivalent call Enum.valueOf(Day.class, text) does the same, but this exercise asks for Day.valueOf.',
        da: 'valueOf slår konstanten op, hvis navn er lig med String’en. Et navn, der afviger i store og små bogstaver eller stavning, kaster IllegalArgumentException. Det tilsvarende kald Enum.valueOf(Day.class, text) gør det samme, men dette spørgsmål beder om Day.valueOf.',
      },
    }),
    b.output({
      slug: 'valueof-then-ordinal',
      section: 'String to Enum — `valueOf()`',
      code: 'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    public static void main(String[] args) {\n        String text = "WEDNESDAY";\n        Day day = Day.valueOf(text);\n        System.out.println(day.ordinal() + 1);\n    }\n}',
      options: ['3', '2', '4', 'WEDNESDAY'],
      answer: 0,
      explanation: {
        en: 'valueOf turns "WEDNESDAY" into Day.WEDNESDAY, whose ordinal is 2 because the first constant is 0. Adding 1 gives 3. Printing the constant itself would give WEDNESDAY.',
        da: 'valueOf gør "WEDNESDAY" til Day.WEDNESDAY, hvis ordinal er 2, fordi den første konstant er 0. Lægges 1 til, fås 3. Udskrives konstanten selv, fås WEDNESDAY.',
      },
    }),
    retire(b.typed({
      slug: 'valueof-uppercased-input',
      section: 'String to Enum — `valueOf()`',
      prompt: {
        en: 'Complete the method so user input in any case, such as "friday", still becomes a Day. Do not trim the text.',
        da: 'Fuldfør metoden, så brugerinput i vilkårlig bogstavstørrelse, for eksempel "friday", stadig bliver en Day. Teksten skal ikke trimmes.',
      },
      code: 'static Day parseInput(String input) {\n    return {{answer}};\n}',
      expected: 'Day.valueOf(input.toUpperCase())',
      codeCheck:
        'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    static Day parseInput(String input) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (parseInput("friday") != Day.FRIDAY) throw new AssertionError("friday");\n        if (parseInput("MONDAY") != Day.MONDAY) throw new AssertionError("MONDAY");\n        if (parseInput("Wednesday") != Day.WEDNESDAY) throw new AssertionError("Wednesday");\n    }\n}',
      explanation: {
        en: 'valueOf needs an exact match, so the input is uppercased before the lookup. Constants are uppercase, and toUpperCase leaves text that is already uppercase unchanged.',
        da: 'valueOf kræver et præcist match, så input gøres stort før opslaget. Konstanterne er store, og toUpperCase lader tekst, der allerede er store bogstaver, være uændret.',
      },
    })),
    b.typed({
      slug: 'valueof-uppercased-input-locale-root',
      section: 'String to Enum — `valueOf()`',
      prompt: {
        en: 'Complete the method so input in any case, such as "friday", becomes a Day even when the default locale is Turkish. Use the toUpperCase overload that takes java.util.Locale.ROOT. The input is a day name that is not null, uses only ASCII letters, and can be written in any case. Do not trim the text.',
        da: 'Fuldfør metoden, så input med uanset brugen af store og små bogstaver, for eksempel "friday", bliver til en Day, også når standardlokaliteten er tyrkisk. Brug den toUpperCase-overload, der tager java.util.Locale.ROOT. Inputtet er et dagnavn, der ikke er null, kun består af ASCII-bogstaver og kan skrives med vilkårlig store og små bogstaver. Teksten skal ikke trimmes.',
      },
      code: 'static Day parseInput(String input) {\n    return {{answer}};\n}',
      expected: 'Day.valueOf(input.toUpperCase(java.util.Locale.ROOT))',
      codeCheck:
        'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    static Day parseInput(String input) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        java.util.Locale original = java.util.Locale.getDefault();\n        java.util.Locale.setDefault(java.util.Locale.forLanguageTag("tr-TR"));\n        try {\n            if (parseInput("friday") != Day.FRIDAY) throw new AssertionError("friday");\n            if (parseInput("MONDAY") != Day.MONDAY) throw new AssertionError("MONDAY");\n            if (parseInput("Wednesday") != Day.WEDNESDAY) throw new AssertionError("Wednesday");\n        } finally {\n            java.util.Locale.setDefault(original);\n        }\n    }\n}',
      explanation: {
        en: 'valueOf needs an exact match, so normalize input with toUpperCase(java.util.Locale.ROOT). ROOT makes the conversion independent of the computer’s default locale, including locales where lowercase i uppercases differently.',
        da: 'valueOf kræver et præcist match, så normalisér input med toUpperCase(java.util.Locale.ROOT). ROOT gør konverteringen uafhængig af computerens standardlokalitet, også hvor lille i bliver til et andet stort bogstav.',
      },
    }),
    b.single({
      slug: 'unknown-text-fallback',
      section: 'String to Enum — `valueOf()`',
      prompt: {
        en: 'A program asks the user for a day name and converts it with Day.valueOf(text). Which approach keeps the program running when the user types a day that does not exist?',
        da: 'Et program beder brugeren om et dagnavn og konverterer det med Day.valueOf(text). Hvilken fremgangsmåde holder programmet kørende, når brugeren skriver en dag, der ikke findes?',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }',
      options: [
        { en: 'Catch IllegalArgumentException and ask again or use a default.', da: 'Fang IllegalArgumentException, og spørg igen eller brug en standardværdi.' },
        { en: 'Nothing: valueOf returns null for text that matches no constant.', da: 'Intet: valueOf returnerer null for tekst, der ikke matcher nogen konstant.' },
        { en: 'Compare the text to each constant with == before calling valueOf.', da: 'Sammenlign teksten med hver konstant med ==, før valueOf kaldes.' },
        { en: 'Call Integer.parseInt(text) first, then valueOf.', da: 'Kald Integer.parseInt(text) først og derefter valueOf.' },
      ],
      answer: 0,
      explanation: {
        en: 'valueOf throws IllegalArgumentException when the text matches no constant, so catching it and asking again or using a default keeps the program running. Validating the text against the constants before calling valueOf is another way to recover from an unknown name. valueOf never returns null for an unknown name, and == cannot compare a String with an enum constant.',
        da: 'valueOf kaster IllegalArgumentException, når teksten ikke matcher nogen konstant, så den kaldende kode kan fange den og spørge igen eller bruge en standardværdi. At validere teksten mod konstanterne, før valueOf kaldes, er en anden måde at komme videre fra et ukendt navn. valueOf returnerer aldrig null for et ukendt navn, og == kan ikke sammenligne en String med en enum-konstant.',
      },
    }),

    // Enum Position — `ordinal()`
    b.output({
      slug: 'ordinal-first-and-last',
      section: 'Enum Position — `ordinal()`',
      code: 'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    public static void main(String[] args) {\n        System.out.println(Day.MONDAY.ordinal());\n        System.out.println(Day.SUNDAY.ordinal());\n    }\n}',
      options: ['0\n6', '1\n7', '0\n7', '6\n0'],
      answer: 0,
      explanation: {
        en: 'ordinal() counts from 0 in declaration order: MONDAY is 0 and SUNDAY is 6. The two values are printed on separate lines.',
        da: 'ordinal() tæller fra 0 i deklarationsrækkefølgen: MONDAY er 0, og SUNDAY er 6. De to værdier udskrives på hver sin linje.',
      },
    }),
    b.bug({
      slug: 'ordinal-zero-based-place',
      section: 'Enum Position — `ordinal()`',
      prompt: {
        en: 'The medal GOLD should give place 1, but the program prints 0. Mark the line with the bug.',
        da: 'Medaljen GOLD skal give pladsen 1, men programmet udskriver 0. Markér linjen med fejlen.',
      },
      code: 'enum Medal { GOLD, SILVER, BRONZE }\n\npublic class Main {\n    public static void main(String[] args) {\n        Medal medal = Medal.GOLD;\n        int place = medal.ordinal();\n        System.out.println(place);\n    }\n}',
      line: 6,
      explanation: {
        en: 'ordinal() starts at 0, so GOLD gives 0. For a 1-based place the line must add one: int place = medal.ordinal() + 1;.',
        da: 'ordinal() starter ved 0, så GOLD giver 0. For en 1-baseret plads skal linjen lægge én til: int place = medal.ordinal() + 1;.',
      },
    }),
    b.single({
      slug: 'custom-value-not-ordinal',
      section: 'Enum Position — `ordinal()`',
      prompt: {
        en: 'Priority declares a custom level for each constant. What does Priority.HIGH.ordinal() return?',
        da: 'Priority erklærer et brugerdefineret niveau for hver konstant. Hvad returnerer Priority.HIGH.ordinal()?',
      },
      code: 'enum Priority {\n    LOW(1),\n    MEDIUM(2),\n    HIGH(3);\n\n    final int level;\n\n    Priority(int level) {\n        this.level = level;\n    }\n}',
      options: [
        { en: '2', da: '2' },
        { en: '3', da: '3' },
        { en: '1', da: '1' },
        { en: 'The code does not compile.', da: 'Koden kan ikke kompilere.' },
      ],
      answer: 0,
      explanation: {
        en: 'ordinal() is the declaration position and counts from 0, so HIGH is 2. The custom level field is separate from ordinal() and is read as priority.level.',
        da: 'ordinal() er deklarationspladsen og tæller fra 0, så HIGH er 2. Feltet level er adskilt fra ordinal() og læses som priority.level.',
      },
    }),
    b.matrix({
      slug: 'ordinal-statements',
      section: 'Enum Position — `ordinal()`',
      prompt: {
        en: 'Is each statement about ordinal() true or false?',
        da: 'Er hvert udsagn om ordinal() sandt eller falsk?',
      },
      rows: [
        [{ en: 'ordinal() is called on a constant, for example day.ordinal().', da: 'ordinal() kaldes på en konstant, for eksempel day.ordinal().' }, 0],
        [{ en: 'ordinal() returns the total number of constants.', da: 'ordinal() returnerer det samlede antal konstanter.' }, 1],
        [{ en: 'ordinal() returns a custom value declared for the constant.', da: 'ordinal() returnerer en brugerdefineret værdi, der er erklæret for konstanten.' }, 1],
        [{ en: 'Moving a constant in the declaration changes its ordinal.', da: 'Flyttes en konstant i deklarationen, ændres dens ordinal.' }, 0],
        [{ en: 'ordinal() returns a String.', da: 'ordinal() returnerer en String.' }, 1],
      ],
      explanation: {
        en: 'ordinal() is an instance method on a constant and returns its 0-based position in the declaration. Custom values from fields and constructors are separate from ordinal().',
        da: 'ordinal() er en instansmetode på en konstant og returnerer dens 0-baserede plads i deklarationen. Brugerdefinerede værdier fra felter og konstruktører er adskilt fra ordinal().',
      },
    }),

    // Integer to Enum — `values()`
    b.output({
      slug: 'values-length-and-element',
      section: 'Integer to Enum — `values()`',
      code: 'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    public static void main(String[] args) {\n        Day[] days = Day.values();\n        System.out.println(days.length);\n        System.out.println(days[2]);\n    }\n}',
      options: ['7\nWEDNESDAY', '6\nWEDNESDAY', '7\nTUESDAY', '7\nTHURSDAY'],
      answer: 0,
      explanation: {
        en: 'values() returns an array with one element per constant, so length is 7. Index 2 is the third constant, WEDNESDAY.',
        da: 'values() returnerer et array med ét element pr. konstant, så length er 7. Indeks 2 er den tredje konstant, WEDNESDAY.',
      },
    }),
    b.single({
      slug: 'values-index-out-of-range',
      section: 'Integer to Enum — `values()`',
      prompt: {
        en: 'Day has seven constants. What happens when main runs?',
        da: 'Day har syv konstanter. Hvad sker der, når main kører?',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\npublic class Main {\n    public static void main(String[] args) {\n        Day day = Day.values()[7];\n        System.out.println(day);\n    }\n}',
      options: [
        { en: 'An exception is thrown at runtime.', da: 'Der kastes en undtagelse under kørsel.' },
        { en: 'The program prints SUNDAY.', da: 'Programmet udskriver SUNDAY.' },
        { en: 'The program prints null.', da: 'Programmet udskriver null.' },
        { en: 'The code does not compile.', da: 'Koden kan ikke kompilere.' },
      ],
      answer: 0,
      explanation: {
        en: 'The valid indexes are 0 to 6, so index 7 is outside the array and Java throws an ArrayIndexOutOfBoundsException when the line runs. Java checks array bounds at runtime, also when the index is a literal.',
        da: 'De gyldige indeks er 0 til 6, så indeks 7 ligger uden for arrayet, og Java kaster en ArrayIndexOutOfBoundsException, når linjen kører. Java tjekker arrayets grænser under kørsel, også når indekset er et literal.',
      },
    }),
    b.typed({
      slug: 'values-index-lookup',
      section: 'Integer to Enum — `values()`',
      prompt: {
        en: 'Complete the method so it returns the Day constant at position index, using the array of all constants. The index must be between 0 and Day.values().length - 1.',
        da: 'Fuldfør metoden, så den returnerer Day-konstanten på pladsen index ved hjælp af arrayet med alle konstanter. Indekset skal ligge mellem 0 og Day.values().length - 1.',
      },
      code: 'static Day fromIndex(int index) {\n    return {{answer}};\n}',
      expected: 'Day.values()[index]',
      codeCheck:
        'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    static Day fromIndex(int index) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (fromIndex(0) != Day.MONDAY) throw new AssertionError("0");\n        if (fromIndex(2) != Day.WEDNESDAY) throw new AssertionError("2");\n        if (fromIndex(6) != Day.SUNDAY) throw new AssertionError("6");\n        boolean threw = false;\n        try {\n            fromIndex(7);\n        } catch (ArrayIndexOutOfBoundsException e) {\n            threw = true;\n        }\n        if (!threw) throw new AssertionError("out of range");\n    }\n}',
      explanation: {
        en: 'values() returns all constants in declaration order, and the index selects one. The indexes start at 0, so index 2 is WEDNESDAY. This lookup needs an index between 0 and Day.values().length - 1; outside that range it throws ArrayIndexOutOfBoundsException.',
        da: 'values() returnerer alle konstanter i deklarationsrækkefølge, og indekset vælger én. Indeksene starter ved 0, så indeks 2 er WEDNESDAY. Dette opslag kræver et indeks mellem 0 og Day.values().length - 1; uden for det interval kaster det en ArrayIndexOutOfBoundsException.',
      },
    }),

    // `ordinal()` vs `values()`
    retire(b.match({
      slug: 'conversion-directions',
      section: '`ordinal()` vs `values()`',
      prompt: {
        en: 'Match each expression with the conversion it performs.',
        da: 'Match hvert udtryk med den konvertering, det udfører.',
      },
      pairs: [
        [{ code: 'day.ordinal()' }, { en: 'Enum constant to int', da: 'Enum-konstant til int' }],
        [{ code: 'Day.values()[index]' }, { en: 'int to enum constant', da: 'int til enum-konstant' }],
        [{ code: 'Day.valueOf(text)' }, { en: 'String to enum constant', da: 'String til enum-konstant' }],
      ],
      explanation: {
        en: 'ordinal() gives the position as an int, while values()[index] goes the other way and picks a constant from a position. valueOf is the String lookup.',
        da: 'ordinal() giver pladsen som en int, mens values()[index] går den anden vej og vælger en konstant ud fra en plads. valueOf er opslaget fra en String.',
      },
    })),
    b.match({
      slug: 'conversion-directions-lookups',
      section: '`ordinal()` vs `values()`',
      prompt: {
        en: 'Match each expression with the conversion it performs, including what each one needs to work.',
        da: 'Match hvert udtryk med den konvertering, det udfører, og hvad det kræver for at virke.',
      },
      pairs: [
        [{ code: 'day.ordinal()' }, { en: 'Enum constant to its declaration position (int)', da: 'Enum-konstant til sin deklarationsplads (int)' }],
        [{ code: 'Day.values()[index]' }, { en: 'Index to enum constant (lookup)', da: 'Indeks til enum-konstant (opslag)' }],
        [{ code: 'Day.valueOf(text)' }, { en: 'Exact name to enum constant (lookup)', da: 'Præcis navn til enum-konstant (opslag)' }],
      ],
      explanation: {
        en: 'ordinal() gives the declaration position as an int, while values()[index] goes the other way and looks up a constant from a position between 0 and Day.values().length - 1. valueOf is the lookup that needs a text matching an enum name exactly.',
        da: 'ordinal() giver deklarationspladsen som en int, mens values()[index] går den anden vej og slår en konstant op ud fra en plads mellem 0 og Day.values().length - 1. valueOf er opslaget, der kræver en tekst, der matcher et enum-navn præcist.',
      },
    }),
    b.bug({
      slug: 'day-where-int-expected',
      section: '`ordinal()` vs `values()`',
      prompt: {
        en: 'The program should print WEDNESDAY using its position, but it does not compile. Mark the line with the bug.',
        da: 'Programmet skal udskrive WEDNESDAY ved hjælp af dens plads, men det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY }\n\npublic class Main {\n    public static void main(String[] args) {\n        Day day = Day.WEDNESDAY;\n        int index = Day.WEDNESDAY;\n        System.out.println(Day.values()[index]);\n    }\n}',
      line: 6,
      explanation: {
        en: 'A Day value cannot be assigned to an int, so line 6 does not compile. It must call ordinal() on the constant: int index = day.ordinal();.',
        da: 'En Day-værdi kan ikke tildeles en int, så linje 6 kan ikke kompilere. Den skal kalde ordinal() på konstanten: int index = day.ordinal();.',
      },
    }),

    // Enums with `switch`
    b.output({
      slug: 'switch-weekend',
      section: 'Enums with `switch`',
      code: 'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    public static void main(String[] args) {\n        Day today = Day.SATURDAY;\n        String type = switch (today) {\n            case SATURDAY, SUNDAY -> "Weekend";\n            default -> "Weekday";\n        };\n        System.out.println(type);\n    }\n}',
      options: ['Weekend', 'Weekday', 'SATURDAY', 'SUNDAY'],
      answer: 0,
      explanation: {
        en: 'SATURDAY matches the first case, which lists both weekend days, so type becomes "Weekend". default only runs when no case matches.',
        da: 'SATURDAY matcher den første case, som lister begge weekenddage, så type bliver "Weekend". default kører kun, når ingen case matcher.',
      },
    }),
    b.bug({
      slug: 'qualified-case-label-java17',
      section: 'Enums with `switch`',
      prompt: {
        en: 'You need the program to compile with Java 17 and print Weekend. Mark the line to change.',
        da: 'Programmet skal kunne kompileres med Java 17 og udskrive Weekend. Markér linjen, der skal ændres.',
      },
      code: 'enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\npublic class Main {\n    public static void main(String[] args) {\n        Day today = Day.SATURDAY;\n        String type = switch (today) {\n            case Day.SATURDAY, Day.SUNDAY -> "Weekend";\n            default -> "Weekday";\n        };\n        System.out.println(type);\n    }\n}',
      line: 7,
      explanation: {
        en: 'Java 17 requires unqualified constant names in a switch over an enum: case SATURDAY, SUNDAY ->. Java 21 and later also accept the qualified form.',
        da: 'Java 17 kræver, at konstantnavne står uden typenavn i en switch over en enum: case SATURDAY, SUNDAY ->. Java 21 og nyere accepterer også den kvalificerede form.',
      },
    }),
    b.typed({
      slug: 'switch-weekend-case',
      section: 'Enums with `switch`',
      prompt: {
        en: 'Complete the switch so Saturday and Sunday give "Weekend". Write one case label with the constants SATURDAY and SUNDAY in that order, without the type name. The day is not null, and every other day must reach default.',
        da: 'Fuldfør switch’en, så lørdag og søndag giver "Weekend". Skriv ét case-label med konstanterne SATURDAY og SUNDAY i den rækkefølge, uden typenavnet. day er ikke null, og alle andre dage skal nå default.',
      },
      code: 'static String typeOf(Day day) {\n    return switch (day) {\n        {{answer}}\n        default -> "Weekday";\n    };\n}',
      expected: 'case SATURDAY, SUNDAY -> "Weekend";',
      alternatives: ['case SATURDAY, SUNDAY -> { yield "Weekend"; }'],
      codeCheck:
        'public class Main {\n    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }\n\n    static String typeOf(Day day) {\n        return switch (day) {\n            {{answer}}\n            default -> "Weekday";\n        };\n    }\n\n    public static void main(String[] args) {\n        if (!"Weekend".equals(typeOf(Day.SATURDAY))) throw new AssertionError("SATURDAY");\n        if (!"Weekend".equals(typeOf(Day.SUNDAY))) throw new AssertionError("SUNDAY");\n        if (!"Weekday".equals(typeOf(Day.WEDNESDAY))) throw new AssertionError("WEDNESDAY");\n        if (!"Weekday".equals(typeOf(Day.MONDAY))) throw new AssertionError("MONDAY");\n    }\n}',
      explanation: {
        en: 'One case can list several constants separated by commas, and the arrow gives the value for all of them. default covers the remaining weekdays. Java 21 and later also accept the constants in the other order or written as Day.SATURDAY, but this exercise asks for the plain form.',
        da: 'Én case kan liste flere konstanter adskilt af kommaer, og pilen giver værdien for dem alle. default dækker de resterende hverdage. Java 21 og nyere accepterer også konstanterne i modsat rækkefølge eller skrevet som Day.SATURDAY, men dette spørgsmål beder om den rene form.',
      },
    }),

    // Common Uses
    b.multi({
      slug: 'natural-enum-uses',
      section: 'Common Uses',
      prompt: {
        en: 'Which of these are natural uses for an enum? Select all that apply.',
        da: 'Hvilke af disse er naturlige anvendelser af en enum? Vælg alle, der passer.',
      },
      options: [
        { en: 'Order status: PENDING, APPROVED, REJECTED.', da: 'Ordrestatus: PENDING, APPROVED, REJECTED.' },
        { en: 'User roles: ADMIN, EDITOR, VIEWER.', da: 'Brugerroller: ADMIN, EDITOR, VIEWER.' },
        { en: 'Difficulty levels: EASY, MEDIUM, HARD.', da: 'Sværhedsgrader: EASY, MEDIUM, HARD.' },
        { en: 'A person’s exact age in years.', da: 'En persons præcise alder i år.' },
        { en: 'A product price in kroner.', da: 'En varepris i kroner.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Statuses, roles and levels are fixed sets of named values, which is exactly what an enum models. Ages and prices are open numeric values, not a fixed set.',
        da: 'Statuser, roller og niveauer er faste sæt af navngivne værdier, hvilket netop er det, en enum modellerer. Aldre og priser er åbne talværdier, ikke et fast sæt.',
      },
    }),
    b.categorise({
      slug: 'enum-or-other-type',
      section: 'Common Uses',
      prompt: {
        en: 'Place each value by whether an enum is the natural type.',
        da: 'Placér hver værdi efter, om en enum er den naturlige type.',
      },
      categories: [
        { en: 'Natural enum', da: 'Naturlig enum' },
        { en: 'Better as another type', da: 'Bedre som en anden type' },
      ],
      items: [
        [{ en: 'Directions: NORTH, EAST, SOUTH, WEST', da: 'Retninger: NORTH, EAST, SOUTH, WEST' }, 0],
        [{ en: 'Application states: STARTING, RUNNING, STOPPED', da: 'Applikationstilstande: STARTING, RUNNING, STOPPED' }, 0],
        [{ en: 'Categories: BOOK, FOOD, ELECTRONICS', da: 'Kategorier: BOOK, FOOD, ELECTRONICS' }, 0],
        [{ en: 'A customer’s full name', da: 'En kundes fulde navn' }, 1],
        [{ en: 'A bank balance such as 1250.50', da: 'En kontosaldo som 1250.50' }, 1],
        [{ en: 'A file size in bytes', da: 'En filstørrelse i bytes' }, 1],
      ],
      explanation: {
        en: 'A fixed, named set of options fits an enum. Names, balances and file sizes are open values that need a String or a number type.',
        da: 'Et fast, navngivet sæt af muligheder passer til en enum. Navne, saldi og filstørrelser er åbne værdier, der kræver en String eller en taltype.',
      },
    }),
  ],
};
