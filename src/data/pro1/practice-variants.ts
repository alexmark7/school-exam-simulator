import type { Question } from '../../domain/types';
import { questionsFor } from './questions';

type Variant = { id: string; questions: Question[] };
type SetForTopic = { topic: string; variants: Variant[]; replaceOriginal?: boolean };
const da = (question: Question, promptDa: string, explanationDa: string): Question => {
  const label = <Item extends { label: string; labelDa?: string }>(item: Item): Item => {
    // Keep the original label verbatim for saved-attempt compatibility.
    const separator = item.label.indexOf(' / ');
    return { ...item, labelDa: separator === -1 ? item.label : item.label.slice(separator + 3) };
  };
  const localized = { ...question, promptDa, explanationDa };
  switch (localized.type) {
    case 'single-select':
      localized.options = localized.options.map(label);
      break;
    case 'matrix':
      localized.rows = localized.rows.map(label);
      localized.columnsDa = ['Sandt', 'Falsk'];
      break;
    case 'matching':
      localized.fragments = localized.fragments.map(label);
      localized.targets = localized.targets.map(label);
      break;
    case 'categorisation':
      localized.tiles = localized.tiles.map(label);
      localized.categories = localized.categories.map(label);
      break;
  }
  return localized;
};

const exceptions = questionsFor('s09', '26 Exceptions');

