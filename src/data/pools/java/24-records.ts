import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.24-records';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s07']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Creating a Record
    b.single({
      slug: 'declare-book-record',
      section: 'Creating a Record',
      prompt: {
        en: 'Which line declares a record named Book with a String title, a String author and an int year?',
        da: 'Hvilken linje deklarerer en record med navnet Book og komponenterne String title, String author og int year?',
      },
      options: [
        { en: 'record Book(String title, String author, int year) {}', da: 'record Book(String title, String author, int year) {}' },
        { en: 'record Book { String title; String author; int year; }', da: 'record Book { String title; String author; int year; }' },
        { en: 'class Book(String title, String author, int year) {}', da: 'class Book(String title, String author, int year) {}' },
        { en: 'record Book(String title; String author; int year) {}', da: 'record Book(String title; String author; int year) {}' },
      ],
      answer: 0,
      explanation: {
        en: 'A record header lists its components in parentheses, separated by commas, and the body may be empty. Neither semicolons between components nor a class header with parameters is valid Java.',
        da: 'En record-deklaration skriver komponenterne i parenteser adskilt af kommaer, og kroppen må gerne være tom. Hverken semikolon mellem komponenterne eller et klassehoved med parametre er gyldig Java.',
      },
    }),
    b.single({
      slug: 'why-group-in-a-record',
      section: 'Creating a Record',
      prompt: {
        en: 'A measurement has a value, a unit, a timestamp and a station name. Why group them in a record instead of four separate variables?',
        da: 'En måling har en værdi, en enhed, et tidsstempel og et stationsnavn. Hvorfor samle dem i en record i stedet for fire separate variabler?',
      },
      options: [
        {
          en: 'The four related values become one unit that can be passed around and copied together.',
          da: 'De fire beslægtede værdier bliver én enhed, som kan sendes rundt og kopieres samlet.',
        },
        {
          en: 'A record lets the four values be changed after the measurement is created.',
          da: 'En record gør det muligt at ændre de fire værdier, efter målingen er oprettet.',
        },
        {
          en: 'A record stores the values as text, which saves memory.',
          da: 'En record gemmer værdierne som tekst, hvilket sparer hukommelse.',
        },
        {
          en: 'A record allows a different number of values each time it is created.',
          da: 'En record tillader et forskelligt antal værdier, hver gang den oprettes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A record is a container for several related values, so the measurement travels as one object with a fixed set of components. Its components cannot be reassigned afterwards.',
        da: 'En record er en beholder til flere beslægtede værdier, så målingen flyttes som ét objekt med et fast sæt komponenter. Dens komponenter kan ikke tildeles nye værdier bagefter.',
      },
    }),
    b.tokens({
      slug: 'component-type-and-name',
      section: 'Creating a Record',
      prompt: {
        en: 'Complete the record declaration so age is an int component.',
        da: 'Udfyld record-deklarationen, så age bliver en int-komponent.',
      },
      code: 'record Person(String name, {{component}}, boolean isStudent) {}',
      tokens: ['int age', 'age int', 'int age;', 'String age'],
      answers: { component: 0 },
      explanation: {
        en: 'A component is written with its type first and its name second, like a parameter. age int reverses them, a semicolon does not belong inside the parentheses, and String age would not be an int component.',
        da: 'En komponent skrives med typen først og navnet bagefter, ligesom en parameter. age int bytter om på dem, et semikolon hører ikke inde i parenteserne, og String age ville ikke være en int-komponent.',
      },
    }),
    b.bug({
      slug: 'arguments-in-declaration-order',
      section: 'Creating a Record',
      prompt: {
        en: 'The code should create Mia, age 20, who is a student, but it does not compile. Mark the line with the bug.',
        da: 'Koden skal oprette Mia, 20 år, som er studerende, men den kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'record Person(String name, int age, boolean isStudent) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Person person = new Person("Mia", true, 20);\n        System.out.println(person.name());\n    }\n}',
      line: 5,
      explanation: {
        en: 'Arguments are passed in the order the components are declared, so true lands in age and 20 lands in isStudent. The call must be new Person("Mia", 20, true).',
        da: 'Argumenterne sendes i den rækkefølge, komponenterne er deklareret, så true ender i age og 20 i isStudent. Kaldet skal være new Person("Mia", 20, true).',
      },
    }),
    retire(b.matrix({
      slug: 'record-declaration-facts',
      section: 'Creating a Record',
      prompt: {
        en: 'Book is declared as record Book(String title, String author, int year). Is each statement about declaring and creating records true or false?',
        da: 'Book er deklareret som record Book(String title, String author, int year). Er hvert udsagn om at deklarere og oprette records sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A record is declared outside main(), for example just above the class that uses it.', da: 'En record deklareres uden for main(), for eksempel lige over den klasse, der bruger den.' },
          0,
        ],
        [
          { en: 'Each new Book(...) creates a new instance of Book.', da: 'Hvert new Book(...) opretter en ny instans af Book.' },
          0,
        ],
        [
          { en: 'The record declaration creates one shared object that every variable of that type refers to.', da: 'Record-deklarationen opretter ét fælles objekt, som alle variabler af den type peger på.' },
          1,
        ],
        [
          { en: 'new Book("The Hobbit", "J.R.R. Tolkien", 1937) passes the values in declaration order.', da: 'new Book("The Hobbit", "J.R.R. Tolkien", 1937) sender værdierne i deklarationens rækkefølge.' },
          0,
        ],
        [
          { en: 'A record may be declared in its own file instead of in the same file as main().', da: 'En record kan deklareres i sin egen fil i stedet for i samme fil som main().' },
          0,
        ],
      ],
      explanation: {
        en: 'Each call to `new Book(...)` creates a separate instance. The declaration defines the components but does not store values for an instance. Pass arguments in component order.',
        da: 'Hvert kald til `new Book(...)` opretter en separat instans. Deklarationen definerer komponenterne uden at gemme værdier for en instans. Angiv argumenterne i komponenternes rækkefølge.',
      },
    })),
    b.matrix({
      slug: 'record-declaration-facts-scope',
      section: 'Creating a Record',
      prompt: {
        en: 'Book is declared as record Book(String title, String author, int year). Is each statement about where a record may be declared, and about creating records, true or false?',
        da: 'Book er deklareret som record Book(String title, String author, int year). Er hvert udsagn om, hvor en record kan erklæres, og om at oprette records sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'A record may be declared outside main(), for example as a type on the top level.',
            da: 'En record kan erklæres uden for main(), for eksempel som en type på øverste niveau.',
          },
          0,
        ],
        [
          { en: 'Each new Book(...) creates a new instance of Book.', da: 'Hvert new Book(...) opretter en ny instans af Book.' },
          0,
        ],
        [
          { en: 'The record declaration creates one shared object that every variable of that type refers to.', da: 'Record-deklarationen opretter ét fælles objekt, som alle variabler af den type peger på.' },
          1,
        ],
        [
          { en: 'new Book("The Hobbit", "J.R.R. Tolkien", 1937) passes the values in declaration order.', da: 'new Book("The Hobbit", "J.R.R. Tolkien", 1937) sender værdierne i deklarationens rækkefølge.' },
          0,
        ],
        [
          { en: 'A record may be declared in its own file instead of in the same file as main().', da: 'En record kan deklareres i sin egen fil i stedet for i samme fil som main().' },
          0,
        ],
      ],
      explanation: {
        en: 'Each call to `new Book(...)` creates a separate instance. The declaration defines the components but does not store values for an instance. Pass arguments in component order. A record declared inside a method is local to that method.',
        da: 'Hvert kald til `new Book(...)` opretter en separat instans. Deklarationen definerer komponenterne uden at gemme værdier for en instans. Angiv argumenterne i komponenternes rækkefølge. En record, der deklareres i en metode, er lokal for den metode.',
      },
    }),
    b.annotate({
      slug: 'label-record-declaration',
      section: 'Creating a Record',
      prompt: {
        en: 'Label each marked part of the record declaration.',
        da: 'Sæt den rigtige forklaring på hver markeret del af record-deklarationen.',
      },
      code: 'record Book(String title, String author, int year) {}',
      targets: [
        { text: 'record', label: 'record' },
        { text: 'Book', label: 'Book' },
        { text: 'String title', label: 'String title' },
        { text: '{}', label: 'the body' },
      ],
      annotations: [
        { en: 'The record type name', da: 'Record-typens navn' },
        { en: 'The keyword that declares a record', da: 'Nøgleordet, der deklarerer en record' },
        { en: 'One component: type and name', da: 'En komponent: type og navn' },
        { en: 'An empty body, which is enough', da: 'En tom krop, som er nok' },
      ],
      answers: [1, 0, 2, 3],
      explanation: {
        en: 'record declares the new type, Book is its name, each comma-separated pair is a component, and the empty braces form a valid body.',
        da: 'record deklarerer den nye type, Book er navnet, hvert kommasepareret par er en komponent, og de tomme klammer udgør en gyldig krop.',
      },
    }),

    b.typed({
      slug: 'declare-point-record',
      section: 'Creating a Record',
      prompt: {
        en: 'Write the declaration of a record named Point with two int components, x and y, and an empty body.',
        da: 'Skriv deklarationen af en record med navnet Point med de to int-komponenter x og y og en tom krop.',
      },
      code: '{{answer}}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point point = new Point(3, 7);\n    }\n}',
      expected: 'record Point(int x, int y) {}',
      alternatives: ['record Point(int x, int y) { }'],
      codeCheck:
        '{{answer}}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point point = new Point(3, 7);\n        if (point.x() != 3) throw new AssertionError("x");\n        if (point.y() != 7) throw new AssertionError("y");\n        Point other = new Point(-1, 0);\n        if (other.x() != -1 || other.y() != 0) throw new AssertionError("other");\n        if (!point.equals(new Point(3, 7))) throw new AssertionError("equality");\n    }\n}',
      explanation: {
        en: 'A record declaration names the type and lists the components with type and name inside parentheses; the empty braces form the body. The generated accessors must then be x() and y().',
        da: 'En record-deklaration navngiver typen og lister komponenterne med type og navn i parenteser; de tomme klammer udgør kroppen. De genererede accessorer skal derefter hedde x() og y().',
      },
    }),

    // Reading Values
    b.output({
      slug: 'read-three-components',
      section: 'Reading Values',
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        System.out.println(book.title());\n        System.out.println(book.author());\n        System.out.println(book.year());\n    }\n}',
      options: [
        'The Hobbit\nJ.R.R. Tolkien\n1937',
        'The Hobbit J.R.R. Tolkien 1937',
        'Book[title=The Hobbit, author=J.R.R. Tolkien, year=1937]',
        'title\nauthor\nyear',
      ],
      answer: 0,
      explanation: {
        en: 'title(), author() and year() each return one component, and every println starts a new line. Printing book itself would show the whole record format instead.',
        da: 'title(), author() og year() returnerer hver sin komponent, og hvert println starter en ny linje. Printes book direkte, vises hele record-formatet i stedet.',
      },
    }),
    b.single({
      slug: 'accessor-needs-parentheses',
      section: 'Reading Values',
      prompt: {
        en: 'book is a Book record. Which expression gives the author?',
        da: 'book er en Book-record. Hvilket udtryk giver forfatteren?',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n    }\n}',
      options: [
        { en: 'book.author()', da: 'book.author()' },
        { en: 'book.author', da: 'book.author' },
        { en: 'book.getAuthor()', da: 'book.getAuthor()' },
        { en: 'book.Author()', da: 'book.Author()' },
      ],
      answer: 0,
      explanation: {
        en: 'The accessor has the same name as the component and requires parentheses. There is no getAuthor() method, and author without parentheses is not a method call.',
        da: 'Accessoren hedder det samme som komponenten og kræver parenteser. Der findes ingen getAuthor(), og author uden parenteser er ikke et metodekald.',
      },
    }),
    b.typed({
      slug: 'store-year-in-int',
      section: 'Reading Values',
      prompt: {
        en: "Write the statement that stores the book's year in an int variable named year.",
        da: 'Skriv sætningen, der gemmer bogens årstal i en int-variabel med navnet year.',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    static int yearOf(Book book) {\n{{answer}}\n        return year;\n    }\n}',
      expected: 'int year = book.year();',
      alternatives: ['var year = book.year();'],
      codeCheck:
        'record Book(String title, String author, int year) {}\n\npublic class Main {\n    static int yearOf(Book book) {\n        {{answer}}\n        return year;\n    }\n\n    public static void main(String[] args) {\n        if (yearOf(new Book("The Hobbit", "J.R.R. Tolkien", 1937)) != 1937) throw new AssertionError("1937");\n        if (yearOf(new Book("Dune", "Frank Herbert", 1965)) != 1965) throw new AssertionError("1965");\n    }\n}',
      explanation: {
        en: 'year() returns an int, so it can be stored directly in an int variable. The accessor needs its parentheses; without them it is not a method call.',
        da: 'year() returnerer en int, så den kan gemmes direkte i en int-variabel. Accessoren skal have parenteser; uden dem er det ikke et metodekald.',
      },
    }),
    b.output({
      slug: 'accessor-in-if',
      section: 'Reading Values',
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        if (book.year() < 1950) {\n            System.out.println("older");\n        } else {\n            System.out.println("newer");\n        }\n    }\n}',
      options: ['older', 'newer', '1937', 'true'],
      answer: 0,
      explanation: {
        en: 'year() returns 1937, which is less than 1950, so the if branch prints older. The returned value can be used directly in a condition.',
        da: 'year() returnerer 1937, som er mindre end 1950, så if-grenen udskriver older. Returværdien kan bruges direkte i en betingelse.',
      },
    }),

    // Records Cannot Be Changed
    b.bug({
      slug: 'cannot-assign-accessor',
      section: 'Records Cannot Be Changed',
      prompt: {
        en: 'The program should give the book the year 1938, but it does not compile. Mark the line with the bug.',
        da: 'Programmet skal give bogen årstallet 1938, men det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        book.year() = 1938;\n        System.out.println(book.year());\n    }\n}',
      line: 6,
      explanation: {
        en: 'year() returns a value and cannot stand on the left side of an assignment. Records are immutable, so the year changes only by creating a new Book.',
        da: 'year() returnerer en værdi og kan ikke stå på venstre side af en tildeling. Records er uforanderlige, så årstallet ændres kun ved at oprette en ny Book.',
      },
    }),
    b.output({
      slug: 'new-record-leaves-original',
      section: 'Records Cannot Be Changed',
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book updated = new Book(book.title(), book.author(), 1938);\n        System.out.println(book.year());\n        System.out.println(updated.year());\n    }\n}',
      options: ['1937\n1938', '1938\n1938', '1937\n1937', '1938\n1937'],
      answer: 0,
      explanation: {
        en: 'new Book(...) creates a separate record. book keeps 1937, while updated contains 1938.',
        da: 'new Book(...) opretter en separat record. book beholder 1937, mens updated indeholder 1938.',
      },
    }),
    b.matrix({
      slug: 'immutability-statements',
      section: 'Records Cannot Be Changed',
      prompt: {
        en: 'Book is declared as record Book(String title, String author, int year). Is each statement about changing record values true or false?',
        da: 'Book er deklareret som record Book(String title, String author, int year). Er hvert udsagn om at ændre værdier i records sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A record component can be given a new value with a normal assignment after creation.', da: 'En record-komponent kan tildeles en ny værdi med en almindelig tildeling efter oprettelsen.' },
          1,
        ],
        [
          { en: 'If a component refers to a mutable object, that object can still change after the record is created.', da: 'Hvis en komponent peger på et foranderligt objekt, kan det objekt stadig ændres, efter recorden er oprettet.' },
          0,
        ],
        [
          { en: 'Book updated = new Book(...) creates a new record and leaves book unchanged.', da: 'Book updated = new Book(...) opretter en ny record og lader book være uændret.' },
          0,
        ],
        [
          { en: 'book = new Book(book.title(), book.author(), 1938); makes book refer to a new record.', da: 'book = new Book(book.title(), book.author(), 1938); får book til at pege på en ny record.' },
          0,
        ],
      ],
      explanation: {
        en: 'Components are fixed when the record is created, so an accessor cannot be assigned to. The variable itself can be reassigned, but then it refers to a new record object.',
        da: 'Komponenterne er fastlagt ved oprettelsen, så en accessor kan ikke tildeles en værdi. Variablen kan godt tildeles igen, men den peger så på et nyt record-objekt.',
      },
    }),
    b.typed({
      slug: 'copy-with-new-year',
      section: 'Records Cannot Be Changed',
      prompt: {
        en: 'Write the statement that creates a new Book in a variable named updated, with the same title and author as book but year 1938.',
        da: 'Skriv sætningen, der opretter en ny Book i en variabel med navnet updated, med samme title og author som book, men med year 1938.',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    static Book withYear1938(Book book) {\n{{answer}}\n        return updated;\n    }\n}',
      expected: 'Book updated = new Book(book.title(), book.author(), 1938);',
      alternatives: ['var updated = new Book(book.title(), book.author(), 1938);'],
      codeCheck:
        'record Book(String title, String author, int year) {}\n\npublic class Main {\n    static Book withYear1938(Book book) {\n        {{answer}}\n        return updated;\n    }\n\n    public static void main(String[] args) {\n        Book hobbit = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book dune = new Book("Dune", "Frank Herbert", 1965);\n        Book first = withYear1938(hobbit);\n        Book second = withYear1938(dune);\n        if (first.year() != 1938) throw new AssertionError("year");\n        if (!first.title().equals("The Hobbit")) throw new AssertionError("title");\n        if (!second.author().equals("Frank Herbert")) throw new AssertionError("author");\n        if (hobbit.year() != 1937 || dune.year() != 1965) throw new AssertionError("original changed");\n    }\n}',
      explanation: {
        en: 'The new component values are read with book.title() and book.author(), and the new year is passed as the third argument. book itself is not changed.',
        da: 'De nye komponentværdier læses med book.title() og book.author(), og det nye årstal sendes som det tredje argument. book selv bliver ikke ændret.',
      },
    }),

    // Mutable Components
    b.output({
      slug: 'list-changes-visible',
      section: 'Mutable Components',
      code: 'import java.util.ArrayList;\n\nrecord Team(ArrayList<String> members) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> names = new ArrayList<>();\n        Team team = new Team(names);\n        names.add("Alice");\n        System.out.println(team.members());\n    }\n}',
      options: ['[Alice]', '[]', 'Team[members=[Alice]]', 'Alice'],
      answer: 0,
      explanation: {
        en: 'The record stores a reference to the same ArrayList, so the change made through names is visible through team.members(). Record immutability is not deep.',
        da: 'Recorden gemmer en reference til den samme ArrayList, så ændringen via names kan ses gennem team.members(). Recordens uforanderlighed er altså ikke dyb.',
      },
    }),
    retire(b.single({
      slug: 'defensive-copy-purpose',
      section: 'Mutable Components',
      prompt: {
        en: 'A Team record has the constructor members = List.copyOf(members). What does this achieve?',
        da: 'En Team-record har konstruktøren members = List.copyOf(members). Hvad opnår det?',
      },
      code: 'record Team(List<String> members) {\n    Team {\n        members = List.copyOf(members);\n    }\n}',
      options: [
        {
          en: 'The record keeps an unmodifiable copy, so later changes to the original list are not visible.',
          da: 'Recorden beholder en uforanderlig kopi, så senere ændringer i den oprindelige liste ikke ses.',
        },
        {
          en: 'The original list becomes unmodifiable for the code that created it.',
          da: 'Den oprindelige liste bliver uforanderlig for den kode, der oprettede den.',
        },
        {
          en: 'The caller can no longer add elements to the list variable it passed in.',
          da: 'Den kaldende kode kan ikke længere tilføje elementer til den liste, den sendte ind.',
        },
        {
          en: 'The list is printed without square brackets.',
          da: 'Listen bliver udskrevet uden kantede parenteser.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'List.copyOf makes a separate list that cannot be changed through team.members(). The list variable that was passed in is unchanged and still mutable.',
        da: 'List.copyOf laver en separat liste, som ikke kan ændres gennem team.members(). Den liste, der blev sendt ind, er uændret og stadig foranderlig.',
      },
    })),
    b.single({
      slug: 'defensive-copy-purpose-unmodifiable-list',
      section: 'Mutable Components',
      prompt: {
        en: 'A Team record has the constructor members = List.copyOf(members). The caller passes a mutable list that is not null and holds no null elements. What does this achieve?',
        da: 'En Team-record har konstruktøren members = List.copyOf(members). Den kaldende kode sender en foranderlig liste ind, der ikke er null og ikke indeholder null-elementer. Hvad opnår det?',
      },
      code: 'record Team(List<String> members) {\n    Team {\n        members = List.copyOf(members);\n    }\n}',
      options: [
        {
          en: 'The record keeps an unmodifiable list, so later changes to the original list are not visible.',
          da: 'Recorden beholder en liste, der ikke kan ændres, så senere ændringer i den oprindelige liste ikke ses.',
        },
        {
          en: 'The original list becomes unmodifiable for the code that created it.',
          da: 'Den oprindelige liste bliver uforanderlig for den kode, der oprettede den.',
        },
        {
          en: 'The caller can no longer add elements to the list variable it passed in.',
          da: 'Den kaldende kode kan ikke længere tilføje elementer til den liste, den sendte ind.',
        },
        {
          en: 'The list is printed without square brackets.',
          da: 'Listen bliver udskrevet uden kantede parenteser.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'List.copyOf makes a separate list that cannot be changed through team.members(). The list variable that was passed in is unchanged and still mutable. The copy is shallow, so mutable elements inside the list are still shared with the original.',
        da: 'List.copyOf laver en separat liste, som ikke kan ændres gennem team.members(). Den liste, der blev sendt ind, er uændret og stadig foranderlig. Kopien er overfladisk, så foranderlige elementer inde i listen deles stadig med originalen.',
      },
    }),
    b.typed({
      slug: 'copy-of-in-constructor',
      section: 'Mutable Components',
      prompt: {
        en: 'Complete the record\u2019s constructor block so it keeps its own unmodifiable copy of the list.',
        da: 'Udfyld recordens konstruktørblok, så den beholder sin egen uforanderlige kopi af listen.',
      },
      code: 'import java.util.List;\n\nrecord Team(List<String> members) {\n    Team {\n{{answer}}\n    }\n}',
      expected: 'members = List.copyOf(members);',
      codeCheck:
        'import java.util.*;\n\nrecord Team(List<String> members) {\n    Team {\n        {{answer}}\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> names = new ArrayList<>();\n        names.add("Alice");\n        Team team = new Team(names);\n        names.add("Bob");\n        if (team.members().size() != 1) throw new AssertionError("copy not taken");\n        try {\n            team.members().add("Carol");\n            throw new AssertionError("list still modifiable");\n        } catch (UnsupportedOperationException e) {\n            // expected\n        }\n        Team other = new Team(List.of("A", "B"));\n        if (other.members().size() != 2) throw new AssertionError("other list");\n    }\n}',
      explanation: {
        en: 'Reassign the parameter members. List.copyOf returns an unmodifiable list, and the compact constructor then initialises the field from that parameter; without the assignment the record keeps the caller\u2019s mutable list.',
        da: 'Tildel parameteren members den nye liste. List.copyOf returnerer en uforanderlig liste, og den kompakte konstruktør bruger derefter parameteren til at initialisere feltet; uden tildelingen beholder recorden den liste, som den kaldende kode kan ændre.',
      },
    }),
    retire(b.multi({
      slug: 'mutable-component-statements',
      section: 'Mutable Components',
      prompt: {
        en: 'Which statements about a record with an ArrayList component are true? Select all that apply.',
        da: 'Hvilke udsagn om en record med en ArrayList-komponent er sande? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Changing the original list after construction can change what team.members() returns.',
          da: 'Ændringer i den oprindelige liste efter oprettelsen kan ses gennem team.members().',
        },
        { en: 'List.copyOf(members) stores an unmodifiable copy.', da: 'List.copyOf(members) gemmer en uforanderlig kopi.' },
        {
          en: 'The record\u2019s ArrayList component can be assigned a new list after construction.',
          da: 'Recordens ArrayList-komponent kan tildeles en ny liste efter oprettelsen.',
        },
        {
          en: 'List.copyOf also protects against later changes to mutable objects inside the list.',
          da: 'List.copyOf beskytter også mod senere ændringer af foranderlige objekter inde i listen.',
        },
        {
          en: 'A record with a mutable component is deeply immutable.',
          da: 'En record med en foranderlig komponent er dybt uforanderlig.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A record is only shallowly immutable: copying the list protects the list itself, but mutable elements inside it still need their own copies.',
        da: 'En record er kun overfladisk uforanderlig: en kopi af listen beskytter listen selv, men foranderlige elementer inde i den skal stadig kopieres hver for sig.',
      },
    })),
    retire(b.multi({
      slug: 'mutable-component-statements-list-component',
      section: 'Mutable Components',
      prompt: {
        en: 'A `Team` record has a `List<String>` component named `members`. The caller passes an `ArrayList<String>` with no null elements. Which statements are true about storing the original list or storing a copy? Select all that apply.',
        da: 'En `Team`-record har komponenten `members` af typen `List<String>`. Den kaldende kode giver konstruktøren en `ArrayList<String>` uden null-elementer. Hvilke udsagn er sande om at gemme den oprindelige liste eller en kopi? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Changing the original list after construction can change what team.members() returns.',
          da: 'Ændringer i den oprindelige liste efter oprettelsen kan ses gennem team.members().',
        },
        {
          en: 'In the compact constructor, members = List.copyOf(members); assigns the copy to the component.',
          da: 'Med `members = List.copyOf(members);` i den kompakte konstruktør ender kopien i komponenten.',
        },
        {
          en: 'The record\u2019s List component can be assigned a new list after construction.',
          da: 'Recordens List-komponent kan tildeles en ny liste efter oprettelsen.',
        },
        {
          en: 'List.copyOf also protects against later changes to mutable objects inside the list.',
          da: 'List.copyOf beskytter også mod senere ændringer af foranderlige objekter inde i listen.',
        },
        {
          en: 'A record with a mutable component is deeply immutable.',
          da: 'En record med en foranderlig komponent er dybt uforanderlig.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'If `Team` stores the original list, later edits are visible through `team.members()`. Assigning `List.copyOf(members)` changes the constructor parameter; at the end of the compact constructor Java stores that value in the field. The stored list cannot be edited and does not track the original list. A list copy does not copy mutable elements.',
        da: 'Hvis `Team` gemmer den oprindelige liste, kan senere ændringer ses gennem `team.members()`. Tildelingen med `List.copyOf(members)` ændrer konstruktørens parameter. Når den kompakte konstruktør slutter, gemmer Java værdien i feltet. Den gemte liste kan ikke ændres og følger ikke ændringer i den oprindelige liste. En listekopi kopierer ikke foranderlige elementer.',
      },
    })),
    b.multi({
      slug: 'mutable-component-statements-list-component-copy-parameter',
      section: 'Mutable Components',
      prompt: {
        en: 'A `Team` record has a `List<String>` component named `members`. The caller passes an `ArrayList<String>` with no null elements. Which statements are true? Select all that apply.',
        da: 'En `Team`-record har komponenten `members` af typen `List<String>`. Konstruktøren får en `ArrayList<String>` uden null-elementer. Hvilke udsagn er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'If the record stores the original list, the caller can add names that team.members() will then show.', da: 'Hvis recorden gemmer den oprindelige liste, kan kaldende kode tilføje navne, som derefter ses via team.members().' },
        { en: 'In a compact constructor, members = List.copyOf(members); replaces the parameter value before Java initializes the field.', da: 'I en kompakt konstruktør erstatter members = List.copyOf(members); parameterens værdi, før Java initialiserer feltet.' },
        { en: 'An existing Team can be given a new members list by reassigning its field.', da: 'En eksisterende Team-record kan få en ny liste ved at tildele feltet members en ny værdi.' },
        { en: 'List.copyOf returns a list that the caller can append names to through team.members().', da: 'List.copyOf returnerer en liste, som kaldende kode kan tilføje navne til via team.members().' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A record’s component field is final, but a stored `ArrayList` can still change. `List.copyOf` gives an unmodifiable list. The assignment inside the compact constructor changes the parameter, and Java initializes the field from that parameter when the constructor body ends.',
        da: 'Feltet for en record-komponent er `final`, men en gemt `ArrayList` kan stadig ændres. `List.copyOf` giver en liste, der ikke kan ændres. Tildelingen i den kompakte konstruktør ændrer parameteren. Java initialiserer feltet med parameterens værdi, når konstruktørens krop slutter.',
      },
    }),

    b.bug({
      slug: 'copy-not-assigned',
      section: 'Mutable Components',
      prompt: {
        en: 'The record should keep its own copy of the list, but changes to the original list are still visible through team.members(). Mark the line with the bug.',
        da: 'Recorden skal beholde sin egen kopi af listen, men ændringer i den oprindelige liste kan stadig ses gennem team.members(). Markér linjen med fejlen.',
      },
      code: 'import java.util.List;\n\nrecord Team(List<String> members) {\n    Team {\n        List.copyOf(members);\n    }\n}',
      line: 5,
      explanation: {
        en: 'List.copyOf creates a copy, but line 5 throws it away. Reassign the parameter members: members = List.copyOf(members); The compact constructor then initialises the field from that parameter.',
        da: 'List.copyOf opretter en kopi, men linje 5 kaster den væk. Tildel parameteren members den nye liste: members = List.copyOf(members); Den kompakte konstruktør bruger derefter parameteren til at initialisere feltet.',
      },
    }),

    // Printing Records
    b.output({
      slug: 'book-print-format',
      section: 'Printing Records',
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        System.out.println(book);\n    }\n}',
      options: [
        'Book[title=The Hobbit, author=J.R.R. Tolkien, year=1937]',
        'Book(title=The Hobbit, author=J.R.R. Tolkien, year=1937)',
        '{title=The Hobbit, author=J.R.R. Tolkien, year=1937}',
        'Book@4e50df2e',
      ],
      answer: 0,
      explanation: {
        en: 'In the JDK, a record has a built-in readable output: the type name, then every component as name=value in square brackets, in declaration order. The exact format is a detail of the implementation.',
        da: 'I JDK\u2019et har en record en indbygget læsbar udskrift: typenavnet og derefter hver komponent som navn=værdi i kantede parenteser, i deklarationens rækkefølge. Det præcise format er en detalje i implementeringen.',
      },
    }),
    b.match({
      slug: 'printed-forms-match',
      section: 'Printing Records',
      prompt: {
        en: 'Point is declared as record Point(int x, int y), and Book as record Book(String title, String author, int year). Match each instance to what printing it shows.',
        da: 'Point er deklareret som record Point(int x, int y), og Book som record Book(String title, String author, int year). Match hver instans med det, der bliver udskrevet, når den printes.',
      },
      pairs: [
        [{ code: 'new Point(3, 7)' }, { en: 'Point[x=3, y=7]', da: 'Point[x=3, y=7]' }],
        [{ code: 'new Point(-1, 0)' }, { en: 'Point[x=-1, y=0]', da: 'Point[x=-1, y=0]' }],
        [
          { code: 'new Book("Dune", "Frank Herbert", 1965)' },
          { en: 'Book[title=Dune, author=Frank Herbert, year=1965]', da: 'Book[title=Dune, author=Frank Herbert, year=1965]' },
        ],
      ],
      explanation: {
        en: 'The output uses the type name and the component names from the declaration, with each value after name=. The values appear in the same order as the components.',
        da: 'Udskriften bruger typenavnet og komponentnavnene fra deklarationen, med hver værdi efter navn=. Værdierne står i samme rækkefølge som komponenterne.',
      },
    }),

    b.output({
      slug: 'print-concatenated-record',
      section: 'Printing Records',
      code: 'record Point(int x, int y) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point start = new Point(3, 7);\n        System.out.println("Start: " + start);\n    }\n}',
      options: [
        'Start: Point[x=3, y=7]',
        'Start: Point(3, 7)',
        'Start: 3, 7',
        'Start: Point@1b6d3586',
      ],
      answer: 0,
      explanation: {
        en: 'Joining a record with a `String` uses the record’s built-in text form. The output is `Start: Point[x=3, y=7]`.',
        da: 'Når en record sættes sammen med en `String`, bruges recordens indbyggede tekstform. Koden udskriver `Start: Point[x=3, y=7]`.',
      },
    }),

    retire(b.multi({
      slug: 'printed-form-contents',
      section: 'Printing Records',
      prompt: {
        en: 'Which are true about the text a record produces when printed? Select all that apply.',
        da: 'Hvilke udsagn er sande om den tekst, en record giver, når den udskrives? Vælg alle, der passer.',
      },
      options: [
        { en: 'It starts with the record type name.', da: 'Den starter med record-typens navn.' },
        { en: 'It lists each component as name=value.', da: 'Den viser hver komponent som navn=værdi.' },
        { en: 'The components appear in declaration order.', da: 'Komponenterne står i deklarationens rækkefølge.' },
        { en: 'It shows the object\u2019s memory address.', da: 'Den viser objektets hukommelsesadresse.' },
        { en: 'It includes only the components that are not null.', da: 'Den medtager kun de komponenter, der ikke er null.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The built-in output is Type[first=value, second=value, ...] in declaration order, with every component shown. It does not print an address the way a plain class does.',
        da: 'Den indbyggede udskrift er Type[første=værdi, anden=værdi, ...] i deklarationens rækkefølge med alle komponenter. Den udskriver ikke en adresse, som en almindelig klasse gør.',
      },
    })),
    b.multi({
      slug: 'printed-form-contents-jdk',
      section: 'Printing Records',
      prompt: {
        en: 'For this record, using the JDK-generated toString(), which statements describe the displayed output? Select all that apply.',
        da: 'Hvilke udsagn beskriver udskriften for denne record med JDK\u2019ets genererede `toString()`? Vælg alle, der passer.',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        System.out.println(book);\n    }\n}',
      options: [
        { en: 'It starts with the record type name.', da: 'Den starter med record-typens navn.' },
        { en: 'It lists each component as name=value.', da: 'Den viser hver komponent som navn=værdi.' },
        { en: 'The components appear in declaration order.', da: 'Komponenterne står i deklarationens rækkefølge.' },
        { en: 'It shows the object\u2019s memory address.', da: 'Den viser objektets hukommelsesadresse.' },
        { en: 'It includes only the components that are not null.', da: 'Den medtager kun de komponenter, der ikke er null.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The generated toString() of this record prints the type name and each component as name=value in declaration order: Book[title=The Hobbit, author=J.R.R. Tolkien, year=1937]. The exact format is a detail of the JDK implementation, and a plain class prints an address instead.',
        da: 'Den genererede toString() for denne record udskriver typenavnet og hver komponent som navn=værdi i deklarationens rækkefølge: Book[title=The Hobbit, author=J.R.R. Tolkien, year=1937]. Det præcise format er en detalje i JDK-implementeringen, og en almindelig klasse udskriver i stedet en adresse.',
      },
    }),

    // Comparing Records
    b.output({
      slug: 'equals-same-values',
      section: 'Comparing Records',
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book1 = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book book2 = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book book3 = new Book("Dune", "Frank Herbert", 1965);\n        System.out.println(book1.equals(book2));\n        System.out.println(book1.equals(book3));\n    }\n}',
      options: ['true\nfalse', 'false\ntrue', 'true\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: 'equals() compares the stored values. book1 and book2 share the same title, author and year, while book3 has different values.',
        da: 'equals() sammenligner de gemte værdier. book1 og book2 har samme title, author og year, mens book3 har andre værdier.',
      },
    }),
    b.matrix({
      slug: 'point-equality-matrix',
      section: 'Comparing Records',
      prompt: {
        en: 'Point is declared as record Point(int x, int y). Each row compares two Point records with equals(). Is the result true or false?',
        da: 'Point er deklareret som record Point(int x, int y). Hver række sammenligner to Point-records med equals(). Er resultatet sandt eller falsk?',
      },
      rows: [
        [{ en: 'new Point(3, 7).equals(new Point(3, 7))', da: 'new Point(3, 7).equals(new Point(3, 7))' }, 0],
        [{ en: 'new Point(3, 7).equals(new Point(7, 3))', da: 'new Point(3, 7).equals(new Point(7, 3))' }, 1],
        [{ en: 'new Point(3, 7).equals(new Point(3, 8))', da: 'new Point(3, 7).equals(new Point(3, 8))' }, 1],
        [
          { en: 'new Point(3, 7) and a second new Point(3, 7) are equal even though they are separate objects.', da: 'new Point(3, 7) og et andet new Point(3, 7) er ens, selv om de er to forskellige objekter.' },
          0,
        ],
      ],
      explanation: {
        en: 'Two records of the same type are equal when all corresponding component values are equal. Order matters: Point(3, 7) is not the same as Point(7, 3), and two separately created records with the same values are equal.',
        da: 'To records af samme type er ens, når alle tilsvarende komponentværdier er ens. Rækkefølgen betyder noget: Point(3, 7) er ikke det samme som Point(7, 3), og to separat oprettede records med samme værdier er ens.',
      },
    }),

    b.typed({
      slug: 'equals-expression',
      section: 'Comparing Records',
      prompt: {
        en: 'Write the expression that is true when book1 and book2 hold the same values. Use the method records provide for value comparison.',
        da: 'Skriv udtrykket, der er sandt, når book1 og book2 indeholder de samme værdier. Brug den metode, records stiller til rådighed til værdisammenligning.',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    static boolean sameBook(Book book1, Book book2) {\n        return {{answer}};\n    }\n}',
      expected: 'book1.equals(book2)',
      alternatives: ['book2.equals(book1)'],
      codeCheck:
        'record Book(String title, String author, int year) {}\n\npublic class Main {\n    static boolean sameBook(Book book1, Book book2) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        Book first = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book copy = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book other = new Book("Dune", "Frank Herbert", 1965);\n        if (!sameBook(first, copy)) throw new AssertionError("equal pair");\n        if (sameBook(first, other)) throw new AssertionError("different pair");\n        if (!sameBook(other, other)) throw new AssertionError("same instance");\n    }\n}',
      explanation: {
        en: 'equals() on a record compares the stored component values, so first.equals(copy) is true even though they are separate objects.',
        da: 'equals() på en record sammenligner de gemte komponentværdier, så first.equals(copy) er true, selv om de er to forskellige objekter.',
      },
    }),
    b.single({
      slug: 'updated-not-equal-to-original',
      section: 'Comparing Records',
      prompt: {
        en: 'book holds The Hobbit from 1937. updated is built from book.title() and book.author() but with year 1938. What does updated.equals(book) return?',
        da: 'book indeholder The Hobbit fra 1937. updated er bygget fra book.title() og book.author(), men med year 1938. Hvad returnerer updated.equals(book)?',
      },
      code: 'record Book(String title, String author, int year) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book book = new Book("The Hobbit", "J.R.R. Tolkien", 1937);\n        Book updated = new Book(book.title(), book.author(), 1938);\n        System.out.println(updated.equals(book));\n    }\n}',
      options: [
        { en: 'false, because the year components differ.', da: 'false, fordi year-komponenterne er forskellige.' },
        { en: 'true, because both records have the same title and author.', da: 'true, fordi begge records har samme title og author.' },
        { en: 'true, because updated was built from book.', da: 'true, fordi updated blev bygget ud fra book.' },
        { en: 'The code does not compile, because equals cannot take a Book.', da: 'Koden kan ikke kompilere, fordi equals ikke kan tage en Book.' },
      ],
      answer: 0,
      explanation: {
        en: 'Two records of the same type are equal only when every corresponding value is equal. Title and author match, but 1938 is not 1937, so the result is false.',
        da: 'To records af samme type er kun ens, når alle tilsvarende værdier er ens. Title og author passer, men 1938 er ikke 1937, så resultatet er false.',
      },
    }),

    // Another Example
    b.matrix({
      slug: 'point-example-values',
      section: 'Another Example',
      prompt: {
        en: 'With record Point(int x, int y) declared, the code creates Point start = new Point(3, 7) and prints start.x() and start.y(). Is each statement true or false?',
        da: 'Når `Point` er erklæret som record Point(int x, int y), opretter koden Point start = new Point(3, 7) og udskriver start.x() og start.y(). Er hvert udsagn sandt eller falsk?',
      },
      rows: [
        [{ en: 'start.x() returns the int 3.', da: 'start.x() returnerer int-værdien 3.' }, 0],
        [{ en: 'start.y() returns the int 7.', da: 'start.y() returnerer int-værdien 7.' }, 0],
        [{ en: 'start.x() returns a String.', da: 'start.x() returnerer en String.' }, 1],
        [{ en: 'new Point(3, 7) passes 3 to x and 7 to y.', da: 'new Point(3, 7) sender 3 til x og 7 til y.' }, 0],
        [
          { en: 'System.out.println(start) prints one line: 3', da: 'System.out.println(start) udskriver én linje: 3' },
          1,
        ],
      ],
      explanation: {
        en: 'start.x() and start.y() return the two int components, and the arguments follow the declaration order. Printing start itself would show Point[x=3, y=7], not a single number.',
        da: 'start.x() og start.y() returnerer de to int-komponenter, og argumenterne følger deklarationens rækkefølge. Printes start direkte, vises Point[x=3, y=7], ikke et enkelt tal.',
      },
    }),
    b.categorise({
      slug: 'what-records-suit',
      section: 'Another Example',
      prompt: {
        en: 'Sort each item by whether it is naturally a record or just a single value.',
        da: 'Sortér hvert element efter, om det naturligt er en record eller blot en enkelt værdi.',
      },
      categories: [
        { en: 'Naturally a record: several related values', da: 'Naturligt en record: flere beslægtede værdier' },
        { en: 'Just a single value', da: 'Blot en enkelt værdi' },
      ],
      items: [
        [{ en: 'A coordinate with x and y', da: 'En koordinat med x og y' }, 0],
        [{ en: 'A book with title, author and year', da: 'En bog med title, author og year' }, 0],
        [{ en: 'A student with name, age and student number', da: 'En studerende med navn, alder og studienummer' }, 0],
        [{ en: 'A product with name and price', da: 'Et produkt med navn og pris' }, 0],
        [{ en: 'The number of items in a shopping cart', da: 'Antallet af varer i en indkøbskurv' }, 1],
        [{ en: 'Whether a number is even', da: 'Om et tal er lige' }, 1],
        [{ en: 'A loop counter', da: 'En tæller i en løkke' }, 1],
      ],
      explanation: {
        en: 'Records are useful when several values naturally belong together, as with books, students, coordinates, products, addresses and measurements. A count, a yes/no answer or a counter is already one value.',
        da: 'Records er nyttige, når flere værdier naturligt hører sammen, som bøger, studerende, koordinater, produkter, adresser og målinger. Et antal, et ja/nej-svar eller en tæller er allerede én værdi.',
      },
    }),
    b.single({
      slug: 'two-points-scenario',
      section: 'Another Example',
      prompt: {
        en: 'A program needs a start point and an end point, each with an x and a y coordinate. Which design uses a record well?',
        da: 'Et program skal have et startpunkt og et slutpunkt, som hver har en x- og en y-koordinat. Hvilket design bruger en record godt?',
      },
      options: [
        {
          en: 'Declare record Point(int x, int y) and create two instances, one for each point.',
          da: 'Deklarér record Point(int x, int y) og opret to instanser, én for hvert punkt.',
        },
        {
          en: 'Declare record Point(int x1, int y1, int x2, int y2) and create one instance.',
          da: 'Deklarér record Point(int x1, int y1, int x2, int y2) og opret én instans.',
        },
        {
          en: 'Store all four coordinates in one String.',
          da: 'Gem alle fire koordinater i én String.',
        },
        {
          en: 'Declare four separate int variables and no record.',
          da: 'Deklarér fire separate int-variabler og ingen record.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A record groups the values that belong to one point, so two points become two instances of Point. One record with four components mixes two points together.',
        da: 'En record samler de værdier, der hører til ét punkt, så to punkter bliver to instanser af Point. Én record med fire komponenter blander to punkter sammen.',
      },
    }),
  ],
};
