import { questionsFor, type TopicContent } from './questions';

const loops = questionsFor(
  's05',
  '18 While Loops',
  '19 For Loop',
  '20 Nested Loops',
  '21 Loops',
  '22 Incrementing and Decrementing',
);
const arrays = questionsFor('s06', '23 Arrays', '19 For Loop');
const records = questionsFor('s07', '24 Records', '27 Objects');
const lists = questionsFor('s08', '25 ArrayLists');
const exceptions = questionsFor('s09', '26 Exceptions');

export const controlAndData: TopicContent[] = [
  {
    id: 's05',
    title: '05 · Loops',
    refresher:
      'Trace a loop by listing the counter before each test and recording changes to other variables. for and while test before the body. do/while tests afterwards. continue skips the rest of the current iteration, and break exits the nearest loop.',
    refresherDa:
      'Følg en løkke ved at notere tælleren før hvert tjek og registrere ændringer i de andre variabler. for og while tjekker betingelsen før løkkekroppen. do/while tjekker bagefter. continue springer resten af gennemløbet over, og break afslutter den inderste løkke.',
    mock: [
      loops.choice(
        'sum',
        'What is printed when the loop finishes?',
        ['6', '9', '12', '20'],
        2,
        'The loop adds 1, 3 and 5. The next value of i is 7, which fails the condition.',
        'int sum = 0;\nfor (int i = 1; i < 7; i += 2) {\n    sum += i;\n}\nSystem.out.println(sum);',
      ),
      loops.choice(
        'nested',
        'How many times does the inner body execute in total?',
        ['3', '4', '9', '6'],
        4,
        'The inner loop runs 1, 2 and 3 times for the three values of row.',
        'for (int row = 1; row <= 3; row++) {\n    for (int col = 0; col < row; col++) {\n        System.out.print("*");\n    }\n}',
      ),
      loops.complete(
        'skip-stop',
        'Skip printing 3 and exit the loop at 6. Code after the loop must still run.',
        'for (int i = 1; i < 10; i++) {\n    if (i == 3) {{skip}};\n    if (i == 6) {{stop}};\n    System.out.println(i);\n}',
        ['break', 'return', 'continue', 'i++'],
        { skip: 3, stop: 1 },
        'continue advances to the next iteration. break exits the loop.',
      ),
      loops.matrix(
        'loop-kinds',
        'Mark each statement about Java loops as true or false.',
        [
          ['A while loop body can execute zero times.', 'True'],
          ['A do/while loop checks its condition before the first iteration.', 'False'],
          ['A break in the inner loop automatically exits the outer loop too.', 'False'],
        ],
        'A while loop tests first. A do/while executes its body before testing. An unlabeled break exits only the innermost enclosing loop or switch.',
      ),
    ],
    practice: [
      loops.choice(
        'while-trace',
        'How many iterations occur before the loop stops?',
        ['2', '3', '4', '5'],
        2,
        'The body is entered with n equal to 20, 10 and 5. Integer division then produces 2, ending the loop.',
        'int n = 20;\nwhile (n >= 4) {\n    n /= 2;\n}',
      ),
      loops.complete(
        'reverse-count',
        'Print the numbers 4, 3, 2 and 1 in that order.',
        'for (int i = 4; {{condition}}; {{update}}) {\n    System.out.println(i);\n}',
        ['i++', 'i >= 1', 'i < 1', 'i--'],
        { condition: 2, update: 4 },
        'Count down by decrementing i, and keep the loop running while i is at least one.',
      ),
      loops.choice(
        'post-increment',
        'What is printed?',
        ['3 3', '4 3', '3 4', '4 4'],
        3,
        'Post-increment yields the old value and then increments i.',
        'int i = 3;\nint old = i++;\nSystem.out.println(old + " " + i);',
      ),
    ],
  },
  {
    id: 's06',
    title: '06 · Arrays',
    refresher:
      'An array has a fixed length and starts at index 0. For a non-empty array, the last valid index is length − 1. Use an indexed loop to replace elements. A 2D array is an array of arrays, so different rows can have different lengths.',
    refresherDa:
      'Et array har en fast længde og starter ved indeks 0. For et ikke-tomt array er det sidste gyldige indeks length − 1. Brug en løkke med indeks til at erstatte elementer. Et todimensionelt array er et array af arrays, så rækkerne kan have forskellige længder.',
    mock: [
      arrays.choice(
        'index',
        'What does this print?',
        ['4', '7', '9', 'It throws ArrayIndexOutOfBoundsException'],
        3,
        'Index 1 initially contains 7. The compound assignment adds 2 and stores 9 back at index 1.',
        'int[] points = {4, 7, 9};\npoints[1] += 2;\nSystem.out.println(points[1]);',
      ),
      arrays.complete(
        'reverse',
        'Print every element of values in reverse order, including index 0.',
        'for (int i = {{first}}; {{test}}; i--) {\n    System.out.println(values[i]);\n}',
        ['i > 0', 'values.length', 'values.length - 1', 'i >= 0'],
        { first: 3, test: 4 },
        'Start at the last valid index and continue until index 0 has been processed.',
      ),
      arrays.choice(
        'jagged',
        'What does this print?',
        ['3', '2', '1', 'It throws ArrayIndexOutOfBoundsException'],
        3,
        'Index 1 selects the second row, which contains only the value 8 and has length 1.',
        'int[][] bins = {{5, 6, 7}, {8}};\nSystem.out.println(bins[1].length);',
      ),
      arrays.choice(
        'foreach',
        'What is printed after the enhanced for loop?',
        ['4', '2', '8', 'It does not compile'],
        2,
        'Each int element is copied into the loop variable. Assigning to value does not replace the element in the array.',
        'int[] values = {2, 4};\nfor (int value : values) {\n    value *= 2;\n}\nSystem.out.println(values[0]);',
      ),
    ],
    practice: [
      arrays.choice(
        'fixed',
        'What is printed?',
        ['4', '40', '0', 'null'],
        3,
        'A newly created int array initializes each element to 0 until it is assigned.',
        'int[] readings = new int[4];\nreadings[2] = 40;\nSystem.out.println(readings[3]);',
      ),
      arrays.complete(
        'indexed-update',
        'Double each stored element of values.',
        'for (int i = 0; i < {{limit}}; i++) {\n    {{target}} *= 2;\n}',
        ['values[i]', 'values.size()', 'values.length', 'i'],
        { limit: 3, target: 1 },
        'Arrays expose the length field. values[i] is the storage location to update.',
      ),
      arrays.choice(
        'bounds',
        'An array of length 3 is read at index 3. What happens?',
        [
          'Java reads the last element',
          'Java reads 0',
          'Java throws ArrayIndexOutOfBoundsException',
          'Java grows the array by one slot',
        ],
        3,
        'Only indexes 0, 1 and 2 are in bounds for an array of length 3.',
      ),
    ],
  },
  {
    id: 's07',
    title: '07 · Records and functions',
    refresher:
      'A record provides an accessor named after each component, as well as equals, hashCode and toString. Record components cannot be reassigned, but an object stored in a component can still be mutable. A Java method declares parameter types and a return type.',
    refresherDa:
      'En record har en læsemetode med samme navn som hver komponent samt equals, hashCode og toString. Du kan ikke tildele komponenterne nye værdier, men et objekt gemt i en komponent kan stadig ændres. En Java-metode angiver typerne for sine parametre og sin returværdi.',
    mock: [
      records.choice(
        'accessor',
        'Given record Ticket(int seat, String zone) {}, which expression calls the generated public accessor for seat on Ticket ticket?',
        ['ticket.getSeat()', 'ticket.seat()', 'ticket.seat', 'Ticket.seat()'],
        2,
        'The generated public accessor is named exactly like the record component.',
      ),
      records.complete(
        'method',
        'Complete the method declaration and expression so total(new Order(3, 5)) returns 15.',
        'record Order(int units, int unitPrice) {}\n\nstatic {{type}} total(Order order) {\n    return order.units() * {{price}};\n}',
        ['int', 'void', 'order.getUnitPrice()', 'order.unitPrice()'],
        { type: 1, price: 4 },
        'The product is an int and the accessor for the unitPrice component is unitPrice().',
      ),
      records.choice(
        'equality',
        'What is printed?',
        ['false false', 'true true', 'true false', 'false true'],
        4,
        'The two constructor calls create distinct objects. The generated record equals method compares the component values.',
        'record Point(int x, int y) {}\nPoint a = new Point(2, 3);\nPoint b = new Point(2, 3);\nSystem.out.println((a == b) + " " + a.equals(b));',
      ),
      records.choice(
        'call',
        'What does the method call clamp(9, 6) return?',
        ['6', '9', '15', '3'],
        1,
        'value is 9 and max is 6. The early return gives max when value is larger.',
        'static int clamp(int value, int max) {\n    if (value > max) return max;\n    return value;\n}',
      ),
    ],
    practice: [
      records.choice(
        'mutable-component',
        'The record Bag has a component ArrayList<String> items. What can bag.items().add("pen") do?',
        [
          'It fails because the record accessor is private',
          'It can mutate the list held by the record',
          'It reassigns the record component',
          'It copies the bag and mutates only the copy',
        ],
        2,
        'The component reference is fixed. Its ArrayList can still be modified.',
      ),
      records.choice(
        'argument',
        'What does twice(5) return?',
        ['5', '7', '10', 'Nothing'],
        3,
        'The argument 5 is bound to n. The method returns the product 2 × 5.',
        'static int twice(int n) {\n    return 2 * n;\n}',
      ),
      records.complete(
        'new-record',
        'Construct and return a Label from the two parameters.',
        'record Label(String caption, int priority) {}\n\nstatic Label make(String text, int rank) {\n    return {{constructor}}(text, {{priority}});\n}',
        ['Label', 'new Label', 'rank', 'priority'],
        { constructor: 2, priority: 3 },
        'A new record uses new and supplies its components in declaration order.',
      ),
    ],
  },
  {
    id: 's08',
    title: '08 · Lists',
    refresher:
      'ArrayList grows as you add elements. Use size() for the number of elements, get(i) to read, and set(i, value) to replace. remove shifts later elements left. With a list of integers, remove(int) takes an index and remove(Integer) can remove a value.',
    refresherDa:
      'En ArrayList vokser, når du tilføjer elementer. Brug size() til at tælle, get(i) til at læse og set(i, value) til at erstatte et element. remove rykker efterfølgende elementer til venstre. I en liste med heltal fjerner remove(int) ved et indeks, mens remove(Integer) kan fjerne en værdi.',
    mock: [
      lists.choice(
        'mutate',
        'What is printed?',
        ['[B, C]', '[C, B]', '[A, C]', '[A, C, B]'],
        1,
        'set(2, "C") replaces the element at index 2 with C. Removing index 0 then shifts B and C one position left.',
        'var stops = new ArrayList<>(List.of("A", "B", "A"));\nstops.set(2, "C");\nstops.remove(0);\nSystem.out.println(stops);',
      ),
      lists.choice(
        'remove-int',
        'Which call removes the value 6 from the list, even when 6 is not its index?',
        [
          'codes.remove(6)',
          'codes.remove(Integer.valueOf(6))',
          'codes.remove("6")',
          'codes.set(6, null)',
        ],
        2,
        'Integer.valueOf(6) selects the remove(Object) overload. A primitive int would select remove by index.',
        'ArrayList<Integer> codes = new ArrayList<>(List.of(6, 9, 12));',
      ),
      lists.complete(
        'list-read',
        'Sum all the values in ArrayList<Integer> marks using an indexed loop.',
        'int sum = 0;\nfor (int i = 0; i < {{limit}}; i++) {\n    sum += {{read}};\n}',
        ['marks.length', 'marks[i]', 'marks.get(i)', 'marks.size()'],
        { limit: 4, read: 3 },
        'An ArrayList provides size() for its element count and get(i) for indexed access.',
      ),
    ],
    practice: [
      lists.choice(
        'wrapper',
        'Which is a valid declaration for a resizable list of integer values?',
        [
          'ArrayList<int> values = new ArrayList<>();',
          'int[] values = new ArrayList<>();',
          'ArrayList<Integer> values = new ArrayList<>();',
          'ArrayList<Integer> values = new int[4];',
        ],
        3,
        'Generic type arguments must be reference types. Integer is the wrapper type for int.',
      ),
      lists.choice(
        'remove-shift',
        'What does names.get(1) return after the removal?',
        ['Jo', 'Kai', 'Lin', 'null'],
        3,
        'Removing index 0 shifts Kai to index 0 and Lin to index 1.',
        'var names = new ArrayList<>(List.of("Jo", "Kai", "Lin"));\nnames.remove(0);',
      ),
      lists.matrix(
        'list-methods',
        'Decide what the ArrayList methods do.',
        [
          ['add(value) appends a value at the end.', 'True'],
          ['set(i, value) increases size() by one.', 'False'],
          ['indexOf(value) returns −1 when no match exists.', 'True'],
        ],
        'add appends, set replaces in place and indexOf returns the first matching index or −1.',
      ),
    ],
  },
  {
    id: 's09',
    title: '09 · Exceptions',
    refresher:
      'An exception interrupts normal execution and can be handled by a matching catch. Checked exceptions must be caught or declared with throws. Use throw to raise an exception. A finally block normally runs as control leaves try/catch.',
    refresherDa:
      'En undtagelse afbryder den normale kørsel og kan håndteres af en matchende catch-blok. En checked exception skal fanges eller deklareres med throws. Brug throw til at kaste en undtagelse. En finally-blok kører normalt, når programmet forlader try/catch.',
    mock: [
      exceptions.choice(
        'catch-order',
        'What is printed, in order?',
        ['ABF', 'ACF', 'AF', 'AC'],
        2,
        'A prints first. Parsing throws NumberFormatException before B is reached. The catch prints C and finally prints F.',
        'try {\n    System.out.print("A");\n    Integer.parseInt("six");\n    System.out.print("B");\n} catch (NumberFormatException e) {\n    System.out.print("C");\n} finally {\n    System.out.print("F");\n}',
      ),
      exceptions.complete(
        'throw',
        'Declare and raise the checked exception when input is null. Assume IOException is imported.',
        'static void read(String input) {{declaration}} IOException {\n    if (input == null) {{statement}} new IOException("Missing input");\n}',
        ['throw', 'throws', 'catch', 'finally'],
        { declaration: 2, statement: 1 },
        'The method signature declares a checked exception using throws. The throw statement raises the new exception instance.',
      ),
      exceptions.choice(
        'checked',
        'A method calls another method that declares IOException. What must this method do so the compiler accepts the call?',
        [
          'Always extend IOException',
          'Wrap the call in a finally block',
          'Only add a Javadoc @throws tag',
          'Catch the exception or declare it with throws',
        ],
        4,
        'IOException is checked, so the caller must handle it or declare that it may propagate.',
      ),
    ],
    practice: [
      exceptions.choice(
        'unchecked',
        'Which exception is unchecked?',
        ['IOException', 'InterruptedException', 'NumberFormatException', 'ClassNotFoundException'],
        3,
        'NumberFormatException inherits from RuntimeException. The other listed exceptions are checked.',
      ),
      exceptions.choice(
        'specific-first',
        'Which catch order is valid for code that can throw IOException or FileNotFoundException?',
        [
          'IOException, then FileNotFoundException',
          'FileNotFoundException, then IOException',
          'Either order',
          'They can only be handled in separate try blocks',
        ],
        2,
        'FileNotFoundException extends IOException. Catch the specific subclass first so its handler remains reachable.',
      ),
      exceptions.matrix(
        'propagation',
        'Mark each statement about exception handling.',
        [
          ['A matching catch may handle an exception raised by a called method.', 'True'],
          ['A finally block runs only if an exception occurs.', 'False'],
          ['A catch block can throw another exception.', 'True'],
        ],
        'Exceptions can propagate through calls. Finally normally executes on either exit path, and a catch may itself throw.',
      ),
    ],
  },
];
