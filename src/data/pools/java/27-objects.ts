import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.27-objects';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s10', 'pro1.s11']);

const S10 = ['pro1.s10'];
const S11 = ['pro1.s11'];

export const pool: NotePool = {
  noteId,
  questions: [
    // Classes and Objects
    b.output({
      slug: 'two-objects-own-fields',
      section: 'Classes and Objects',
      topics: S10,
      code: `class Circle {
    private double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    double getRadius() {
        return radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Circle a = new Circle(2.5);
        Circle b = new Circle(7.5);
        System.out.println(a.getRadius());
        System.out.println(b.getRadius());
    }
}`,
      options: ['2.5\n7.5', '7.5\n2.5', '2.5\n2.5', '0.0\n0.0'],
      answer: 0,
      explanation: {
        en: 'a and b are two separate Circle objects, and each object stores its own field values. The constructor runs twice with different values, so the second object does not touch the first.',
        da: 'a og b er to adskilte Circle-objekter, og hvert objekt gemmer sine egne feltværdier. Konstruktøren køres to gange med forskellige værdier, så det andet objekt påvirker ikke det første.',
      },
    }),
    b.match({
      slug: 'creation-parts',
      section: 'Classes and Objects',
      topics: S10,
      prompt: {
        en: 'A Circle class has the field shown, and an object is created with `Circle circle1 = new Circle();`. Match each fragment with its role.',
        da: 'En Circle-klasse har feltet, der er vist, og et objekt oprettes med `Circle circle1 = new Circle();`. Match hvert fragment med dets rolle.',
      },
      pairs: [
        [{ code: 'Circle' }, { en: 'The class: the type the object is created from', da: 'Klassen: den type, objektet oprettes fra' }],
        [{ code: 'circle1' }, { en: 'A reference variable that points to the object', da: 'En referencevariabel, der peger på objektet' }],
        [{ code: 'new Circle()' }, { en: 'Creates a new object of the class', da: 'Opretter et nyt objekt af klassen' }],
        [{ code: 'private double radius;' }, { en: 'A field that each Circle object gets its own copy of', da: 'Et felt, som hver Circle-instans får sin egen kopi af' }],
      ],
      explanation: {
        en: 'The class is the template, new creates an object from it, and the variable holds a reference to that object. Each object then carries its own values for the class fields.',
        da: 'Klassen er skabelonen, new opretter et objekt ud fra den, og variablen gemmer en reference til objektet. Hvert objekt har derefter egne værdier for klassens felter.',
      },
    }),

    // Fields (Instance Variables)
    b.output({
      slug: 'field-defaults',
      section: 'Fields (Instance Variables)',
      topics: S10,
      code: `class Item {
    private String name;
    private int stock;
    private double price;
    private boolean active;

    String describe() {
        return name + " " + stock + " " + price + " " + active;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Item().describe());
    }
}`,
      options: ['null 0 0.0 false', '0 0.0 false null', 'null 0 0.0 true', '"" 0 0.0 false'],
      answer: 0,
      explanation: {
        en: 'Fields automatically receive default values: 0 for int, 0.0 for double, false for boolean and null for reference types such as String.',
        da: 'Felter får automatisk standardværdier: 0 til int, 0.0 til double, false til boolean og null til referencetyper som String.',
      },
    }),
    b.match({
      slug: 'default-value-table',
      section: 'Fields (Instance Variables)',
      topics: S10,
      prompt: {
        en: 'A field is declared but never assigned. Match each type with the default value the field gets.',
        da: 'Et felt er erklæret, men tildeles aldrig en værdi. Match hver type med den standardværdi, feltet får.',
      },
      pairs: [
        [{ code: 'int' }, { en: 'Defaults to 0', da: 'Får som standard 0' }],
        [{ code: 'double' }, { en: 'Defaults to 0.0', da: 'Får som standard 0.0' }],
        [{ code: 'boolean' }, { en: 'Defaults to false', da: 'Får som standard false' }],
        [{ code: 'char' }, { en: "Defaults to the character '\\u0000'", da: "Får som standard tegnet '\\u0000'" }],
        [{ code: 'String' }, { en: 'Defaults to null', da: 'Får som standard null' }],
      ],
      explanation: {
        en: 'Numeric fields start at zero, boolean at false, char at the null character, and every reference type at null.',
        da: 'Numeriske felter starter på nul, boolean på false, char på nultegnet, og alle referencetyper på null.',
      },
    }),
    b.single({
      slug: 'two-items-independent',
      section: 'Fields (Instance Variables)',
      topics: S10,
      prompt: {
        en: '`Item` has an `int` instance field called `stock` that starts at its default value. What does `b.getStock()` return?',
        da: '`Item` har instansfeltet `stock` af typen `int`, som starter med sin standardværdi. Hvad returnerer `b.getStock()`?',
      },
      code: `Item a = new Item();
a.setStock(3);
Item b = new Item();`,
      options: [
        { en: '0 — each object has its own copy of the stock field', da: '0 — hvert objekt har sin egen kopi af feltet stock' },
        { en: '3 — the field is shared between the two objects', da: '3 — feltet deles mellem de to objekter' },
        { en: '3 — Java copies a\'s fields into b when b is created', da: '3 — Java kopierer a\'s felter over i b, når b oprettes' },
        { en: 'It does not compile, because stock was never assigned', da: 'Det kan ikke kompilere, fordi stock aldrig blev tildelt en værdi' },
      ],
      answer: 0,
      explanation: {
        en: 'Fields are instance variables: every object carries its own values. Changing a\'s stock does not affect b, which keeps the default 0.',
        da: 'Felter er instansvariabler: hvert objekt har sine egne værdier. Ændring af a\'s stock påvirker ikke b, som beholder standardværdien 0.',
      },
    }),

    // Static Fields (Class Variables)
    b.categorise({
      slug: 'static-or-instance',
      section: 'Static Fields (Class Variables)',
      topics: S11,
      prompt: {
        en: 'Sort each member into static (belongs to the class) or instance (belongs to each object).',
        da: 'Sortér hvert medlem som statisk (hører til klassen) eller instans (hører til hvert objekt).',
      },
      categories: [
        { en: 'Belongs to the class itself (static)', da: 'Hører til selve klassen (static)' },
        { en: 'Belongs to each object (instance)', da: 'Hører til hvert objekt (instans)' },
      ],
      items: [
        [{ en: 'private String name;', da: 'private String name;' }, 1],
        [{ en: 'private static int population;', da: 'private static int population;' }, 0],
        [{ en: 'public int getAge() { return age; }', da: 'public int getAge() { return age; }' }, 1],
        [{ en: 'public static int getPopulation() { return population; }', da: 'public static int getPopulation() { return population; }' }, 0],
        [{ en: 'public static final double PI = 3.14159;', da: 'public static final double PI = 3.14159;' }, 0],
        [{ en: 'private double radius;', da: 'private double radius;' }, 1],
      ],
      explanation: {
        en: 'Each object has its own value for an instance field and can call an instance method on itself. A `static` field is shared by the class, and a `static` method can be called without an object.',
        da: 'Hvert objekt har sin egen værdi for et instansfelt, og en instansmetode kaldes på et objekt. Et `static` felt deles af klassen, og en `static` metode kan kaldes uden et objekt.',
      },
    }),
    b.output({
      slug: 'population-counter',
      section: 'Static Fields (Class Variables)',
      topics: S11,
      code: `class Person {
    private String name;
    private static int population = 0;

    Person(String name) {
        this.name = name;
        population++;
    }

    static int getPopulation() {
        return population;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Person.getPopulation());
        new Person("Alice");
        new Person("Bob");
        System.out.println(Person.getPopulation());
    }
}`,
      options: ['0\n2', '2', '0\n1', '1\n2'],
      answer: 0,
      explanation: {
        en: 'population is a static field, so there is one shared copy for the whole class. Each constructor call adds 1, and the count is read through the class name.',
        da: 'population er et statisk felt, så der er kun én fælles kopi for hele klassen. Hvert konstruktørkald lægger 1 til, og tælleren læses gennem klassenavnet.',
      },
    }),
    b.single({
      slug: 'population-meaning',
      section: 'Static Fields (Class Variables)',
      topics: S11,
      prompt: {
        en: 'population is incremented every time a Person is constructed. The program has constructed 5 Person objects so far, but the program only keeps using 2 of them. What does Person.getPopulation() return?',
        da: 'population tæller 1 op, hver gang en Person konstrueres. Programmet har indtil videre konstrueret 5 Person-objekter, men bruger kun 2 af dem længere. Hvad returnerer Person.getPopulation()?',
      },
      options: [
        { en: '5 — the counter tracks objects created, not objects still in use', da: '5 — tælleren tæller oprettede objekter, ikke objekter, der stadig bruges' },
        { en: '2 — the counter tracks objects currently in use', da: '2 — tælleren tæller objekter, der aktuelt er i brug' },
        { en: 'It drops back down when an object stops being used', da: 'Den går ned igen, når et objekt ikke længere bruges' },
        { en: '3 — Java subtracts the objects that are no longer used', da: '3 — Java trækker de objekter fra, der ikke længere bruges' },
      ],
      answer: 0,
      explanation: {
        en: 'The counter only ever goes up in the constructor, so it tracks how many objects have been created — not how many exist right now.',
        da: 'Tælleren går kun op i konstruktøren, så den tæller, hvor mange objekter der er oprettet — ikke hvor mange, der findes lige nu.',
      },
    }),

    // `final` Fields and Immutability
    b.single({
      slug: 'final-list-reassign',
      section: '`final` Fields and Immutability',
      topics: S11,
      prompt: {
        en: 'names is declared as shown. Which line would not compile if added below?',
        da: 'names er erklæret som vist. Hvilken linje kan ikke kompilere, hvis den tilføjes nedenunder?',
      },
      code: `final ArrayList<String> names = new ArrayList<>();
names.add("Alice");
names.add("Bob");`,
      options: [
        { en: 'names = new ArrayList<>();', da: 'names = new ArrayList<>();' },
        { en: 'names.add("Charlie");', da: 'names.add("Charlie");' },
        { en: 'names.remove("Alice");', da: 'names.remove("Alice");' },
        { en: 'System.out.println(names.size());', da: 'System.out.println(names.size());' },
      ],
      answer: 0,
      explanation: {
        en: 'final stops the reference from being reassigned, so pointing names at a new list is a compile error. The list object itself is still mutable, so add, remove and size all work.',
        da: 'final forhindrer referencen i at blive tildelt en ny værdi, så at lade names pege på en ny liste giver kompileringsfejl. Listeobjektet selv er stadig mutabelt, så add, remove og size virker.',
      },
    }),
    b.output({
      slug: 'rectangle-with-width',
      section: '`final` Fields and Immutability',
      topics: S11,
      code: `class Rectangle {
    private final int width;
    private final int height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    Rectangle withWidth(int newWidth) {
        return new Rectangle(newWidth, height);
    }

    int getWidth() {
        return width;
    }

    int getHeight() {
        return height;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle original = new Rectangle(5, 10);
        Rectangle updated = original.withWidth(8);
        System.out.println(original.getWidth() + " " + updated.getWidth());
        System.out.println(original.getHeight() + " " + updated.getHeight());
    }
}`,
      options: ['5 8\n10 10', '8 8\n10 10', '5 8\n8 10', '5 5\n10 10'],
      answer: 0,
      explanation: {
        en: 'withWidth does not change the original; it returns a new Rectangle with the new width. The original keeps width 5 and both objects keep height 10.',
        da: 'withWidth ændrer ikke originalen; den returnerer et nyt Rectangle-objekt med den nye bredde. Originalen beholder bredden 5, og begge objekter beholder højden 10.',
      },
    }),
    b.single({
      slug: 'copy-constructor',
      section: '`final` Fields and Immutability',
      topics: S11,
      prompt: {
        en: 'Rectangle already has the constructor Rectangle(int, int). What does this second constructor do?',
        da: 'Rectangle har allerede konstruktøren Rectangle(int, int). Hvad gør denne anden konstruktør?',
      },
      code: `public Rectangle(Rectangle other) {
    this.width = other.width;
    this.height = other.height;
}`,
      options: [
        { en: 'It is a copy constructor: it builds a new Rectangle with the same values as other', da: 'Det er en kopi-konstruktør: den bygger et nyt Rectangle-objekt med samme værdier som other' },
        { en: 'It moves the values out of other, leaving it empty', da: 'Den flytter værdierne ud af other, så den bliver tom' },
        { en: 'It makes other and the new object the same object', da: 'Den gør other og det nye objekt til det samme objekt' },
        { en: 'It does not compile, because a class cannot have two constructors', da: 'Den kan ikke kompilere, for en klasse kan ikke have to konstruktører' },
      ],
      answer: 0,
      explanation: {
        en: 'This copy constructor copies the two `int` values from `other` into the new rectangle. The two objects are separate: changing one rectangle’s width or height does not change the other.',
        da: 'Denne kopikonstruktør kopierer de to `int`-værdier fra `other` til det nye rektangel. Objekterne er adskilte: En ændring af det ene rektangels bredde eller højde ændrer ikke det andet.',
      },
    }),
    { ...b.matrix({
      slug: 'final-facts',
      section: '`final` Fields and Immutability',
      topics: S11,
      prompt: {
        en: 'Is each statement about final true or false?',
        da: 'Er hvert udsagn om final sandt eller falsk?',
      },
      rows: [
        [{ en: 'A final field must be assigned exactly once, either when declared or in the constructor.', da: 'Et final-felt skal tildeles præcis én gang, enten ved erklæringen eller i konstruktøren.' }, 0],
        [{ en: 'Writing final on a field makes the whole object immutable.', da: 'At skrive final på et felt gør hele objektet uforanderligt.' }, 1],
        [{ en: 'Elements can still be added to an ArrayList that a final reference points to.', da: 'Der kan stadig tilføjes elementer til en ArrayList, som en final-reference peger på.' }, 0],
        [{ en: 'static final fields are often written in UPPER_SNAKE_CASE and used as shared constants.', da: 'static final-felter skrives ofte med STORE_BOGSTAVER og bruges som fælles konstanter.' }, 0],
        [{ en: 'A final field may be assigned in the constructor and updated again later by a setter.', da: 'Et final-felt kan tildeles i konstruktøren og senere opdateres af en setter.' }, 1],
      ],
      explanation: {
        en: 'final means the variable is assigned exactly once and never reassigned — it does not make the object immutable. A final ArrayList still accepts add(), while a true immutable class offers no mutating methods at all.',
        da: 'final betyder, at variablen tildeles præcis én gang og aldrig får en ny værdi — det gør ikke objektet uforanderligt. En final-ArrayList accepterer stadig add(), mens en ægte uforanderlig klasse slet ikke tilbyder muterende metoder.',
      },
    }), retired: true },
    b.matrix({
      slug: 'final-field-initialization-facts',
      section: '`final` Fields and Immutability',
      topics: S11,
      prompt: {
        en: 'Is each statement about final fields true or false?',
        da: 'Er hvert udsagn om final-felter sandt eller falsk?',
      },
      rows: [
        [{ en: 'An instance final field can receive its value in an instance initializer block.', da: 'Et final-instansfelt kan få sin værdi i en instansinitialiseringsblok.' }, 0],
        [{ en: 'Writing final on a field makes the whole object immutable.', da: 'At skrive final på et felt gør hele objektet uforanderligt.' }, 1],
        [{ en: 'You can add elements to a mutable ArrayList through a final reference.', da: 'Du kan tilføje elementer til en foranderlig ArrayList gennem en final-reference.' }, 0],
        [{ en: 'A final field may be assigned during construction and updated later by a setter.', da: 'Et final-felt kan få en værdi under oprettelsen og senere få en ny værdi via en setter.' }, 1],
      ],
      explanation: {
        en: 'An instance final field is assigned once during initialization or construction. A final reference cannot be assigned a new object, but the object it refers to may still be mutable.',
        da: 'Et final-instansfelt får sin værdi én gang under initialisering eller oprettelse. En final-reference kan ikke tildeles et nyt objekt, men det objekt, den refererer til, kan stadig ændres.',
      },
    }),

    // Constructors
    b.single({
      slug: 'default-constructor-gone',
      section: 'Constructors',
      topics: S11,
      prompt: {
        en: 'Person is declared as shown. Which statement is true?',
        da: 'Person er erklæret som vist. Hvilket udsagn passer?',
      },
      code: `public class Person {
    private String name;

    public Person(String name) {
        this.name = name;
    }
}`,
      options: [
        { en: 'new Person() does not compile, because declaring a constructor removes the automatic no-argument constructor', da: 'new Person() kan ikke kompilere, fordi når man selv erklærer en konstruktør, forsvinder den automatiske konstruktør uden parametre' },
        { en: 'new Person() compiles and leaves name as null', da: 'new Person() kan kompilere og efterlader name som null' },
        { en: 'new Person() compiles, because Java always adds a no-argument constructor', da: 'new Person() kan kompilere, fordi Java altid tilføjer en konstruktør uden parametre' },
        { en: 'new Person("Alice") does not compile, because the constructor takes no arguments', da: 'new Person("Alice") kan ikke kompilere, fordi konstruktøren ikke tager argumenter' },
      ],
      answer: 0,
      explanation: {
        en: 'Java only supplies a no-argument constructor when the class declares no constructors at all. Once Person(String name) exists, new Person() no longer matches any constructor.',
        da: 'Java giver kun en konstruktør uden parametre, når klassen slet ikke erklærer konstruktører. Så snart Person(String name) findes, matcher new Person() ingen konstruktør.',
      },
    }),
    b.output({
      slug: 'constructor-calculates',
      section: 'Constructors',
      topics: S11,
      code: `class Circle {
    private double radius;
    private double diameter;

    Circle(double radius) {
        this.radius = radius;
        this.diameter = radius * 2;
    }

    double getDiameter() {
        return diameter;
    }
}

public class Main {
    public static void main(String[] args) {
        Circle circle = new Circle(3);
        System.out.println(circle.getDiameter());
    }
}`,
      options: ['6.0', '6', '3.0', '0.0'],
      answer: 0,
      explanation: {
        en: 'Constructors initialise fields and may calculate them: diameter becomes radius * 2, which is 6.0 as a double.',
        da: 'Konstruktører initialiserer felter og kan også beregne dem: diameter bliver radius * 2, hvilket er 6.0 som double.',
      },
    }),

    // Constructor Overloading
    b.output({
      slug: 'person-constructors',
      section: 'Constructor Overloading',
      topics: S11,
      code: `class Person {
    private String name;
    private int age;

    Person() {
        this.name = "Unknown";
        this.age = 0;
    }

    Person(String name) {
        this.name = name;
        this.age = 0;
    }

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    String describe() {
        return name + " " + age;
    }
}

public class Main {
    public static void main(String[] args) {
        Person a = new Person();
        Person b = new Person("Alice");
        Person c = new Person("Bob", 30);
        System.out.println(a.describe());
        System.out.println(b.describe());
        System.out.println(c.describe());
    }
}`,
      options: ['Unknown 0\nAlice 0\nBob 30', 'Unknown 0\nAlice 0\nBob 0', 'null 0\nAlice 0\nBob 30', 'Unknown 0\nUnknown 0\nBob 30'],
      answer: 0,
      explanation: {
        en: 'Java picks the constructor whose parameter list matches the arguments: none, one String, or String plus int.',
        da: 'Java vælger den konstruktør, hvis parameterliste passer til argumenterne: ingen, én String, eller String plus int.',
      },
    }),
    b.single({
      slug: 'point-constructor-choice',
      section: 'Constructor Overloading',
      topics: S11,
      prompt: {
        en: 'Point has the two constructors shown. Which constructor does new Point(3, 4) use?',
        da: 'Point har de to konstruktører, der er vist. Hvilken konstruktør bruger new Point(3, 4)?',
      },
      code: `public class Point {
    private double x;
    private double y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public Point(double x, double y) {
        this.x = x;
        this.y = y;
    }
}`,
      options: [
        { en: 'Point(int, int) — the argument types match exactly', da: 'Point(int, int) — argumenttyperne passer præcist' },
        { en: 'Point(double, double) — the ints are widened to doubles first', da: 'Point(double, double) — int-værdierne udvides først til double' },
        { en: 'Neither — the call does not compile', da: 'Ingen af dem — kaldet kan ikke kompilere' },
        { en: 'Both run, one after the other', da: 'Begge køres, én efter den anden' },
      ],
      answer: 0,
      explanation: {
        en: 'Java chooses the constructor matching the supplied arguments and their compile-time types, and an exact match wins over widening the values to double.',
        da: 'Java vælger den konstruktør, der passer til argumenterne og deres typer ved kompilering, og et præcist match vinder over at udvide værdierne til double.',
      },
    }),

    // Constructor Chaining — `this()`
    b.output({
      slug: 'chain-output',
      section: 'Constructor Chaining — `this()`',
      topics: S11,
      code: `class Person {
    private String name;
    private int age;

    Person() {
        this("Anonymous", 1);
    }

    Person(String name) {
        this(name, 18);
    }

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    String describe() {
        return name + " " + age;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Person().describe());
        System.out.println(new Person("Bob").describe());
    }
}`,
      options: ['Anonymous 1\nBob 18', 'Anonymous 0\nBob 0', 'Anonymous 18\nBob 18', 'null 0\nBob 18'],
      answer: 0,
      explanation: {
        en: 'this(...) calls another constructor in the same class, so Person() delegates to Person("Anonymous", 1) and Person(String) delegates to Person(name, 18). Only the last constructor assigns the fields.',
        da: 'this(...) kalder en anden konstruktør i samme klasse, så Person() delegerer til Person("Anonymous", 1), og Person(String) delegerer til Person(name, 18). Kun den sidste konstruktør tildeler felterne.',
      },
    }),
    b.tokens({
      slug: 'chain-keyword',
      section: 'Constructor Chaining — `this()`',
      topics: S11,
      prompt: {
        en: 'Complete the constructor so it delegates to the two-argument constructor of the same class.',
        da: 'Udfyld konstruktøren, så den delegerer til klassens konstruktør med to parametre.',
      },
      code: `public Person(String name) {
    {{call}}(name, 0);
}`,
      tokens: ['this', 'super', 'new', 'Person'],
      answers: { call: 0 },
      explanation: {
        en: 'this(name, 0) calls another constructor in the same class. super(name, 0) would call a superclass constructor instead.',
        da: 'this(name, 0) kalder en anden konstruktør i samme klasse. super(name, 0) ville i stedet kalde en konstruktør i superklassen.',
      },
    }),
    b.single({
      slug: 'this-vs-this-call',
      section: 'Constructor Chaining — `this()`',
      topics: S11,
      prompt: {
        en: 'What do `this("Unknown", 0);` and `this.name = name;` do in this class?',
        da: 'Hvad gør `this("Unknown", 0);` og `this.name = name;` i denne klasse?',
      },
      code: `public class Person {
    private String name;
    private int age;

    public Person() {
        this("Unknown", 0);
    }

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}`,
      options: [
        { en: 'this("Unknown", 0) calls the other constructor in the same class; this.name = name assigns the parameter to the current object\'s field', da: 'this("Unknown", 0) kalder den anden konstruktør i samme klasse; this.name = name tildeler parameteren til det aktuelle objekts felt' },
        { en: 'this("Unknown", 0) creates a new Person object; this.name = name calls a setter method', da: 'this("Unknown", 0) opretter et nyt Person-objekt; this.name = name kalder en setter-metode' },
        { en: 'this("Unknown", 0) assigns the fields directly; this.name = name calls a method named name', da: 'this("Unknown", 0) tildeler felterne direkte; this.name = name kalder en metode med navnet name' },
        { en: 'Both are constructor calls; the second one calls Person(String)', da: 'Begge er konstruktørkald; det andet kalder Person(String)' },
      ],
      answer: 0,
      explanation: {
        en: 'this with parentheses, this(...), is a constructor call; this without parentheses followed by a field name refers to a field of the current object.',
        da: 'this med parenteser, this(...), er et konstruktørkald; this uden parenteser efterfulgt af et feltnavn refererer til et felt i det aktuelle objekt.',
      },
    }),

    // Methods (Instance Methods)
    b.output({
      slug: 'counter-methods',
      section: 'Methods (Instance Methods)',
      topics: S10,
      code: `class Counter {
    private int count;

    void increment() {
        count = count + 1;
    }

    int getCount() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter counter = new Counter();
        counter.increment();
        counter.increment();
        counter.increment();
        System.out.println(counter.getCount());
    }
}`,
      options: ['3', '0', '1', '6'],
      answer: 0,
      explanation: {
        en: 'Each call to increment() runs on the same object and adds 1 to its count field, so after three calls the field holds 3.',
        da: 'Hvert kald til increment() køres på det samme objekt og lægger 1 til dets count-felt, så efter tre kald indeholder feltet 3.',
      },
    }),
    b.single({
      slug: 'why-no-parameters',
      section: 'Methods (Instance Methods)',
      topics: S10,
      prompt: {
        en: 'Circle is declared as shown. Why can getArea() compute an area without taking any parameters?',
        da: 'Circle er erklæret som vist. Hvorfor kan getArea() beregne et areal uden at tage parametre?',
      },
      code: `public class Circle {
    private double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    public double getArea() {
        return Math.PI * radius * radius;
    }
}`,
      options: [
        { en: 'It reads the object\'s own radius field', da: 'Den læser objektets eget radius-felt' },
        { en: 'Math.PI supplies the missing value', da: 'Math.PI leverer den manglende værdi' },
        { en: 'getArea() is static, so it can see all data', da: 'getArea() er statisk, så den kan se alle data' },
        { en: 'radius is a local variable that survives between calls', da: 'radius er en lokal variabel, der overlever mellem kald' },
      ],
      answer: 0,
      explanation: {
        en: 'Instance methods operate on the object they are called on and can use its fields directly, so the radius is already available inside getArea().',
        da: 'Instansmetoder arbejder på det objekt, de kaldes på, og kan bruge dets felter direkte, så radius er allerede tilgængelig inde i getArea().',
      },
    }),

    // Method Overloading
    b.output({
      slug: 'add-overloads',
      section: 'Method Overloading',
      topics: S10,
      code: `class MathUtil {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}

public class Main {
    public static void main(String[] args) {
        MathUtil math = new MathUtil();
        System.out.println(math.add(2, 3));
        System.out.println(math.add(2.0, 3.5));
        System.out.println(math.add(1, 2, 3));
    }
}`,
      options: ['5\n5.5\n6', '5.0\n5.5\n6.0', '5\n5.5\n6.0', '5 5.5 6'],
      answer: 0,
      explanation: {
        en: 'Each call picks the overload that matches the argument types: (int, int), (double, double) or three ints. Overloading is resolved at compile time.',
        da: 'Hvert kald vælger den overload, der passer til argumenttyperne: (int, int), (double, double) eller tre int-værdier. Overloading udpeges ved kompilering.',
      },
    }),
    b.single({
      slug: 'return-type-not-enough',
      section: 'Method Overloading',
      topics: S10,
      prompt: {
        en: 'Converter does not compile. Why?',
        da: 'Converter kan ikke kompilere. Hvorfor?',
      },
      code: `class Converter {
    int calculate(int a) {
        return a * 2;
    }

    double calculate(int a) {
        return a * 2.0;
    }
}`,
      options: [
        { en: 'The two methods have the same parameter list; a different return type alone cannot overload', da: 'De to metoder har samme parameterliste; en anden returtype alene kan ikke give overload' },
        { en: 'The return types must both be int', da: 'Returtyperne skal begge være int' },
        { en: 'calculate is a reserved name in Java', da: 'calculate er et reserveret navn i Java' },
        { en: 'The second method must be static', da: 'Den anden metode skal være statisk' },
      ],
      answer: 0,
      explanation: {
        en: 'Overloads must differ in their parameter lists — number, types or order. Return types do not count, because a call like calculate(5) could not be told apart.',
        da: 'Overloads skal adskille sig i parameterlisterne — antal, typer eller rækkefølge. Returtyper tæller ikke, for et kald som calculate(5) kunne ikke adskilles.',
      },
    }),
    b.matrix({
      slug: 'overloading-vs-overriding',
      section: 'Method Overloading',
      topics: S10,
      prompt: {
        en: 'Is each statement about overloading and overriding true or false?',
        da: 'Er hvert udsagn om overloading og overriding sandt eller falsk?',
      },
      rows: [
        [{ en: 'Overloading means several methods with the same name but different parameter lists.', da: 'Overloading betyder flere metoder med samme navn, men forskellige parameterlister.' }, 0],
        [{ en: 'Java chooses between overloaded methods when the program runs.', da: 'Java vælger mellem overloadede metoder, når programmet kører.' }, 1],
        [{ en: 'Overriding happens when a subclass provides a method with the same signature as an inherited one.', da: 'Overriding sker, når en subklasse laver en metode med samme signatur som en nedarvet metode.' }, 0],
        [{ en: 'Two methods that differ only in return type form a valid overload.', da: 'To metoder, der kun adskiller sig i returtype, er en gyldig overload.' }, 1],
        [{ en: 'Overriding is chosen at run time; overloading at compile time.', da: 'Overriding vælges ved kørsel; overloading ved kompilering.' }, 0],
      ],
      explanation: {
        en: 'Overloading offers several ways to call one operation and is picked from the argument types at compile time. Overriding replaces inherited behaviour and is picked from the actual object at run time.',
        da: 'Overloading tilbyder flere måder at kalde én operation på og udpeges ud fra argumenttyperne ved kompilering. Overriding erstatter nedarvet adfærd og udpeges ud fra det faktiske objekt ved kørsel.',
      },
    }),
    b.multi({
      slug: 'greet-overloads',
      section: 'Method Overloading',
      topics: S10,
      prompt: {
        en: 'A class already has `void greet(String greeting)`. Which of these can be added to the same class as a valid overload? Select all that apply.',
        da: 'En klasse har allerede metoden void greet(String greeting). Hvilke af disse kan tilføjes i samme klasse som en gyldig overload? Vælg alle, der passer.',
      },
      options: [
        { en: 'void greet()', da: 'void greet()' },
        { en: 'int greet(String greeting)', da: 'int greet(String greeting)' },
        { en: 'void greet(int times)', da: 'void greet(int times)' },
        { en: 'void greet(String word)', da: 'void greet(String word)' },
        { en: 'void greet(String greeting, int times)', da: 'void greet(String greeting, int times)' },
      ],
      answers: [0, 2, 4],
      explanation: {
        en: 'Number, types and order of the parameters may differ. Only changing the return type, or only renaming a parameter, gives the same parameter list and does not compile.',
        da: 'Antal, typer og rækkefølge af parametrene må gerne afvige. Kun at ændre returtypen, eller kun at omdøbe en parameter, giver samme parameterliste og kan ikke kompilere.',
      },
    }),

    // Static Methods
    b.single({
      slug: 'static-cannot-reach-field',
      section: 'Static Methods',
      topics: S11,
      prompt: {
        en: 'Calculator does not compile. Why?',
        da: 'Calculator kan ikke kompilere. Hvorfor?',
      },
      code: `class Calculator {
    private int memory;

    void storeInMemory(int value) {
        this.memory = value;
    }

    static int doubleMemory() {
        return memory * 2;
    }
}`,
      options: [
        { en: 'doubleMemory() is static and cannot directly access the instance field memory', da: 'doubleMemory() er statisk og kan ikke direkte tilgå instansfeltet memory' },
        { en: 'memory is private and cannot be read by any method', da: 'memory er privat og kan ikke læses af nogen metode' },
        { en: 'The return type must be void for a calculation like this', da: 'Returtypen skal være void for en beregning som denne' },
        { en: 'Java cannot decide whether memory is an int or a double', da: 'Java kan ikke afgøre, om memory er en int eller en double' },
      ],
      answer: 0,
      explanation: {
        en: 'Static methods belong to the class and run without any object, so there is no memory field to read. An instance method like storeInMemory() can use the field, because it runs on an object.',
        da: 'Statiske metoder hører til klassen og køres uden et objekt, så der er intet memory-felt at læse. En instansmetode som storeInMemory() kan bruge feltet, fordi den køres på et objekt.',
      },
    }),
    b.match({
      slug: 'static-method-results',
      section: 'Static Methods',
      topics: S11,
      prompt: {
        en: 'Match each static method call with its result.',
        da: 'Match hvert statiske metodekald med sit resultat.',
      },
      pairs: [
        [{ code: 'Math.sqrt(16.0)' }, { en: 'The double 4.0', da: 'Kommatallet 4.0' }],
        [{ code: 'Math.max(10, 20)' }, { en: 'The int 20', da: 'Heltallet 20' }],
        [{ code: 'String.valueOf(42)' }, { en: 'The String "42"', da: 'Strengen "42"' }],
        [{ code: 'String.join("-", "a", "b", "c")' }, { en: 'The String "a-b-c"', da: 'Strengen "a-b-c"' }],
      ],
      explanation: {
        en: 'These utility methods do not depend on an object, so they are static and called on the class name: Math, String or Arrays.',
        da: 'Disse hjælpemetoder afhænger ikke af et objekt, så de er statiske og kaldes på klassenavnet: Math, String eller Arrays.',
      },
    }),
    b.output({
      slug: 'calculator-static-instance',
      section: 'Static Methods',
      topics: S11,
      code: `class Calculator {
    private int memory;

    void storeInMemory(int value) {
        memory = value;
    }

    int getMemory() {
        return memory;
    }

    static int add(int a, int b) {
        return a + b;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Calculator.add(10, 20));
        Calculator calculator = new Calculator();
        calculator.storeInMemory(100);
        System.out.println(calculator.getMemory());
    }
}`,
      options: ['30\n100', '100\n30', '0\n100', '30\n0'],
      answer: 0,
      explanation: {
        en: 'add() is static and called on the class name; storeInMemory() and getMemory() are instance methods and need an object. The two styles sit side by side in the same class.',
        da: 'add() er statisk og kaldes på klassenavnet; storeInMemory() og getMemory() er instansmetoder og kræver et objekt. De to stilarter ligger side om side i samme klasse.',
      },
    }),
    b.matrix({
      slug: 'static-method-facts',
      section: 'Static Methods',
      topics: S11,
      prompt: {
        en: 'Is each statement about static and instance methods true or false?',
        da: 'Er hvert udsagn om statiske og instansmetoder sandt eller falsk?',
      },
      rows: [
        [{ en: 'A static method can be called without creating an object.', da: 'En statisk metode kan kaldes uden at oprette et objekt.' }, 0],
        [{ en: 'A static method can use this.', da: 'En statisk metode kan bruge this.' }, 1],
        [{ en: 'A static method can read an instance field through an explicit object reference.', da: 'En statisk metode kan læse et instansfelt via en eksplicit objektreference.' }, 0],
        [{ en: 'An instance method can access the object\'s fields directly.', da: 'En instansmetode kan tilgå objektets felter direkte.' }, 0],
        [{ en: 'A static method belongs to an individual object.', da: 'En statisk metode hører til et enkelt objekt.' }, 1],
      ],
      explanation: {
        en: 'Static methods are called on the class and have no this. They can still work on objects handed to them through parameters, while instance methods run on an object and see its fields directly.',
        da: 'Statiske metoder kaldes på klassen og har ingen this. De kan stadig arbejde på objekter, der gives dem via parametre, mens instansmetoder køres på et objekt og ser dets felter direkte.',
      },
    }),

    // `this`
    b.match({
      slug: 'this-roles',
      section: '`this`',
      topics: S11,
      prompt: {
        en: 'Match each fragment with what it is or does inside a Person constructor.',
        da: 'Match hvert fragment med, hvad det er eller gør inde i en Person-konstruktør.',
      },
      pairs: [
        [{ code: 'this.name = name;' }, { en: 'Assigns the parameter to the current object\'s field', da: 'Tildeler parameteren til det aktuelle objekts felt' }],
        [{ code: 'this(name, 0);' }, { en: 'Calls another constructor in the same class', da: 'Kalder en anden konstruktør i samme klasse' }],
        [{ code: 'this' }, { en: 'Refers to the current object instance', da: 'Refererer til den aktuelle objektinstans' }],
        [{ code: 'name' }, { en: 'The parameter (or local variable) with the same name', da: 'Parameteren (eller den lokale variabel) med samme navn' }],
      ],
      explanation: {
        en: 'this alone is the current object; this.field touches a field on it; this(...) is a constructor call. A bare name always resolves from the most local scope first.',
        da: 'this alene er det aktuelle objekt; this.field rører et felt på det; this(...) er et konstruktørkald. Et navn slås altid op i det mest lokale scope først.',
      },
    }),
    b.single({
      slug: 'this-in-static',
      section: '`this`',
      topics: S11,
      prompt: {
        en: 'Game does not compile. Why?',
        da: 'Game kan ikke kompilere. Hvorfor?',
      },
      code: `class Game {
    private int score;

    static void reset() {
        this.score = 0;
    }
}`,
      options: [
        { en: 'reset() is static, so this cannot be used', da: 'reset() er statisk, så this kan ikke bruges' },
        { en: 'score is private', da: 'score er privat' },
        { en: 'Static methods cannot assign to fields at all', da: 'Statiske metoder kan slet ikke tildele felter værdier' },
        { en: 'this must be written as Game.this here', da: 'this skal skrives som Game.this her' },
      ],
      answer: 0,
      explanation: {
        en: 'this refers to the current object, but a static method belongs to the class and has no current object. It could only reach score through an explicit object reference.',
        da: 'this refererer til det aktuelle objekt, men en statisk metode hører til klassen og har intet aktuelt objekt. Den kunne kun nå score via en eksplicit objektreference.',
      },
    }),

    // Shadowing
    b.output({
      slug: 'shadow-silent-null',
      section: 'Shadowing',
      topics: S11,
      code: `class Person {
    private String name;

    Person(String name) {
        name = name;
    }

    String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        Person person = new Person("Alice");
        System.out.println(person.getName());
    }
}`,
      options: ['null', 'Alice', '"Alice"', 'Person@1a2b3c4d'],
      answer: 0,
      explanation: {
        en: 'In the constructor, name = name assigns the parameter to itself: the local name shadows the field. The field keeps its default null, and the bug is silent because the code compiles.',
        da: 'I konstruktøren tildeler name = name parameteren til sig selv: det lokale navn skygger for feltet. Feltet beholder sin standardværdi null, og fejlen er stille, fordi koden kompilerer.',
      },
    }),
    b.bug({
      slug: 'setter-shadow-bug',
      section: 'Shadowing',
      topics: S11,
      prompt: {
        en: 'After person.setAge(25) the call person.getAge() still returns 0. Mark the line with the bug.',
        da: 'Efter person.setAge(25) returnerer person.getAge() stadig 0. Markér linjen med fejlen.',
      },
      code: `class Person {
    private int age;

    void setAge(int age) {
        age = age;
    }

    int getAge() {
        return age;
    }
}`,
      line: 5,
      explanation: {
        en: 'In age = age; both names refer to the parameter, because the local name shadows the field. The field is never touched; write this.age = age; or rename the parameter.',
        da: 'I age = age; refererer begge navne til parameteren, fordi det lokale navn skygger for feltet. Feltet bliver aldrig ændret; skriv this.age = age; eller giv parameteren et andet navn.',
      },
    }),
    b.annotate({
      slug: 'shadow-parts',
      section: 'Shadowing',
      topics: S11,
      prompt: {
        en: 'Label the two marked names in the constructor.',
        da: 'Sæt den rigtige forklaring på de to markerede navne i konstruktøren.',
      },
      code: `public Person(String name) {
    this.name = name;
}`,
      targets: [
        { text: 'this.name', label: 'this.name' },
        { text: 'name', label: 'the parameter' },
      ],
      annotations: [
        { en: 'The field of the current object', da: 'Det aktuelle objekts felt' },
        { en: 'The constructor parameter', da: 'Konstruktørens parameter' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'this.name forces the field, while the bare name resolves to the parameter. Without this., the assignment would store the parameter in itself.',
        da: 'this.name tvinger feltet frem, mens det bare navn slås op som parameteren. Uden this. ville tildelingen gemme parameteren i sig selv.',
      },
    }),

    // Inheritance from `Object`
    b.multi({
      slug: 'inherited-methods',
      section: 'Inheritance from `Object`',
      topics: S10,
      prompt: {
        en: 'Every Java class inherits from java.lang.Object. Which methods does every object therefore have? Select all that apply.',
        da: 'Alle Java-klasser arver fra java.lang.Object. Hvilke metoder har ethvert objekt derfor? Vælg alle, der passer.',
      },
      options: [
        { en: 'toString()', da: 'toString()' },
        { en: 'equals()', da: 'equals()' },
        { en: 'hashCode()', da: 'hashCode()' },
        { en: 'length()', da: 'length()' },
        { en: 'sort()', da: 'sort()' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'toString(), equals() and hashCode() come from Object and are therefore available on every object. String has a length() method, arrays have a length field, and sort() belongs to Arrays.',
        da: 'toString(), equals() og hashCode() kommer fra Object og findes derfor på ethvert objekt. String har metoden length(), arrays har feltet length, og sort() hører til Arrays.',
      },
    }),
    b.single({
      slug: 'everything-inherits-object',
      section: 'Inheritance from `Object`',
      topics: S10,
      prompt: {
        en: 'Which statement about inheritance in Java is true?',
        da: 'Hvilket udsagn om arv i Java passer?',
      },
      options: [
        { en: 'Every class except Object itself inherits from java.lang.Object', da: 'Alle klasser undtagen Object selv arver fra java.lang.Object' },
        { en: 'Only classes written with the extends keyword inherit from Object', da: 'Kun klasser, der skrives med nøgleordet extends, arver fra Object' },
        { en: 'Primitive types also inherit from Object', da: 'Også primitive typer arver fra Object' },
        { en: 'Classes inherit from Object only if they override toString()', da: 'Klasser arver kun fra Object, hvis de tilsidesætter toString()' },
      ],
      answer: 0,
      explanation: {
        en: 'java.lang.Object sits at the top of the hierarchy, so every class — with or without extends — receives its methods such as toString(), equals() and hashCode(). Primitive types are not objects and have no methods.',
        da: 'java.lang.Object ligger øverst i hierarkiet, så alle klasser — med eller uden extends — arver dets metoder som toString(), equals() og hashCode(). Primitive typer er ikke objekter og har ingen metoder.',
      },
    }),
    b.match({
      slug: 'object-method-purposes',
      section: 'Inheritance from `Object`',
      topics: S10,
      prompt: {
        en: 'Match each method inherited from Object with its purpose.',
        da: 'Match hver metode, der arves fra Object, med dens formål.',
      },
      pairs: [
        [{ code: 'toString()' }, { en: 'Returns a String representation of the object', da: 'Returnerer en String-gengivelse af objektet' }],
        [{ code: 'equals()' }, { en: 'Compares objects for equality', da: 'Sammenligner objekter for lighed' }],
        [{ code: 'hashCode()' }, { en: 'Returns an integer hash code', da: 'Returnerer en heltals-hashkode' }],
      ],
      explanation: {
        en: 'These are the three key methods every class inherits from Object: a text form, a comparison and an integer hash used by hash-based collections.',
        da: 'Det er de tre nøglemetoder, enhver klasse arver fra Object: en tekstform, en sammenligning og en heltals-hashkode, der bruges af hash-baserede samlinger.',
      },
    }),

    // `toString()`
    b.output({
      slug: 'overridden-tostring',
      section: '`toString()`',
      topics: S10,
      code: `class Person {
    private String name;
    private int age;

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return "Person[name=" + name + ", age=" + age + "]";
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Person("Alice", 30));
    }
}`,
      options: ['Person[name=Alice, age=30]', 'Person@1a2b3c4d', 'Alice, 30', 'Person[name=Alice]'],
      answer: 0,
      explanation: {
        en: 'println automatically uses the object\'s toString(). The override returns the readable form, so that is what is printed.',
        da: 'println bruger automatisk objektets toString(). Tilsidesættelsen returnerer den læselige form, så det er det, der udskrives.',
      },
    }),
    b.single({
      slug: 'default-tostring',
      section: '`toString()`',
      topics: S10,
      prompt: {
        en: 'Person does not override toString(). What does System.out.println(person) print for a new Person("Alice", 30)?',
        da: 'Person tilsidesætter ikke toString(). Hvad udskriver System.out.println(person) for en ny Person("Alice", 30)?',
      },
      code: `public class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}`,
      options: [
        { en: 'Something like Person@1a2b3c4d — Java automatically calls the default toString()', da: 'Noget i stil med Person@1a2b3c4d — Java kalder automatisk standard-toString()' },
        { en: 'The field values, like Alice 30', da: 'Feltværdierne, som Alice 30' },
        { en: 'Only the class name: Person', da: 'Kun klassenavnet: Person' },
        { en: 'Nothing — printing an object without toString() is a run-time error', da: 'Intet — at udskrive et objekt uden toString() er en kørselsfejl' },
      ],
      answer: 0,
      explanation: {
        en: 'Printing this `Person` uses the inherited `Object.toString()`. It shows the class name, `@`, and the hash code in hexadecimal. To show the field values, override `toString()`.',
        da: 'Når dette `Person`-objekt udskrives, bruges den nedarvede `Object.toString()`. Den viser klassenavnet, `@` og hashkoden i hexadecimal form. Tilsidesæt `toString()` for at vise feltværdierne.',
      },
    }),

    // Comparing Objects
    b.output({
      slug: 'reference-equality',
      section: 'Comparing Objects',
      topics: S10,
      code: `class Person {
    private String name;

    Person(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Person p1 = new Person("Alice");
        Person p2 = new Person("Alice");
        Person p3 = p1;
        System.out.println(p1 == p2);
        System.out.println(p1 == p3);
    }
}`,
      options: ['false\ntrue', 'true\nfalse', 'true\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: '== compares references. p1 and p2 are two different objects, but p3 was assigned p1, so both variables point to the same object.',
        da: '== sammenligner referencer. p1 og p2 er to forskellige objekter, men p3 blev tildelt p1, så begge variabler peger på det samme objekt.',
      },
    }),
    b.single({
      slug: 'default-equals-like-eqeq',
      section: 'Comparing Objects',
      topics: S10,
      prompt: {
        en: 'Person does not override equals(). What does p1.equals(p2) return for the two objects shown, and why?',
        da: 'Person tilsidesætter ikke equals(). Hvad returnerer p1.equals(p2) for de to viste objekter, og hvorfor?',
      },
      code: `Person p1 = new Person("Alice", 25);
Person p2 = new Person("Alice", 25);`,
      options: [
        { en: 'false — the default equals() inherited from Object behaves like == and compares references', da: 'false — equals()-metoden arvet fra Object opfører sig som == og sammenligner referencer' },
        { en: 'true — equals() compares the field values', da: 'true — equals() sammenligner feltværdierne' },
        { en: 'true — equals() always compares the contents of two objects', da: 'true — equals() sammenligner altid indholdet af to objekter' },
        { en: 'false — equals() only works on String objects', da: 'false — equals() virker kun på String-objekter' },
      ],
      answer: 0,
      explanation: {
        en: 'Without an override, equals() is the Object implementation: same reference or not. String and other library classes override it to compare contents; your own classes must do that themselves.',
        da: 'Uden en tilsidesættelse er equals() Object-implementeringen: samme reference eller ej. String og andre biblioteksklasser tilsidesætter den, så indholdet sammenlignes; egne klasser skal selv gøre det.',
      },
    }),
    b.single({
      slug: 'string-equals-vs-eqeq',
      section: 'Comparing Objects',
      topics: S10,
      prompt: {
        en: 'a and b are two separately created String objects with the same characters. Which statement is true?',
        da: 'a og b er to separat oprettede String-objekter med samme tegn. Hvilket udsagn passer?',
      },
      code: `String a = new String("Hello");
String b = new String("Hello");`,
      options: [
        { en: 'a.equals(b) is true, but a == b is false', da: 'a.equals(b) er true, men a == b er false' },
        { en: 'Both a == b and a.equals(b) are true', da: 'Både a == b og a.equals(b) er true' },
        { en: 'a == b is true, but a.equals(b) is false', da: 'a == b er true, men a.equals(b) er false' },
        { en: 'Both a == b and a.equals(b) are false', da: 'Både a == b og a.equals(b) er false' },
      ],
      answer: 0,
      explanation: {
        en: '== checks whether the references point to the same object, and two new String objects do not. String overrides equals() to compare contents, so the texts count as equal.',
        da: '== tjekker, om referencerne peger på det samme objekt, og to nye String-objekter gør de ikke. String tilsidesætter equals(), så indholdet sammenlignes, og teksterne tæller som ens.',
      },
    }),
    b.match({
      slug: 'equals-parts',
      section: 'Comparing Objects',
      topics: S10,
      prompt: {
        en: 'Match each part of the equals() implementation with its job.',
        da: 'Match hver del af equals()-implementeringen med dens opgave.',
      },
      pairs: [
        [{ code: 'if (this == obj) {\n    return true;\n}' }, { en: 'Equal when both sides are the same object — no more checks needed', da: 'Ens, når begge sider er det samme objekt — ingen flere tjek' }],
        [{ code: 'if (obj == null || getClass() != obj.getClass()) {\n    return false;\n}' }, { en: 'Not equal when obj is null or of another class', da: 'Ikke ens, når obj er null eller af en anden klasse' }],
        [{ code: 'Person other = (Person) obj;' }, { en: 'Cast, so the fields can be compared', da: 'Typekonvertering, så felterne kan sammenlignes' }],
        [{ code: 'Objects.equals(name, other.name)' }, { en: 'Field comparison that is safe even when a field is null', da: 'Feltsammenligning, der er sikker, selv når et felt er null' }],
      ],
      explanation: {
        en: 'The guard steps handle the obvious cases, the cast gives access to the Person fields, and Objects.equals() compares fields without crashing on null.',
        da: 'Vagterne håndterer de oplagte tilfælde, typekonverteringen giver adgang til Person-felterne, og Objects.equals() sammenligner felter uden at gå ned på null.',
      },
    }),

    // `hashCode()`
    retire(b.matrix({
      slug: 'hash-facts',
      section: '`hashCode()`',
      topics: S10,
      prompt: {
        en: 'Is each statement about hashCode() true or false?',
        da: 'Er hvert udsagn om hashCode() sandt eller falsk?',
      },
      rows: [
        [{ en: 'Equal objects must have equal hash codes.', da: 'Ens objekter skal have ens hashkoder.' }, 0],
        [{ en: 'Two different objects may have the same hash code.', da: 'To forskellige objekter kan have samme hashkode.' }, 0],
        [{ en: 'Every object must have a unique hash code.', da: 'Hvert objekt skal have en unik hashkode.' }, 1],
        [{ en: 'If a class overrides equals(), it must also override hashCode().', da: 'Hvis en klasse tilsidesætter equals(), skal den også tilsidesætte hashCode().' }, 0],
        [{ en: 'equals() and hashCode() should use the same fields.', da: 'equals() og hashCode() bør bruge de samme felter.' }, 0],
      ],
      explanation: {
        en: 'Equal objects must hash the same, but two different objects may collide — that is a hash collision. hashCode() must therefore be built from the same fields as equals().',
        da: 'Ens objekter skal have samme hashkode, men to forskellige objekter må godt kollidere — det kaldes en hashkollision. Derfor skal hashCode() bygge på de samme felter som equals().',
      },
    })),
    b.matrix({
      slug: 'hash-facts-contract',
      section: '`hashCode()`',
      topics: S10,
      prompt: {
        en: 'Is each statement about the contract between equals() and hashCode() true or false?',
        da: 'Er hvert udsagn om kontrakten mellem equals() og hashCode() sandt eller falsk?',
      },
      rows: [
        [{ en: 'Equal objects must have equal hash codes.', da: 'Ens objekter skal have ens hashkoder.' }, 0],
        [{ en: 'Two different objects may have the same hash code.', da: 'To forskellige objekter kan have samme hashkode.' }, 0],
        [{ en: 'Every object must have a unique hash code.', da: 'Hvert objekt skal have en unik hashkode.' }, 1],
        [{ en: 'If a class overrides equals(), it must also override hashCode().', da: 'Hvis en klasse tilsidesætter equals(), skal den også tilsidesætte hashCode().' }, 0],
        [
          {
            en: 'hashCode() must use exactly the same fields as equals().',
            da: 'hashCode() skal bruge nøjagtig de samme felter som equals().',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Equal objects must hash the same, but two different objects may collide — that is a hash collision. hashCode() must only use information that equality guarantees is identical, so a hash built from a subset of the compared fields can be correct.',
        da: 'Ens objekter skal have samme hashkode, men to forskellige objekter må godt kollidere — det kaldes en hashkollision. hashCode() må kun bruge oplysninger, der altid er ens for objekter, som equals() anser for ens, så en hash bygget på en delmængde af de sammenlignede felter kan være korrekt.',
      },
    }),
    retire(b.single({
      slug: 'hash-field-mismatch',
      section: '`hashCode()`',
      topics: S10,
      prompt: {
        en: 'Person overrides equals() to compare only the id field, but hashCode() is written as shown. Two persons with the same id but different names are equal by equals(). What is wrong?',
        da: 'Person tilsidesætter equals(), så den kun sammenligner feltet id, men hashCode() er skrevet som vist. To personer med samme id men forskellige navne er ens ifølge equals(). Hvad er der galt?',
      },
      code: `@Override
public boolean equals(Object obj) {
    if (!(obj instanceof Person other)) {
        return false;
    }
    return Objects.equals(id, other.id);
}

@Override
public int hashCode() {
    return Objects.hash(name, age);
}`,
      options: [
        { en: 'hashCode() must use the same fields as equals(); as written, equal persons can get different hash codes', da: 'hashCode() skal bruge de samme felter som equals(); som skrevet, kan ens personer få forskellige hashkoder' },
        { en: 'Nothing — hashCode() must simply use every field of the class', da: 'Intet — hashCode() skal blot bruge alle klassens felter' },
        { en: 'equals() must also compare name and age, so the codes match', da: 'equals() skal også sammenligne name og age, så koderne matcher' },
        { en: 'hashCode() is not allowed to use the Objects class', da: 'hashCode() må ikke bruge klassen Objects' },
      ],
      answer: 0,
      explanation: {
        en: 'Equal objects must have equal hash codes. If equals() compares id while hashCode() mixes in name and age, two equal persons can hash differently.',
        da: 'Ens objekter skal have ens hashkoder. Sammenligner equals() kun id, mens hashCode() blander name og age ind, kan to ens personer få forskellige hashkoder.',
      },
    })),
    b.single({
      slug: 'hash-field-mismatch-id',
      section: '`hashCode()`',
      topics: S10,
      prompt: {
        en: 'Person overrides equals() to compare only the id field, but hashCode() is written as shown. Two persons with the same id but different names are equal by equals(). What should hashCode() hash instead?',
        da: 'Person tilsidesætter equals(), så den kun sammenligner feltet id, men hashCode() er skrevet som vist. To personer med samme id men forskellige navne er ens ifølge equals(). Hvad skal hashCode() hashe i stedet?',
      },
      code: `@Override
public boolean equals(Object obj) {
    if (!(obj instanceof Person other)) {
        return false;
    }
    return Objects.equals(id, other.id);
}

@Override
public int hashCode() {
    return Objects.hash(name, age);
}`,
      options: [
        {
          en: 'hashCode() must only hash information that equals() guarantees is identical; hashing id alone would be a suitable implementation here',
          da: 'hashCode() må kun hashe oplysninger, som equals() garanterer er ens; at hashe id alene ville være en passende løsning her',
        },
        { en: 'Nothing — hashCode() must simply use every field of the class', da: 'Intet — hashCode() skal blot bruge alle klassens felter' },
        { en: 'equals() must also compare name and age, so the codes match', da: 'equals() skal også sammenligne name og age, så koderne matcher' },
        { en: 'hashCode() is not allowed to use the Objects class', da: 'hashCode() må ikke bruge klassen Objects' },
      ],
      answer: 0,
      explanation: {
        en: 'Equal objects must have equal hash codes. equals() compares id, so hashCode() may only hash id — hashing name and age as well lets two equal persons get different hash codes.',
        da: 'Ens objekter skal have ens hashkoder. equals() sammenligner id, så hashCode() må kun hashe id — at hashe name og age med lader to ens personer få forskellige hashkoder.',
      },
    }),

    // `@Override`
    b.single({
      slug: 'override-typo',
      section: '`@Override`',
      topics: S10,
      prompt: {
        en: 'This method is annotated as shown. What happens?',
        da: 'Denne metode er annoteret som vist. Hvad sker der?',
      },
      code: `@Override
public String toStrng() {
    return "Person";
}`,
      options: [
        { en: 'A compiler error: toStrng() does not override any inherited method', da: 'En kompileringsfejl: toStrng() tilsidesætter ikke nogen nedarvet metode' },
        { en: 'It compiles, and the method silently replaces toString()', da: 'Den kan kompilere, og metoden erstatter stille toString()' },
        { en: 'It compiles with a warning, but runs fine', da: 'Den kan kompilere med en advarsel, men kører fint' },
        { en: 'A NullPointerException the first time the object is printed', da: 'En NullPointerException første gang, objektet udskrives' },
      ],
      answer: 0,
      explanation: {
        en: '@Override makes the compiler verify that the method really overrides an inherited method. The misspelled name matches nothing, so the compiler refuses.',
        da: '@Override får compileren til at tjekke, at metoden rent faktisk tilsidesætter en nedarvet metode. Det forkert stavede navn matcher ingenting, så compileren nægter.',
      },
    }),
    b.bug({
      slug: 'tostring-typo-bug',
      section: '`@Override`',
      topics: S10,
      prompt: {
        en: 'Printing should show Person[name=Alice], but the program prints something like Person@1a2b3c4d instead. Mark the line with the bug.',
        da: 'Udskriften skulle vise Person[name=Alice], men programmet udskriver i stedet noget som Person@1a2b3c4d. Markér linjen med fejlen.',
      },
      code: `class Person {
    private String name;

    Person(String name) {
        this.name = name;
    }

    public String tostring() {
        return "Person[name=" + name + "]";
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Person("Alice"));
    }
}`,
      line: 8,
      explanation: {
        en: 'Java names are case-sensitive: tostring() does not override toString(), so the default implementation is used when printing. Putting @Override above the method would have caught this at compile time.',
        da: 'Java-navne skelner mellem store og små bogstaver: tostring() tilsidesætter ikke toString(), så standardimplementeringen bruges ved udskrivning. Med @Override over metoden ville fejlen være fanget ved kompilering.',
      },
    }),
    b.single({
      slug: 'override-purpose',
      section: '`@Override`',
      topics: S10,
      prompt: {
        en: 'A teammate calls @Override optional decoration and deletes it from toString(). What changes?',
        da: 'En kollega kalder @Override for pynt og sletter den fra toString(). Hvad ændrer sig?',
      },
      options: [
        { en: 'The program compiles and runs the same, but the compiler no longer checks that the method really overrides toString()', da: 'Programmet kompilerer og kører som før, men compileren tjekker ikke længere, at metoden rent faktisk tilsidesætter toString()' },
        { en: 'The method stops overriding, and the default toString() is used again', da: 'Metoden tilsidesætter ikke længere, og standard-toString() bruges igen' },
        { en: 'toString() no longer compiles', da: 'toString() kan ikke længere kompilere' },
        { en: 'The compiler treats the method as static', da: 'Compileren behandler metoden som statisk' },
      ],
      answer: 0,
      explanation: {
        en: '@Override changes nothing at run time; it is a compile-time check. Removing it only removes the protection against typos and wrong signatures.',
        da: '@Override ændrer intet ved kørsel; det er et tjek ved kompilering. Fjernes den, fjernes kun beskyttelsen mod stavefejl og forkerte signaturer.',
      },
    }),

    // Encapsulation
    b.single({
      slug: 'private-field-access',
      section: 'Encapsulation',
      topics: S10,
      prompt: {
        en: 'Assume the lines below Person are in a separate top-level class. What happens?',
        da: 'Antag, at linjerne under Person står i en separat klasse på øverste niveau. Hvad sker der?',
      },
      code: `public class Person {
    private int age;
}

// in another class:
Person person = new Person();
person.age = -5;`,
      options: [
        { en: 'A compile error: private fields can only be used inside their own class', da: 'En kompileringsfejl: private felter må kun bruges i deres egen klasse' },
        { en: 'It runs, and age becomes -5', da: 'Det kører, og age bliver -5' },
        { en: 'It compiles, but throws an exception at run time', da: 'Det kompilerer, men kaster en undtagelse ved kørsel' },
        { en: 'A compile error, because the object must be created again first', da: 'En kompileringsfejl, fordi objektet skal oprettes igen først' },
      ],
      answer: 0,
      explanation: {
        en: 'A separate top-level class cannot write Person.age directly. Person could expose a method that validates the value before writing the field.',
        da: 'En separat klasse på øverste niveau kan ikke skrive direkte til Person.age. Person kan tilbyde en metode, der kontrollerer værdien, før den gemmes.',
      },
    }),
    b.multi({
      slug: 'why-encapsulate',
      section: 'Encapsulation',
      topics: S10,
      prompt: {
        en: 'Why does encapsulation matter? Select all that apply.',
        da: 'Hvorfor er indkapsling vigtig? Vælg alle, der passer.',
      },
      options: [
        { en: 'The class controls how its data is read and changed.', da: 'Klassen styrer, hvordan dens data læses og ændres.' },
        { en: 'Values can be validated when they are set.', da: 'Værdier kan valideres, når de sættes.' },
        { en: 'Internal details can change without breaking code that uses the class.', da: 'Indre detaljer kan ændres uden at ødelægge kode, der bruger klassen.' },
        { en: 'The program always runs faster.', da: 'Programmet kører altid hurtigere.' },
        { en: 'Fields become inaccessible to the class\'s own methods.', da: 'Felterne bliver utilgængelige for klassens egne metoder.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Encapsulation hides internal state behind public methods: data protection, validation, controlled access, maintainability and abstraction. It is not about speed, and the class itself can always use its own fields.',
        da: 'Indkapsling skjuler intern tilstand bag offentlige metoder: databeskyttelse, validering, kontrolleret adgang, vedligeholdelse og abstraktion. Det handler ikke om hastighed, og klassen selv kan altid bruge sine egne felter.',
      },
    }),

    // Getters and Setters
    b.typed({
      slug: 'validated-setter',
      section: 'Getters and Setters',
      topics: S10,
      prompt: {
        en: 'Complete the setter so it throws an IllegalArgumentException with the message "Age cannot be negative" when age is negative; otherwise the assignment below must run.',
        da: 'Udfyld setteren, så den kaster en IllegalArgumentException med beskeden "Age cannot be negative", når age er negativ; ellers skal tildelingen nedenunder køre.',
      },
      code: `class Person {
    private int age;

    void setAge(int age) {
{{answer}}
        this.age = age;
    }
}`,
      expected: 'if (age < 0) { throw new IllegalArgumentException("Age cannot be negative"); }',
      alternatives: [
        'if (age < 0) throw new IllegalArgumentException("Age cannot be negative");',
        'if (0 > age) { throw new IllegalArgumentException("Age cannot be negative"); }',
        'if (0 > age) throw new IllegalArgumentException("Age cannot be negative");',
      ],
      codeCheck: `public class Main {
    static class Person {
        private int age;

        void setAge(int age) {
            {{answer}}
            this.age = age;
        }

        int getAge() {
            return age;
        }
    }

    public static void main(String[] args) {
        Person p = new Person();
        p.setAge(42);
        if (p.getAge() != 42) throw new AssertionError("valid age not stored");
        try {
            p.setAge(-1);
            throw new AssertionError("negative age accepted");
        } catch (IllegalArgumentException e) {
            if (!"Age cannot be negative".equals(e.getMessage())) throw new AssertionError("exception message");
            if (p.getAge() != 42) throw new AssertionError("age changed by invalid call");
        }
    }
}`,
      explanation: {
        en: 'Setters can enforce validation rules: the guard throws before this.age = age runs, so an invalid value never reaches the field.',
        da: 'Settere kan håndhæve valideringsregler: vagten kaster, før this.age = age køres, så en ugyldig værdi aldrig når feltet.',
      },
    }),
    b.single({
      slug: 'final-id-setter',
      section: 'Getters and Setters',
      topics: S10,
      prompt: {
        en: 'Person has a final id field as shown. A teammate suggests adding the standard setter `public void setId(String id) { this.id = id; }`. What is wrong with that?',
        da: 'Person har et final-felt id som vist. En kollega foreslår at tilføje den almindelige setter public void setId(String id) { this.id = id; }. Hvad er der galt med det?',
      },
      code: `public class Person {
    private final String id;

    public Person(String id) {
        this.id = id;
    }
}`,
      options: [
        { en: 'It does not compile: a final field cannot be assigned a new value', da: 'Den kan ikke kompilere: et final-felt kan ikke tildeles en ny værdi' },
        { en: 'It compiles, but only works once per object', da: 'Den kan kompilere, men virker kun én gang pr. objekt' },
        { en: 'It compiles, but breaks encapsulation', da: 'Den kan kompilere, men ødelægger indkapslingen' },
        { en: 'Setters are not allowed on String fields', da: 'Settere er ikke tilladt på String-felter' },
      ],
      answer: 0,
      explanation: {
        en: 'final allows exactly one assignment, and the constructor already does it. A setter would assign a second time, so the compiler rejects it; expose id only through getId().',
        da: 'final tillader præcis én tildeling, og konstruktøren gør det allerede. En setter ville tildele en gang til, så compileren afviser den; id bør kun eksponeres via getId().',
      },
    }),

    // Encapsulation with ArrayLists
    b.output({
      slug: 'leaky-list-getter',
      section: 'Encapsulation with ArrayLists',
      topics: S10,
      code: `import java.util.ArrayList;

class Person {
    private ArrayList<String> hobbies = new ArrayList<>();

    ArrayList<String> getHobbies() {
        return hobbies;
    }
}

public class Main {
    public static void main(String[] args) {
        Person person = new Person();
        person.getHobbies().add("Cooking");
        System.out.println(person.getHobbies());
    }
}`,
      options: ['[Cooking]', '[]', 'null', 'Cooking'],
      answer: 0,
      explanation: {
        en: 'The getter returns the internal list itself, so outside code adds "Cooking" to the object\'s real list. Both references point to the same ArrayList.',
        da: 'Getteren returnerer selve den interne liste, så kode udefra tilføjer "Cooking" til objektets rigtige liste. Begge referencer peger på den samme ArrayList.',
      },
    }),
    b.single({
      slug: 'defensive-copy',
      section: 'Encapsulation with ArrayLists',
      topics: S10,
      prompt: {
        en: 'getHobbies() is written as shown. Someone calls getHobbies().add("Cooking") on the returned list. What happens to the person\'s internal list?',
        da: 'getHobbies() er skrevet som vist. Kalder man getHobbies().add("Cooking") på den returnerede liste, hvad sker der så med personens interne liste?',
      },
      code: `ArrayList<String> getHobbies() {
    return new ArrayList<>(hobbies);
}`,
      options: [
        { en: 'It stays unchanged — the getter returned a separate copy', da: 'Den forbliver uændret — getteren returnerede en adskilt kopi' },
        { en: 'It also gets "Cooking" added, because both lists share the same elements', da: 'Den får også tilføjet "Cooking", fordi begge lister deler de samme elementer' },
        { en: 'It becomes empty, because the copy takes the elements away', da: 'Den bliver tom, fordi kopien tager elementerne med sig' },
        { en: 'It does not compile — a copy cannot be modified', da: 'Det kan ikke kompilere — en kopi kan ikke ændres' },
      ],
      answer: 0,
      explanation: {
        en: 'new ArrayList<>(hobbies) builds a separate list holding the same elements. Adding to the copy changes only the copy\'s structure, not the original list.',
        da: 'new ArrayList<>(hobbies) bygger en adskilt liste med de samme elementer. At tilføje til kopien ændrer kun kopiens struktur, ikke den oprindelige liste.',
      },
    }),
    b.single({
      slug: 'shallow-copy-caveat',
      section: 'Encapsulation with ArrayLists',
      topics: S10,
      prompt: {
        en: 'The list returned by getHobbies() is a shallow copy. When does that matter?',
        da: 'Listen, som getHobbies() returnerer, er en overfladisk kopi. Hvornår betyder det noget?',
      },
      options: [
        { en: 'When the elements themselves are mutable objects: changing a shared element is visible through both lists', da: 'Når elementerne selv er mutable objekter: en ændring af et delt element ses gennem begge lister' },
        { en: 'It never matters — a shallow copy is full protection', da: 'Det betyder aldrig noget — en overfladisk kopi er fuld beskyttelse' },
        { en: 'When the list contains primitive values such as int', da: 'Når listen indeholder primitive værdier som int' },
        { en: 'When the field holding the list is final', da: 'Når feltet, der gemmer listen, er final' },
      ],
      answer: 0,
      explanation: {
        en: 'A shallow copy copies the list structure, not the element objects. Strings are safe because they are immutable, but a list of mutable objects still shares every element.',
        da: 'En overfladisk kopi kopierer listens struktur, ikke elementobjekterne. String-værdier er sikre, fordi de er uforanderlige, men en liste med mutable objekter deler stadig hvert element.',
      },
    }),

    // Object References
    b.output({
      slug: 'reference-and-primitive',
      section: 'Object References',
      topics: S10,
      code: `class Person {
    private String name;

    Person(String name) {
        this.name = name;
    }

    void setName(String name) {
        this.name = name;
    }

    String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        Person person1 = new Person("Alice");
        Person person2 = person1;
        person1.setName("Bob");
        System.out.println(person2.getName());

        int a = 5;
        int b = a;
        a = 10;
        System.out.println(b);
    }
}`,
      options: ['Bob\n5', 'Alice\n5', 'Bob\n10', 'Alice\n10'],
      answer: 0,
      explanation: {
        en: 'person2 and person1 point to the same object, so setName through person1 is visible through person2. The int b received a copy of the value, so changing a does not touch it.',
        da: 'person2 og person1 peger på det samme objekt, så setName via person1 ses også via person2. int-variablen b fik en kopi af værdien, så en ændring af a rører den ikke.',
      },
    }),
    b.single({
      slug: 'one-object-two-references',
      section: 'Object References',
      topics: S10,
      prompt: {
        en: 'After the two lines shown, how many Person objects and how many reference variables to that object exist?',
        da: 'Efter de to viste linjer, hvor mange Person-objekter og hvor mange referencevariabler til det objekt findes der?',
      },
      code: `Person p1 = new Person("Alice", 25);
Person p2 = p1;`,
      options: [
        { en: 'One object, two reference variables', da: 'Ét objekt, to referencevariabler' },
        { en: 'Two objects, two reference variables', da: 'To objekter, to referencevariabler' },
        { en: 'One object, one reference variable — p2 holds a copy of the object', da: 'Ét objekt, én referencevariabel — p2 gemmer en kopi af objektet' },
        { en: 'Two objects, one reference variable', da: 'To objekter, én referencevariabel' },
      ],
      answer: 0,
      explanation: {
        en: 'new runs once, so one object exists. The assignment copies the reference, not the object, so p1 and p2 both point to it.',
        da: 'new køres én gang, så der findes ét objekt. Tildelingen kopierer referencen, ikke objektet, så p1 og p2 peger begge på det.',
      },
    }),

    // `null`
    b.output({
      slug: 'null-check-output',
      section: '`null`',
      topics: S10,
      code: `public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name == null) {
            System.out.println("No name yet");
        } else {
            System.out.println("Hello, " + name);
        }
    }
}`,
      options: ['No name yet', 'Hello, null', 'Hello, ', 'null'],
      answer: 0,
      explanation: {
        en: 'name is null, so the check name == null is true and the first branch runs. A common trap is confusing the empty string "" with null: an empty string is an object, null points to no object.',
        da: 'name er null, så tjekket name == null er sandt, og den første gren kører. En klassisk fælde er at forveksle den tomme streng "" med null: en tom streng er et objekt, null peger på intet objekt.',
      },
    }),
    b.typed({
      slug: 'null-guard',
      section: '`null`',
      topics: S10,
      prompt: {
        en: 'Write the condition that only calls text.length() when text is not null.',
        da: 'Skriv betingelsen, der kun kalder text.length(), når text ikke er null.',
      },
      code: `void printLength(String text) {
    if ({{answer}}) {
        System.out.println(text.length());
    }
}`,
      expected: 'text != null',
      alternatives: ['null != text', '!(text == null)'],
      codeCheck: `import java.io.ByteArrayOutputStream;
import java.io.PrintStream;

public class Main {
    static void printLength(String text) {
        if ({{answer}}) {
            System.out.println(text.length());
        }
    }

    static String run(String text) {
        PrintStream original = System.out;
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        System.setOut(new PrintStream(buffer));
        try {
            printLength(text);
        } finally {
            System.out.flush();
            System.setOut(original);
        }
        return buffer.toString();
    }

    public static void main(String[] args) {
        if (!run("hi").equals("2\\n")) throw new AssertionError("valid text not printed");
        run(null);
    }
}`,
      explanation: {
        en: 'Calling an instance method on null throws a NullPointerException, so guard the call with a null check. text != null and null != text mean the same thing. Looking up a static method through a null reference does not itself dereference it.',
        da: 'At kalde en instansmetode på null kaster en NullPointerException, så vagt kaldet med et null-tjek. text != null og null != text betyder det samme. At slå en statisk metode op gennem en null-reference derefererer ikke referencen i sig selv.',
      },
    }),
    b.single({
      slug: 'primitive-null',
      section: '`null`',
      topics: S10,
      prompt: {
        en: 'What happens with this declaration?',
        da: 'Hvad sker der med denne erklæring?',
      },
      code: 'int x = null;',
      options: [
        { en: 'A compile error: a primitive type cannot be null', da: 'En kompileringsfejl: en primitiv type kan ikke være null' },
        { en: 'x becomes 0', da: 'x bliver 0' },
        { en: 'x becomes null', da: 'x bliver null' },
        { en: 'A NullPointerException at run time', da: 'En NullPointerException ved kørsel' },
      ],
      answer: 0,
      explanation: {
        en: 'null is only for reference types such as String, ArrayList, arrays and custom objects. Primitives like int always hold a value, so the line does not compile.',
        da: 'null er kun til referencetyper som String, ArrayList, arrays og egne objekter. Primitive typer som int indeholder altid en værdi, så linjen kan ikke kompilere.',
      },
    }),
    retire(b.matrix({
      slug: 'null-facts',
      section: '`null`',
      topics: S10,
      prompt: {
        en: 'Is each statement about null true or false?',
        da: 'Er hvert udsagn om null sandt eller falsk?',
      },
      rows: [
        [{ en: 'A reference-type field that is never initialised automatically contains null.', da: 'Et referencetype-felt, der aldrig initialiseres, indeholder automatisk null.' }, 0],
        [{ en: 'A local variable is automatically null until you assign it.', da: 'En lokal variabel er automatisk null, indtil du tildeler den.' }, 1],
        [{ en: 'int x = null; compiles.', da: 'int x = null; kan kompilere.' }, 1],
        [{ en: 'Calling a method on a null reference throws a NullPointerException at run time.', da: 'At kalde en metode på en null-reference kaster en NullPointerException ved kørsel.' }, 0],
        [{ en: 'A reference field can be initialised with a useful object, like new ArrayList<>(), to avoid null.', da: 'Et referencefelt kan initialiseres med et nyttigt objekt, som new ArrayList<>(), for at undgå null.' }, 0],
      ],
      explanation: {
        en: 'Reference fields default to null, but local variables must be assigned before use. Calling a method on null is a run-time NullPointerException, so guard or initialise where needed.',
        da: 'Referencefelter har null som standard, men lokale variabler skal tildeles, før de bruges. At kalde en metode på null giver en NullPointerException ved kørsel, så vagt eller initialisér, hvor det er nødvendigt.',
      },
    })),
    b.matrix({
      slug: 'null-facts-instance-method',
      section: '`null`',
      topics: S10,
      prompt: {
        en: 'Is each statement about null and references true or false?',
        da: 'Er hvert udsagn om null og referencer sandt eller falsk?',
      },
      rows: [
        [{ en: 'A reference-type field that is never initialised automatically contains null.', da: 'Et referencetype-felt, der aldrig initialiseres, indeholder automatisk null.' }, 0],
        [{ en: 'A local variable is automatically null until you assign it.', da: 'En lokal variabel er automatisk null, indtil du tildeler den.' }, 1],
        [{ en: 'int x = null; compiles.', da: 'int x = null; kan kompilere.' }, 1],
        [
          {
            en: 'Calling an instance method on a null reference throws a NullPointerException at run time.',
            da: 'At kalde en instansmetode på en null-reference kaster en NullPointerException ved kørsel.',
          },
          0,
        ],
        [{ en: 'A reference field can be initialised with a useful object, like new ArrayList<>(), to avoid null.', da: 'Et referencefelt kan initialiseres med et nyttigt objekt, som new ArrayList<>(), for at undgå null.' }, 0],
      ],
      explanation: {
        en: 'Reference fields default to null, but local variables must be assigned before use. Calling an instance method on null is a run-time NullPointerException, so guard or initialise where needed. Looking up a static method through a null reference does not itself dereference it.',
        da: 'Referencefelter har null som standard, men lokale variabler skal tildeles, før de bruges. At kalde en instansmetode på null giver en NullPointerException ved kørsel, så vagt eller initialisér, hvor det er nødvendigt. At slå en statisk metode op gennem en null-reference derefererer ikke referencen i sig selv.',
      },
    }),
    retire(b.multi({
      slug: 'npe-causes',
      section: '`null`',
      topics: S10,
      prompt: {
        en: 'Which of these commonly cause a NullPointerException? Select all that apply.',
        da: 'Hvilke af disse forårsager typisk en NullPointerException? Vælg alle, der passer.',
      },
      options: [
        { en: 'A method returned null, and the result was used without checking.', da: 'En metode returnerede null, og resultatet blev brugt uden tjek.' },
        { en: 'A field was never initialised.', da: 'Et felt blev aldrig initialiseret.' },
        { en: 'A variable was explicitly set to null and then used.', da: 'En variabel blev eksplicit sat til null og derefter brugt.' },
        { en: 'A primitive int had the value 0 and was used in a calculation.', da: 'En primitiv int havde værdien 0 og blev brugt i en beregning.' },
        { en: 'The program ran out of memory.', da: 'Programmet løb tør for hukommelse.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The typical causes are an uninitialised field, an explicit null assignment, a method returning null or a missing expected object — a method is then called on null. Primitives have no null, and running out of memory is an Error.',
        da: 'De typiske årsager er et uinitialiseret felt, en eksplicit null-tildeling, en metode, der returnerer null, eller et forventet objekt, der mangler — og så kaldes en metode på null. Primitive typer har ingen null, og tom hukommelse er en Error.',
      },
    })),
    b.multi({
      slug: 'npe-causes-dereference',
      section: '`null`',
      topics: S10,
      prompt: {
        en: 'Which of these lead to a null reference being dereferenced? Select all that apply.',
        da: 'Hvilke af disse fører til, at en null-reference derefereres? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A method returned null, and the result was dereferenced without checking.',
          da: 'En metode returnerede null, og resultatet blev dereferenceret uden tjek.',
        },
        { en: 'A field was never initialised and is then dereferenced.', da: 'Et felt blev aldrig initialiseret og derefereres derefter.' },
        { en: 'A variable was explicitly set to null and then dereferenced.', da: 'En variabel blev eksplicit sat til null og derefereres derefter.' },
        { en: 'A primitive int had the value 0 and was used in a calculation.', da: 'En primitiv int havde værdien 0 og blev brugt i en beregning.' },
        { en: 'The program ran out of memory.', da: 'Programmet løb tør for hukommelse.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A NullPointerException happens when a null reference is dereferenced: an uninitialised field, an explicit null assignment, a method returning null or a missing expected object. Primitives have no null, and running out of memory is an Error.',
        da: 'En NullPointerException opstår, når en null-reference derefereres: et uinitialiseret felt, en eksplicit null-tildeling, en metode, der returnerer null, eller et forventet objekt, der mangler. Primitive typer har ingen null, og tom hukommelse er en Error.',
      },
    }),

    // Complete Object Example
    b.output({
      slug: 'complete-tostring',
      section: 'Complete Object Example',
      code: `import java.util.ArrayList;

class Person {
    private final String id;
    private String name;
    private int age;
    private final ArrayList<String> hobbies;

    Person(String id, String name, int age) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.hobbies = new ArrayList<>();
    }

    void addHobby(String hobby) {
        hobbies.add(hobby);
    }

    void setAge(int age) {
        this.age = age;
    }

    @Override
    public String toString() {
        return "Person[id=" + id + ", name=" + name + ", age=" + age + ", hobbies=" + hobbies + "]";
    }
}

public class Main {
    public static void main(String[] args) {
        Person person = new Person("001", "Alice", 25);
        person.addHobby("Reading");
        person.setAge(26);
        System.out.println(person);
    }
}`,
      options: [
        'Person[id=001, name=Alice, age=26, hobbies=[Reading]]',
        'Person[id=001, name=Alice, age=25, hobbies=[Reading]]',
        'Person@1a2b3c4d',
        'Person[id=001, name=Alice, age=26, hobbies=[]]',
      ],
      answer: 0,
      explanation: {
        en: 'The constructor stores 25, addHobby grows the list, and setAge(26) replaces the age before printing. println uses toString(), which shows the current values.',
        da: 'Konstruktøren gemmer 25, `addHobby` tilføjer en hobby til listen, og setAge(26) erstatter alderen inden udskrivning. println bruger toString(), som viser de aktuelle værdier.',
      },
    }),
    b.match({
      slug: 'complete-parts',
      section: 'Complete Object Example',
      prompt: {
        en: 'Match each code fragment with the concept it demonstrates.',
        da: 'Match hvert kodestykke med det begreb, det demonstrerer.',
      },
      pairs: [
        [{ code: 'public Person(String id, String name) {\n    this(id, name, 0);\n}' }, { en: 'Constructor chaining: one constructor reuses another', da: 'Konstruktørkæde: én konstruktør genbruger en anden' }],
        [{ code: 'private static int population;' }, { en: 'One field shared by the whole class', da: 'Ét felt, som hele klassen deler' }],
        [{ code: 'return new ArrayList<>(hobbies);' }, { en: 'Defensive copy, so callers cannot change the internal list', da: 'Defensiv kopi, så kaldende kode ikke kan ændre den interne liste' }],
        [{ code: 'return Objects.hash(id);' }, { en: 'Hash code built from the same field equals() uses', da: 'Hashkode bygget på det samme felt, som equals() bruger' }],
      ],
      explanation: {
        en: 'this(...) delegates between constructors, static marks the class-level counter, the getter copies the mutable list, and hashCode() sticks to the id field that defines equality.',
        da: 'this(...) delegerer mellem konstruktører, static markerer tælleren på klasseniveau, getteren kopierer den mutable liste, og hashCode() holder sig til id-feltet, der definerer lighed.',
      },
    }),
    b.single({
      slug: 'why-id-equality',
      section: 'Complete Object Example',
      prompt: {
        en: 'Person.equals() compares only the final id field. Why is id a good field to define equality by?',
        da: 'Person.equals() sammenligner kun id-feltet, som er erklæret final. Hvorfor er id et godt felt at definere lighed ud fra?',
      },
      options: [
        { en: 'id is final and never changes, so equality stays consistent even when name or age change', da: 'id er final og ændres aldrig, så ligheden forbliver konsistent, selv når name eller age ændres' },
        { en: 'id is the shortest field, so equals() runs faster', da: 'id er det korteste felt, så equals() kører hurtigere' },
        { en: 'id is static, so all objects share it', da: 'id er statisk, så alle objekter deler det' },
        { en: 'name and age cannot be compared in Java', da: 'name og age kan ikke sammenlignes i Java' },
      ],
      answer: 0,
      explanation: {
        en: 'The id is a final field assigned once in the constructor, so an object\'s equality never shifts while the object is in use — for example as a key in a HashMap.',
        da: 'id er et final-felt, der tildeles én gang i konstruktøren, så et objekts lighed ændrer sig aldrig, mens objektet er i brug — for eksempel som nøgle i en HashMap.',
      },
    }),
  ],
};
