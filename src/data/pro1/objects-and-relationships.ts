import { questionsFor, type TopicContent } from './questions';
import { umlExamples } from './uml-examples';

const objects = questionsFor('s10', '27 Objects', '28 UML (Unified Modeling Language)');
const moreObjects = questionsFor('s11', '27 Objects');
const relationships = questionsFor('s12', '28 UML (Unified Modeling Language)', '29 Relationships');
const relationshipTypes = questionsFor(
  's13',
  '29 Relationships',
  '28 UML (Unified Modeling Language)',
);
const inheritance = questionsFor('s14', '30 Inheritance', '31 Abstract Classes & Interfaces');

export const objectsAndRelationships: TopicContent[] = [
  {
    id: 's10',
    title: '10 · Objects',
    refresher:
      'A class declares fields, constructors and methods. Each object has its own instance fields. Use private to protect direct field access. this refers to the current object and distinguishes a field from a parameter with the same name.',
    refresherDa:
      'En klasse deklarerer felter, konstruktører og metoder. Hvert objekt har sine egne instansfelter. Brug private til at begrænse direkte adgang til felterne. this henviser til det aktuelle objekt og kan skelne et felt fra en parameter med samme navn.',
    mock: [
      objects.complete(
        'constructor',
        'Complete the constructor so each field receives the corresponding argument.',
        'class Pass {\n    private final int id;\n    private final String owner;\n\n    Pass(int id, String owner) {\n        {{idField}} = id;\n        {{ownerField}} = owner;\n    }\n}',
        ['owner', 'this.id', 'id', 'this.owner'],
        { idField: 2, ownerField: 4 },
        'The parameters shadow the fields. Qualifying the left sides with this assigns to the object’s fields.',
      ),
      objects.choice(
        'alias',
        'What value does a.value contain after this code runs?',
        ['0', '7', 'null', 'It depends on whether the fields are static'],
        2,
        'Both references point to the same Meter object. Changing its field through b is visible through a.',
        'class Meter { int value; }\nMeter a = new Meter();\nMeter b = a;\nb.value = 7;',
      ),
      objects.choice(
        'class-diagram',
        'Which Java method matches the operation in this UML class?',
        [
          'private int freeSeats()',
          'public void freeSeats(int seats)',
          'public int freeSeats()',
          'public int seats()',
        ],
        3,
        'A plus sign marks public visibility. freeSeats takes no parameters and its return type is int.',
        umlExamples.room,
      ),
    ],
    practice: [
      objects.choice(
        'encapsulation',
        'Which change lets the class enforce that capacity is always positive?',
        [
          'Make capacity a public field',
          'Store capacity in a public static field',
          'Validate capacity in the constructor and in any method that updates the private field',
          'Set capacity directly from main',
        ],
        3,
        'Private access keeps other classes from writing capacity directly. The class can then validate on every write.',
      ),
      objects.choice(
        'separate-instances',
        'What is printed?',
        ['false', 'true', 'null', 'The variables cannot refer to two instances'],
        1,
        'The two new expressions create independent instances. Setting a.active leaves b.active at its default false.',
        'class Lamp { boolean active; }\nLamp a = new Lamp();\nLamp b = new Lamp();\na.active = true;\nSystem.out.println(b.active);',
      ),
      objects.complete(
        'setter',
        'Store an incoming value that has already passed validation.',
        'private int level;\n\npublic void setLevel(int level) {\n    {{field}} = {{parameter}};\n}',
        ['level', 'this', 'this.level', 'setLevel'],
        { field: 3, parameter: 1 },
        'The reference this.level selects the field, and the unqualified level selects the parameter.',
      ),
    ],
  },
  {
    id: 's11',
    title: '11 · More objects',
    refresher:
      'Static members belong to the class. Constructor overloads use different parameter lists, and this(...) delegates to another constructor. Use equals to compare equal values when a class defines value equality. Equal objects must have equal hash codes.',
    refresherDa:
      'Statiske medlemmer tilhører klassen. Overloadede konstruktører har forskellige parameterlister, og this(...) kalder en anden konstruktør i klassen. Brug equals til at sammenligne objekter efter værdi, når klassen understøtter det. Objekter, der er ens ifølge equals, skal have samme hashkode.',
    mock: [
      moreObjects.choice(
        'static-counter',
        'What does Counter.created contain afterwards?',
        ['0', '1', '2', '3'],
        3,
        'Each constructor call increments the same class field. Reassigning b does not undo the second construction.',
        'class Counter {\n    static int created;\n    Counter() { created++; }\n}\nCounter a = new Counter();\nCounter b = new Counter();\nb = a;',
      ),
      moreObjects.complete(
        'constructor-chaining',
        'Have the no-argument constructor delegate to the int constructor with a default capacity of 8.',
        'class Shelf {\n    private final int capacity;\n\n    Shelf() {\n        {{delegate}}(8);\n    }\n\n    Shelf(int capacity) {\n        {{target}} = capacity;\n    }\n}',
        ['Shelf', 'this.capacity', 'super', 'this'],
        { delegate: 4, target: 2 },
        'this(8) calls the overloaded constructor. That constructor initializes the instance field.',
      ),
      moreObjects.matrix(
        'value-methods',
        'Mark each statement about common object methods.',
        [
          ['Object.toString() can be overridden to produce a readable description.', 'True'],
          ['When a.equals(b) is true, a.hashCode() and b.hashCode() must be equal.', 'True'],
          ['Two distinct objects must have different hash codes.', 'False'],
        ],
        'A class can define a string representation and value equality. Hash collisions between unequal objects are allowed.',
      ),
    ],
    practice: [
      moreObjects.choice(
        'overload',
        'Which method can be added alongside int total(int count) as an overload?',
        [
          'double total(int count)',
          'int total(int quantity)',
          'void total(int count)',
          'int total(int count, int price)',
        ],
        4,
        'Overload resolution depends on the parameter list. A changed return type or parameter name does not create a different signature.',
      ),
      moreObjects.choice(
        'instance-field',
        'Why does the following method fail to compile?',
        [
          'Static code needs an instance before it can read an instance field',
          'A final field is required for String',
          'A static method cannot return a value',
          'Private fields are invisible to every method',
        ],
        1,
        'A static call has no current object. It must read name through an explicit instance, or the method can be made an instance method.',
        'class Account {\n    private String name;\n    static String label() { return name; }\n}',
      ),
      moreObjects.choice(
        'printing',
        'If badge.toString() returns "VIP", what does System.out.println(badge) print?',
        ['Badge@<hash>', 'VIP', 'toString()', 'null'],
        2,
        'When printing a non-null object, println obtains its string representation using toString().',
      ),
    ],
  },
  {
    id: 's12',
    title: '12 · Relationships and multiplicity',
    refresher:
      'Read a multiplicity at the far end of a UML association to determine how many of those objects one object at the near end can have. 1 means exactly one, 0..1 means optional, and 0..* means any number. A field can model one link and a collection can model many.',
    refresherDa:
      'Læs multipliciteten i den modsatte ende af en UML-association for at se, hvor mange objekter ét objekt i den nære ende kan være knyttet til. 1 betyder præcis ét, 0..1 betyder højst ét, og 0..* betyder nul eller flere. Et felt kan repræsentere én forbindelse, og en samling kan repræsentere flere.',
    mock: [
      relationships.choice(
        'one-many',
        'What is the exact multiplicity of Library for one Book in this diagram?',
        [
          'It belongs to exactly one Library',
          'It belongs to zero or more libraries',
          'It belongs to at most one Library',
          'It stores exactly one other Book',
        ],
        1,
        'The 1 at the Library end says each Book is linked to exactly one Library. The 0..* at the Book end is read from a Library.',
        umlExamples.library,
      ),
      relationships.complete(
        'multiple',
        'Complete the field types so a team can store at most one leader and zero or more members.',
        'class Team {\n    private {{leader}} leader;\n    private final {{members}} members = new ArrayList<>();\n}',
        ['ArrayList<Member>', 'Member', 'ArrayList<Team>', 'int'],
        { leader: 2, members: 1 },
        'Use a single Member reference for the leader and a collection of Member references for the members.',
      ),
      relationships.choice(
        'optional',
        'Which statement follows from the diagram?',
        [
          'A member may have one locker or none',
          'A member must have one locker',
          'A member must have two lockers',
          'A member can have any number of lockers',
        ],
        1,
        'The 0..1 next to Locker is the number of lockers one member may have.',
        umlExamples.locker,
      ),
    ],
    practice: [
      relationships.choice(
        'many-both',
        'How many workshops may one participant attend?',
        ['Exactly one', 'At most one', 'Any number, including zero', 'Two or more'],
        3,
        'The multiplicity at Workshop is 0..*. Both directions allow multiple links in this diagram.',
        umlExamples.workshop,
      ),
      relationships.choice(
        'maintain-link',
        'Club has a list of members. Member also has a single club field. What should addMember update to establish the relationship in both directions?',
        [
          'Only the list in Club',
          'Only the club field in Member',
          'Neither field if both classes have equals',
          'The list in Club and the club field in Member',
        ],
        4,
        'Java does not synchronize inverse references automatically. A method establishing the link must keep both representations consistent.',
      ),
      relationships.matrix(
        'read-multiplicity',
        'Mark each statement about UML multiplicity.',
        [
          ['1..* permits zero links.', 'False'],
          ['0..1 permits exactly two links.', 'False'],
          ['2..4 permits three links.', 'True'],
        ],
        'The ends of a multiplicity range are inclusive. * leaves the upper bound open.',
      ),
    ],
  },
  {
    id: 's13',
    title: '13 · Relationship types',
    refresher:
      'A dependency is temporary use, such as a method parameter. An association is an ongoing link. Aggregation describes shared ownership of independent parts and uses a hollow diamond. Composition models exclusive ownership of parts and uses a filled diamond at the whole end.',
    refresherDa:
      'En afhængighed er midlertidig brug, fx via en metodeparameter. En association er en vedvarende forbindelse. Aggregering beskriver delt ejerskab af selvstændige dele og vises med en hul rombe. Komposition beskriver eksklusivt ejerskab og vises med en udfyldt rombe ved helheden.',
    mock: [
      relationshipTypes.categorise(
        'classify',
        'Classify each described design relationship.',
        ['Dependency', 'Association', 'Aggregation', 'Composition'],
        [
          ['A report formatter receives a Clock for one call and keeps no reference.', 1],
          [
            'A driver keeps a reference to a currently assigned vehicle, with neither treated as a part of the other.',
            2,
          ],
          [
            'A playlist groups tracks that also exist independently and can appear in other playlists.',
            3,
          ],
          [
            'An order owns line items created only within it. The items belong to that order for their entire lifetime.',
            4,
          ],
        ],
        'Distinguish temporary use, a lasting link, shared whole–part grouping, and exclusive whole–part ownership.',
      ),
      relationshipTypes.choice(
        'diamond',
        'What does the filled diamond mean in this model?',
        [
          'Page extends Notebook',
          'Notebook is the whole and owns its Page parts by composition',
          'Notebook uses Page only as a method parameter',
          'Page is the whole and owns Notebook by composition',
        ],
        2,
        'A filled diamond identifies composition and sits against the whole, which is Notebook here.',
        umlExamples.notebook,
      ),
      relationshipTypes.choice(
        'defensive-copy',
        'The getter returns new ArrayList<>(entries), and Entry objects are mutable. What can the caller still change via the returned list?',
        [
          'The original list structure',
          'Neither the original elements nor the original structure',
          'The state of an Entry shared by both lists',
          'The length of the original list simply by adding to the copy',
        ],
        3,
        'Copying the outer list makes a shallow copy. The lists are different objects but still hold references to the same Entry objects.',
      ),
    ],
    practice: [
      relationshipTypes.choice(
        'shared-parts',
        'What does the hollow diamond represent?',
        [
          'Composition with Speaker as the owner',
          'Inheritance from Event to Speaker',
          'Dependency from Speaker to Event',
          'Aggregation with Event as the whole',
        ],
        4,
        'A hollow diamond marks shared aggregation at the whole end. The speakers in this model can exist independently of the event.',
        umlExamples.event,
      ),
      relationshipTypes.choice(
        'temporary-use',
        'A method receives an Encoder, calls encode once, and saves no Encoder field. Which relationship does that use show?',
        ['Dependency', 'Composition', 'Aggregation', 'Inheritance'],
        1,
        'A method parameter used temporarily creates a dependency. It does not establish a persistent object link.',
      ),
      relationshipTypes.choice(
        'protect-parts',
        'A document should own mutable Section objects. Which getter design avoids leaking a mutable part reference?',
        [
          'Return the internal list',
          'Return an unmodifiable view of the internal list of mutable Section objects',
          'Return a new list of copies of the Section data',
          'Return the first Section directly',
        ],
        3,
        'To protect mutable parts, copy the part data as well as the collection or return immutable representations. A read-only list can still expose mutable objects.',
      ),
    ],
  },
  {
    id: 's14',
    title: '14 · Inheritance and polymorphism',
    refresher:
      'A subclass extends a superclass and can override inherited instance methods. The object’s runtime type selects the override. super calls accessible members of the superclass. Abstract classes can share state and implementation, and a class can implement multiple interfaces.',
    refresherDa:
      'En underklasse udvider en superklasse og kan overskrive nedarvede instansmetoder. Objektets type ved kørsel afgør, hvilken metode der kører. Med super kan du tilgå superklassens tilgængelige medlemmer. Abstrakte klasser kan dele tilstand og implementering, og en klasse kan implementere flere interfaces.',
    mock: [
      inheritance.choice(
        'dispatch',
        'Which value is printed?',
        ['base', 'The assignment fails to compile', 'basechild', 'child'],
        4,
        'The variable is declared as Badge but refers to a Gold object. Java dispatches the overridden instance method to Gold.',
        'class Badge { String label() { return "base"; } }\nclass Gold extends Badge {\n    @Override String label() { return "child"; }\n}\nBadge badge = new Gold();\nSystem.out.println(badge.label());',
      ),
      inheritance.complete(
        'base-constructor',
        'Pass name to the superclass constructor. Assume Asset has only Asset(String name).',
        'class Video {{relation}} Asset {\n    Video(String name) {\n        {{delegate}}(name);\n    }\n}',
        ['implements', 'this', 'extends', 'super'],
        { relation: 3, delegate: 4 },
        'A class inherits from another class using extends. super(name) invokes the superclass constructor.',
      ),
      inheritance.choice(
        'safe-downcast',
        'Suppose item is declared as Asset and Video extends Asset. Which test guarantees that item is non-null and can be cast to Video when the test is true?',
        [
          'item.getClass() == Asset.class',
          'item instanceof Asset',
          'item instanceof Video',
          'item != null',
        ],
        3,
        'instanceof Video is true for an instance of Video or a subclass of Video, and false for null.',
      ),
      inheritance.matrix(
        'abstract-interface',
        'Mark each statement about abstract classes and interfaces.',
        [
          ['An abstract class may declare a constructor.', 'True'],
          ['A class can extend two concrete classes directly.', 'False'],
          ['A class can implement two interfaces.', 'True'],
        ],
        'Abstract superclasses can initialize shared state. Java classes have at most one direct superclass but may implement multiple interfaces.',
      ),
    ],
    practice: [
      inheritance.choice(
        'arrow',
        'If the hollow triangle is at Shape, what does the UML generalisation line say?',
        [
          'Shape is a subclass of Circle',
          'Circle owns Shape by composition',
          'Circle is a subclass of Shape',
          'Circle temporarily depends on Shape',
        ],
        3,
        'The hollow triangle for generalisation points to the more general class, which is Shape.',
        umlExamples.shape,
      ),
      inheritance.choice(
        'super-call',
        'What does new WeekendFare().price() return?',
        ['2', '5', '7', 'It calls itself recursively'],
        3,
        'super.price() invokes Fare.price(), which returns 5. The override adds 2.',
        'class Fare { int price() { return 5; } }\nclass WeekendFare extends Fare {\n    @Override int price() { return super.price() + 2; }\n}',
      ),
      inheritance.choice(
        'override',
        'What does @Override help detect at compile time?',
        [
          'A subclass constructor calling super',
          'A method declaration that does not actually override or implement an inherited method',
          'Two equal objects returning identical hash codes',
          'A null passed to an inherited method',
        ],
        2,
        'The compiler checks that the annotated declaration corresponds to a method supplied by a superclass or interface.',
      ),
      inheritance.choice(
        'final',
        'Which declaration prevents other classes from extending Report?',
        [
          'abstract class Report {}',
          'public class Report {}',
          'final class Report {}',
          'class Report { private int total; }',
        ],
        3,
        'A final class cannot be subclassed. The private field only restricts access to the field.',
      ),
      inheritance.choice(
        'abstract-method',
        'What must a concrete subclass of Shape do if it inherits the abstract method double area()?',
        ['Call area() from its constructor', 'Provide an implementation of area()', 'Declare Shape as an interface', 'Make area() static'],
        2,
        'A concrete class must implement all inherited abstract methods that still lack an implementation.',
      ),
      inheritance.choice(
        'interface-reference',
        'Printable p refers to an Invoice. Printable declares void print(), while only Invoice declares int total(). Which call is valid through p as declared?',
        ['p.total()', 'Both calls are valid', 'p.print()', 'Neither call is valid'],
        3,
        'The declared reference type determines which methods a caller may invoke. The implementing object supplies the runtime implementation of print().',
      ),
    ],
  },
];
