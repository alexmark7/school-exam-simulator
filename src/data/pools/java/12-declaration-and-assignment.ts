import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.12-declaration-and-assignment';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s01']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Declaration and assignment
    b.single({
      slug: 'declaration-only-line',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Which line declares a variable without giving it a value?',
        da: 'Hvilken linje deklarerer en variabel uden at give den en værdi?',
      },
      code: 'int score;\nscore = 10;\nint total = 0;\nSystem.out.println(score);',
      options: [
        { en: 'int score;', da: 'int score;' },
        { en: 'score = 10;', da: 'score = 10;' },
        { en: 'int total = 0;', da: 'int total = 0;' },
        { en: 'System.out.println(score);', da: 'System.out.println(score);' },
      ],
      answer: 0,
      explanation: {
        en: 'int score; creates the variable and sets its type, but gives it no value. int total = 0; is a declaration with an initializer, and score = 10; is an assignment.',
        da: 'int score; opretter variablen og fastsætter dens type, men giver den ingen værdi. int total = 0; er en deklaration med initialisering, og score = 10; er en tildeling.',
      },
    }),
    b.single({
      slug: 'assignment-only-line',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Which line assigns a value without declaring a variable?',
        da: 'Hvilken linje tildeler en værdi uden at deklarere en variabel?',
      },
      code: 'double price;\nprice = 19.95;\ndouble discount = 0.1;',
      options: [
        { en: 'price = 19.95;', da: 'price = 19.95;' },
        { en: 'double price;', da: 'double price;' },
        { en: 'double discount = 0.1;', da: 'double discount = 0.1;' },
        { en: 'double price = 19.95;', da: 'double price = 19.95;' },
      ],
      answer: 0,
      explanation: {
        en: 'price = 19.95; uses the variable declared on the line above and only gives it a value. A declaration contains a type, as in double price;.',
        da: 'price = 19.95; bruger variablen, der er deklareret på linjen ovenover, og giver den kun en værdi. En deklaration indeholder en type, som i double price;.',
      },
    }),
    retire(b.categorise({
      slug: 'sort-declarations-and-assignments',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Sort each piece of code by what it does.',
        da: 'Sortér hvert stykke kode efter, hvad det gør.',
      },
      categories: [
        { en: 'Declaration only', da: 'Kun deklaration' },
        { en: 'Assignment only', da: 'Kun tildeling' },
        { en: 'Declaration and assignment', da: 'Deklaration og tildeling' },
      ],
      items: [
        [{ en: 'int age;', da: 'int age;' }, 0],
        [{ en: 'age = 25;', da: 'age = 25;' }, 1],
        [{ en: 'String city;', da: 'String city;' }, 0],
        [{ en: 'city = "Aarhus";', da: 'city = "Aarhus";' }, 1],
        [{ en: 'int year = 2026;', da: 'int year = 2026;' }, 2],
        [{ en: 'boolean passed = true;', da: 'boolean passed = true;' }, 2],
      ],
      explanation: {
        en: 'A declaration always names a type and creates the variable; an assignment gives a value to an existing variable. int year = 2026; does both jobs in one statement.',
        da: 'En deklaration angiver altid en type og opretter variablen; en tildeling giver en værdi til en eksisterende variabel. int year = 2026; udfører begge opgaver i én sætning.',
      },
    })),
    b.categorise({
      slug: 'sort-declarations-and-assignments-initializer',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Sort each piece of code by what it does. A declaration can also give the variable its first value.',
        da: 'Sortér hvert stykke kode efter, hvad det gør. En deklaration kan også give variablen sin første værdi.',
      },
      categories: [
        { en: 'Declaration without initializer', da: 'Deklaration uden initialisering' },
        { en: 'Assignment', da: 'Tildeling' },
        { en: 'Declaration with initializer', da: 'Deklaration med initialisering' },
      ],
      items: [
        [{ en: 'int age;', da: 'int age;' }, 0],
        [{ en: 'age = 25;', da: 'age = 25;' }, 1],
        [{ en: 'String city;', da: 'String city;' }, 0],
        [{ en: 'city = "Aarhus";', da: 'city = "Aarhus";' }, 1],
        [{ en: 'int year = 2026;', da: 'int year = 2026;' }, 2],
        [{ en: 'boolean passed = true;', da: 'boolean passed = true;' }, 2],
      ],
      explanation: {
        en: 'A declaration always names a type and creates the variable; an assignment gives a value to an existing variable. int year = 2026; is a declaration with an initializer: it creates the variable and gives it its first value in one statement.',
        da: 'En deklaration angiver altid en type og opretter variablen; en tildeling giver en værdi til en eksisterende variabel. int year = 2026; er en deklaration med initialisering: den opretter variablen og giver den sin første værdi i én sætning.',
      },
    }),
    retire(b.matrix({
      slug: 'declaration-assignment-facts',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Is each statement about declaration and assignment true or false?',
        da: 'Er hvert udsagn om deklaration og tildeling sandt eller falsk?',
      },
      rows: [
        [{ en: 'A declaration creates a variable and sets its type.', da: 'En deklaration opretter en variabel og fastsætter dens type.' }, 0],
        [{ en: 'An assignment gives a variable a value.', da: 'En tildeling giver en variabel en værdi.' }, 0],
        [
          { en: 'int x = 5; is a declaration only.', da: 'int x = 5; er kun en deklaration.' },
          1,
        ],
        [{ en: 'x = 5; declares x as an int.', da: 'x = 5; deklarerer x som en int.' }, 1],
        [
          { en: 'A declaration and an assignment can be written in one statement.', da: 'En deklaration og en tildeling kan skrives i én sætning.' },
          0,
        ],
      ],
      explanation: {
        en: 'The two jobs are separate: a declaration sets the type, and an assignment sets the value. int x = 5; does both, while x = 5; only assigns.',
        da: 'De to opgaver er adskilte: en deklaration fastsætter typen, og en tildeling fastsætter værdien. int x = 5; gør begge dele, mens x = 5; kun tildeler.',
      },
    })),
    b.matrix({
      slug: 'declaration-assignment-facts-initializer',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Is each statement about declaration and assignment true or false? This time the statements distinguish a declaration with an initializer from a plain assignment.',
        da: 'Er hvert udsagn om deklaration og tildeling sandt eller falsk? Denne gang skelner udsagnene mellem en deklaration med initialisering og en ren tildeling.',
      },
      rows: [
        [{ en: 'A declaration creates a variable and sets its type.', da: 'En deklaration opretter en variabel og fastsætter dens type.' }, 0],
        [{ en: 'An assignment gives a variable a value.', da: 'En tildeling giver en variabel en værdi.' }, 0],
        [
          { en: 'int x = 5; declares x without initializing it.', da: 'int x = 5; erklærer x uden at initialisere den.' },
          1,
        ],
        [{ en: 'x = 5; declares x as an int.', da: 'x = 5; deklarerer x som en int.' }, 1],
        [
          { en: 'A declaration can initialize a variable.', da: 'En deklaration kan initialisere en variabel.' },
          0,
        ],
      ],
      explanation: {
        en: 'The two jobs are separate: a declaration sets the type, and an assignment sets the value. A declaration can also initialize the variable in the same statement, so int x = 5; does initialize x, while x = 5; only assigns a value.',
        da: 'De to opgaver er adskilte: en deklaration fastsætter typen, og en tildeling fastsætter værdien. En deklaration kan også initialisere variablen i den samme sætning, så int x = 5; initialiserer x, mens x = 5; kun tildeler en værdi.',
      },
    }),
    b.typed({
      slug: 'declare-score',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Write the declaration of an int variable named score. Do not give it a value, and the variable must be possible to reassign later.',
        da: 'Skriv deklarationen af en int-variabel med navnet score. Giv den ikke en værdi, og variablen skal kunne tildeles en ny værdi senere.',
      },
      code: 'static void showScore() {\n{{answer}}\n    score = 42;\n    System.out.println(score);\n}',
      expected: 'int score;',
      codeCheck:
        'public class Main {\n    static void showScore() {\n        {{answer}}\n        score = 42;\n        if (score != 42) throw new AssertionError("first value");\n        score = 7;\n        if (score != 7) throw new AssertionError("second value");\n    }\n\n    public static void main(String[] args) {\n        showScore();\n    }\n}',
      explanation: {
        en: 'The declaration needs the type int and the name score, followed by a semicolon. score = 42; on the next line is the assignment that gives it a value.',
        da: 'Deklarationen kræver typen int og navnet score efterfulgt af et semikolon. score = 42; på næste linje er tildelingen, der giver den en værdi.',
      },
    }),
    b.typed({
      slug: 'assign-name-alice',
      section: 'Declaration and assignment',
      prompt: {
        en: 'The variable name is already declared. Write the statement that assigns it the string literal "Alice".',
        da: 'Variablen name er allerede deklareret. Skriv sætningen, der tildeler den strengliteralen "Alice".',
      },
      code: 'static void greet() {\n    String name;\n{{answer}}\n    System.out.println(name);\n}',
      expected: 'name = "Alice";',
      codeCheck:
        'public class Main {\n    static void greet() {\n        String name;\n        {{answer}}\n        if (!name.equals("Alice")) throw new AssertionError("name");\n        if (name.length() != 5) throw new AssertionError("length");\n    }\n\n    public static void main(String[] args) {\n        greet();\n    }\n}',
      explanation: {
        en: 'An assignment to an existing variable writes the name, a single = and the new value. There is no type in an assignment, because the declaration already fixed it.',
        da: 'En tildeling til en eksisterende variabel skriver navnet, ét = og den nye værdi. Der står ingen type i en tildeling, fordi deklarationen allerede har fastsat den.',
      },
    }),
    retire(b.typed({
      slug: 'declare-and-assign-temperature',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Declare a double variable named temperature and assign it the value 21.5 in one statement.',
        da: 'Deklarér en double-variabel med navnet temperature, og tildel den værdien 21.5 i én sætning.',
      },
      code: 'static void showTemperature() {\n{{answer}}\n    System.out.println(temperature);\n}',
      expected: 'double temperature = 21.5;',
      alternatives: ['double temperature = 21.5d;', 'double temperature = 21.5D;'],
      codeCheck:
        'public class Main {\n    static void showTemperature() {\n        {{answer}}\n        if (temperature != 21.5) throw new AssertionError("value");\n        if (!(temperature > 20.0 && temperature < 23.0)) throw new AssertionError("range");\n    }\n\n    public static void main(String[] args) {\n        showTemperature();\n    }\n}',
      explanation: {
        en: 'The type double comes first, then the name and the assignment. Writing the declaration and the assignment together is the short form of two separate lines.',
        da: 'Typen double står først, derefter navnet og tildelingen. At skrive deklarationen og tildelingen sammen er den korte form for to separate linjer.',
      },
    })),
    b.typed({
      slug: 'declare-and-assign-temperature-explicit',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Declare and initialize a double variable named temperature with the value 21.5 in one statement. Use the explicit type double, and leave the variable open for a new value.',
        da: 'Deklarér og initialisér en double-variabel med navnet temperature med værdien 21.5 i én sætning. Brug den eksplicitte type double, og lad variablen være åben for en ny værdi.',
      },
      code: 'static void showTemperature() {\n{{answer}}\n    System.out.println(temperature);\n}',
      expected: 'double temperature = 21.5;',
      alternatives: ['double temperature = 21.5d;', 'double temperature = 21.5D;'],
      codeCheck:
        'public class Main {\n    static void showTemperature() {\n        {{answer}}\n        if (temperature != 21.5) throw new AssertionError("value");\n        if (!(temperature > 20.0 && temperature < 23.0)) throw new AssertionError("range");\n        temperature = 22.0;\n        if (temperature != 22.0) throw new AssertionError("not a variable");\n    }\n\n    public static void main(String[] args) {\n        showTemperature();\n    }\n}',
      explanation: {
        en: 'The type double comes first, then the name and the initializer. Writing the declaration and the initialization together is the short form of two separate lines, and the variable is not final, because it must be possible to reassign it later.',
        da: 'Typen double står først, derefter navnet og initialiseringen. At skrive deklarationen og initialiseringen sammen er den korte form for to separate linjer, og variablen er ikke final, fordi den skal kunne tildeles en ny værdi senere.',
      },
    }),
    b.output({
      slug: 'reassignment-prints-new-value',
      section: 'Declaration and assignment',
      code: 'int x;\nx = 5;\nSystem.out.println(x);\nx = 9;\nSystem.out.println(x);',
      options: ['5\n9', '5\n5', '0\n9', '9\n5'],
      answer: 0,
      explanation: {
        en: 'x is declared without a value, then assigned 5 and printed. The second assignment replaces the value with 9, so the next line prints 9.',
        da: 'x bliver deklareret uden en værdi og derefter tildelt 5 og udskrevet. Den anden tildeling erstatter værdien med 9, så den næste linje udskriver 9.',
      },
    }),
    b.bug({
      slug: 'string-into-int',
      section: 'Declaration and assignment',
      prompt: {
        en: 'The method should store the whole number 17 in age, but the code does not compile. Mark the line with the bug.',
        da: 'Metoden skal gemme heltallet 17 i age, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void showAge() {\n    int age;\n    age = "17";\n    System.out.println(age);\n}',
      line: 3,
      explanation: {
        en: 'The declaration int age; fixes the type as int, so the String "17" cannot be assigned to it. Line 3 must be age = 17; without quotes.',
        da: 'Deklarationen int age; fastsætter typen til int, så Stringen "17" kan ikke tildeles den. Linje 3 skal være age = 17; uden anførselstegn.',
      },
    }),
    retire(b.annotate({
      slug: 'parts-of-combined-statement',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Label each marked part of the statement.',
        da: 'Sæt den rigtige betegnelse på hver markeret del af sætningen.',
      },
      code: 'String name = "Alice";\nSystem.out.println(name);',
      targets: [
        { text: 'String', label: 'the type' },
        { text: 'name', label: 'the variable', occurrence: 1 },
        { text: '= "Alice"', label: 'the assignment' },
      ],
      annotations: [
        { en: 'The type the declaration gives the variable', da: 'Den type, deklarationen giver variablen' },
        { en: 'The name used to refer to the variable', da: 'Navnet, der bruges til at henvise til variablen' },
        { en: 'Gives the variable its value', da: 'Giver variablen dens værdi' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The declaration is String name, which creates the variable and fixes its type. The part after the name, = "Alice", is the assignment that gives it a value.',
        da: 'Deklarationen er String name, som opretter variablen og fastsætter dens type. Delen efter navnet, = "Alice", er tildelingen, der giver den en værdi.',
      },
    })),
    b.annotate({
      slug: 'parts-of-combined-statement-initializer',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Label each marked part of the statement. The last mark covers the part that gives the variable its first value.',
        da: 'Sæt den rigtige betegnelse på hver markeret del af sætningen. Det sidste mærke dækker den del, der giver variablen sin første værdi.',
      },
      code: 'String name = "Alice";\nSystem.out.println(name);',
      targets: [
        { text: 'String', label: 'the type' },
        { text: 'name', label: 'the variable', occurrence: 1 },
        { text: '= "Alice"', label: 'the initializer portion' },
      ],
      annotations: [
        { en: 'The type the declaration gives the variable', da: 'Den type, deklarationen giver variablen' },
        { en: 'The name used to refer to the variable', da: 'Navnet, der bruges til at henvise til variablen' },
        { en: 'Gives the variable its value', da: 'Giver variablen dens værdi' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The declaration is String name, which creates the variable and fixes its type. The part after the name, = "Alice", is the initializer portion that gives the variable its first value.',
        da: 'Deklarationen er String name, som opretter variablen og fastsætter dens type. Delen efter navnet, = "Alice", er den initialiserende del, der giver variablen sin første værdi.',
      },
    }),
    b.tokens({
      slug: 'separate-declaration-and-assignment',
      section: 'Declaration and assignment',
      prompt: {
        en: 'Complete the code so it declares a whole-number variable named count and then gives it the value 10.',
        da: 'Udfyld koden, så den deklarerer en heltalsvariabel med navnet count og derefter giver den værdien 10.',
      },
      code: '{{type}} count;\ncount {{op}} 10;\nSystem.out.println(count);',
      tokens: ['int', 'String', '=', '=='],
      answers: { type: 0, op: 2 },
      explanation: {
        en: 'int declares the type, and a single = assigns the value. == would compare instead of assign, and String cannot hold a whole number.',
        da: 'int deklarerer typen, og et enkelt = tildeler værdien. == ville sammenligne i stedet for at tildele, og String kan ikke indeholde et heltal.',
      },
    }),
    b.bug({
      slug: 'assignment-without-declaration',
      section: 'Declaration and assignment',
      prompt: {
        en: 'The method should declare a variable age and store 17 in it, but the code does not compile. Mark the line with the bug.',
        da: 'Metoden skal deklarere en variabel age og gemme 17 i den, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void showAge() {\n    age = 17;\n    System.out.println(age);\n}',
      line: 2,
      explanation: {
        en: 'age was never declared, so line 2 assigns a value to a variable the compiler does not know. Write int age = 17; to declare the type and initialize the variable in one statement.',
        da: 'age blev aldrig deklareret, så linje 2 tildeler en værdi til en variabel, som compileren ikke kender. Skriv int age = 17; for at deklarere typen og initialisere variablen i én sætning.',
      },
    }),
  ],
};
