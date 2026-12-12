import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.31-abstract-classes-interfaces';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s14']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Abstract classes
    b.single({
      slug: 'abstract-no-abstract-methods',
      section: 'Abstract classes',
      prompt: {
        en: 'Shape has no abstract methods at all. What happens with this line?',
        da: 'Shape har slet ingen abstrakte metoder. Hvad sker der med denne linje?',
      },
      code: 'abstract class Shape {\n    public void move(double x, double y) {\n        // moves the shape\n    }\n}\n\nShape shape = new Shape();',
      options: [
        { en: 'It does not compile: abstract classes cannot be instantiated.', da: 'Den kan ikke kompilere: abstrakte klasser kan ikke instansieres.' },
        { en: 'It compiles: without abstract methods the class is effectively concrete.', da: 'Den kompilerer: uden abstrakte metoder er klassen reelt konkret.' },
        { en: 'It compiles, but the object has no state.', da: 'Den kompilerer, men objektet har ingen tilstand.' },
        { en: 'It compiles with a warning from the compiler.', da: 'Den kompilerer med en advarsel fra compileren.' },
      ],
      answer: 0,
      explanation: {
        en: 'The abstract modifier prevents direct instantiation even when the class has no abstract methods. A concrete subclass must be used to create an object.',
        da: 'Modifieren abstract forhindrer direkte instansiering, også når klassen ikke har abstrakte metoder. Der skal en konkret subklasse til for at oprette et objekt.',
      },
    }),
    b.bug({
      slug: 'instantiate-abstract-bug',
      section: 'Abstract classes',
      prompt: {
        en: 'The program should print a sound, but it does not compile. Mark the line with the bug.',
        da: 'Programmet skal udskrive en lyd, men det kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'abstract class Animal {\n    public abstract void makeSound();\n}\n\nclass Dog extends Animal {\n    @Override\n    public void makeSound() {\n        System.out.println("Woof!");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal animal = new Animal();\n        animal.makeSound();\n    }\n}',
      line: 14,
      explanation: {
        en: 'Animal is abstract and cannot be instantiated with new. Line 14 must create a Dog, which supplies the missing implementation of makeSound().',
        da: 'Animal er abstrakt og kan ikke instansieres med new. Linje 14 skal oprette en Dog, som leverer den manglende implementering af makeSound().',
      },
    }),
    b.matrix({
      slug: 'abstract-class-facts',
      section: 'Abstract classes',
      prompt: {
        en: 'Is each statement about abstract classes true or false?',
        da: 'Er hvert udsagn om abstrakte klasser sandt eller falsk?',
      },
      rows: [
        [{ en: 'An abstract class can have constructors.', da: 'En abstrakt klasse kan have konstruktører.' }, 0],
        [{ en: 'An abstract class can have private fields.', da: 'En abstrakt klasse kan have private felter.' }, 0],
        [{ en: 'An abstract class can be instantiated with new.', da: 'En abstrakt klasse kan instansieres med new.' }, 1],
        [{ en: 'An abstract subclass may leave inherited abstract methods unimplemented.', da: 'En abstrakt subklasse kan lade nedarvede abstrakte metoder stå uimplementeret.' }, 0],
        [{ en: 'A concrete subclass may leave an inherited abstract method unimplemented.', da: 'En konkret subklasse kan lade en nedarvet abstrakt metode stå uimplementeret.' }, 1],
      ],
      explanation: {
        en: 'Abstract classes can have fields, constructors and concrete methods, but they cannot be instantiated. Only an abstract subclass may leave abstract methods unimplemented; a concrete subclass must implement all of them.',
        da: 'Abstrakte klasser kan have felter, konstruktører og konkrete metoder, men de kan ikke instansieres. Kun en abstrakt subklasse må efterlade abstrakte metoder uimplementeret; en konkret subklasse skal implementere dem alle.',
      },
    }),
    b.single({
      slug: 'protected-abstract-constructor',
      section: 'Abstract classes',
      prompt: {
        en: 'Shape is abstract and its constructor is protected. Who may call that constructor?',
        da: 'Shape er abstrakt, og dens konstruktør er protected. Hvem må kalde den konstruktør?',
      },
      code: 'abstract class Shape {\n    protected Shape(double x, double y) {\n        // initialises the position\n    }\n}',
      options: [
        { en: 'Its subclasses, through super(...) — Shape itself cannot be instantiated.', da: 'Dens subklasser, via super(...) — Shape selv kan ikke instansieres.' },
        { en: 'Any code, because protected means the same as public.', da: 'Enhver kode, for protected betyder det samme som public.' },
        { en: 'Nobody: constructors of abstract classes are never called.', da: 'Ingen: konstruktører i abstrakte klasser bliver aldrig kaldt.' },
        { en: 'Only code inside the Shape class itself.', da: 'Kun kode inde i selve Shape-klassen.' },
      ],
      answer: 0,
      explanation: {
        en: 'The protected constructor is accessible to subclasses, which call it with super(...) to initialise the superclass part of the object. Shape itself cannot be instantiated.',
        da: 'En protected konstruktør er tilgængelig for subklasserne, som kalder den med super(...) for at initialisere superclass-delen af objektet. Selve Shape kan ikke instansieres.',
      },
    }),
    b.tokens({
      slug: 'abstract-keyword-twice',
      section: 'Abstract classes',
      prompt: {
        en: 'One keyword is missing in two places. Fill both slots so the class compiles.',
        da: 'Ét nøgleord mangler to steder. Udfyld begge pladser, så klassen kan kompilere.',
      },
      code: 'public {{kw1}} class Animal {\n    public {{kw2}} void makeSound();\n\n    public void rest() {\n        System.out.println("Resting");\n    }\n}',
      tokens: ['abstract', 'final', 'static', 'interface', 'void'],
      answers: { kw1: 0, kw2: 0 },
      explanation: {
        en: 'Both the class and the method need abstract: the class can then not be instantiated, and the method has no implementation.',
        da: 'Både klassen og metoden skal markeres med abstract: klassen kan derefter ikke instansieres, og metoden har ingen implementering.',
      },
    }),

    // Abstract methods
    b.single({
      slug: 'valid-abstract-declaration',
      section: 'Abstract methods',
      prompt: {
        en: 'Which declaration is a correct abstract method?',
        da: 'Hvilken erklæring er en korrekt abstrakt metode?',
      },
      options: [
        { en: 'public abstract double getArea();', da: 'public abstract double getArea();' },
        { en: 'public abstract double getArea() { return 0.0; }', da: 'public abstract double getArea() { return 0.0; }' },
        { en: 'abstract public void draw() { }', da: 'abstract public void draw() { }' },
        { en: 'public abstract getArea();', da: 'public abstract getArea();' },
      ],
      answer: 0,
      explanation: {
        en: 'An abstract method has a return type, a name and a parameter list but no body; the declaration ends with a semicolon.',
        da: 'En abstrakt metode har en returtype, et navn og en parameterliste, men ingen krop; erklæringen slutter med et semikolon.',
      },
    }),
    b.multi({
      slug: 'abstract-modifier-conflicts',
      section: 'Abstract methods',
      prompt: {
        en: 'Which modifiers can NOT be combined with abstract on a method declaration? Select all that apply.',
        da: 'Hvilke modifiers kan IKKE kombineres med abstract på en metodeerklæring? Vælg alle, der passer.',
      },
      options: [
        { en: 'private', da: 'private' },
        { en: 'static', da: 'static' },
        { en: 'final', da: 'final' },
        { en: 'protected', da: 'protected' },
        { en: 'public', da: 'public' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A private method would not be inherited and could not be overridden, static methods are not dynamically overridden, and a final method cannot be overridden while an abstract method needs an implementation. protected and public work fine.',
        da: 'En private-metode ville ikke blive nedarvet og kunne ikke overrides, static-metoder bliver ikke dynamisk overridet, og en final-metode kan ikke overrides, mens en abstrakt metode har brug for en implementering. protected og public fungerer fint.',
      },
    }),
    b.typed({
      slug: 'declare-abstract-area',
      section: 'Abstract methods',
      prompt: {
        en: 'Complete the abstract class so it compiles. The method returns a double, takes no parameters and is named getArea.',
        da: 'Udfyld den abstrakte klasse, så den kan kompilere. Metoden returnerer en double, tager ingen parametre og hedder getArea.',
      },
      code: 'abstract class Shape {\n    {{answer}}\n}\n\nclass Circle extends Shape {\n    private final double radius;\n\n    public Circle(double radius) {\n        this.radius = radius;\n    }\n\n    @Override\n    public double getArea() {\n        return 3.0 * radius * radius;\n    }\n}',
      expected: 'abstract double getArea();',
      alternatives: [
        'public abstract double getArea();',
        'protected abstract double getArea();',
      ],
      codeCheck: 'abstract class Shape {\n    {{answer}}\n}\n\nclass Circle extends Shape {\n    private final double radius;\n\n    public Circle(double radius) {\n        this.radius = radius;\n    }\n\n    @Override\n    public double getArea() {\n        return 3.0 * radius * radius;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape shape = new Circle(2);\n        if (shape.getArea() != 12.0) throw new AssertionError("area");\n    }\n}',
      explanation: {
        en: 'An abstract method declaration has a return type, a name and a parameter list, and ends with a semicolon; the concrete subclass supplies the implementation.',
        da: 'En abstrakt metodeerklæring har en returtype, et navn og en parameterliste og slutter med et semikolon; den konkrete subklasse leverer implementeringen.',
      },
    }),
    b.bug({
      slug: 'abstract-method-body-bug',
      section: 'Abstract methods',
      prompt: {
        en: 'This abstract class does not compile. Mark the line with the bug.',
        da: 'Denne abstrakte klasse kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'abstract class Shape {\n    public abstract double getArea() {\n        return 0.0;\n    }\n}',
      line: 2,
      explanation: {
        en: 'An abstract method has no body: the declaration must end with a semicolon instead of braces, as on line 2.',
        da: 'En abstrakt metode har ingen krop: erklæringen skal slutte med et semikolon i stedet for klammer, som på linje 2.',
      },
    }),
    b.single({
      slug: 'override-visibility-widening',
      section: 'Abstract methods',
      prompt: {
        en: 'An abstract class declares `protected abstract boolean isValid(String input);`. Which override compiles in a concrete subclass?',
        da: 'En abstrakt klasse erklærer `protected abstract boolean isValid(String input);`. Hvilken override kan kompilere i en konkret subklasse?',
      },
      code: 'abstract class Validator {\n    protected abstract boolean isValid(String input);\n}',
      options: [
        { en: '@Override public boolean isValid(String input) { ... }', da: '@Override public boolean isValid(String input) { ... }' },
        { en: '@Override boolean isValid(String input) { ... }', da: '@Override boolean isValid(String input) { ... }' },
        { en: '@Override private boolean isValid(String input) { ... }', da: '@Override private boolean isValid(String input) { ... }' },
        { en: '@Override static boolean isValid(String input) { ... }', da: '@Override static boolean isValid(String input) { ... }' },
      ],
      answer: 0,
      explanation: {
        en: 'An override may not reduce visibility: protected may stay protected or become public. Package-private and private are more restrictive, and a static method does not override an instance method.',
        da: 'En override må ikke gøre synligheden mere restriktiv: protected må blive ved med at være protected eller blive til public. Package-private og private er mere restriktive, og en static-metode overrider ikke en instansmetode.',
      },
    }),
    b.single({
      slug: 'abstract-guarantee',
      section: 'Abstract methods',
      prompt: {
        en: 'Shape declares `public abstract double getArea();`, and every concrete subclass implements it. What does the abstract declaration actually guarantee?',
        da: 'Shape erklærer `public abstract double getArea();`, og hver konkret subklasse implementerer den. Hvad garanterer den abstrakte erklæring rent faktisk?',
      },
      options: [
        { en: 'That a concrete subclass supplies an implementation — not that it computes the area correctly.', da: 'At en konkret subklasse leverer en implementering — ikke at den beregner arealet korrekt.' },
        { en: 'That getArea() always returns the mathematically correct area.', da: 'At getArea() altid returnerer det matematisk korrekte areal.' },
        { en: 'That every Shape object has a valid area when it is created.', da: 'At hvert Shape-objekt har et gyldigt areal, når det oprettes.' },
        { en: 'That the compiler verifies each implementation against the geometry.', da: 'At compileren tjekker hver implementering mod geometrien.' },
      ],
      answer: 0,
      explanation: {
        en: 'The compiler only checks that an implementation exists and matches the signature; whether the behaviour is correct remains the subclass\'s responsibility.',
        da: 'Compileren tjekker kun, at der findes en implementering, som matcher signaturen; om adfærden er korrekt er subklassens ansvar.',
      },
    }),

    // Shared state and concrete methods
    b.output({
      slug: 'displayinfo-dispatch',
      section: 'Shared state and concrete methods',
      code: 'abstract class Shape {\n    public abstract double getArea();\n\n    public void displayInfo() {\n        System.out.print("Area: " + getArea());\n    }\n}\n\nclass Square extends Shape {\n    private final double side;\n\n    public Square(double side) {\n        this.side = side;\n    }\n\n    @Override\n    public double getArea() {\n        return side * side;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape shape = new Square(4);\n        shape.displayInfo();\n    }\n}',
      run: 'public class Main {\n    public static void main(String[] args) {\n        Shape shape = new Square(4);\n        shape.displayInfo();\n    }\n}\n\nabstract class Shape {\n    public abstract double getArea();\n\n    public void displayInfo() {\n        System.out.print("Area: " + getArea());\n    }\n}\n\nclass Square extends Shape {\n    private final double side;\n\n    public Square(double side) {\n        this.side = side;\n    }\n\n    @Override\n    public double getArea() {\n        return side * side;\n    }\n}',
      options: ['Area: 16.0', 'Area: 16', 'Area: 0.0', 'Area:'],
      answer: 0,
      explanation: {
        en: 'displayInfo() is inherited concrete code, but its call to getArea() uses the concrete object\'s implementation, which returns side * side for a side of 4.',
        da: 'displayInfo() er nedarvet konkret kode, men dens kald af getArea() bruger det konkrete objekts implementering, som returnerer side * side, altså 16.0.',
      },
    }),
    b.single({
      slug: 'reference-vs-object',
      section: 'Shared state and concrete methods',
      prompt: {
        en: 'Shape is an abstract reference; the object is a Circle. Which implementation of getPerimeter() runs?',
        da: 'Shape er en abstrakt reference; objektet er en Circle. Hvilken implementering af getPerimeter() kører?',
      },
      code: 'Shape shape = new Circle(1, 1, 2);\ndouble perimeter = shape.getPerimeter();',
      options: [
        { en: 'Circle\'s: the object\'s runtime type decides which overridden method runs.', da: 'Circles: objektets runtime-type afgør, hvilken overridet metode der kører.' },
        { en: 'Shape\'s: the reference type decides which implementation runs.', da: 'Shapes: referencetypen afgør, hvilken implementering der kører.' },
        { en: 'Neither: getPerimeter() must be called on a Circle variable.', da: 'Ingen af dem: getPerimeter() skal kaldes på en Circle-variabel.' },
        { en: 'It depends on where in the file the call is written.', da: 'Det afhænger af, hvor i filen kaldet står.' },
      ],
      answer: 0,
      explanation: {
        en: 'The reference type decides which methods can be called; the object\'s runtime type decides which override runs. That is polymorphism.',
        da: 'Referencetypen afgør, hvilke metoder der kan kaldes; objektets runtime-type afgør, hvilken override der kører. Det er polymorfi.',
      },
    }),
    b.typed({
      slug: 'super-call-constructor',
      section: 'Shared state and concrete methods',
      prompt: {
        en: 'Complete the Rect constructor so the position fields of Shape are initialised.',
        da: 'Udfyld Rects konstruktør, så positionsfelterne i Shape bliver initialiseret.',
      },
      code: 'abstract class Shape {\n    private final double x;\n    private final double y;\n\n    protected Shape(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    public String getPosition() {\n        return "(" + x + ", " + y + ")";\n    }\n\n    public abstract double getArea();\n}\n\nclass Rect extends Shape {\n    private final double w;\n    private final double h;\n\n    public Rect(double x, double y, double w, double h) {\n        {{answer}}\n        this.w = w;\n        this.h = h;\n    }\n\n    @Override\n    public double getArea() {\n        return w * h;\n    }\n}',
      expected: 'super(x, y);',
      codeCheck: 'abstract class Shape {\n    private final double x;\n    private final double y;\n\n    protected Shape(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    public String getPosition() {\n        return "(" + x + ", " + y + ")";\n    }\n\n    public abstract double getArea();\n}\n\nclass Rect extends Shape {\n    private final double w;\n    private final double h;\n\n    public Rect(double x, double y, double w, double h) {\n        {{answer}}\n        this.w = w;\n        this.h = h;\n    }\n\n    @Override\n    public double getArea() {\n        return w * h;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Rect rect = new Rect(1, 2, 3, 4);\n        if (!rect.getPosition().equals("(1.0, 2.0)")) throw new AssertionError("position");\n        if (rect.getArea() != 12.0) throw new AssertionError("area");\n    }\n}',
      explanation: {
        en: 'A subclass constructor calls super(x, y) to initialise the superclass part of the object before setting its own fields.',
        da: 'En subklassekonstruktør kalder super(x, y) for at initialisere superclass-delen af objektet, før den sætter sine egne felter.',
      },
    }),
    b.single({
      slug: 'arraylist-of-shape',
      section: 'Shared state and concrete methods',
      prompt: {
        en: 'shapes is a `List<Shape>`, and Shape is abstract. Which line can you NOT write?',
        da: 'shapes er en `List<Shape>`, og Shape er abstrakt. Hvilken linje kan du IKKE skrive?',
      },
      code: 'List<Shape> shapes = new ArrayList<>();',
      options: [
        { en: 'shapes.add(new Shape(0, 0));', da: 'shapes.add(new Shape(0, 0));' },
        { en: 'shapes.add(new Rectangle(0, 0, 5, 3));', da: 'shapes.add(new Rectangle(0, 0, 5, 3));' },
        { en: 'shapes.add(new Circle(1, 1, 2));', da: 'shapes.add(new Circle(1, 1, 2));' },
        { en: 'Shape first = shapes.get(0);', da: 'Shape first = shapes.get(0);' },
      ],
      answer: 0,
      explanation: {
        en: 'The list stores references of type Shape, but the objects must come from concrete subclasses: new Shape(...) does not compile. Adding a Rectangle or Circle and reading elements back as Shape are both fine.',
        da: 'Listen gemmer referencer af typen Shape, men objekterne skal komme fra konkrete subklasser: new Shape(...) kan ikke kompilere. At tilføje en Rectangle eller Circle og læse elementer tilbage som Shape er begge dele i orden.',
      },
    }),
    b.annotate({
      slug: 'shape-members-roles',
      section: 'Shared state and concrete methods',
      prompt: {
        en: 'Label each marked part of the abstract Shape class.',
        da: 'Sæt den rigtige forklaring på hver markeret del af den abstrakte klasse Shape.',
      },
      code: 'abstract class Shape {\n    private double x;\n    private double y;\n\n    protected Shape(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    public void move(double newX, double newY) {\n        x = newX;\n        y = newY;\n    }\n\n    public abstract double getArea();\n}',
      targets: [
        { text: 'private double x;', label: 'the field' },
        { text: 'protected Shape(double x, double y)', label: 'the constructor' },
        { text: 'public void move(double newX, double newY)', label: 'the concrete method' },
        { text: 'public abstract double getArea();', label: 'the abstract method' },
      ],
      annotations: [
        { en: 'Holds state that belongs to each shape object', da: 'Gemmer tilstand, der hører til hvert shape-objekt' },
        { en: 'Initialises the superclass part when a subclass calls super(...)', da: 'Initialiserer superclass-delen, når en subklasse kalder super(...)' },
        { en: 'Contains implemented code that subclasses inherit', da: 'Indeholder implementeret kode, som subklasserne arver' },
        { en: 'Declares an operation without an implementation; subclasses must supply it', da: 'Erklærer en operation uden implementering; subklasserne skal levere den' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'An abstract class mixes ordinary members with abstract declarations: fields and a constructor for the shared state, concrete methods to inherit, and abstract methods each subclass must implement.',
        da: 'En abstrakt klasse blander almindelige medlemmer med abstrakte erklæringer: felter og en konstruktør til den fælles tilstand, konkrete metoder at arve og abstrakte metoder, som hver subklasse skal implementere.',
      },
    }),
    b.output({
      slug: 'move-through-shape-reference',
      section: 'Shared state and concrete methods',
      code: 'abstract class Shape {\n    private double x;\n    private double y;\n\n    protected Shape(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    public void move(double newX, double newY) {\n        x = newX;\n        y = newY;\n    }\n\n    public String getPosition() {\n        return "(" + x + ", " + y + ")";\n    }\n\n    public abstract void draw();\n}\n\nclass Rectangle extends Shape {\n    public Rectangle(double x, double y) {\n        super(x, y);\n    }\n\n    @Override\n    public void draw() {\n        System.out.println("Rectangle at " + getPosition());\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape shape = new Rectangle(0, 0);\n        shape.move(10, 20);\n        shape.draw();\n    }\n}',
      run: 'public class Main {\n    public static void main(String[] args) {\n        Shape shape = new Rectangle(0, 0);\n        shape.move(10, 20);\n        shape.draw();\n    }\n}\n\nabstract class Shape {\n    private double x;\n    private double y;\n\n    protected Shape(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    public void move(double newX, double newY) {\n        x = newX;\n        y = newY;\n    }\n\n    public String getPosition() {\n        return "(" + x + ", " + y + ")";\n    }\n\n    public abstract void draw();\n}\n\nclass Rectangle extends Shape {\n    public Rectangle(double x, double y) {\n        super(x, y);\n    }\n\n    @Override\n    public void draw() {\n        System.out.println("Rectangle at " + getPosition());\n    }\n}',
      options: ['Rectangle at (10.0, 20.0)', 'Rectangle at (0.0, 0.0)', 'Rectangle at (10, 20)', '(10.0, 20.0)'],
      answer: 0,
      explanation: {
        en: 'move() is inherited concrete code that updates the private fields; draw() then prints getPosition() with the new coordinates.',
        da: 'move() er nedarvet konkret kode, der opdaterer de private felter; draw() udskriver derefter getPosition() med de nye koordinater.',
      },
    }),

    // Interfaces
    b.single({
      slug: 'implicit-public-abstract',
      section: 'Interfaces',
      prompt: {
        en: 'Inside `interface Drawable`, what is the declaration `void draw();` implicitly?',
        da: 'Inde i `interface Drawable`, hvad er erklæringen `void draw();` implicit?',
      },
      code: 'interface Drawable {\n    void draw();\n}',
      options: [
        { en: 'public abstract', da: 'public abstract' },
        { en: 'package-private abstract', da: 'package-private abstract' },
        { en: 'public static', da: 'public static' },
        { en: 'private abstract', da: 'private abstract' },
      ],
      answer: 0,
      explanation: {
        en: 'Every method declaration without a body in an interface is implicitly public abstract, so the implementation must be public.',
        da: 'Hver metodeerklæring uden krop i et interface er implicit public abstract, så implementeringen skal være public.',
      },
    }),
    b.bug({
      slug: 'implement-must-be-public',
      section: 'Interfaces',
      prompt: {
        en: 'Badge implements Drawable but the code does not compile. Mark the line with the bug.',
        da: 'Badge implementerer Drawable, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'interface Drawable {\n    void draw();\n}\n\nclass Badge implements Drawable {\n    @Override\n    void draw() {\n        System.out.println("Drawing a badge");\n    }\n}',
      line: 7,
      explanation: {
        en: 'The interface method is implicitly public, so the implementing method must be public. Without the modifier it would be package-private, which is more restrictive.',
        da: 'Interfacemetoden er implicit public, så den implementerende metode skal være public. Uden modifieren ville den være package-private, hvilket er mere restriktivt.',
      },
    }),
    b.categorise({
      slug: 'interface-members',
      section: 'Interfaces',
      prompt: {
        en: 'Sort each member into what may appear in an interface and what may not.',
        da: 'Sortér hvert element ind i, hvad der må være i et interface, og hvad der ikke må.',
      },
      categories: [
        { en: 'Allowed in an interface', da: 'Må være i et interface' },
        { en: 'Not allowed in an interface', da: 'Må ikke være i et interface' },
      ],
      items: [
        [{ en: 'void draw();', da: 'void draw();' }, 0],
        [{ en: 'default void replay() { play(); }', da: 'default void replay() { play(); }' }, 0],
        [{ en: 'int MAX_VOLUME = 100;', da: 'int MAX_VOLUME = 100;' }, 0],
        [{ en: 'static String name() { return "Player"; }', da: 'static String name() { return "Player"; }' }, 0],
        [{ en: 'private Shape field; (an instance field)', da: 'private Shape field; (et instansfelt)' }, 1],
        [{ en: 'Drawable() { } (a constructor)', da: 'Drawable() { } (en konstruktør)' }, 1],
      ],
      explanation: {
        en: 'An interface may have abstract method declarations, default and static methods with bodies, private helpers, and constants. It has no instance fields and no constructors.',
        da: 'Et interface må have abstrakte metodeerklæringer, default- og static-metoder med krop, private hjælpemetoder og konstanter. Det har ingen instansfelter og ingen konstruktører.',
      },
    }),
    b.output({
      slug: 'default-method-and-constant',
      section: 'Interfaces',
      code: 'interface Playable {\n    int MAX_VOLUME = 100;\n\n    void play();\n\n    default void replay() {\n        play();\n    }\n}\n\nclass MusicPlayer implements Playable {\n    @Override\n    public void play() {\n        System.out.println("Playing music");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Playable player = new MusicPlayer();\n        player.replay();\n        System.out.println(Playable.MAX_VOLUME);\n    }\n}',
      options: ['Playing music\n100', 'Playing music', '100', 'Playing music 100'],
      answer: 0,
      explanation: {
        en: 'replay() is a default method: the implementation lives in the interface and is inherited by MusicPlayer. MAX_VOLUME is implicitly public static final and is read through the interface name.',
        da: 'replay() er en default-metode: implementeringen ligger i interfacet og nedarves til MusicPlayer. MAX_VOLUME er implicit public static final og læses gennem interfacenavnet.',
      },
    }),
    b.typed({
      slug: 'implements-drawable',
      section: 'Interfaces',
      prompt: {
        en: 'Complete the class header so Icon implements Drawable.',
        da: 'Udfyld klassehovedet, så Icon implementerer Drawable.',
      },
      code: 'interface Drawable {\n    void draw();\n}\n\nclass Icon {{answer}} {\n    @Override\n    public void draw() {\n        System.out.println("Drawing an icon");\n    }\n}',
      expected: 'implements Drawable',
      codeCheck: 'interface Drawable {\n    void draw();\n}\n\nclass Icon {{answer}} {\n    static boolean drew = false;\n\n    @Override\n    public void draw() {\n        drew = true;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Drawable drawable = new Icon();\n        drawable.draw();\n        if (!Icon.drew) throw new AssertionError("draw was not called");\n    }\n}',
      explanation: {
        en: 'implements names the interface whose abstract methods the class must provide.',
        da: 'implements nævner interfacet, hvis abstrakte metoder klassen skal levere.',
      },
    }),
    b.single({
      slug: 'conflicting-defaults',
      section: 'Interfaces',
      prompt: {
        en: 'A concrete class implements two unrelated interfaces that each define default String name(). It inherits no implementation from a superclass. How does it resolve the conflict?',
        da: 'En konkret klasse implementerer to uafhængige interfaces, der begge definerer default String name(). Klassen arver ingen implementering fra en superklasse. Hvordan løser den konflikten?',
      },
      options: [
        { en: 'Override name() itself to resolve the conflict.', da: 'Override name() selv for at løse konflikten.' },
        { en: 'Nothing: both default methods run one after the other.', da: 'Intet: begge default-metoder kører én efter én.' },
        { en: 'Declare the class abstract; the conflict cannot be resolved.', da: 'Erklære klassen abstrakt; konflikten kan ikke løses.' },
        { en: 'Make one of the two interfaces final.', da: 'Gøre ét af de to interfaces final.' },
      ],
      answer: 0,
      explanation: {
        en: 'Unrelated inherited default methods with the same signature conflict; an explicit override in the class resolves it.',
        da: 'Urelaterede nedarvede default-metoder med samme signatur er i konflikt; en eksplicit override i klassen løser den.',
      },
    }),
    b.single({
      slug: 'inherited-satisfies-interface',
      section: 'Interfaces',
      prompt: {
        en: 'Animal has a public method `public void draw()` with a body. Dog extends Animal and declares `implements Drawable`, where Drawable requires `void draw();`. Dog does not declare draw() itself. Does it compile?',
        da: 'Animal har en public-metode `public void draw()` med en krop. Dog arver fra Animal og erklærer `implements Drawable`, hvor Drawable kræver `void draw();`. Dog erklærer ikke selv draw(). Kan det kompilere?',
      },
      code: 'interface Drawable {\n    void draw();\n}\n\nclass Animal {\n    public void draw() {\n        System.out.println("Drawing an animal");\n    }\n}\n\nclass Dog extends Animal implements Drawable {\n    // no draw() here\n}',
      options: [
        { en: 'Yes: the inherited public draw() satisfies the interface requirement.', da: 'Ja: den nedarvede public draw() opfylder kravet fra interfacet.' },
        { en: 'No: a class must declare every interface method itself.', da: 'Nej: en klasse skal selv erklære hver interfacemetode.' },
        { en: 'No: inherited methods can never implement interface methods.', da: 'Nej: nedarvede metoder kan aldrig implementere interfacemetoder.' },
        { en: 'Yes, but only if Animal is abstract.', da: 'Ja, men kun hvis Animal er abstrakt.' },
      ],
      answer: 0,
      explanation: {
        en: 'An inherited public instance method can satisfy an interface requirement without being written again in the subclass.',
        da: 'En nedarvet public instansmetode kan opfylde et interfacekrav uden at blive skrevet igen i subklassen.',
      },
    }),
    retire(b.multi({
      slug: 'interface-facts',
      section: 'Interfaces',
      prompt: {
        en: 'Which statements about interfaces are true? Select all that apply.',
        da: 'Hvilke udsagn om interfaces er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'An interface has no constructors and no instance fields.', da: 'Et interface har hverken konstruktører eller instansfelter.' },
        { en: 'A variable of an interface type refers to an object of an implementing class.', da: 'En variabel af interfacetype refererer til et objekt af en implementerende klasse.' },
        { en: 'Static and private interface methods are not inherited by implementing classes.', da: 'Static- og private-metoder i et interface nedarves ikke til de implementerende klasser.' },
        { en: 'new Drawable() creates an object of the interface itself.', da: 'new Drawable() opretter et objekt af interfacet selv.' },
        { en: 'Every method in an interface must have a body.', da: 'Alle metoder i et interface skal have en krop.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Interfaces have no constructors or instance fields and cannot be instantiated; a variable of the type refers to an implementing object. Static and private members belong to the interface itself and are not inherited.',
        da: 'Interfaces har hverken konstruktører eller instansfelter og kan ikke instansieres; en variabel af typen refererer til et objekt fra en implementerende klasse. Static- og private-medlemmer hører til interfacet selv og nedarves ikke.',
      },
    })),
    b.multi({
      slug: 'interface-facts-null-reference',
      section: 'Interfaces',
      prompt: {
        en: 'Which statements about interfaces and interface references are true? Select all that apply.',
        da: 'Hvilke udsagn om interfaces og interfacereferencer er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'An interface has no constructors and no instance fields.', da: 'Et interface har hverken konstruktører eller instansfelter.' },
        {
          en: 'A non-null interface reference can refer to an object that implements the interface.',
          da: 'En interfacereference, der ikke er null, kan pege på et objekt, der implementerer interfacet.',
        },
        { en: 'Static and private interface methods are not inherited by implementing classes.', da: 'Static- og private-metoder i et interface nedarves ikke til de implementerende klasser.' },
        { en: 'new Drawable() creates an object of the interface itself.', da: 'new Drawable() opretter et objekt af interfacet selv.' },
        { en: 'Every method in an interface must have a body.', da: 'Alle metoder i et interface skal have en krop.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Interfaces have no constructors or instance fields and cannot be instantiated; a non-null reference of the interface type points to an object that implements it. Static and private members belong to the interface itself and are not inherited.',
        da: 'Interfaces har hverken konstruktører eller instansfelter og kan ikke instansieres; en reference af interface-typen, der ikke er null, peger på et objekt, der implementerer interfacet. Static- og private-medlemmer hører til interfacet selv og nedarves ikke.',
      },
    }),
    retire(b.match({
      slug: 'interface-member-meanings',
      section: 'Interfaces',
      prompt: {
        en: 'Match each piece of the Playable interface to its meaning.',
        da: 'Match hvert stykke af Playable-interfacet med dets betydning.',
      },
      pairs: [
        [{ code: 'void play();' }, { en: 'Must be implemented by every concrete implementing class', da: 'Skal implementeres af hver konkret implementerende klasse' }],
        [{ code: 'int MAX_VOLUME = 100;' }, { en: 'A constant: implicitly public, static and final', da: 'En konstant: implicit public, static og final' }],
        [{ code: 'default void replay() { play(); }' }, { en: 'Has a body in the interface and is inherited by implementors', da: 'Har en krop i interfacet og nedarves til implementeringen' }],
        [{ code: 'Playable.MAX_VOLUME' }, { en: 'Reaches the constant through the interface name', da: 'Når konstanten gennem interfacenavnet' }],
      ],
      explanation: {
        en: '`void play();` is `public abstract`. A concrete class can declare or inherit its implementation. The interface field is a `public static final` constant, and `replay()` supplies a default method body.',
        da: '`void play();` er `public abstract`. En konkret klasse kan selv erklære eller arve implementeringen. Feltet i interfacet er en `public static final`-konstant, og `replay()` har en standardimplementering.',
      },
    })),
    b.match({
      slug: 'interface-member-meanings-inherited',
      section: 'Interfaces',
      prompt: {
        en: 'Match each Java snippet with its role in the `Playable` interface or in code using it.',
        da: 'Match hvert Java-udsnit med dets rolle i interfacet `Playable` eller i kode, der bruger det.',
      },
      pairs: [
        [{ code: 'void play();' }, { en: 'Abstract method that a concrete class must implement or inherit', da: 'Abstrakt metode, som en konkret klasse skal implementere eller arve en implementering af' }],
        [{ code: 'int MAX_VOLUME = 100;' }, { en: 'Declares a public static final field', da: 'Erklærer et public static final-felt' }],
        [{ code: 'default void replay() { play(); }' }, { en: 'Supplies a method body that implementing classes can inherit', da: 'Leverer en metodekrop, som implementerende klasser kan arve' }],
        [{ code: 'Playable.MAX_VOLUME' }, { en: 'Reads the field through the interface name', da: 'Læser feltet via interfacets navn' }],
      ],
      explanation: {
        en: 'A concrete class can declare `play()` itself or inherit an implementation. `replay()` supplies a default implementation, and `Playable.MAX_VOLUME` reads the constant declared in the interface.',
        da: 'En konkret klasse kan selv implementere `play()` eller arve en implementering. `replay()` har en standardimplementering, og `Playable.MAX_VOLUME` læser den konstant, der er erklæret i interfacet.',
      },
    }),

    // Multiple interfaces
    b.single({
      slug: 'extend-implement-counts',
      section: 'Multiple interfaces',
      prompt: {
        en: 'Which combination may one class declare?',
        da: 'Hvilken kombination må én klasse erklære?',
      },
      options: [
        { en: 'extend one class and implement several interfaces', da: 'arve fra én klasse og implementere flere interfaces' },
        { en: 'extend two classes and implement one interface', da: 'arve fra to klasser og implementere ét interface' },
        { en: 'extend one class and one interface', da: 'arve fra én klasse og ét interface' },
        { en: 'implement several classes and extend one interface', da: 'implementere flere klasser og arve fra ét interface' },
      ],
      answer: 0,
      explanation: {
        en: 'A class extends at most one class but can implement many interfaces.',
        da: 'En klasse kan højst arve fra én klasse, men kan implementere mange interfaces.',
      },
    }),
    b.output({
      slug: 'marker-three-references',
      section: 'Multiple interfaces',
      code: 'interface Movable {\n    void move(double x, double y);\n}\n\ninterface Resizable {\n    void resize(double factor);\n}\n\nclass Marker implements Movable, Resizable {\n    private double x;\n    private double y;\n    private double size = 1;\n\n    @Override\n    public void move(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    @Override\n    public void resize(double factor) {\n        size *= factor;\n    }\n\n    public String describe() {\n        return "at (" + x + ", " + y + "), size " + size;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Marker marker = new Marker();\n        Movable movable = marker;\n        Resizable resizable = marker;\n\n        movable.move(3, 4);\n        resizable.resize(2);\n        System.out.println(marker.describe());\n    }\n}',
      options: ['at (3.0, 4.0), size 2.0', 'at (0.0, 0.0), size 1.0', 'at (3, 4), size 2', 'at (3.0, 4.0), size 1.0'],
      answer: 0,
      explanation: {
        en: 'All three variables refer to the same Marker object; assigning references copies nothing, so move and resize change marker itself.',
        da: 'Alle tre variabler refererer til det samme Marker-objekt; at tildele referencer kopierer intet, så move og resize ændrer selve marker.',
      },
    }),
    b.single({
      slug: 'reference-limits-operations',
      section: 'Multiple interfaces',
      prompt: {
        en: 'Marker implements Drawable, Movable and Resizable. After these lines, which statement is true?',
        da: 'Marker implementerer Drawable, Movable og Resizable. Efter disse linjer, hvilket udsagn passer?',
      },
      code: 'Marker marker = new Marker();\nDrawable drawable = marker;',
      options: [
        { en: 'drawable.resize(2) does not compile: a Drawable reference exposes only Drawable\'s own operations.', da: 'drawable.resize(2) kan ikke kompilere: en Drawable-reference giver kun adgang til Drawables egne operationer.' },
        { en: 'drawable.resize(2) compiles, because marker is really a Marker.', da: 'drawable.resize(2) kan kompilere, fordi marker i virkeligheden er en Marker.' },
        { en: 'drawable.resize(2) compiles and changes the marker\'s size.', da: 'drawable.resize(2) kan kompilere og ændrer markerens størrelse.' },
        { en: 'The assignment copies the marker, so resize would affect only the copy.', da: 'Tildelingen kopierer markeren, så resize kun ville påvirke kopien.' },
      ],
      answer: 0,
      explanation: {
        en: 'Each interface reference exposes only its own operations and those of its superinterfaces. To call resize you need a Resizable or Marker reference.',
        da: 'Hver interfacereference giver kun adgang til dens egne operationer og dem fra dens superinterfaces. For at kalde resize skal du bruge en Resizable- eller Marker-reference.',
      },
    }),
    b.typed({
      slug: 'interface-extends',
      section: 'Multiple interfaces',
      prompt: {
        en: 'Complete the header so DrawableShape inherits from both Drawable and Movable and adds getArea.',
        da: 'Udfyld hovedet, så DrawableShape arver fra både Drawable og Movable og tilføjer getArea.',
      },
      code: 'interface DrawableShape {{answer}} Drawable, Movable {\n    double getArea();\n}',
      expected: 'extends',
      codeCheck: 'interface Drawable {\n    void draw();\n}\n\ninterface Movable {\n    void move(double x, double y);\n}\n\ninterface DrawableShape {{answer}} Drawable, Movable {\n    double getArea();\n}\n\nclass Token implements DrawableShape {\n    static boolean drew = false;\n    static boolean moved = false;\n\n    @Override\n    public void draw() {\n        drew = true;\n    }\n\n    @Override\n    public void move(double x, double y) {\n        moved = true;\n    }\n\n    @Override\n    public double getArea() {\n        return 4;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        DrawableShape shape = new Token();\n        shape.draw();\n        shape.move(1, 2);\n        if (!Token.drew || !Token.moved) throw new AssertionError("inherited methods not callable");\n        if (shape.getArea() != 4) throw new AssertionError("area");\n    }\n}',
      explanation: {
        en: 'An interface uses extends, not implements, and can extend several interfaces at once.',
        da: 'Et interface bruger extends, ikke implements, og kan arve fra flere interfaces på én gang.',
      },
    }),
    b.single({
      slug: 'implements-all-inherited',
      section: 'Multiple interfaces',
      prompt: {
        en: 'What must a concrete implementing class of DrawableShape provide?',
        da: 'Hvad skal en konkret implementerende klasse af DrawableShape levere?',
      },
      code: 'interface Drawable {\n    void draw();\n}\n\ninterface Movable {\n    void move(double x, double y);\n}\n\ninterface DrawableShape extends Drawable, Movable {\n    double getArea();\n}',
      options: [
        { en: 'draw(), move() and getArea() — repeating the inherited declarations is unnecessary', da: 'draw(), move() og getArea() — de nedarvede erklæringer behøver ikke gentages' },
        { en: 'Only getArea(); draw() and move() come for free', da: 'Kun getArea(); draw() og move() følger med af sig selv' },
        { en: 'Nothing: DrawableShape already implements all three', da: 'Intet: DrawableShape har allerede implementeret alle tre' },
        { en: 'draw() and getArea(); move() is only needed if the class also implements Movable', da: 'draw() og getArea(); move() er kun nødvendig, hvis klassen også implementerer Movable' },
      ],
      answer: 0,
      explanation: {
        en: 'DrawableShape inherits the two abstract declarations, so a concrete implementation must supply all three; repeating the inherited declarations adds nothing.',
        da: 'DrawableShape arver de to abstrakte erklæringer, så en konkret implementering skal levere alle tre; at gentage de nedarvede erklæringer tilføjer intet.',
      },
    }),
    b.matrix({
      slug: 'valid-class-headers',
      section: 'Multiple interfaces',
      prompt: {
        en: 'Which class and interface declarations compile?',
        da: 'Hvilke klasse- og interfaceerklæringer kan kompilere?',
      },
      columns: [
        { en: 'Compiles', da: 'Kan kompilere' },
        { en: 'Does not compile', da: 'Kan ikke kompilere' },
      ],
      rows: [
        [{ en: 'class Marker implements Drawable, Movable { ... }', da: 'class Marker implements Drawable, Movable { ... }' }, 0],
        [{ en: 'class Marker extends Shape implements Drawable { ... }', da: 'class Marker extends Shape implements Drawable { ... }' }, 0],
        [{ en: 'class Marker extends Shape, Movable { ... }', da: 'class Marker extends Shape, Movable { ... }' }, 1],
        [{ en: 'interface DrawableShape implements Drawable { ... }', da: 'interface DrawableShape implements Drawable { ... }' }, 1],
        [{ en: 'interface DrawableShape extends Drawable, Movable { ... }', da: 'interface DrawableShape extends Drawable, Movable { ... }' }, 0],
      ],
      explanation: {
        en: 'extends accepts one superclass; implements accepts many interfaces; an interface inherits from other interfaces with extends, possibly several.',
        da: 'extends tager én superklasse; implements tager mange interfaces; et interface arver fra andre interfaces med extends, eventuelt flere.',
      },
    }),
    b.single({
      slug: 'loose-coupling',
      section: 'Multiple interfaces',
      prompt: {
        en: 'A method is declared as `void render(Drawable d)`. Why can new drawable classes appear without the method being changed?',
        da: 'En metode er erklæret som `void render(Drawable d)`. Hvorfor kan der komme nye tegnbare klasser til, uden at metoden ændres?',
      },
      options: [
        { en: 'It works with every class that implements Drawable, because it depends only on the contract.', da: 'Den virker med alle klasser, der implementerer Drawable, fordi den kun afhænger af kontrakten.' },
        { en: 'It compiles faster than a method with a concrete parameter class.', da: 'Den kompilerer hurtigere end en metode med en konkret parameterklasse.' },
        { en: 'It prevents the new classes from being instantiated.', da: 'Den forhindrer de nye klasser i at blive instansieret.' },
        { en: 'It forces every drawable class to extend the same superclass.', da: 'Den tvinger alle tegnbare klasser til at arve fra samme superklasse.' },
      ],
      answer: 0,
      explanation: {
        en: 'The method depends on the contract, not on a particular implementation; that is loose coupling.',
        da: 'Metoden afhænger af kontrakten, ikke af en bestemt implementering; det er løs kobling (loose coupling).',
      },
    }),

    // Abstract classes and interfaces in UML
    b.match({
      slug: 'uml-notation',
      section: 'Abstract classes and interfaces in UML',
      prompt: {
        en: 'Match each notation with its meaning.',
        da: 'Match hver notation med dens betydning.',
      },
      pairs: [
        [{ code: '<<abstract>>' }, { en: 'Marks the class as abstract', da: 'Markerer klassen som abstrakt' }],
        [{ code: '<<interface>>' }, { en: 'Marks the box as an interface', da: 'Markerer boksen som et interface' }],
        [{ code: '+getArea() double*' }, { en: 'An abstract operation: declared here, implemented in subclasses', da: 'En abstrakt operation: erklæret her, implementeret i subklasser' }],
        [{ code: 'Shape <|-- Rectangle' }, { en: 'Class inheritance: solid line with a hollow triangle towards the superclass', da: 'Klassearv: fuldt optrukket linje med en hul trekant mod superklassen' }],
        [{ code: 'Drawable <|.. Icon' }, { en: 'Interface realization: dashed line with a hollow triangle towards the interface', da: 'Realisering af interface: stiplet linje med en hul trekant mod interfacet' }],
      ],
      explanation: {
        en: 'Mermaid marks abstraction with <<abstract>> and a * suffix on abstract operations; inheritance is drawn solid, realization dashed, both with hollow triangles.',
        da: 'Mermaid markerer abstraktion med <<abstract>> og et *-eftertegn på abstrakte operationer; arv tegnes fuldt optrukket, realisering stiplet, begge med hule trekanter.',
      },
    }),
    b.matrix({
      slug: 'uml-facts',
      section: 'Abstract classes and interfaces in UML',
      prompt: {
        en: 'Is each statement about UML true or false?',
        da: 'Er hvert udsagn om UML sandt eller falsk?',
      },
      rows: [
        [{ en: 'Abstract class names and abstract operations are italicised in UML.', da: 'Abstrakte klassenavne og abstrakte operationer kursiveres i UML.' }, 0],
        [{ en: '{abstract} can make the abstraction explicit instead of italics.', da: '{abstract} kan gøre abstraktionen eksplicit i stedet for kursiv.' }, 0],
        [{ en: 'Interface implementation is drawn with a dashed line and a hollow triangle.', da: 'Implementering af interface tegnes med en stiplet linje og en hul trekant.' }, 0],
        [{ en: 'Interfaces and superclasses are conventionally drawn above their implementations and subclasses.', da: 'Interfaces og superklasser tegnes konventionelt over deres implementeringer og subklasser.' }, 0],
        [{ en: 'Moving an interface lower in the diagram changes the relationship it shows.', da: 'Flytter man et interface længere ned i diagrammet, ændres relationen.' }, 1],
        [{ en: 'Subclasses must always repeat every inherited operation in the diagram.', da: 'Subklasser skal altid gentage alle nedarvede operationer i diagrammet.' }, 1],
      ],
      explanation: {
        en: 'Italics (or {abstract}) mark abstraction, realization is dashed with a hollow triangle, and layout never changes the relationship; inherited operations may be left out.',
        da: 'Kursiv (eller {abstract}) markerer abstraktion, realisering er stiplet med en hul trekant, og layout ændrer aldrig relationen; nedarvede operationer kan udelades.',
      },
    }),
    b.single({
      slug: 'lollipop-notation',
      section: 'Abstract classes and interfaces in UML',
      prompt: {
        en: 'In a UML diagram, a small circle connected to an implementing class, with no operations listed, shows...',
        da: 'I et UML-diagram viser en lille cirkel forbundet til en implementerende klasse, uden operationer anført, ...',
      },
      options: [
        { en: 'a provided interface: the class implements it, and its operations are not listed', da: 'en leveret (provided) interface: klassen implementerer den, og dens operationer er ikke vist' },
        { en: 'a constructor of the class', da: 'en konstruktør af klassen' },
        { en: 'a static field of the class', da: 'et statisk felt i klassen' },
        { en: 'an object that composes the class', da: 'et objekt, der komponerer klassen' },
      ],
      answer: 0,
      explanation: {
        en: 'Lollipop notation represents a provided interface without listing its operations.',
        da: 'Lollipop-notation viser et leveret interface uden at liste dets operationer.',
      },
    }),
    b.single({
      slug: 'mermaid-asterisk',
      section: 'Abstract classes and interfaces in UML',
      prompt: {
        en: 'In the Mermaid class diagram, what does the `*` in `+getArea() double*` mean?',
        da: 'I Mermaid-klassebetegnelsen, hvad betyder `*` i `+getArea() double*`?',
      },
      code: 'classDiagram\n    class Shape {\n        <<abstract>>\n        +getArea() double*\n    }',
      options: [
        { en: 'getArea is abstract: Shape declares it without implementing it', da: 'getArea er abstrakt: Shape erklærer den uden at implementere den' },
        { en: 'getArea is static', da: 'getArea er static' },
        { en: 'getArea returns a pointer', da: 'getArea returnerer en pointer' },
        { en: 'getArea is private', da: 'getArea er private' },
      ],
      answer: 0,
      explanation: {
        en: 'In Mermaid, a * suffix marks an abstract operation; the annotation <<abstract>> marks the class itself as abstract.',
        da: 'I Mermaid markerer et *-eftertegn en abstrakt operation; annotationen <<abstract>> markerer selve klassen som abstrakt.',
      },
    }),

    // Choosing between an abstract class and an interface
    b.categorise({
      slug: 'choose-abstract-or-interface',
      section: 'Choosing between an abstract class and an interface',
      prompt: {
        en: 'Sort each design situation into the better fit.',
        da: 'Sortér hver designsituation ind i, hvad der passer bedst.',
      },
      categories: [
        { en: 'Abstract class', da: 'Abstrakt klasse' },
        { en: 'Interface', da: 'Interface' },
      ],
      items: [
        [{ en: 'Several shape subclasses share position fields and a constructor', da: 'Flere shape-subklasser deler positionsfelter og en konstruktør' }, 0],
        [{ en: 'A drawing capability that unrelated classes provide', da: 'En tegneevne, som urelaterede klasser leverer' }, 1],
        [{ en: 'Related subclasses need shared implemented behaviour', da: 'Relaterede subklasser har brug for fælles implementeret adfærd' }, 0],
        [{ en: 'A contract that classes from different hierarchies can implement', da: 'En kontrakt, som klasser fra forskellige hierarkier kan implementere' }, 1],
        [{ en: 'A base type that holds common state for its subclasses', da: 'En basistype, der gemmer fælles tilstand for sine subklasser' }, 0],
        [{ en: 'A capability name such as Drawable or Movable across hierarchies', da: 'Et evnenavn som Drawable eller Movable på tværs af hierarkier' }, 1],
      ],
      explanation: {
        en: 'An abstract class suits related subclasses that need a common constructor, shared state or shared implementation; an interface suits a capability or service usable across different hierarchies.',
        da: 'En abstrakt klasse passer til relaterede subklasser, der behøver en fælles konstruktør, delt tilstand eller delt implementering; et interface passer til en evne eller tjeneste, der kan bruges på tværs af hierarkier.',
      },
    }),
    b.matrix({
      slug: 'feature-table',
      section: 'Choosing between an abstract class and an interface',
      prompt: {
        en: 'Which kind of type does each feature belong to?',
        da: 'Til hvilken slags type hører hver egenskab?',
      },
      columns: [
        { en: 'Abstract class', da: 'Abstrakt klasse' },
        { en: 'Interface', da: 'Interface' },
      ],
      rows: [
        [{ en: 'Can have instance fields', da: 'Kan have instansfelter' }, 0],
        [{ en: 'Can have constructors', da: 'Kan have konstruktører' }, 0],
        [{ en: 'A class can have several of these at once', da: 'En klasse kan have flere af denne slags på én gang' }, 1],
        [{ en: 'Can have default methods with a body', da: 'Kan have default-metoder med en krop' }, 1],
        [{ en: 'A class can extend only one of these', da: 'En klasse kan arve fra højst én af denne slags' }, 0],
      ],
      explanation: {
        en: 'Only an abstract class has instance fields, constructors and single inheritance; only interfaces can be implemented several at once and carry default methods. Neither can be instantiated directly, and both can declare required operations.',
        da: 'Kun en abstrakt klasse har instansfelter, konstruktører og enkelt arv; kun interfaces kan implementeres flere ad gangen og have default-metoder. Ingen af dem kan instansieres direkte, og begge kan erklære påkrævede operationer.',
      },
    }),
    b.single({
      slug: 'add-type-callers-unchanged',
      section: 'Choosing between an abstract class and an interface',
      prompt: {
        en: 'A drawing app loops over `List<Shape>`. You add a new concrete subclass, Triangle. What must change in the loop?',
        da: 'En tegneapp løber gennem `List<Shape>`. Du tilføjer en ny konkret subklasse, Triangle. Hvad skal ændres i løkken?',
      },
      options: [
        { en: 'Nothing: it already works through the common Shape type.', da: 'Intet: den virker allerede gennem den fælles type Shape.' },
        { en: 'The loop must be rewritten for each concrete subclass.', da: 'Løkken skal omskrives for hver konkret subklasse.' },
        { en: 'The list must be replaced with a list of Triangles.', da: 'Listen skal erstattes med en liste af Triangles.' },
        { en: 'Shape must be made concrete first.', da: 'Shape skal først gøres konkret.' },
      ],
      answer: 0,
      explanation: {
        en: 'Adding a new concrete type need not change callers that already depend on the common type; polymorphism routes the calls.',
        da: 'At tilføje en ny konkret type behøver ikke at ændre kaldende kode, der allerede afhænger af den fælles type; polymorfi sender kaldene rigtigt.',
      },
    }),
    retire(b.single({
      slug: 'contract-change-ripples',
      section: 'Choosing between an abstract class and an interface',
      prompt: {
        en: 'Shape declares `public abstract double getArea();`. You change it to `public abstract double getArea(double scale);`. What follows?',
        da: 'Shape erklærer `public abstract double getArea();`. Du ændrer den til `public abstract double getArea(double scale);`. Hvad følger?',
      },
      options: [
        { en: 'Every concrete subclass\'s implementation must be updated to match the new contract.', da: 'Hver konkret subklasses implementering skal opdateres, så den matcher den nye kontrakt.' },
        { en: 'Nothing: abstract declarations may change freely at runtime.', da: 'Intet: abstrakte erklæringer kan ændres frit ved kørsel.' },
        { en: 'Only new subclasses need the new signature.', da: 'Kun nye subklasser behøver den nye signatur.' },
        { en: 'The subclasses keep their old implementations; Java adapts them automatically.', da: 'Subklasserne beholder deres gamle implementeringer; Java tilpasser dem automatisk.' },
      ],
      answer: 0,
      explanation: {
        en: 'Changing an abstract method\'s contract can require changes to existing implementations; the guarantee is that concrete classes supply an implementation, not that old code keeps matching.',
        da: 'At ændre en abstrakt metodes kontrakt kan kræve ændringer i eksisterende implementeringer; garantien er, at konkrete klasser leverer en implementering, ikke at gammel kode bliver ved med at passe.',
      },
    })),
    b.single({
      slug: 'contract-change-ripples-inheritance-chain',
      section: 'Choosing between an abstract class and an interface',
      prompt: {
        en: '`Shape` changes its abstract method from `getArea()` to `getArea(double scale)`. One concrete subclass implements `getArea()`, and all the others inherit that implementation. Which subclass code needs to change to provide the new method?',
        da: '`Shape` ændrer sin abstrakte metode fra `getArea()` til `getArea(double scale)`. Én konkret subklasse implementerer `getArea()`, og alle de andre arver implementeringen. Hvilken kode i subklasserne skal ændres for at give dem den nye metode?',
      },
      options: [
        {
          en: 'Every concrete class must end up with a compatible implementation of getArea(double) somewhere in its inheritance chain; only the class that implemented the old signature has to change.',
          da: 'Hver konkret klasse skal ende med en kompatibel implementering af getArea(double) et sted i sin arvegang; kun klassen, der implementerede den gamle signatur, skal ændres.',
        },
        { en: 'Nothing: abstract declarations may change freely at runtime.', da: 'Intet: abstrakte erklæringer kan ændres frit ved kørsel.' },
        { en: 'Only new subclasses need the new signature.', da: 'Kun nye subklasser behøver den nye signatur.' },
        { en: 'The subclasses keep their old implementations; Java adapts them automatically.', da: 'Subklasserne beholder deres gamle implementeringer; Java tilpasser dem automatisk.' },
      ],
      answer: 0,
      explanation: {
        en: 'Update the subclass that declares `getArea()`. The other subclasses can inherit the new method instead of declaring it themselves. Java will not turn the old no-argument method into an implementation of `getArea(double)`.',
        da: 'Opdatér den subklasse, der erklærer `getArea()`. De andre subklasser kan arve den nye metode i stedet for selv at erklære den. Java omdanner ikke den gamle metode uden argumenter til en implementering af `getArea(double)`.',
      },
    }),

    // The `final` keyword
    b.match({
      slug: 'final-effects',
      section: 'The `final` keyword',
      prompt: {
        en: 'Match each use of final to its effect.',
        da: 'Match hver brug af final med dens effekt.',
      },
      pairs: [
        [{ code: 'final class Math { }' }, { en: 'The class cannot be extended', da: 'Klassen kan ikke arves' }],
        [{ code: 'public final void process() { ... }' }, { en: 'The method cannot be overridden', da: 'Metoden kan ikke overrides' }],
        [{ code: 'final double radius = 2;' }, { en: 'The variable cannot be reassigned after its initial assignment', da: 'Variablen kan ikke tildeles en ny værdi efter den første tildeling' }],
        [{ code: 'final List<String> names = new ArrayList<>();' }, { en: 'The reference cannot be reassigned, but the list itself can still change', da: 'Referencen kan ikke tildeles igen, men listen selv kan stadig ændres' }],
      ],
      explanation: {
        en: 'final on a class prevents subclasses, on a method prevents overriding, and on a variable prevents reassignment — but a final reference does not make the object immutable.',
        da: 'final på en klasse forhindrer subklasser, på en metode forhindrer overriding, og på en variabel forhindrer nytildeling — men en final-reference gør ikke objektet uforanderligt.',
      },
    }),
    b.single({
      slug: 'final-and-abstract-class',
      section: 'The `final` keyword',
      prompt: {
        en: 'Why can a class not be both abstract and final?',
        da: 'Hvorfor kan en klasse ikke være både abstrakt og final?',
      },
      options: [
        { en: 'An abstract class needs subclasses, but a final class cannot be extended.', da: 'En abstrakt klasse behøver subklasser, men en final-klasse kan ikke arves.' },
        { en: 'Both modifiers require a constructor.', da: 'Begge modifiers kræver en konstruktør.' },
        { en: 'final makes all methods abstract.', da: 'final gør alle metoder abstrakte.' },
        { en: 'They can be combined; the compiler only warns.', da: 'De kan kombineres; compileren giver kun en advarsel.' },
      ],
      answer: 0,
      explanation: {
        en: 'An abstract class is meant to be extended, while final on a class prevents extending; the two contradict each other.',
        da: 'En abstrakt klasse er beregnet til at blive arvet, mens final på en klasse forhindrer arv; de to modsiger hinanden.',
      },
    }),
    b.output({
      slug: 'template-method-order',
      section: 'The `final` keyword',
      code: 'abstract class DataProcessor {\n    public final void process() {\n        validate();\n        transform();\n        System.out.print("done");\n    }\n\n    protected abstract void validate();\n    protected abstract void transform();\n}\n\nclass UpperCase extends DataProcessor {\n    @Override\n    protected void validate() {\n        System.out.print("check ");\n    }\n\n    @Override\n    protected void transform() {\n        System.out.print("upper ");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new UpperCase().process();\n    }\n}',
      run: 'public class Main {\n    public static void main(String[] args) {\n        new UpperCase().process();\n    }\n}\n\nabstract class DataProcessor {\n    public final void process() {\n        validate();\n        transform();\n        System.out.print("done");\n    }\n\n    protected abstract void validate();\n    protected abstract void transform();\n}\n\nclass UpperCase extends DataProcessor {\n    @Override\n    protected void validate() {\n        System.out.print("check ");\n    }\n\n    @Override\n    protected void transform() {\n        System.out.print("upper ");\n    }\n}',
      options: ['check upper done', 'upper check done', 'done check upper', 'check done upper'],
      answer: 0,
      explanation: {
        en: 'process() is a final template method: it fixes the order and runs the abstract steps in the declared sequence.',
        da: 'process() er en endelig (final) skabelonmetode: den fastlægger rækkefølgen og kører de abstrakte trin i den erklærede sekvens.',
      },
    }),
    b.bug({
      slug: 'override-final-bug',
      section: 'The `final` keyword',
      prompt: {
        en: 'A subclass wants to run the steps in a different order, but the code does not compile. Mark the line with the bug.',
        da: 'En subklasse vil køre trinene i en anden rækkefølge, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'abstract class DataProcessor {\n    public final void process() {\n        validate();\n        transform();\n    }\n\n    protected abstract void validate();\n    protected abstract void transform();\n}\n\nclass Reversed extends DataProcessor {\n    @Override\n    public final void process() {\n        transform();\n        validate();\n    }\n\n    @Override\n    protected void validate() {\n        System.out.println("validate");\n    }\n\n    @Override\n    protected void transform() {\n        System.out.println("transform");\n    }\n}',
      line: 13,
      explanation: {
        en: 'process() is final, so subclasses cannot override it; the template method fixes the order, while the steps remain for the subclass to implement.',
        da: 'process() er final, så subklasser kan ikke override den; skabelonmetoden fastlægger rækkefølgen, mens trinene overlades til subklassen.',
      },
    }),
    b.single({
      slug: 'final-abstract-method-combo',
      section: 'The `final` keyword',
      prompt: {
        en: 'Which of these declarations is NOT allowed?',
        da: 'Hvilken af disse erklæringer er IKKE tilladt?',
      },
      options: [
        { en: 'public abstract final void run(); in an abstract class', da: 'public abstract final void run(); i en abstrakt klasse' },
        { en: 'public final void run() { ... } in an abstract class', da: 'public final void run() { ... } i en abstrakt klasse' },
        { en: 'public abstract void run(); in an abstract class', da: 'public abstract void run(); i en abstrakt klasse' },
        { en: 'final class Fast extends Base { }', da: 'final class Fast extends Base { }' },
      ],
      answer: 0,
      explanation: {
        en: 'A final method must have an implementation and an abstract method must not, so the two modifiers cannot be combined. All the other declarations are legal.',
        da: 'En final-metode skal have en implementering, og en abstrakt metode må ikke have en, så de to modifiers kan ikke kombineres. Alle de andre erklæringer er lovlige.',
      },
    }),

    // Equality in class hierarchies
    b.single({
      slug: 'symmetry-broken',
      section: 'Equality in class hierarchies',
      prompt: {
        en: 'point is a Point at (1, 2); red is a ColorPoint at (1, 2). Point.equals() accepts every Point by coordinates; ColorPoint.equals() accepts only coloured points. What happens?',
        da: 'point er et Point på (1, 2); red er et ColorPoint på (1, 2). Point.equals() accepterer ethvert Point efter koordinater; ColorPoint.equals() accepterer kun farvede punkter. Hvad sker der?',
      },
      options: [
        { en: 'point.equals(red) is true but red.equals(point) is false: symmetry is broken.', da: 'point.equals(red) er sand, men red.equals(point) er falsk: symmetrien er brudt.' },
        { en: 'Both are true: the coordinates match.', da: 'Begge er sande: koordinaterne matcher.' },
        { en: 'Both are false: the types differ.', da: 'Begge er falske: typerne er forskellige.' },
        { en: 'The program crashes with an exception.', da: 'Programmet går ned med en undtagelse.' },
      ],
      answer: 0,
      explanation: {
        en: 'One direction accepts the comparison, the other rejects it; if a.equals(b) is true, b.equals(a) must be true too. That is the symmetry rule.',
        da: 'Én retning accepterer sammenligningen, den anden afviser den; hvis a.equals(b) er sand, skal b.equals(a) også være sand. Det er symmetrireglen.',
      },
    }),
    b.single({
      slug: 'transitivity-broken',
      section: 'Equality in class hierarchies',
      prompt: {
        en: 'red and blue have the same coordinates and different colours. Two coloured points compare both coordinates and colour. A plain point at those coordinates compares by coordinates only, so red.equals(point) and point.equals(blue) are both true. What follows?',
        da: 'red og blue har samme koordinater, men forskellige farver. To farvede punkter sammenlignes på både koordinater og farve. Et almindeligt punkt point på samme sted sammenlignes kun på koordinater, så red.equals(point) og point.equals(blue) begge er sande. Hvad følger?',
      },
      options: [
        { en: 'red.equals(blue) is false because the colours differ: transitivity is broken.', da: 'red.equals(blue) er falsk, fordi farverne er forskellige: transitiviteten er brudt.' },
        { en: 'red.equals(blue) is true: transitivity holds.', da: 'red.equals(blue) er sand: transitiviteten holder.' },
        { en: 'point.equals(point) becomes false.', da: 'point.equals(point) bliver falsk.' },
        { en: 'Nothing: equality is always transitive by construction.', da: 'Intet: lighed er altid transitiv af natur.' },
      ],
      answer: 0,
      explanation: {
        en: 'If a.equals(b) and b.equals(c) are true, a.equals(c) must be true; comparing across types by coordinates can break that.',
        da: 'Hvis a.equals(b) og b.equals(c) er sande, skal a.equals(c) være sand; at sammenligne på tværs af typer efter koordinater kan bryde det.',
      },
    }),
    b.single({
      slug: 'getclass-vs-instanceof',
      section: 'Equality in class hierarchies',
      prompt: {
        en: 'Why does an exact-class equals() use getClass() rather than instanceof?',
        da: 'Hvorfor bruger en exact-class equals() getClass() i stedet for instanceof?',
      },
      options: [
        { en: 'getClass() accepts only the same runtime class, while instanceof also accepts subclasses.', da: 'getClass() accepterer kun samme runtime-klasse, mens instanceof også accepterer subklasser.' },
        { en: 'getClass() is faster than instanceof.', da: 'getClass() er hurtigere end instanceof.' },
        { en: 'instanceof cannot be used on fields.', da: 'instanceof kan ikke bruges på felter.' },
        { en: 'getClass() works with null, instanceof does not.', da: 'getClass() virker med null, instanceof gør ikke.' },
      ],
      answer: 0,
      explanation: {
        en: 'Exact-class equality allows equality only between objects of the same runtime class; instanceof would also accept subclass objects. Either policy must preserve the rest of the contract.',
        da: 'Exact-class lighed tillader kun lighed mellem objekter af samme runtime-klasse; instanceof ville også acceptere subklasseobjekter. Begge politikker skal bevare resten af kontrakten.',
      },
    }),
    b.output({
      slug: 'named-entity-equals',
      section: 'Equality in class hierarchies',
      code: 'import java.util.Objects;\n\nabstract class NamedEntity {\n    private final String name;\n\n    protected NamedEntity(String name) {\n        this.name = name;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (obj == null || getClass() != obj.getClass()) return false;\n        NamedEntity other = (NamedEntity) obj;\n        return Objects.equals(name, other.name);\n    }\n\n    @Override\n    public int hashCode() {\n        return Objects.hash(name);\n    }\n}\n\nfinal class Student extends NamedEntity {\n    private final int studentId;\n\n    public Student(String name, int studentId) {\n        super(name);\n        this.studentId = studentId;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (obj == null || getClass() != obj.getClass()) return false;\n        if (!super.equals(obj)) return false;\n        Student other = (Student) obj;\n        return studentId == other.studentId;\n    }\n\n    @Override\n    public int hashCode() {\n        return Objects.hash(super.hashCode(), studentId);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student first = new Student("Alex", 101);\n        Student same = new Student("Alex", 101);\n        Student different = new Student("Alex", 102);\n\n        System.out.print(first.equals(same) + " ");\n        System.out.print(first.equals(different) + " ");\n        System.out.print(first.equals(null));\n    }\n}',
      options: ['true false false', 'true true false', 'false false false', 'true false true'],
      answer: 0,
      explanation: {
        en: 'same matches name and studentId, different fails on the id, and a non-null object is never equal to null. Calling super.equals(obj) compares the shared name because the superclass defines suitable value equality.',
        da: 'same matcher både navn og studentId, different fejler på id\'et, og et ikke-null-objekt er aldrig lig null. super.equals(obj) sammenligner det delte navn, fordi superklassen definerer passende værdilighed.',
      },
    }),
    b.multi({
      slug: 'equals-hashcode-rules',
      section: 'Equality in class hierarchies',
      prompt: {
        en: 'Which statements about equals and hashCode are true? Select all that apply.',
        da: 'Hvilke udsagn om equals og hashCode er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'Equal objects must have equal hash codes.', da: 'Lige objekter skal have lige hashkoder.' },
        { en: 'Unequal objects may share the same hash code.', da: 'Ulige objekter må godt dele den samme hashkode.' },
        { en: 'Objects.equals(a, b) is null-safe.', da: 'Objects.equals(a, b) er null-sikker.' },
        { en: 'a.equals(null) must return true when a is not null.', da: 'a.equals(null) skal returnere sand, når a ikke er null.' },
        { en: 'hashCode only matters when the class has no fields.', da: 'hashCode betyder kun noget, når klassen ikke har felter.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Equal objects must have equal hash codes, unequal objects may share one, and Objects.equals is null-safe. A non-null object is not equal to null, and hashCode must follow every redefinition of equals.',
        da: 'Lige objekter skal have lige hashkoder, ulige objekter må dele en, og Objects.equals er null-sikker. Et ikke-null-objekt er ikke lig null, og hashCode skal følge med, hver gang equals omdefineres.',
      },
    }),
    b.typed({
      slug: 'exact-class-guard',
      section: 'Equality in class hierarchies',
      prompt: {
        en: 'Write the one-statement guard that makes equals() exact-class: it must reject null and any other runtime class.',
        da: 'Skriv dét sikkerhedstjek (ét statement), der gør equals() exact-class: den skal afvise null og enhver anden runtime-klasse.',
      },
      code: 'abstract class Named {\n    private final String name;\n\n    protected Named(String name) {\n        this.name = name;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        {{answer}}\n        Named other = (Named) obj;\n        return Objects.equals(name, other.name);\n    }\n}',
      expected: 'if (obj == null || getClass() != obj.getClass()) return false;',
      alternatives: [
        'if (obj == null || obj.getClass() != getClass()) return false;',
        'if (obj == null || getClass() != obj.getClass()) { return false; }',
      ],
      codeCheck: 'import java.util.Objects;\n\nabstract class Named {\n    private final String name;\n\n    protected Named(String name) {\n        this.name = name;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        {{answer}}\n        Named other = (Named) obj;\n        return Objects.equals(name, other.name);\n    }\n\n    @Override\n    public int hashCode() {\n        return Objects.hash(name);\n    }\n}\n\nclass Tag extends Named {\n    public Tag(String name) {\n        super(name);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Named a = new Tag("x");\n        Named b = new Tag("x");\n        Named c = new Tag("y");\n        if (!a.equals(b)) throw new AssertionError("same class, same name");\n        if (a.equals(c)) throw new AssertionError("same class, other name");\n        if (a.equals("x")) throw new AssertionError("other runtime class");\n        if (a.equals(null)) throw new AssertionError("null must not be equal");\n    }\n}',
      explanation: {
        en: 'getClass() enforces the same-runtime-class boundary, and the null check must come first because getClass() cannot be called on null.',
        da: 'getClass() håndhæver grænsen om samme runtime-klasse, og null-tjekket skal komme først, fordi getClass() ikke kan kaldes på null.',
      },
    }),
    b.typed({
      slug: 'hashcode-fields',
      section: 'Equality in class hierarchies',
      prompt: {
        en: 'Complete hashCode so it is consistent with equals, which compares owner and number. Use Objects.hash.',
        da: 'Udfyld hashCode, så den stemmer overens med equals, som sammenligner owner og number. Brug Objects.hash.',
      },
      code: 'import java.util.Objects;\n\nclass Account {\n    private final String owner;\n    private final int number;\n\n    public Account(String owner, int number) {\n        this.owner = owner;\n        this.number = number;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (obj == null || getClass() != obj.getClass()) return false;\n        Account other = (Account) obj;\n        return Objects.equals(owner, other.owner) && number == other.number;\n    }\n\n    @Override\n    public int hashCode() {\n        return {{answer}};\n    }\n}',
      expected: 'Objects.hash(owner, number)',
      alternatives: [
        'Objects.hash(number, owner)',
        'Objects.hash(this.owner, this.number)',
      ],
      codeCheck: 'import java.util.Objects;\n\nclass Account {\n    private final String owner;\n    private final int number;\n\n    public Account(String owner, int number) {\n        this.owner = owner;\n        this.number = number;\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (obj == null || getClass() != obj.getClass()) return false;\n        Account other = (Account) obj;\n        return Objects.equals(owner, other.owner) && number == other.number;\n    }\n\n    @Override\n    public int hashCode() {\n        return {{answer}};\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Account a = new Account("Alex", 101);\n        Account b = new Account("Alex", 101);\n        if (!a.equals(b)) throw new AssertionError("equals");\n        if (a.hashCode() != b.hashCode()) throw new AssertionError("equal objects must have equal hash codes");\n        java.util.Set<Account> keys = new java.util.HashSet<>();\n        keys.add(a);\n        keys.add(b);\n        if (keys.size() != 1) throw new AssertionError("equal objects must act as one key");\n        keys.add(new Account("Bob", 202));\n        if (keys.size() != 2) throw new AssertionError("unequal objects must stay distinct keys");\n    }\n}',
      explanation: {
        en: 'hashCode must be consistent with the same equality-relevant state that equals compares; Objects.hash combines the fields.',
        da: 'hashCode skal stemme med den samme lighedsrelevante tilstand, som equals sammenligner; Objects.hash kombinerer felterne.',
      },
    }),
  ],
};