const exceptionVariants: Variant[] = [
  {
    id: 'validation',
    questions: [
      da(
        exceptions.typed(
          'practice-validate-seats',
          'Write the guard that throws an IllegalArgumentException with message "seats" when seats is less than 1. Leave valid values alone.',
          'static void checkSeats(int seats) {\n{{validation}}\n}',
          'validation',
          'if (seats < 1) { throw new IllegalArgumentException("seats"); }',
          'Check the lower limit before continuing. IllegalArgumentException is unchecked.',
          [
            'if (seats < 1) throw new IllegalArgumentException("seats");',
            'if (seats <= 0) { throw new IllegalArgumentException("seats"); }',
            'if (seats <= 0) throw new IllegalArgumentException("seats");',
            'if (0 >= seats) { throw new IllegalArgumentException("seats"); }',
            'if (1 > seats) { throw new IllegalArgumentException("seats"); }',
          ],
        ),
        'Skriv kontrollen, der kaster IllegalArgumentException med beskeden "seats", når seats er mindre end 1. Gør intet ved gyldige værdier.',
        'Kontrollér den nedre grænse, før metoden fortsætter. IllegalArgumentException er ukontrolleret.',
      ),
      da(
        exceptions.matchBlocks(
          'practice-catch-blocks',
          'Match each Java block to its job. Assume the helper methods exist.',
          [
            [
              'catch (FileNotFoundException e) {\n    openExample();\n}',
              'Uses an example file / Åbner en eksempelfil',
            ],
            [
              'catch (IOException e) {\n    log(e);\n}',
              'Logs another I/O failure / Logger en anden I/O-fejl',
            ],
            [
              'finally {\n    closeReader();\n}',
              'Cleans up after either path / Rydder op uanset forløbet',
            ],
          ],
          'Read the exception type and the code that runs. Put the narrower catch before the broader catch.',
        ),
        'Match hver Java-blok med dens opgave. Antag, at hjælpefunktionerne findes.',
        'Se på undtagelsestypen og den kode, der udføres. Placér den mere specifikke catch-blok før den bredere.',
      ),
      da(
        exceptions.choice(
          'practice-validation-trace',
          'Trace the code. What is printed?',
          ['ABC', 'AF', 'ACF', 'AC'],
          3,
          'parseInt throws; B is skipped, catch prints C, and finally prints F.',
          'try {\n    System.out.print("A");\n    Integer.parseInt("bad");\n    System.out.print("B");\n} catch (NumberFormatException e) {\n    System.out.print("C");\n} finally {\n    System.out.print("F");\n}',
        ),
        'Gennemgå koden. Hvad bliver udskrevet?',
        'parseInt kaster en undtagelse; B springes over, catch udskriver C, og finally udskriver F.',
      ),
    ],
  },
  {
    id: 'checked',
    questions: [
      da(
        exceptions.typed(
          'practice-propagate-io',
          'Complete the declaration so read can pass IOException to its caller without catching it. Assume IOException is imported and load() exists.',
          'static void read() {{declaration}} {\n    load(); // load declares IOException\n}',
          'declaration',
          'throws IOException',
          'The method declares propagation with throws IOException; throw is used in the method body.',
        ),
        'Udfyld deklarationen, så read kan sende IOException videre til den kaldende kode uden at fange den. Antag, at IOException er importeret, og at load() findes.',
        'Metoden deklarerer videresendelse med throws IOException; throw bruges i metodens krop.',
      ),
      da(
        exceptions.matrix(
          'practice-finally-paths',
          'Which paths reach the finally block?',
          [
            ['The try block completes normally / try-blokken afsluttes normalt', 'True'],
            ['A catch block returns normally / En catch-blok returnerer normalt', 'True'],
            [
              'System.exit(0) terminates the JVM in try / System.exit(0) stopper JVM’en i try',
              'False',
            ],
          ],
          'Normal completion, return, and exception unwinding run finally. JVM termination can prevent it.',
        ),
        'Hvilke forløb når finally-blokken?',
        'finally udføres ved normal afslutning, ved return og når en undtagelse forlader blokken. Afslutning af JVM’en kan forhindre det.',
      ),
      da(
        exceptions.categorise(
          'practice-checked-groups',
          'Classify each exception as checked or unchecked.',
          ['Checked / Kontrolleret', 'Unchecked / Ukontrolleret'],
          [
            ['IOException', 1],
            ['ClassNotFoundException', 1],
            ['IllegalArgumentException', 2],
            ['ArithmeticException', 2],
          ],
          'RuntimeException subclasses are unchecked. IOException and ClassNotFoundException are checked.',
        ),
        'Inddel undtagelserne i kontrollerede (checked) og ukontrollerede (unchecked).',
        'Undertyper af RuntimeException er ukontrollerede. IOException og ClassNotFoundException er kontrollerede.',
      ),
    ],
  },
  {
    id: 'recovery',
    questions: [
      da(
        exceptions.typed(
          'practice-catch-parse',
          'Write the catch block that handles NumberFormatException by returning -1. Name the parameter e, ex, or exception.',
          'static int parseScore(String text) {\n    try {\n        return Integer.parseInt(text);\n    }\n{{recovery}}\n}',
          'recovery',
          'catch (NumberFormatException e) { return -1; }',
          'Catch only NumberFormatException and return the stated fallback. A successful parse returns from the try block.',
          [
            'catch (NumberFormatException ex) { return -1; }',
            'catch (NumberFormatException exception) { return -1; }',
          ],
        ),
        'Skriv en catch-blok, der fanger NumberFormatException og returnerer -1. Kald parameteren e, ex eller exception.',
        'Fang kun NumberFormatException, og returnér den angivne reserveværdi. En vellykket konvertering returnerer fra try-blokken.',
      ),
      da(
        exceptions.matchBlocks(
          'practice-throw-roles',
          'Match each Java block to its role in exception handling.',
          [
            ['throw new IOException("Missing");', 'Raises an exception / Kaster en undtagelse'],
            [
              'void load() throws IOException',
              'Declares possible propagation / Deklarerer mulig videresendelse',
            ],
            [
              'catch (IOException ex) { log(ex); }',
              'Handles the declared type / Håndterer den angivne type',
            ],
          ],
          'throw signals a failure, throws declares what may leave the method, and catch handles a matching type.',
        ),
        'Match hver Java-blok med dens rolle i håndteringen af undtagelser.',
        'throw signalerer en fejl, throws deklarerer, hvad der kan forlade metoden, og catch håndterer en matchende type.',
      ),
      da(
        exceptions.matrix(
          'practice-catch-order-paths',
          'Is each pair of catch blocks written in a valid order? The try block can throw IOException.',
          [
            ['FileNotFoundException → IOException', 'True'],
            ['IOException → FileNotFoundException', 'False'],
          ],
          'FileNotFoundException is an IOException subtype. The broader catch cannot go first.',
        ),
        'Står catch-blokkene i en gyldig rækkefølge? try-blokken kan kaste IOException.',
        'FileNotFoundException er en undertype af IOException. Den bredere catch-blok må ikke stå først.',
      ),
    ],
  },
];

