import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.28-uml-unified-modeling-language';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s13']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Class Structure
    b.multi({
      slug: 'uml-characteristics',
      section: 'Class Structure',
      prompt: {
        en: 'A team is starting a project in an unfamiliar language. Which statements describe UML? Select all that apply.',
        da: 'Et team starter et projekt på et ukendt sprog. Hvilke udsagn beskriver UML? Vælg alle, der passer.',
      },
      options: [
        { en: 'It represents software with diagrams.', da: 'Det repræsenterer software med diagrammer.' },
        { en: 'Its symbols have consistent, standardised meanings.', da: 'Dets symboler har ensartede, standardiserede betydninger.' },
        { en: 'It works across languages such as Java and C#.', da: 'Det virker på tværs af sprog som Java og C#.' },
        { en: 'It is executed directly, so it replaces the program code.', da: 'Det eksekveres direkte og erstatter derfor programkoden.' },
        { en: 'It specifies the exact statements inside each method.', da: 'Det fastlægger de præcise sætninger inde i hver metode.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'UML is a visual, standardised and language-independent design language. It is a blueprint, not executable code, and it does not show method bodies.',
        da: 'UML er et visuelt, standardiseret og sproguafhængigt designsprog. Det er en blueprint, ikke eksekverbar kode, og det viser ikke metodekroppe.',
      },
    }),
    b.single({
      slug: 'static-member-notation',
      section: 'Class Structure',
      prompt: {
        en: 'In standard UML, how is a static field or method marked in a class box?',
        da: 'Hvordan markeres et statisk felt eller en statisk metode i standard-UML i en klasseboks?',
      },
      options: [
        { en: 'The member is underlined.', da: 'Medlemmet er understreget.' },
        { en: 'The member is italicised.', da: 'Medlemmet er kursiveret.' },
        { en: 'The member gets a $ suffix.', da: 'Medlemmet får suffikset $.' },
        { en: 'The member gets a filled diamond.', da: 'Medlemmet får en fyldt diamant.' },
      ],
      answer: 0,
      explanation: {
        en: 'Standard UML underlines static members. Italic marks an abstract method, $ is Mermaid’s marker for static, and a diamond belongs to aggregation or composition.',
        da: 'Standard-UML understreger statiske medlemmer. Kursiv markerer en abstrakt metode, $ er Mermaids markering for static, og en diamant hører til aggregation eller composition.',
      },
    }),
    b.single({
      slug: 'activity-diagram-workflow',
      section: 'Class Structure',
      prompt: {
        en: 'A team wants to model the steps of an order-handling workflow. Which UML diagram type is intended for workflows?',
        da: 'Et team vil modellere trinnene i et arbejdsforløb til ordrehåndtering. Hvilken UML-diagramtype er beregnet til arbejdsforløb?',
      },
      options: [
        { en: 'Activity diagram', da: 'Activity-diagram' },
        { en: 'Class diagram', da: 'Klassediagram' },
        { en: 'Object diagram', da: 'Objekt-diagram' },
        { en: 'State machine diagram', da: 'State machine-diagram' },
      ],
      answer: 0,
      explanation: {
        en: 'Activity diagrams show workflows. Class diagrams show structure, object diagrams show instances, and state machine diagrams show states and transitions.',
        da: 'Activity-diagrammer viser arbejdsforløb. Klassediagrammer viser struktur, objekt-diagrammer viser instanser, og state machine-diagrammer viser tilstande og overgange.',
      },
    }),
    b.match({
      slug: 'diagram-types',
      section: 'Class Structure',
      prompt: {
        en: 'Match each UML diagram type with what it shows.',
        da: 'Match hver UML-diagramtype med det, den viser.',
      },
      pairs: [
        [{ en: 'class diagram', da: 'klassediagram' }, { en: 'Classes, their members and relationships (structure)', da: 'Klasser, deres medlemmer og relationer (struktur)' }],
        [{ en: 'object diagram', da: 'objekt-diagram' }, { en: 'Instances rather than the classes themselves', da: 'Instanser i stedet for klasserne selv' }],
        [{ en: 'use case diagram', da: 'use case-diagram' }, { en: 'How users interact with the system', da: 'Hvordan brugere interagerer med systemet' }],
        [{ en: 'sequence diagram', da: 'sekvensdiagram' }, { en: 'The order of interactions', da: 'Rækkefølgen af interaktioner' }],
        [{ en: 'state machine diagram', da: 'state machine-diagram' }, { en: 'States and transitions', da: 'Tilstande og overgange' }],
      ],
      explanation: {
        en: 'A class diagram shows structure, an object diagram shows instances, a use case diagram shows user interactions, a sequence diagram shows interaction order, and a state machine diagram shows states and transitions.',
        da: 'Et klassediagram viser struktur, et objekt-diagram viser instanser, et use case-diagram viser brugerinteraktioner, et sekvensdiagram viser rækkefølgen af interaktioner, og et state machine-diagram viser tilstande og overgange.',
      },
    }),
    b.single({
      slug: 'diagram-shows-what-not-how',
      section: 'Class Structure',
      prompt: {
        en: 'The class diagram shows a Person class with the entry + setAge(age: int): void. What does that entry tell you?',
        da: 'Klassediagrammet viser en Person-klasse med linjen + setAge(age: int): void. Hvad fortæller den linje?',
      },
      code: '+-----------------------------+\n|           Person            |\n+-----------------------------+\n| - name: String              |\n| - age: int                  |\n+-----------------------------+\n| + setAge(age: int): void    |\n+-----------------------------+',
      options: [
        {
          en: 'The method is public, takes an int and returns nothing; its body is not shown.',
          da: 'Metoden er public, tager en int og returnerer intet; dens krop vises ikke.',
        },
        {
          en: 'The method is private and takes an int parameter.',
          da: 'Metoden er private og tager en int-parameter.',
        },
        {
          en: 'The method is public and returns an int, because the parameter is an int.',
          da: 'Metoden er public og returnerer en int, fordi parameteren er en int.',
        },
        {
          en: 'The method is public and takes no parameters.',
          da: 'Metoden er public og tager ingen parametre.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A class diagram describes what the class contains: visibility, name, parameters and return type. It does not show how the method is implemented, so the body is invisible.',
        da: 'Et klassediagram beskriver, hvad klassen indeholder: synlighed, navn, parametre og returtype. Det viser ikke, hvordan metoden er implementeret, så kroppen er ikke synlig.',
      },
    }),
    b.match({
      slug: 'visibility-symbols',
      section: 'Class Structure',
      prompt: {
        en: 'Match each UML visibility symbol to the access it represents when the diagram describes Java code.',
        da: 'Match hvert UML-symbol med den adgang, det repræsenterer i et diagram over Java-kode.',
      },
      pairs: [
        [{ code: '+' }, { en: 'Public: other classes can use it', da: 'Public: andre klasser kan bruge den' }],
        [{ code: '-' }, { en: 'Private: only the class itself can use it', da: 'Private: kun klassen selv kan bruge den' }],
        [{ code: '#' }, { en: 'Protected: subclasses and the package can use it', da: 'Protected: subklasser og pakken kan bruge den' }],
        [{ code: '~' }, { en: 'Package-private: no modifier, the package can use it', da: 'Package-private: ingen modifikator, pakken kan bruge den' }],
      ],
      explanation: {
        en: '`+` means public, `-` means private, `#` means protected, and `~` means package visibility. In Java, `protected` also allows access from the same package, and a member with no access modifier normally has package access.',
        da: '`+` betyder public, `-` betyder private, `#` betyder protected, og `~` betyder pakkesynlighed. I Java giver `protected` også adgang fra samme pakke, og et medlem uden adgangsmodifikator har normalt pakkeadgang.',
      },
    }),
    b.single({
      slug: 'standard-uml-attribute',
      section: 'Class Structure',
      prompt: {
        en: 'Which line is a correct standard UML attribute for a private double field named radius?',
        da: 'Hvilken linje er den korrekte standard-UML-attribut for et privat double-felt med navnet radius?',
      },
      options: [
        { en: '- radius: double', da: '- radius: double' },
        { en: '-double radius', da: '-double radius' },
        { en: '+ radius: double', da: '+ radius: double' },
        { en: 'private double radius;', da: 'private double radius;' },
      ],
      answer: 0,
      explanation: {
        en: 'Standard UML writes the visibility, then name: Type, so - radius: double is correct. -double radius is the Mermaid style, + changes the visibility, and the last option is Java rather than UML.',
        da: 'Standard-UML skriver synlighed og derefter navn: Type, så - radius: double er korrekt. -double radius er Mermaid-stilen, + ændrer synligheden, og den sidste mulighed er Java og ikke UML.',
      },
    }),
    b.matrix({
      slug: 'class-box-compartments',
      section: 'Class Structure',
      prompt: {
        en: 'Is each statement about the three compartments of a class box true or false?',
        da: 'Er hvert udsagn om de tre sektioner i en klasseboks sandt eller falsk?',
      },
      rows: [
        [{ en: 'The class name is written in the top compartment.', da: 'Klassens navn står i den øverste sektion.' }, 0],
        [{ en: 'Attributes are listed in the middle compartment.', da: 'Attributter står i den midterste sektion.' }, 0],
        [{ en: 'Constructors and methods are listed in the bottom compartment.', da: 'Konstruktører og metoder står i den nederste sektion.' }, 0],
        [{ en: 'A class name is prefixed with + or - like a member.', da: 'Et klassenavn skrives med + eller - foran ligesom et medlem.' }, 1],
        [{ en: 'A diagram may omit details that are not relevant to what it shows.', da: 'Et diagram må udelade detaljer, der ikke er relevante for det, det viser.' }, 0],
      ],
      explanation: {
        en: 'The compartments are name, attributes and operations. The class name has no visibility symbol, and a diagram may leave out details that do not serve its purpose.',
        da: 'Sektionerne er navn, attributter og operationer. Klassenavnet har intet synlighedssymbol, og et diagram må udelade detaljer, der ikke tjener dets formål.',
      },
    }),
    b.typed({
      slug: 'uml-private-field',
      section: 'Class Structure',
      prompt: {
        en: 'The standard UML attribute - balance: double describes a field in Account. Write the Java field declaration, keeping the field private and the type double.',
        da: 'Standard-UML-attributten - balance: double beskriver et felt i Account. Skriv Java-deklarationen, så feltet forbliver private og har typen double.',
      },
      code: 'public class Account {\n    {{answer}}\n\n    public double getBalance() {\n        return balance;\n    }\n}',
      expected: 'private double balance;',
      alternatives: ['private double balance = 0.0;'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) throws Exception {\n        var field = Account.class.getDeclaredField("balance");\n        if (field.getType() != double.class) throw new AssertionError("type");\n        if (!java.lang.reflect.Modifier.isPrivate(field.getModifiers())) throw new AssertionError("not private");\n        Account account = new Account();\n        field.setAccessible(true);\n        field.setDouble(account, 12.5);\n        if (account.getBalance() != 12.5) throw new AssertionError("value");\n    }\n}\n\nclass Account {\n    {{answer}}\n\n    public double getBalance() {\n        return balance;\n    }\n}',
      explanation: {
        en: 'The minus sign means `private`. Java puts the type before the name, as in `private double balance;`. UML puts the name first.',
        da: 'Minustegnet betyder `private`. I Java står typen før navnet, som i `private double balance;`. I UML står navnet først.',
      },
    }),
    b.single({
      slug: 'constructor-not-method',
      section: 'Class Structure',
      prompt: {
        en: 'BankAccount already has the constructor BankAccount(String owner). Which additional declaration is also a constructor, not an ordinary method?',
        da: 'BankAccount har allerede konstruktøren BankAccount(String owner). Hvilken ekstra deklaration er også en konstruktør og ikke en almindelig metode?',
      },
      options: [
        { en: 'public BankAccount(String owner, double balance)', da: 'public BankAccount(String owner, double balance)' },
        { en: 'public void BankAccount(String owner, double balance)', da: 'public void BankAccount(String owner, double balance)' },
        { en: 'public double BankAccount(String owner)', da: 'public double BankAccount(String owner)' },
        { en: 'public BankAccount deposit(double amount)', da: 'public BankAccount deposit(double amount)' },
      ],
      answer: 0,
      explanation: {
        en: 'A constructor carries the class name and no return type, so the two-parameter version is an overload. void or double in front turns the declaration into an ordinary method, and the last option has an extra name before the parentheses.',
        da: 'En konstruktør har klassens navn og ingen returtype, så versionen med to parametre er en overloading. void eller double foran gør deklarationen til en almindelig metode, og den sidste mulighed har et ekstra navn før parenteserne.',
      },
    }),
    b.single({
      slug: 'class-name-pascal-case',
      section: 'Class Structure',
      prompt: {
        en: 'A student adds a class for a student record to a class diagram. Which name follows the common Java class-naming convention?',
        da: 'En studerende tilføjer en klasse, der repræsenterer en studenterregistrering, til et klassediagram. Hvilket navn følger den almindelige navngivningskonvention for Java-klasser?',
      },
      options: [
        { en: 'StudentRecord', da: 'StudentRecord' },
        { en: 'studentRecord', da: 'studentRecord' },
        { en: 'student_record', da: 'student_record' },
        { en: '-studentRecord', da: '-studentRecord' },
      ],
      answer: 0,
      explanation: {
        en: 'Java class names commonly use PascalCase, such as Person or BankAccount; class names in UML have no visibility symbol. The other spellings use camelCase, underscores or a member-style prefix.',
        da: 'Java-klassenavne skrives ofte i PascalCase, som Person eller BankAccount; klassenavne i UML har intet synlighedssymbol. De andre stavemåder bruger camelCase, understregninger eller et medlemslignende præfiks.',
      },
    }),
    b.matrix({
      slug: 'constructor-overload-validity',
      section: 'Class Structure',
      prompt: {
        en: 'Is each pair a valid pair of overloaded constructors for Circle?',
        da: 'Er hvert par et gyldigt par overloadede konstruktører til Circle?',
      },
      rows: [
        [{ en: 'Circle(double radius) and Circle(double radius, String color)', da: 'Circle(double radius) og Circle(double radius, String color)' }, 0],
        [{ en: 'Circle(double radius) and Circle(String color, double radius)', da: 'Circle(double radius) og Circle(String color, double radius)' }, 0],
        [{ en: 'Circle(double radius) and Circle(double diameter)', da: 'Circle(double radius) og Circle(double diameter)' }, 1],
        [{ en: 'Circle(double radius) and void Circle(double radius, String color)', da: 'Circle(double radius) og void Circle(double radius, String color)' }, 1],
      ],
      columns: [
        { en: 'Valid overload', da: 'Gyldig overloading' },
        { en: 'Invalid overload', da: 'Ugyldig overloading' },
      ],
      explanation: {
        en: 'Overloads differ in number, types or order of parameters. Two constructors that each take one double collide whatever the parameters are called, and void makes the second declaration a method, not a constructor.',
        da: 'Overloads afviger i antal, typer eller rækkefølge af parametre. To konstruktører, der hver tager en double, kolliderer uanset parametrenes navne, og void gør den anden deklaration til en metode, ikke en konstruktør.',
      },
    }),
    b.typed({
      slug: 'constructor-header',
      section: 'Class Structure',
      prompt: {
        en: 'Write the constructor header that matches the UML operation + Person(name: String, age: int). The body already stores both parameters.',
        da: 'Skriv metodehovedet for konstruktøren, der svarer til UML-operationen + Person(name: String, age: int). Kroppen gemmer allerede de to parametre.',
      },
      code: 'public class Person {\n    private String name;\n    private int age;\n\n    {{answer}} {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public int getAge() {\n        return age;\n    }\n}',
      expected: 'public Person(String name, int age)',
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        Person p = new Person("Ada", 30);\n        if (!"Ada".equals(p.getName())) throw new AssertionError("name");\n        if (p.getAge() != 30) throw new AssertionError("age");\n    }\n}\n\nclass Person {\n    private String name;\n    private int age;\n\n    {{answer}} {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() { return name; }\n    public int getAge() { return age; }\n}',
      explanation: {
        en: 'A constructor has the same name as the class, takes the parameters and has no return type, not even void. The plus sign makes it public.',
        da: 'En konstruktør har samme navn som klassen, tager parametrene og har ingen returtype, ikke engang void. Plusset gør den public.',
      },
    }),
    b.annotate({
      slug: 'class-parts-in-java',
      section: 'Class Structure',
      prompt: {
        en: 'Label each marked part of the Java class with the UML idea it implements.',
        da: 'Sæt den rigtige UML-beskrivelse på hver markeret del af Java-klassen.',
      },
      code: 'public class Report implements Printable {\n    private String title;\n\n    public Report(String title) {\n        this.title = title;\n    }\n\n    @Override\n    public void print() {\n        System.out.println(title);\n    }\n}',
      targets: [
        { text: 'implements Printable', label: 'the interface part' },
        { text: 'private String title;', label: 'the attribute' },
        { text: 'public Report(String title)', label: 'the constructor' },
        { text: 'public void print()', label: 'the operation' },
      ],
      annotations: [
        { en: 'A class realizing an interface', da: 'En klasse, der realiserer et interface' },
        { en: 'A private attribute', da: 'Et privat felt' },
        { en: 'A constructor: class name and no return type', da: 'En konstruktør: klassens navn og ingen returtype' },
        { en: 'A public operation returning void', da: 'En public operation, der returnerer void' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'implements is realization, which UML draws as a dashed line with a hollow triangle. The field is a private attribute (-), the constructor has no return type, and print is a public operation.',
        da: 'implements er realization, som UML tegner som en stiplet linje med en hul trekant. Feltet er et privat attribut (-), konstruktøren har ingen returtype, og print er en public operation.',
      },
    }),
    b.single({
      slug: 'operation-signature-reading',
      section: 'Class Structure',
      prompt: {
        en: 'What does the UML operation + add(a: int, b: int): int say about the method?',
        da: 'Hvad siger UML-operationen + add(a: int, b: int): int om metoden?',
      },
      options: [
        { en: 'It is public, takes two int parameters and returns an int.', da: 'Den er public, tager to int-parametre og returnerer en int.' },
        { en: 'It is private, takes two int parameters and returns nothing.', da: 'Den er private, tager to int-parametre og returnerer intet.' },
        { en: 'It is public, takes one int parameter and returns two ints.', da: 'Den er public, tager én int-parameter og returnerer to ints.' },
        { en: 'It is public and takes no parameters, because the types are optional.', da: 'Den er public og tager ingen parametre, fordi typerne er valgfrie.' },
      ],
      answer: 0,
      explanation: {
        en: 'The plus sign is public, the comma-separated entries are two parameters, and the type after the closing parenthesis is the return type. Empty parentheses would mean no parameters.',
        da: 'Plusset er public, de kommaseparerede poster er to parametre, og typen efter den afsluttende parentes er returtypen. Tomme parenteser ville betyde ingen parametre.',
      },
    }),
    b.single({
      slug: 'protected-method-java',
      section: 'Class Structure',
      prompt: {
        en: 'Which Java declaration matches the standard UML operation # calculateTotal(): double?',
        da: 'Hvilken Java-deklaration svarer til standard-UML-operationen # calculateTotal(): double?',
      },
      options: [
        { en: 'protected double calculateTotal()', da: 'protected double calculateTotal()' },
        { en: 'private double calculateTotal()', da: 'private double calculateTotal()' },
        { en: 'public double calculateTotal()', da: 'public double calculateTotal()' },
        { en: 'double calculateTotal()', da: 'double calculateTotal()' },
      ],
      answer: 0,
      explanation: {
        en: '# means protected, and double after the colon is the return type. No modifier would be package-private, which is written ~ instead.',
        da: '# betyder protected, og double efter kolon er returtypen. Ingen modifikator ville være package-private, som i stedet skrives ~.',
      },
    }),
    b.typed({
      slug: 'package-private-method',
      section: 'Class Structure',
      prompt: {
        en: 'The standard UML operation ~ validate(): boolean has no visibility keyword in Java. Write its method header; the body already returns true.',
        da: 'Standard-UML-operationen ~ validate(): boolean har intet synlighedsnøgleord i Java. Skriv metodehovedet; kroppen returnerer allerede true.',
      },
      code: 'public class Account {\n    {{answer}} {\n        return true;\n    }\n}',
      expected: 'boolean validate()',
      alternatives: [],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) throws Exception {\n        var method = Account.class.getDeclaredMethod("validate");\n        if (method.getReturnType() != boolean.class) throw new AssertionError("return type");\n        if (method.getParameterCount() != 0) throw new AssertionError("parameters");\n        int modifiers = method.getModifiers();\n        if (java.lang.reflect.Modifier.isPublic(modifiers) || java.lang.reflect.Modifier.isPrivate(modifiers)\n            || java.lang.reflect.Modifier.isProtected(modifiers)) throw new AssertionError("should be package-private");\n        Account account = new Account();\n        if (!account.validate()) throw new AssertionError("result");\n    }\n}\n\nclass Account {\n    {{answer}} {\n        return true;\n    }\n}',
      explanation: {
        en: 'The tilde means package-private, which Java writes with no access modifier at all. The method still needs its return type boolean and the empty parameter list.',
        da: 'Tilden betyder package-private, som Java skriver helt uden access-modifikator. Metoden skal stadig have returtypen boolean og den tomme parameterliste.',
      },
    }),
    b.bug({
      slug: 'void-constructor',
      section: 'Class Structure',
      prompt: {
        en: 'The program should create a Person with a name and print it, but it does not compile. Mark the line with the bug.',
        da: 'Programmet skal oprette en Person med et navn og udskrive den, men det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'public class Main {\n    public static void main(String[] args) {\n        Person p = new Person("Ada");\n        System.out.println(p.getName());\n    }\n}\n\nclass Person {\n    private String name;\n\n    public void Person(String name) {\n        this.name = name;\n    }\n\n    public String getName() {\n        return name;\n    }\n}',
      line: 11,
      explanation: {
        en: 'A constructor has no return type, not even void. With void, line 11 declares an ordinary method, so the class keeps only its implicit no-argument constructor and new Person("Ada") does not compile.',
        da: 'En konstruktør har ingen returtype, ikke engang void. Med void erklærer linje 11 en almindelig metode, så klassen kun beholder sin implicitte konstruktør uden parametre, og new Person("Ada") kompilerer ikke.',
      },
    }),
    b.single({
      slug: 'encapsulation-purpose',
      section: 'Class Structure',
      prompt: {
        en: 'Why are private fields usually combined with public getters and setters in a Java class?',
        da: 'Hvorfor kombineres private felter normalt med public getters og setters i en Java-klasse?',
      },
      options: [
        { en: 'The field is hidden while public methods give controlled access to it.', da: 'Feltet er skjult, mens public metoder giver kontrolleret adgang til det.' },
        { en: 'A private field can be read directly by any class in the same package.', da: 'Et privat felt kan læses direkte af enhver klasse i samme pakke.' },
        { en: 'A public getter and setter are required for the class to compile.', da: 'En public getter og setter er nødvendig, for at klassen kan kompilere.' },
        { en: 'A private field must always be given a value in its declaration.', da: 'Et privat felt skal altid have en værdi i sin deklaration.' },
      ],
      answer: 0,
      explanation: {
        en: 'A minus sign keeps the data inside the class, and the public methods are the controlled way in and out. That is encapsulation; private fields are not a compile requirement.',
        da: 'Et minus holder data inde i klassen, og de public metoder er den kontrollerede vej ind og ud. Det er encapsulation; private felter er ikke et krav for at kompilere.',
      },
    }),
    b.output({
      slug: 'overloaded-color-default',
      section: 'Class Structure',
      code: 'public class Main {\n    public static void main(String[] args) {\n        Circle a = new Circle(2);\n        Circle b = new Circle(2, "Red");\n        System.out.println(a.getColor());\n        System.out.println(b.getColor());\n    }\n}\n\nclass Circle {\n    private double radius;\n    private String color;\n\n    public Circle(double radius) {\n        this.radius = radius;\n        this.color = "Unknown";\n    }\n\n    public Circle(double radius, String color) {\n        this.radius = radius;\n        this.color = color;\n    }\n\n    public String getColor() {\n        return color;\n    }\n}',
      options: ['Unknown\nRed', 'Red\nRed', 'Unknown\nUnknown', 'null\nRed'],
      answer: 0,
      explanation: {
        en: 'The one-argument constructor sets color to "Unknown", while the two-argument constructor uses the given color. That prints Unknown and then Red.',
        da: 'Konstruktøren med én parameter sætter color til "Unknown", mens konstruktøren med to parametre bruger den givne farve. Derfor udskrives Unknown og derefter Red.',
      },
    }),
    b.single({
      slug: 'mermaid-attribute-order',
      section: 'Class Structure',
      prompt: {
        en: 'Which line is the Mermaid style for a private String field named name in a class diagram?',
        da: 'Hvilken linje er Mermaid-stilen for et privat String-felt med navnet name i et klassediagram?',
      },
      options: [
        { en: '-String name', da: '-String name' },
        { en: '- name: String', da: '- name: String' },
        { en: 'private String name;', da: 'private String name;' },
        { en: '+String name', da: '+String name' },
      ],
      answer: 0,
      explanation: {
        en: 'Mermaid writes the visibility directly against the type and then the name: -String name. Standard UML would write - name: String, and private String name; is the Java declaration.',
        da: 'Mermaid skriver synligheden direkte op ad typen og derefter navnet: -String name. Standard-UML ville skrive - name: String, og private String name; er Java-deklarationen.',
      },
    }),
    b.output({
      slug: 'static-counter-shared',
      section: 'Class Structure',
      code: 'public class Main {\n    public static void main(String[] args) {\n        Counter a = new Counter();\n        Counter b = new Counter();\n        a.increment();\n        b.increment();\n        a.increment();\n        System.out.println(Counter.total);\n        System.out.println(a.getOwn());\n    }\n}\n\nclass Counter {\n    static int total;\n    private int own;\n\n    void increment() {\n        total++;\n        own++;\n    }\n\n    int getOwn() {\n        return own;\n    }\n}',
      options: ['3\n2', '2\n2', '3\n3', '2\n3'],
      answer: 0,
      explanation: {
        en: 'total is static, so both objects share it and the three calls give 3. own belongs to each instance, and a was incremented twice, so it prints 2.',
        da: 'total er static, så begge objekter deler den, og de tre kald giver 3. own tilhører hver instans, og a blev øget to gange, så den udskriver 2.',
      },
    }),

    // Class Relationships
    b.single({
      slug: 'navigable-association',
      section: 'Class Relationships',
      prompt: {
        en: 'Which line shows a navigable association, meaning one end can reach the other?',
        da: 'Hvilken linje viser en navigerbar association, hvor den ene ende kan nå den anden?',
      },
      options: [
        { en: 'Teacher --> Student', da: 'Teacher --> Student' },
        { en: 'Teacher -- Student', da: 'Teacher -- Student' },
        { en: 'Teacher ..> Student', da: 'Teacher ..> Student' },
        { en: 'Teacher <|-- Student', da: 'Teacher <|-- Student' },
      ],
      answer: 0,
      explanation: {
        en: 'A solid line with an arrowhead is a navigable association, so Teacher can navigate to Student. A plain solid line is an association with no direction shown, while the other two are dependency and inheritance.',
        da: 'En optrukket linje med et pilehoved er en navigerbar association, så Teacher kan navigere til Student. En almindelig optrukket linje er en association uden vist retning, mens de to andre er dependency og arv.',
      },
    }),
    b.typed({
      slug: 'interface-method-header',
      section: 'Class Relationships',
      prompt: {
        en: 'Write the method declaration inside the Printable interface that matches the UML operation + print(): void. Report already implements it.',
        da: 'Skriv metodedeklarationen i interfacet Printable, som svarer til UML-operationen + print(): void. Report implementerer den allerede.',
      },
      code: 'public interface Printable {\n    {{answer}}\n}',
      expected: 'void print();',
      alternatives: ['public void print();', 'public abstract void print();'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        Printable p = new Report();\n        p.print();\n        if (!(p instanceof Printable)) throw new AssertionError("type");\n    }\n}\n\ninterface Printable {\n    {{answer}}\n}\n\nclass Report implements Printable {\n    public void print() {\n        System.out.println("Printing report...");\n    }\n}',
      explanation: {
        en: '`void print();` declares the operation without implementing it. In this interface, that declaration is implicitly `public abstract`. `Report` supplies the method body.',
        da: '`void print();` erklærer operationen uden at implementere den. I dette interface er erklæringen implicit `public abstract`. Selve metoden er implementeret i `Report`.',
      },
    }),
    b.match({
      slug: 'relationship-notations',
      section: 'Class Relationships',
      prompt: {
        en: 'Match each UML line with the relationship it shows.',
        da: 'Match hver UML-linje med den relation, den viser.',
      },
      pairs: [
        [{ code: '..>' }, { en: 'Dependency: one class uses another', da: 'Dependency: en klasse bruger en anden' }],
        [{ code: 'o--' }, { en: 'Aggregation: weak whole-part', da: 'Aggregation: svag helhed-del-relation' }],
        [{ code: '*--' }, { en: 'Composition: strong whole-part', da: 'Composition: stærk helhed-del-relation' }],
        [{ code: '<|--' }, { en: 'Inheritance: a child extends a parent', da: 'Inheritance: en underklasse arver fra en overklasse' }],
        [{ code: '<|..' }, { en: 'Realization: a class implements an interface', da: 'Realization: en klasse implementerer et interface' }],
      ],
      explanation: {
        en: 'Dependency is dashed, aggregation has a hollow diamond and composition a filled diamond. The hollow triangle points towards the superclass or interface, and it is dashed for realization.',
        da: 'Dependency er stiplet, aggregation har en hul diamant, og composition har en fyldt diamant. Den hule trekant peger mod overklassen eller interfacet, og den er stiplet ved realization.',
      },
    }),
    b.single({
      slug: 'parameter-is-dependency',
      section: 'Class Relationships',
      prompt: {
        en: 'ReportGenerator has a method generateReport(Printer printer) that calls printer.print() and does not store the printer. Which relationship does this show?',
        da: 'ReportGenerator har en metode generateReport(Printer printer), som kalder printer.print() og ikke gemmer printeren. Hvilken relation viser det?',
      },
      options: [
        { en: 'Dependency', da: 'Dependency' },
        { en: 'Association', da: 'Association' },
        { en: 'Aggregation', da: 'Aggregation' },
        { en: 'Composition', da: 'Composition' },
      ],
      answer: 0,
      explanation: {
        en: 'A dependency is a temporary use, here a parameter the method calls on without keeping a reference. An association would be a field that structurally connects the objects.',
        da: 'En dependency er en midlertidig brug, her en parameter som metoden kalder på uden at gemme en reference. En association ville være et felt, der forbinder objekterne strukturelt.',
      },
    }),
    b.single({
      slug: 'team-player-aggregation',
      section: 'Class Relationships',
      prompt: {
        en: 'A Team has Player objects, but the players keep playing in other teams after the team is disbanded. Which relationship and diamond placement fits?',
        da: 'Et Team har Player-objekter, men spillerne fortsætter i andre teams, når teamet opløses. Hvilken relation og placering af diamanten passer?',
      },
      options: [
        { en: 'Aggregation with a hollow diamond at Team', da: 'Aggregation med en hul diamant ved Team' },
        { en: 'Composition with a filled diamond at Team', da: 'Composition med en fyldt diamant ved Team' },
        { en: 'Aggregation with a hollow diamond at Player', da: 'Aggregation med en hul diamant ved Player' },
        { en: 'Composition with a filled diamond at Player', da: 'Composition med en fyldt diamant ved Player' },
      ],
      answer: 0,
      explanation: {
        en: 'The parts can exist without the whole, so the relationship is a weak whole-part aggregation. The diamond always sits at the whole end, which is Team.',
        da: 'Delene kan eksistere uden helheden, så relationen er en svag helhed-del-aggregation. Diamanten sidder altid ved helheden, som er Team.',
      },
    }),
    b.single({
      slug: 'inheritance-java-keyword',
      section: 'Class Relationships',
      prompt: {
        en: 'The diagram shows Animal <|-- Dog. What does the arrowhead in this line mean?',
        da: 'Diagrammet viser Animal <|-- Dog. Hvad betyder pilehovedet i denne linje?',
      },
      code: 'classDiagram\n    Animal <|-- Dog\n    Animal <|-- Cat\n\n    class Animal {\n        #String name\n        +eat() void\n    }\n    class Dog {\n        +bark() void\n    }',
      options: [
        { en: 'A hollow triangle at the Animal end, because Dog inherits from Animal.', da: 'En hul trekant ved Animal-enden, fordi Dog arver fra Animal.' },
        { en: 'A filled diamond at the Animal end, because Animal owns Dog.', da: 'En fyldt diamant ved Animal-enden, fordi Animal ejer Dog.' },
        { en: 'An open arrow at the Dog end, because Animal uses Dog.', da: 'En åben pil ved Dog-enden, fordi Animal bruger Dog.' },
        { en: 'A hollow diamond at the Dog end, because Dog contains Animal.', da: 'En hul diamant ved Dog-enden, fordi Dog indeholder Animal.' },
      ],
      answer: 0,
      explanation: {
        en: 'Inheritance is a solid line with a hollow triangle pointing at the superclass, which is Animal. Diamonds mark whole-part relationships, and an open arrow marks navigability, not inheritance.',
        da: 'Arv er en optrukket linje med en hul trekant, der peger mod overklassen, som er Animal. Diamanter markerer helhed-del-relationer, og en åben pil markerer navigerbarhed, ikke arv.',
      },
    }),
    b.single({
      slug: 'house-room-composition',
      section: 'Class Relationships',
      prompt: {
        en: 'A Room is created for one House and cannot exist without it; if the house is demolished, its rooms are gone. Which line models this?',
        da: 'Et Room oprettes til ét House og kan ikke eksistere uden det; rives huset ned, forsvinder rummene. Hvilken linje modellerer det?',
      },
      options: [
        { en: 'House *-- Room', da: 'House *-- Room' },
        { en: 'House o-- Room', da: 'House o-- Room' },
        { en: 'Room *-- House', da: 'Room *-- House' },
        { en: 'House ..> Room', da: 'House ..> Room' },
      ],
      answer: 0,
      explanation: {
        en: 'Strong ownership and a shared lifecycle make this a composition, drawn with a filled diamond at the whole. The diamond must be at House, not Room.',
        da: 'Stærkt ejerskab og en fælles livscyklus gør dette til en composition, tegnet med en fyldt diamant ved helheden. Diamanten skal sidde ved House, ikke ved Room.',
      },
    }),
    b.matrix({
      slug: 'relationship-notation-facts',
      section: 'Class Relationships',
      prompt: {
        en: 'Is each statement about UML relationships true or false?',
        da: 'Er hvert udsagn om UML-relationer sandt eller falsk?',
      },
      rows: [
        [{ en: 'The diamond sits at the whole end of an aggregation or composition.', da: 'Diamanten sidder ved helheden i en aggregation eller composition.' }, 0],
        [{ en: 'The hollow triangle points towards the superclass or interface.', da: 'Den hule trekant peger mod overklassen eller interfacet.' }, 0],
        [{ en: 'An arrowhead on an association can show navigability.', da: 'Et pilehoved på en association kan vise navigerbarhed.' }, 0],
        [{ en: 'Aggregation is drawn with a filled diamond.', da: 'Aggregation tegnes med en fyldt diamant.' }, 1],
        [{ en: 'Realization is drawn with a solid line.', da: 'Realization tegnes med en optrukket linje.' }, 1],
      ],
      explanation: {
        en: 'Diamonds sit at the whole: hollow for aggregation, filled for composition. The hollow triangle points to the parent, dashed for realization, and an association arrow shows navigability.',
        da: 'Diamanter sidder ved helheden: hul ved aggregation og fyldt ved composition. Den hule trekant peger mod forælderen, stiplet ved realization, og en associationspil viser navigerbarhed.',
      },
    }),
    b.single({
      slug: 'new-does-not-decide-relationship',
      section: 'Class Relationships',
      prompt: {
        en: 'A Team constructor calls new Player(...) for each player, but the same Player objects are also registered in a League and outlive the Team. Which relationship best describes Team and Player?',
        da: 'En Team-konstruktør kalder new Player(...) for hver spiller, men de samme Player-objekter står også i en League og lever videre efter Team. Hvilken relation beskriver Team og Player bedst?',
      },
      options: [
        { en: 'Aggregation, because the players exist independently of the team.', da: 'Aggregation, fordi spillerne eksisterer uafhængigt af teamet.' },
        { en: 'Composition, because Team calls new Player(...).', da: 'Composition, fordi Team kalder new Player(...).' },
        { en: 'Composition, because Team stores the players in a field.', da: 'Composition, fordi Team gemmer spillerne i et felt.' },
        { en: 'Dependency, because Team creates temporary Player objects.', da: 'Dependency, fordi Team opretter midlertidige Player-objekter.' },
      ],
      answer: 0,
      explanation: {
        en: 'Lifecycle and ownership decide the relationship, not whether the code uses new. The players survive the team, so the whole-part relationship is weak: aggregation.',
        da: 'Livscyklus og ejerskab afgør relationen, ikke om koden bruger new. Spillerne overlever teamet, så helhed-del-relationen er svag: aggregation.',
      },
    }),
    b.single({
      slug: 'one-superclass-many-interfaces',
      section: 'Class Relationships',
      prompt: {
        en: 'Device is a class, and Camera and Phone are empty interfaces. Which declaration compiles in Java?',
        da: 'Device er en klasse, og Camera og Phone er tomme interfaces. Hvilken deklaration kompilerer i Java?',
      },
      options: [
        { en: 'public class Smartphone extends Device implements Camera, Phone', da: 'public class Smartphone extends Device implements Camera, Phone' },
        { en: 'public class Smartphone extends Device, Camera', da: 'public class Smartphone extends Device, Camera' },
        { en: 'public class Smartphone implements Device extends Camera', da: 'public class Smartphone implements Device extends Camera' },
        { en: 'public class Smartphone extends Camera extends Device', da: 'public class Smartphone extends Camera extends Device' },
      ],
      answer: 0,
      explanation: {
        en: 'A Java class has only one direct superclass after extends, but it can implement several interfaces after implements. The other declarations either list two superclasses or put the keywords in an invalid order.',
        da: 'En Java-klasse har kun én direkte overklasse efter extends, men den kan implementere flere interfaces efter implements. De andre deklarationer angiver enten to overklasser eller sætter nøgleordene i en ugyldig rækkefølge.',
      },
    }),
    b.bug({
      slug: 'two-superclasses',
      section: 'Class Relationships',
      prompt: {
        en: 'Dog should inherit from Animal, but the code does not compile. Mark the line with the bug.',
        da: 'Dog skal arve fra Animal, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'class Animal {\n}\n\nclass Mammal {\n}\n\npublic class Dog extends Animal, Mammal {\n    public void bark() {\n        System.out.println("Woof!");\n    }\n}',
      line: 7,
      explanation: {
        en: 'A Java class can have only one direct superclass after extends. Interfaces go after implements and may be several, but here Animal and Mammal are both classes.',
        da: 'En Java-klasse kan kun have én direkte overklasse efter extends. Interfaces står efter implements og kan være flere, men her er både Animal og Mammal klasser.',
      },
    }),
    b.tokens({
      slug: 'implements-keyword',
      section: 'Class Relationships',
      prompt: {
        en: 'Complete the class header so Report realizes the Printable interface.',
        da: 'Udfyld klassehovedet, så Report realiserer interfacet Printable.',
      },
      code: 'public class Report {{keyword}} Printable {\n    @Override\n    public void print() {\n        System.out.println("Printing report...");\n    }\n}',
      tokens: ['extends', 'implements', 'imports', 'inherits'],
      answers: { keyword: 1 },
      explanation: {
        en: 'Realization in UML maps to implements in Java. extends would mean inheritance from a class, not implementing an interface.',
        da: 'Realization i UML svarer til implements i Java. extends ville betyde arv fra en klasse, ikke implementering af et interface.',
      },
    }),

    // Multiplicity (Cardinality)
    b.match({
      slug: 'multiplicity-meanings',
      section: 'Multiplicity (Cardinality)',
      prompt: {
        en: 'Match each multiplicity with its meaning.',
        da: 'Match hver multiplicitet med dens betydning.',
      },
      pairs: [
        [{ code: '1' }, { en: 'Exactly one', da: 'Præcis én' }],
        [{ code: '0..1' }, { en: 'Zero or one', da: 'Nul eller én' }],
        [{ code: '0..*' }, { en: 'Zero or more', da: 'Nul eller flere' }],
        [{ code: '1..*' }, { en: 'One or more', da: 'Én eller flere' }],
        [{ code: '2..5' }, { en: 'Between two and five', da: 'Mellem to og fem' }],
      ],
      explanation: {
        en: 'A single number gives an exact count, a range gives bounds, and * stands for any number including zero. 0..* is therefore the same as *.',
        da: 'Et enkelt tal angiver et præcist antal, et interval angiver grænser, og * står for et vilkårligt antal inklusive nul. 0..* er derfor det samme som *.',
      },
    }),
    b.single({
      slug: 'read-multiplicity-from-opposite-end',
      section: 'Multiplicity (Cardinality)',
      prompt: {
        en: 'How many customers can a single Order be associated with?',
        da: 'Hvor mange kunder kan en enkelt Order være knyttet til?',
      },
      code: 'Customer "1" --> "0..*" Order : places',
      options: [
        { en: 'Exactly one', da: 'Præcis én' },
        { en: 'Zero or more', da: 'Nul eller flere' },
        { en: 'One or more', da: 'Én eller flere' },
        { en: 'Zero or one', da: 'Nul eller én' },
      ],
      answer: 0,
      explanation: {
        en: 'The number next to Customer applies to each Order: it says 1, so every order has exactly one customer. The 0..* next to Order describes how many orders one customer can place.',
        da: 'Tallet ved Customer gælder for hver Order: der står 1, så hver ordre har præcis én kunde. 0..* ved Order beskriver i stedet, hvor mange ordrer én kunde kan have.',
      },
    }),
    b.matrix({
      slug: 'multiplicity-truths',
      section: 'Multiplicity (Cardinality)',
      prompt: {
        en: 'Is each statement about multiplicity true or false?',
        da: 'Er hvert udsagn om multiplicitet sandt eller falsk?',
      },
      rows: [
        [{ en: '0..* allows zero objects.', da: '0..* tillader nul objekter.' }, 0],
        [{ en: '1..* requires at least one object.', da: '1..* kræver mindst ét objekt.' }, 0],
        [{ en: '0..1 requires exactly one object.', da: '0..1 kræver præcis ét objekt.' }, 1],
        [{ en: '2 means between two and five objects.', da: '2 betyder mellem to og fem objekter.' }, 1],
        [{ en: '* means the same as 0..*.', da: '* betyder det samme som 0..*.' }, 0],
      ],
      explanation: {
        en: '0..* and * both allow zero or more, while 1..* requires at least one. 0..1 allows zero or one, and 2 means exactly two.',
        da: '0..* og * tillader begge nul eller flere, mens 1..* kræver mindst ét. 0..1 tillader nul eller én, og 2 betyder præcis to.',
      },
    }),
    b.single({
      slug: 'order-orderline-multiplicity',
      section: 'Multiplicity (Cardinality)',
      prompt: {
        en: 'Which statement does this line express?',
        da: 'Hvilket udsagn udtrykker denne linje?',
      },
      code: 'Order "1" *-- "1..*" OrderLine : contains',
      options: [
        { en: 'One Order contains one or more OrderLines.', da: 'Én Order indeholder én eller flere OrderLines.' },
        { en: 'One Order contains zero or more OrderLines.', da: 'Én Order indeholder nul eller flere OrderLines.' },
        { en: 'One OrderLine contains one or more Orders.', da: 'Én OrderLine indeholder én eller flere Orders.' },
        { en: 'Each OrderLine can belong to many Orders.', da: 'Hver OrderLine kan høre til mange Orders.' },
      ],
      answer: 0,
      explanation: {
        en: 'The filled diamond at Order marks composition, and 1..* at the OrderLine end means at least one line per order. Each line still belongs to exactly one order, shown by the 1 at the Order end.',
        da: 'Den fyldte diamant ved Order markerer composition, og 1..* ved OrderLine betyder mindst én linje pr. ordre. Hver linje hører stadig til præcis én ordre, vist ved 1 ved Order.',
      },
    }),
    b.categorise({
      slug: 'zero-or-at-least-one',
      section: 'Multiplicity (Cardinality)',
      prompt: {
        en: 'Sort each multiplicity by whether it allows zero objects or requires at least one.',
        da: 'Sortér hver multiplicitet efter, om den tillader nul objekter eller kræver mindst ét.',
      },
      categories: [
        { en: 'Allows zero', da: 'Tillader nul' },
        { en: 'Requires at least one', da: 'Kræver mindst ét' },
      ],
      items: [
        [{ en: '0..1', da: '0..1' }, 0],
        [{ en: '*', da: '*' }, 0],
        [{ en: '0..*', da: '0..*' }, 0],
        [{ en: '1', da: '1' }, 1],
        [{ en: '1..*', da: '1..*' }, 1],
        [{ en: '2..5', da: '2..5' }, 1],
      ],
      explanation: {
        en: 'A lower bound of 0 allows the relationship to have no objects; a lower bound of 1 or more requires at least one. The upper bound does not change that.',
        da: 'En nedre grænse på 0 tillader, at relationen ikke har nogen objekter; en nedre grænse på 1 eller mere kræver mindst ét. Den øvre grænse ændrer ikke det.',
      },
    }),

    b.single({
      slug: 'between-two-and-five',
      section: 'Multiplicity (Cardinality)',
      prompt: {
        en: 'A league must have at least two and at most five teams. Which multiplicity belongs at the Team end of League --> Team?',
        da: 'En liga skal have mindst to og højst fem hold. Hvilken multiplicitet hører til Team-enden af League --> Team?',
      },
      options: [
        { en: '2..5', da: '2..5' },
        { en: '2', da: '2' },
        { en: '0..5', da: '0..5' },
        { en: '1..5', da: '1..5' },
      ],
      answer: 0,
      explanation: {
        en: 'A range with both bounds is written 2..5. 2 alone means exactly two, 0..5 would allow an empty league, and 1..5 would allow only one team.',
        da: 'Et interval med begge grænser skrives 2..5. 2 alene betyder præcis to, 0..5 ville tillade en tom liga, og 1..5 ville tillade kun ét hold.',
      },
    }),

    // Abstract Classes and Enums
    { ...b.single({
      slug: 'abstract-class-marking',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'How can an abstract class be marked in standard UML?',
        da: 'Hvordan kan en abstrakt klasse markeres i standard-UML?',
      },
      options: [
        { en: 'Its name is italicised or carries «abstract».', da: 'Dets navn er kursiveret eller har «abstract».' },
        { en: 'Its name is underlined.', da: 'Dets navn er understreget.' },
        { en: 'Its name ends with a $ sign.', da: 'Dets navn slutter med et $-tegn.' },
        { en: 'Its name is prefixed with a filled diamond.', da: 'Dets navn har en fyldt diamant foran.' },
      ],
      answer: 0,
      explanation: {
        en: 'Standard UML italicises the name or adds «abstract». Underlining marks static members, $ is Mermaid notation for static, and a diamond shows a whole-part relationship.',
        da: 'Standard-UML kursiverer navnet eller tilføjer «abstract». Understregning markerer statiske medlemmer, $ er Mermaid-notation for static, og en diamant viser en helhed-del-relation.',
      },
    }), retired: true },
    b.single({
      slug: 'standard-uml-abstract-class',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'In standard UML, how can the diagram indicate that a class is abstract?',
        da: 'Hvordan viser et standard-UML-diagram, at en klasse er abstrakt?',
      },
      options: [
        { en: 'Italicize the class name or add {abstract} after or below it.', da: 'Skriv klassens navn i kursiv, eller tilføj {abstract} efter eller under navnet.' },
        { en: 'Underline the class name.', da: 'Understreg klassens navn.' },
        { en: 'Add a $ to the end of the class name.', da: 'Tilføj $ sidst i klassens navn.' },
        { en: 'Put a filled diamond in front of the class name.', da: 'Sæt en udfyldt diamant foran klassens navn.' },
      ],
      answer: 0,
      explanation: {
        en: 'Standard UML allows an italic class name or the {abstract} annotation. A filled diamond marks composition on a relationship.',
        da: 'Standard-UML bruger kursiv i klassens navn eller notationen {abstract}. En udfyldt diamant markerer komposition på en relation.',
      },
    }),
    retire(b.bug({
      slug: 'abstract-method-with-body',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'Shape should declare an abstract getArea method that subclasses implement themselves, but the code does not compile. Mark the line with the bug.',
        da: 'Shape skal erklære en abstrakt getArea-metode, som underklasserne selv implementerer, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'class Shape {\n    public abstract double getArea() {\n        return 0;\n    }\n\n    public String getName() {\n        return "shape";\n    }\n}',
      line: 2,
      explanation: {
        en: 'An abstract method is declared without a body, so it must end with a semicolon. Line 2 gives it a body with return 0, which the compiler rejects; removing abstract would make it an ordinary method.',
        da: 'En abstrakt metode erklæres uden krop, så den skal slutte med et semikolon. Linje 2 giver den en krop med return 0, hvilket compileren afviser; fjernes abstract, bliver den en almindelig metode.',
      },
    })),
    b.bug({
      slug: 'abstract-method-with-body-in-abstract-class',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: '`Shape` declares `getArea()` for subclasses to implement. Mark the line where the abstract method is incorrectly declared.',
        da: '`Shape` erklærer `getArea()`, som underklasserne skal implementere. Markér linjen, hvor den abstrakte metode er forkert erklæret.',
      },
      code: `abstract class Shape {
    public abstract double getArea() {
        return 0;
    }

    public String getName() {
        return "shape";
    }
}`,
      line: 2,
      explanation: {
        en: '`Shape` can declare an abstract method because the class is abstract. Replace lines 2–4 with `public abstract double getArea();`. Concrete subclasses supply the method body.',
        da: '`Shape` kan erklære en abstrakt metode, fordi klassen selv er abstrakt. Erstat linje 2–4 med `public abstract double getArea();`. Konkrete underklasser leverer metodens krop.',
      },
    }),
    b.single({
      slug: 'abstract-not-instantiable',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'Shape is abstract and Rectangle extends it. Which statement does not compile?',
        da: 'Shape er abstrakt, og Rectangle arver fra den. Hvilket udsagn kompilerer ikke?',
      },
      code: 'abstract class Shape {\n    public abstract double getArea();\n}\n\nclass Rectangle extends Shape {\n    private double width;\n    private double height;\n\n    Rectangle(double width, double height) {\n        this.width = width;\n        this.height = height;\n    }\n\n    public double getArea() {\n        return width * height;\n    }\n}',
      options: [
        { en: 'Shape shape = new Shape();', da: 'Shape shape = new Shape();' },
        { en: 'Shape shape = new Rectangle(2, 3);', da: 'Shape shape = new Rectangle(2, 3);' },
        { en: 'Rectangle rectangle = new Rectangle(2, 3);', da: 'Rectangle rectangle = new Rectangle(2, 3);' },
        { en: 'Shape shape = null;', da: 'Shape shape = null;' },
      ],
      answer: 0,
      explanation: {
        en: 'An abstract class cannot be instantiated with new, so new Shape() fails. Shape can still be used as a variable type, and the concrete Rectangle can be created normally.',
        da: 'En abstrakt klasse kan ikke instantieres med new, så new Shape() fejler. Shape kan stadig bruges som variabeltype, og den konkrete Rectangle kan oprettes normalt.',
      },
    }),
    b.matrix({
      slug: 'abstract-enum-semantics',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'Is each statement about abstract classes and enums true or false?',
        da: 'Er hvert udsagn om abstrakte klasser og enums sandt eller falsk?',
      },
      rows: [
        [{ en: 'An abstract class cannot be instantiated directly.', da: 'En abstrakt klasse kan ikke instantieres direkte.' }, 0],
        [{ en: 'An abstract method is declared without an implementation.', da: 'En abstrakt metode erklæres uden implementation.' }, 0],
        [{ en: 'A concrete subclass must implement the abstract methods it inherits.', da: 'En konkret underklasse skal implementere de abstrakte metoder, den arver.' }, 0],
        [{ en: 'A concrete subclass may leave an inherited abstract method unimplemented.', da: 'En konkret underklasse må lade en arvet abstrakt metode være uimplementeret.' }, 1],
        [{ en: 'An enumeration defines a fixed set of named constants.', da: 'En enumeration definerer et fast sæt navngivne konstanter.' }, 0],
      ],
      explanation: {
        en: 'Abstract methods have no body, so a concrete subclass must supply them; otherwise the subclass would not be concrete. An enum restricts its values to the declared constants.',
        da: 'Abstrakte metoder har ingen krop, så en konkret underklasse skal levere dem; ellers ville underklassen ikke være konkret. En enum begrænser sine værdier til de erklærede konstanter.',
      },
    }),
    b.single({
      slug: 'enum-in-class-diagram',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'Which Java declaration corresponds to this UML enumeration?',
        da: 'Hvilken Java-deklaration svarer til denne UML-enumeration?',
      },
      code: 'class Status {\n    <<enumeration>>\n    PENDING\n    ACTIVE\n    COMPLETED\n}',
      options: [
        { en: 'public enum Status { PENDING, ACTIVE, COMPLETED }', da: 'public enum Status { PENDING, ACTIVE, COMPLETED }' },
        { en: 'public class Status { PENDING, ACTIVE, COMPLETED }', da: 'public class Status { PENDING, ACTIVE, COMPLETED }' },
        { en: 'public enum Status { "PENDING", "ACTIVE", "COMPLETED" }', da: 'public enum Status { "PENDING", "ACTIVE", "COMPLETED" }' },
        { en: 'public interface Status { PENDING, ACTIVE, COMPLETED }', da: 'public interface Status { PENDING, ACTIVE, COMPLETED }' },
      ],
      answer: 0,
      explanation: {
        en: '<<enumeration>> maps to a Java enum whose constants are bare names. A class or interface would not restrict the value to exactly these three constants.',
        da: '<<enumeration>> svarer til en Java-enum, hvor konstanterne er bare navne. En class eller interface ville ikke begrænse værdien til præcis disse tre konstanter.',
      },
    }),
    b.typed({
      slug: 'declare-status-enum',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'Complete the Java enum so it declares the constants PENDING, ACTIVE and COMPLETED.',
        da: 'Udfyld Java-enum’en, så den erklærer konstanterne PENDING, ACTIVE og COMPLETED.',
      },
      code: 'public enum Status {\n    {{answer}}\n}',
      expected: 'PENDING, ACTIVE, COMPLETED',
      alternatives: ['PENDING, ACTIVE, COMPLETED,'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        Status status = Status.ACTIVE;\n        if (status != Status.ACTIVE) throw new AssertionError("constant");\n        if (Status.values().length != 3) throw new AssertionError("count");\n        if (!Status.PENDING.name().equals("PENDING")) throw new AssertionError("name");\n    }\n}\n\nenum Status {\n    {{answer}}\n}',
      explanation: {
        en: 'Enum constants are written as names separated by commas, without quotes. The order affects ordinal(), but the names are the fixed values the type allows.',
        da: 'Enum-konstanter skrives som navne adskilt af kommaer, uden anførselstegn. Rækkefølgen påvirker ordinal(), men navnene er de faste værdier, typen tillader.',
      },
    }),
    b.match({
      slug: 'mermaid-markers',
      section: 'Abstract Classes and Enums',
      prompt: {
        en: 'Match each Mermaid marking with what it means.',
        da: 'Match hver Mermaid-markering med det, den betyder.',
      },
      pairs: [
        [{ code: '$' }, { en: 'A static member', da: 'Et statisk medlem' }],
        [{ code: '*' }, { en: 'An abstract method', da: 'En abstrakt metode' }],
        [{ code: '<<abstract>>' }, { en: 'An abstract class', da: 'En abstrakt klasse' }],
        [{ code: '<<enumeration>>' }, { en: 'An enumeration', da: 'En enumeration' }],
        [{ code: '<<interface>>' }, { en: 'An interface', da: 'Et interface' }],
      ],
      explanation: {
        en: 'In Mermaid, static members get $ and abstract methods get * after the member. Class kinds are marked with <<abstract>>, <<enumeration>> or <<interface>>.',
        da: 'I Mermaid får statiske medlemmer $, og abstrakte metoder får * efter medlemmet. Klassetyper markeres med <<abstract>>, <<enumeration>> eller <<interface>>.',
      },
    }),

    // Complete Class Diagram
    b.multi({
      slug: 'store-diagram-statements',
      section: 'Complete Class Diagram',
      prompt: {
        en: 'Which statements about this online-store class diagram are true? Select all that apply.',
        da: 'Hvilke udsagn om dette klassediagram for en onlinebutik er sande? Vælg alle, der passer.',
      },
      code: 'classDiagram\n    class Customer {\n        -String name\n        -String email\n        +placeOrder() Order\n    }\n    class Order {\n        -int orderNumber\n        -double total\n        +calculateTotal() double\n    }\n    class OrderLine {\n        -int quantity\n        -double unitPrice\n        +getSubtotal() double\n    }\n    class Product {\n        -String name\n        -double price\n        +getPrice() double\n    }\n    class PaymentMethod {\n        <<interface>>\n        +pay(amount: double) void\n    }\n    class CardPayment {\n        +pay(amount: double) void\n    }\n\n    Customer "1" --> "0..*" Order : places\n    Order "1" *-- "1..*" OrderLine : contains\n    OrderLine "0..*" --> "1" Product : references\n    Order ..> PaymentMethod : uses\n    PaymentMethod <|.. CardPayment',
      options: [
        { en: 'One Customer can place zero or more Orders.', da: 'En kunde kan afgive nul eller flere ordrer.' },
        { en: 'An Order owns one or more OrderLines.', da: 'En Order ejer én eller flere OrderLines.' },
        { en: 'Each OrderLine references exactly one Product.', da: 'Hver OrderLine refererer til præcis én Product.' },
        { en: 'One Product can appear on at most one OrderLine.', da: 'Én Product kan højst optræde på én OrderLine.' },
        { en: 'A Customer owns its Orders with composition.', da: 'En Customer ejer sine Orders med composition.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Multiplicities are read from the opposite end: 1 means one customer per order, 0..* means many orders per customer, and 1 at the Product end means one product per line. A product can sit on zero or more lines, and Customer–Order is a navigable association, not a composition.',
        da: 'Multipliciteter læses fra den modsatte ende: 1 betyder én kunde pr. ordre, 0..* betyder mange ordrer pr. kunde, og 1 ved Product betyder ét produkt pr. linje. Et produkt kan optræde på nul eller flere linjer, og Customer–Order er en navigerbar association, ikke en composition.',
      },
    }),
    b.multi({
      slug: 'store-diagram-relationship-kinds',
      section: 'Complete Class Diagram',
      prompt: {
        en: 'Which kinds of relationship appear in this diagram? Select all that apply.',
        da: 'Hvilke slags relationer findes i dette diagram? Vælg alle, der passer.',
      },
      code: 'classDiagram\n    class Customer {\n        -String name\n        +placeOrder() Order\n    }\n    class Order {\n        -int orderNumber\n        +calculateTotal() double\n    }\n    class OrderLine {\n        -int quantity\n        +getSubtotal() double\n    }\n    class Product {\n        -String name\n        +getPrice() double\n    }\n    class PaymentMethod {\n        <<interface>>\n        +pay(amount: double) void\n    }\n    class CardPayment {\n        +pay(amount: double) void\n    }\n\n    Customer "1" --> "0..*" Order : places\n    Order "1" *-- "1..*" OrderLine : contains\n    OrderLine "0..*" --> "1" Product : references\n    Order ..> PaymentMethod : uses\n    PaymentMethod <|.. CardPayment',
      options: [
        { en: 'Composition', da: 'Composition' },
        { en: 'Dependency', da: 'Dependency' },
        { en: 'Realization', da: 'Realization' },
        { en: 'Aggregation', da: 'Aggregation' },
        { en: 'Generalization between Customer and Order', da: 'Generalization mellem Customer og Order' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Order–OrderLine is a composition, Order ..> PaymentMethod is a dependency, and PaymentMethod <|.. CardPayment is a realization. There is no hollow diamond aggregation and no inheritance between Customer and Order.',
        da: 'Order–OrderLine er en composition, Order ..> PaymentMethod er en dependency, og PaymentMethod <|.. CardPayment er en realization. Der er ingen aggregation med hul diamant og ingen arv mellem Customer og Order.',
      },
    }),
    b.single({
      slug: 'order-uses-payment-interface',
      section: 'Complete Class Diagram',
      prompt: {
        en: 'What does the line Order ..> PaymentMethod : uses mean?',
        da: 'Hvad betyder linjen Order ..> PaymentMethod : uses?',
      },
      code: 'Order ..> PaymentMethod : uses\nPaymentMethod <|.. CardPayment',
      options: [
        { en: 'Order uses PaymentMethod, for example as a parameter, without owning it.', da: 'Order bruger PaymentMethod, for eksempel som parameter, uden at eje den.' },
        { en: 'Order inherits from PaymentMethod.', da: 'Order arver fra PaymentMethod.' },
        { en: 'Order contains PaymentMethod objects with composition.', da: 'Order indeholder PaymentMethod-objekter med composition.' },
        { en: 'PaymentMethod implements Order.', da: 'PaymentMethod implementerer Order.' },
      ],
      answer: 0,
      explanation: {
        en: 'A dashed arrow is a dependency: Order uses the interface to process a payment but does not store or own it. Inheritance would use a solid line with a hollow triangle pointing at PaymentMethod.',
        da: 'En stiplet pil er en dependency: Order bruger interfacet til at behandle en betaling, men gemmer eller ejer det ikke. Arv ville bruge en optrukket linje med en hul trekant, der peger mod PaymentMethod.',
      },
    }),
    b.single({
      slug: 'customer-direct-relation',
      section: 'Complete Class Diagram',
      prompt: {
        en: 'Which class does Customer have a direct relationship to in the diagram?',
        da: 'Hvilken klasse har Customer en direkte relation til i diagrammet?',
      },
      code: 'Customer "1" --> "0..*" Order : places\nOrder "1" *-- "1..*" OrderLine : contains\nOrderLine "0..*" --> "1" Product : references\nOrder ..> PaymentMethod : uses\nPaymentMethod <|.. CardPayment',
      options: [
        { en: 'Only Order', da: 'Kun Order' },
        { en: 'Order and PaymentMethod', da: 'Order og PaymentMethod' },
        { en: 'OrderLine and Product', da: 'OrderLine og Product' },
        { en: 'PaymentMethod and CardPayment', da: 'PaymentMethod og CardPayment' },
      ],
      answer: 0,
      explanation: {
        en: 'Customer has a single association, to Order. The connections to PaymentMethod, Product and CardPayment are reached through Order and OrderLine, not directly from Customer.',
        da: 'Customer har kun én association, til Order. Forbindelserne til PaymentMethod, Product og CardPayment nås gennem Order og OrderLine, ikke direkte fra Customer.',
      },
    }),
    b.single({
      slug: 'orderline-attributes',
      section: 'Complete Class Diagram',
      prompt: {
        en: 'Which attributes does OrderLine have according to the diagram?',
        da: 'Hvilke attributter har OrderLine ifølge diagrammet?',
      },
      code: 'classDiagram\n    class OrderLine {\n        -int quantity\n        -double unitPrice\n        +getSubtotal() double\n    }\n    class Product {\n        -String name\n        -double price\n        +getPrice() double\n    }\n\n    Order "1" *-- "1..*" OrderLine : contains\n    OrderLine "0..*" --> "1" Product : references',
      options: [
        { en: 'quantity and unitPrice', da: 'quantity og unitPrice' },
        { en: 'quantity, unitPrice and total', da: 'quantity, unitPrice og total' },
        { en: 'name and price', da: 'name og price' },
        { en: 'orderNumber and quantity', da: 'orderNumber og quantity' },
      ],
      answer: 0,
      explanation: {
        en: 'Only the middle compartment holds attributes, and OrderLine lists quantity and unitPrice. getSubtotal is an operation, name and price belong to Product, and orderNumber belongs to Order.',
        da: 'Kun den midterste sektion indeholder attributter, og OrderLine viser quantity og unitPrice. getSubtotal er en operation, name og price tilhører Product, og orderNumber tilhører Order.',
      },
    }),
    b.tokens({
      slug: 'store-multiplicity-gaps',
      section: 'Complete Class Diagram',
      prompt: {
        en: 'Complete the multiplicities so one customer can place many orders and each order has exactly one customer.',
        da: 'Udfyld multipliciteterne, så én kunde kan placere mange ordrer, og hver ordre har præcis én kunde.',
      },
      code: 'Customer "{{customer}}" --> "{{orders}}" Order : places\nOrder "1" *-- "1..*" OrderLine : contains\nOrderLine "0..*" --> "1" Product : references',
      tokens: ['1', '0..*', '1..*', '0..1'],
      answers: { customer: 0, orders: 1 },
      explanation: {
        en: 'The 1 goes at Customer because each order has exactly one customer. The 0..* goes at Order because a customer may place zero or more orders.',
        da: '1 står ved Customer, fordi hver ordre har præcis én kunde. 0..* står ved Order, fordi en kunde kan placere nul eller flere ordrer.',
      },
    }),

    // UML vs Java
    b.single({
      slug: 'public-field-mapping',
      section: 'UML vs Java',
      prompt: {
        en: 'Which Java field declaration corresponds to the standard UML attribute + age: int?',
        da: 'Hvilken Java-feltdeklaration svarer til standard-UML-attributten + age: int?',
      },
      options: [
        { en: 'public int age;', da: 'public int age;' },
        { en: 'private int age;', da: 'private int age;' },
        { en: 'protected int age;', da: 'protected int age;' },
        { en: 'int age;', da: 'int age;' },
      ],
      answer: 0,
      explanation: {
        en: 'The plus sign means `public`. Java puts the type before the name, as in `public int age;`. Without a modifier, the field has package-private access.',
        da: 'Plustegnet betyder `public`. I Java står typen før navnet, som i `public int age;`. Uden en modifikator har de øvrige klasser i samme pakke adgang til feltet.',
      },
    }),
    b.categorise({
      slug: 'java-code-for-relationship',
      section: 'UML vs Java',
      prompt: {
        en: 'Sort each piece of Java code as typical of a UML association or a UML dependency.',
        da: 'Sortér hvert stykke Java-kode som typisk for en UML-association eller en UML-dependency.',
      },
      categories: [
        { en: 'Typical association', da: 'Typisk association' },
        { en: 'Typical dependency', da: 'Typisk dependency' },
      ],
      items: [
        [{ en: 'private Student student; as a field', da: 'private Student student; som felt' }, 0],
        [{ en: 'A constructor that stores the reference in a field', da: 'En konstruktør, der gemmer referencen i et felt' }, 0],
        [{ en: 'A method parameter used and then forgotten', da: 'En metodeparameter, der bruges og derefter glemmes' }, 1],
        [{ en: 'A local variable of another class used in one method', da: 'En lokal variabel af en anden klasse brugt i én metode' }, 1],
      ],
      explanation: {
        en: 'An association is structural and usually a reference field. A dependency is a temporary use, often a parameter or a local variable that is not kept.',
        da: 'En association er strukturel og oftest et referencefelt. En dependency er en midlertidig brug, ofte en parameter eller en lokal variabel, som ikke gemmes.',
      },
    }),
    b.match({
      slug: 'uml-to-java',
      section: 'UML vs Java',
      prompt: {
        en: 'Match each UML element with the Java code that implements it.',
        da: 'Match hvert UML-element med den Java-kode, der implementerer det.',
      },
      pairs: [
        [{ code: '- name: String' }, { en: 'private String name;', da: 'private String name;' }],
        [{ code: '+ getName(): String' }, { en: 'public String getName()', da: 'public String getName()' }],
        [{ code: '+ setAge(age: int): void' }, { en: 'public void setAge(int age)', da: 'public void setAge(int age)' }],
        [{ code: '+ Person(name: String)' }, { en: 'public Person(String name)', da: 'public Person(String name)' }],
        [{ code: 'solid line with a hollow triangle' }, { en: 'extends', da: 'extends' }],
      ],
      explanation: {
        en: 'UML visibility symbols become Java modifiers, name: Type becomes Type name, and the constructor has no return type in either notation. A solid hollow triangle means inheritance, written with extends.',
        da: 'UML-synlighedssymboler bliver Java-modifikatorer, navn: Type bliver Type navn, og konstruktøren har ingen returtype i nogen af notationerne. En optrukket hul trekant betyder arv og skrives med extends.',
      },
    }),
    retire(b.categorise({
      slug: 'uml-or-java-notation',
      section: 'UML vs Java',
      prompt: {
        en: 'Sort each element as UML notation or Java code.',
        da: 'Sortér hvert element som UML-notation eller Java-kode.',
      },
      categories: [
        { en: 'UML notation', da: 'UML-notation' },
        { en: 'Java code', da: 'Java-kode' },
      ],
      items: [
        [{ en: '#', da: '#' }, 0],
        [{ en: '~', da: '~' }, 0],
        [{ en: '*--', da: '*--' }, 0],
        [{ en: '1..*', da: '1..*' }, 0],
        [{ en: 'extends', da: 'extends' }, 1],
        [{ en: 'implements', da: 'implements' }, 1],
        [{ en: 'private', da: 'private' }, 1],
        [{ en: 'public', da: 'public' }, 1],
      ],
      explanation: {
        en: 'UML uses visibility symbols plus line and multiplicity notation. Java uses keywords such as extends, implements, private and public.',
        da: 'UML bruger synlighedssymboler samt linje- og multiplicitetsnotation. Java bruger nøgleord som extends, implements, private og public.',
      },
    })),
    b.categorise({
      slug: 'uml-or-java-notation-mermaid',
      section: 'UML vs Java',
      prompt: {
        en: 'The class diagram is written as Mermaid source. Sort each element by whether it belongs to that Mermaid class-diagram source or to Java code.',
        da: 'Klassediagrammet er skrevet som Mermaid-kilde. Sortér hvert element efter, om det hører til denne Mermaid-kilde til klassediagrammet eller til Java-kode.',
      },
      categories: [
        { en: 'Mermaid class diagram source', da: 'Mermaid-kilde til klassediagram' },
        { en: 'Java code', da: 'Java-kode' },
      ],
      items: [
        [{ en: '#', da: '#' }, 0],
        [{ en: '~', da: '~' }, 0],
        [{ en: '*--', da: '*--' }, 0],
        [{ en: '1..*', da: '1..*' }, 0],
        [{ en: 'extends', da: 'extends' }, 1],
        [{ en: 'implements', da: 'implements' }, 1],
        [{ en: 'private', da: 'private' }, 1],
        [{ en: 'public', da: 'public' }, 1],
      ],
      explanation: {
        en: 'In the Mermaid source of a class diagram, #, ~, *-- and 1..* belong to the diagram syntax: # and ~ are visibility symbols, *-- is a composition line and 1..* a multiplicity. Java uses keywords such as extends, implements, private and public; the ~ operator in Java is the bitwise complement and means something else entirely.',
        da: 'I Mermaid-kilden til et klassediagram hører #, ~, *-- og 1..* til diagrammets notation: # og ~ er synlighedssymboler, *-- er en kompositionslinje, og 1..* en multiplicitet. Java bruger nøgleord som extends, implements, private og public; operatoren ~ i Java er den bitvise komplement og betyder noget helt andet.',
      },
    }),
    retire(b.matrix({
      slug: 'uml-java-correspondence',
      section: 'UML vs Java',
      prompt: {
        en: 'Is each statement about the correspondence between UML and Java true or false?',
        da: 'Er hvert udsagn om sammenhængen mellem UML og Java sandt eller falsk?',
      },
      rows: [
        [{ en: 'A solid line with a hollow triangle corresponds to extends.', da: 'En optrukket linje med en hul trekant svarer til extends.' }, 0],
        [{ en: 'A dashed line with a hollow triangle corresponds to implements.', da: 'En stiplet linje med en hul trekant svarer til implements.' }, 0],
        [{ en: 'An association is often a field holding an object reference.', da: 'En association er ofte et felt, der gemmer en objektreference.' }, 0],
        [{ en: 'A dependency is often a parameter or a temporary use.', da: 'En dependency er ofte en parameter eller en midlertidig brug.' }, 0],
        [{ en: 'UML shows the conditions inside a method body.', da: 'UML viser betingelserne inde i en metodekrop.' }, 1],
      ],
      explanation: {
        en: 'Inheritance and realization map to extends and implements, association to a reference field, and dependency to a parameter or temporary use. UML stops at the design and does not show method bodies.',
        da: 'Arv og realization svarer til extends og implements, association til et referencefelt og dependency til en parameter eller midlertidig brug. UML stopper ved designet og viser ikke metodekroppe.',
      },
    })),
    b.matrix({
      slug: 'uml-java-correspondence-class-diagram',
      section: 'UML vs Java',
      prompt: {
        en: 'Is each statement about the correspondence between UML class diagrams and Java true or false?',
        da: 'Er hvert udsagn om sammenhængen mellem UML-klassediagrammer og Java sandt eller falsk?',
      },
      rows: [
        [{ en: 'A solid line with a hollow triangle corresponds to extends.', da: 'En optrukket linje med en hul trekant svarer til extends.' }, 0],
        [{ en: 'A dashed line with a hollow triangle corresponds to implements.', da: 'En stiplet linje med en hul trekant svarer til implements.' }, 0],
        [{ en: 'An association is often a field holding an object reference.', da: 'En association er ofte et felt, der gemmer en objektreference.' }, 0],
        [{ en: 'A dependency is often a parameter or a temporary use.', da: 'En dependency er ofte en parameter eller en midlertidig brug.' }, 0],
        [{ en: 'A UML class diagram shows the conditions inside a method body.', da: 'Et UML-klassediagram viser betingelserne inde i en metodekrop.' }, 1],
      ],
      explanation: {
        en: 'Inheritance and realization map to extends and implements, association to a reference field, and dependency to a parameter or temporary use. A UML class diagram stops at the design and does not show method bodies; other kinds of UML, such as activity diagrams, do model behaviour.',
        da: 'Arv og realization svarer til extends og implements, association til et referencefelt og dependency til en parameter eller midlertidig brug. Et UML-klassediagram stopper ved designet og viser ikke metodekroppe; andre UML-typer, som aktivitetsdiagrammer, modellerer derimod adfærd.',
      },
    }),
    b.multi({
      slug: 'why-use-uml',
      section: 'UML vs Java',
      prompt: {
        en: 'Which of these are uses of UML? Select all that apply.',
        da: 'Hvilke af disse er anvendelser af UML? Vælg alle, der passer.',
      },
      options: [
        { en: 'Plan classes before writing code', da: 'Planlægge klasser, før koden skrives' },
        { en: 'Understand existing code', da: 'Forstå eksisterende kode' },
        { en: 'Document relationships between classes', da: 'Dokumentere relationer mellem klasser' },
        { en: 'Replace the Java compiler', da: 'Erstatte Java-compileren' },
        { en: 'Specify the exact loop inside a method', da: 'Fastlægge den præcise løkke inde i en metode' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A UML class diagram is used to plan, understand and document the structure of classes. It is not executable and does not specify implementation details such as loops; other kinds of UML, such as activity diagrams, do model behaviour.',
        da: 'Et UML-klassediagram bruges til at planlægge, forstå og dokumentere klassers struktur. Det er ikke eksekverbart og angiver ikke implementeringsdetaljer som løkker; andre UML-typer, som aktivitetsdiagrammer, modellerer derimod adfærd.',
      },
    }),
    b.bug({
      slug: 'visibility-mismatch',
      section: 'UML vs Java',
      prompt: {
        en: 'The diagram specifies the attribute - name: String, but the Java code does not follow it. Mark the line with the bug.',
        da: 'Diagrammet angiver attributten - name: String, men Java-koden følger den ikke. Markér linjen med fejlen.',
      },
      code: 'public class Person {\n    public String name;\n\n    public Person(String name) {\n        this.name = name;\n    }\n\n    public String getName() {\n        return name;\n    }\n}',
      line: 2,
      explanation: {
        en: 'The minus sign means `private`, but the field is `public`, which breaks encapsulation. Line 2 should declare `private String name;` so access goes through the public getter.',
        da: 'Minustegnet betyder `private`, men feltet er `public`, hvilket bryder indkapslingen. Linje 2 skal erklære `private String name;`, så adgangen går gennem den offentlige getter.',
      },
    }),
    b.typed({
      slug: 'getter-header',
      section: 'UML vs Java',
      prompt: {
        en: 'Write the method header for the UML operation + getName(): String. The body already returns name.',
        da: 'Skriv metodehovedet til UML-operationen + getName(): String. Kroppen returnerer allerede name.',
      },
      code: 'public class Person {\n    private String name;\n\n    public Person(String name) {\n        this.name = name;\n    }\n\n    {{answer}} {\n        return name;\n    }\n}',
      expected: 'public String getName()',
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        Person p = new Person("Ada");\n        if (!"Ada".equals(p.getName())) throw new AssertionError("name");\n    }\n}\n\nclass Person {\n    private String name;\n\n    public Person(String name) {\n        this.name = name;\n    }\n\n    {{answer}} {\n        return name;\n    }\n}',
      explanation: {
        en: 'The plus sign gives public, the operation takes no parameters, and it returns String. That gives public String getName().',
        da: 'Plusset giver public, operationen tager ingen parametre, og den returnerer String. Det giver public String getName().',
      },
    }),
  ],
};
