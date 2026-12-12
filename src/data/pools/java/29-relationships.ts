import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.29-relationships';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s12', 'pro1.s13']);

export const pool: NotePool = {
  noteId,
  questions: [
    // One-to-One and One-to-Many
    b.single({
      slug: 'one-to-many-field',
      section: 'One-to-One and One-to-Many',
      topics: ['pro1.s12'],
      prompt: {
        en: 'A SoccerTeam must be able to reference any number of Player objects. Which field declaration models this one-to-many relationship?',
        da: 'Et SoccerTeam skal kunne referere til et vilkårligt antal Player-objekter. Hvilken feltdeklaration modellerer denne en-til-mange-relation?',
      },
      options: [
        { en: 'private ArrayList<Player> players;', da: 'private ArrayList<Player> players;' },
        { en: 'private Player players;', da: 'private Player players;' },
        { en: 'private ArrayList<SoccerTeam> players;', da: 'private ArrayList<SoccerTeam> players;' },
        { en: 'private String players;', da: 'private String players;' },
      ],
      answer: 0,
      explanation: {
        en: 'An ArrayList<Player> holds references to multiple players. A single Player field can reference at most one player per team, but it does not say how many teams may reference that player.',
        da: 'En ArrayList<Player> rummer referencer til flere spillere. Et enkelt Player-felt kan henvise til højst én spiller pr. hold, men siger ikke, hvor mange hold der må henvise til den samme spiller.',
      },
    }),
    b.output({
      slug: 'team-size',
      section: 'One-to-One and One-to-Many',
      topics: ['pro1.s12'],
      code: 'import java.util.ArrayList;\n\npublic class Main {\n    static class Player {\n        String name;\n\n        Player(String name) {\n            this.name = name;\n        }\n    }\n\n    static class SoccerTeam {\n        private ArrayList<Player> players = new ArrayList<>();\n\n        void addPlayer(Player player) {\n            players.add(player);\n        }\n\n        int size() {\n            return players.size();\n        }\n    }\n\n    public static void main(String[] args) {\n        SoccerTeam team = new SoccerTeam();\n        team.addPlayer(new Player("Alice"));\n        team.addPlayer(new Player("Bob"));\n        team.addPlayer(new Player("Alice"));\n        System.out.print(team.size());\n    }\n}',
      options: ['3', '2', '1', '0'],
      answer: 0,
      explanation: {
        en: 'Each addPlayer call appends one Player reference, so the list holds three objects. Two of them merely share the same name; they are still separate objects.',
        da: 'Hvert addPlayer-kald tilføjer én Player-reference, så listen rummer tre objekter. To af dem deler blot det samme navn; de er stadig separate objekter.',
      },
    }),
    b.multi({
      slug: 'one-one-facts',
      section: 'One-to-One and One-to-Many',
      topics: ['pro1.s12'],
      prompt: {
        en: 'In the Java examples, a field stores either a reference to one object or a list of references. Which statements describe these implementations? Select all that apply.',
        da: 'I Java-eksemplerne gemmer et felt enten en reference til ét objekt eller en liste af referencer. Hvilke udsagn beskriver disse måder at implementere relationerne på? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'In a one-to-one relationship, a field holds a single reference to one other object.',
          da: 'I en en-til-en-relation indeholder et felt en enkelt reference til ét andet objekt.',
        },
        {
          en: 'In Java, a one-to-many relationship is commonly implemented with an ArrayList.',
          da: 'I Java implementeres en en-til-mange-relation typisk med en ArrayList.',
        },
        {
          en: 'An ArrayList<Player> is a single collection object that holds references to several Player objects.',
          da: 'En ArrayList<Player> er ét samlingsobjekt, der holder referencer til flere Player-objekter.',
        },
        {
          en: 'A one-to-many relationship needs one separate field per related object.',
          da: 'En en-til-mange-relation kræver ét separat felt pr. relateret objekt.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'A single reference field can point to at most one object. That field alone does not enforce how many other objects can point back. An `ArrayList<Player>` can hold several player references in one field.',
        da: 'Et enkelt referencefelt kan henvise til højst ét objekt. Feltet bestemmer ikke i sig selv, hvor mange andre objekter der kan henvise tilbage. En `ArrayList<Player>` kan gemme referencer til flere spillere i ét felt.',
      },
    }),
    retire(b.single({
      slug: 'multiplicity-vs-type',
      section: 'One-to-One and One-to-Many',
      topics: ['pro1.s12'],
      prompt: {
        en: 'A Person references exactly one Address through an association. A House references many Rooms through a composition. What does this show?',
        da: 'En Person refererer til præcis én Address gennem en association. Et House refererer til mange Rooms gennem en komposition. Hvad viser det?',
      },
      options: [
        {
          en: 'Multiplicity (how many) and relationship type (how strongly connected) are separate concepts.',
          da: 'Multiplicitet (hvor mange) og relationstype (hvor stærkt forbundet) er to adskilte begreber.',
        },
        {
          en: 'A one-to-many relationship can only be a composition.',
          da: 'En en-til-mange-relation kan kun være en komposition.',
        },
        {
          en: 'A one-to-one relationship cannot be an aggregation.',
          da: 'En en-til-en-relation kan ikke være en aggregation.',
        },
        {
          en: 'Every one-to-one relationship is an association.',
          da: 'Hver en-til-en-relation er en association.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Both one-to-one and one-to-many can be associations, aggregations or compositions. The number of related objects does not fix the relationship type.',
        da: 'Både en-til-en og en-til-mange kan være associationer, aggregationer eller kompositioner. Antallet af relaterede objekter afgør ikke relationstypen.',
      },
    })),
    b.single({
      slug: 'multiplicity-vs-type-plain-association',
      section: 'One-to-One and One-to-Many',
      topics: ['pro1.s12'],
      prompt: {
        en: 'A Person references exactly one Address through a plain association. A House references many Rooms through a composition. What does this show about multiplicity and relationship type?',
        da: 'En Person refererer til præcis én Address gennem en almindelig association. Et House refererer til mange Rooms gennem en komposition. Hvad viser det om multiplicitet og relationstype?',
      },
      options: [
        {
          en: 'Multiplicity (how many) and relationship type (how strongly connected) are separate concepts.',
          da: 'Multiplicitet (hvor mange) og relationstype (hvor stærkt forbundet) er to adskilte begreber.',
        },
        {
          en: 'A one-to-many relationship can only be a composition.',
          da: 'En en-til-mange-relation kan kun være en komposition.',
        },
        {
          en: 'A one-to-one relationship cannot be an aggregation.',
          da: 'En en-til-en-relation kan ikke være en aggregation.',
        },
        {
          en: 'Every one-to-one relationship is a plain association.',
          da: 'Hver en-til-en-relation er en almindelig association.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Both one-to-one and one-to-many can be plain associations, aggregations or compositions. Aggregation and composition are specialised associations, so a plain association is only one of the kinds. The number of related objects does not fix the relationship type.',
        da: 'Både en-til-en og en-til-mange kan være almindelige associationer, aggregationer eller kompositioner. Aggregation og komposition er specialiseringer af association, så en almindelig association kun er én af slagsene. Antallet af relaterede objekter afgør ikke relationstypen.',
      },
    }),

    // Multiplicity in UML
    b.match({
      slug: 'multiplicity-notation',
      section: 'Multiplicity in UML',
      topics: ['pro1.s12'],
      prompt: {
        en: 'Match each UML multiplicity with its meaning.',
        da: 'Match hver UML-multiplicitet med dens betydning.',
      },
      pairs: [
        [{ en: '1', da: '1' }, { en: 'Exactly one', da: 'Præcis én' }],
        [{ en: '0..1', da: '0..1' }, { en: 'Zero or one', da: 'Nul eller én' }],
        [{ en: '*', da: '*' }, { en: 'Zero or more', da: 'Nul eller flere' }],
        [{ en: '1..*', da: '1..*' }, { en: 'One or more', da: 'Én eller flere' }],
        [{ en: '2..5', da: '2..5' }, { en: 'Between two and five', da: 'Mellem to og fem' }],
      ],
      explanation: {
        en: 'A single number means exactly that many; a range or * shows the permitted span, from zero or one up to any number.',
        da: 'Et tal alene betyder præcis det antal; et interval eller * viser det tilladte spænd, fra nul eller én op til vilkårligt mange.',
      },
    }),
    b.single({
      slug: 'customer-order-uml',
      section: 'Multiplicity in UML',
      topics: ['pro1.s12'],
      prompt: {
        en: 'What does this UML relationship say?',
        da: 'Hvad siger denne UML-relation?',
      },
      code: 'Customer "1" --> "0..*" Order : places',
      options: [
        {
          en: 'A customer can place zero or more orders, and each order belongs to exactly one customer.',
          da: 'En kunde kan afgive nul eller flere ordrer, og hver ordre hører til præcis én kunde.',
        },
        {
          en: 'A customer can place exactly one order.',
          da: 'En kunde kan afgive præcis én ordre.',
        },
        {
          en: 'Each order can belong to several customers.',
          da: 'Hver ordre kan høre til flere kunder.',
        },
        {
          en: 'Every customer must place at least one order.',
          da: 'Hver kunde skal afgive mindst én ordre.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The multiplicity at the Order end (0..*) counts the orders per customer; the 1 at the Customer end counts the customer per order.',
        da: 'Multipliciteten ved Order-enden (0..*) tæller ordrerne pr. kunde; 1’en ved Customer-enden tæller kunden pr. ordre.',
      },
    }),
    retire(b.single({
      slug: 'omitted-multiplicity',
      section: 'Multiplicity in UML',
      topics: ['pro1.s12'],
      prompt: {
        en: 'In a strict UML class diagram, a relationship end has no multiplicity written. What does that mean?',
        da: 'I et strengt UML-klassediagram er der ikke skrevet en multiplicitet ved et relationsende. Hvad betyder det?',
      },
      options: [
        {
          en: 'The multiplicity is unspecified; it does not automatically mean 1.',
          da: 'Multipliciteten er uspecificeret; det betyder ikke automatisk 1.',
        },
        {
          en: 'It means exactly one, as in simple one-to-one examples.',
          da: 'Det betyder præcis én, som i enkle en-til-en-eksempler.',
        },
        {
          en: 'It means zero or more.',
          da: 'Det betyder nul eller flere.',
        },
        {
          en: 'The diagram is invalid and cannot be drawn.',
          da: 'Diagrammet er ugyldigt og kan ikke tegnes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'In simple examples the 1 is often left out, but strictly speaking an omitted multiplicity is unspecified rather than automatically one.',
        da: 'I enkle eksempler udelades 1’en ofte, men strengt taget er en udeladt multiplicitet uspecificeret og ikke automatisk én.',
      },
    })),
    b.single({
      slug: 'omitted-multiplicity-no-basis',
      section: 'Multiplicity in UML',
      topics: ['pro1.s12'],
      prompt: {
        en: 'An association end in a UML class diagram shows no multiplicity label. What can you conclude about its multiplicity from the diagram alone?',
        da: 'Ved den ene ende af en association i et UML-klassediagram mangler en multiplicitetsetiket. Hvad kan du udlede om multipliciteten ud fra diagrammet alene?',
      },
      options: [
        {
          en: 'The diagram gives no basis to infer the multiplicity in the model; it is unspecified rather than automatically 1.',
          da: 'Diagrammet alene viser ikke, hvilken multiplicitet modellen angiver; den er uspecificeret og ikke automatisk 1.',
        },
        {
          en: 'It means exactly one, as in simple one-to-one examples.',
          da: 'Det betyder præcis én, som i enkle en-til-en-eksempler.',
        },
        {
          en: 'It means zero or more.',
          da: 'Det betyder nul eller flere.',
        },
        {
          en: 'The diagram is invalid and cannot be drawn.',
          da: 'Diagrammet er ugyldigt og kan ikke tegnes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A class diagram can hide an association end’s multiplicity even when the model specifies it. A missing label tells you only that the diagram does not show the value. The default of `1` applies when the model itself omits the bounds.',
        da: 'Et klassediagram kan skjule multipliciteten ved en associationsende, selv om modellen angiver den. En manglende etiket betyder kun, at diagrammet ikke viser værdien. Standardværdien `1` gælder, hvis selve modellen udelader grænserne.',
      },
    }),
    b.single({
      slug: 'opposite-end-count',
      section: 'Multiplicity in UML',
      topics: ['pro1.s12'],
      prompt: {
        en: 'In Customer "1" --> "0..*" Order : places, what does the multiplicity next to Order describe?',
        da: 'I Customer "1" --> "0..*" Order : places — hvad beskriver multipliciteten ved Order?',
      },
      options: [
        {
          en: 'How many Order instances can be associated with one Customer.',
          da: 'Hvor mange Order-objekter kan være forbundet med én Customer.',
        },
        {
          en: 'How many Customer instances can be associated with one Order.',
          da: 'Hvor mange Customer-objekter kan være forbundet med én Order.',
        },
        {
          en: 'How many fields the Order class has.',
          da: 'Hvor mange felter Order-klassen har.',
        },
        {
          en: 'How many orders exist in the whole system.',
          da: 'Hvor mange ordrer der findes i hele systemet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The multiplicity next to a class tells how many instances of that class can be linked to one instance at the opposite end.',
        da: 'Multipliciteten ved en klasse fortæller, hvor mange objekter af den klasse kan være forbundet med ét objekt i den modsatte ende.',
      },
    }),

    // The Four Relationship Types
    b.match({
      slug: 'relationship-meanings',
      section: 'The Four Relationship Types',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Match each relationship type with its meaning.',
        da: 'Match hver relationstype med dens betydning.',
      },
      pairs: [
        [
          { en: 'Dependency', da: 'Dependency' },
          {
            en: 'Temporarily uses another class to perform an operation',
            da: 'Bruger en anden klasse midlertidigt til at udføre en handling',
          },
        ],
        [
          { en: 'Association', da: 'Association' },
          {
            en: 'Maintains a lasting connection to another object',
            da: 'Vedligeholder en varig forbindelse til et andet objekt',
          },
        ],
        [
          { en: 'Aggregation', da: 'Aggregation' },
          {
            en: 'Whole-part relationship; the part can exist independently',
            da: 'Helhed-del-forhold; delen kan findes selvstændigt',
          },
        ],
        [
          { en: 'Composition', da: 'Composition' },
          {
            en: 'Strong whole-part ownership with a shared lifecycle',
            da: 'Stærkt helhed-del-ejerskab med fælles livscyklus',
          },
        ],
      ],
      explanation: {
        en: 'The four types differ in how lasting and how owning the connection is; aggregation and composition are specialised forms of association.',
        da: 'De fire typer adskiller sig i, hvor varig og ejendomsrettet forbindelsen er; aggregation og komposition er specialiseringer af association.',
      },
    }),
    b.matrix({
      slug: 'four-types-tf',
      section: 'The Four Relationship Types',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Is each statement about the four relationship types true or false?',
        da: 'Er hvert udsagn om de fire relationstyper sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Aggregation and composition are specialised forms of association.',
            da: 'Aggregation og komposition er specialiseringer af association.',
          },
          0,
        ],
        [
          {
            en: 'The diamond of an aggregation or composition is placed at the whole/owner end.',
            da: 'Diamanten i en aggregation eller komposition placeres ved helhedens/ejerens ende.',
          },
          0,
        ],
        [
          {
            en: 'UML defines the four types as a formally ordered strength scale.',
            da: 'UML definerer de fire typer som en formelt ordnet styrkeskala.',
          },
          1,
        ],
        [
          {
            en: 'In an association, neither object necessarily owns the other.',
            da: 'I en association ejer ingen af objekterne nødvendigvis det andet.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Aggregation and composition add a whole-part meaning to an association, and their diamond sits at the whole end. "Increasing strength" is a learning aid, not a formal UML scale.',
        da: 'Aggregation og komposition tilføjer en helhed-del-betydning til en association, og deres diamant sidder ved helhedsenden. "Stigende styrke" er en huskeregel, ikke en formel UML-skala.',
      },
    }),
    b.single({
      slug: 'strongest-ownership',
      section: 'The Four Relationship Types',
      topics: ['pro1.s13'],
      prompt: {
        en: 'You want the diagram to say that a House owns its Rooms completely and controls their lifecycle. Which relationship and notation?',
        da: 'Du vil have diagrammet til at sige, at et House ejer sine Rooms fuldt ud og styrer deres livscyklus. Hvilken relation og notation?',
      },
      options: [
        {
          en: 'Composition, drawn with a filled diamond at the House end.',
          da: 'Komposition, tegnet med en udfyldt diamant ved House-enden.',
        },
        {
          en: 'Aggregation, drawn with a hollow diamond at the Room end.',
          da: 'Aggregation, tegnet med en hul diamant ved Room-enden.',
        },
        {
          en: 'Association, drawn with a plain solid line.',
          da: 'Association, tegnet med en almindelig heltrukket linje.',
        },
        {
          en: 'Dependency, drawn with a dashed arrow.',
          da: 'Dependency, tegnet med en stiplet pil.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Full ownership and a controlled lifecycle call for composition with the filled diamond at the whole end — here the House.',
        da: 'Fuldt ejerskab og kontrolleret livscyklus kræver komposition med den udfyldte diamant ved helhedsenden — her House.',
      },
    }),

    // Dependency
    b.multi({
      slug: 'dependency-causes',
      section: 'Dependency',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Class A has no field of type B. In which situations does A still depend on B? Select all that apply.',
        da: 'Klasse A har intet felt af typen B. I hvilke situationer afhænger A alligevel af B? Vælg alle, der passer.',
      },
      options: [
        { en: 'B appears as a method parameter.', da: 'B optræder som metodeparameter.' },
        { en: 'A declares a local variable of type B.', da: 'A erklærer en lokal variabel af typen B.' },
        { en: 'A calls a static method on B.', da: 'A kalder en statisk metode på B.' },
        { en: 'A stores a reference to B in a field for later use.', da: 'A gemmer en reference til B i et felt til senere brug.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Parameters, local variables, new objects, returned objects and static calls create dependencies. Storing the object in a field makes the connection lasting: an association.',
        da: 'Parametre, lokale variabler, nye objekter, returnerede objekter og statiske kald skaber afhængigheder. Gemmes objektet i et felt, bliver forbindelsen varig: en association.',
      },
    }),
    b.single({
      slug: 'calculator-dependency',
      section: 'Dependency',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Why is this a dependency rather than an association?',
        da: 'Hvorfor er dette en afhængighed frem for en association?',
      },
      code: 'public class Calculator {\n    public double calculateArea(Rectangle rectangle) {\n        return rectangle.getWidth() * rectangle.getHeight();\n    }\n}',
      options: [
        {
          en: 'The Rectangle arrives as a parameter, and Calculator keeps no reference once the method ends.',
          da: 'Rectangle kommer som parameter, og Calculator gemmer ingen reference, når metoden slutter.',
        },
        {
          en: 'Calculator owns the Rectangle for the object’s whole lifetime.',
          da: 'Calculator ejer Rectangle gennem hele objektets levetid.',
        },
        {
          en: 'The Rectangle is created inside Calculator with new.',
          da: 'Rectangle oprettes inde i Calculator med new.',
        },
        {
          en: 'The relationship is bidirectional.',
          da: 'Relationen er tovejs.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A simple dependency is temporary use: the object is passed in and not stored. Once calculateArea finishes, Calculator no longer holds it.',
        da: 'En enkel afhængighed er midlertidig brug: objektet sendes med og gemmes ikke. Når calculateArea er færdig, holder Calculator det ikke længere.',
      },
    }),
    b.single({
      slug: 'static-call-dependency',
      section: 'Dependency',
      topics: ['pro1.s13'],
      prompt: {
        en: 'What relationship does the calling code have with EmailValidator?',
        da: 'Hvilken relation har den kaldende kode til EmailValidator?',
      },
      code: 'String email = "test@example.com";\n\nboolean valid = EmailValidator.isValidEmail(email);',
      options: [
        {
          en: 'A dependency: the code uses the static method, and no EmailValidator object is created or stored.',
          da: 'En afhængighed: koden bruger den statiske metode, og der oprettes eller gemmes intet EmailValidator-objekt.',
        },
        {
          en: 'An association: the code must keep an EmailValidator field.',
          da: 'En association: koden skal have et EmailValidator-felt.',
        },
        {
          en: 'A composition: EmailValidator is created inside the calling class.',
          da: 'En komposition: EmailValidator oprettes inde i den kaldende klasse.',
        },
        {
          en: 'No relationship at all, because nothing is stored.',
          da: 'Ingen relation overhovedet, fordi intet gemmes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Calling a static method on another class is one of the typical dependency causes; no object of the class needs to exist. A dependency does not require a stored reference.',
        da: 'At kalde en statisk metode på en anden klasse er en af de typiske årsager til afhængighed; der behøves ikke noget objekt af klassen. En afhængighed kræver ingen gemt reference.',
      },
    }),
    retire(b.annotate({
      slug: 'order-service-parts',
      section: 'Dependency',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'public class OrderService {\n    private DiscountPolicy policy;\n\n    public double priceFor(Order order) {\n        TaxTable tax = new TaxTable();\n        return order.total() + tax.on(order) - policy.discountFor(order);\n    }\n}',
      targets: [
        { text: 'private DiscountPolicy policy', label: 'the field' },
        { text: 'Order order', label: 'the parameter' },
        { text: 'TaxTable tax = new TaxTable()', label: 'the local variable' },
      ],
      annotations: [
        {
          en: 'Stored in a field: a lasting connection (association), not a simple dependency',
          da: 'Gemt i et felt: en varig forbindelse (association), ikke en enkel afhængighed',
        },
        {
          en: 'Used temporarily while the method runs: a dependency',
          da: 'Brugt midlertidigt, mens metoden kører: en afhængighed',
        },
      ],
      answers: [0, 1, 1],
      explanation: {
        en: 'The field keeps a lasting connection, so it is an association. The parameter and the local variable are only used while the method runs: dependencies.',
        da: 'Feltet gemmer en varig forbindelse og er derfor en association. Parameteren og den lokale variabel bruges kun, mens metoden kører: afhængigheder.',
      },
    })),
    b.annotate({
      slug: 'order-service-parts-distinct-roles',
      section: 'Dependency',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Match each marked part of the code with how it uses another class.',
        da: 'Match hver markeret del af koden med, hvordan den bruger en anden klasse.',
      },
      code: 'public class OrderService {\n    private DiscountPolicy policy;\n\n    public double priceFor(Order order) {\n        TaxTable tax = new TaxTable();\n        return order.total() + tax.on(order) - policy.discountFor(order);\n    }\n}',
      targets: [
        { text: 'private DiscountPolicy policy', label: 'the field' },
        { text: 'Order order', label: 'the parameter' },
        { text: 'TaxTable tax = new TaxTable()', label: 'the local variable' },
      ],
      annotations: [
        {
          en: 'Keeps an object reference in a field (association)',
          da: 'Gemmer en reference til et objekt i et felt (association)',
        },
        {
          en: 'Receives an object as a method argument (dependency)',
          da: 'Modtager et objekt som argument til metoden (afhængighed)',
        },
        {
          en: 'Creates an object and keeps its reference in a local variable (dependency)',
          da: 'Opretter et objekt og gemmer referencen i en lokal variabel (afhængighed)',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '`policy` is an instance field that can hold a reference to a `DiscountPolicy`. That models an association. `Order` is used through a method parameter and `TaxTable` is created in the method. Both are dependencies.',
        da: '`policy` er et instansfelt, der kan gemme en reference til en `DiscountPolicy`. Det modellerer en association. `Order` bruges via en metodeparameter, og `TaxTable` oprettes i metoden. Begge er afhængigheder.',
      },
    }),

    // Association
    b.single({
      slug: 'shared-address',
      section: 'Association',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Both people receive the same Address object. What is true?',
        da: 'Begge personer får samme Address-objekt. Hvad er sandt?',
      },
      code: 'Address home = new Address("Main Street", "Copenhagen");\n\nPerson alice = new Person("Alice", home);\nPerson bob = new Person("Bob", home);',
      options: [
        {
          en: 'alice and bob reference the same Address object; an association does not imply exclusive ownership.',
          da: 'alice og bob refererer til samme Address-objekt; en association indebærer ikke eksklusivt ejerskab.',
        },
        {
          en: 'Java copies home, so each person gets a separate Address object.',
          da: 'Java kopierer home, så hver person får sit eget Address-objekt.',
        },
        {
          en: 'This is a compile error; an Address can only belong to one Person.',
          da: 'Det er en kompileringsfejl; en Address kan kun tilhøre én Person.',
        },
        {
          en: 'bob’s field holds a copy of home’s data.',
          da: 'bobs felt indeholder en kopi af homes data.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Both fields store the same reference. Sharing is allowed because an association only records a connection, not ownership.',
        da: 'Begge felter gemmer samme reference. Deling er tilladt, fordi en association kun registrerer en forbindelse, ikke et ejerskab.',
      },
    }),
    b.output({
      slug: 'two-teams-one-player',
      section: 'Association',
      topics: ['pro1.s13'],
      code: 'import java.util.ArrayList;\n\npublic class Main {\n    static class Player {\n        private String name;\n\n        Player(String name) {\n            this.name = name;\n        }\n\n        String getName() {\n            return name;\n        }\n    }\n\n    static class SoccerTeam {\n        private ArrayList<Player> players = new ArrayList<>();\n\n        void addPlayer(Player player) {\n            players.add(player);\n        }\n\n        void printNames() {\n            for (Player player : players) {\n                System.out.println(player.getName());\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        Player alice = new Player("Alice");\n\n        SoccerTeam local = new SoccerTeam();\n        SoccerTeam national = new SoccerTeam();\n\n        local.addPlayer(alice);\n        national.addPlayer(alice);\n\n        local.printNames();\n        national.printNames();\n    }\n}',
      options: ['Alice\nAlice', 'Alice', 'Alice\nnull', 'null\nnull'],
      answer: 0,
      explanation: {
        en: 'Both teams’ lists hold a reference to the same Player object, so each printNames() call prints Alice once: two lines in total.',
        da: 'Begge holds lister indeholder en reference til samme Player-objekt, så hvert printNames()-kald udskriver Alice én gang: to linjer i alt.',
      },
    }),
    b.single({
      slug: 'one-way-association',
      section: 'Association',
      topics: ['pro1.s13'],
      prompt: {
        en: 'A `Person` has the field `private Address address;`. The `Address` class has no reference back to `Person`. What is this association called?',
        da: 'En `Person` har feltet `private Address address;`. `Address` har ingen reference tilbage til `Person`. Hvad kaldes denne association?',
      },
      options: [
        {
          en: 'Unidirectional: only one object references the other.',
          da: 'Envejs: kun det ene objekt refererer til det andet.',
        },
        {
          en: 'Bidirectional: both objects reference each other.',
          da: 'Tovejs: begge objekter refererer til hinanden.',
        },
        {
          en: 'A composition, because the Address cannot exist alone.',
          da: 'En komposition, fordi Address ikke kan findes alene.',
        },
        {
          en: 'A dependency, because nothing is stored.',
          da: 'En afhængighed, fordi intet gemmes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'One object references the other without a reference back: a unidirectional association. The stored field also makes it more than a temporary dependency.',
        da: 'Det ene objekt refererer til det andet uden reference tilbage: en envejs-association. Det gemte felt gør den desuden til mere end en midlertidig afhængighed.',
      },
    }),
    b.single({
      slug: 'connection-not-ownership',
      section: 'Association',
      topics: ['pro1.s13'],
      prompt: {
        en: 'A student writes: "Person has an Address field, so the Person owns the Address, and no other Person may use that Address." What is wrong with that claim?',
        da: 'En studerende skriver: "Person har et Address-felt, så ejer Person Address, og ingen anden Person må bruge den Address." Hvad er der galt med påstanden?',
      },
      options: [
        {
          en: 'An association records a connection between objects; it does not imply exclusive ownership.',
          da: 'En association registrerer en forbindelse mellem objekter; den indebærer ikke eksklusivt ejerskab.',
        },
        {
          en: 'Nothing: every field reference gives exclusive ownership.',
          da: 'Intet: enhver feltreference giver eksklusivt ejerskab.',
        },
        {
          en: 'Associations only count when they are bidirectional.',
          da: 'Associationer tæller kun, når de er tovejs.',
        },
        {
          en: 'Java forbids two objects from referencing the same object.',
          da: 'Java forbyder, at to objekter refererer til samme objekt.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The field only means the Person knows its Address. Several objects may reference the same object; ownership is a separate design decision.',
        da: 'Feltet betyder kun, at Person kender sin Address. Flere objekter må gerne referere til samme objekt; ejerskab er en separat designbeslutning.',
      },
    }),
    b.typed({
      slug: 'change-address',
      section: 'Association',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Complete changeAddress so the Person keeps a reference to the new address.',
        da: 'Udfyld changeAddress, så Person gemmer en reference til den nye adresse.',
      },
      code: 'public void changeAddress(Address newAddress) {\n{{answer}}\n}',
      expected: 'this.address = newAddress;',
      alternatives: ['address = newAddress;'],
      codeCheck:
        'class Address {\n    private String street;\n    private String city;\n\n    Address(String street, String city) {\n        this.street = street;\n        this.city = city;\n    }\n\n    String getFullAddress() {\n        return street + ", " + city;\n    }\n}\n\nclass Person {\n    private String name;\n    private Address address;\n\n    Person(String name, Address address) {\n        this.name = name;\n        this.address = address;\n    }\n\n    public void changeAddress(Address newAddress) {\n        {{answer}}\n    }\n\n    String current() {\n        return address.getFullAddress();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Person alice = new Person("Alice", new Address("Main Street", "Copenhagen"));\n        if (!"Main Street, Copenhagen".equals(alice.current())) throw new AssertionError("start address");\n        alice.changeAddress(new Address("Lake Road", "Aarhus"));\n        if (!"Lake Road, Aarhus".equals(alice.current())) throw new AssertionError("address not changed");\n        alice.changeAddress(new Address("Hill Road", "Odense"));\n        if (!"Hill Road, Odense".equals(alice.current())) throw new AssertionError("address changed again");\n    }\n}',
      explanation: {
        en: 'The field must be reassigned so the Person maintains its connection to the new object. That lasting field reference is what makes it an association.',
        da: 'Feltet skal tildeles en ny værdi, så Person vedligeholder sin forbindelse til det nye objekt. Den varige feltreference er det, der gør det til en association.',
      },
    }),

    // Aggregation
    b.single({
      slug: 'engine-removable',
      section: 'Aggregation',
      topics: ['pro1.s13'],
      prompt: {
        en: 'The engine can be removed and installed in another car. Why is Car–Engine modelled as aggregation and not composition?',
        da: 'Motoren kan tages ud og monteres i en anden bil. Hvorfor modelleres Car–Engine som aggregation og ikke komposition?',
      },
      code: 'Engine engine = new Engine("V8", 400);\n\nCar car = new Car();\ncar.installEngine(engine);\n\nEngine removed = car.removeEngine();',
      options: [
        {
          en: 'The Engine can exist independently of the Car, so it is a part, not an owned piece.',
          da: 'Engine kan findes selvstændigt uafhængigt af Car, så det er en del, ikke et ejet stykke.',
        },
        {
          en: 'Because the Engine is stored in an ArrayList.',
          da: 'Fordi Engine gemmes i en ArrayList.',
        },
        {
          en: 'Because the Car copies the engine on every access.',
          da: 'Fordi Car kopierer motoren ved hver adgang.',
        },
        {
          en: 'Because the engine is destroyed when the car is scrapped.',
          da: 'Fordi motoren ødelægges, når bilen skrottes.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Aggregation is a whole-part relationship where the part exists independently: the removed engine still exists and fits another car. If the engine died with the car, it would be composition.',
        da: 'Aggregation er et helhed-del-forhold, hvor delen findes selvstændigt: den udtagne motor findes stadig og passer i en anden bil. Døde motoren med bilen, ville det være komposition.',
      },
    }),
    b.output({
      slug: 'library-transfer',
      section: 'Aggregation',
      topics: ['pro1.s13'],
      code: 'import java.util.ArrayList;\n\npublic class Main {\n    static class Book {\n        private String title;\n        private String isbn;\n\n        Book(String title, String isbn) {\n            this.title = title;\n            this.isbn = isbn;\n        }\n\n        String getIsbn() {\n            return isbn;\n        }\n\n        String getTitle() {\n            return title;\n        }\n    }\n\n    static class Library {\n        private ArrayList<Book> books = new ArrayList<>();\n\n        void addBook(Book book) {\n            books.add(book);\n        }\n\n        Book removeBook(String isbn) {\n            for (int i = 0; i < books.size(); i++) {\n                Book book = books.get(i);\n                if (book.getIsbn().equals(isbn)) {\n                    return books.remove(i);\n                }\n            }\n            return null;\n        }\n\n        int bookCount() {\n            return books.size();\n        }\n    }\n\n    public static void main(String[] args) {\n        Library downtown = new Library();\n        Library campus = new Library();\n\n        downtown.addBook(new Book("Dune", "978-0441172719"));\n\n        Book transferred = downtown.removeBook("978-0441172719");\n        if (transferred != null) {\n            campus.addBook(transferred);\n        }\n\n        System.out.println(transferred.getTitle());\n        System.out.println(downtown.bookCount());\n        System.out.println(campus.bookCount());\n    }\n}',
      options: ['Dune\n0\n1', 'Dune\n1\n0', 'Dune\n1\n1', 'null\n0\n1'],
      answer: 0,
      explanation: {
        en: 'removeBook takes the book out of downtown’s list and returns it, so downtown has 0 books and campus has 1. The same Book object moved between the two lists.',
        da: 'removeBook tager bogen ud af downtowns liste og returnerer den, så downtown har 0 bøger og campus har 1. Det samme Book-objekt blev flyttet mellem de to lister.',
      },
    }),
    b.bug({
      slug: 'install-engine-bug',
      section: 'Aggregation',
      topics: ['pro1.s13'],
      prompt: {
        en: 'installEngine should refuse a second engine while one is already fitted, and otherwise store the new engine. Mark the line with the bug.',
        da: 'installEngine skal nægte at montere en anden motor, mens der allerede sidder en, og ellers gemme den nye motor. Markér linjen med fejlen.',
      },
      code: 'public void installEngine(Engine newEngine) {\n    if (this.engine != null) {\n        throw new IllegalStateException("Engine already installed");\n    }\n    this.engine = engine;\n}',
      line: 5,
      explanation: {
        en: 'Line 5 assigns the field to itself: `engine` already means `this.engine`. To store the new engine, write `this.engine = newEngine;`.',
        da: 'Linje 5 tildeler feltet til sig selv: `engine` betyder allerede `this.engine`. Skriv `this.engine = newEngine;` for at gemme den nye motor.',
      },
    }),
    b.single({
      slug: 'assoc-vs-agg-identical',
      section: 'Aggregation',
      topics: ['pro1.s13'],
      prompt: {
        en: 'A Teacher–Course association and a Library–Book aggregation can both be written with ordinary fields and lists. What distinguishes the two in the design?',
        da: 'En Teacher–Course-association og en Library–Book-aggregation kan begge skrives med almindelige felter og lister. Hvad adskiller de to i designet?',
      },
      options: [
        {
          en: 'The intended meaning: aggregation adds a whole-part relationship, the library contains the books.',
          da: 'Den tænkte betydning: aggregation tilføjer et helhed-del-forhold — biblioteket indeholder bøgerne.',
        },
        {
          en: 'Aggregation needs a special Java keyword.',
          da: 'Aggregation kræver et særligt Java-nøgleord.',
        },
        {
          en: 'Aggregation fields must be public; association fields private.',
          da: 'Aggregationsfelter skal være public; associationsfelter private.',
        },
        {
          en: 'Association always uses a single field; aggregation always uses a list.',
          da: 'Association bruger altid ét enkelt felt; aggregation altid en liste.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The Java implementations can look almost identical; the difference is the intended whole-part meaning, which the UML notation communicates.',
        da: 'Java-implementeringerne kan se næsten ens ud; forskellen er den tænkte helhed-del-betydning, som UML-notationen udtrykker.',
      },
    }),

    // Composition
    b.single({
      slug: 'getter-returns-copy',
      section: 'Composition',
      topics: ['pro1.s13'],
      prompt: {
        en: 'The house creates its living room internally. Why does getLivingRoom() return a new Room instead of the field?',
        da: 'Huset opretter sin stue internt. Hvorfor returnerer getLivingRoom() et nyt Room i stedet for feltet?',
      },
      code: 'public class House {\n    private Room livingRoom;\n\n    public House() {\n        livingRoom = new Room("Living Room", 30.0);\n    }\n\n    public Room getLivingRoom() {\n        return new Room(livingRoom);\n    }\n}',
      options: [
        {
          en: 'So outside code cannot modify or replace the room the house owns.',
          da: 'Så kode udefra ikke kan ændre eller udskifte det rum, huset ejer.',
        },
        {
          en: 'To avoid creating objects; the method reuses a single copy.',
          da: 'For at undgå at oprette objekter; metoden genbruger én kopi.',
        },
        {
          en: 'Because Java forbids returning a private field.',
          da: 'Fordi Java forbyder at returnere et privat felt.',
        },
        {
          en: 'Because the field is empty after the constructor.',
          da: 'Fordi feltet er tomt efter konstruktøren.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The getter hands out a copy, so the actual owned Room stays under the house’s control: encapsulation that supports the composition.',
        da: 'Getteren udleverer en kopi, så det ejede Room forbliver under husets kontrol: indkapsling, der understøtter kompositionen.',
      },
    }),
    b.single({
      slug: 'add-room-overloading',
      section: 'Composition',
      topics: ['pro1.s13'],
      prompt: {
        en: 'The House class has these two methods. Which Java concept do they illustrate?',
        da: 'House-klassen har disse to metoder. Hvilket Java-begreb illustrerer de?',
      },
      code: 'public void addRoom(String roomType, double area) {\n    rooms.add(new Room(roomType, area));\n}\n\npublic void addRoom(Room room) {\n    rooms.add(new Room(room));\n}',
      options: [
        {
          en: 'Overloading of methods: same name, different parameter lists.',
          da: 'Overloading af metoder: samme navn, forskellige parameterlister.',
        },
        {
          en: 'Overriding of methods: a subclass replaces an inherited method.',
          da: 'Overriding af metoder: en subklasse erstatter en nedarvet metode.',
        },
        {
          en: 'Recursion: the methods call themselves.',
          da: 'Rekursion: metoderne kalder sig selv.',
        },
        {
          en: 'Encapsulation: the fields are private.',
          da: 'Indkapsling: felterne er private.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Two methods with the same name but different parameter lists are overloaded; the compiler picks the one matching the arguments.',
        da: 'To metoder med samme navn, men forskellige parameterlister, er overloaded; compileren vælger den, der passer til argumenterne.',
      },
    }),
    b.typed({
      slug: 'add-room-copies',
      section: 'Composition',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Complete addRoom so the house stores its own copy of the received room, in line with composition.',
        da: 'Udfyld addRoom, så huset gemmer sin egen kopi af det modtagne rum, i overensstemmelse med komposition.',
      },
      code: 'public class House {\n    private ArrayList<Room> rooms = new ArrayList<>();\n\n    public void addRoom(Room room) {\n{{answer}}\n    }\n}',
      expected: 'rooms.add(new Room(room));',
      alternatives: ['this.rooms.add(new Room(room));'],
      codeCheck:
        'import java.util.ArrayList;\n\nclass Room {\n    private String roomType;\n    private double area;\n\n    Room(String roomType, double area) {\n        this.roomType = roomType;\n        this.area = area;\n    }\n\n    Room(Room other) {\n        this.roomType = other.roomType;\n        this.area = other.area;\n    }\n\n    void setArea(double area) {\n        this.area = area;\n    }\n\n    double getArea() {\n        return area;\n    }\n}\n\nclass House {\n    private ArrayList<Room> rooms = new ArrayList<>();\n\n    public void addRoom(Room room) {\n        {{answer}}\n    }\n\n    double firstArea() {\n        return rooms.get(0).getArea();\n    }\n\n    int count() {\n        return rooms.size();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        House house = new House();\n        Room kitchen = new Room("Kitchen", 20.0);\n        house.addRoom(kitchen);\n        kitchen.setArea(99.0);\n        if (house.count() != 1) throw new AssertionError("the room must be added");\n        if (house.firstArea() != 20.0) throw new AssertionError("the house must store its own copy");\n        house.addRoom(new Room("Hall", 5.0));\n        if (house.count() != 2) throw new AssertionError("second room missing");\n        if (house.firstArea() != 20.0) throw new AssertionError("first room changed");\n    }\n}',
      explanation: {
        en: 'The received reference is not stored directly; a copy is made with the copy constructor, so the house alone controls that Room.',
        da: 'Referencen gemmes ikke direkte; der laves en kopi med kopikonstruktøren, så huset alene styrer det Room.',
      },
    }),
    b.output({
      slug: 'deep-copy-getrooms',
      section: 'Composition',
      topics: ['pro1.s13'],
      prompt: {
        en: 'The house’s getRooms() makes a deep copy.',
        da: 'Husets getRooms() laver en dyb kopi.',
      },
      code: 'import java.util.ArrayList;\n\npublic class Main {\n    static class Room {\n        private String type;\n        private double area;\n\n        Room(String type, double area) {\n            this.type = type;\n            this.area = area;\n        }\n\n        Room(Room other) {\n            this(other.type, other.area);\n        }\n\n        void setArea(double area) {\n            this.area = area;\n        }\n\n        double getArea() {\n            return area;\n        }\n    }\n\n    static class House {\n        private ArrayList<Room> rooms = new ArrayList<>();\n\n        void addRoom(String type, double area) {\n            rooms.add(new Room(type, area));\n        }\n\n        ArrayList<Room> getRooms() {\n            ArrayList<Room> copies = new ArrayList<>();\n            for (Room room : rooms) {\n                copies.add(new Room(room));\n            }\n            return copies;\n        }\n\n        double firstArea() {\n            return rooms.get(0).getArea();\n        }\n    }\n\n    public static void main(String[] args) {\n        House house = new House();\n        house.addRoom("Kitchen", 20.0);\n        ArrayList<Room> copies = house.getRooms();\n        copies.get(0).setArea(99.0);\n        System.out.print(house.firstArea());\n    }\n}',
      options: ['20.0', '99.0', '0.0', '20'],
      answer: 0,
      explanation: {
        en: 'getRooms returns new Room objects, so setArea(99.0) on the copy does not touch the house’s original room, which still has area 20.0.',
        da: 'getRooms returnerer nye Room-objekter, så setArea(99.0) på kopien rører ikke husets oprindelige rum, som stadig har arealet 20.0.',
      },
    }),
    b.matrix({
      slug: 'composition-rules',
      section: 'Composition',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Is each statement about composition true or false?',
        da: 'Er hvert udsagn om komposition sandt eller falsk?',
      },
      rows: [
        [
          {
            en: 'Each part belongs to at most one composite whole at a time.',
            da: 'Hver del hører til højst én sammensat helhed ad gangen.',
          },
          0,
        ],
        [
          {
            en: 'A part’s lifecycle is tied to its whole.',
            da: 'En dels livscyklus er knyttet til dens helhed.',
          },
          0,
        ],
        [
          {
            en: 'Java automatically destroys the parts when the whole is deleted.',
            da: 'Java ødelægger automatisk delene, når helheden slettes.',
          },
          1,
        ],
        [
          {
            en: 'The composition rules are properties of the design, not features Java enforces.',
            da: 'Kompositionsreglerne er egenskaber ved designet, ikke noget Java håndhæver.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Composition means at most one owner and a tied lifecycle, but Java does not enforce it automatically; it is a design discipline, and garbage collection is a separate mechanism.',
        da: 'Komposition betyder højst én ejer og en knyttet livscyklus, men Java håndhæver det ikke automatisk; det er en designdisciplin, og garbage collection er en separat mekanisme.',
      },
    }),

    // Defensive Copying
    b.single({
      slug: 'catalog-risk',
      section: 'Defensive Copying',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Callers keep using the list that getItems() returns. What is the risk?',
        da: 'Den kaldende kode bliver ved med at bruge listen, som getItems() returnerer. Hvad er risikoen?',
      },
      code: 'public class Catalog {\n    private ArrayList<Item> items = new ArrayList<>();\n\n    public ArrayList<Item> getItems() {\n        return items;\n    }\n}',
      options: [
        {
          en: 'Outside code can add and remove elements in the catalog’s internal list.',
          da: 'Kode udefra kan tilføje og fjerne elementer i katalogets interne liste.',
        },
        {
          en: 'The internal list is garbage collected as soon as getItems() returns.',
          da: 'Den interne liste bliver garbage collected, så snart getItems() returnerer.',
        },
        {
          en: 'The compiler rejects returning a private field.',
          da: 'Compileren afviser at returnere et privat felt.',
        },
        {
          en: 'Java copies the list automatically when it is returned.',
          da: 'Java kopierer listen automatisk, når den returneres.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The returned reference is the internal list itself, so outside code can mutate the catalog’s data. Defensive copying returns a copy instead.',
        da: 'Den returnerede reference er den interne liste selv, så kode udefra kan ændre katalogets data. Defensiv kopiering returnerer i stedet en kopi.',
      },
    }),
    b.typed({
      slug: 'create-copy-method',
      section: 'Defensive Copying',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Complete the copy method so it returns a new, independent Room with the same data.',
        da: 'Udfyld kopimetoden, så den returnerer et nyt, selvstændigt Room med samme data.',
      },
      code: 'public Room createCopy() {\n{{answer}}\n}',
      expected: 'return new Room(this.roomType, this.area);',
      alternatives: ['return new Room(roomType, area);'],
      codeCheck:
        'class Room {\n    private String roomType;\n    private double area;\n\n    Room(String roomType, double area) {\n        this.roomType = roomType;\n        this.area = area;\n    }\n\n    void setArea(double area) {\n        this.area = area;\n    }\n\n    double getArea() {\n        return area;\n    }\n\n    String getRoomType() {\n        return roomType;\n    }\n\n    public Room createCopy() {\n        {{answer}}\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Room kitchen = new Room("Kitchen", 20.0);\n        Room copy = kitchen.createCopy();\n        if (copy == null) throw new AssertionError("no copy");\n        if (copy == kitchen) throw new AssertionError("must be a new object");\n        if (!"Kitchen".equals(copy.getRoomType()) || copy.getArea() != 20.0) throw new AssertionError("data not copied");\n        kitchen.setArea(25.0);\n        if (copy.getArea() != 20.0) throw new AssertionError("copy is not independent");\n    }\n}',
      explanation: {
        en: 'The method builds a fresh Room from its own field values. The caller receives a separate object, so later changes to the original do not leak through.',
        da: 'Metoden bygger et nyt Room ud fra sine egne feltværdier. Den kaldende kode får et separat objekt, så senere ændringer af originalen ikke siver igennem.',
      },
    }),
    b.single({
      slug: 'copy-ctor-vs-method',
      section: 'Defensive Copying',
      topics: ['pro1.s13'],
      prompt: {
        en: 'A class offers both a copy constructor and a copy method. Which statement is true?',
        da: 'En klasse tilbyder både en kopikonstruktør og en kopimetode. Hvilket udsagn er sandt?',
      },
      options: [
        {
          en: 'Both can create a new object with the same data; the choice depends on the class design.',
          da: 'Begge kan oprette et nyt objekt med samme data; valget afhænger af klassens design.',
        },
        {
          en: 'Only the copy constructor creates a new object.',
          da: 'Kun kopikonstruktøren opretter et nyt objekt.',
        },
        {
          en: 'The copy method changes the original object.',
          da: 'Kopimetoden ændrer det oprindelige objekt.',
        },
        {
          en: 'The two always produce objects with different data.',
          da: 'De to producerer altid objekter med forskellige data.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'new Room(original) and original.createCopy() can achieve the same result: a fresh object with copied data. Which one to offer is a design choice.',
        da: 'new Room(original) og original.createCopy() kan opnå det samme: et nyt objekt med kopierede data. Hvilken af dem man tilbyder, er et designvalg.',
      },
    }),

    // Shallow vs Deep Copy
    b.single({
      slug: 'shallow-what',
      section: 'Shallow vs Deep Copy',
      topics: ['pro1.s13'],
      prompt: {
        en: 'The house returns the list like this. What does the caller receive?',
        da: 'Huset returnerer listen på denne måde. Hvad modtager den kaldende kode?',
      },
      code: 'public ArrayList<Room> getRooms() {\n    return new ArrayList<>(rooms);\n}',
      options: [
        {
          en: 'A new ArrayList whose elements still reference the house’s original Room objects.',
          da: 'En ny ArrayList, hvis elementer stadig refererer til husets oprindelige Room-objekter.',
        },
        {
          en: 'A new ArrayList containing copies of the Room objects.',
          da: 'En ny ArrayList, der indeholder kopier af Room-objekterne.',
        },
        {
          en: 'The very same ArrayList object stored in the house’s field.',
          da: 'Nøjagtig samme ArrayList-objekt, som ligger i husets felt.',
        },
        {
          en: 'An empty list.',
          da: 'En tom liste.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'This is a shallow copy: the list is new, but its elements are the same Room references. Modifying a Room through it modifies the house’s room.',
        da: 'Det er en overfladisk kopi: listen er ny, men elementerne er de samme Room-referencer. Ændres et Room gennem den, ændres husets rum.',
      },
    }),
    b.output({
      slug: 'shallow-modify',
      section: 'Shallow vs Deep Copy',
      topics: ['pro1.s13'],
      prompt: {
        en: 'The house’s getRooms() makes a shallow copy.',
        da: 'Husets getRooms() laver en overfladisk kopi.',
      },
      code: 'import java.util.ArrayList;\n\npublic class Main {\n    static class Room {\n        private String type;\n        private double area;\n\n        Room(String type, double area) {\n            this.type = type;\n            this.area = area;\n        }\n\n        void setArea(double area) {\n            this.area = area;\n        }\n\n        double getArea() {\n            return area;\n        }\n    }\n\n    static class House {\n        private ArrayList<Room> rooms = new ArrayList<>();\n\n        void addRoom(String type, double area) {\n            rooms.add(new Room(type, area));\n        }\n\n        ArrayList<Room> getRooms() {\n            return new ArrayList<>(rooms);\n        }\n\n        double firstArea() {\n            return rooms.get(0).getArea();\n        }\n    }\n\n    public static void main(String[] args) {\n        House house = new House();\n        house.addRoom("Kitchen", 20.0);\n        ArrayList<Room> copy = house.getRooms();\n        copy.get(0).setArea(99.0);\n        System.out.print(house.firstArea());\n    }\n}',
      options: ['99.0', '20.0', '0.0', '20'],
      answer: 0,
      explanation: {
        en: 'A shallow copy shares the Room references: setArea on the list element changes the house’s own room, which now reports 99.0.',
        da: 'En overfladisk kopi deler Room-referencerne: setArea på listeelementet ændrer husets eget rum, som nu rapporterer 99.0.',
      },
    }),
    b.single({
      slug: 'nested-window',
      section: 'Shallow vs Deep Copy',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Room’s copy constructor copies the Window field like this. What is wrong?',
        da: 'Rooms kopikonstruktør kopierer Window-feltet på denne måde. Hvad er der galt?',
      },
      code: 'public class Room {\n    private Window window;\n\n    public Room(Room other) {\n        this.window = other.window;\n    }\n}',
      options: [
        {
          en: 'The copy still shares the same Window object; the constructor should copy it too, for example new Window(other.window).',
          da: 'Kopien deler stadig samme Window-objekt; konstruktøren bør også kopiere den, for eksempel new Window(other.window).',
        },
        {
          en: 'Nothing: assigning the field copies the Window automatically.',
          da: 'Intet: tildelingen af feltet kopierer Window automatisk.',
        },
        {
          en: 'The roomType field must be copied instead.',
          da: 'roomType-feltet skal kopieres i stedet.',
        },
        {
          en: 'Window cannot be copied because it is immutable.',
          da: 'Window kan ikke kopieres, fordi den er immutable.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Mutable internal objects must be copied as deeply as required. Sharing the window still lets outside code change the original room through it.',
        da: 'Foranderlige interne objekter skal kopieres så dybt, som det er nødvendigt. Deler man window, kan kode udefra stadig ændre det oprindelige rum gennem den.',
      },
    }),
    retire(b.multi({
      slug: 'safe-to-share',
      section: 'Shallow vs Deep Copy',
      topics: ['pro1.s13'],
      prompt: {
        en: 'An object is being copied. Which of these can the original and the copy share without trouble? Select all that apply.',
        da: 'Et objekt bliver kopieret. Hvilke af disse kan originalen og kopien dele uden problemer? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A String field, because Strings are immutable.',
          da: 'Et String-felt, fordi Strings er immutable.',
        },
        {
          en: 'A primitive field such as double area, copied by value.',
          da: 'Et primitivt felt som double area, der kopieres som værdi.',
        },
        {
          en: 'A mutable Window object stored in a field.',
          da: 'Et foranderligt Window-objekt gemt i et felt.',
        },
        {
          en: 'An ArrayList of mutable Room objects.',
          da: 'En ArrayList med foranderlige Room-objekter.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Immutable Strings and primitive values can be shared freely; sharing mutable objects or collections lets one side change the other’s data.',
        da: 'Immutable Strings og primitive værdier kan deles frit; deler man foranderlige objekter eller samlinger, kan den ene side ændre den andens data.',
      },
    })),
    b.multi({
      slug: 'safe-to-share-immutable-vs-copy',
      section: 'Shallow vs Deep Copy',
      topics: ['pro1.s13'],
      prompt: {
        en: 'A shallow copy copies each field value. Which fields can be copied this way without introducing shared mutable state? Select all that apply.',
        da: 'En overfladisk kopi kopierer værdien i hvert felt. Hvilke felter kan kopieres på den måde uden at dele foranderlige data? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'A String field, because Strings are immutable and can be shared.',
          da: 'Et String-felt, fordi Strings er immutable og kan deles.',
        },
        {
          en: 'A primitive field such as double area, whose value is copied rather than shared.',
          da: 'Et primitivt felt som double area, hvis værdi kopieres frem for at deles.',
        },
        {
          en: 'A mutable Window object stored in a field.',
          da: 'Et foranderligt Window-objekt gemt i et felt.',
        },
        {
          en: 'An ArrayList of mutable Room objects.',
          da: 'En ArrayList med foranderlige Room-objekter.',
        },
      ],
      answers: [0, 1],
      explanation: {
        en: 'A primitive value is copied, so the copy has its own value, and immutable Strings can be shared because nobody can change them. Sharing mutable objects or collections lets one side change the other\u2019s data.',
        da: 'En primitiv værdi kopieres, så kopien har sin egen værdi, og immutable Strings kan deles, fordi ingen kan ændre dem. Deler man foranderlige objekter eller samlinger, kan den ene side ændre den andens data.',
      },
    }),
    b.categorise({
      slug: 'shallow-or-deep',
      section: 'Shallow vs Deep Copy',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Assume new Room(room) and new Window(other.window) copy all nested mutable state. In each snippet, does the copy share mutable objects with the original (shallow), or does it copy them too (deep)?',
        da: 'Antag, at new Room(room) og new Window(other.window) også kopierer alle indlejrede foranderlige data. Deler hver kopi foranderlige objekter med originalen (overfladisk kopi), eller kopierer den dem også (dyb kopi)?',
      },
      categories: [
        { en: 'Shallow copy', da: 'Overfladisk kopi' },
        { en: 'Deep copy', da: 'Dyb kopi' },
      ],
      items: [
        [{ en: 'copies.addAll(rooms);', da: 'copies.addAll(rooms);' }, 0],
        [{ en: 'return new ArrayList<>(rooms);', da: 'return new ArrayList<>(rooms);' }, 0],
        [{ en: 'return (ArrayList<Room>) rooms.clone();', da: 'return (ArrayList<Room>) rooms.clone();' }, 0],
        [
          {
            en: 'for (Room room : rooms) { copies.add(new Room(room)); }',
            da: 'for (Room room : rooms) { copies.add(new Room(room)); }',
          },
          1,
        ],
        [{ en: 'this.window = other.window;', da: 'this.window = other.window;' }, 0],
        [{ en: 'this.window = new Window(other.window);', da: 'this.window = new Window(other.window);' }, 1],
      ],
      explanation: {
        en: 'With the stated constructors, the new Room and Window objects have independent mutable state. Copying a list structure or assigning a reference alone still shares the objects it points to.',
        da: 'Med de angivne konstruktører har de nye Room- og Window-objekter deres egne foranderlige data. Hvis du kun kopierer listen eller tildeler en reference, deles de objekter, referencerne peger på.',
      },
    }),

    // Composition and Garbage Collection
    b.multi({
      slug: 'gc-facts',
      section: 'Composition and Garbage Collection',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Which statements about composition and garbage collection are true? Select all that apply.',
        da: 'Hvilke udsagn om komposition og garbage collection er sande? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Garbage collection reclaims objects that are no longer reachable.',
          da: 'Garbage collection indsamler objekter, der ikke længere kan nås.',
        },
        {
          en: 'Garbage collection runs immediately when a reference is dropped.',
          da: 'Garbage collection kører med det samme, når en reference forsvinder.',
        },
        {
          en: 'A reference held elsewhere can keep a part reachable.',
          da: 'En reference, der holdes et andet sted, kan holde en del tilgængelig.',
        },
        {
          en: 'Java automatically destroys child objects when the parent reference disappears.',
          da: 'Java ødelægger automatisk underordnede objekter, når forælderreferencen forsvinder.',
        },
      ],
      answers: [0, 2],
      explanation: {
        en: 'Only unreachable objects are collected, and not immediately; any live reference keeps an object reachable. Java never destroys children just because the parent is gone.',
        da: 'Kun objekter, der ikke kan nås, bliver indsamlet, og det sker ikke med det samme; enhver levende reference holder objektet tilgængeligt. Java ødelægger aldrig børn, bare fordi forælderen er væk.',
      },
    }),
    b.single({
      slug: 'external-ref-keeps-room',
      section: 'Composition and Garbage Collection',
      topics: ['pro1.s13'],
      prompt: {
        en: 'house is set to null, but another part of the program still holds a reference to one of the house’s Room objects. What happens to that room?',
        da: 'house sættes til null, men en anden del af programmet holder stadig en reference til et af husets Room-objekter. Hvad sker der med det rum?',
      },
      options: [
        {
          en: 'It stays reachable and is not collected while that reference exists.',
          da: 'Det kan stadig nås og bliver ikke indsamlet, mens referencen findes.',
        },
        {
          en: 'It is destroyed at once because the house no longer exists.',
          da: 'Det ødelægges med det samme, fordi huset ikke findes længere.',
        },
        {
          en: 'It is collected together with the house, composition or not.',
          da: 'Det indsamles sammen med huset, komposition eller ej.',
        },
        {
          en: 'The program stops with an error.',
          da: 'Programmet stopper med en fejl.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Composition describes intended ownership, not memory management. As long as any reference keeps the room reachable, the garbage collector leaves it alone.',
        da: 'Komposition beskriver tænkt ejerskab, ikke hukommelsesstyring. Så længe en reference holder rummet tilgængeligt, lader garbage collectoren det i fred.',
      },
    }),
    b.single({
      slug: 'logical-not-memory',
      section: 'Composition and Garbage Collection',
      topics: ['pro1.s13'],
      prompt: {
        en: 'A student claims: "House–Room is composition, so Java frees the rooms the moment the House becomes unreachable." What is the flaw?',
        da: 'En studerende påstår: "House–Room er komposition, så Java frigør rummene i det øjeblik, House ikke længere kan nås." Hvad er fejlen?',
      },
      options: [
        {
          en: 'Composition is logical ownership and lifecycle; garbage collection is a separate mechanism that runs on its own schedule.',
          da: 'Komposition er logisk ejerskab og livscyklus; garbage collection er en separat mekanisme, der kører efter sin egen plan.',
        },
        {
          en: 'Nothing: composition is a Java memory feature.',
          da: 'Intet: komposition er en Java-hukommelsesfunktion.',
        },
        {
          en: 'The rooms must be set to null manually, or the program crashes.',
          da: 'Rummene skal sættes til null manuelt, ellers går programmet ned.',
        },
        {
          en: 'Composition requires the rooms to be static fields.',
          da: 'Komposition kræver, at rummene er statiske felter.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Composition tells other developers who owns what and who controls the lifecycles; the JVM’s garbage collector, not the UML, decides when unreachable objects are reclaimed.',
        da: 'Komposition fortæller andre udviklere, hvem der ejer hvad, og hvem der styrer livscykluserne; JVM’ens garbage collector — ikke UML’en — afgør, hvornår utilgængelige objekter indsamles.',
      },
    }),

    // Choosing the Relationship
    b.match({
      slug: 'choose-scenarios',
      section: 'Choosing the Relationship',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Match each situation with the relationship that fits it best.',
        da: 'Match hver situation med den relation, der passer bedst til den.',
      },
      pairs: [
        [
          {
            en: 'calculateArea(Rectangle rectangle): the rectangle is a parameter and nothing is stored',
            da: 'calculateArea(Rectangle rectangle): rektanglet er en parameter, og intet gemmes',
          },
          { en: 'Dependency', da: 'Afhængighed' },
        ],
        [
          {
            en: 'Person keeps an Address field; several people may share one address',
            da: 'Person har et Address-felt; flere personer må dele én adresse',
          },
          { en: 'Association', da: 'Association' },
        ],
        [
          {
            en: 'A library holds books that can be transferred to another library',
            da: 'Et bibliotek rummer bøger, der kan overføres til et andet bibliotek',
          },
          { en: 'Aggregation', da: 'Aggregation' },
        ],
        [
          {
            en: 'An Order contains OrderLines that exist only as part of that order',
            da: 'En Order indeholder OrderLines, der kun findes som del af den ordre',
          },
          { en: 'Composition', da: 'Komposition' },
        ],
      ],
      explanation: {
        en: 'Temporary use without storage is a dependency; a plain connection is an association; an independent part is aggregation; owned parts with a tied lifecycle are composition.',
        da: 'Midlertidig brug uden opbevaring er en afhængighed; en almindelig forbindelse er en association; en selvstændig del er aggregation; ejede dele med knyttet livscyklus er komposition.',
      },
    }),
    b.match({
      slug: 'notation-fragments',
      section: 'Choosing the Relationship',
      topics: ['pro1.s13'],
      prompt: {
        en: 'Match each UML line with the relationship it draws.',
        da: 'Match hver UML-linje med den relation, den tegner.',
      },
      pairs: [
        [{ code: 'A ..> B' }, { en: 'Dependency', da: 'Afhængighed' }],
        [{ code: 'C --> D' }, { en: 'Association', da: 'Association' }],
        [{ code: 'E o-- F' }, { en: 'Aggregation', da: 'Aggregation' }],
        [{ code: 'G *-- H' }, { en: 'Composition', da: 'Komposition' }],
      ],
      explanation: {
        en: 'Dashed arrow for dependency, solid line for association, hollow diamond at the whole for aggregation, filled diamond at the whole for composition.',
        da: 'Stiplet pil til afhængighed, heltrukket linje til association, hul diamant ved helheden til aggregation, udfyldt diamant ved helheden til komposition.',
      },
    }),
    b.single({
      slug: 'field-type-alone',
      section: 'Choosing the Relationship',
      topics: ['pro1.s13'],
      prompt: {
        en: 'All three fields look alike in Java. What decides whether each is an association, an aggregation or a composition?',
        da: 'Alle tre felter ligner hinanden i Java. Hvad afgør, om hver enkelt er en association, en aggregation eller en komposition?',
      },
      code: 'private Address address;\nprivate Engine engine;\nprivate Room room;',
      options: [
        {
          en: 'The intended meaning — who is the whole, who is the part, and who controls the lifecycle — communicated by the UML notation.',
          da: 'Den tænkte betydning — hvem er helheden, hvem er delen, og hvem styrer livscyklussen — udtrykt gennem UML-notationen.',
        },
        {
          en: 'The field’s access modifier.',
          da: 'Feltets adgangsmodifikator.',
        },
        {
          en: 'Whether the type is written with an ArrayList.',
          da: 'Om typen er skrevet med en ArrayList.',
        },
        {
          en: 'The order in which the fields are declared.',
          da: 'Rækkefølgen, felterne er erklæret i.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The field type alone does not determine the relationship. Person–Address is usually an association, Car–Engine an aggregation, House–Room a composition: the same Java with different intent, shown in UML.',
        da: 'Felttypen alene afgør ikke relationen. Person–Address er normalt en association, Car–Engine en aggregation, House–Room en komposition: samme Java med forskellig hensigt, vist i UML.',
      },
    }),
  ],
};
