import type { DanishOverlay } from '../danish-overlay';

/** Danish for PRO1 bank questions written before the bilingual builders (part 1). */
export const pro1AnswersDa1: DanishOverlay = {
  // ── pro1.javadoc.contract (single-select)
  // Prompt: Which description documents when reserve(int seats) throws IllegalArgumentException?
  "pro1.javadoc.contract": {
    // EN: Use @throws with the exception type and the condition that triggers it.
    "explanationDa": 'Brug @throws med undtagelsestypen og den betingelse, der udløser den.',
    // EN: @throws IllegalArgumentException if seats is less than 1
    "options.option-1": '@throws IllegalArgumentException hvis seats er mindre end 1',
    // EN: @return IllegalArgumentException
    "options.option-2": '@return IllegalArgumentException',
    // EN: @param IllegalArgumentException runtime error
    "options.option-3": '@param IllegalArgumentException køretidsfejl',
    // EN: @see seats
    "options.option-4": '@see seats',
  },
  // ── pro1.javadoc.tag (single-select)
  // Prompt: Which tag describes the return value of a non-void method?
  "pro1.javadoc.tag": {
    // EN: @return explains the meaning of the value produced by the method.
    "explanationDa": '@return forklarer betydningen af den værdi, som metoden producerer.',
    // EN: @param
    "options.option-1": '@param',
    // EN: @return
    "options.option-2": '@return',
    // EN: @throws
    "options.option-3": '@throws',
    // EN: @see
    "options.option-4": '@see',
  },
  // ── pro1.lambdas.capture (single-select)
  // Prompt: Why does this code fail to compile?
  //   | int base = 2;
  //   | IntUnaryOperator addBase = n -> n + base;
  //   | base++;
  "pro1.lambdas.capture": {
    // EN: Incrementing base after initialization makes it mutable, so the lambda cannot capture that local variable.
    "explanationDa": 'At øge base efter initialiseringen gør den foranderlig, så lambdaen ikke kan fange den lokale variabel.',
    // EN: A lambda cannot return an int
    "options.option-1": 'En lambda kan ikke returnere en int',
    // EN: Local variables cannot be captured under any circumstance
    "options.option-2": 'Lokale variabler kan under ingen omstændigheder fanges',
    // EN: base is reassigned and is no longer effectively final
    "options.option-3": 'base tildeles en ny værdi og er ikke længere effectively final',
    // EN: Only fields named base may be captured
    "options.option-4": 'Kun felter med navnet base kan fanges',
  },
  // ── pro1.lambdas.predicate (single-select)
  // Prompt: What value does shortName.test("Ada") return?
  //   | Predicate<String> shortName = name -> name.length() < 4;
  "pro1.lambdas.predicate": {
    // EN: Ada has length 3, so the boolean expression in the Predicate evaluates to true.
    "explanationDa": 'Ada har længden 3, så det booleske udtryk i Predicate evaluerer til true.',
    // EN: true
    "options.option-1": 'true',
    // EN: false
    "options.option-2": 'false',
    // EN: 3
    "options.option-3": '3',
    // EN: The lambda fails to compile
    "options.option-4": 'Lambdaen giver en kompileringsfejl',
  },
  // ── pro1.s01.declaration (single-select)
  // Prompt: Which line declares and initializes a boolean local variable?
  "pro1.s01.declaration": {
    // EN: A declaration places the type before the variable name. true is a boolean literal.
    "explanationDa": 'En deklaration placerer typen foran variabelnavnet. true er en boolesk literal.',
    // EN: active = true;
    "options.option-1": 'active = true;',
    // EN: boolean active = true;
    "options.option-2": 'boolean active = true;',
    // EN: Boolean active = "true";
    "options.option-3": 'Boolean active = "true";',
    // EN: boolean = active;
    "options.option-4": 'boolean = active;',
  },
  // ── pro1.s01.local (single-select)
  // Prompt: Why does this code fail to compile?
  //   | int attempts;
  //   | System.out.println(attempts);
  "pro1.s01.local": {
    // EN: Java requires local variables to be definitely assigned before they are read.
    "explanationDa": 'Java kræver, at lokale variabler er tildelt en værdi, inden de læses.',
    // EN: Local variables require final
    "options.option-1": 'Lokale variabler kræver final',
    // EN: The variable is read before an assignment
    "options.option-2": 'Variablen læses, før der er sket en tildeling',
    // EN: int cannot be printed
    "options.option-3": 'En int kan ikke udskrives',
    // EN: println only works inside a constructor
    "options.option-4": 'println virker kun inde i en konstruktør',
  },
  // ── pro1.s01.main (single-select)
  // Prompt: Which is the traditional Java entry point?
  "pro1.s01.main": {
    // EN: This traditional signature is public and static, returns void and accepts command-line arguments as a String array.
    "explanationDa": 'Den traditionelle signatur er public og static, returnerer void og modtager kommandolinjeargumenter som et String-array.',
    // EN: public void main(String[] args)
    "options.option-1": 'public void main(String[] args)',
    // EN: static int main(String[] args)
    "options.option-2": 'static int main(String[] args)',
    // EN: public static void start()
    "options.option-3": 'public static void start()',
    // EN: public static void main(String[] args)
    "options.option-4": 'public static void main(String[] args)',
  },
  // ── pro1.s01.naming (single-select)
  // Prompt: Which pair follows the usual Java naming conventions for a class and one of its methods?
  "pro1.s01.naming": {
    // EN: Java class names normally use UpperCamelCase and method names use lowerCamelCase.
    "explanationDa": 'Java-klassenavne bruger normalt UpperCamelCase, og metodenavne bruger lowerCamelCase.',
    // EN: Class ticketReader, method ReadTicket
    "options.option-1": 'Klasse ticketReader, metode ReadTicket',
    // EN: Class TicketReader, method readTicket
    "options.option-2": 'Klasse TicketReader, metode readTicket',
    // EN: Class ticket_reader, method Read_Ticket
    "options.option-3": 'Klasse ticket_reader, metode Read_Ticket',
    // EN: Class TICKET_READER, method read_ticket
    "options.option-4": 'Klasse TICKET_READER, metode read_ticket',
  },
  // ── pro1.s01.scope (single-select)
  // Prompt: What happens when this code is compiled?
  //   | if (true) {
  //   |     int seats = 3;
  //   | }
  //   | System.out.println(seats);
  "pro1.s01.scope": {
    // EN: The variable seats was declared inside the if block and is not in scope after its closing brace.
    "explanationDa": 'Variablen seats blev deklareret inde i if-blokken og er ikke i scope efter dens afsluttende klamme.',
    // EN: It prints 3
    "options.option-1": 'Den udskriver 3',
    // EN: It prints 0
    "options.option-2": 'Den udskriver 0',
    // EN: It compiles but throws an exception when printing
    "options.option-3": 'Den kompilerer, men kaster en undtagelse ved udskrivning',
    // EN: It fails because seats is out of scope
    "options.option-4": 'Det mislykkes, fordi seats er uden for scope',
  },
  // ── pro1.s02.content (single-select)
  // Prompt: Which expression compares the contents of two non-null Strings a and b?
  "pro1.s02.content": {
    // EN: String.equals compares content. == tests whether both variables refer to the same object.
    "explanationDa": 'String.equals sammenligner indholdet. == tester, om begge variabler refererer til samme objekt.',
    // EN: a.equals(b)
    "options.option-1": 'a.equals(b)',
    // EN: a == b
    "options.option-2": 'a == b',
    // EN: a.length() == b.length()
    "options.option-3": 'a.length() == b.length()',
    // EN: a = b
    "options.option-4": 'a = b',
  },
  // ── pro1.s02.division (single-select)
  // Prompt: What does this print?
  //   | double average = 11 / 4;
  //   | System.out.println(average);
  "pro1.s02.division": {
    // EN: Integer division produces 2. Only then is the result widened to double.
    "explanationDa": 'Heltalsdivision giver 2. Først derefter udvides resultatet til double.',
    // EN: 2.0
    "options.option-1": '2.0',
    // EN: 2.75
    "options.option-2": '2.75',
    // EN: 3.0
    "options.option-3": '3.0',
    // EN: 11.0
    "options.option-4": '11.0',
  },
  // ── pro1.s02.escape (single-select)
  // Prompt: What does the string literal represent?
  //   | String separator = "\n";
  "pro1.s02.escape": {
    // EN: The backslash and n in the literal form one newline escape sequence.
    "explanationDa": 'Backslash og n i literalen udgør sammen én escape-sekvens for linjeskift.',
    // EN: One backslash followed by the letter n
    "options.option-1": 'Én backslash efterfulgt af bogstavet n',
    // EN: A newline character
    "options.option-2": 'Et linjeskifttegn',
    // EN: A tab character
    "options.option-3": 'Et tabuleringstegn',
    // EN: An empty String
    "options.option-4": 'En tom String',
  },
  // ── pro1.s02.string (single-select)
  // Prompt: What does this print?
  //   | System.out.println("market".substring(1, 4));
  "pro1.s02.string": {
    // EN: substring(1, 4) includes indexes 1, 2 and 3. The end index is exclusive.
    "explanationDa": 'substring(1, 4) omfatter indeks 1, 2 og 3. Slutindekset er ikke medregnet.',
    // EN: rket
    "options.option-1": 'rket',
    // EN: ark
    "options.option-2": 'ark',
    // EN: ar
    "options.option-3": 'ar',
    // EN: ark e
    "options.option-4": 'ark e',
  },
  // ── pro1.s02.widen-first (single-select)
  // Prompt: Which expression produces 2.5?
  "pro1.s02.widen-first": {
    // EN: Casting an operand before division makes the operation floating-point division.
    "explanationDa": 'Typekonvertering af en operand før divisionen gør operationen til en division med kommatal.',
    // EN: (double) (5 / 2)
    "options.option-1": '(double) (5 / 2)',
    // EN: 5 / 2
    "options.option-2": '5 / 2',
    // EN: 5 / (double) 2
    "options.option-3": '5 / (double) 2',
    // EN: (int) 2.5
    "options.option-4": '(int) 2.5',
  },
  // ── pro1.s03.bit-mask (single-select)
  // Prompt: What integer value is stored in masked?
  //   | int masked = 0b0110 & 0b0011;
  "pro1.s03.bit-mask": {
    // EN: Bitwise AND keeps the bits set in both operands. Binary 0110 and 0011 have only the 0010 bit in common.
    "explanationDa": 'Bitvis AND bevarer de bits, der er sat i begge operander. De binære tal `0110` og `0011` har kun bittet `0010` til fælles.',
    // EN: 0
    "options.option-1": '0',
    // EN: 2
    "options.option-2": '2',
    // EN: 5
    "options.option-3": '5',
    // EN: 6
    "options.option-4": '6',
  },
  // ── pro1.s03.first-branch (single-select)
  // Prompt: What is printed?
  //   | int age = 16;
  //   | if (age >= 12) System.out.print("Standard");
  //   | else if (age >= 16) System.out.print("Discount");
  //   | else System.out.print("Free");
  "pro1.s03.first-branch": {
    // EN: 16 is already at least 12, so the first branch runs and the later condition is skipped.
    "explanationDa": '16 er allerede mindst 12, så den første gren kører, og den senere betingelse springes over.',
    // EN: Free
    "options.option-1": 'Free',
    // EN: StandardDiscount
    "options.option-2": 'StandardDiscount',
    // EN: Discount
    "options.option-3": 'Discount',
    // EN: Standard
    "options.option-4": 'Standard',
  },
  // ── pro1.s03.short-circuit (single-select)
  // Prompt: What happens when this condition is evaluated?
  //   | int n = 0;
  //   | boolean allowed = n != 0 && 12 / n > 2;
  "pro1.s03.short-circuit": {
    // EN: Since n != 0 is false, && skips the right operand.
    "explanationDa": 'Da n != 0 er false, springer && den højre operand over.',
    // EN: It evaluates to true
    "options.option-1": 'Den evaluerer til true',
    // EN: It throws ArithmeticException
    "options.option-2": 'Den kaster ArithmeticException',
    // EN: It evaluates to false without dividing
    "options.option-3": 'Den evaluerer til false uden at dividere',
    // EN: It fails to compile
    "options.option-4": 'Den giver en kompileringsfejl',
  },
  // ── pro1.s03.ternary (code-completion)
  // Prompt: Return the larger of a and b using the ternary operator.
  //   | return a > b {{first}} a {{second}} b;
  "pro1.s03.ternary": {
    // EN: A ternary has the form condition ? valueWhenTrue : valueWhenFalse.
    "explanationDa": 'En ternær operator har formen betingelse ? værdiHvisSand : værdiHvisFalsk.',
  },
  // ── pro1.s04.arrow (single-select)
  // Prompt: What value is assigned to hrs?
  //   | Day day = Day.SAT; // Day is an enum with SAT, SUN, MON
  //   | int hrs = switch (day) {
  //   |     case SAT -> 4;
  //   |     case SUN -> 0;
  //   |     default -> 8;
  //   | };
  "pro1.s04.arrow": {
    // EN: The SAT arrow case supplies 4 and does not fall through to default.
    "explanationDa": 'SAT-grenen med -> giver 4. default-grenen bliver ikke udført.',
    // EN: 4
    "options.option-1": '4',
    // EN: 0
    "options.option-2": '0',
    // EN: 8
    "options.option-3": '8',
    // EN: 12
    "options.option-4": '12',
  },
  // ── pro1.s04.enum (single-select)
  // Prompt: Given enum Size { SMALL, MEDIUM, LARGE }, which line assigns an enum constant?
  "pro1.s04.enum": {
    // EN: Enum constants are named instances. Select one by using the enum type and the constant name.
    "explanationDa": 'Enum-konstanter er navngivne instanser. Vælg én ved at bruge enum-typen og konstantnavnet.',
    // EN: Size size = "SMALL";
    "options.option-1": 'Size size = "SMALL";',
    // EN: Size size = new Size("SMALL");
    "options.option-2": 'Size size = new Size("SMALL");',
    // EN: Size size = Size.SMALL;
    "options.option-3": 'Size size = Size.SMALL;',
    // EN: Size size = Size[0];
    "options.option-4": 'Size size = Size[0];',
  },
  // ── pro1.s04.fallthrough (single-select)
  // Prompt: What does this colon-style switch print?
  //   | int level = 1;
  //   | switch (level) {
  //   |     case 1: System.out.print("A");
  //   |     case 2: System.out.print("B"); break;
  //   | }
  "pro1.s04.fallthrough": {
    // EN: Without a break after case 1, execution continues into case 2.
    "explanationDa": 'Uden en break efter case 1 fortsætter udførelsen ind i case 2.',
    // EN: AB
    "options.option-1": 'AB',
    // EN: A
    "options.option-2": 'A',
    // EN: B
    "options.option-3": 'B',
    // EN: Nothing
    "options.option-4": 'Intet',
  },
  // ── pro1.s05.loop-kinds (matrix)
  // Prompt: Mark each statement about Java loops as true or false.
  "pro1.s05.loop-kinds": {
    // EN: A while loop tests first. A do/while executes its body before testing. An unlabeled break exits only the innermost enclosing loop or switch.
    "explanationDa": 'En while-løkke tester betingelsen først. En do/while udfører sin krop, før den tester. En break uden label afslutter kun den inderste omsluttende løkke eller switch.',
    // EN: A while loop body can execute zero times.
    "rows.row-1": 'En while-løkkes krop kan udføres nul gange.',
    // EN: A do/while loop checks its condition before the first iteration.
    "rows.row-2": 'En do/while-løkke tester sin betingelse før den første iteration.',
    // EN: A break in the inner loop automatically exits the outer loop too.
    "rows.row-3": 'En break i den indre løkke afslutter automatisk også den ydre løkke.',
    // EN: True
    "columns.True": 'Sandt',
    // EN: False
    "columns.False": 'Falsk',
  },
  // ── pro1.s05.nested (single-select)
  // Prompt: How many times does the inner body execute in total?
  //   | for (int row = 1; row <= 3; row++) {
  //   |     for (int col = 0; col < row; col++) {
  //   |         System.out.print("*");
  //   |     }
  //   | }
  "pro1.s05.nested": {
    // EN: The inner loop runs 1, 2 and 3 times for the three values of row.
    "explanationDa": 'Den indre løkke kører 1, 2 og 3 gange for de tre værdier af row.',
    // EN: 3
    "options.option-1": '3',
    // EN: 4
    "options.option-2": '4',
    // EN: 9
    "options.option-3": '9',
    // EN: 6
    "options.option-4": '6',
  },
  // ── pro1.s05.post-increment (single-select)
  // Prompt: What is printed?
  //   | int i = 3;
  //   | int old = i++;
  //   | System.out.println(old + " " + i);
  "pro1.s05.post-increment": {
    // EN: Post-increment yields the old value and then increments i.
    "explanationDa": 'Post-inkrement giver den gamle værdi og øger derefter i.',
    // EN: 3 3
    "options.option-1": '3 3',
    // EN: 4 3
    "options.option-2": '4 3',
    // EN: 3 4
    "options.option-3": '3 4',
    // EN: 4 4
    "options.option-4": '4 4',
  },
  // ── pro1.s05.practice-count-even (code-completion)
  // Prompt: Write an enhanced for loop that increments count for each even value in numbers. Use n or number as the loop variable.
  //   | static int countEven(int[] numbers) {
  //   |     int count = 0;
  //   | {{loop}}
  //   |     return count;
  //   | }
  "pro1.s05.practice-count-even": {
    // EN: Iterate over the values, test the remainder, and increment only for even numbers.
    "explanationDa": 'Iterér over værdierne, test resten, og tæl kun op for lige tal.',
  },
  // ── pro1.s05.practice-loop-control (matching)
  // Prompt: Match each statement to its effect inside the inner loop.
  "pro1.s05.practice-loop-control": {
    // EN: break and continue affect the nearest enclosing loop here; return leaves the method.
    "explanationDa": 'break og continue påvirker her den nærmeste omsluttende løkke; return forlader metoden.',
    // EN: Skips to the next inner iteration / Springer til næste indre iteration
    "targets.job-2": 'Springer til næste indre iteration',
    // EN: Leaves the entire void method / Afslutter hele void-metoden
    "targets.job-3": 'Afslutter hele void-metoden',
    // EN: Ends the inner loop / Afbryder den inderste løkke
    "targets.job-1": 'Afbryder den inderste løkke',
  },
  // ── pro1.s05.reverse-count (code-completion)
  // Prompt: Print the numbers 4, 3, 2 and 1 in that order.
  //   | for (int i = 4; {{condition}}; {{update}}) {
  //   |     System.out.println(i);
  //   | }
  "pro1.s05.reverse-count": {
    // EN: Count down by decrementing i, and keep the loop running while i is at least one.
    "explanationDa": 'Tæl ned ved at formindske i, og lad løkken køre, mens i er mindst én.',
  },
  // ── pro1.s05.skip-stop (code-completion)
  // Prompt: Skip printing 3 and exit the loop at 6. Code after the loop must still run.
  //   | for (int i = 1; i < 10; i++) {
  //   |     if (i == 3) {{skip}};
  //   |     if (i == 6) {{stop}};
  //   |     System.out.println(i);
  //   | }
  "pro1.s05.skip-stop": {
    // EN: continue advances to the next iteration. break exits the loop.
    "explanationDa": 'continue springer videre til næste iteration. break afslutter løkken.',
  },
  // ── pro1.s05.sum (single-select)
  // Prompt: What is printed when the loop finishes?
  //   | int sum = 0;
  //   | for (int i = 1; i < 7; i += 2) {
  //   |     sum += i;
  //   | }
  //   | System.out.println(sum);
  "pro1.s05.sum": {
    // EN: The loop adds 1, 3 and 5. The next value of i is 7, which fails the condition.
    "explanationDa": 'Løkken lægger 1, 3 og 5 til. Den næste værdi af i er 7, som ikke opfylder betingelsen.',
    // EN: 6
    "options.option-1": '6',
    // EN: 9
    "options.option-2": '9',
    // EN: 12
    "options.option-3": '12',
    // EN: 20
    "options.option-4": '20',
  },
  // ── pro1.s05.while-trace (single-select)
  // Prompt: How many iterations occur before the loop stops?
  //   | int n = 20;
  //   | while (n >= 4) {
  //   |     n /= 2;
  //   | }
  "pro1.s05.while-trace": {
    // EN: The body is entered with n equal to 20, 10 and 5. Integer division then produces 2, ending the loop.
    "explanationDa": 'Kroppen udføres med n lig 20, 10 og 5. Heltalsdivision giver derefter 2, og løkken stopper.',
    // EN: 2
    "options.option-1": '2',
    // EN: 3
    "options.option-2": '3',
    // EN: 4
    "options.option-3": '4',
    // EN: 5
    "options.option-4": '5',
  },
  // ── pro1.s06.bounds (single-select)
  // Prompt: An array of length 3 is read at index 3. What happens?
  "pro1.s06.bounds": {
    // EN: Only indexes 0, 1 and 2 are in bounds for an array of length 3.
    "explanationDa": 'Kun indeks 0, 1 og 2 ligger inden for grænserne for et array af længden 3.',
    // EN: Java reads the last element
    "options.option-1": 'Java læser det sidste element',
    // EN: Java reads 0
    "options.option-2": 'Java læser 0',
    // EN: Java throws ArrayIndexOutOfBoundsException
    "options.option-3": 'Java kaster ArrayIndexOutOfBoundsException',
    // EN: Java grows the array by one slot
    "options.option-4": 'Java udvider arrayet med én plads',
  },
  // ── pro1.s06.fixed (single-select)
  // Prompt: What is printed?
  //   | int[] readings = new int[4];
  //   | readings[2] = 40;
  //   | System.out.println(readings[3]);
  "pro1.s06.fixed": {
    // EN: A newly created int array initializes each element to 0 until it is assigned.
    "explanationDa": 'Et nyoprettet int-array initialiserer hvert element til 0, indtil det tildeles en værdi.',
    // EN: 4
    "options.option-1": '4',
    // EN: 40
    "options.option-2": '40',
    // EN: 0
    "options.option-3": '0',
    // EN: null
    "options.option-4": 'null',
  },
  // ── pro1.s06.foreach (single-select)
  // Prompt: What is printed after the enhanced for loop?
  //   | int[] values = {2, 4};
  //   | for (int value : values) {
  //   |     value *= 2;
  //   | }
  //   | System.out.println(values[0]);
  "pro1.s06.foreach": {
    // EN: Each int element is copied into the loop variable. Assigning to value does not replace the element in the array.
    "explanationDa": 'Hvert int-element kopieres over i løkkevariablen. At tildele value en værdi erstatter ikke elementet i arrayet.',
    // EN: 4
    "options.option-1": '4',
    // EN: 2
    "options.option-2": '2',
    // EN: 8
    "options.option-3": '8',
    // EN: It does not compile
    "options.option-4": 'Det kompilerer ikke',
  },
  // ── pro1.s06.index (single-select)
  // Prompt: What does this print?
  //   | int[] points = {4, 7, 9};
  //   | points[1] += 2;
  //   | System.out.println(points[1]);
  "pro1.s06.index": {
    // EN: Index 1 initially contains 7. The compound assignment adds 2 and stores 9 back at index 1.
    "explanationDa": 'Indeks 1 indeholder oprindeligt 7. Den sammensatte tildeling lægger 2 til og gemmer 9 igen på indeks 1.',
    // EN: 4
    "options.option-1": '4',
    // EN: 7
    "options.option-2": '7',
    // EN: 9
    "options.option-3": '9',
    // EN: It throws ArrayIndexOutOfBoundsException
    "options.option-4": 'Den kaster ArrayIndexOutOfBoundsException',
  },
  // ── pro1.s06.indexed-update (code-completion)
  // Prompt: Double each stored element of values.
  //   | for (int i = 0; i < {{limit}}; i++) {
  //   |     {{target}} *= 2;
  //   | }
  "pro1.s06.indexed-update": {
    // EN: Arrays expose the length field. values[i] is the storage location to update.
    "explanationDa": 'Arrays stiller length-feltet til rådighed. values[i] er den lagerplads, der skal opdateres.',
  },
  // ── pro1.s06.jagged (single-select)
  // Prompt: What does this print?
  //   | int[][] bins = {{5, 6, 7}, {8}};
  //   | System.out.println(bins[1].length);
  "pro1.s06.jagged": {
    // EN: Index 1 selects the second row, which contains only the value 8 and has length 1.
    "explanationDa": 'Indeks 1 vælger den anden række, som kun indeholder værdien 8 og har længden 1.',
    // EN: 3
    "options.option-1": '3',
    // EN: 2
    "options.option-2": '2',
    // EN: 1
    "options.option-3": '1',
    // EN: It throws ArrayIndexOutOfBoundsException
    "options.option-4": 'Den kaster ArrayIndexOutOfBoundsException',
  },
  // ── pro1.s06.practice-array-roles (matching)
  // Prompt: Match each array expression to what it reads. The array is not empty.
  "pro1.s06.practice-array-roles": {
    // EN: Array indexes start at 0 and length is the number of slots.
    "explanationDa": 'Arrayindeks starter ved 0, og length er antallet af pladser.',
    // EN: Last item / Sidste element
    "targets.job-2": 'Sidste element',
    // EN: Number of slots / Antal pladser
    "targets.job-3": 'Antal pladser',
    // EN: First item / Første element
    "targets.job-1": 'Første element',
  },
  // ── pro1.s06.practice-copy-element (code-completion)
  // Prompt: Write one assignment that copies element i from source to the same index in copy.
  //   | for (int i = 0; i < source.length; i++) {
  //   | {{assignment}}
  //   | }
  "pro1.s06.practice-copy-element": {
    // EN: The indexed assignment writes into copy, leaving source unchanged.
    "explanationDa": 'Den indekserede tildeling skriver i copy og lader source være uændret.',
  },
  // ── pro1.s06.reverse (code-completion)
  // Prompt: Print every element of values in reverse order, including index 0.
  //   | for (int i = {{first}}; {{test}}; i--) {
  //   |     System.out.println(values[i]);
  //   | }
  "pro1.s06.reverse": {
    // EN: Start at the last valid index and continue until index 0 has been processed.
    "explanationDa": 'Start ved det sidste gyldige indeks, og fortsæt, indtil indeks 0 er behandlet.',
  },
  // ── pro1.s07.accessor (single-select)
  // Prompt: Given record Ticket(int seat, String zone) {}, which expression calls the generated public accessor for seat on Ticket ticket?
  "pro1.s07.accessor": {
    // EN: The generated public accessor is named exactly like the record component.
    "explanationDa": 'Den genererede offentlige læsemetode har samme navn som record-komponenten.',
    // EN: ticket.getSeat()
    "options.option-1": 'ticket.getSeat()',
    // EN: ticket.seat()
    "options.option-2": 'ticket.seat()',
    // EN: ticket.seat
    "options.option-3": 'ticket.seat',
    // EN: Ticket.seat()
    "options.option-4": 'Ticket.seat()',
  },
  // ── pro1.s07.argument (single-select)
  // Prompt: What does twice(5) return?
  //   | static int twice(int n) {
  //   |     return 2 * n;
  //   | }
  "pro1.s07.argument": {
    // EN: The argument 5 is bound to n. The method returns the product 2 × 5.
    "explanationDa": 'Argumentet 5 bindes til n. Metoden returnerer produktet 2 × 5.',
    // EN: 5
    "options.option-1": '5',
    // EN: 7
    "options.option-2": '7',
    // EN: 10
    "options.option-3": '10',
    // EN: Nothing
    "options.option-4": 'Intet',
  },
  // ── pro1.s07.call (single-select)
  // Prompt: What does the method call clamp(9, 6) return?
  //   | static int clamp(int value, int max) {
  //   |     if (value > max) return max;
  //   |     return value;
  //   | }
  "pro1.s07.call": {
    // EN: value is 9 and max is 6. The early return gives max when value is larger.
    "explanationDa": 'value er 9, og max er 6. Den tidlige return giver max, når value er større.',
    // EN: 6
    "options.option-1": '6',
    // EN: 9
    "options.option-2": '9',
    // EN: 15
    "options.option-3": '15',
    // EN: 3
    "options.option-4": '3',
  },
  // ── pro1.s07.equality (single-select)
  // Prompt: What is printed?
  //   | record Point(int x, int y) {}
  //   | Point a = new Point(2, 3);
  //   | Point b = new Point(2, 3);
  //   | System.out.println((a == b) + " " + a.equals(b));
  "pro1.s07.equality": {
    // EN: The two constructor calls create distinct objects. The generated record equals method compares the component values.
    "explanationDa": 'De to konstruktørkald opretter forskellige objekter. Den genererede record-equals-metode sammenligner komponenternes værdier.',
    // EN: false false
    "options.option-1": 'false false',
    // EN: true true
    "options.option-2": 'true true',
    // EN: true false
    "options.option-3": 'true false',
    // EN: false true
    "options.option-4": 'false true',
  },
  // ── pro1.s07.method (code-completion)
  // Prompt: Complete the method declaration and expression so total(new Order(3, 5)) returns 15.
  //   | record Order(int units, int unitPrice) {}
  //   |
  //   | static {{type}} total(Order order) {
  //   |     return order.units() * {{price}};
  //   | }
  "pro1.s07.method": {
    // EN: The product is an int and the accessor for the unitPrice component is unitPrice().
    "explanationDa": 'Produktet er en int, og accessoren for komponenten unitPrice er unitPrice().',
  },
  // ── pro1.s07.mutable-component (single-select)
  // Prompt: The record Bag has a component ArrayList<String> items. What can bag.items().add("pen") do?
  "pro1.s07.mutable-component": {
    // EN: The component reference is fixed. Its ArrayList can still be modified.
    "explanationDa": 'Komponentreferencen er fast, men dens ArrayList kan stadig ændres.',
    // EN: It fails because the record accessor is private
    "options.option-1": 'Det mislykkes, fordi record-accessoren er private',
    // EN: It can mutate the list held by the record
    "options.option-2": 'Den kan ændre den liste, recorden holder',
    // EN: It reassigns the record component
    "options.option-3": 'Den omtildeler record-komponenten en ny værdi',
    // EN: It copies the bag and mutates only the copy
    "options.option-4": 'Den kopierer bag og ændrer kun kopien',
  },
  // ── pro1.s07.new-record (code-completion)
  // Prompt: Construct and return a Label from the two parameters.
  //   | record Label(String caption, int priority) {}
  //   |
  //   | static Label make(String text, int rank) {
  //   |     return {{constructor}}(text, {{priority}});
  //   | }
  "pro1.s07.new-record": {
    // EN: A new record uses new and supplies its components in declaration order.
    "explanationDa": 'En ny record oprettes med new, og komponenterne angives i deklarationsrækkefølge.',
  },
  // ── pro1.s07.practice-record-roles (matching)
  // Prompt: Match each code fragment to its role.
  "pro1.s07.practice-record-roles": {
    // EN: The record header declares the component, new creates a value, and the accessor returns the component value.
    "explanationDa": 'Record-headeren deklarerer komponenten, new skaber en værdi, og accessoren returnerer komponentens værdi.',
    // EN: Constructs an instance / Opretter en instans
    "targets.job-2": 'Opretter en instans',
    // EN: Reads a component / Læser en komponent
    "targets.job-3": 'Læser en komponent',
    // EN: Declares the record / Deklarerer recorden
    "targets.job-1": 'Deklarerer recorden',
  },
  // ── pro1.s07.practice-record-total (code-completion)
  // Prompt: Return the product of the two record components in one statement.
  //   | record Order(int units, int price) {}
  //   | static int total(Order order) {
  //   | {{statement}}
  //   | }
  "pro1.s07.practice-record-total": {
    // EN: Call the generated accessor for each component.
    "explanationDa": 'Kald den genererede accessor for hver komponent.',
  },
  // ── pro1.s08.list-methods (matrix)
  // Prompt: Decide what the ArrayList methods do.
  "pro1.s08.list-methods": {
    // EN: add appends, set replaces in place and indexOf returns the first matching index or −1.
    "explanationDa": 'add tilføjer sidst, set erstatter på stedet, og indexOf returnerer det første matchende indeks eller −1.',
    // EN: add(value) appends a value at the end.
    "rows.row-1": 'add(value) tilføjer en værdi til sidst.',
    // EN: set(i, value) increases size() by one.
    "rows.row-2": 'set(i, value) øger size() med én.',
    // EN: indexOf(value) returns −1 when no match exists.
    "rows.row-3": 'indexOf(value) returnerer −1, når der ikke findes et match.',
    // EN: True
    "columns.True": 'Sandt',
    // EN: False
    "columns.False": 'Falsk',
  },
  // ── pro1.s08.list-read (code-completion)
  // Prompt: Sum all the values in ArrayList<Integer> marks using an indexed loop.
  //   | int sum = 0;
  //   | for (int i = 0; i < {{limit}}; i++) {
  //   |     sum += {{read}};
  //   | }
  "pro1.s08.list-read": {
    // EN: An ArrayList provides size() for its element count and get(i) for indexed access.
    "explanationDa": 'En ArrayList giver size() til elementantallet og get(i) til indekseret adgang.',
  },
  // ── pro1.s08.mutate (single-select)
  // Prompt: What is printed?
  //   | var stops = new ArrayList<>(List.of("A", "B", "A"));
  //   | stops.set(2, "C");
  //   | stops.remove(0);
  //   | System.out.println(stops);
  "pro1.s08.mutate": {
    // EN: set(2, "C") replaces the element at index 2 with C. Removing index 0 then shifts B and C one position left.
    "explanationDa": 'set(2, "C") erstatter elementet på indeks 2 med C. Fjernelsen af indeks 0 flytter derefter B og C én plads mod venstre.',
    // EN: [B, C]
    "options.option-1": '[B, C]',
    // EN: [C, B]
    "options.option-2": '[C, B]',
    // EN: [A, C]
    "options.option-3": '[A, C]',
    // EN: [A, C, B]
    "options.option-4": '[A, C, B]',
  },
  // ── pro1.s08.practice-list-first (code-completion)
  // Prompt: Return the first entry in names, or null when the list is empty. Write the return statement using a ternary expression.
  //   | static String first(List<String> names) {
  //   | {{statement}}
  //   | }
  "pro1.s08.practice-list-first": {
    // EN: Check for an empty list before accessing index 0.
    "explanationDa": 'Tjek, om listen er tom, før indeks 0 tilgås.',
  },
  // ── pro1.s08.practice-list-roles (matching)
  // Prompt: Match each list operation to what it does.
  "pro1.s08.practice-list-roles": {
    // EN: add appends here, set replaces without changing length, and remove(0) removes the item by index.
    "explanationDa": 'add tilføjer her sidst, set erstatter uden at ændre længden, og remove(0) fjerner elementet efter indeks.',
    // EN: Replaces the first element / Erstatter første element
    "targets.job-2": 'Erstatter første element',
    // EN: Removes the first element / Fjerner første element
    "targets.job-3": 'Fjerner første element',
    // EN: Appends an element / Tilføjer sidst
    "targets.job-1": 'Tilføjer sidst',
  },
};
