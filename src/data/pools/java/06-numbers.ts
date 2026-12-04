import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.06-numbers';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s02']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Whole Numbers
    b.single({
      slug: 'long-for-eight-billion',
      section: 'Whole Numbers',
      prompt: {
        en: 'Which declaration stores the whole number 8000000000 (eight billion) correctly?',
        da: 'Hvilken deklaration gemmer heltallet 8000000000 (otte milliarder) korrekt?',
      },
      options: [
        { en: 'long population = 8000000000L;', da: 'long population = 8000000000L;' },
        { en: 'int population = 8000000000;', da: 'int population = 8000000000;' },
        { en: 'short population = 8000000000;', da: 'short population = 8000000000;' },
        { en: 'int population = 8000000000L;', da: 'int population = 8000000000L;' },
      ],
      answer: 0,
      explanation: {
        en: 'Eight billion is beyond the 32-bit range of int, so it needs long and the L suffix. A long literal cannot be assigned to an int without a conversion.',
        da: 'Otte milliarder er uden for ints 32-bit-interval, så tallet kræver long og suffikset L. Et long-literal kan ikke tildeles en int uden typekonvertering.',
      },
    }),
    b.match({
      slug: 'type-widths',
      section: 'Whole Numbers',
      prompt: {
        en: 'Match each whole-number type to its size in bits.',
        da: 'Match hver heltalstype med dens størrelse i bit.',
      },
      pairs: [
        [{ code: 'byte' }, { en: '8-bit', da: '8-bit' }],
        [{ code: 'short' }, { en: '16-bit', da: '16-bit' }],
        [{ code: 'int' }, { en: '32-bit', da: '32-bit' }],
        [{ code: 'long' }, { en: '64-bit', da: '64-bit' }],
      ],
      explanation: {
        en: 'The whole-number types grow in width: byte is 8-bit, short 16-bit, int 32-bit and long 64-bit.',
        da: 'Heltalstyperne bliver bredere: byte er 8-bit, short 16-bit, int 32-bit og long 64-bit.',
      },
    }),
    b.bug({
      slug: 'long-literal-without-suffix',
      section: 'Whole Numbers',
      prompt: {
        en: 'The method should print 8 billion, but the code does not compile. Mark the line with the bug.',
        da: 'Metoden skal udskrive 8 milliarder, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void showPopulation() {\n    long population = 8000000000;\n    System.out.println(population);\n}',
      line: 2,
      explanation: {
        en: 'The literal on line 2 is an int literal, and 8000000000 is too large for an int. Write 8000000000L so the literal itself is a long.',
        da: 'Heltalsliteralen på linje 2 har typen int, og 8000000000 er for stor til en int. Skriv 8000000000L, så literalen selv er en long.',
      },
    }),

    // Decimal Numbers
    retire(b.typed({
      slug: 'declare-float-price',
      section: 'Decimal Numbers',
      prompt: {
        en: 'Declare a float variable named price and initialise it to 3.14.',
        da: 'Deklarér en float-variabel med navnet price, og initialisér den til 3.14.',
      },
      code: 'static void printPrice() {\n{{answer}}\n    System.out.println(price);\n}',
      expected: 'float price = 3.14f;',
      alternatives: ['float price = 3.14F;', 'float price = (float) 3.14;'],
      codeCheck:
        'public class Main {\n    static void takeFloat(float value) {\n        if (value != 3.14f) throw new AssertionError("price");\n    }\n\n    static void printPrice() {\n        {{answer}}\n        takeFloat(price);\n    }\n\n    public static void main(String[] args) {\n        printPrice();\n    }\n}',
      explanation: {
        en: 'A decimal literal such as 3.14 is a double by default, so the f suffix makes it a float. Without the suffix, float price = 3.14 would not compile.',
        da: 'En kommatal-literale som 3.14 er som standard en double, så suffikset f gør den til en float. Uden suffikset kan float price = 3.14 ikke kompilere.',
      },
    })),
    b.typed({
      slug: 'declare-float-price-literal-syntax',
      section: 'Decimal Numbers',
      prompt: {
        en: 'Declare a float variable named price and initialise it to 3.14. Use the explicit type float and the f suffix on the literal, and leave the variable open for a new value.',
        da: 'Deklarér en float-variabel med navnet price, og initialisér den til 3.14. Brug den eksplicitte type float og suffikset f på literalet, og lad variablen være åben for en ny værdi.',
      },
      code: 'static void printPrice() {\n{{answer}}\n    System.out.println(price);\n}',
      expected: 'float price = 3.14f;',
      alternatives: ['float price = 3.14F;'],
      codeCheck:
        'public class Main {\n    static void takeFloat(float value) {\n        if (value != 3.14f) throw new AssertionError("price");\n    }\n\n    static void printPrice() {\n        {{answer}}\n        takeFloat(price);\n        price = 0f;\n        if (price != 0f) throw new AssertionError("not a variable");\n    }\n\n    public static void main(String[] args) {\n        printPrice();\n    }\n}',
      explanation: {
        en: 'A decimal literal such as 3.14 is a double by default, so the f suffix makes it a float. The float holds the value nearest to 3.14 that a float can represent, because binary floating point does not store 3.14 exactly. The variable is declared with the explicit type float and without final, so it can be given a new value later.',
        da: 'En kommatal-literale som 3.14 er som standard en double, så suffikset f gør den til en float. Float-værdien er det nærmeste til 3.14, som en float kan repræsentere, fordi binære flydende tal ikke gemmer 3.14 præcist. Variablen deklareres med den eksplicitte type float og uden final, så den kan få en ny værdi senere.',
      },
    }),
    b.matrix({
      slug: 'decimal-type-facts',
      section: 'Decimal Numbers',
      prompt: {
        en: 'Is each statement about the decimal types true or false?',
        da: 'Er hvert udsagn om kommataltyperne sandt eller falsk?',
      },
      rows: [
        [{ en: 'double is 64-bit.', da: 'double er 64-bit.' }, 0],
        [{ en: 'float is 32-bit.', da: 'float er 32-bit.' }, 0],
        [{ en: 'float is more precise than double.', da: 'float er mere præcis end double.' }, 1],
        [{ en: 'A double can store a decimal number such as 3.14.', da: 'En double kan gemme et kommatal som 3.14.' }, 0],
      ],
      explanation: {
        en: 'double is the 64-bit and more precise decimal type, while float is 32-bit and less precise. Both store a decimal number as an approximation, so neither of them stores 3.14 exactly.',
        da: 'double er den 64-bit store og mere præcise kommataltype, mens float er 32-bit og mindre præcis. Begge gemmer et kommatal som en tilnærmelse, så ingen af dem gemmer 3.14 præcist.',
      },
    }),

    // True or False
    b.single({
      slug: 'boolean-literal',
      section: 'True or False',
      prompt: {
        en: 'Which declaration correctly stores the value true in a boolean?',
        da: 'Hvilken deklaration gemmer værdien true korrekt i en boolean?',
      },
      options: [
        { en: 'boolean isSunny = true;', da: 'boolean isSunny = true;' },
        { en: 'boolean isSunny = "true";', da: 'boolean isSunny = "true";' },
        { en: 'boolean isSunny = 1;', da: 'boolean isSunny = 1;' },
        { en: 'boolean isSunny = True;', da: 'boolean isSunny = True;' },
      ],
      answer: 0,
      explanation: {
        en: 'A boolean holds one of two values, true and false. The literals that spell those values are written in lowercase and without quotes. "true" is a String, 1 is an int, and True is an identifier: true and false are literals, and neither of them is a keyword.',
        da: 'En boolean kan have værdien true eller false. De to literaler skrives med små bogstaver og uden anførselstegn. "true" er en String, 1 er en int, og True er et navn på en variabel: true og false er literaler, og ingen af dem er nøgleord.',
      },
    }),
    b.output({
      slug: 'boolean-printing',
      section: 'True or False',
      code: 'boolean isSunny = true;\nboolean isRaining = false;\nSystem.out.println(isSunny);\nSystem.out.println(isRaining);',
      options: ['true\nfalse', 'True\nFalse', '1\n0', 'isSunny\nisRaining'],
      answer: 0,
      explanation: {
        en: 'A boolean is printed as the lowercase words true and false, one value per line.',
        da: 'En boolean udskrives som de små bogstaver true og false, én værdi pr. linje.',
      },
    }),

    // Characters
    retire(b.typed({
      slug: 'declare-char-grade',
      section: 'Characters',
      prompt: {
        en: "Declare a char variable named grade and initialise it to 'A'.",
        da: "Deklarér en char-variabel med navnet grade, og initialisér den til 'A'.",
      },
      code: 'static void printGrade() {\n{{answer}}\n    System.out.println(grade);\n}',
      expected: "char grade = 'A';",
      codeCheck:
        "public class Main {\n    static void printGrade() {\n        {{answer}}\n        if (grade != 'A') throw new AssertionError(\"grade\");\n    }\n\n    public static void main(String[] args) {\n        printGrade();\n    }\n}",
      explanation: {
        en: 'A char stores exactly one character, written in single quotes. The declaration needs the type char, the name and the value.',
        da: 'En char gemmer præcis ét tegn, skrevet i enkelte anførselstegn. Deklarationen kræver typen char, navnet og værdien.',
      },
    })),
    b.typed({
      slug: 'declare-char-grade-explicit',
      section: 'Characters',
      prompt: {
        en: "Declare a char variable named grade and initialise it to the character literal 'A'. Use the explicit type char, and leave the variable open for a new value.",
        da: "Deklarér en char-variabel med navnet grade, og initialisér den til tegnliteralet 'A'. Brug den eksplicitte type char, og lad variablen være åben for en ny værdi.",
      },
      code: 'static void printGrade() {\n{{answer}}\n    System.out.println(grade);\n}',
      expected: "char grade = 'A';",
      codeCheck:
        "public class Main {\n    static void printGrade() {\n        {{answer}}\n        if (grade != 'A') throw new AssertionError(\"grade\");\n        grade = 'B';\n        if (grade != 'B') throw new AssertionError(\"not a variable\");\n    }\n\n    public static void main(String[] args) {\n        printGrade();\n    }\n}",
      explanation: {
        en: "The character literal 'A' represents one UTF-16 code unit. The declaration needs the explicit type char, the name and the value, and without final the variable can be given a new character later.",
        da: "Tegnliteralet 'A' repræsenterer én UTF-16-kodeenhed. Deklarationen kræver den eksplicitte type char, navnet og værdien, og uden final kan variablen få et nyt tegn senere.",
      },
    }),
    b.single({
      slug: 'char-holds-one-character',
      section: 'Characters',
      prompt: {
        en: 'What happens when this program is compiled?',
        da: 'Hvad sker der, når dette program kompileres?',
      },
      code: "char initials = 'AB';\nSystem.out.println(initials);",
      options: [
        { en: 'It does not compile, because a char holds exactly one character.', da: 'Den kan ikke kompilere, fordi en char indeholder præcis ét tegn.' },
        { en: 'It prints AB.', da: 'Den udskriver AB.' },
        { en: 'It prints A and ignores the B.', da: 'Den udskriver A og ignorerer B.' },
        { en: 'It prints 65.', da: 'Den udskriver 65.' },
      ],
      answer: 0,
      explanation: {
        en: 'A character literal represents one UTF-16 code unit, so the literal \'AB\' with two characters is rejected. AB would need a String with double quotes.',
        da: 'Et tegnliteral repræsenterer én UTF-16-kodeenhed, så literalet \'AB\' med to tegn afvises. AB kræver en String med dobbelte anførselstegn.',
      },
    }),
    b.single({
      slug: 'char-is-one-code-unit',
      section: 'Characters',
      prompt: {
        en: 'A char is a 16-bit UTF-16 code unit. What does that mean for some Unicode characters, such as many emoji?',
        da: 'En char er en 16-bit UTF-16-kodeenhed. Hvad betyder det for nogle Unicode-tegn, for eksempel mange emoji?',
      },
      options: [
        { en: 'They need two char values to be represented.', da: 'De kræver to char-værdier for at blive repræsenteret.' },
        { en: 'They cannot be stored in a Java program at all.', da: 'De kan slet ikke gemmes i et Java-program.' },
        { en: 'They are stored in a boolean instead.', da: 'De gemmes i stedet i en boolean.' },
        { en: 'They are automatically converted to an int.', da: 'De bliver automatisk konverteret til en int.' },
      ],
      answer: 0,
      explanation: {
        en: 'Some characters need more than one 16-bit code unit, so they are represented by two char values. They can still be used in Java, for example inside a String.',
        da: 'Nogle tegn kræver mere end én 16-bit-kodeenhed og repræsenteres derfor af to char-værdier. De kan stadig bruges i Java, for eksempel i en String.',
      },
    }),

    // Arithmetic Operators
    b.output({
      slug: 'five-operators',
      section: 'Arithmetic Operators',
      code: 'int a = 17;\nint b = 5;\nSystem.out.println(a + b);\nSystem.out.println(a - b);\nSystem.out.println(a * b);\nSystem.out.println(a / b);\nSystem.out.println(a % b);',
      options: ['22\n12\n85\n3\n2', '22\n12\n85\n2\n3', '22\n12\n85\n3.4\n2', '22\n12\n85\n3\n1'],
      answer: 0,
      explanation: {
        en: 'The first three operators give 22, 12 and 85. Because both operands are int, 17 / 5 gives 3 and 17 % 5 gives the remainder 2.',
        da: 'De tre første operatorer giver 22, 12 og 85. Fordi begge operander er int, giver 17 / 5 værdien 3, og 17 % 5 giver resten 2.',
      },
    }),
    b.tokens({
      slug: 'remainder-operator',
      section: 'Arithmetic Operators',
      prompt: {
        en: 'Complete the statement so remainder becomes the remainder of 17 divided by 5.',
        da: 'Udfyld sætningen, så remainder bliver resten af 17 divideret med 5.',
      },
      code: 'int remainder = 17 {{op}} 5;\nSystem.out.println(remainder);',
      tokens: ['%', '/', '*', '+'],
      answers: { op: 0 },
      explanation: {
        en: '% is the remainder operator, so 17 % 5 is 2. The / operator would give 3 and discard the remainder.',
        da: '% er restoperatoren, så 17 % 5 er 2. Operatoren / ville give 3 og kaste resten væk.',
      },
    }),
    b.multi({
      slug: 'expressions-equal-two',
      section: 'Arithmetic Operators',
      prompt: {
        en: 'Which expressions evaluate to 2? Select all that apply.',
        da: 'Hvilke udtryk giver 2? Vælg alle, der passer.',
      },
      options: [
        { en: '5 / 2', da: '5 / 2' },
        { en: '6 % 4', da: '6 % 4' },
        { en: '4 / 2', da: '4 / 2' },
        { en: '7 % 2', da: '7 % 2' },
        { en: '2 * 2', da: '2 * 2' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '5 / 2 and 4 / 2 use integer division and give 2, and 6 % 4 leaves the remainder 2. 7 % 2 is 1, and 2 * 2 is 4.',
        da: '5 / 2 og 4 / 2 bruger heltalsdivision og giver 2, og 6 % 4 efterlader resten 2. 7 % 2 er 1, og 2 * 2 er 4.',
      },
    }),

    // Integer Division
    b.output({
      slug: 'int-vs-double-division',
      section: 'Integer Division',
      code: 'int a = 5;\nint b = 2;\nSystem.out.println(a / b);\nSystem.out.println(5.0 / 2);',
      options: ['2\n2.5', '2.5\n2.5', '2\n2', '2.5\n2'],
      answer: 0,
      explanation: {
        en: 'a / b divides two ints, so the decimal part is dropped and it prints 2. In 5.0 / 2 one operand is a double, so the result is 2.5.',
        da: 'a / b dividerer to int, så decimaldelen fjernes, og den udskriver 2. I 5.0 / 2 er den ene operand en double, så resultatet er 2.5.',
      },
    }),
    b.single({
      slug: 'int-average-truncates',
      section: 'Integer Division',
      prompt: {
        en: 'What does average hold after this code?',
        da: 'Hvad indeholder average efter denne kode?',
      },
      code: 'int a = 7;\nint b = 8;\nint average = (a + b) / 2;',
      options: [
        { en: '7', da: '7' },
        { en: '8', da: '8' },
        { en: '7.5', da: '7.5' },
        { en: '15', da: '15' },
      ],
      answer: 0,
      explanation: {
        en: 'Both (a + b) and 2 are int, so 15 / 2 drops the decimal part and gives 7. The int variable also cannot hold 7.5.',
        da: 'Både (a + b) og 2 er int, så 15 / 2 fjerner decimaldelen og giver 7. Variablen af typen int kan heller ikke indeholde 7.5.',
      },
    }),
    b.bug({
      slug: 'average-loses-decimals',
      section: 'Integer Division',
      prompt: {
        en: 'average(7, 8) should return 7.5, but it returns 7.0. Mark the line with the bug.',
        da: 'average(7, 8) skal returnere 7.5, men den returnerer 7.0. Markér linjen med fejlen.',
      },
      code: 'static double average(int a, int b) {\n    double result = (a + b) / 2;\n    return result;\n}',
      line: 2,
      explanation: {
        en: 'Both a + b and 2 are int, so the division truncates to 7 before the value is stored in a double. Divide by 2.0 to keep the decimal part.',
        da: 'Både a + b og 2 er int, så divisionen afkortes til 7, før værdien gemmes i en double. Divider med 2.0 for at beholde decimaldelen.',
      },
    }),

    // Overflow and division by zero
    b.output({
      slug: 'max-value-wraps',
      section: 'Overflow and division by zero',
      code: 'int max = Integer.MAX_VALUE;\nSystem.out.println(max + 1);',
      options: ['-2147483648', '2147483648', '-2147483647', '0'],
      answer: 0,
      explanation: {
        en: 'An int calculation that exceeds its range continues with the next values, so Integer.MAX_VALUE + 1 becomes Integer.MIN_VALUE, -2147483648. It does not grow into a long.',
        da: 'Når man lægger 1 til den største int-værdi, bliver resultatet den mindste int-værdi, -2147483648. En int-beregning, der overskrider sit interval, fortsætter med de næste værdier, så den vokser ikke til en long.',
      },
    }),
    b.single({
      slug: 'add-exact-overflow',
      section: 'Overflow and division by zero',
      prompt: {
        en: 'The variables a and b are both int. What does Math.addExact(a, b) do when a + b is too large for an int?',
        da: 'Variablerne a og b er begge int. Hvad gør Math.addExact(a, b), når a + b er for stor til en int?',
      },
      options: [
        { en: 'It throws an exception instead of returning a wrapped value.', da: 'Den kaster en undtagelse i stedet for at returnere en værdi, der fortsætter med de næste værdier.' },
        { en: 'It returns the wrapped negative value, just like +.', da: 'Den returnerer den negative værdi, som + giver, når intervallet overskrides.' },
        { en: 'It converts the result to a long and returns it.', da: 'Den konverterer resultatet til en long og returnerer det.' },
        { en: 'It returns 0 and prints a warning.', da: 'Den returnerer 0 og udskriver en advarsel.' },
      ],
      answer: 0,
      explanation: {
        en: 'Math.addExact reports an overflow by throwing an ArithmeticException, so the error is not silently hidden. Plain + would continue with the next values inside the 32 bits instead.',
        da: 'Math.addExact melder en overflow ved at kaste en ArithmeticException, så fejlen ikke skjules stille. Almindelig + ville fortsætte med de næste værdier inden for de 32 bit i stedet.',
      },
    }),
    b.single({
      slug: 'divide-by-zero',
      section: 'Overflow and division by zero',
      prompt: {
        en: 'What happens when this line runs?',
        da: 'Hvad sker der, når denne linje kører?',
      },
      code: 'int result = 10 / 0;',
      options: [
        { en: 'An ArithmeticException is thrown at runtime.', da: 'Der kastes en ArithmeticException under kørslen.' },
        { en: 'The code does not compile.', da: 'Koden kan ikke kompilere.' },
        { en: 'result becomes 0.', da: 'result bliver 0.' },
        { en: 'result becomes Infinity.', da: 'result bliver Infinity.' },
      ],
      answer: 0,
      explanation: {
        en: 'Integer division by zero throws an ArithmeticException when the line runs. It is a runtime error, not a compile error, and an int cannot hold Infinity.',
        da: 'Heltalsdivision med nul kaster en ArithmeticException, når linjen kører. Det er en fejl under kørslen, ikke en kompileringsfejl, og en int kan ikke indeholde Infinity.',
      },
    }),
    b.matrix({
      slug: 'overflow-statements',
      section: 'Overflow and division by zero',
      prompt: {
        en: 'Is each statement about overflow true or false?',
        da: 'Er hvert udsagn om overflow sandt eller falsk?',
      },
      rows: [
        [{ en: 'An int calculation that exceeds its range wraps around.', da: 'En int-beregning, der overskrider sit interval, fortsætter med de næste værdier.' }, 0],
        [{ en: 'Integer.MAX_VALUE + 1 becomes -2147483648.', da: 'Integer.MAX_VALUE + 1 bliver -2147483648.' }, 0],
        [{ en: 'An overflowing int calculation automatically becomes a long.', da: 'En int-beregning med overflow bliver automatisk en long.' }, 1],
        [{ en: 'Math.addExact throws an exception on overflow.', da: 'Math.addExact kaster en undtagelse ved overflow.' }, 0],
        [{ en: 'A long has a larger range than an int.', da: 'En long har et større interval end en int.' }, 0],
      ],
      explanation: {
        en: 'An overflowing int continues with the next values inside its 32 bits; it does not become a long. long has a wider range, and Math.addExact is the variant that throws an ArithmeticException on overflow.',
        da: 'En int med overflow fortsætter med de næste værdier inden for sine 32 bit; den bliver ikke en long. long har et bredere interval, og Math.addExact er varianten, der kaster en ArithmeticException ved overflow.',
      },
    }),
  ],
};
