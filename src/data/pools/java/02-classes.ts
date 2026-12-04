import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.02-classes';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s01']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Classes
    b.single({
      slug: 'class-defines-the-type',
      section: 'Classes',
      prompt: {
        en: 'A library app needs many book objects, each with a title and an author. What should define the type that every book object follows?',
        da: 'En biblioteksapp skal have mange bogobjekter, som hver har en titel og en forfatter. Hvad skal definere den type, som hvert bogobjekt tilhører?',
      },
      options: [
        { en: 'A class, for example Book', da: 'En klasse, for eksempel Book' },
        { en: 'A field, for example title', da: 'Et felt, for eksempel title' },
        { en: 'A constructor, for example Book(String title)', da: 'En konstruktør, for eksempel Book(String title)' },
        { en: 'A reference variable, for example book', da: 'En referencevariabel, for eksempel book' },
      ],
      answer: 0,
      explanation: {
        en: 'A class defines a type of object, so one Book class defines what every book object contains. Fields store data and constructors initialize objects, but neither defines the type.',
        da: 'En klasse definerer en type objekt, så én Book-klasse definerer, hvad hvert bogobjekt indeholder. Felter gemmer data, og konstruktører initialiserer objekter, men ingen af dem definerer typen.',
      },
    }),
    retire(b.annotate({
      slug: 'person-anatomy',
      section: 'Classes',
      prompt: {
        en: 'Label each marked part of the Person class.',
        da: 'Sæt den rigtige betegnelse på hver markeret del af klassen Person.',
      },
      code: 'public class Person {\n    private String name;\n\n    public Person(String name) {\n        this.name = name;\n    }\n\n    public void greet() {\n        IO.println("Hello, " + name);\n    }\n}',
      targets: [
        { text: 'Person', label: 'the class name' },
        { text: 'private String name;', label: 'the field' },
        { text: 'public Person(String name)', label: 'the constructor' },
        { text: 'public void greet()', label: 'the method' },
      ],
      annotations: [
        { en: 'The class: it defines a type of object', da: 'Klassen: den definerer en type objekt' },
        { en: 'The field: it stores data in the object', da: 'Feltet: det gemmer data i objektet' },
        { en: 'The constructor: it initializes a new object', da: 'Konstruktøren: den initialiserer et nyt objekt' },
        { en: 'The method: it defines the object’s behaviour', da: 'Metoden: den definerer objektets adfærd' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'Person names the class, name is a field, Person(String name) is the constructor and greet() is a method. The constructor initializes the object; the method defines what it can do.',
        da: 'Person er navnet på klassen, name er et felt, Person(String name) er konstruktøren, og greet() er en metode. Konstruktøren initialiserer objektet; metoden definerer, hvad det kan.',
      },
    })),
    b.annotate({
      slug: 'person-anatomy-class-name',
      section: 'Classes',
      prompt: {
        en: 'Label each marked part of the Person class. The first mark covers only the name Person, not the whole class declaration.',
        da: 'Sæt den rigtige betegnelse på hver markeret del af klassen Person. Det første mærke dækker kun navnet Person, ikke hele klasseerklæringen.',
      },
      code: 'public class Person {\n    private String name;\n\n    public Person(String name) {\n        this.name = name;\n    }\n\n    public void greet() {\n        IO.println("Hello, " + name);\n    }\n}',
      targets: [
        { text: 'Person', label: 'the class name' },
        { text: 'private String name;', label: 'the field' },
        { text: 'public Person(String name)', label: 'the constructor' },
        { text: 'public void greet()', label: 'the method' },
      ],
      annotations: [
        { en: 'The class name: it names the class', da: 'Klassenavnet: det navngiver klassen' },
        { en: 'The field: it stores data in the object', da: 'Feltet: det gemmer data i objektet' },
        { en: 'The constructor: it initializes a new object', da: 'Konstruktøren: den initialiserer et nyt objekt' },
        { en: 'The method: it defines the object’s behaviour', da: 'Metoden: den definerer objektets adfærd' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'Person is the class name, name is a field, Person(String name) is the constructor and greet() is a method. The constructor initializes the object; the method defines what it can do.',
        da: 'Person er klassenavnet, name er et felt, Person(String name) er konstruktøren, og greet() er en metode. Konstruktøren initialiserer objektet; metoden definerer, hvad det kan.',
      },
    }),
    b.single({
      slug: 'person-is-a-reference',
      section: 'Classes',
      prompt: {
        en: 'What is person in this line?',
        da: 'Hvad er person i denne linje?',
      },
      code: 'Person person = new Person("Alice");',
      options: [
        { en: 'A reference variable that refers to the new object', da: 'En referencevariabel, der henviser til det nye objekt' },
        { en: 'The class that defines the object’s type', da: 'Den klasse, der definerer objektets type' },
        { en: 'The constructor that initializes the object', da: 'Den konstruktør, der initialiserer objektet' },
        { en: 'A method that the object can call', da: 'En metode, som objektet kan kalde' },
      ],
      answer: 0,
      explanation: {
        en: 'Person is the class and new Person("Alice") creates the object; person is the reference variable that refers to it. That is why the object is used through person afterwards.',
        da: 'Person er klassen, og new Person("Alice") opretter objektet; person er referencevariablen, der henviser til det. Derfor bruges objektet gennem person bagefter.',
      },
    }),
    b.single({
      slug: 'new-calls-the-constructor',
      section: 'Classes',
      prompt: {
        en: 'What does new Student("Mia") do in this line?',
        da: 'Hvad gør new Student("Mia") i denne linje?',
      },
      code: 'Student student = new Student("Mia");',
      options: [
        { en: 'It creates an object and calls the constructor with Mia', da: 'Den opretter et objekt og kalder konstruktøren med Mia' },
        { en: 'It creates the object first and runs the constructor when a method is called', da: 'Den opretter objektet først og kører konstruktøren, når en metode kaldes' },
        { en: 'It declares the class Student with a field named Mia', da: 'Den erklærer klassen Student med et felt med navnet Mia' },
        { en: 'It creates a reference variable but no object', da: 'Den opretter en referencevariabel, men ikke noget objekt' },
      ],
      answer: 0,
      explanation: {
        en: 'new creates a new object and runs the matching constructor immediately, so the constructor receives Mia during creation. It does not declare the class or wait for a method call.',
        da: 'new opretter et nyt objekt og kører den passende konstruktør med det samme, så konstruktøren modtager Mia under oprettelsen. Den erklærer ikke klassen og venter ikke på et metodekald.',
      },
    }),
    b.matrix({
      slug: 'usage-syntax-valid',
      section: 'Classes',
      prompt: {
        en: 'Person has the constructor Person(String name) and the instance method greet(). Check each line on its own, so a line that uses person assumes a variable named person of type Person is already in scope. Is each line valid?',
        da: 'Person har konstruktøren Person(String name) og instansmetoden greet(). Tjek hver linje for sig, så en linje, der bruger person, antager, at en variabel ved navn person af typen Person allerede er i scope. Er hver linje gyldig?',
      },
      rows: [
        [{ en: 'Person person = new Person("Alice");', da: 'Person person = new Person("Alice");' }, 0],
        [{ en: 'Person person = Person("Alice");', da: 'Person person = Person("Alice");' }, 1],
        [{ en: 'person.greet();', da: 'person.greet();' }, 0],
        [{ en: 'Person.greet();', da: 'Person.greet();' }, 1],
        [{ en: 'person.greet;', da: 'person.greet;' }, 1],
      ],
      columns: [
        { en: 'Valid', da: 'Gyldig' },
        { en: 'Does not compile', da: 'Kompilerer ikke' },
      ],
      explanation: {
        en: 'Objects are created with new, and an instance method is called on the object with parentheses: person.greet(). Person.greet() calls an instance method on the class name, and person.greet without parentheses is not a call.',
        da: 'Objekter oprettes med new, og en instansmetode kaldes på objektet med parenteser: person.greet(). Person.greet() kalder en instansmetode på klassenavnet, og person.greet uden parenteser er ikke et kald.',
      },
    }),
    b.output({
      slug: 'greet-alice-output',
      section: 'Classes',
      code: 'public class Main {\n    static class Person {\n        private String name;\n\n        public Person(String name) {\n            this.name = name;\n        }\n\n        public void greet() {\n            System.out.println("Hello, " + name);\n        }\n    }\n\n    public static void main(String[] args) {\n        Person person = new Person("Alice");\n        person.greet();\n    }\n}',
      options: ['Hello, Alice', 'Hello, name', 'Hello, null', 'Hello, String'],
      answer: 0,
      explanation: {
        en: 'The constructor stores Alice in the field name, and greet concatenates that field, so the output is Hello, Alice. The tempting Hello, null comes from forgetting this.name = name, which leaves the field at its default value null.',
        da: 'Konstruktøren gemmer Alice i feltet name, og greet sammenkæder feltet, så udskriften bliver Hello, Alice. Det fristende Hello, null kommer af at glemme this.name = name, så feltet beholder standardværdien null.',
      },
    }),
    b.output({
      slug: 'two-objects-output',
      section: 'Classes',
      code: 'public class Main {\n    static class Person {\n        private String name;\n\n        public Person(String name) {\n            this.name = name;\n        }\n\n        public void greet() {\n            System.out.println("Hello, " + name);\n        }\n    }\n\n    public static void main(String[] args) {\n        Person first = new Person("Alice");\n        Person second = new Person("Bob");\n        first.greet();\n        second.greet();\n    }\n}',
      options: ['Hello, Alice\nHello, Bob', 'Hello, Bob\nHello, Alice', 'Hello, Bob\nHello, Bob', 'Hello, Alice\nHello, Alice'],
      answer: 0,
      explanation: {
        en: 'Each object has its own copy of the field name, so first keeps Alice and second keeps Bob. Calling first.greet does not use the name stored in second.',
        da: 'Hvert objekt har sin egen kopi af feltet name, så first beholder Alice, og second beholder Bob. Kaldet first.greet bruger ikke navnet, der er gemt i second.',
      },
    }),
    b.output({
      slug: 'shadowed-field-output',
      section: 'Classes',
      code: 'public class Main {\n    static class Person {\n        private String name;\n\n        public Person(String name) {\n            name = name;\n        }\n\n        public void greet() {\n            System.out.println("Hello, " + name);\n        }\n    }\n\n    public static void main(String[] args) {\n        Person person = new Person("Alice");\n        person.greet();\n    }\n}',
      options: ['Hello, null', 'Hello, Alice', 'Hello, name', 'The code does not compile'],
      answer: 0,
      explanation: {
        en: 'Inside the constructor, name is the parameter, so name = name assigns the parameter to itself and the field stays null. greet then prints Hello, null. Writing this.name = name would store Alice in the field.',
        da: 'Inde i konstruktøren er name parameteren, så name = name tildeler parameteren til sig selv, og feltet forbliver null. greet udskriver derfor Hello, null. Med this.name = name ville Alice blive gemt i feltet.',
      },
    }),
    b.bug({
      slug: 'missing-new',
      section: 'Classes',
      prompt: {
        en: 'run() should create a Person object and call its greet() method, but the code does not compile. Mark the line with the bug. Person has the constructor Person(String name) and the method greet().',
        da: 'run() skal oprette et Person-objekt og kalde dets greet()-metode, men koden kan ikke kompilere. Markér linjen med fejlen. Person har konstruktøren Person(String name) og metoden greet().',
      },
      code: 'static void run() {\n    Person person = Person("Alice");\n    person.greet();\n}',
      line: 2,
      explanation: {
        en: 'Creating an object requires new. Person("Alice") on line 2 is read as a call to a method named Person, which does not exist; it must be new Person("Alice").',
        da: 'Oprettelse af et objekt kræver new. Person("Alice") på linje 2 læses som et kald til en metode med navnet Person, som ikke findes; det skal være new Person("Alice").',
      },
    }),
    b.bug({
      slug: 'constructor-with-return-type',
      section: 'Classes',
      prompt: {
        en: 'The shown class compiles, but creating a Person object with new Person("Alice") does not compile. Mark the line with the bug.',
        da: 'Den viste klasse kompilerer, men man skal kunne oprette et Person-objekt med new Person("Alice"), og det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'public class Person {\n    private String name;\n\n    public void Person(String name) {\n        this.name = name;\n    }\n}',
      line: 4,
      explanation: {
        en: 'A constructor has no return type. Line 4 declares an ordinary method named Person, so the class itself compiles but has no constructor that takes a String, and new Person("Alice") does not compile.',
        da: 'En konstruktør har ingen returtype. Linje 4 erklærer en almindelig metode med navnet Person, så klassen selv kompilerer, men har ingen konstruktør, der tager en String, og new Person("Alice") kan ikke kompilere.',
      },
    }),
    retire(b.typed({
      slug: 'constructor-header',
      section: 'Classes',
      prompt: {
        en: 'Complete the constructor header so a new Person receives the name it should store.',
        da: 'Udfyld konstruktørens metodehoved, så en ny Person modtager det navn, den skal gemme.',
      },
      code: 'public class Person {\n    private String name;\n\n{{answer}} {\n        this.name = name;\n    }\n}',
      expected: 'public Person(String name)',
      alternatives: ['Person(String name)'],
      codeCheck:
        'public class Main {\n    static class Person {\n        private String name;\n\n        {{answer}} {\n            this.name = name;\n        }\n\n        String name() {\n            return name;\n        }\n    }\n\n    public static void main(String[] args) {\n        Person first = new Person("Alice");\n        if (!"Alice".equals(first.name())) throw new AssertionError("first name");\n        Person second = new Person("Bob");\n        if (!"Bob".equals(second.name())) throw new AssertionError("second name");\n    }\n}',
      explanation: {
        en: 'A constructor has the class name, no return type and a parameter list. Person(String name) receives the argument, and the body copies it into the field with this.name = name.',
        da: 'En konstruktør har klassens navn, ingen returtype og en parameterliste. Person(String name) modtager argumentet, og kroppen kopierer det ind i feltet med this.name = name.',
      },
    })),
    b.typed({
      slug: 'constructor-header-access-levels',
      section: 'Classes',
      prompt: {
        en: 'Complete the constructor header so a new Person receives the name it should store. The Person class is used from code in the same package, so any access level works.',
        da: 'Udfyld konstruktørerklæringen, så en ny Person modtager det navn, den skal gemme. Person-klassen bruges fra kode i samme pakke, så ethvert adgangsniveau virker.',
      },
      code: 'public class Person {\n    private String name;\n\n{{answer}} {\n        this.name = name;\n    }\n}',
      expected: 'public Person(String name)',
      alternatives: ['Person(String name)', 'protected Person(String name)'],
      codeCheck:
        'public class Main {\n    static class Person {\n        private String name;\n\n        {{answer}} {\n            this.name = name;\n        }\n\n        String name() {\n            return name;\n        }\n    }\n\n    public static void main(String[] args) {\n        Person first = new Person("Alice");\n        if (!"Alice".equals(first.name())) throw new AssertionError("first name");\n        Person second = new Person("Bob");\n        if (!"Bob".equals(second.name())) throw new AssertionError("second name");\n    }\n}',
      explanation: {
        en: 'A constructor has the class name, no return type and a parameter list. Person(String name) receives the argument, and the body copies it into the field with this.name = name. The access level can be public, protected or the package-private default, because the class is used from the same package.',
        da: 'En konstruktør har klassens navn, ingen returtype og en parameterliste. Person(String name) modtager argumentet, og kroppen kopierer det ind i feltet med this.name = name. Adgangsniveauet kan være public, protected eller pakkeniveauets standard, fordi klassen bruges fra samme pakke.',
      },
    }),
    retire(b.typed({
      slug: 'private-name-field',
      section: 'Classes',
      prompt: {
        en: 'Declare the private field that stores the name as text, so the constructor compiles.',
        da: 'Deklarér det private felt, der gemmer navnet som tekst, så konstruktøren kan kompilere.',
      },
      code: 'public class Person {\n{{answer}}\n\n    public Person(String name) {\n        this.name = name;\n    }\n}',
      expected: 'private String name;',
      alternatives: ['private java.lang.String name;'],
      codeCheck:
        'public class Main {\n    static class Person {\n        {{answer}}\n\n        public Person(String name) {\n            this.name = name;\n        }\n\n        String name() {\n            return name;\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        java.lang.reflect.Field field = Person.class.getDeclaredField("name");\n        if (!java.lang.reflect.Modifier.isPrivate(field.getModifiers())) throw new AssertionError("not private");\n        if (field.getType() != String.class) throw new AssertionError("not a String");\n        if (!"Alice".equals(new Person("Alice").name())) throw new AssertionError("value lost");\n    }\n}',
      explanation: {
        en: 'The field declaration needs a type and a name. private String name; stores text and hides the field from code outside the class, while the constructor can still assign it.',
        da: 'Feltdeklarationen kræver en type og et navn. private String name; gemmer tekst og skjuler feltet for kode uden for klassen, mens konstruktøren stadig kan tildele det.',
      },
    })),
    b.typed({
      slug: 'private-name-field-final-allowed',
      section: 'Classes',
      prompt: {
        en: 'Declare the private field that stores the name as text, so the constructor compiles. The field may also be final, because the constructor assigns it exactly once.',
        da: 'Deklarér det private felt, der gemmer navnet som tekst, så konstruktøren kan kompilere. Feltet må også være final, fordi konstruktøren tildeler det præcis én gang.',
      },
      code: 'public class Person {\n{{answer}}\n\n    public Person(String name) {\n        this.name = name;\n    }\n}',
      expected: 'private String name;',
      alternatives: ['private java.lang.String name;', 'private final String name;'],
      codeCheck:
        'public class Main {\n    static class Person {\n        {{answer}}\n\n        public Person(String name) {\n            this.name = name;\n        }\n\n        String name() {\n            return name;\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        java.lang.reflect.Field field = Person.class.getDeclaredField("name");\n        if (!java.lang.reflect.Modifier.isPrivate(field.getModifiers())) throw new AssertionError("not private");\n        if (field.getType() != String.class) throw new AssertionError("not a String");\n        if (!"Alice".equals(new Person("Alice").name())) throw new AssertionError("value lost");\n    }\n}',
      explanation: {
        en: 'The field declaration needs a type and a name. private String name; stores text and hides the field from code outside the class, while the constructor can still assign it. A final field works too, because the constructor assigns it exactly once and the field never changes afterwards.',
        da: 'Feltdeklarationen kræver en type og et navn. private String name; gemmer tekst og skjuler feltet for kode uden for klassen, mens konstruktøren stadig kan tildele det. Et final felt virker også, fordi konstruktøren tildeler det præcis én gang, og feltet ændrer sig aldrig bagefter.',
      },
    }),
    b.categorise({
      slug: 'definition-or-usage',
      section: 'Classes',
      prompt: {
        en: 'Sort each line by whether it is part of the illustrated Person implementation or part of separate caller code that uses a Person object.',
        da: 'Sortér hver linje efter, om den er en del af den viste Person-implementering eller en del af separat kalderkode, der bruger et Person-objekt.',
      },
      categories: [
        { en: 'Inside the class definition', da: 'Inde i klassedefinitionen' },
        { en: 'Code that uses the object', da: 'Kode der bruger objektet' },
      ],
      items: [
        [{ en: 'private String name;', da: 'private String name;' }, 0],
        [{ en: 'public Person(String name) {', da: 'public Person(String name) {' }, 0],
        [{ en: 'this.name = name;', da: 'this.name = name;' }, 0],
        [{ en: 'public void greet() {', da: 'public void greet() {' }, 0],
        [{ en: 'Person person = new Person("Alice");', da: 'Person person = new Person("Alice");' }, 1],
        [{ en: 'person.greet();', da: 'person.greet();' }, 1],
      ],
      explanation: {
        en: 'Fields, constructors and methods are written inside the class body. The line this.name = name; is a statement in the constructor body. Creating an object with new and calling its methods happen in the code that uses the class. A Person can also be used inside its own class, but the illustrated implementation does not do that.',
        da: 'Felter, konstruktører og metoder skrives inde i klassekroppen. Linjen this.name = name; er en sætning i konstruktørens krop. Oprettelse af et objekt med new og kald af dets metoder sker i koden, der bruger klassen. Et Person-objekt kan også bruges inde i sin egen klasse, men den viste implementering gør ikke det.',
      },
    }),
  ],
};
