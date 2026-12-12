import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.25-arraylists';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s08']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Array vs ArrayList
    b.matrix({
      slug: 'array-vs-arraylist-facts',
      section: 'Array vs ArrayList',
      prompt: {
        en: 'Is each statement about arrays and ArrayLists true or false?',
        da: 'Er hvert udsagn om arrays og ArrayLists sandt eller falsk?',
      },
      rows: [
        [{ en: 'An array has a fixed size from the moment it is created.', da: 'Et array har fast størrelse fra det øjeblik, det oprettes.' }, 0],
        [{ en: 'An ArrayList grows and shrinks automatically.', da: 'En ArrayList vokser og krymper automatisk.' }, 0],
        [{ en: 'An array uses .length; an ArrayList uses .size().', da: 'Et array bruger .length; en ArrayList bruger .size().' }, 0],
        [{ en: 'ArrayList elements are read with names[0].', da: 'Elementer i en ArrayList læses med names[0].' }, 1],
      ],
      explanation: {
        en: 'Arrays are fixed in size, are read with [index] and have .length. ArrayLists grow and shrink, are read with .get(index) and have .size().',
        da: 'Arrays har fast størrelse, læses med [indeks] og har .length. ArrayLists vokser og krymper, læses med .get(indeks) og har .size().',
      },
    }),
    b.match({
      slug: 'array-vs-arraylist-pairs',
      section: 'Array vs ArrayList',
      prompt: {
        en: 'Match each piece of code with what it is used for.',
        da: 'Match hvert stykke kode med, hvad det bruges til.',
      },
      pairs: [
        [{ code: 'new String[3]' }, { en: 'Creates a fixed-size array with 3 slots', da: 'Opretter et array med fast størrelse og tre pladser' }],
        [{ code: 'names[0]' }, { en: 'Reads the first element of an array', da: 'Læser det første element i et array' }],
        [{ code: 'names.length' }, { en: 'Gives the number of elements in an array', da: 'Giver antallet af elementer i et array' }],
        [{ code: 'names.get(0)' }, { en: 'Reads the first element of an ArrayList', da: 'Læser det første element i en ArrayList' }],
        [{ code: 'names.size()' }, { en: 'Gives the number of elements in an ArrayList', da: 'Giver antallet af elementer i en ArrayList' }],
      ],
      explanation: {
        en: 'Square brackets, new String[3] and .length belong to arrays. .get(index) and .size() belong to ArrayLists.',
        da: 'Firkantparenteser, new String[3] og .length hører til arrays. .get(indeks) og .size() hører til ArrayLists.',
      },
    }),

    // Importing ArrayList
    b.typed({
      slug: 'import-arraylist',
      section: 'Importing ArrayList',
      prompt: {
        en: 'The class below does not compile because ArrayList is not known. Write the import statement that imports the ArrayList class from java.util.',
        da: 'Klassen nedenfor kan ikke kompilere, fordi ArrayList ikke er kendt. Skriv import-sætningen, der importerer klassen ArrayList fra java.util.',
      },
      code: '{{answer}}\n\npublic class Roster {\n    void fill() {\n        ArrayList<String> names = new ArrayList<>();\n        names.add("Ada");\n    }\n}',
      expected: 'import java.util.ArrayList;',
      alternatives: ['import java.util.*;'],
      codeCheck:
        '{{answer}}\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ArrayList<String> names = new ArrayList<>();\n        names.add("Ada");\n        if (!names.get(0).equals("Ada")) throw new AssertionError("ArrayList not usable");\n    }\n}',
      explanation: {
        en: 'This class uses the short name ArrayList, so add the import for java.util.ArrayList. Classes from java.lang, classes in the current package and fully qualified names need no import. In a compact source file (Java 25+) the public top-level classes of java.base are imported implicitly.',
        da: 'Klassen bruger det korte navn `ArrayList`. Importér derfor `java.util.ArrayList`. Klasser fra `java.lang`, klasser i den nuværende pakke og fuldt kvalificerede navne kræver ingen import. I en kompakt kildefil (Java 25+) importeres de offentlige klasser på øverste niveau fra `java.base` automatisk.',
      },
    }),

    // Creating an ArrayList
    b.typed({
      slug: 'declare-string-list',
      section: 'Creating an ArrayList',
      prompt: {
        en: 'Declare a variable named `names` with the explicit type `ArrayList<String>` and initialize it to an empty list.',
        da: 'Erklær variablen `names` med den eksplicitte type `ArrayList<String>`, og initialisér den med en tom liste.',
      },
      code: '{{answer}}\n// names is now an empty ArrayList<String>',
      expected: 'ArrayList<String> names = new ArrayList<>();',
      alternatives: ['ArrayList<String> names = new ArrayList<String>();'],
      codeCheck:
        'import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        {{answer}}\n        if (!(names instanceof ArrayList)) throw new AssertionError("not an ArrayList");\n        if (names.size() != 0) throw new AssertionError("not empty: " + names);\n    }\n}',
      explanation: {
        en: 'The element type goes in the angle brackets: ArrayList<String>. The constructor may use the empty diamond <> or write the type out, new ArrayList<String>().',
        da: 'Elementtypen står i vinkelparenteserne: ArrayList<String>. Konstruktøren kan bruge den tomme diamant <> eller skrive typen ud: new ArrayList<String>().',
      },
    }),

    // Primitive Types and Wrapper Classes
    retire(b.single({
      slug: 'arraylist-int-not-allowed',
      section: 'Primitive Types and Wrapper Classes',
      prompt: {
        en: 'The compiler marks this line. What is wrong?',
        da: 'Compileren markerer denne linje. Hvad er der galt?',
      },
      code: 'ArrayList<int> numbers = new ArrayList<>(); // Error',
      options: [
        { en: 'int is a primitive type; the element type must be the wrapper class Integer.', da: 'int er en primitiv type; elementtypen skal være wrapperklassen Integer.' },
        { en: 'An ArrayList cannot store numbers at all, only text.', da: 'En ArrayList kan slet ikke gemme tal, kun tekst.' },
        { en: 'The empty diamond <> is not allowed.', da: 'Den tomme diamant <> er ikke tilladt.' },
        { en: 'The variable must be created with new ArrayList<int>();', da: 'Variablen skal oprettes med new ArrayList<int>();' },
      ],
      answer: 0,
      explanation: {
        en: 'The element type of an ArrayList must be a class type. int is primitive, so the wrapper class Integer is used instead; the empty <> itself is fine.',
        da: 'Elementtypen i en ArrayList skal være en klassetype. int er primitiv, så wrapperklassen Integer bruges i stedet; den tomme <> er i orden.',
      },
    })),
    b.single({
      slug: 'arraylist-int-not-allowed-reference-type',
      section: 'Primitive Types and Wrapper Classes',
      prompt: {
        en: 'The compiler marks this line, which declares an ArrayList of numbers. What is wrong with the type argument?',
        da: 'Compileren markerer denne linje, som erklærer en ArrayList af tal. Hvad er der galt med typeargumentet?',
      },
      code: 'ArrayList<int> numbers = new ArrayList<>(); // Error',
      options: [
        {
          en: 'int is a primitive type; a type argument must be a reference type, so the wrapper class Integer is used.',
          da: 'int er en primitiv type; et typeargument skal være en referencetype, så wrapperklassen Integer bruges.',
        },
        { en: 'An ArrayList cannot store numbers at all, only text.', da: 'En ArrayList kan slet ikke gemme tal, kun tekst.' },
        { en: 'The empty diamond <> is not allowed.', da: 'Den tomme diamant <> er ikke tilladt.' },
        { en: 'The variable must be created with new ArrayList<int>();', da: 'Variablen skal oprettes med new ArrayList<int>();' },
      ],
      answer: 0,
      explanation: {
        en: 'The element type of an ArrayList must be a reference type. int is primitive, so the wrapper class Integer is used instead; interface types and array types are reference types too, and the empty <> itself is fine.',
        da: 'Elementtypen i en ArrayList skal være en referencetype. int er primitiv, så wrapperklassen Integer bruges i stedet; interfacetyper og arraytyper er også referencetyper, og den tomme <> er i orden.',
      },
    }),
    b.match({
      slug: 'primitive-wrapper-pairs',
      section: 'Primitive Types and Wrapper Classes',
      prompt: {
        en: 'Match each primitive type with its wrapper class.',
        da: 'Match hver primitiv type med dens wrapperklasse.',
      },
      pairs: [
        [{ code: 'int' }, { en: 'Integer', da: 'Integer' }],
        [{ code: 'double' }, { en: 'Double', da: 'Double' }],
        [{ code: 'boolean' }, { en: 'Boolean', da: 'Boolean' }],
        [{ code: 'char' }, { en: 'Character', da: 'Character' }],
      ],
      explanation: {
        en: 'A wrapper class wraps a primitive value so it can live in an ArrayList as an object. int → Integer, double → Double, boolean → Boolean and char → Character (note the full name).',
        da: 'En wrapperklasse pakker en primitiv værdi ind, så den kan ligge i en ArrayList som objekt. int → Integer, double → Double, boolean → Boolean og char → Character (bemærk det fulde navn).',
      },
    }),
    b.output({
      slug: 'autoboxing-unboxing',
      section: 'Primitive Types and Wrapper Classes',
      code: 'ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(5);\nint number = numbers.get(0);\nSystem.out.println(number + 1);',
      options: ['6', '51', '5', '0'],
      answer: 0,
      explanation: {
        en: 'add(5) autoboxes the int value 5 into an Integer, and get(0) unboxes it back to an int. number is an int, so number + 1 is computed as 6, not joined as text.',
        da: 'add(5) autobokser int-værdien 5 ind i et Integer-objekt, og get(0) unbokser den igen til en int. number er en int, så number + 1 regnes ud som 6 og samles ikke som tekst.',
      },
    }),

    // Adding Elements — `add()`
    b.output({
      slug: 'add-at-index-inserts',
      section: 'Adding Elements — `add()`',
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nfruits.add(1, "Orange");\nSystem.out.println(fruits);',
      options: [
        '[Apple, Orange, Banana, Cherry]',
        '[Apple, Banana, Orange, Cherry]',
        '[Orange, Apple, Banana, Cherry]',
        '[Apple, Orange, Cherry]',
      ],
      answer: 0,
      explanation: {
        en: 'add(1, "Orange") inserts Orange at index 1 and shifts Banana and Cherry to the right. The list grows from 3 to 4 elements.',
        da: 'add(1, "Orange") indsætter Orange på indeks 1, og Banana og Cherry skubbes mod højre. Listen vokser fra 3 til 4 elementer.',
      },
    }),
    b.bug({
      slug: 'append-not-insert',
      section: 'Adding Elements — `add()`',
      prompt: {
        en: 'The list should end as [Apple, Banana, Cherry, Orange] with Orange added at the end, but it becomes [Apple, Orange, Banana, Cherry]. Mark the buggy line.',
        da: 'Listen skal ende som [Apple, Banana, Cherry, Orange], hvor Orange er tilføjet til sidst, men den bliver [Apple, Orange, Banana, Cherry]. Markér linjen med fejlen.',
      },
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nfruits.add(1, "Orange");',
      line: 5,
      explanation: {
        en: 'add(1, "Orange") inserts at index 1 and pushes the other elements right. To append at the end, call add("Orange") without an index.',
        da: 'add(1, "Orange") indsætter på indeks 1 og skubber de andre elementer mod højre. Tilføjes der til sidst, skal der kaldes add("Orange") uden indeks.',
      },
    }),

    // List Size — `size()`
    b.output({
      slug: 'size-after-remove',
      section: 'List Size — `size()`',
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nfruits.remove(0);\nSystem.out.println(fruits.size());',
      options: ['2', '3', '1', '0'],
      answer: 0,
      explanation: {
        en: 'The list starts with 3 elements and remove(0) deletes Apple, so size() gives 2. size() always reflects the current number of elements.',
        da: 'Listen starter med 3 elementer, og remove(0) sletter Apple, så size() giver 2. size() viser altid det aktuelle antal elementer.',
      },
    }),
    b.single({
      slug: 'size-not-length',
      section: 'List Size — `size()`',
      prompt: {
        en: 'names is an ArrayList<String>. Which expression gives the number of elements?',
        da: 'names er en ArrayList<String>. Hvilket udtryk giver antallet af elementer?',
      },
      options: [
        { en: 'names.size()', da: 'names.size()' },
        { en: 'names.length', da: 'names.length' },
        { en: 'names.length()', da: 'names.length()' },
        { en: 'names.getSize()', da: 'names.getSize()' },
      ],
      answer: 0,
      explanation: {
        en: 'An ArrayList uses the method size(). .length belongs to arrays, length() belongs to Strings, and getSize() does not exist.',
        da: 'En ArrayList bruger metoden size(). .length hører til arrays, length() hører til Strings, og getSize() findes ikke.',
      },
    }),

    // Getting Elements — `get()`
    b.output({
      slug: 'get-returns-element',
      section: 'Getting Elements — `get()`',
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nSystem.out.println(fruits.get(1));',
      options: ['Banana', 'Apple', 'Cherry', 'IndexOutOfBoundsException'],
      answer: 0,
      explanation: {
        en: 'Indexes start at 0, so get(1) is the second element, Banana. get(0) would give Apple.',
        da: 'Indeks starter ved 0, så get(1) giver det andet element, Banana. get(0) ville give Apple.',
      },
    }),
    b.single({
      slug: 'get-out-of-bounds',
      section: 'Getting Elements — `get()`',
      prompt: {
        en: 'fruits is an ArrayList with 3 elements. What happens when this line runs?',
        da: 'fruits er en ArrayList med 3 elementer. Hvad sker der, når denne linje kører?',
      },
      code: 'System.out.println(fruits.get(3));',
      options: [
        { en: 'An IndexOutOfBoundsException is thrown, because the valid indexes are 0 to 2.', da: 'Der kastes en IndexOutOfBoundsException, fordi de gyldige indeks er 0 til 2.' },
        { en: 'It prints null.', da: 'Den udskriver null.' },
        { en: 'It prints the last element.', da: 'Den udskriver det sidste element.' },
        { en: 'It prints -1.', da: 'Den udskriver -1.' },
      ],
      answer: 0,
      explanation: {
        en: 'With 3 elements the valid indexes are 0, 1 and 2, so get(3) is outside the list and throws IndexOutOfBoundsException. -1 is the return value of indexOf, not of get.',
        da: 'Med 3 elementer er de gyldige indeks 0, 1 og 2, så get(3) ligger uden for listen og kaster IndexOutOfBoundsException. -1 er returværdien fra indexOf, ikke fra get.',
      },
    }),

    // Replacing Elements — `set()`
    b.output({
      slug: 'set-replaces-in-place',
      section: 'Replacing Elements — `set()`',
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nfruits.set(1, "Blueberry");\nSystem.out.println(fruits);',
      options: [
        '[Apple, Blueberry, Cherry]',
        '[Apple, Banana, Blueberry, Cherry]',
        '[Blueberry, Banana, Cherry]',
        '[Apple, Banana, Blueberry]',
      ],
      answer: 0,
      explanation: {
        en: 'set(1, "Blueberry") overwrites the element at index 1. The size stays 3 and nothing shifts.',
        da: 'set(1, "Blueberry") overskriver elementet på indeks 1. Størrelsen er stadig 3, og ingen elementer flytter sig.',
      },
    }),
    b.single({
      slug: 'set-keeps-size',
      section: 'Replacing Elements — `set()`',
      prompt: {
        en: 'fruits is an ArrayList with 3 elements. What is fruits.size() after fruits.set(1, "Blueberry") has run?',
        da: 'fruits er en ArrayList med 3 elementer. Hvad er fruits.size(), efter at fruits.set(1, "Blueberry") har kørt?',
      },
      options: [
        { en: '3', da: '3' },
        { en: '4', da: '4' },
        { en: '2', da: '2' },
        { en: '0', da: '0' },
      ],
      answer: 0,
      explanation: {
        en: 'set() replaces an element without changing the size. Of add, set and remove, add inserts, set replaces and remove deletes.',
        da: 'set() erstatter et element uden at ændre størrelsen. Af add, set og remove indsætter add, erstatter set og sletter remove.',
      },
    }),
    b.bug({
      slug: 'set-not-add',
      section: 'Replacing Elements — `set()`',
      prompt: {
        en: 'The code should replace `Eggs` at index 1 with `Milk`, leaving `[Bread, Milk]`. It produces `[Bread, Milk, Eggs]`. Mark the line with the bug.',
        da: 'Koden skal erstatte `Eggs` på indeks 1 med `Milk`, så listen bliver `[Bread, Milk]`. Den giver `[Bread, Milk, Eggs]`. Markér linjen med fejlen.',
      },
      code: 'ArrayList<String> cart = new ArrayList<>();\ncart.add("Bread");\ncart.add("Eggs");\ncart.add(1, "Milk");',
      line: 4,
      explanation: {
        en: 'add(1, "Milk") inserts a new element and pushes Eggs right. Replacing the element at index 1 needs cart.set(1, "Milk").',
        da: 'add(1, "Milk") indsætter et nyt element og skubber Eggs mod højre. Erstatning kræver cart.set(1, "Milk").',
      },
    }),

    // Removing Elements — `remove()`
    b.output({
      slug: 'remove-by-index-shifts',
      section: 'Removing Elements — `remove()`',
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nfruits.remove(1);\nSystem.out.println(fruits);',
      options: ['[Apple, Cherry]', '[Banana, Cherry]', '[Apple, Banana, Cherry]', '[Apple, Banana]'],
      answer: 0,
      explanation: {
        en: 'remove(1) deletes the element at index 1, Banana. Cherry shifts left and becomes the element at index 1.',
        da: 'remove(1) sletter elementet på indeks 1, Banana. Cherry rykker mod venstre og bliver elementet på indeks 1.',
      },
    }),
    b.output({
      slug: 'remove-by-value-first-match',
      section: 'Removing Elements — `remove()`',
      code: 'ArrayList<String> colors = new ArrayList<>();\ncolors.add("Red");\ncolors.add("Blue");\ncolors.add("Green");\ncolors.add("Blue");\ncolors.remove("Blue");\nSystem.out.println(colors);',
      options: ['[Red, Green, Blue]', '[Red, Blue, Green]', '[Red, Green]', '[Red, Blue, Green, Blue]'],
      answer: 0,
      explanation: {
        en: 'remove("Blue") removes only the first match, at index 1. The second Blue shifts left and stays in the list.',
        da: 'remove("Blue") fjerner kun det første match, på indeks 1. Den anden Blue rykker mod venstre og bliver i listen.',
      },
    }),
    b.output({
      slug: 'remove-integer-is-index',
      section: 'Removing Elements — `remove()`',
      code: 'ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(10);\nnumbers.add(20);\nnumbers.add(30);\nint removed = numbers.remove(1);\nSystem.out.println(removed);\nSystem.out.println(numbers);',
      options: ['20\n[10, 30]', '20\n[10, 20, 30]', '10\n[20, 30]', '1\n[10, 30]'],
      answer: 0,
      explanation: {
        en: 'With an ArrayList<Integer>, an int argument to remove() is read as an index. remove(1) removes the element at index 1, returns it (20) and leaves [10, 30].',
        da: 'Ved en ArrayList<Integer> tolkes et int-argument til remove() som et indeks. remove(1) fjerner derfor elementet på indeks 1, returnerer det (20) og efterlader [10, 30].',
      },
    }),
    b.single({
      slug: 'remove-integer-by-value',
      section: 'Removing Elements — `remove()`',
      prompt: {
        en: 'numbers is an ArrayList<Integer> holding [10, 20, 30]. Which call removes the element whose value is 20?',
        da: 'numbers er en ArrayList<Integer> med [10, 20, 30]. Hvilket kald fjerner elementet med værdien 20?',
      },
      options: [
        { en: 'numbers.remove(Integer.valueOf(20));', da: 'numbers.remove(Integer.valueOf(20));' },
        { en: 'numbers.remove(20);', da: 'numbers.remove(20);' },
        { en: 'numbers.remove("20");', da: 'numbers.remove("20");' },
        { en: 'numbers.delete(Integer.valueOf(20));', da: 'numbers.delete(Integer.valueOf(20));' },
      ],
      answer: 0,
      explanation: {
        en: 'A plain int argument is read as an index, so remove(20) would look for index 20 and throw. Boxing the value with Integer.valueOf(20) selects the remove-by-value version.',
        da: 'Et almindeligt int-argument tolkes som et indeks, så remove(20) ville lede efter indeks 20 og kaste en undtagelse. Med Integer.valueOf(20) vælges remove-udgaven, der fjerner efter værdi.',
      },
    }),

    // Looping Through an ArrayList
    b.output({
      slug: 'for-loop-with-index',
      section: 'Looping Through an ArrayList',
      code: 'ArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.add("Cherry");\nfor (int i = 0; i < fruits.size(); i++) {\n    System.out.println("Index " + i + ": " + fruits.get(i));\n}',
      options: [
        'Index 0: Apple\nIndex 1: Banana\nIndex 2: Cherry',
        'Index 1: Apple\nIndex 2: Banana\nIndex 3: Cherry',
        'Index 0: Apple\nIndex 1: Banana\nIndex 2: Cherry\nIndex 3: ',
        'Apple\nBanana\nCherry',
      ],
      answer: 0,
      explanation: {
        en: 'The condition i < fruits.size() gives i = 0, 1 and 2. Each line prints the index and the element at that index.',
        da: 'Betingelsen i < fruits.size() giver i = 0, 1 og 2. Hver linje udskriver indekset og elementet på det indeks.',
      },
    }),
    b.output({
      slug: 'foreach-variable-is-a-copy',
      section: 'Looping Through an ArrayList',
      code: 'ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(1);\nnumbers.add(2);\nnumbers.add(3);\nfor (int number : numbers) {\n    number *= 2;\n}\nSystem.out.println(numbers);\nfor (int i = 0; i < numbers.size(); i++) {\n    numbers.set(i, numbers.get(i) * 2);\n}\nSystem.out.println(numbers);',
      options: ['[1, 2, 3]\n[2, 4, 6]', '[2, 4, 6]\n[2, 4, 6]', '[1, 2, 3]\n[1, 2, 3]', '[2, 4, 6]\n[4, 8, 12]'],
      answer: 0,
      explanation: {
        en: 'The for-each variable is a copy of the element, so doubling it leaves the list at [1, 2, 3]. The indexed loop calls set() on the list itself, giving [2, 4, 6].',
        da: 'For-each-variablen er en kopi af elementet, så fordoblingen ændrer ikke listen, som forbliver [1, 2, 3]. Den indeksstyrede løkke kalder set() på listen selv og giver [2, 4, 6].',
      },
    }),
    retire(b.multi({
      slug: 'regular-for-use-cases',
      section: 'Looping Through an ArrayList',
      prompt: {
        en: 'Which tasks need a regular for loop with an index instead of a for-each loop? Select all that apply.',
        da: 'Hvilke opgaver kræver en almindelig for-løkke med indeks i stedet for en for-each-løkke? Vælg alle, der passer.',
      },
      options: [
        { en: "Printing each element's index together with its value", da: 'Udskrive hvert elements indeks sammen med dets værdi' },
        { en: 'Replacing elements in the list with set() while looping', da: 'Erstatte elementer i listen med set() under løkken' },
        { en: 'Printing every value in the list once', da: 'Udskrive hver værdi i listen én gang' },
        { en: 'Looping backwards through the list', da: 'Løbe listen baglæns igennem' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'For-each gives no index, and its loop variable is a copy, so it cannot replace elements. A regular for loop gives the index and can print positions, modify with set() and run backwards.',
        da: 'For-each giver ikke adgang til indekset, og dens løkkevariabel er en kopi, så den kan ikke erstatte elementer. Den almindelige for-løkke giver indekset og kan derfor udskrive positioner, ændre med set() og løbe baglæns.',
      },
    })),
    b.multi({
      slug: 'regular-for-use-cases-index-loop',
      section: 'Looping Through an ArrayList',
      prompt: {
        en: 'When is an index-based loop a good fit for these tasks on the original list? Select all that apply.',
        da: 'Hvornår er det praktisk at bruge en løkke med indeks på den oprindelige liste? Vælg alle, der passer.',
      },
      options: [
        { en: "Printing each element's index together with its value", da: 'Udskrive hvert elements indeks sammen med dets værdi' },
        { en: 'Replacing elements in the list with set() while looping', da: 'Erstatte elementer i listen med set() under løkken' },
        { en: 'Printing every value in the list once', da: 'Udskrive hver værdi i listen én gang' },
        { en: 'Looping backwards through the list', da: 'Løbe listen baglæns igennem' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'An index-based loop is a good fit when the index itself is useful, when the list is changed with set() while looping, or when the list is walked backwards. It is not the only way: a manual counter can number the elements, and Java 21+ also has `List.reversed()`; `ListIterator` is another, older alternative.',
        da: 'En løkke med indeks passer, når indekset i sig selv er nyttigt, når listen ændres med set() under løkken, eller når listen skal løbes baglæns. Det er ikke den eneste måde: en manuel tæller kan nummerere elementerne, og Java 21+ har også `List.reversed()`; `ListIterator` er et andet, ældre alternativ.',
      },
    }),
    b.typed({
      slug: 'double-elements-with-set',
      section: 'Looping Through an ArrayList',
      prompt: {
        en: 'Complete the loop header so every element in numbers is doubled with set(). Use i as the loop variable.',
        da: 'Udfyld løkkens hoved, så hvert element i numbers fordobles med set(). Brug i som løkkevariabel.',
      },
      code: 'ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(1);\nnumbers.add(2);\nnumbers.add(3);\n{{answer}} {\n    numbers.set(i, numbers.get(i) * 2);\n}',
      expected: 'for (int i = 0; i < numbers.size(); i++)',
      alternatives: [
        'for (int i = 0; numbers.size() > i; i++)',
        'for (int i = 0; i <= numbers.size() - 1; i++)',
      ],
      codeCheck:
        'import java.util.ArrayList;\n\npublic class Main {\n    static void check1() {\n        ArrayList<Integer> numbers = new ArrayList<>();\n        numbers.add(1);\n        numbers.add(2);\n        numbers.add(3);\n        {{answer}} {\n            numbers.set(i, numbers.get(i) * 2);\n        }\n        if (!numbers.toString().equals("[2, 4, 6]")) throw new AssertionError("list: " + numbers);\n    }\n\n    static void check2() {\n        ArrayList<Integer> numbers = new ArrayList<>();\n        numbers.add(5);\n        {{answer}} {\n            numbers.set(i, numbers.get(i) * 2);\n        }\n        if (!numbers.toString().equals("[10]")) throw new AssertionError("list: " + numbers);\n    }\n\n    public static void main(String[] args) throws Exception {\n        check1();\n        check2();\n    }\n}',
      explanation: {
        en: 'The loop must cover every valid index: i starts at 0 and continues while i < numbers.size(). Inside the loop, set() writes the doubled value back at index i.',
        da: 'Løkken skal gennemløbe alle gyldige indekser: i starter på 0 og fortsætter, mens i < numbers.size(). I løkken skriver set() den fordoblede værdi tilbage på indeks i.',
      },
    }),

    // Checking for a Value — `contains()`
    b.output({
      slug: 'contains-checks-membership',
      section: 'Checking for a Value — `contains()`',
      code: 'ArrayList<String> names = new ArrayList<>();\nnames.add("Alice");\nnames.add("Bob");\nnames.add("Charlie");\nSystem.out.println(names.contains("Bob"));\nSystem.out.println(names.contains("Diana"));',
      options: ['true\nfalse', 'false\ntrue', 'true', 'false'],
      answer: 0,
      explanation: {
        en: 'contains() returns a boolean: true because Bob is in the list, false because Diana is not.',
        da: 'contains() returnerer en boolean: true, fordi Bob er i listen, og false, fordi Diana ikke er.',
      },
    }),
    b.single({
      slug: 'contains-guard',
      section: 'Checking for a Value — `contains()`',
      prompt: {
        en: 'usernames is an ArrayList<String>. The new name should only be added if it is not already in the list. Which condition fits in the blank?',
        da: 'usernames er en ArrayList<String>. Det nye navn skal kun tilføjes, hvis det ikke allerede findes i listen. Hvilken betingelse passer ind?',
      },
      code: 'if (CONDITION) {\n    usernames.add(name);\n}',
      options: [
        { en: '!usernames.contains(name)', da: '!usernames.contains(name)' },
        { en: 'usernames.contains(name)', da: 'usernames.contains(name)' },
        { en: 'usernames.indexOf(name) > 0', da: 'usernames.indexOf(name) > 0' },
        { en: '!usernames.get(name)', da: '!usernames.get(name)' },
      ],
      answer: 0,
      explanation: {
        en: '`!usernames.contains(name)` is true only for a new name. `indexOf(name) > 0` skips new names (`-1`) and the name at index 0, but lets duplicates at higher indexes through. `get()` takes an integer index.',
        da: '`!usernames.contains(name)` er kun `true` ved et nyt navn. `indexOf(name) > 0` springer nye navne (`-1`) og navnet på indeks 0 over, men tillader dubletter på højere indekser. `get()` tager et heltalsindeks.',
      },
    }),

    // Finding an Index — `indexOf()`
    b.output({
      slug: 'indexof-first-and-missing',
      section: 'Finding an Index — `indexOf()`',
      code: 'ArrayList<String> colors = new ArrayList<>();\ncolors.add("Red");\ncolors.add("Blue");\ncolors.add("Green");\ncolors.add("Blue");\nSystem.out.println(colors.indexOf("Blue"));\nSystem.out.println(colors.indexOf("Purple"));',
      options: ['1\n-1', '3\n-1', '1\n0', '-1\n-1'],
      answer: 0,
      explanation: {
        en: 'indexOf() returns the index of the first match, 1, and -1 when the value is not in the list. The second Blue at index 3 is ignored.',
        da: 'indexOf() returnerer indekset for det første match, 1, og -1, når værdien ikke er i listen. Den anden Blue på indeks 3 ignoreres.',
      },
    }),
    b.single({
      slug: 'indexof-returns-first',
      section: 'Finding an Index — `indexOf()`',
      prompt: {
        en: 'names holds [Alice, Bob, Charlie, Bob]. What does names.indexOf("Bob") return?',
        da: 'names indeholder [Alice, Bob, Charlie, Bob]. Hvad returnerer names.indexOf("Bob")?',
      },
      options: [
        { en: '1', da: '1' },
        { en: '3', da: '3' },
        { en: '0', da: '0' },
        { en: '-1', da: '-1' },
      ],
      answer: 0,
      explanation: {
        en: 'The first Bob sits at index 1. indexOf() stops at the first match and never reports the duplicate at index 3.',
        da: 'Den første Bob ligger på indeks 1. indexOf() stopper ved det første match og rapporterer aldrig duplikatet på indeks 3.',
      },
    }),

    // Common ArrayList Methods
    b.match({
      slug: 'method-purposes',
      section: 'Common ArrayList Methods',
      prompt: {
        en: 'Match each call with what it does to the list `fruits`. Assume the given indexes are valid.',
        da: 'Match hvert kald med, hvad det gør ved listen `fruits`. Antag, at de viste indekser er gyldige.',
      },
      pairs: [
        [{ code: 'fruits.add("Kiwi")' }, { en: 'Adds Kiwi at the end of the list', da: 'Tilføjer Kiwi til sidst i listen' }],
        [{ code: 'fruits.add(0, "Kiwi")' }, { en: 'Inserts Kiwi at index 0 and shifts the rest right', da: 'Indsætter Kiwi på indeks 0 og skubber resten mod højre' }],
        [{ code: 'fruits.set(1, "Kiwi")' }, { en: 'Replaces the element at index 1 with Kiwi', da: 'Erstatter elementet på indeks 1 med Kiwi' }],
        [{ code: 'fruits.remove("Kiwi")' }, { en: 'Removes the first Kiwi and reports whether it was found', da: 'Fjerner den første Kiwi og fortæller, om den blev fundet' }],
        [{ code: 'fruits.indexOf("Kiwi")' }, { en: 'Gives the index of the first Kiwi, or -1', da: 'Giver indekset for den første Kiwi, eller -1' }],
      ],
      explanation: {
        en: 'add() without an index appends, add() with an index inserts and shifts the rest, set() replaces in place, remove(value) deletes the first match and returns a boolean, and indexOf() gives the first position or -1.',
        da: 'add() uden indeks tilføjer til sidst, add() med indeks indsætter og skubber resten, set() erstatter på stedet, remove(værdi) sletter det første match og returnerer en boolean, og indexOf() giver den første position eller -1.',
      },
    }),
    b.categorise({
      slug: 'changes-vs-reads',
      section: 'Common ArrayList Methods',
      prompt: {
        en: 'Sort each call by whether it changes the list or only reads from it. Before each call, `fruits` contains `"Apple"`, `"Banana"` and `"Pear"` in that order.',
        da: 'Sortér hvert kald efter, om det ændrer listen eller kun læser fra den. Før hvert kald indeholder `fruits` værdierne `"Apple"`, `"Banana"` og `"Pear"` i den rækkefølge.',
      },
      categories: [
        { en: 'Changes the list', da: 'Ændrer listen' },
        { en: 'Only reads from the list', da: 'Læser kun fra listen' },
      ],
      items: [
        [{ en: 'fruits.add("Kiwi")', da: 'fruits.add("Kiwi")' }, 0],
        [{ en: 'fruits.get(0)', da: 'fruits.get(0)' }, 1],
        [{ en: 'fruits.set(1, "Kiwi")', da: 'fruits.set(1, "Kiwi")' }, 0],
        [{ en: 'fruits.size()', da: 'fruits.size()' }, 1],
        [{ en: 'fruits.remove(2)', da: 'fruits.remove(2)' }, 0],
        [{ en: 'fruits.contains("Kiwi")', da: 'fruits.contains("Kiwi")' }, 1],
        [{ en: 'fruits.indexOf("Kiwi")', da: 'fruits.indexOf("Kiwi")' }, 1],
        [{ en: 'fruits.add(0, "Kiwi")', da: 'fruits.add(0, "Kiwi")' }, 0],
      ],
      explanation: {
        en: 'add(), add(index, value), set() and remove() change the contents or size of the list. get(), size(), contains() and indexOf() only report information about it.',
        da: 'add(), add(indeks, værdi), set() og remove() ændrer listens indhold eller størrelse. get(), size(), contains() og indexOf() giver kun oplysninger om den.',
      },
    }),
    b.single({
      slug: 'print-list-directly',
      section: 'Common ArrayList Methods',
      prompt: {
        en: 'fruits is an ArrayList holding [Apple, Banana, Cherry]. What does this line print?',
        da: 'fruits er en ArrayList med [Apple, Banana, Cherry]. Hvad udskriver denne linje?',
      },
      code: 'System.out.println(fruits);',
      options: [
        { en: '[Apple, Banana, Cherry]', da: '[Apple, Banana, Cherry]' },
        { en: 'java.util.ArrayList@1b6d3586', da: 'java.util.ArrayList@1b6d3586' },
        { en: 'Apple, Banana, Cherry', da: 'Apple, Banana, Cherry' },
        { en: 'Apple Banana Cherry', da: 'Apple Banana Cherry' },
      ],
      answer: 0,
      explanation: {
        en: 'Unlike arrays, an ArrayList prints its contents directly inside [ ] with commas between the elements — no loop needed.',
        da: 'I modsætning til arrays udskriver en ArrayList direkte sit indhold i [ ] med kommaer mellem elementerne — der er ikke brug for en løkke.',
      },
    }),
  ],
};
