import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.30-inheritance';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s14']);

// Retired because "has" and "contains" alone do not establish lifecycle ownership.
const relationshipExamples = b.match({
  slug: 'relationship-examples',
  section: 'The "Is-A" Relationship',
  prompt: {
    en: 'Match each example to the kind of relationship it describes.',
    da: 'Match hvert eksempel med den type forhold, det beskriver.',
  },
  pairs: [
    [{ en: 'A Person lives at an Address', da: 'En Person bor på en Address' }, { en: 'Association', da: 'Association (forbindelse)' }],
    [{ en: 'A Car has an Engine', da: 'En Car har en Engine' }, { en: 'Aggregation', da: 'Aggregation' }],
    [{ en: 'A House contains Rooms', da: 'Et House indeholder Rooms' }, { en: 'Composition', da: 'Komposition' }],
    [{ en: 'A Student is a Person', da: 'En Student er en Person' }, { en: 'Inheritance', da: 'Arv (nedarvning)' }],
  ],
  explanation: {
    en: 'Inheritance is the only one of the four that creates a type hierarchy; association, aggregation and composition all connect separate objects.',
    da: 'Arv er det eneste af de fire, der skaber et typehierarki; association, aggregation og komposition forbinder alle sammen separate objekter.',
  },
});

export const pool: NotePool = {
  noteId,
  questions: [
    // The "Is-A" Relationship
    b.single({
      slug: 'is-a-valid-declaration',
      section: 'The "Is-A" Relationship',
      prompt: {
        en: 'This compiles, but it models the domain badly. Why?',
        da: 'Dette kompilerer, men modellerer domænet dårligt. Hvorfor?',
      },
      code: 'class Engine extends Car {\n    int horsepower;\n}',
      options: [
        { en: 'An engine is part of a car, not a kind of car; Car should have an Engine field.', da: 'En motor er en del af en bil, ikke en slags bil; Car bør have et Engine-felt.' },
        { en: 'Car should be declared final before anything can extend it.', da: 'Car bør erklæres final, før noget kan arve fra den.' },
        { en: 'Engine must be an interface, because it has a field.', da: 'Engine skal være et interface, fordi den har et felt.' },
        { en: 'A subclass must always add at least one method to its superclass.', da: 'En subklasse skal altid tilføje mindst én metode til sin superklasse.' },
      ],
      answer: 0,
      explanation: {
        en: 'Inheritance means “is a kind of”. An engine is a component of a car, so the relationship is has-a and belongs in a field, not in an extends clause.',
        da: 'Arv betyder “er en slags”. En motor er en komponent i en bil, så forholdet er has-a og hører i et felt, ikke i en extends-erklæring.',
      },
    }),
    retire(relationshipExamples),
    b.match({
      slug: 'relationship-examples-lifecycle',
      section: 'The "Is-A" Relationship',
      prompt: {
        en: 'Match each example to the relationship type supported by its stated ownership and lifecycle facts.',
        da: 'Match hvert eksempel med den relationstype, som de angivne fakta om ejerskab og livscyklus understøtter.',
      },
      pairs: [
        [{ en: 'A Person references an Address; neither controls the other’s lifecycle', da: 'En Person refererer til en Address; ingen af dem styrer den andens livscyklus' }, { en: 'Association', da: 'Association (forbindelse)' }],
        [{ en: 'A Car has a replaceable Engine that can exist independently of the Car', da: 'En Car har en udskiftelig Engine, der kan eksistere uafhængigt af bilen' }, { en: 'Aggregation', da: 'Aggregation' }],
        [{ en: 'A House owns Rooms whose lifecycles are tied to the House', da: 'Et House ejer Rooms, hvis livscyklus er knyttet til huset' }, { en: 'Composition', da: 'Komposition' }],
        [{ en: 'A Student is a Person', da: 'En Student er en Person' }, { en: 'Inheritance', da: 'Arv (nedarvning)' }],
      ],
      explanation: {
        en: 'The Engine can exist without the Car, so that is aggregation; the Rooms’ lifecycle is tied to the House, so that is composition. Inheritance alone creates a type hierarchy; association, aggregation and composition connect separate objects.',
        da: 'Engine kan eksistere uden Car, så det er aggregation; rummenes livscyklus er knyttet til House, så det er komposition. Kun arv skaber et typehierarki; association, aggregation og komposition forbinder separate objekter.',
      },
    }),
    b.matrix({
      slug: 'is-a-direction',
      section: 'The "Is-A" Relationship',
      prompt: {
        en: 'Is each statement about is-a relationships true or false?',
        da: 'Er hvert udsagn om is-a-forhold sandt eller falsk?',
      },
      rows: [
        [{ en: 'A Student object can be used where a Person is expected.', da: 'Et Student-objekt kan bruges der, hvor en Person forventes.' }, 0],
        [{ en: 'A Person object can always be used where a Student is expected.', da: 'Et Person-objekt kan altid bruges der, hvor en Student forventes.' }, 1],
        [{ en: 'A Car may extend Vehicle because a car is a vehicle.', da: 'En Car må arve fra Vehicle, fordi en bil er et køretøj.' }, 0],
        [
          { en: 'A Car should extend Engine because a car has an engine.', da: 'En Car bør arve fra Engine, fordi en bil har en motor.' },
          1,
        ],
      ],
      explanation: {
        en: 'The is-a relationship points one way: every Student is a Person, but not every Person is a Student. Having an engine makes Engine a part, not a supertype.',
        da: 'Is-a-forholdet peger kun én vej: enhver Student er en Person, men ikke enhver Person er en Student. At have en motor gør Engine til en del, ikke en supertype.',
      },
    }),
    b.categorise({
      slug: 'is-a-or-has-a',
      section: 'The "Is-A" Relationship',
      prompt: {
        en: 'Sort each declaration by whether the subclass really is a kind of the superclass.',
        da: 'Sortér hver erklæring efter, om subklassen reelt er en slags superklasse.',
      },
      categories: [
        { en: 'Valid is-a: inheritance fits', da: 'Gyldigt is-a: arv passer' },
        { en: 'Has-a: should be a field instead', da: 'Has-a: bør være et felt i stedet' },
      ],
      items: [
        [{ en: 'class Dog extends Animal', da: 'class Dog extends Animal' }, 0],
        [{ en: 'class Car extends Vehicle', da: 'class Car extends Vehicle' }, 0],
        [{ en: 'class Engine extends Car', da: 'class Engine extends Car' }, 1],
        [{ en: 'class Room extends House', da: 'class Room extends House' }, 1],
        [{ en: 'class SavingsAccount extends Account', da: 'class SavingsAccount extends Account' }, 0],
        [{ en: 'class Address extends Person', da: 'class Address extends Person' }, 1],
      ],
      explanation: {
        en: 'A savings account is a kind of account, just as a dog is an animal and a car is a vehicle. An engine, a room and an address are parts or connections, so they belong in fields instead.',
        da: 'En opsparingskonto er en slags konto, ligesom en hund er et dyr, og en bil er et køretøj. En motor, et værelse og en adresse er dele eller forbindelser og hører derfor i felter i stedet.',
      },
    }),

    // Why Use Inheritance?
    b.multi({
      slug: 'inheritance-benefits',
      section: 'Why Use Inheritance?',
      prompt: {
        en: 'Which are benefits of inheritance? Select all that apply.',
        da: 'Hvilke er fordele ved arv? Vælg alle, der passer.',
      },
      options: [
        { en: 'Common fields and methods are defined once in the superclass.', da: 'Fælles felter og metoder defineres én gang i superklassen.' },
        { en: 'Shared behaviour can be updated in one place.', da: 'Fælles adfærd kan opdateres ét sted.' },
        { en: 'Subclasses can be used through the superclass type (polymorphism).', da: 'Subklasser kan bruges gennem superklassens type (polymorfi).' },
        { en: 'It guarantees that the program contains no duplicated code anywhere.', da: 'Det garanterer, at programmet ikke indeholder duplikeret kode noget sted.' },
        { en: 'It removes the need to write constructors in subclasses.', da: 'Det fjerner behovet for at skrive konstruktører i subklasser.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Reuse, maintainability and polymorphism are the classic benefits. Inheritance cannot guarantee that no code is duplicated, and subclasses still need constructors when they initialise their own fields.',
        da: 'Genbrug, vedligeholdelse og polymorfi er de klassiske fordele. Arv kan ikke garantere, at ingen kode er duplikeret, og subklasser har stadig brug for konstruktører, når de initialiserer egne felter.',
      },
    }),
    b.single({
      slug: 'shared-code-not-is-a',
      section: 'Why Use Inheritance?',
      prompt: {
        en: 'Invoice and WeatherReport are unrelated classes that share 30 identical lines for formatting text. Neither is a kind of the other. What is the right way to reuse the code?',
        da: 'Invoice og WeatherReport er uafhængige klasser, der deler 30 identiske linjer til at formatere tekst. Ingen af dem er en slags den anden. Hvad er den rigtige måde at genbruge koden på?',
      },
      options: [
        { en: 'Extract the shared code into a helper both classes use.', da: 'Træk den fælles kode ud i en hjælper, som begge klasser bruger.' },
        { en: 'Let WeatherReport extend Invoice so the code is reused.', da: 'Lad WeatherReport arve fra Invoice, så koden genbruges.' },
        { en: 'Let Invoice extend WeatherReport so both inherit the formatting.', da: 'Lad Invoice arve fra WeatherReport, så begge arver formateringen.' },
        { en: 'Copy the formatting into both classes and keep them unrelated.', da: 'Kopiér formateringen ind i begge klasser, og hold dem uafhængige.' },
      ],
      answer: 0,
      explanation: {
        en: 'Sharing code alone is not a good reason for inheritance; the subclass must genuinely be a type of the superclass. Reuse without an is-a relationship belongs in a helper or a composed object.',
        da: 'Delt kode alene er ikke en god grund til arv; subklassen skal reelt være en type af superklassen. Genbrug uden et is-a-forhold hører i en hjælper eller et sammensat objekt.',
      },
    }),
    b.single({
      slug: 'generalisation-direction',
      section: 'Why Use Inheritance?',
      prompt: {
        en: 'Which is the strongest reason for Student to extend Person rather than Person extending Student?',
        da: 'Hvad er den stærkeste grund til, at Student arver fra Person i stedet for omvendt?',
      },
      options: [
        { en: 'A Student is a specialised Person, so Person is the general superclass.', da: 'En Student er en specialiseret Person, så Person er den generelle superklasse.' },
        { en: 'Person has fewer fields, so it must be the subclass.', da: 'Person har færre felter, så den skal være subklassen.' },
        { en: 'Student was written first, so it must be the superclass.', da: 'Student blev skrevet først, så den skal være superklassen.' },
        { en: 'The class with the most methods must always be the subclass.', da: 'Klassen med flest metoder skal altid være subklassen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Generalisation puts shared characteristics in the superclass and specialisation adds the rest in the subclass. The number of fields, methods or the order of writing does not decide the direction.',
        da: 'Generalisering lægger de fælles egenskaber i superklassen, og specialiseringen tilføjer resten i subklassen. Antallet af felter og metoder eller skriveordenen afgør ikke retningen.',
      },
    }),

    // The `extends` Keyword
    b.typed({
      slug: 'extends-header',
      section: 'The `extends` Keyword',
      prompt: {
        en: 'Complete the class declaration so Dog inherits from Animal.',
        da: 'Fuldfør klasseerklæringen, så Dog arver fra Animal.',
      },
      code: 'class Animal {\n    void eat() {\n        System.out.println("Eating");\n    }\n}\n\nclass Dog {{answer}} {\n}',
      expected: 'extends Animal',
      codeCheck:
        'class Animal {\n    String describe() { return "animal"; }\n}\n\nclass Dog {{answer}} {\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog();\n        if (!"animal".equals(dog.describe())) throw new AssertionError("describe() was not inherited");\n        if (!(dog instanceof Animal)) throw new AssertionError("Dog is not an Animal");\n    }\n}',
      explanation: {
        en: 'The extends keyword names the superclass directly after the subclass name. Dog then inherits the accessible members of Animal and is itself an Animal.',
        da: 'Nøgleordet extends angiver superklassen lige efter subklassens navn. Dog arver derefter Animals tilgængelige medlemmer og er selv en Animal.',
      },
    }),
    b.output({
      slug: 'inherited-members-output',
      section: 'The `extends` Keyword',
      code: 'class Animal {\n    private String name;\n    protected int age;\n\n    Animal(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    String getName() { return name; }\n\n    void eat() { System.out.println(name + " is eating"); }\n\n    protected void growOlder() { age++; }\n}\n\nclass Dog extends Animal {\n    private String breed;\n\n    Dog(String name, int age, String breed) {\n        super(name, age);\n        this.breed = breed;\n    }\n\n    void bark() { System.out.println(getName() + " barks!"); }\n\n    void celebrateBirthday() {\n        growOlder();\n        System.out.println(getName() + " is now " + age);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog("Buddy", 3, "Labrador");\n        dog.eat();\n        dog.bark();\n        dog.celebrateBirthday();\n    }\n}',
      options: [
        'Buddy is eating\nBuddy barks!\nBuddy is now 4',
        'Buddy is eating\nBuddy barks!\nBuddy is now 3',
        'Buddy barks!\nBuddy is eating\nBuddy is now 4',
        'Animal is eating\nBuddy barks!\nBuddy is now 4',
      ],
      answer: 0,
      explanation: {
        en: 'Dog inherits eat() and growOlder() from Animal and adds bark(). growOlder() increments the inherited age, so the birthday prints 4, not 3, and eat() uses the stored name Buddy.',
        da: 'Dog arver eat() og growOlder() fra Animal og tilføjer bark(). growOlder() øger den arvede age, så fødselsdagen udskriver 4 og ikke 3, og eat() bruger det gemte navn Buddy.',
      },
    }),
    b.match({
      slug: 'hierarchy-terms',
      section: 'The `extends` Keyword',
      prompt: {
        en: 'Match each term to its meaning in a class hierarchy.',
        da: 'Match hvert begreb med dets betydning i et klassehierarki.',
      },
      pairs: [
        [{ en: 'Superclass', da: 'Superklasse' }, { en: 'Holds the common fields and methods', da: 'Indeholder de fælles felter og metoder' }],
        [{ en: 'Subclass', da: 'Subklasse' }, { en: 'Inherits and adds or changes behaviour', da: 'Arver og tilføjer eller ændrer adfærd' }],
        [
          { en: 'Specialisation', da: 'Specialisering' },
          { en: 'A subclass provides features specific to its type', da: 'En subklasse tilføjer egenskaber, der er specifikke for dens type' },
        ],
        [
          { en: 'Generalisation', da: 'Generalisering' },
          { en: 'A superclass represents what several subclasses share', da: 'En superklasse repræsenterer det, flere subklasser deler' },
        ],
      ],
      explanation: {
        en: 'The superclass is the general part, the subclass the specialised part. Specialisation adds subclass features while generalisation lifts shared characteristics into the superclass.',
        da: 'Superklassen er den generelle del, og subklassen er den specialiserede del. Specialisering tilføjer subklassens egenskaber, mens generalisering løfter fælles egenskaber op i superklassen.',
      },
    }),
    b.single({
      slug: 'private-field-access',
      section: 'The `extends` Keyword',
      prompt: {
        en: 'Dog extends Animal. Animal declares a private name field and a public getName() method. Which statement about a Dog object is true?',
        da: 'Dog arver fra Animal. Animal har et privat name-felt og en offentlig getName()-metode. Hvilket udsagn om et Dog-objekt er sandt?',
      },
      options: [
        { en: 'The name field is part of the object, but Dog’s code must use getName() to read it.', da: 'name-feltet er en del af objektet, men Dog-klassens kode skal bruge getName() for at læse det.' },
        { en: 'The name field is not part of the object, because private members are not inherited.', da: 'name-feltet er ikke en del af objektet, fordi private medlemmer ikke nedarves.' },
        { en: 'Dog’s code can read name directly because it inherits the field.', da: 'Dog-klassens kode kan læse name direkte, fordi den arver feltet.' },
        { en: 'Dog must redeclare name, because private fields are copied separately into each subclass.', da: 'Dog skal erklære feltet name igen, fordi private felter kopieres separat ind i hver subklasse.' },
      ],
      answer: 0,
      explanation: {
        en: 'The private field still exists in the Dog object, but it is only accessible inside Animal. The inherited public getName() gives Dog controlled read access.',
        da: 'Det private felt findes stadig i Dog-objektet, men det er kun tilgængeligt inde i Animal. Den arvede offentlige getName() giver Dog kontrolleret læseadgang.',
      },
    }),

    // Inheritance in UML
    b.single({
      slug: 'uml-hollow-triangle',
      section: 'Inheritance in UML',
      prompt: {
        en: 'In a UML class diagram, what does a solid line with a hollow triangle pointing at Animal mean?',
        da: 'I et UML-klassediagram: hvad betyder en fuldt optrukket linje med en hul trekant, der peger på Animal?',
      },
      options: [
        { en: 'The classes at the other end inherit from Animal.', da: 'Klasserne i den anden ende arver fra Animal.' },
        { en: 'Animal inherits from the classes at the other end.', da: 'Animal arver fra klasserne i den anden ende.' },
        { en: 'The classes at the other end have an association with Animal.', da: 'Klasserne i den anden ende har en association med Animal.' },
        { en: 'Animal contains an object of each class at the other end.', da: 'Animal indeholder et objekt af hver klasse i den anden ende.' },
      ],
      answer: 0,
      explanation: {
        en: 'Generalisation is drawn as a solid line with a hollow triangle pointing towards the superclass. The arrow therefore runs from the specialised class to the general class.',
        da: 'Generalisering tegnes som en fuldt optrukket linje med en hul trekant, der peger mod superklassen. Pilen går derfor fra den specialiserede klasse til den generelle klasse.',
      },
    }),
    b.matrix({
      slug: 'uml-visibility-symbols',
      section: 'Inheritance in UML',
      prompt: {
        en: 'Does each UML visibility symbol match the Java modifier?',
        da: 'Passer hvert UML-synlighedssymbol med den tilsvarende Java-modifier?',
      },
      rows: [
        [{ en: '+ marks a public member.', da: '+ markerer et offentligt medlem.' }, 0],
        [{ en: '- marks a protected member.', da: '- markerer et beskyttet medlem.' }, 1],
        [{ en: '# marks a protected member.', da: '# markerer et beskyttet medlem.' }, 0],
        [{ en: '~ marks a package-private member.', da: '~ markerer et pakke-privat medlem.' }, 0],
      ],
      explanation: {
        en: '+ is public, - is private, # is protected and ~ is package-private. The private symbol - is the one that is easy to confuse with protected.',
        da: '+ er public, - er private, # er protected og ~ er package-private. Det private symbol - er det, der let forveksles med protected.',
      },
    }),
    b.output({
      slug: 'multilevel-inheritance-output',
      section: 'Inheritance in UML',
      code: 'class Animal {\n    void eat() { System.out.println("Eating"); }\n}\n\nclass Mammal extends Animal {\n    void breathe() { System.out.println("Breathing"); }\n}\n\nclass Dog extends Mammal {\n    void bark() { System.out.println("Woof!"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog();\n        dog.eat();\n        dog.breathe();\n        dog.bark();\n    }\n}',
      options: ['Eating\nBreathing\nWoof!', 'Eating\nWoof!', 'Breathing\nWoof!', 'Woof!\nBreathing\nEating'],
      answer: 0,
      explanation: {
        en: 'Dog inherits breathe() from Mammal and eat() from Animal through Mammal. All three methods are available even though they were defined at different levels.',
        da: 'Dog arver breathe() fra Mammal og eat() fra Animal gennem Mammal. Alle tre metoder er tilgængelige, selv om de blev defineret på forskellige niveauer.',
      },
    }),
    b.single({
      slug: 'implicit-object-superclass',
      section: 'Inheritance in UML',
      prompt: {
        en: 'A class is declared as class Person { } with no extends clause. Which statement is true?',
        da: 'En klasse erklæres som class Person { } uden extends. Hvilket udsagn er sandt?',
      },
      options: [
        { en: 'Person implicitly extends Object, so it already has toString(), equals() and hashCode().', da: 'Person arver implicit fra Object, så den har allerede toString(), equals() og hashCode().' },
        { en: 'Person extends nothing, so it has no methods at all.', da: 'Person arver ingenting, så den har slet ingen metoder.' },
        { en: 'Person cannot be instantiated until an explicit extends clause is added.', da: 'Person kan ikke instantieres, før der tilføjes en eksplicit extends.' },
        { en: 'Person extends Object only after toString() is declared in the class.', da: 'Person arver kun fra Object, efter at toString() er erklæret i klassen.' },
      ],
      answer: 0,
      explanation: {
        en: '`Person` has no explicit superclass, so it extends `Object`. That is where it gets methods such as `toString()`, `equals()` and `hashCode()`.',
        da: '`Person` har ingen udtrykkeligt angivet superklasse, så den arver fra `Object`. Derfra får den metoder som `toString()`, `equals()` og `hashCode()`.',
      },
    }),
    retire(b.matrix({
      slug: 'single-inheritance-rules',
      section: 'Inheritance in UML',
      prompt: {
        en: 'Is each statement about Java class inheritance true or false?',
        da: 'Er hvert udsagn om Java-klassers arv sandt eller falsk?',
      },
      rows: [
        [{ en: 'A Java class can extend two classes in one declaration.', da: 'En Java-klasse kan arve fra to klasser i én erklæring.' }, 1],
        [{ en: 'A subclass inherits all accessible members of its superclass.', da: 'En subklasse arver alle tilgængelige medlemmer fra sin superklasse.' }, 0],
        [{ en: 'A Java class can implement several interfaces.', da: 'En Java-klasse kan implementere flere interfaces.' }, 0],
        [{ en: 'A class can extend one class and implement several interfaces.', da: 'En klasse kan arve fra én klasse og implementere flere interfaces.' }, 0],
        [{ en: 'Multiple inheritance of types is possible through interfaces.', da: 'Multipel arv af typer er mulig gennem interfaces.' }, 0],
      ],
      explanation: {
        en: 'Java has single inheritance for classes: one direct superclass only. Multiple inheritance of types is possible through interfaces, and a class may combine one extends with several implements.',
        da: 'Java har enkeltarv for klasser: kun én direkte superklasse. Multipel arv af typer er mulig gennem interfaces, og en klasse kan kombinere én extends med flere implements.',
      },
    })),
    b.matrix({
      slug: 'single-inheritance-rules-constructors',
      section: 'Inheritance in UML',
      prompt: {
        en: 'What can a Java subclass inherit or implement? Mark each statement true or false.',
        da: 'Hvad kan en Java-subklasse arve eller implementere? Markér hvert udsagn som sandt eller falsk.',
      },
      rows: [
        [{ en: 'A Java class can extend two classes in one declaration.', da: 'En Java-klasse kan arve fra to klasser i én erklæring.' }, 1],
        [{ en: 'A subclass inherits the constructors of its superclass.', da: 'En subklasse arver sin superklasses konstruktører.' }, 1],
        [{ en: 'A Java class can implement several interfaces.', da: 'En Java-klasse kan implementere flere interfaces.' }, 0],
        [{ en: 'A class can extend one class and implement several interfaces.', da: 'En klasse kan arve fra én klasse og implementere flere interfaces.' }, 0],
        [{ en: 'Multiple inheritance of types is possible through interfaces.', da: 'Multipel arv af typer er mulig gennem interfaces.' }, 0],
      ],
      explanation: {
        en: 'A class can extend only one class but can implement several interfaces. A subclass does not inherit constructors. Its own constructor can call a superclass constructor through `super(...)`.',
        da: 'En klasse kan kun arve fra én klasse, men den kan implementere flere interfaces. En subklasse arver ingen konstruktører. Dens egen konstruktør kan kalde en konstruktør i superklassen med `super(...)`.',
      },
    }),

    // Access Modifiers in Inheritance
    b.matrix({
      slug: 'access-from-other-package',
      section: 'Access Modifiers in Inheritance',
      prompt: {
        en: 'Animal is in package model and Dog is in package app. Accessed through Dog’s own instance, which Animal members are directly accessible in Dog’s code?',
        da: 'Animal ligger i pakken model, og Dog ligger i pakken app. Hvilke Animal-medlemmer er direkte tilgængelige i Dog-klassens kode, når de tilgås gennem Dog-klassens egen instans?',
      },
      rows: [
        [{ en: 'A public method', da: 'En offentlig metode' }, 0],
        [{ en: 'A protected field', da: 'Et protected felt' }, 0],
        [{ en: 'A protected method', da: 'En protected metode' }, 0],
        [{ en: 'A package-private field', da: 'Et pakke-privat felt' }, 1],
        [{ en: 'A private field', da: 'Et privat felt' }, 1],
      ],
      explanation: {
        en: 'public and protected members reach subclasses in other packages. Package-private members stop at the package boundary, and private members are accessible only inside their own class. Protected access across packages also has extra restrictions on which object references may be used.',
        da: 'public- og protected-medlemmer når subklasser i andre pakker. Pakke-private medlemmer stopper ved pakkegrænsen, og private medlemmer er kun tilgængelige inde i deres egen klasse. Protected adgang på tværs af pakker har desuden ekstra begrænsninger for, hvilke objektreferencer der må bruges.',
      },
    }),
    retire(b.multi({
      slug: 'protected-access',
      section: 'Access Modifiers in Inheritance',
      prompt: {
        en: 'Which statements about the protected modifier are true? Select all that apply.',
        da: 'Hvilke udsagn om protected er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'It allows access inside the declaring class itself.', da: 'Det giver adgang inde i den klasse, der erklærer medlemmet.' },
        { en: 'It allows access from other classes in the same package.', da: 'Det giver adgang fra andre klasser i samme pakke.' },
        { en: 'It allows access from subclasses, including subclasses in other packages.', da: 'Det giver adgang fra subklasser, også subklasser i andre pakker.' },
        { en: 'It allows access from unrelated classes in other packages.', da: 'Det giver adgang fra uafhængige klasser i andre pakker.' },
        { en: 'It is more restrictive than private.', da: 'Det er mere restriktivt end private.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'protected sits between package-private and public: same package plus subclasses anywhere. It is less restrictive than private, not more, and unrelated classes in other packages cannot use it.',
        da: 'protected ligger mellem package-private og public: samme pakke plus subklasser overalt. Det er mindre restriktivt end private, ikke mere, og uafhængige klasser i andre pakker kan ikke bruge det.',
      },
    })),
    b.multi({
      slug: 'protected-access-receiver-restriction',
      section: 'Access Modifiers in Inheritance',
      prompt: {
        en: 'Which statements about access to a `protected` instance field through a variable are true? Select all that apply.',
        da: 'Hvilke udsagn om adgang til et `protected` instansfelt gennem en variabel er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'It allows access inside the declaring class itself.', da: 'Det giver adgang inde i den klasse, der erklærer medlemmet.' },
        { en: 'It allows access from other classes in the same package.', da: 'Det giver adgang fra andre klasser i samme pakke.' },
        {
          en: 'It allows access from subclasses, including subclasses in other packages, where the reference used must have the subclass type or a subtype of it.',
          da: 'Det giver adgang fra subklasser, også subklasser i andre pakker, hvor den reference, der bruges, skal have subklassens type eller en subtype af den.',
        },
        { en: 'It allows access from unrelated classes in other packages.', da: 'Det giver adgang fra uafhængige klasser i andre pakker.' },
        { en: 'It is more restrictive than private.', da: 'Det er mere restriktivt end private.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Code in the declaring class and its package can access the field. In a subclass in a different package, the variable’s declared type must be that subclass or one of its subtypes (JLS §6.6.2.1). This receiver rule applies to instance members.',
        da: 'Klassen, der erklærer feltet, og andre klasser i samme pakke kan bruge det. I en subklasse i en anden pakke skal variablens erklærede type være subklassen eller en af dens undertyper (JLS §6.6.2.1). Den regel gælder for instansmedlemmer.',
      },
    }),
    b.single({
      slug: 'private-fields-with-accessors',
      section: 'Access Modifiers in Inheritance',
      prompt: {
        en: 'A superclass has a field that subclasses need to read and update. Which design keeps the superclass in control of that field?',
        da: 'En superklasse har et felt, som subklasserne skal kunne læse og opdatere. Hvilket design holder superklassen i kontrol over feltet?',
      },
      options: [
        { en: 'Keep the field private and provide protected or public methods for controlled access.', da: 'Behold feltet som private, og giv protected- eller public-metoder til kontrolleret adgang.' },
        { en: 'Make the field public so every subclass can change it freely.', da: 'Gør feltet public, så enhver subklasse frit kan ændre det.' },
        { en: 'Make the field protected so subclasses bypass the methods.', da: 'Gør feltet protected, så subklasserne omgår metoderne.' },
        { en: 'Keep the field private and let each subclass declare its own copy.', da: 'Behold feltet private, og lad hver subklasse erklære sin egen kopi.' },
      ],
      answer: 0,
      explanation: {
        en: 'Private fields with protected or public methods keep the superclass in control of its state while still giving subclasses the access they need.',
        da: 'Private felter med protected- eller public-metoder holder superklassen i kontrol over sin tilstand og giver stadig subklasserne den nødvendige adgang.',
      },
    }),
    b.bug({
      slug: 'private-field-in-subclass',
      section: 'Access Modifiers in Inheritance',
      prompt: {
        en: 'Dog should rely on the superclass constructor for the name, but this code does not compile. Mark the line with the bug.',
        da: 'Dog skal overlade navnet til superklassens konstruktør, men koden kompilerer ikke. Markér linjen med fejlen.',
      },
      code: 'class Animal {\n    private String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);\n        this.name = name;\n    }\n}',
      line: 12,
      explanation: {
        en: 'name is private to Animal, so Dog cannot assign it. super(name) has already initialised the field, and line 12 must be removed.',
        da: 'name er private i Animal, så Dog kan ikke tildele den. super(name) har allerede initialiseret feltet, og linje 12 skal fjernes.',
      },
    }),

    // The `super` Keyword
    b.typed({
      slug: 'super-constructor-call',
      section: 'The `super` Keyword',
      prompt: {
        en: 'Complete the constructor so the Animal part of the object is initialised with name.',
        da: 'Fuldfør konstruktøren, så den del af objektet, der kommer fra Animal, bliver initialiseret med name.',
      },
      code: 'class Animal {\n    private String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n\n    String getName() { return name; }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        {{answer}}\n    }\n}',
      expected: 'super(name);',
      codeCheck:
        'class Animal {\n    private String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n\n    String getName() { return name; }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        {{answer}}\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog("Rex");\n        if (!"Rex".equals(dog.getName())) throw new AssertionError("superclass state was not initialised");\n    }\n}',
      explanation: {
        en: 'super(name) selects the superclass constructor that takes a String and runs it before the subclass constructor body. Without it, Java would implicitly call super(), which Animal does not have.',
        da: 'super(name) vælger superklassens konstruktør, der tager en String, og kører den før subklassens konstruktørkrop. Uden den ville Java implicit kalde super(), som Animal ikke har.',
      },
    }),
    b.output({
      slug: 'super-method-output',
      section: 'The `super` Keyword',
      code: 'class Animal {\n    void eat() {\n        System.out.println("Animal is eating");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void eat() {\n        super.eat();\n        System.out.println("Dog is eating dog food");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Dog().eat();\n    }\n}',
      options: [
        'Animal is eating\nDog is eating dog food',
        'Dog is eating dog food\nAnimal is eating',
        'Dog is eating dog food',
        'Animal is eating',
      ],
      answer: 0,
      explanation: {
        en: 'super.eat() calls Animal.eat() first. Dog.eat() then prints its own line. Replacing super.eat() here with this.eat() or eat() would call Dog.eat() again before it could print.',
        da: 'super.eat() kalder først Animal.eat(). Derefter udskriver Dog.eat() sin egen linje. Hvis du erstatter super.eat() her med this.eat() eller eat(), kalder Dog.eat() sig selv igen, før den kan udskrive noget.',
      },
    }),
    b.single({
      slug: 'implicit-super-call',
      section: 'The `super` Keyword',
      prompt: {
        en: 'A subclass constructor contains neither super(...) nor this(...). What does Java do?',
        da: 'En subklassekonstruktør indeholder hverken super(...) eller this(...). Hvad gør Java?',
      },
      options: [
        { en: 'It inserts super(), which requires an accessible no-argument superclass constructor.', da: 'Den indsætter super(), hvilket kræver en tilgængelig superklassekonstruktør uden argumenter.' },
        { en: 'It inserts super(...) with the subclass’s own parameters.', da: 'Den indsætter super(...) med subklassens egne parametre.' },
        { en: 'It skips superclass construction and only initialises the subclass fields.', da: 'Den springer superklassens konstruktion over og initialiserer kun subklassens felter.' },
        { en: 'It reports a compile error, because every constructor must call super(...) explicitly.', da: 'Den giver en kompileringsfejl, fordi enhver konstruktør eksplicit skal kalde super(...).' },
      ],
      answer: 0,
      explanation: {
        en: 'The compiler adds an implicit super() call when neither super(...) nor this(...) is written. That works only if the superclass has an accessible constructor with no parameters.',
        da: 'Compileren tilføjer et implicit super()-kald, når hverken super(...) eller this(...) er skrevet. Det virker kun, hvis superklassen har en tilgængelig konstruktør uden parametre.',
      },
    }),
    b.output({
      slug: 'field-hiding-output',
      section: 'The `super` Keyword',
      code: 'class Animal {\n    protected String name = "Animal";\n}\n\nclass Dog extends Animal {\n    private String name = "Dog";\n\n    void showNames() {\n        System.out.println(this.name);\n        System.out.println(super.name);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Dog().showNames();\n    }\n}',
      options: ['Dog\nAnimal', 'Animal\nAnimal', 'Dog\nDog', 'Animal\nDog'],
      answer: 0,
      explanation: {
        en: 'Dog declares its own name field, which hides Animal’s field. this.name reads the Dog field, while super.name reaches the hidden Animal field.',
        da: 'Dog erklærer sit eget name-felt, som skjuler det arvede Animal-felt. this.name læser Dog-feltet, mens super.name når det skjulte Animal-felt.',
      },
    }),
    b.matrix({
      slug: 'this-vs-super',
      section: 'The `super` Keyword',
      prompt: {
        en: 'Is each statement about this and super true or false?',
        da: 'Er hvert udsagn om this og super sandt eller falsk?',
      },
      rows: [
        [{ en: 'this(...) calls another constructor in the same class.', da: 'this(...) kalder en anden konstruktør i samme klasse.' }, 0],
        [{ en: 'super(...) calls a superclass constructor.', da: 'super(...) kalder en superklassekonstruktør.' }, 0],
        [{ en: 'super.method() runs the subclass implementation.', da: 'super.method() kører subklassens implementering.' }, 1],
        [{ en: 'A constructor may explicitly call both this(...) and super(...).', da: 'En konstruktør må eksplicit kalde både this(...) og super(...).' }, 1],
        [{ en: 'this.name and super.name can refer to different fields when the subclass hides one.', da: 'this.name og super.name kan henvise til forskellige felter, når subklassen skjuler et felt.' }, 0],
      ],
      explanation: {
        en: 'super always looks one level up: super(...) for a constructor and super.method() for the superclass implementation. this(...) and super(...) are mutually exclusive in one constructor.',
        da: 'super kigger altid ét niveau op: super(...) for en konstruktør og super.method() for superklassens implementering. this(...) og super(...) udelukker hinanden i én konstruktør.',
      },
    }),
    b.bug({
      slug: 'super-no-arg-missing',
      section: 'The `super` Keyword',
      prompt: {
        en: 'Dog has a name to pass on, but this code does not compile. Mark the line with the bug.',
        da: 'Dog har et navn, der skal sendes videre, men koden kompilerer ikke. Markér linjen med fejlen.',
      },
      code: 'class Animal {\n    private String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        super();\n    }\n}',
      line: 11,
      explanation: {
        en: 'Animal has no no-argument constructor, so super() cannot match anything. Dog must call super(name) with the parameter it receives.',
        da: 'Animal har ingen konstruktør uden argumenter, så super() kan ikke matche noget. Dog skal kalde super(name) med den parameter, den modtager.',
      },
    }),
    b.output({
      slug: 'constructor-order-output',
      section: 'The `super` Keyword',
      code: 'class Animal {\n    Animal() {\n        System.out.println("Animal constructor");\n    }\n}\n\nclass Dog extends Animal {\n    Dog() {\n        super();\n        System.out.println("Dog constructor");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Before new");\n        new Dog();\n        System.out.println("After new");\n    }\n}',
      options: [
        'Before new\nAnimal constructor\nDog constructor\nAfter new',
        'Before new\nDog constructor\nAnimal constructor\nAfter new',
        'Before new\nAfter new\nAnimal constructor\nDog constructor',
        'Animal constructor\nDog constructor\nBefore new\nAfter new',
      ],
      answer: 0,
      explanation: {
        en: '`new Dog()` enters the `Dog` constructor. Its first statement, `super();`, prints the `Animal` message before control returns to print the `Dog` message. Both happen between “Before new” and “After new”.',
        da: '`new Dog()` starter konstruktøren i `Dog`. Den første sætning, `super();`, udskriver beskeden fra `Animal`, før koden går tilbage og udskriver beskeden fra `Dog`. Begge beskeder kommer mellem “Before new” og “After new”.',
      },
    }),

    // Method Overriding
    b.output({
      slug: 'override-output',
      section: 'Method Overriding',
      code: 'class Animal {\n    void makeSound() { System.out.println("Animal makes a sound"); }\n\n    void eat() { System.out.println("Animal is eating"); }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() { System.out.println("Dog barks"); }\n}\n\nclass Cat extends Animal {\n    @Override\n    void makeSound() { System.out.println("Cat meows"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog();\n        Cat cat = new Cat();\n        dog.makeSound();\n        cat.makeSound();\n        dog.eat();\n    }\n}',
      options: [
        'Dog barks\nCat meows\nAnimal is eating',
        'Dog barks\nCat meows\nDog barks',
        'Animal makes a sound\nAnimal makes a sound\nAnimal is eating',
        'Dog barks\nAnimal makes a sound\nAnimal is eating',
      ],
      answer: 0,
      explanation: {
        en: 'Dog and Cat override makeSound(), so their own versions run. Neither overrides eat(), so dog.eat() uses the inherited Animal implementation.',
        da: 'Dog og Cat overskriver makeSound(), så deres egne versioner kører. Ingen af dem overskriver eat(), så dog.eat() bruger den arvede Animal-implementering.',
      },
    }),
    b.bug({
      slug: 'override-typo',
      section: 'Method Overriding',
      prompt: {
        en: 'Dog should override makeSound(), but this code does not compile. Mark the line with the bug.',
        da: 'Dog skal overskrive makeSound(), men koden kompilerer ikke. Markér linjen med fejlen.',
      },
      code: 'class Animal {\n    public void makeSound() {\n        System.out.println("Animal makes a sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    public void makeSond() {\n        System.out.println("Woof!");\n    }\n}',
      line: 9,
      explanation: {
        en: 'makeSond() does not override an inherited method, so @Override makes the compiler reject it. The name must be spelled makeSound().',
        da: 'makeSond() overskriver ikke en arvet metode, så @Override får compileren til at afvise den. Navnet skal staves makeSound().',
      },
    }),
    b.matrix({
      slug: 'override-rules',
      section: 'Method Overriding',
      prompt: {
        en: 'Is each statement about overriding an instance method true or false?',
        da: 'Er hvert udsagn om overskrivning af en instansmetode sandt eller falsk?',
      },
      rows: [
        [{ en: 'The method must have the same name and parameter types.', da: 'Metoden skal have samme navn og samme parametertyper.' }, 0],
        [{ en: 'The return type must be exactly the same, even for reference types.', da: 'Returtypen skal være præcis den samme, også for referencetyper.' }, 1],
        [{ en: 'The override may not become less visible than the original.', da: 'Overskrivningen må ikke blive mindre synlig end den oprindelige.' }, 0],
        [{ en: 'A private method can be overridden by a subclass.', da: 'En privat metode kan overskrives af en subklasse.' }, 1],
        [{ en: 'A static method is hidden rather than overridden.', da: 'En static-metode skjules i stedet for at blive overskrevet.' }, 0],
      ],
      explanation: {
        en: 'An override keeps the signature and may widen visibility. Reference return types may narrow covariantly, but private and final methods cannot be overridden, and static methods are hidden.',
        da: 'En overskrivning beholder signaturen og må gøre synligheden bredere. Referencetyper som returtype må indsnævres kovariant, men private og final metoder kan ikke overskrives, og static-metoder skjules.',
      },
    }),
    b.single({
      slug: 'covariant-return',
      section: 'Method Overriding',
      prompt: {
        en: 'Does this code compile?',
        da: 'Kompilerer denne kode?',
      },
      code: 'class Parent {\n    public Object getValue() {\n        return new Object();\n    }\n}\n\nclass Child extends Parent {\n    @Override\n    public String getValue() {\n        return "Hello";\n    }\n}',
      options: [
        { en: 'Yes: String is a subtype of Object, so the return type is covariant.', da: 'Ja: String er en subtype af Object, så returtypen er kovariant.' },
        { en: 'No: an override must return exactly Object.', da: 'Nej: en overskrivning skal returnere præcis Object.' },
        { en: 'No: the return type is part of the signature, so this is an invalid overload.', da: 'Nej: returtypen er en del af signaturen, så dette er en ugyldig overloading.' },
        { en: 'Yes, but only because getValue() takes no parameters.', da: 'Ja, men kun fordi getValue() ikke tager nogen parametre.' },
      ],
      answer: 0,
      explanation: {
        en: 'A reference return type may be narrowed to a subtype in an override; that is a covariant return type. Primitive return types, by contrast, must match exactly.',
        da: 'En referencetype som returtype må indsnævres til en subtype i en overskrivning; det er en kovariant returtype. Primitive returtyper skal derimod matche præcis.',
      },
    }),
    b.output({
      slug: 'static-method-hiding-output',
      section: 'Method Overriding',
      code: 'class Parent {\n    public static void show() {\n        System.out.println("Parent");\n    }\n}\n\nclass Child extends Parent {\n    public static void show() {\n        System.out.println("Child");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Parent p = new Child();\n        p.show();\n    }\n}',
      options: ['Parent', 'Child', 'Parent\nChild', 'Child\nParent'],
      answer: 0,
      explanation: {
        en: 'show() is static, so the subclass version hides rather than overrides it. The call is resolved from the reference type Parent at compile time, not from the Child object.',
        da: 'show() er static, så subklassens version skjuler den i stedet for at overskrive den. Kaldet afgøres ud fra referencetypen Parent ved kompilering, ikke ud fra Child-objektet.',
      },
    }),
    b.match({
      slug: 'overloading-hiding-terms',
      section: 'Method Overriding',
      prompt: {
        en: 'Match each declaration to the concept it illustrates.',
        da: 'Match hver erklæring med det begreb, den illustrerer.',
      },
      pairs: [
        [{ code: 'class Dog extends Animal {\n    @Override\n    void speak() { ... }\n}' }, { en: 'Overriding an inherited method', da: 'Overskrivning af en arvet metode' }],
        [{ code: 'void log(int n) { ... }\nvoid log(String s) { ... }' }, { en: 'Overloading in one class', da: 'Overloading i én klasse' }],
        [{ code: 'class Child extends Parent {\n    static void show() { ... }\n}' }, { en: 'Hiding a static method', da: 'Skjulning af en static-metode' }],
        [{ code: 'public final void display() { ... }' }, { en: 'A method that cannot be overridden', da: 'En metode, der ikke kan overskrives' }],
      ],
      explanation: {
        en: 'Overloading changes the parameter list in the same class, overriding replaces an inherited instance method, and a static method with the same signature only hides its superclass version. final closes overriding entirely.',
        da: 'Overloading ændrer parameterlisten i samme klasse, overskrivning erstatter en arvet instansmetode, og en static-metode med samme signatur skjuler kun superklassens version. final lukker helt for overskrivning.',
      },
    }),
    b.single({
      slug: 'signature-name-parameters',
      section: 'Method Overriding',
      prompt: {
        en: 'Animal declares void move(int steps). Which Dog method is a valid override?',
        da: 'Animal erklærer void move(int steps). Hvilken Dog-metode er en gyldig overskrivning?',
      },
      code: 'class Animal {\n    public void move(int steps) {\n        System.out.println("Animal moves " + steps);\n    }\n}',
      options: [
        { en: 'public void move(int steps)', da: 'public void move(int steps)' },
        { en: 'public void move(double steps)', da: 'public void move(double steps)' },
        { en: 'public int move(int steps)', da: 'public int move(int steps)' },
        { en: 'public void move(int steps, int speed)', da: 'public void move(int steps, int speed)' },
      ],
      answer: 0,
      explanation: {
        en: 'A method’s signature is its name plus its parameter types, so move(int) overrides move(int). Different parameter types make an overload, and changing only the return type is not a valid override.',
        da: 'En metodes signatur er dens navn plus parametertyperne, så move(int) overskriver move(int). Andre parametertyper giver en overload, og en ændring af kun returtypen er ikke en gyldig overskrivning.',
      },
    }),
    b.bug({
      slug: 'final-method-override',
      section: 'Method Overriding',
      prompt: {
        en: 'Parent should keep display() unchangeable, but this code does not compile. Mark the line with the bug.',
        da: 'Parent skal holde display() uforanderlig, men koden kompilerer ikke. Markér linjen med fejlen.',
      },
      code: 'class Parent {\n    public final void display() {\n        System.out.println("Parent");\n    }\n}\n\nclass Child extends Parent {\n    @Override\n    public void display() {\n        System.out.println("Child");\n    }\n}',
      line: 9,
      explanation: {
        en: 'A final method cannot be overridden, so Child’s display() is rejected at compile time. The subclass must use a different method name or the superclass must drop final.',
        da: 'En final-metode kan ikke overskrives, så Child-klassens display() afvises ved kompilering. Subklassen må bruge et andet metodenavn, eller superklassen må fjerne final.',
      },
    }),
    b.single({
      slug: 'private-method-not-overridden',
      section: 'Method Overriding',
      prompt: {
        en: 'Assume the last line runs inside `main`. What does `new Dog().run()` print?',
        da: 'Antag, at sidste linje køres inde i `main`. Hvad udskriver `new Dog().run()`?',
      },
      code: 'class Animal {\n    private void help() {\n        System.out.println("Animal help");\n    }\n\n    public void run() {\n        help();\n    }\n}\n\nclass Dog extends Animal {\n    private void help() {\n        System.out.println("Dog help");\n    }\n}\n\nnew Dog().run();',
      options: [
        { en: 'Animal help, because private methods are not overridden.', da: 'Animal help, fordi private metoder ikke overskrives.' },
        { en: 'Dog help, because Dog’s help() replaces the inherited one.', da: 'Dog help, fordi Dog-klassens help() erstatter den arvede.' },
        { en: 'Compile error, because Dog redeclares a private method.', da: 'Kompileringsfejl, fordi Dog erklærer en privat metode med samme navn.' },
        { en: 'Both lines, first Animal help and then Dog help.', da: 'Begge linjer, først Animal help og derefter Dog help.' },
      ],
      answer: 0,
      explanation: {
        en: 'run() is inherited from Animal and its call to help() is bound to Animal’s own private method. Dog’s help() is a separate method, not an override, so it is never called.',
        da: 'run() arves fra Animal, og dens kald til help() er bundet til Animal-klassens egen private metode. Dog-klassens help() er en separat metode, ikke en overskrivning, så den kaldes aldrig.',
      },
    }),

    b.single({
      slug: 'override-annotation-optional',
      section: 'Method Overriding',
      prompt: {
        en: 'A subclass method has the right name, parameters and return type but no @Override annotation. What is true?',
        da: 'En subklassemetode har det rigtige navn, de rigtige parametre og den rigtige returtype, men ingen @Override-annotation. Hvad er sandt?',
      },
      options: [
        { en: 'It still overrides the method; @Override is optional but helps the compiler catch mistakes.', da: 'Den overskriver stadig metoden; @Override er valgfri, men hjælper compileren med at fange fejl.' },
        { en: 'It does not override anything without the annotation.', da: 'Den overskriver intet uden annotationen.' },
        { en: 'The code does not compile, because @Override is mandatory.', da: 'Koden kompilerer ikke, fordi @Override er obligatorisk.' },
        { en: 'It becomes an overload instead of an override.', da: 'Den bliver en overload i stedet for en overskrivning.' },
      ],
      answer: 0,
      explanation: {
        en: '@Override is a compile-time check, not a requirement. With it, a misspelled name such as makeSond() becomes a compile error instead of a silent new method.',
        da: '@Override er en kontrol ved kompilering, ikke et krav. Med den bliver et fejlstavet navn som makeSond() en kompileringsfejl i stedet for en tavs ny metode.',
      },
    }),
    retire(b.single({
      slug: 'overload-vs-override-resolution',
      section: 'Method Overriding',
      prompt: {
        en: 'Which pair correctly describes when the method is chosen?',
        da: 'Hvilket par beskriver korrekt, hvornår metoden vælges?',
      },
      options: [
        { en: 'Overloading: at compile time from the parameter types. Overriding: at runtime from the object type.', da: 'Overloading: ved kompilering ud fra parametertyperne. Overskrivning: ved kørsel ud fra objekttypen.' },
        { en: 'Overloading: at runtime from the object type. Overriding: at compile time from the parameter types.', da: 'Overloading: ved kørsel ud fra objekttypen. Overskrivning: ved kompilering ud fra parametertyperne.' },
        { en: 'Both are chosen at compile time from the reference type.', da: 'Begge vælges ved kompilering ud fra referencetypen.' },
        { en: 'Both are chosen at runtime from the object type.', da: 'Begge vælges ved kørsel ud fra objekttypen.' },
      ],
      answer: 0,
      explanation: {
        en: 'The compiler picks an overload from the argument types written in the call. An overridden instance method is picked later, from the actual object the reference points to.',
        da: 'Compileren vælger en overload ud fra de argumenttyper, der står i kaldet. En overskrevet instansmetode vælges senere ud fra det faktiske objekt, referencen peger på.',
      },
    })),
    b.single({
      slug: 'overload-vs-override-resolution-compile-time',
      section: 'Method Overriding',
      prompt: {
        en: 'Which pair correctly describes when each method is chosen?',
        da: 'Hvilket par beskriver korrekt, hvornår hver metode vælges?',
      },
      options: [
        {
          en: 'Overloading: at compile time, using the receiver and argument types. Overriding: at runtime, from the object the reference points to.',
          da: 'Overloading: ved kompilering ud fra modtagerens og argumenternes typer. Overskrivning: ved kørsel ud fra det objekt, referencen peger på.',
        },
        { en: 'Overloading: at runtime from the object type. Overriding: at compile time from the parameter types.', da: 'Overloading: ved kørsel ud fra objekttypen. Overskrivning: ved kompilering ud fra parametertyperne.' },
        { en: 'Both are chosen at compile time from the reference type.', da: 'Begge vælges ved kompilering ud fra referencetypen.' },
        { en: 'Both are chosen at runtime from the object type.', da: 'Begge vælges ved kørsel ud fra objekttypen.' },
      ],
      answer: 0,
      explanation: {
        en: 'The compiler picks an overload from the receiver and argument types written in the call. An overridden instance method is picked later, from the actual object the reference points to.',
        da: 'Compileren vælger en overload ud fra modtagerens og argumenternes typer i kaldet. En overskrevet instansmetode vælges senere ud fra det faktiske objekt, referencen peger på.',
      },
    }),
    b.bug({
      slug: 'weaker-access-override',
      section: 'Method Overriding',
      prompt: {
        en: 'Dog should override move(), but this code does not compile. Mark the line with the bug.',
        da: 'Dog skal overskrive move(), men koden kompilerer ikke. Markér linjen med fejlen.',
      },
      code: 'class Animal {\n    public void move() {\n        System.out.println("Moving");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    private void move() {\n        System.out.println("Running");\n    }\n}',
      line: 9,
      explanation: {
        en: 'An override cannot reduce visibility. Changing public to private is invalid; the override must stay public or become wider, which is impossible here.',
        da: 'En overskrivning må ikke gøre synligheden mindre. At ændre public til private er ugyldigt; overskrivningen skal forblive public eller blive bredere, hvilket ikke er muligt her.',
      },
    }),

    // Polymorphism
    b.single({
      slug: 'runtime-selection',
      section: 'Polymorphism',
      prompt: {
        en: 'Animal declares makeSound() and Dog overrides it. What does this code do?',
        da: 'Animal erklærer makeSound(), og Dog overskriver den. Hvad gør denne kode?',
      },
      code: 'Animal animal = new Dog();\nanimal.makeSound();',
      options: [
        { en: 'Runs Dog’s implementation and prints Dog’s sound.', da: 'Kører Dog-klassens implementering og udskriver Dog-klassens lyd.' },
        { en: 'Runs Animal’s implementation, because the variable type is Animal.', da: 'Kører Animal-klassens implementering, fordi variablens type er Animal.' },
        { en: 'Does not compile, because the types differ.', da: 'Kompilerer ikke, fordi typerne er forskellige.' },
        { en: 'Throws a ClassCastException before the call.', da: 'Kaster en ClassCastException før kaldet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The reference type Animal allows the call, but the actual object is a Dog, so dynamic dispatch selects Dog’s overridden method at runtime.',
        da: 'Referencetypen Animal tillader kaldet, men det faktiske objekt er en Dog, så dynamisk dispatch vælger Dog-klassens overskrevne metode ved kørsel.',
      },
    }),
    b.output({
      slug: 'collection-polymorphism-output',
      section: 'Polymorphism',
      code: 'import java.util.ArrayList;\n\nclass Animal {\n    void makeSound() { System.out.println("..."); }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() { System.out.println("Woof"); }\n}\n\nclass Cat extends Animal {\n    @Override\n    void makeSound() { System.out.println("Meow"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Animal> animals = new ArrayList<>();\n        animals.add(new Dog());\n        animals.add(new Cat());\n        animals.add(new Dog());\n\n        for (Animal animal : animals) {\n            animal.makeSound();\n        }\n    }\n}',
      options: ['Woof\nMeow\nWoof', 'Woof\nMeow\nMeow', '...\n...\n...', 'Woof\nMeow'],
      answer: 0,
      explanation: {
        en: 'The list is declared with the superclass type Animal but holds Dog and Cat objects. Each iteration dispatches to the actual object’s override, so the two Dogs bark and the Cat meows.',
        da: 'Listen er erklæret med superklassetypen Animal, men indeholder Dog- og Cat-objekter. Hvert gennemløb dispatcher til det faktiske objekts overskrivning, så de to Dog-objekter giver deres lyd, og Cat-objektet miaver.',
      },
    }),
    b.single({
      slug: 'reference-limits-methods',
      section: 'Polymorphism',
      prompt: {
        en: 'Assume Animal and Dog are declared as shown, and the statements are inside a method. What happens when this code is compiled?',
        da: 'Antag, at Animal og Dog er erklæret som vist, og at sætningerne står inde i en metode. Hvad sker der, når denne kode kompileres?',
      },
      code: 'class Animal {\n    void makeSound() { }\n}\n\nclass Dog extends Animal {\n    void fetch() { }\n}\n\nAnimal animal = new Dog();\nanimal.fetch();',
      options: [
        { en: 'Compile error: fetch() is not declared in Animal.', da: 'Kompileringsfejl: fetch() er ikke erklæret i Animal.' },
        { en: 'It runs Dog’s fetch() through dynamic dispatch.', da: 'Den kører Dog-klassens fetch() via dynamisk dispatch.' },
        { en: 'It throws a ClassCastException at runtime.', da: 'Den kaster en ClassCastException ved kørsel.' },
        { en: 'It compiles and prints nothing, because Animal has no fetch().', da: 'Den kompilerer og udskriver intet, fordi Animal ikke har nogen fetch().' },
      ],
      answer: 0,
      explanation: {
        en: 'The reference type determines which methods are available at compile time. fetch() exists only in Dog, so an Animal reference cannot call it without a cast.',
        da: 'Referencetypen bestemmer, hvilke metoder der er tilgængelige ved kompilering. fetch() findes kun i Dog, så en Animal-reference kan ikke kalde den uden en typekonvertering.',
      },
    }),
    b.typed({
      slug: 'upcast-declaration',
      section: 'Polymorphism',
      prompt: {
        en: 'Write the statement that declares an Animal variable named pet referring to a new Cat object.',
        da: 'Skriv sætningen, der erklærer en Animal-variabel med navnet pet, som henviser til et nyt Cat-objekt.',
      },
      code: 'class Animal {\n    String name() { return "animal"; }\n}\n\nclass Cat extends Animal {\n    @Override\n    String name() { return "cat"; }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        {{answer}}\n        System.out.println(pet.name());\n    }\n}',
      expected: 'Animal pet = new Cat();',
      alternatives: ['Animal pet = (Animal) new Cat();'],
      codeCheck:
        'class Animal {\n    String name() { return "animal"; }\n}\n\nclass Cat extends Animal {\n    @Override\n    String name() { return "cat"; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        {{answer}}\n        if (!(pet instanceof Animal)) throw new AssertionError("not an Animal");\n        if (!(pet instanceof Cat)) throw new AssertionError("not a Cat");\n        if (!"cat".equals(pet.name())) throw new AssertionError("dynamic dispatch failed");\n    }\n}',
      explanation: {
        en: 'A Cat is an Animal, so the upcast is implicit and needs no cast. The variable type is Animal, while the object created is a Cat.',
        da: 'En Cat er en Animal, så opkonverteringen er implicit og kræver ingen typekonvertering. Variablens type er Animal, mens objektet, der oprettes, er en Cat.',
      },
    }),
    b.single({
      slug: 'parameter-polymorphism',
      section: 'Polymorphism',
      prompt: {
        en: 'A new subclass Bird is added after this method is written. What must change for makeAnimalSound(new Bird()) to work?',
        da: 'En ny subklasse Bird tilføjes, efter denne metode er skrevet. Hvad skal ændres, for at makeAnimalSound(new Bird()) virker?',
      },
      code: 'void makeAnimalSound(Animal animal) {\n    animal.makeSound();\n}',
      options: [
        { en: 'Nothing: Bird is an Animal, and its override is called automatically.', da: 'Intet: Bird er en Animal, og dens overskrivning kaldes automatisk.' },
        { en: 'A new overload of makeAnimalSound for Bird must be written.', da: 'Der skal skrives en ny overload af makeAnimalSound til Bird.' },
        { en: 'The parameter type must be changed to Object.', da: 'Parametertypen skal ændres til Object.' },
        { en: 'All existing calls must be updated to cast their arguments.', da: 'Alle eksisterende kald skal opdateres, så de konverterer deres argumenter.' },
      ],
      answer: 0,
      explanation: {
        en: 'A method that accepts the superclass type works with every subclass. Because the call is dispatched on the actual object, a new subclass needs no change to the method.',
        da: 'En metode, der tager imod superklassetypen, virker med enhver subklasse. Fordi kaldet dispatches ud fra det faktiske objekt, kræver en ny subklasse ingen ændring af metoden.',
      },
    }),
    b.annotate({
      slug: 'polymorphism-parts',
      section: 'Polymorphism',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'class Animal {\n    void makeSound() {\n        System.out.println("Animal sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println("Dog barks");\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Animal animal = new Dog();\n        animal.makeSound();\n    }\n}',
      targets: [
        { text: 'Animal animal', label: 'the declaration' },
        { text: 'new Dog()', label: 'the object creation' },
        { text: 'animal.makeSound()', label: 'the method call' },
      ],
      annotations: [
        { en: 'The reference type is Animal', da: 'Referencetypen er Animal' },
        { en: 'The actual object type is Dog', da: 'Den faktiske objekttype er Dog' },
        { en: 'Dog’s override runs at runtime', da: 'Dog-klassens overskrivning kører ved kørsel' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Animal animal gives the reference type, new Dog() creates the object, and the call is dispatched to Dog’s implementation because that is the object’s real type.',
        da: 'Animal animal angiver referencetypen, new Dog() opretter objektet, og kaldet sendes til Dog-klassens implementering, fordi det er objektets reelle type.',
      },
    }),

    // Casting and `instanceof`
    b.single({
      slug: 'invalid-cast',
      section: 'Casting and `instanceof`',
      prompt: {
        en: '`Dog` and `Cat` both extend `Animal` directly. What happens at runtime?',
        da: '`Dog` og `Cat` arver begge direkte fra `Animal`. Hvad sker der ved kørsel?',
      },
      code: 'Animal animal = new Cat();\nDog dog = (Dog) animal;',
      options: [
        { en: 'A ClassCastException is thrown, because the object is a Cat.', da: 'Der kastes en ClassCastException, fordi objektet er en Cat.' },
        { en: 'The cast succeeds and dog refers to a Cat.', da: 'Typekonverteringen lykkes, og dog henviser til en Cat.' },
        { en: 'A compile error, because Animal cannot be cast to Dog.', da: 'En kompileringsfejl, fordi Animal ikke kan konverteres til Dog.' },
        { en: 'The variable becomes null instead.', da: 'Variablen bliver null i stedet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The variable has type `Animal`, so the compiler allows the cast to its subtype `Dog`. At runtime the object is a `Cat`, so the cast throws `ClassCastException`.',
        da: 'Variablen har typen `Animal`, så compileren tillader et cast til undertypen `Dog`. Ved kørsel er objektet en `Cat`, så castet kaster en `ClassCastException`.',
      },
    }),
    b.output({
      slug: 'pattern-matching-output',
      section: 'Casting and `instanceof`',
      code: 'class Animal { }\n\nclass Dog extends Animal {\n    void fetch() { System.out.println("Fetching"); }\n}\n\nclass Cat extends Animal { }\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal[] animals = { new Dog(), new Cat(), new Dog() };\n        int count = 0;\n\n        for (Animal animal : animals) {\n            if (animal instanceof Dog dog) {\n                dog.fetch();\n                count++;\n            }\n        }\n\n        System.out.println(count);\n    }\n}',
      options: ['Fetching\nFetching\n2', 'Fetching\n1', 'Fetching\nFetching\nFetching\n3', 'Fetching\n2'],
      answer: 0,
      explanation: {
        en: 'instanceof Dog succeeds for the two Dog objects and fails for the Cat, so fetch() runs twice and count ends at 2. The pattern variable dog is already typed as Dog inside the branch.',
        da: 'instanceof Dog lykkes for de to Dog-objekter og fejler for Cat-objektet, så fetch() kører to gange, og count ender på 2. Mønstervariablen dog har allerede typen Dog inde i grenen.',
      },
    }),
    b.typed({
      slug: 'downcast-expression',
      section: 'Casting and `instanceof`',
      prompt: {
        en: 'Write the cast that lets downcast treat animal as a Dog.',
        da: 'Skriv den typekonvertering, der lader downcast behandle animal som en Dog.',
      },
      code: 'class Animal { }\n\nclass Dog extends Animal {\n    String bark() { return "woof"; }\n}\n\nclass Main {\n    static String downcast(Animal animal) {\n        Dog dog = {{answer}};\n        return dog.bark();\n    }\n}',
      expected: '(Dog) animal',
      alternatives: ['(Dog)animal', '((Dog) animal)'],
      codeCheck:
        'class Animal { }\n\nclass Dog extends Animal {\n    String bark() { return "woof"; }\n}\n\npublic class Main {\n    static String downcast(Animal animal) {\n        Dog dog = {{answer}};\n        return dog.bark();\n    }\n\n    public static void main(String[] args) {\n        if (!"woof".equals(downcast(new Dog()))) throw new AssertionError("cast failed");\n    }\n}',
      explanation: {
        en: 'A downcast writes the target type in parentheses before the reference. It is safe here because the caller passes a Dog; casting a Cat would throw a ClassCastException.',
        da: 'En nedkonvertering skriver måltypen i parenteser før referencen. Den er sikker her, fordi den kaldende kode sender en Dog; en Cat ville give en ClassCastException.',
      },
    }),
    b.single({
      slug: 'pattern-variable-meaning',
      section: 'Casting and `instanceof`',
      prompt: {
        en: 'What is dog in if (animal instanceof Dog dog) { dog.fetch(); }?',
        da: 'Hvad er dog i if (animal instanceof Dog dog) { dog.fetch(); }?',
      },
      options: [
        { en: 'A Dog-typed pattern variable that is available inside the branch.', da: 'En mønstervariabel af typen Dog, som er tilgængelig inde i grenen.' },
        { en: 'A new Dog object created by the type check.', da: 'Et nyt Dog-objekt, som typekontrollen opretter.' },
        { en: 'An Animal-typed variable that still needs a cast.', da: 'En variabel af typen Animal, som stadig skal konverteres.' },
        { en: 'A boolean that stores the result of the check.', da: 'En boolean, som gemmer resultatet af kontrollen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Pattern matching combines the instanceof check and the cast. The variable dog is only in scope where the compiler knows the check succeeded, and it already has type Dog.',
        da: 'Pattern matching kombinerer instanceof-kontrollen og typekonverteringen. Variablen dog er kun i scope, hvor compileren ved, at kontrollen lykkedes, og den har allerede typen Dog.',
      },
    }),
    b.single({
      slug: 'frequent-casting-design',
      section: 'Casting and `instanceof`',
      prompt: {
        en: 'A loop uses instanceof checks and casts for five different Animal subclasses. What does that usually suggest about the design?',
        da: 'En løkke bruger instanceof-kontroller og typekonverteringer til fem forskellige Animal-subklasser. Hvad tyder det normalt på om designet?',
      },
      options: [
        { en: 'The class design should be improved; prefer polymorphic methods over repeated casting.', da: 'Klassedesignet bør forbedres; foretræk polymorfe metoder frem for gentagen typekonvertering.' },
        { en: 'Casting is required in every well-designed hierarchy.', da: 'Typekonvertering er påkrævet i ethvert veldesignet hierarki.' },
        { en: 'instanceof should be removed because it never works with subclasses.', da: 'instanceof bør fjernes, fordi det aldrig virker med subklasser.' },
        { en: 'The superclass should be declared final.', da: 'Superklassen bør erklæres final.' },
      ],
      answer: 0,
      explanation: {
        en: 'Frequent downcasting can indicate that behaviour which belongs in the subclasses has leaked into the caller. A polymorphic method on Animal would remove the checks entirely.',
        da: 'Hyppig nedkonvertering kan tyde på, at adfærd, der hører i subklasserne, er lækket ud i den kaldende kode. En polymorf metode på Animal ville fjerne kontrollerne helt.',
      },
    }),

    // Abstract Classes
    b.single({
      slug: 'abstract-instantiation',
      section: 'Abstract Classes',
      prompt: {
        en: 'Assume Shape is declared as shown, and the second statement is inside a method. What happens when this code is compiled?',
        da: 'Antag, at Shape er erklæret som vist, og at den anden sætning står inde i en metode. Hvad sker der, når denne kode kompileres?',
      },
      code: 'abstract class Shape {\n    Shape(double x, double y) { }\n}\n\nShape shape = new Shape(0, 0);',
      options: [
        { en: 'Compile error: Shape is abstract and cannot be instantiated.', da: 'Kompileringsfejl: Shape er abstrakt og kan ikke instantieres.' },
        { en: 'It compiles and creates a Shape object.', da: 'Den kompilerer og opretter et Shape-objekt.' },
        { en: 'It compiles, because abstract classes may have constructors.', da: 'Den kompilerer, fordi abstrakte klasser må have konstruktører.' },
        { en: 'It compiles, but throws an exception as soon as the constructor runs.', da: 'Den kompilerer, men kaster en undtagelse, så snart konstruktøren kører.' },
      ],
      answer: 0,
      explanation: {
        en: 'An abstract class may have fields, constructors and concrete methods, but it can never be instantiated with new. Its constructor runs only as part of a subclass construction.',
        da: 'En abstrakt klasse må have felter, konstruktører og konkrete metoder, men den kan aldrig instantieres med new. Dens konstruktør kører kun som en del af en subklasses konstruktion.',
      },
    }),
    b.output({
      slug: 'abstract-areas-output',
      section: 'Abstract Classes',
      code: 'import java.util.ArrayList;\n\nabstract class Shape {\n    protected double x;\n    protected double y;\n\n    Shape(double x, double y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    abstract double getArea();\n}\nclass Rectangle extends Shape {\n    private double width;\n    private double height;\n\n    Rectangle(double x, double y, double width, double height) {\n        super(x, y);\n        this.width = width;\n        this.height = height;\n    }\n\n    @Override\n    double getArea() { return width * height; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Shape> shapes = new ArrayList<>();\n        shapes.add(new Rectangle(0, 0, 5, 3));\n        shapes.add(new Rectangle(0, 0, 4, 6));\n\n        for (Shape shape : shapes) {\n            System.out.println(shape.getArea());\n        }\n    }\n}',
      options: ['15.0\n24.0', '15\n24', '8.0\n10.0', '15.0'],
      answer: 0,
      explanation: {
        en: 'The loop uses the abstract Shape type, and each Rectangle’s override returns width times height. Both areas are doubles, so they print with .0.',
        da: 'Løkken bruger den abstrakte type Shape, og hver Rectangle-klasses overskrivning returnerer width gange height. Begge arealer er doubles, så de udskrives med .0.',
      },
    }),
    b.typed({
      slug: 'abstract-method-header',
      section: 'Abstract Classes',
      prompt: {
        en: 'Complete Shape with the abstract method getArea() that returns a double and has no body.',
        da: 'Fuldfør Shape med den abstrakte metode getArea(), der returnerer en double og ikke har nogen krop.',
      },
      code: 'abstract class Shape {\n    {{answer}}\n}\n\nclass Rectangle extends Shape {\n    @Override\n    public double getArea() {\n        return 6.0;\n    }\n}',
      expected: 'public abstract double getArea();',
      alternatives: ['abstract double getArea();', 'protected abstract double getArea();', 'abstract public double getArea();'],
      codeCheck:
        'abstract class Shape {\n    {{answer}}\n}\n\nclass Rectangle extends Shape {\n    @Override\n    public double getArea() {\n        return 6.0;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws NoSuchMethodException {\n        int modifiers = Shape.class.getDeclaredMethod("getArea").getModifiers();\n        if (!java.lang.reflect.Modifier.isAbstract(modifiers)) throw new AssertionError("method must be abstract");\n        Shape shape = new Rectangle();\n        if (shape.getArea() != 6.0) throw new AssertionError("area");\n    }\n}',
      explanation: {
        en: 'Declare `getArea()` with `abstract`, a `double` return type and a semicolon. Public, protected and package access all work here. `Rectangle` supplies the implementation.',
        da: 'Erklær `getArea()` med `abstract`, returtypen `double` og et semikolon. Public, protected og pakkeadgang virker alle her. `Rectangle` leverer implementeringen.',
      },
    }),
    b.single({
      slug: 'uml-abstract-marker',
      section: 'Abstract Classes',
      prompt: {
        en: 'A Mermaid class diagram uses the annotation `<<abstract>>`. What does it indicate?',
        da: 'Et Mermaid-klassediagram bruger markeringen `<<abstract>>`. Hvad betyder den?',
      },
      options: [
        { en: 'The class is abstract and cannot be instantiated directly.', da: 'Klassen er abstrakt og kan ikke instantieres direkte.' },
        { en: 'The class has no methods at all.', da: 'Klassen har slet ingen metoder.' },
        { en: 'The class is an interface that other classes implement.', da: 'Klassen er et interface, som andre klasser implementerer.' },
        { en: 'Every method in the class is static.', da: 'Enhver metode i klassen er static.' },
      ],
      answer: 0,
      explanation: {
        en: 'Mermaid uses `<<abstract>>` to mark an abstract class. The class can still have fields, constructors and concrete methods. Create an instance through a concrete subclass.',
        da: 'Mermaid markerer en abstrakt klasse med `<<abstract>>`. Klassen kan stadig have felter, konstruktører og konkrete metoder. Opret et objekt via en konkret subklasse.',
      },
    }),
    b.matrix({
      slug: 'abstract-vs-concrete',
      section: 'Abstract Classes',
      prompt: {
        en: 'Is each statement about abstract and concrete classes true or false?',
        da: 'Er hvert udsagn om abstrakte og konkrete klasser sandt eller falsk?',
      },
      rows: [
        [{ en: 'An abstract class may declare a constructor.', da: 'En abstrakt klasse må erklære en konstruktør.' }, 0],
        [{ en: 'An abstract class may contain a concrete method with a body.', da: 'En abstrakt klasse må indeholde en konkret metode med en krop.' }, 0],
        [{ en: 'A concrete subclass must implement every inherited abstract method.', da: 'En konkret subklasse skal implementere enhver arvet abstrakt metode.' }, 0],
        [{ en: 'An abstract subclass must implement every inherited abstract method immediately.', da: 'En abstrakt subklasse skal straks implementere enhver arvet abstrakt metode.' }, 1],
        [{ en: 'An abstract class can be used as the type of a variable.', da: 'En abstrakt klasse kan bruges som typen af en variabel.' }, 0],
      ],
      explanation: {
        en: 'Abstract classes can hold shared state and concrete behaviour, including constructors. Only a concrete subclass must finish the abstract methods; an abstract subclass may pass the obligation on.',
        da: 'Abstrakte klasser kan indeholde fælles tilstand og konkret adfærd, også konstruktører. Kun en konkret subklasse skal færdiggøre de abstrakte metoder; en abstrakt subklasse må give forpligtelsen videre.',
      },
    }),
    b.bug({
      slug: 'abstract-method-with-body',
      section: 'Abstract Classes',
      prompt: {
        en: 'This code does not compile. Mark the line with the bug.',
        da: 'Denne kode kompilerer ikke. Markér linjen med fejlen.',
      },
      code: 'abstract class Shape {\n    abstract double getArea() {\n        return 0;\n    }\n}',
      line: 2,
      explanation: {
        en: 'An abstract method has no implementation, so it must end with a semicolon. A method can be abstract or have a body, never both, so removing abstract (or the body) is the fix.',
        da: 'En abstrakt metode har ingen implementering, så den skal slutte med et semikolon. En metode kan være abstrakt eller have en krop, aldrig begge, så rettelsen er at fjerne abstract (eller kroppen).',
      },
    }),

    // Interfaces vs Abstract Classes
    b.single({
      slug: 'extends-implements-declaration',
      section: 'Interfaces vs Abstract Classes',
      prompt: {
        en: 'Which declaration is valid Java? Assume Shape is a class and Drawable is an interface.',
        da: 'Hvilken erklæring er gyldig Java? Antag, at Shape er en klasse, og at Drawable er et interface.',
      },
      options: [
        { en: 'class Circle extends Shape implements Drawable', da: 'class Circle extends Shape implements Drawable' },
        { en: 'class Circle extends Shape, Drawable', da: 'class Circle extends Shape, Drawable' },
        { en: 'class Circle implements Shape, Drawable', da: 'class Circle implements Shape, Drawable' },
        { en: 'class Circle extends Drawable implements Shape', da: 'class Circle extends Drawable implements Shape' },
      ],
      answer: 0,
      explanation: {
        en: 'A class extends at most one class and implements any number of interfaces. The comma form is invalid for extends, Shape is not an interface, and Drawable is not a class.',
        da: 'En klasse arver fra højst én klasse og implementerer et vilkårligt antal interfaces. Kommaformen er ugyldig for extends, Shape er ikke et interface, og Drawable er ikke en klasse.',
      },
    }),
    b.categorise({
      slug: 'abstract-or-interface',
      section: 'Interfaces vs Abstract Classes',
      prompt: {
        en: 'Sort each characteristic into the construct it describes.',
        da: 'Sortér hver egenskab efter det konstrukt, den beskriver.',
      },
      categories: [
        { en: 'Abstract class', da: 'Abstrakt klasse' },
        { en: 'Interface', da: 'Interface' },
      ],
      items: [
        [{ en: 'Can have fields that hold state', da: 'Kan have felter, der holder tilstand' }, 0],
        [{ en: 'Can have constructors', da: 'Kan have konstruktører' }, 0],
        [{ en: 'A class can implement several of them', da: 'En klasse kan implementere flere af dem' }, 1],
        [{ en: 'Describes a capability shared by unrelated classes', da: 'Beskriver en egenskab, som uafhængige klasser deler' }, 1],
        [{ en: 'Fits related subclasses that share state', da: 'Passer til beslægtede subklasser, der deler tilstand' }, 0],
        [{ en: 'A class uses the implements keyword for it', da: 'En klasse bruger nøgleordet implements til det' }, 1],
      ],
      explanation: {
        en: 'Abstract classes carry shared state and constructors for related subclasses. Interfaces describe a contract and can be implemented by many unrelated classes at once.',
        da: 'Abstrakte klasser bærer fælles tilstand og konstruktører for beslægtede subklasser. Interfaces beskriver en kontrakt og kan implementeres af mange uafhængige klasser på én gang.',
      },
    }),
    b.single({
      slug: 'unrelated-capability',
      section: 'Interfaces vs Abstract Classes',
      prompt: {
        en: 'Circle, Document and Button are unrelated classes, and all three must support draw(). Which design fits best?',
        da: 'Circle, Document og Button er uafhængige klasser, og alle tre skal understøtte draw(). Hvilket design passer bedst?',
      },
      options: [
        { en: 'An interface Drawable with draw(), implemented by all three.', da: 'Et interface Drawable med draw(), som alle tre implementerer.' },
        { en: 'An abstract Shape class that all three extend.', da: 'En abstrakt klasse Shape, som alle tre arver fra.' },
        { en: 'A concrete Drawable class that Circle extends.', da: 'En konkret klasse Drawable, som Circle arver fra.' },
        { en: 'A copy of draw() in each class with no shared type.', da: 'En kopi af draw() i hver klasse uden en fælles type.' },
      ],
      answer: 0,
      explanation: {
        en: 'An interface specifies a common capability across otherwise unrelated classes. Forcing a Document or a Button into a Shape hierarchy would be a false is-a relationship.',
        da: 'Et interface angiver en fælles egenskab på tværs af ellers uafhængige klasser. At tvinge en Document eller en Button ind i et Shape-hierarki ville være et falsk is-a-forhold.',
      },
    }),
    b.tokens({
      slug: 'implements-keyword',
      section: 'Interfaces vs Abstract Classes',
      prompt: {
        en: 'Complete the class so Circle promises to provide the Drawable operations.',
        da: 'Fuldfør klassen, så Circle lover at levere operationerne i interfacet Drawable.',
      },
      code: 'interface Drawable {\n    void draw();\n}\n\nclass Circle {{keyword}} Drawable {\n    @Override\n    public void draw() {\n        System.out.println("Drawing a circle");\n    }\n}',
      tokens: ['implements', 'extends', 'inherits', 'uses'],
      answers: { keyword: 0 },
      explanation: {
        en: 'A class uses implements for an interface and extends for a superclass. The keyword is what turns the interface into a promise the class must keep.',
        da: 'En klasse bruger implements til et interface og extends til en superklasse. Nøgleordet er det, der gør interfacet til et løfte, klassen skal holde.',
      },
    }),
    b.output({
      slug: 'interface-reference-output',
      section: 'Interfaces vs Abstract Classes',
      code: 'interface Drawable {\n    void draw();\n}\n\nclass Circle implements Drawable {\n    @Override\n    public void draw() {\n        System.out.println("Drawing a circle");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Drawable shape = new Circle();\n        shape.draw();\n    }\n}',
      options: ['Drawing a circle', 'Drawing a Circle', 'Circle', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Der udskrives intet' },
      answer: 0,
      explanation: {
        en: 'An interface can be used as a reference type just like a superclass. The Circle object is assigned to a Drawable variable, and the call reaches Circle’s implementation.',
        da: 'Et interface kan bruges som referencetype ligesom en superklasse. Circle-objektet tildeles en Drawable-variabel, og kaldet når Circle-klassens implementering.',
      },
    }),

    // Inheritance, Overriding and Polymorphism Together
    b.output({
      slug: 'reassignment-output',
      section: 'Inheritance, Overriding and Polymorphism Together',
      code: 'class Animal {\n    void makeSound() { System.out.println("Animal sound"); }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() { System.out.println("Dog barks"); }\n}\n\nclass Cat extends Animal {\n    @Override\n    void makeSound() { System.out.println("Cat meows"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal animal = new Dog();\n        animal.makeSound();\n\n        animal = new Cat();\n        animal.makeSound();\n\n        animal = new Animal();\n        animal.makeSound();\n    }\n}',
      options: [
        'Dog barks\nCat meows\nAnimal sound',
        'Dog barks\nDog barks\nDog barks',
        'Animal sound\nAnimal sound\nAnimal sound',
        'Dog barks\nCat meows\nCat meows',
      ],
      answer: 0,
      explanation: {
        en: 'The reference variable stays Animal the whole time, but the object it points to changes. Each call is dispatched to the current object’s override, and the plain Animal uses its own version.',
        da: 'Referencevariablen forbliver Animal hele tiden, men objektet, den peger på, skifter. Hvert kald sendes til det aktuelle objekts overskrivning, og den almindelige Animal bruger sin egen version.',
      },
    }),
    b.match({
      slug: 'three-roles',
      section: 'Inheritance, Overriding and Polymorphism Together',
      prompt: {
        en: 'Match each concept to what it contributes.',
        da: 'Match hvert begreb med dets bidrag.',
      },
      pairs: [
        [{ en: 'Inheritance', da: 'Arv' }, { en: 'Establishes the superclass–subclass relationship', da: 'Etablerer forholdet mellem superklasse og subklasse' }],
        [{ en: 'Overriding', da: 'Overskrivning' }, { en: 'Lets the subclass provide a different implementation', da: 'Lader subklassen levere en anden implementering' }],
        [
          { en: 'Polymorphism', da: 'Polymorfi' },
          { en: 'Lets a superclass reference run the subclass implementation at runtime', da: 'Lader en superklassereference køre subklassens implementering ved kørsel' },
        ],
      ],
      explanation: {
        en: 'Inheritance creates the type relationship, overriding replaces the behaviour, and polymorphism is what makes the replacement take effect through a superclass reference.',
        da: 'Arv skaber typerelationen, overskrivning erstatter adfærden, og polymorfi er det, der får erstatningen til at virke gennem en superklassereference.',
      },
    }),
    retire(b.single({
      slug: 'payroll-design',
      section: 'Inheritance, Overriding and Polymorphism Together',
      prompt: {
        en: 'Every Employee subclass calculates pay() in its own way. A payroll method must handle all employees, including subclasses added later. Which design fits best?',
        da: 'Enhver Employee-subklasse beregner pay() på sin egen måde. En lønkørselsmetode skal håndtere alle medarbejdere, også subklasser der tilføjes senere. Hvilket design passer bedst?',
      },
      options: [
        { en: 'Declare the parameter as Employee and call employee.pay() in a loop.', da: 'Erklær parameteren som Employee, og kald employee.pay() i en løkke.' },
        { en: 'Use an if/else chain with a cast for every known subclass.', da: 'Brug en if/else-kæde med en typekonvertering for hver kendt subklasse.' },
        { en: 'Write one overload of runPayroll for each subclass type.', da: 'Skriv én overload af runPayroll for hver subklassetype.' },
        { en: 'Accept ArrayList<Object> and use instanceof for every subclass.', da: 'Tag imod ArrayList<Object>, og brug instanceof for hver subklasse.' },
      ],
      answer: 0,
      explanation: {
        en: 'Depending on the general Employee type lets dynamic dispatch run each subclass’s pay() without the caller knowing the concrete types. New subclasses then work without changes to the payroll method.',
        da: 'Afhængighed af den generelle type Employee lader dynamisk dispatch køre hver subklasses pay(), uden at den kaldende kode kender de konkrete typer. Nye subklasser virker derefter uden ændringer i lønkørselsmetoden.',
      },
    })),
    b.single({
      slug: 'payroll-employee-iteration',
      section: 'Inheritance, Overriding and Polymorphism Together',
      prompt: {
        en: 'Each Employee subtype overrides pay(). Which design lets a single payroll method call pay() on every employee in a collection, including future subtypes?',
        da: 'Hver undertype af Employee tilsidesætter pay(). Hvilken løsning lader én lønmetode kalde pay() for hver medarbejder i en samling, også for fremtidige undertyper?',
      },
      options: [
        { en: 'Accept an Iterable<? extends Employee> and call pay() on each element.', da: 'Tag imod en Iterable<? extends Employee>, og kald pay() på hvert element.' },
        { en: 'Cast to each known subtype in an if/else chain.', da: 'Typekonvertér til hver kendt undertype i en if/else-kæde.' },
        { en: 'Overload the payroll method for each known subtype.', da: 'Lav en overload af lønmetoden for hver kendt undertype.' },
        { en: 'Accept an ArrayList<Object> and check every known subtype with instanceof.', da: 'Tag imod en ArrayList<Object>, og tjek hver kendt undertype med instanceof.' },
      ],
      answer: 0,
      explanation: {
        en: 'Every element is an Employee, so the payroll method can call pay() through the common type. Java dispatches to the implementation for the actual object.',
        da: 'Hvert element er en Employee, så lønmetoden kan kalde pay() gennem den fælles type. Java vælger implementeringen ud fra objektets faktiske type.',
      },
    }),
  ],
};
