import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.04-variables';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s01']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Common types
    b.match({
      slug: 'declaration-fits-value',
      section: 'Common types',
      prompt: {
        en: 'Match each declaration to the value it is meant to store.',
        da: 'Match hver deklaration med den værdi, den skal gemme.',
      },
      pairs: [
        [{ code: 'int age = 20;' }, { en: 'A person’s age in whole years', da: 'En persons alder i hele år' }],
        [{ code: 'long population = 8000000L;' }, { en: 'A country’s population, a large whole number', da: 'Et lands befolkningstal, et stort heltal' }],
        [{ code: 'char grade = \'A\';' }, { en: 'A single letter grade', da: 'En enkelt bogstavkarakter' }],
        [{ code: 'boolean passed = true;' }, { en: 'Whether a student passed', da: 'Om en studerende bestod' }],
        [{ code: 'String name = "Alice";' }, { en: 'A name such as Alice', da: 'Et navn som Alice' }],
      ],
      explanation: {
        en: 'int holds whole numbers, long holds large whole numbers, char holds one UTF-16 code unit, boolean holds true or false, and String holds text.',
        da: 'int gemmer heltal, long gemmer store heltal, char gemmer én UTF-16-kodeenhed, boolean gemmer true eller false, og String gemmer tekst.',
      },
    }),
    b.multi({
      slug: 'which-declarations-compile',
      section: 'Common types',
      prompt: {
        en: 'Which declarations compile? Select all that apply.',
        da: 'Hvilke deklarationer kan kompilere? Vælg alle, der passer.',
      },
      options: [
        { en: 'int age = 20;', da: 'int age = 20;' },
        { en: 'double price = 3.14;', da: 'double price = 3.14;' },
        { en: 'boolean passed = true;', da: 'boolean passed = true;' },
        { en: 'char grade = "A";', da: 'char grade = "A";' },
        { en: 'boolean passed = "true";', da: 'boolean passed = "true";' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '20, 3.14 and true fit the declared types. Write \'A\' in single quotes for a char. Both "A" and "true" are Strings because they use double quotes.',
        da: '20, 3.14 og true passer til de deklarerede typer. Skriv \'A\' med enkelte anførselstegn for en char. Både "A" og "true" er strenge, fordi de står i dobbelte anførselstegn.',
      },
    }),
    b.tokens({
      slug: 'long-literal-suffix',
      section: 'Common types',
      prompt: {
        en: 'Complete the declaration so population holds the large whole number 8000000. The literal itself must be a long literal.',
        da: 'Udfyld deklarationen, så population gemmer det store heltal 8000000. Selve literalet skal være et long-literal.',
      },
      code: 'static void showPopulation() {\n    long population = {{literal}};\n    System.out.println(population);\n}',
      tokens: ['8000000L', '8000000.0', '8000000f', '"8000000"'],
      answers: { literal: 0 },
      explanation: {
        en: 'A long literal takes the L suffix: 8000000L. The variants with .0, f and quotes are a double, a float and a String, and none of them can be assigned implicitly to a long. The unsuffixed 8000000 is an int literal, which a long can take by widening, but it is not a long literal.',
        da: 'Et long-literal har suffikset L: 8000000L. Varianterne med .0, f og anførselstegn er en double, en float og en String, og ingen af dem kan tildeles en long implicit. 8000000 uden suffix er et int-literal, som en long kan tage ved udvidelse, men det er ikke et long-literal.',
      },
    }),
    b.output({
      slug: 'print-boolean-and-char',
      section: 'Common types',
      code: "boolean passed = true;\nchar grade = 'A';\nSystem.out.println(passed);\nSystem.out.println(grade);",
      options: ['true\nA', 'true\n65', 'True\nA', 'A\ntrue'],
      answer: 0,
      explanation: {
        en: 'println prints a boolean as lowercase true and a char as the character itself, so the two lines are true and A. A char is not printed as its numeric code here, and Java does not capitalise true.',
        da: 'println udskriver en boolean som true med små bogstaver og en char som selve tegnet, så de to linjer er true og A. En char udskrives ikke som sin numeriske kode her, og Java ændrer ikke true til stort begyndelsesbogstav.',
      },
    }),
    b.single({
      slug: 'float-literal-suffix',
      section: 'Common types',
      prompt: {
        en: 'Which declaration compiles and stores 1.75 in a float?',
        da: 'Hvilken deklaration kan kompilere og gemme 1.75 i en float?',
      },
      options: [
        { en: 'float height = 1.75f;', da: 'float height = 1.75f;' },
        { en: 'float height = 1.75;', da: 'float height = 1.75;' },
        { en: 'int height = 1.75f;', da: 'int height = 1.75f;' },
        { en: 'float height = "1.75";', da: 'float height = "1.75";' },
      ],
      answer: 0,
      explanation: {
        en: 'A decimal literal such as 1.75 is a double by default, so a float needs the f suffix: 1.75f. An int cannot hold a decimal, and a String cannot be assigned to a float.',
        da: 'Et kommatal som 1.75 er en double som standard, så en float kræver suffikset f: 1.75f. En int kan ikke gemme et kommatal, og en String kan ikke tildeles en float.',
      },
    }),
    b.bug({
      slug: 'decimal-in-int',
      section: 'Common types',
      prompt: {
        en: 'The method should store the price 3.14, but the code does not compile. Mark the line with the bug.',
        da: 'Metoden skal gemme prisen 3.14, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void showPrice() {\n    int price = 3.14;\n    System.out.println(price);\n}',
      line: 2,
      explanation: {
        en: 'An int holds whole numbers only, so the decimal 3.14 cannot be assigned to it. Line 2 should declare the variable as double price = 3.14;.',
        da: 'En int gemmer kun heltal, så kommatallet 3.14 kan ikke tildeles den. Linje 2 skal deklarere variablen som double price = 3.14;.',
      },
    }),
    { ...b.categorise({
      slug: 'sort-types-by-value',
      section: 'Common types',
      prompt: {
        en: 'Sort these types by what you would use them to store: whole numbers, decimal numbers, or another kind of value.',
        da: 'Sortér typerne efter, hvad du ville bruge dem til at gemme: heltal, kommatal eller en anden slags værdi.',
      },
      categories: [
        { en: 'Whole numbers', da: 'Heltal' },
        { en: 'Decimal numbers', da: 'Kommatal' },
        { en: 'Neither whole nor decimal', da: 'Hverken heltal eller kommatal' },
      ],
      items: [
        [{ en: 'int', da: 'int' }, 0],
        [{ en: 'long', da: 'long' }, 0],
        [{ en: 'short', da: 'short' }, 0],
        [{ en: 'byte', da: 'byte' }, 0],
        [{ en: 'double', da: 'double' }, 1],
        [{ en: 'float', da: 'float' }, 1],
        [{ en: 'char', da: 'char' }, 2],
        [{ en: 'boolean', da: 'boolean' }, 2],
      ],
      explanation: {
        en: 'Use int, long, short and byte for whole numbers, and double or float for decimal numbers. Use char for one UTF-16 code unit and boolean for true or false. Java classifies char as an integral type even though its usual job is storing part of a string.',
        da: 'Brug int, long, short og byte til heltal og double eller float til kommatal. Brug char til én UTF-16-kodeenhed og boolean til true eller false. Java regner char som en heltalstype, selv om den normalt bruges til at gemme en del af en streng.',
      },
    }), retired: true },
    b.categorise({
      slug: 'sort-primitive-types',
      section: 'Common types',
      prompt: {
        en: 'Sort each primitive type by its classification in Java.',
        da: 'Inddel de primitive typer efter, hvordan Java klassificerer dem.',
      },
      categories: [
        { en: 'Integral type', da: 'Heltalstype' },
        { en: 'Floating-point type', da: 'Flydende kommatalstype' },
        { en: 'Boolean type', da: 'Boolesk type' },
      ],
      items: [
        [{ en: 'int', da: 'int' }, 0],
        [{ en: 'long', da: 'long' }, 0],
        [{ en: 'short', da: 'short' }, 0],
        [{ en: 'byte', da: 'byte' }, 0],
        [{ en: 'double', da: 'double' }, 1],
        [{ en: 'float', da: 'float' }, 1],
        [{ en: 'char', da: 'char' }, 0],
        [{ en: 'boolean', da: 'boolean' }, 2],
      ],
      explanation: {
        en: 'Java classifies char as an integral type. It stores one UTF-16 code unit as an unsigned 16-bit value. float and double are floating-point types, and boolean holds true or false.',
        da: 'Java klassificerer char som en heltalstype. Den gemmer én UTF-16-kodeenhed som en 16-bit-værdi uden fortegn. float og double er flydende kommatalstyper, og boolean gemmer true eller false.',
      },
    }),
    { ...b.matrix({
      slug: 'type-facts',
      section: 'Common types',
      prompt: {
        en: 'Is each statement about Java types true or false?',
        da: 'Er hvert udsagn om Java-typer sandt eller falsk?',
      },
      rows: [
        [{ en: 'long is a 64-bit integer.', da: 'long er et 64-bit heltal.' }, 0],
        [{ en: 'short is an 8-bit integer.', da: 'short er et 8-bit heltal.' }, 1],
        [{ en: 'byte is an 8-bit integer.', da: 'byte er et 8-bit heltal.' }, 0],
        [{ en: 'char holds exactly one character.', da: 'char gemmer præcis ét tegn.' }, 0],
        [{ en: 'A double can hold true or false.', da: 'En double kan gemme true eller false.' }, 1],
      ],
      explanation: {
        en: 'long is 64-bit, short is 16-bit and byte is 8-bit. More precisely, char holds one UTF-16 code unit: a letter such as A fits in one, but some Unicode characters need two. Only boolean holds true or false.',
        da: 'long er 64 bit, short er 16 bit, og byte er 8 bit. Mere præcist gemmer char én UTF-16-kodeenhed: et bogstav som A fylder én, men nogle Unicode-tegn kræver to. Kun boolean gemmer true eller false.',
      },
    }), retired: true },
    b.matrix({
      slug: 'primitive-type-facts',
      section: 'Common types',
      prompt: {
        en: 'Is each statement about Java primitive types true or false?',
        da: 'Er hvert udsagn om Javas primitive typer sandt eller falsk?',
      },
      rows: [
        [{ en: 'long is a 64-bit integer.', da: 'long er et 64-bit heltal.' }, 0],
        [{ en: 'short is an 8-bit integer.', da: 'short er et 8-bit heltal.' }, 1],
        [{ en: 'byte is an 8-bit integer.', da: 'byte er et 8-bit heltal.' }, 0],
        [{ en: 'A char holds one UTF-16 code unit.', da: 'En char gemmer én UTF-16-kodeenhed.' }, 0],
        [{ en: 'A double can hold true or false.', da: 'En double kan gemme true eller false.' }, 1],
      ],
      explanation: {
        en: 'long is 64-bit, short is 16-bit and byte is 8-bit. One char holds a single UTF-16 code unit. Some Unicode characters need two. Only boolean holds true or false.',
        da: 'long er 64 bit, short er 16 bit, og byte er 8 bit. En char gemmer én UTF-16-kodeenhed. Nogle Unicode-tegn kræver to. Kun boolean gemmer true eller false.',
      },
    }),
    b.typed({
      slug: 'declare-boolean-passed',
      section: 'Common types',
      prompt: {
        en: 'Declare a variable called passed with the explicit type boolean and initialize it to true. It must be possible to reassign it later.',
        da: 'Deklarér variablen passed med den eksplicitte type boolean og startværdien true. Den skal kunne tildeles en ny værdi senere.',
      },
      code: 'static void showResult() {\n{{answer}}\n    System.out.println(passed);\n}',
      expected: 'boolean passed = true;',
      codeCheck:
        'public class Main {\n    static void showResult() {\n        {{answer}}\n        if (passed != true) throw new AssertionError("not true");\n        passed = false;\n        if (passed) throw new AssertionError("not a variable");\n    }\n\n    public static void main(String[] args) {\n        showResult();\n    }\n}',
      explanation: {
        en: 'Write the type boolean, then the name passed and the initializer true. Java’s boolean literals are lowercase true and false.',
        da: 'Typen boolean efterfølges af navnet passed og værdien true. Javas boolean-literaler skrives med små bogstaver: true og false.',
      },
    }),

    // Scope and lifetime
    b.output({
      slug: 'two-blocks-accumulate',
      section: 'Scope and lifetime',
      code: 'int total = 0;\nif (true) {\n    int first = 2;\n    total += first;\n}\nif (true) {\n    int second = 3;\n    total += second;\n}\nSystem.out.println(total);',
      options: ['5', '0', '3', '2'],
      answer: 0,
      explanation: {
        en: 'first exists only inside the first block and second only inside the second, but each adds its value to total, which lives in the method block. So total ends at 2 + 3 = 5.',
        da: 'first findes kun i den første blok, og second kun i den anden, men hver af dem lægger sin værdi til total, som lever i metodeblokken. Derfor ender total på 2 + 3 = 5.',
      },
    }),
    b.bug({
      slug: 'block-variable-outside',
      section: 'Scope and lifetime',
      prompt: {
        en: 'The method should print the total, but it does not compile. Mark the line with the bug.',
        da: 'Metoden skal udskrive totalen, men den kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void showTotal() {\n    int total = 0;\n    if (true) {\n        int bonus = 5;\n        total += bonus;\n    }\n    System.out.println(bonus);\n}',
      line: 7,
      explanation: {
        en: 'bonus is only in scope inside the if block, so line 7 cannot read it. Print total instead: it was declared outside the block and is still in scope.',
        da: 'bonus kan kun bruges inde i if-blokken, så linje 7 kan ikke læse den. Udskriv i stedet total: den er deklareret uden for blokken og kan stadig bruges.',
      },
    }),
    b.matrix({
      slug: 'scope-statements',
      section: 'Scope and lifetime',
      prompt: {
        en: 'Is each statement about scope and lifetime true or false? The other method mentioned below is declared outside `main` and its local scope.',
        da: 'Er hvert udsagn om scope og levetid sandt eller falsk? Den anden metode nedenfor er erklæret uden for `main` og dens lokale scope.',
      },
      rows: [
        [{ en: 'A local variable can only be used inside the block where it is declared.', da: 'En lokal variabel kan kun bruges inde i den blok, hvor den er deklareret.' }, 0],
        [{ en: 'A local variable must be assigned before its value is read.', da: 'En lokal variabel skal tildeles en værdi, før dens værdi læses.' }, 0],
        [{ en: 'A variable declared inside an if block is still available after the block.', da: 'En variabel, der er deklareret inde i en if-blok, er stadig tilgængelig efter blokken.' }, 1],
        [{ en: 'A local variable in main can be read by another method.', da: 'En lokal variabel i main kan læses af en anden metode.' }, 1],
        [{ en: 'A field belongs to an object or a class rather than to a block.', da: 'Et felt tilhører et objekt eller en klasse og ikke en blok.' }, 0],
      ],
      explanation: {
        en: 'A local variable lives from its declaration to the end of its block and is invisible outside it, so another method cannot read it. Fields are the members that belong to objects or classes.',
        da: 'En lokal variabel kan bruges fra sin deklaration til slutningen af blokken. En metode uden for den blok kan ikke læse den. Felter tilhører derimod et objekt eller en klasse.',
      },
    }),
    b.single({
      slug: 'unassigned-local-read',
      section: 'Scope and lifetime',
      prompt: {
        en: 'What happens when this method is compiled and run?',
        da: 'Hvad sker der, når denne metode kompileres og køres?',
      },
      code: 'static void showCount() {\n    int count;\n    System.out.println(count);\n}',
      options: [
        { en: 'It does not compile, because count is read before it is assigned.', da: 'Den kan ikke kompilere, fordi count læses, før den er tildelt.' },
        { en: 'It prints 0, because an int starts at 0.', da: 'Den udskriver 0, fordi en int starter på 0.' },
        { en: 'It prints null.', da: 'Den udskriver null.' },
        { en: 'It prints whatever value happened to be in memory.', da: 'Den udskriver den værdi, der tilfældigvis lå i hukommelsen.' },
      ],
      answer: 0,
      explanation: {
        en: 'A local variable has no default value, so the compiler refuses to read count before an assignment. Fields get defaults, but count is local to the method.',
        da: 'En lokal variabel har ingen standardværdi, så compileren nægter at læse count før en tildeling. Felter får standardværdier, men count er lokal i metoden.',
      },
    }),
    retire(b.typed({
      slug: 'declare-bonus-in-block',
      section: 'Scope and lifetime',
      prompt: {
        en: 'Inside the if block, declare an int variable named bonus and give it the value 5. Write one statement.',
        da: 'Inde i if-blokken skal du deklarere en int-variabel med navnet bonus og give den værdien 5. Skriv én sætning.',
      },
      code: 'static void applyBonus() {\n    int total = 0;\n    if (true) {\n{{answer}}\n        total += bonus;\n    }\n    System.out.println(total);\n}',
      expected: 'int bonus = 5;',
      codeCheck:
        'public class Main {\n    static int applyBonus() {\n        int total = 0;\n        if (true) {\n            {{answer}}\n            total += bonus;\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        if (applyBonus() != 5) throw new AssertionError("bonus was not 5");\n        if (applyBonus() != 5) throw new AssertionError("second call");\n    }\n}',
      explanation: {
        en: 'The declaration belongs inside the block, where total can still see it; bonus itself disappears when the block ends. The statement int bonus = 5; both declares and initialises the variable.',
        da: 'Deklarationen hører til inde i blokken, hvor total stadig kan se den; bonus forsvinder selv, når blokken slutter. Sætningen int bonus = 5; deklarerer og initialiserer variablen på én gang.',
      },
    })),
    b.typed({
      slug: 'declare-bonus-in-block-forms',
      section: 'Scope and lifetime',
      prompt: {
        en: 'Inside the if block, declare an int variable named bonus and give it the value 5. Write one statement. A final variable and var are also accepted.',
        da: 'Inde i if-blokken skal du deklarere en int-variabel med navnet bonus og give den værdien 5. Skriv én sætning. En final variabel og var accepteres også.',
      },
      code: 'static void applyBonus() {\n    int total = 0;\n    if (true) {\n{{answer}}\n        total += bonus;\n    }\n    System.out.println(total);\n}',
      expected: 'int bonus = 5;',
      alternatives: ['final int bonus = 5;', 'var bonus = 5;'],
      codeCheck:
        'public class Main {\n    static int applyBonus() {\n        int total = 0;\n        if (true) {\n            {{answer}}\n            total += bonus;\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        if (applyBonus() != 5) throw new AssertionError("bonus was not 5");\n        if (applyBonus() != 5) throw new AssertionError("second call");\n    }\n}',
      explanation: {
        en: 'Inside the if block, the update can use both total and bonus. After the block, only total is in scope. The statement int bonus = 5; both declares and initialises the variable, and final int bonus = 5; and var bonus = 5; do the same.',
        da: 'Inde i if-blokken kan tildelingen bruge både total og bonus. Efter blokken er kun total inden for rækkevidde. Sætningen int bonus = 5; deklarerer og initialiserer variablen på én gang, og det gør final int bonus = 5; og var bonus = 5; også.',
      },
    }),
    b.annotate({
      slug: 'lifetimes-in-main',
      section: 'Scope and lifetime',
      prompt: {
        en: 'Label how each marked part of the code behaves.',
        da: 'Sæt den rigtige betegnelse på, hvordan hver markeret del af koden opfører sig.',
      },
      code: 'void main() {\n    int total = 0;\n\n    if (true) {\n        int bonus = 5;\n        total += bonus;\n    }\n\n    System.out.println(total);\n}',
      targets: [
        { text: 'int total = 0;', label: 'total' },
        { text: 'int bonus = 5;', label: 'bonus' },
        { text: 'total += bonus;', label: 'the update' },
      ],
      annotations: [
        { en: 'Lives until main ends', da: 'Lever, indtil main slutter' },
        { en: 'Lives only until the if block ends', da: 'Lever kun, indtil if-blokken slutter' },
        { en: 'Changes a variable from an outer block', da: 'Ændrer en variabel fra en ydre blok' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'total is declared in main’s block, so it lasts until main ends. bonus is declared inside the if block and disappears at its closing brace, but total += bonus; can still reach the outer total.',
        da: '`total` er deklareret i `main` og kan bruges, indtil metoden slutter. `bonus` kan kun bruges i `if`-blokken. Linjen `total += bonus;` kan bruge begge variabler, fordi den står inde i blokken.',
      },
    }),
    b.single({
      slug: 'field-vs-local',
      section: 'Scope and lifetime',
      prompt: {
        en: 'Which line declares a field rather than a local variable?',
        da: 'Hvilken linje deklarerer et felt og ikke en lokal variabel?',
      },
      code: 'class Counter {\n    int total = 0;\n\n    void add() {\n        int step = 1;\n        total += step;\n    }\n}',
      options: [
        { en: 'int total = 0;', da: 'int total = 0;' },
        { en: 'int step = 1;', da: 'int step = 1;' },
        { en: 'total += step;', da: 'total += step;' },
        { en: 'void add()', da: 'void add()' },
      ],
      answer: 0,
      explanation: {
        en: 'int total = 0; sits directly in the class body, so total is a field that belongs to the object. int step = 1; sits inside a method, so step is a local variable.',
        da: 'int total = 0; står direkte i klassekroppen, så total er et felt, der tilhører objektet. int step = 1; står inde i en metode, så step er en lokal variabel.',
      },
    }),
  ],
};