const loops = questionsFor('s05', '19 For Loop', '21 Loops');
const arrays = questionsFor('s06', '23 Arrays');
const records = questionsFor('s07', '24 Records');
const lists = questionsFor('s08', '25 ArrayLists');
const objects = questionsFor('s10', '27 Objects');
const moreObjects = questionsFor('s11', '27 Objects');
const links = questionsFor('s12', '29 Relationships');
const relations = questionsFor('s13', '29 Relationships', '28 UML (Unified Modeling Language)');
const inheritance = questionsFor('s14', '30 Inheritance', '31 Abstract Classes & Interfaces');

function alternate(topic: string, questions: Question[]): SetForTopic {
  return { topic, variants: [{ id: 'alternate', questions }] };
}

export const pro1PracticeVariants: SetForTopic[] = [
  alternate('s05', [
    da(
      loops.typed(
        'practice-count-even',
        'Write an enhanced for loop that increments count for each even value in numbers. Use n or number as the loop variable.',
        'static int countEven(int[] numbers) {\n    int count = 0;\n{{loop}}\n    return count;\n}',
        'loop',
        'for (int n : numbers) { if (n % 2 == 0) { count++; } }',
        'Iterate over the values, test the remainder, and increment only for even numbers.',
        [
          'for (int n : numbers) { if (n % 2 == 0) count++; }',
          'for (int number : numbers) { if (number % 2 == 0) { count++; } }',
          'for (int number : numbers) { if (number % 2 == 0) count++; }',
        ],
      ),
      'Skriv en for-each-løkke, der øger count for hver lige værdi i numbers. Brug n eller number som løkkevariabel.',
      'Gennemløb værdierne, test resten, og øg kun tælleren for lige tal.',
    ),
    da(
      loops.matchBlocks(
        'practice-loop-control',
        'Match each statement to its effect inside the inner loop.',
        [
          ['break;', 'Ends the inner loop / Afbryder den inderste løkke'],
          ['continue;', 'Skips to the next inner iteration / Springer til næste indre iteration'],
          ['return;', 'Leaves the entire void method / Afslutter hele void-metoden'],
        ],
        'break and continue affect the nearest enclosing loop here; return leaves the method.',
      ),
      'Match hvert udsagn med det, der sker i den inderste løkke.',
      'break og continue påvirker her den nærmeste omsluttende løkke; return forlader metoden.',
    ),
  ]),
  alternate('s06', [
    da(
      arrays.typed(
        'practice-copy-element',
        'Write one assignment that copies element i from source to the same index in copy.',
        'for (int i = 0; i < source.length; i++) {\n{{assignment}}\n}',
        'assignment',
        'copy[i] = source[i];',
        'The indexed assignment writes into copy, leaving source unchanged.',
      ),
      'Skriv én tildeling, der kopierer element i fra source til det samme indeks i copy.',
      'Den indekserede tildeling skriver til copy og lader source være uændret.',
    ),
    da(
      arrays.matchBlocks(
        'practice-array-roles',
        'Match each array expression to what it reads. The array is not empty.',
        [
          ['items[0]', 'First item / Første element'],
          ['items[items.length - 1]', 'Last item / Sidste element'],
          ['items.length', 'Number of slots / Antal pladser'],
        ],
        'Array indexes start at 0 and length is the number of slots.',
      ),
      'Match hvert arrayudtryk med det, det læser. Arrayet er ikke tomt.',
      'Arrayindeks starter ved 0, og length er antallet af pladser.',
    ),
  ]),
  alternate('s07', [
    da(
      records.typed(
        'practice-record-total',
        'Return the product of the two record components in one statement.',
        'record Order(int units, int price) {}\nstatic int total(Order order) {\n{{statement}}\n}',
        'statement',
        'return order.units() * order.price();',
        'Call the generated accessor for each component.',
        ['return order.price() * order.units();'],
      ),
      'Returnér produktet af recordens to komponenter i én sætning.',
      'Kald den genererede accessor for hver komponent.',
    ),
    da(
      records.matchBlocks(
        'practice-record-roles',
        'Match each code fragment to its role.',
        [
          ['record Ticket(int number) {}', 'Declares the record / Deklarerer recorden'],
          ['new Ticket(42)', 'Constructs an instance / Opretter en instans'],
          ['ticket.number()', 'Reads a component / Læser en komponent'],
        ],
        'The record header declares the component, new creates a value, and the accessor returns the component value.',
      ),
      'Match hvert kodestykke med dets rolle.',
      'Record-headeren deklarerer komponenten, new opretter en instans, og accessoren returnerer komponentens værdi.',
    ),
  ]),
  alternate('s08', [
    da(
      lists.typed(
        'practice-list-first',
        'Return the first entry in names, or null when the list is empty. Write the return statement using a ternary expression.',
        'static String first(List<String> names) {\n{{statement}}\n}',
        'statement',
        'return names.isEmpty() ? null : names.get(0);',
        'Check for an empty list before accessing index 0.',
        [
          'return names.size() == 0 ? null : names.get(0);',
          'return !names.isEmpty() ? names.get(0) : null;',
        ],
      ),
      'Returnér det første element i names, eller null hvis listen er tom. Skriv return-sætningen med den ternære operator.',
      'Kontrollér, om listen er tom, før indeks 0 tilgås.',
    ),
    da(
      lists.matchBlocks(
        'practice-list-roles',
        'Match each list operation to what it does.',
        [
          ['names.add("Ada");', 'Appends an element / Tilføjer sidst'],
          ['names.set(0, "Ann");', 'Replaces the first element / Erstatter første element'],
          ['names.remove(0);', 'Removes the first element / Fjerner første element'],
        ],
        'add appends here, set replaces without changing length, and remove(0) removes the item by index.',
      ),
      'Match hver listeoperation med det, den gør.',
      'add tilføjer sidst, set erstatter uden at ændre længden, og remove(0) fjerner elementet ved indeks.',
    ),
  ]),
  { topic: 's09', variants: exceptionVariants, replaceOriginal: true },
  alternate('s10', [
    da(
      objects.typed(
        'practice-square-constructor',
        'Assign the argument side to the private field side in one statement.',
        'class Square {\n    private int side;\n    Square(int side) {\n{{assignment}}\n    }\n}',
        'assignment',
        'this.side = side;',
        'The parameter shadows the field, so this selects the instance field.',
      ),
      'Tildel argumentet side til det private felt side i én sætning.',
      'Parameteren skygger for feltet, så this vælger instansfeltet.',
    ),
    da(
      objects.matchBlocks(
        'practice-access-roles',
        'Match each Java declaration to its role.',
        [
          ['private int level;', 'Private field / Privat felt'],
          ['public int getLevel()', 'Reads the value / Læser værdien'],
          ['public void setLevel(int level)', 'Receives a new value / Modtager en ny værdi'],
        ],
        'The field holds state, a getter reads it, and a setter may validate before changing it.',
      ),
      'Match hver Java-deklaration med dens rolle.',
      'Feltet holder tilstand, en getter læser den, og en setter kan validere, før den ændrer den.',
    ),
  ]),
  alternate('s11', [
    da(
      moreObjects.typed(
        'practice-default-constructor',
        'Delegate to the other constructor with a default size of 8.',
        'class Box {\n    Box() {\n{{statement}}\n    }\n    Box(int size) { /* initialize size */ }\n}',
        'statement',
        'this(8);',
        'this(...) invokes another constructor of the same class.',
      ),
      'Kald den anden konstruktør med standardstørrelsen 8.',
      'this(...) kalder en anden konstruktør i samme klasse.',
    ),
    da(
      moreObjects.matchBlocks(
        'practice-instance-vs-class',
        'Match each member to what it represents.',
        [
          ['static int created;', 'Shared by the class / Fælles for klassen'],
          ['private int level;', 'Stored per instance / Gemmes pr. instans'],
          ['this.level = level;', 'Writes to the current object / Skriver til det aktuelle objekt'],
        ],
        'A static field is shared; an instance field belongs to an object.',
      ),
      'Match hvert medlem med det, det repræsenterer.',
      'Et static-felt deles af klassen; et instansfelt tilhører et objekt.',
    ),
  ]),
  alternate('s12', [
    da(
      links.typed(
        'practice-members-collection',
        'Initialize the private list of Member objects with an empty ArrayList. Type only the expression.',
        'private final List<Member> members = {{initialization}};',
        'initialization',
        'new ArrayList<>()',
        'Declare the List and instantiate a concrete ArrayList.',
        ['new ArrayList<Member>()'],
      ),
      'Initialisér den private liste af Member-objekter med en tom ArrayList. Skriv kun udtrykket.',
      'Deklarér List, og opret en konkret ArrayList.',
    ),
    da(
      links.matchBlocks(
        'practice-multiplicity-matching',
        'Match each UML multiplicity to its meaning.',
        [
          ['0..1', 'Optional single link / Højst én forbindelse'],
          ['1', 'Exactly one / Præcis én'],
          ['0..*', 'Zero or more / Nul eller flere'],
        ],
        'The lower and upper bounds are inclusive; * means there is no upper limit.',
      ),
      'Match hver UML-multiplicitet med dens betydning.',
      'Den nedre og øvre grænse er inklusive; * betyder, at der ikke er nogen øvre grænse.',
    ),
  ]),
  alternate('s13', [
    da(
      relations.matchBlocks(
        'practice-ownership-matching',
        'Match each design example to the relationship it illustrates.',
        [
          ['report.format(clock); // clock is used only here', 'Dependency / Afhængighed'],
          ['playlist.add(track); // track also belongs to other playlists', 'Aggregation'],
          ['order.addNewLine(); // line lives only inside this order', 'Composition / Komposition'],
        ],
        'Temporary use is a dependency; independent shared parts model aggregation; exclusive owned parts model composition.',
      ),
      'Match hvert designeksempel med den relation, det viser.',
      'Midlertidig brug er en afhængighed; uafhængige, delte dele modellerer aggregering; eksklusivt ejede dele modellerer komposition.',
    ),
    da(
      relations.typed(
        'practice-copy-owned-list',
        'Return a shallow ArrayList copy of entries in one statement. The caller must not be able to change the original list structure.',
        'List<Entry> getEntries() {\n{{statement}}\n}',
        'statement',
        'return new ArrayList<>(entries);',
        'The new list has its own structure but still refers to the same item objects.',
        ['return new ArrayList<Entry>(entries);'],
      ),
      'Returnér en overfladisk ArrayList-kopi af entries i én sætning. Den kaldende kode må ikke kunne ændre den oprindelige listestruktur.',
      'Den nye liste har sin egen struktur, men refererer stadig til de samme elementobjekter.',
    ),
  ]),
  alternate('s14', [
    da(
      inheritance.typed(
        'practice-parent-init',
        'Pass name to the superclass constructor in one statement.',
        'class Fern extends Plant {\n    Fern(String name) {\n{{statement}}\n    }\n}',
        'statement',
        'super(name);',
        'super(name) invokes the parent constructor with the name argument.',
      ),
      'Send name videre til superklassens konstruktør i én sætning.',
      'super(name) kalder superklassens konstruktør med argumentet name.',
    ),
    da(
      inheritance.matchBlocks(
        'practice-inheritance-roles',
        'Match each declaration to its role.',
        [
          [
            'abstract class Plant',
            'Declares a class that cannot be instantiated directly / Kan ikke instantieres direkte',
          ],
          ['class Fern extends Plant', 'Declares a subclass / Deklarerer en subklasse'],
          [
            '@Override public String describe()',
            'Checks an intended override / Kontrollerer en overskrivning',
          ],
        ],
        'Abstract classes describe a common base, extends declares inheritance, and @Override checks that a parent member is overridden.',
      ),
      'Match hver deklaration med dens rolle.',
      'Abstrakte klasser beskriver et fælles grundlag, extends deklarerer nedarvning, og @Override kontrollerer en tilsigtet overskrivning.',
    ),
  ]),
];
