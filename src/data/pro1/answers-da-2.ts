import type { DanishOverlay } from '../danish-overlay';

/** Danish for PRO1 bank questions written before the bilingual builders (part 2). */
export const pro1AnswersDa2: DanishOverlay = {
  // ── pro1.s09.unchecked (single-select, retained for saved attempts)
  // Prompt: Which exception is unchecked?
  "pro1.s09.unchecked": {
    "explanationDa": 'NumberFormatException nedarver fra RuntimeException. De øvrige nævnte undtagelser er kontrollerede.',
    "options.option-1": 'IOException',
    "options.option-2": 'InterruptedException',
    "options.option-3": 'NumberFormatException',
    "options.option-4": 'ClassNotFoundException',
  },
  // ── pro1.s09.specific-first (single-select, retained for saved attempts)
  // Prompt: Which catch order is valid for code that can throw IOException or FileNotFoundException?
  "pro1.s09.specific-first": {
    "explanationDa": 'FileNotFoundException er en undertype af IOException. Fang den specifikke undertype først, så dens handler ikke bliver utilgængelig.',
    "options.option-1": 'IOException og derefter FileNotFoundException',
    "options.option-2": 'FileNotFoundException og derefter IOException',
    "options.option-3": 'Begge rækkefølger er gyldige',
    "options.option-4": 'De kan kun håndteres i separate try-blokke',
  },
  // ── pro1.s09.propagation (matrix, retained for saved attempts)
  // Prompt: Mark each statement about exception handling.
  "pro1.s09.propagation": {
    "explanationDa": 'Undtagelser kan sendes videre gennem metodekald. finally udføres normalt ved begge afslutningsveje, og en catch-blok kan selv kaste en undtagelse.',
    "rows.row-1": 'En matchende catch-blok kan håndtere en undtagelse, der kastes af en kaldt metode.',
    "rows.row-2": 'En finally-blok udføres kun, hvis der opstår en undtagelse.',
    "rows.row-3": 'En catch-blok kan kaste en anden undtagelse.',
    "columns.True": 'Sandt',
    "columns.False": 'Falsk',
  },
  // ── pro1.s08.remove-int (single-select)
  // Prompt: Which call removes the value 6 from the list, even when 6 is not its index?
  //   | ArrayList<Integer> codes = new ArrayList<>(List.of(6, 9, 12));
  "pro1.s08.remove-int": {
    // EN: Integer.valueOf(6) selects the remove(Object) overload. A primitive int would select remove by index.
    "explanationDa": 'Integer.valueOf(6) vælger overbelastningen remove(Object). En primitiv int ville i stedet vælge fjernelse efter indeks.',
    // EN: codes.remove(6)
    "options.option-1": 'codes.remove(6)',
    // EN: codes.remove(Integer.valueOf(6))
    "options.option-2": 'codes.remove(Integer.valueOf(6))',
    // EN: codes.remove("6")
    "options.option-3": 'codes.remove("6")',
    // EN: codes.set(6, null)
    "options.option-4": 'codes.set(6, null)',
  },
  // ── pro1.s08.remove-shift (single-select)
  // Prompt: What does names.get(1) return after the removal?
  //   | var names = new ArrayList<>(List.of("Jo", "Kai", "Lin"));
  //   | names.remove(0);
  "pro1.s08.remove-shift": {
    // EN: Removing index 0 shifts Kai to index 0 and Lin to index 1.
    "explanationDa": 'Når indeks 0 fjernes, rykker Kai til indeks 0, og Lin rykker til indeks 1.',
    // EN: Jo
    "options.option-1": 'Jo',
    // EN: Kai
    "options.option-2": 'Kai',
    // EN: Lin
    "options.option-3": 'Lin',
    // EN: null
    "options.option-4": 'null',
  },
  // ── pro1.s08.wrapper (single-select)
  // Prompt: Which is a valid declaration for a resizable list of integer values?
  "pro1.s08.wrapper": {
    // EN: Generic type arguments must be reference types. Integer is the wrapper type for int.
    "explanationDa": 'Typeargumenter i generiske typer skal være referencetyper. Integer er wrapper-typen for int.',
    // EN: ArrayList<int> values = new ArrayList<>();
    "options.option-1": 'ArrayList<int> values = new ArrayList<>();',
    // EN: int[] values = new ArrayList<>();
    "options.option-2": 'int[] values = new ArrayList<>();',
    // EN: ArrayList<Integer> values = new ArrayList<>();
    "options.option-3": 'ArrayList<Integer> values = new ArrayList<>();',
    // EN: ArrayList<Integer> values = new int[4];
    "options.option-4": 'ArrayList<Integer> values = new int[4];',
  },
  // ── pro1.s09.catch-order (single-select)
  // Prompt: What is printed, in order?
  //   | try {
  //   |     System.out.print("A");
  //   |     Integer.parseInt("six");
  //   |     System.out.print("B");
  //   | } catch (NumberFormatException e) {
  //   |     System.out.print("C");
  //   | } finally {
  //   |     System.out.print("F");
  //   | }
  "pro1.s09.catch-order": {
    // EN: A prints first. Parsing throws NumberFormatException before B is reached. The catch prints C and finally prints F.
    "explanationDa": 'A udskrives først. Konverteringen kaster NumberFormatException, før B nås. catch-blokken udskriver C, og finally udskriver F.',
    // EN: ABF
    "options.option-1": 'ABF',
    // EN: ACF
    "options.option-2": 'ACF',
    // EN: AF
    "options.option-3": 'AF',
    // EN: AC
    "options.option-4": 'AC',
  },
  // ── pro1.s09.checked (single-select)
  // Prompt: A method calls another method that declares IOException. What must this method do so the compiler accepts the call?
  "pro1.s09.checked": {
    // EN: IOException is checked, so the caller must handle it or declare that it may propagate.
    "explanationDa": 'IOException er en kontrolleret undtagelse, så den kaldende metode skal håndtere den eller deklarere, at den kan sendes videre.',
    // EN: Always extend IOException
    "options.option-1": 'Udvid altid IOException',
    // EN: Wrap the call in a finally block
    "options.option-2": 'Pak kaldet ind i en finally-blok',
    // EN: Only add a Javadoc @throws tag
    "options.option-3": 'Tilføj kun et @throws-tag i Javadoc',
    // EN: Catch the exception or declare it with throws
    "options.option-4": 'Fang undtagelsen, eller deklarér den med throws',
  },
  // ── pro1.s09.throw (code-completion)
  // Prompt: Declare and raise the checked exception when input is null. Assume IOException is imported.
  //   | static void read(String input) {{declaration}} IOException {
  //   |     if (input == null) {{statement}} new IOException("Missing input");
  //   | }
  "pro1.s09.throw": {
    // EN: The method signature declares a checked exception using throws. The throw statement raises the new exception instance.
    "explanationDa": 'Metodesignaturen deklarerer en kontrolleret undtagelse med throws. throw-sætningen kaster den nye undtagelsesinstans.',
  },
  // ── pro1.s10.alias (single-select)
  // Prompt: What value does a.value contain after this code runs?
  //   | class Meter { int value; }
  //   | Meter a = new Meter();
  //   | Meter b = a;
  //   | b.value = 7;
  "pro1.s10.alias": {
    // EN: Both references point to the same Meter object. Changing its field through b is visible through a.
    "explanationDa": 'Begge referencer peger på det samme Meter-objekt. En ændring af feltet via b er synlig via a.',
    // EN: 0
    "options.option-1": '0',
    // EN: 7
    "options.option-2": '7',
    // EN: null
    "options.option-3": 'null',
    // EN: It depends on whether the fields are static
    "options.option-4": 'Det afhænger af, om felterne er static',
  },
  // ── pro1.s10.class-diagram (single-select)
  // Prompt: Which Java method matches the operation in this UML class?
  "pro1.s10.class-diagram": {
    // EN: A plus sign marks public visibility. freeSeats takes no parameters and its return type is int.
    "explanationDa": 'Et plustegn angiver public-adgang. freeSeats tager ingen parametre, og returtypen er int.',
    // EN: private int freeSeats()
    "options.option-1": 'private int freeSeats()',
    // EN: public void freeSeats(int seats)
    "options.option-2": 'public void freeSeats(int seats)',
    // EN: public int freeSeats()
    "options.option-3": 'public int freeSeats()',
    // EN: public int seats()
    "options.option-4": 'public int seats()',
  },
  // ── pro1.s10.constructor (code-completion)
  // Prompt: Complete the constructor so each field receives the corresponding argument.
  //   | class Pass {
  //   |     private final int id;
  //   |     private final String owner;
  //   |
  //   |     Pass(int id, String owner) {
  //   |         {{idField}} = id;
  //   |         {{ownerField}} = owner;
  //   |     }
  //   | }
  "pro1.s10.constructor": {
    // EN: The parameters shadow the fields. Qualifying the left sides with this assigns to the object’s fields.
    "explanationDa": 'Parametrene skygger for felterne. Når venstresiderne kvalificeres med this, tildeles værdierne objektets felter.',
  },
  // ── pro1.s10.encapsulation (single-select)
  // Prompt: Which change lets the class enforce that capacity is always positive?
  "pro1.s10.encapsulation": {
    // EN: Private access keeps other classes from writing capacity directly. The class can then validate on every write.
    "explanationDa": 'Privat adgang forhindrer andre klasser i at skrive direkte til capacity. Klassen kan derefter validere ved hver skrivning.',
    // EN: Make capacity a public field
    "options.option-1": 'Gør capacity til et offentligt felt',
    // EN: Store capacity in a public static field
    "options.option-2": 'Gem capacity i et offentligt static-felt',
    // EN: Validate capacity in the constructor and in any method that updates the private field
    "options.option-3": 'Validér capacity i konstruktøren og i enhver metode, der opdaterer det private felt',
    // EN: Set capacity directly from main
    "options.option-4": 'Sæt capacity direkte fra main',
  },
  // ── pro1.s10.practice-access-roles (matching)
  // Prompt: Match each Java declaration to its role.
  "pro1.s10.practice-access-roles": {
    // EN: The field holds state, a getter reads it, and a setter may validate before changing it.
    "explanationDa": 'Feltet holder tilstand, en getter læser den, og en setter kan validere, før den ændrer den.',
    // EN: Reads the value / Læser værdien
    "targets.job-2": 'Læser værdien',
    // EN: Receives a new value / Modtager en ny værdi
    "targets.job-3": 'Modtager en ny værdi',
    // EN: Private field / Privat felt
    "targets.job-1": 'Privat felt',
  },
  // ── pro1.s10.practice-square-constructor (code-completion)
  // Prompt: Assign the argument side to the private field side in one statement.
  //   | class Square {
  //   |     private int side;
  //   |     Square(int side) {
  //   | {{assignment}}
  //   |     }
  //   | }
  "pro1.s10.practice-square-constructor": {
    // EN: The parameter shadows the field, so this selects the instance field.
    "explanationDa": 'Parameteren skygger for feltet, så this vælger instansfeltet.',
  },
  // ── pro1.s10.separate-instances (single-select)
  // Prompt: What is printed?
  //   | class Lamp { boolean active; }
  //   | Lamp a = new Lamp();
  //   | Lamp b = new Lamp();
  //   | a.active = true;
  //   | System.out.println(b.active);
  "pro1.s10.separate-instances": {
    // EN: The two new expressions create independent instances. Setting a.active leaves b.active at its default false.
    "explanationDa": 'De to new-udtryk opretter uafhængige instanser. Når a.active sættes, forbliver b.active på standardværdien false.',
    // EN: false
    "options.option-1": 'false',
    // EN: true
    "options.option-2": 'true',
    // EN: null
    "options.option-3": 'null',
    // EN: The variables cannot refer to two instances
    "options.option-4": 'Variablerne kan ikke referere til to instanser',
  },
  // ── pro1.s10.setter (code-completion)
  // Prompt: Store an incoming value that has already passed validation.
  //   | private int level;
  //   |
  //   | public void setLevel(int level) {
  //   |     {{field}} = {{parameter}};
  //   | }
  "pro1.s10.setter": {
    // EN: The reference this.level selects the field, and the unqualified level selects the parameter.
    "explanationDa": 'Referencen this.level vælger feltet, og den ukvalificerede level vælger parameteren.',
  },
  // ── pro1.s11.constructor-chaining (code-completion)
  // Prompt: Have the no-argument constructor delegate to the int constructor with a default capacity of 8.
  //   | class Shelf {
  //   |     private final int capacity;
  //   |
  //   |     Shelf() {
  //   |         {{delegate}}(8);
  //   |     }
  //   |
  //   |     Shelf(int capacity) {
  //   |         {{target}} = capacity;
  //   |     }
  //   | }
  "pro1.s11.constructor-chaining": {
    // EN: this(8) calls the overloaded constructor. That constructor initializes the instance field.
    "explanationDa": 'this(8) kalder den overbelastede konstruktør. Den konstruktør initialiserer instansfeltet.',
  },
  // ── pro1.s11.instance-field (single-select)
  // Prompt: Why does the following method fail to compile?
  //   | class Account {
  //   |     private String name;
  //   |     static String label() { return name; }
  //   | }
  "pro1.s11.instance-field": {
    // EN: A static call has no current object. It must read name through an explicit instance, or the method can be made an instance method.
    "explanationDa": 'Et static-kald har ikke noget aktuelt objekt. Det skal læse name via en eksplicit instans, eller metoden kan gøres til en instansmetode.',
    // EN: Static code needs an instance before it can read an instance field
    "options.option-1": 'Static-kode kræver en instans, før den kan læse et instansfelt',
    // EN: A final field is required for String
    "options.option-2": 'Der kræves et final-felt for String',
    // EN: A static method cannot return a value
    "options.option-3": 'En static-metode kan ikke returnere en værdi',
    // EN: Private fields are invisible to every method
    "options.option-4": 'Private felter er usynlige for alle metoder',
  },
  // ── pro1.s11.overload (single-select)
  // Prompt: Which method can be added alongside int total(int count) as an overload?
  "pro1.s11.overload": {
    // EN: Overload resolution depends on the parameter list. A changed return type or parameter name does not create a different signature.
    "explanationDa": 'Valget af overbelastning afhænger af parameterlisten. En ændret returtype eller et ændret parameternavn skaber ikke en ny signatur.',
    // EN: double total(int count)
    "options.option-1": 'double total(int count)',
    // EN: int total(int quantity)
    "options.option-2": 'int total(int quantity)',
    // EN: void total(int count)
    "options.option-3": 'void total(int count)',
    // EN: int total(int count, int price)
    "options.option-4": 'int total(int count, int price)',
  },
  // ── pro1.s11.practice-default-constructor (code-completion)
  // Prompt: Delegate to the other constructor with a default size of 8.
  //   | class Box {
  //   |     Box() {
  //   | {{statement}}
  //   |     }
  //   |     Box(int size) { /* initialize size */ }
  //   | }
  "pro1.s11.practice-default-constructor": {
    // EN: this(...) invokes another constructor of the same class.
    "explanationDa": 'this(...) kalder en anden konstruktør i samme klasse.',
  },
  // ── pro1.s11.practice-instance-vs-class (matching)
  // Prompt: Match each member to what it represents.
  "pro1.s11.practice-instance-vs-class": {
    // EN: A static field is shared; an instance field belongs to an object.
    "explanationDa": 'Et static-felt er fælles; et instansfelt tilhører et objekt.',
    // EN: Stored per instance / Gemmes pr. instans
    "targets.job-2": 'Gemmes pr. instans',
    // EN: Writes to the current object / Skriver til det aktuelle objekt
    "targets.job-3": 'Skriver til det aktuelle objekt',
    // EN: Shared by the class / Fælles for klassen
    "targets.job-1": 'Fælles for klassen',
  },
  // ── pro1.s11.printing (single-select)
  // Prompt: If badge.toString() returns "VIP", what does System.out.println(badge) print?
  "pro1.s11.printing": {
    // EN: When printing a non-null object, println obtains its string representation using toString().
    "explanationDa": 'Når et objekt, der ikke er null, udskrives, henter println dets strengrepræsentation via toString().',
    // EN: Badge@<hash>
    "options.option-1": 'Badge@<hash>',
    // EN: VIP
    "options.option-2": 'VIP',
    // EN: toString()
    "options.option-3": 'toString()',
    // EN: null
    "options.option-4": 'null',
  },
  // ── pro1.s11.static-counter (single-select)
  // Prompt: What does Counter.created contain afterwards?
  //   | class Counter {
  //   |     static int created;
  //   |     Counter() { created++; }
  //   | }
  //   | Counter a = new Counter();
  //   | Counter b = new Counter();
  //   | b = a;
  "pro1.s11.static-counter": {
    // EN: Each constructor call increments the same class field. Reassigning b does not undo the second construction.
    "explanationDa": 'Hvert konstruktørkald øger det samme klassefelt. En ny tildeling til b ruller ikke den anden oprettelse tilbage.',
    // EN: 0
    "options.option-1": '0',
    // EN: 1
    "options.option-2": '1',
    // EN: 2
    "options.option-3": '2',
    // EN: 3
    "options.option-4": '3',
  },
  // ── pro1.s11.value-methods (matrix)
  // Prompt: Mark each statement about common object methods.
  "pro1.s11.value-methods": {
    // EN: A class can define a string representation and value equality. Hash collisions between unequal objects are allowed.
    "explanationDa": 'En klasse kan definere en strengrepræsentation og værdilighed. Hash-kollisioner mellem objekter, der ikke er ens, er tilladt.',
    // EN: Object.toString() can be overridden to produce a readable description.
    "rows.row-1": 'Object.toString() kan overskrives for at give en læsbar beskrivelse.',
    // EN: When a.equals(b) is true, a.hashCode() and b.hashCode() must be equal.
    "rows.row-2": 'Når a.equals(b) er true, skal a.hashCode() og b.hashCode() være ens.',
    // EN: Two distinct objects must have different hash codes.
    "rows.row-3": 'To forskellige objekter skal have forskellige hash-koder.',
    // EN: True
    "columns.True": 'Sandt',
    // EN: False
    "columns.False": 'Falsk',
  },
  // ── pro1.s12.maintain-link (single-select)
  // Prompt: Club has a list of members. Member also has a single club field. What should addMember update to establish the relationship in both directions?
  "pro1.s12.maintain-link": {
    // EN: Java does not synchronize inverse references automatically. A method establishing the link must keep both representations consistent.
    "explanationDa": 'Java synkroniserer ikke inverse referencer automatisk. En metode, der opretter forbindelsen, skal holde begge repræsentationer konsistente.',
    // EN: Only the list in Club
    "options.option-1": 'Kun listen i Club',
    // EN: Only the club field in Member
    "options.option-2": 'Kun club-feltet i Member',
    // EN: Neither field if both classes have equals
    "options.option-3": 'Ingen af felterne, hvis begge klasser har equals',
    // EN: The list in Club and the club field in Member
    "options.option-4": 'Listen i Club og club-feltet i Member',
  },
  // ── pro1.s12.many-both (single-select)
  // Prompt: How many workshops may one participant attend?
  "pro1.s12.many-both": {
    // EN: The multiplicity at Workshop is 0..*. Both directions allow multiple links in this diagram.
    "explanationDa": 'Multipliciteten ved Workshop er 0..*. Begge retninger tillader flere forbindelser i dette diagram.',
    // EN: Exactly one
    "options.option-1": 'Præcis én',
    // EN: At most one
    "options.option-2": 'Højst én',
    // EN: Any number, including zero
    "options.option-3": 'Et vilkårligt antal, også nul',
    // EN: Two or more
    "options.option-4": 'To eller flere',
  },
  // ── pro1.s12.multiple (code-completion)
  // Prompt: Complete the field types for one leader and zero or more members.
  //   | class Team {
  //   |     private {{leader}} leader;
  //   |     private final {{members}} members = new ArrayList<>();
  //   | }
  "pro1.s12.multiple": {
    // EN: Use a single Member reference for the leader and a collection of Member references for the members.
    "explanationDa": 'Brug en enkelt Member-reference til lederen og en samling af Member-referencer til medlemmerne.',
  },
  // ── pro1.s12.one-many (single-select)
  // Prompt: What is the exact multiplicity of Library for one Book in this diagram?
  "pro1.s12.one-many": {
    // EN: The 1 at the Library end says each Book is linked to exactly one Library. The 0..* at the Book end is read from a Library.
    "explanationDa": '1-tallet i Library-enden siger, at hver Book er knyttet til præcis én Library-instans. 0..* i Book-enden læses fra en Library.',
    // EN: It belongs to exactly one Library
    "options.option-1": 'Den hører til præcis én Library',
    // EN: It belongs to zero or more libraries
    "options.option-2": 'Den hører til nul eller flere Library-objekter',
    // EN: It belongs to at most one Library
    "options.option-3": 'Den hører til højst én Library',
    // EN: It stores exactly one other Book
    "options.option-4": 'Den gemmer præcis én anden Book',
  },
  // ── pro1.s12.optional (single-select)
  // Prompt: Which statement follows from the diagram?
  "pro1.s12.optional": {
    // EN: The 0..1 next to Locker is the number of lockers one member may have.
    "explanationDa": '0..1 ved Locker angiver, hvor mange skabe ét medlem må have.',
    // EN: A member may have one locker or none
    "options.option-1": 'Et medlem kan have ét skab eller ingen',
    // EN: A member must have one locker
    "options.option-2": 'Et medlem skal have ét skab',
    // EN: A member must have two lockers
    "options.option-3": 'Et medlem skal have to skabe',
    // EN: A member can have any number of lockers
    "options.option-4": 'Et medlem kan have et vilkårligt antal skabe',
  },
  // ── pro1.s12.practice-members-collection (code-completion)
  // Prompt: Initialize the private list of Member objects with an empty ArrayList. Type only the expression.
  //   | private final List<Member> members = {{initialization}};
  "pro1.s12.practice-members-collection": {
    // EN: Declare the List and instantiate a concrete ArrayList.
    "explanationDa": 'Deklarér List og opret en konkret ArrayList.',
  },
  // ── pro1.s12.practice-multiplicity-matching (matching)
  // Prompt: Match each UML multiplicity to its meaning.
  "pro1.s12.practice-multiplicity-matching": {
    // EN: The lower and upper bounds are inclusive; * means there is no upper limit.
    "explanationDa": 'Nedre og øvre grænse er inklusive; * betyder, at der ikke er nogen øvre grænse.',
    // EN: Exactly one / Præcis én
    "targets.job-2": 'Præcis én',
    // EN: Zero or more / Nul eller flere
    "targets.job-3": 'Nul eller flere',
    // EN: Optional single link / Højst én forbindelse
    "targets.job-1": 'Højst én forbindelse',
  },
  // ── pro1.s12.read-multiplicity (matrix)
  // Prompt: Mark each statement about UML multiplicity.
  "pro1.s12.read-multiplicity": {
    // EN: The ends of a multiplicity range are inclusive. * leaves the upper bound open.
    "explanationDa": 'Enderne af et multiplicitetsinterval er inklusive. * lader den øvre grænse være åben.',
    // EN: 1..* permits zero links.
    "rows.row-1": '1..* tillader nul forbindelser.',
    // EN: 0..1 permits exactly two links.
    "rows.row-2": '0..1 tillader præcis to forbindelser.',
    // EN: 2..4 permits three links.
    "rows.row-3": '2..4 tillader tre forbindelser.',
    // EN: True
    "columns.True": 'Sandt',
    // EN: False
    "columns.False": 'Falsk',
  },
  // ── pro1.s13.classify (categorisation)
  // Prompt: Classify each described design relationship.
  "pro1.s13.classify": {
    // EN: Distinguish temporary use, a lasting link, shared whole–part grouping, and exclusive whole–part ownership.
    "explanationDa": 'Skeln mellem midlertidig brug, en varig forbindelse, fælles helhed–del-gruppering og eksklusivt helhed–del-ejerskab.',
    // EN: A report formatter receives a Clock for one call and keeps no reference.
    "tiles.example-1": 'En rapportformaterer modtager en Clock til ét kald og gemmer ingen reference.',
    // EN: A driver keeps a reference to a currently assigned vehicle, with neither treated as a part of the other.
    "tiles.example-2": 'En chauffør holder en reference til et køretøj, som chaufføren aktuelt har fået tildelt, uden at nogen af dem betragtes som en del af den anden.',
    // EN: A playlist groups tracks that also exist independently and can appear in other playlists.
    "tiles.example-3": 'En spilleliste grupperer numre, der også findes selvstændigt, og som kan optræde på andre spillelister.',
    // EN: An order owns line items created only within it. The items belong to that order for their entire lifetime.
    "tiles.example-4": 'En ordre ejer ordrelinjer, der kun oprettes i den. Linjerne tilhører ordren i hele deres levetid.',
    // EN: Dependency
    "categories.category-1": 'Afhængighed',
    // EN: Association
    "categories.category-2": 'Association',
    // EN: Aggregation
    "categories.category-3": 'Aggregering',
    // EN: Composition
    "categories.category-4": 'Komposition',
  },
  // ── pro1.s13.defensive-copy (single-select)
  // Prompt: The getter returns new ArrayList<>(entries), and Entry objects are mutable. What can the caller still change via the returned list?
  "pro1.s13.defensive-copy": {
    // EN: Copying the outer list makes a shallow copy. The lists are different objects but still hold references to the same Entry objects.
    "explanationDa": 'En kopi af den ydre liste er en overfladisk kopi. Listerne er forskellige objekter, men indeholder stadig referencer til de samme Entry-objekter.',
    // EN: The original list structure
    "options.option-1": 'Den oprindelige listestruktur',
    // EN: Neither the original elements nor the original structure
    "options.option-2": 'Hverken de oprindelige elementer eller den oprindelige struktur',
    // EN: The state of an Entry shared by both lists
    "options.option-3": 'Tilstanden af en Entry, som begge lister deler',
    // EN: The length of the original list simply by adding to the copy
    "options.option-4": 'Længden af den oprindelige liste blot ved at tilføje til kopien',
  },
  // ── pro1.s13.diamond (single-select)
  // Prompt: What does the filled diamond mean in this model?
  "pro1.s13.diamond": {
    // EN: A filled diamond identifies composition and sits against the whole, which is Notebook here.
    "explanationDa": 'En udfyldt diamant angiver komposition og sidder ved helheden, som her er Notebook.',
    // EN: Page extends Notebook
    "options.option-1": 'Page udvider Notebook',
    // EN: Notebook is the whole and owns its Page parts by composition
    "options.option-2": 'Notebook er helheden og ejer sine Page-dele ved komposition',
    // EN: Notebook uses Page only as a method parameter
    "options.option-3": 'Notebook bruger kun Page som metodeparameter',
    // EN: Page is the whole and owns Notebook by composition
    "options.option-4": 'Page er helheden og ejer Notebook ved komposition',
  },
  // ── pro1.s13.practice-copy-owned-list (code-completion)
  // Prompt: Return a shallow ArrayList copy of entries in one statement. The caller must not be able to change the original list structure.
  //   | List<Entry> getEntries() {
  //   | {{statement}}
  //   | }
  "pro1.s13.practice-copy-owned-list": {
    // EN: The new list has its own structure but still refers to the same item objects.
    "explanationDa": 'Den nye liste har sin egen struktur, men refererer stadig til de samme elementobjekter.',
  },
  // ── pro1.s13.practice-ownership-matching (matching)
  // Prompt: Match each design example to the relationship it illustrates.
  "pro1.s13.practice-ownership-matching": {
    // EN: Temporary use is a dependency; independent shared parts model aggregation; exclusive owned parts model composition.
    "explanationDa": 'Midlertidig brug er en afhængighed; uafhængige fælles dele modellerer aggregering; eksklusivt ejede dele modellerer komposition.',
    // EN: Aggregation
    "targets.job-2": 'Aggregering',
    // EN: Composition / Komposition
    "targets.job-3": 'Komposition',
    // EN: Dependency / Afhængighed
    "targets.job-1": 'Afhængighed',
  },
  // ── pro1.s13.protect-parts (single-select)
  // Prompt: A document should own mutable Section objects. Which getter design avoids leaking a mutable part reference?
  "pro1.s13.protect-parts": {
    // EN: To protect mutable parts, copy the part data as well as the collection or return immutable representations. A read-only list can still expose mutable objects.
    "explanationDa": 'For at beskytte dele, der kan ændres, skal delenes data kopieres såvel som samlingen, eller der skal returneres uforanderlige repræsentationer. En skrivebeskyttet liste kan stadig udlevere objekter, der kan ændres.',
    // EN: Return the internal list
    "options.option-1": 'Returnér den interne liste',
    // EN: Return an unmodifiable view of the internal list of mutable Section objects
    "options.option-2": 'Returnér en uforanderlig visning af den interne liste med Section-objekter, der kan ændres',
    // EN: Return a new list of copies of the Section data
    "options.option-3": 'Returnér en ny liste med kopier af Section-dataene',
    // EN: Return the first Section directly
    "options.option-4": 'Returnér den første Section direkte',
  },
  // ── pro1.s13.shared-parts (single-select)
  // Prompt: What does the hollow diamond represent?
  "pro1.s13.shared-parts": {
    // EN: A hollow diamond marks shared aggregation at the whole end. The speakers in this model can exist independently of the event.
    "explanationDa": 'En hul diamant markerer fælles aggregering ved helhedsenden. Speaker-objekterne i denne model kan eksistere uafhængigt af Event.',
    // EN: Composition with Speaker as the owner
    "options.option-1": 'Komposition med Speaker som ejer',
    // EN: Inheritance from Event to Speaker
    "options.option-2": 'Nedarvning fra Event til Speaker',
    // EN: Dependency from Speaker to Event
    "options.option-3": 'Afhængighed fra Speaker til Event',
    // EN: Aggregation with Event as the whole
    "options.option-4": 'Aggregering med Event som helhed',
  },
  // ── pro1.s13.temporary-use (single-select)
  // Prompt: A method receives an Encoder, calls encode once, and saves no Encoder field. Which relationship does that use show?
  "pro1.s13.temporary-use": {
    // EN: A method parameter used temporarily creates a dependency. It does not establish a persistent object link.
    "explanationDa": 'En metodeparameter, der bruges midlertidigt, skaber en afhængighed. Den opretter ikke en varig objektforbindelse.',
    // EN: Dependency
    "options.option-1": 'Afhængighed',
    // EN: Composition
    "options.option-2": 'Komposition',
    // EN: Aggregation
    "options.option-3": 'Aggregering',
    // EN: Inheritance
    "options.option-4": 'Nedarvning',
  },
  // ── pro1.s14.abstract-interface (matrix)
  // Prompt: Mark each statement about abstract classes and interfaces.
  "pro1.s14.abstract-interface": {
    // EN: Abstract superclasses can initialize shared state. Java classes have at most one direct superclass but may implement multiple interfaces.
    "explanationDa": 'Abstrakte superklasser kan initialisere fælles tilstand. Java-klasser har højst én direkte superklasse, men kan implementere flere interfaces.',
    // EN: An abstract class may declare a constructor.
    "rows.row-1": 'En abstrakt klasse må deklarere en konstruktør.',
    // EN: A class can extend two concrete classes directly.
    "rows.row-2": 'En klasse kan udvide to konkrete klasser direkte.',
    // EN: A class can implement two interfaces.
    "rows.row-3": 'En klasse kan implementere to interfaces.',
    // EN: True
    "columns.True": 'Sandt',
    // EN: False
    "columns.False": 'Falsk',
  },
  // ── pro1.s14.abstract-method (single-select)
  // Prompt: What must a concrete subclass of Shape do if it inherits the abstract method double area()?
  "pro1.s14.abstract-method": {
    // EN: A concrete class must implement all inherited abstract methods that still lack an implementation.
    "explanationDa": 'En konkret klasse skal implementere alle nedarvede abstrakte metoder, der stadig mangler en implementering.',
    // EN: Call area() from its constructor
    "options.option-1": 'Kalde area() fra sin konstruktør',
    // EN: Provide an implementation of area()
    "options.option-2": 'Angive en implementering af area()',
    // EN: Declare Shape as an interface
    "options.option-3": 'Deklarere Shape som et interface',
    // EN: Make area() static
    "options.option-4": 'Gøre area() static',
  },
  // ── pro1.s14.arrow (single-select)
  // Prompt: If the hollow triangle is at Shape, what does the UML generalisation line say?
  "pro1.s14.arrow": {
    // EN: The hollow triangle for generalisation points to the more general class, which is Shape.
    "explanationDa": 'Den hule trekant for generalisering peger på den mere generelle klasse, som er Shape.',
    // EN: Shape is a subclass of Circle
    "options.option-1": 'Shape er en subklasse af Circle',
    // EN: Circle owns Shape by composition
    "options.option-2": 'Circle ejer Shape ved komposition',
    // EN: Circle is a subclass of Shape
    "options.option-3": 'Circle er en subklasse af Shape',
    // EN: Circle temporarily depends on Shape
    "options.option-4": 'Circle afhænger midlertidigt af Shape',
  },
  // ── pro1.s14.base-constructor (code-completion)
  // Prompt: Pass name to the superclass constructor. Assume Asset has only Asset(String name).
  //   | class Video {{relation}} Asset {
  //   |     Video(String name) {
  //   |         {{delegate}}(name);
  //   |     }
  //   | }
  "pro1.s14.base-constructor": {
    // EN: A class inherits from another class using extends. super(name) invokes the superclass constructor.
    "explanationDa": 'En klasse nedarver fra en anden klasse med extends. super(name) kalder superklassens konstruktør.',
  },
  // ── pro1.s14.dispatch (single-select)
  // Prompt: Which value is printed?
  //   | class Badge { String label() { return "base"; } }
  //   | class Gold extends Badge {
  //   |     @Override String label() { return "child"; }
  //   | }
  //   | Badge badge = new Gold();
  //   | System.out.println(badge.label());
  "pro1.s14.dispatch": {
    // EN: The variable is declared as Badge but refers to a Gold object. Java dispatches the overridden instance method to Gold.
    "explanationDa": 'Variablen er deklareret som Badge, men refererer til et Gold-objekt. Java sender kaldet af den overskrevne instansmetode videre til Gold.',
    // EN: base
    "options.option-1": 'base',
    // EN: The assignment fails to compile
    "options.option-2": 'Tildelingen kan ikke kompileres',
    // EN: basechild
    "options.option-3": 'basechild',
    // EN: child
    "options.option-4": 'child',
  },
  // ── pro1.s14.final (single-select)
  // Prompt: Which declaration prevents other classes from extending Report?
  "pro1.s14.final": {
    // EN: A final class cannot be subclassed. The private field only restricts access to the field.
    "explanationDa": 'En final-klasse kan ikke have subklasser. Det private felt begrænser kun adgangen til feltet.',
    // EN: abstract class Report {}
    "options.option-1": 'abstract class Report {}',
    // EN: public class Report {}
    "options.option-2": 'public class Report {}',
    // EN: final class Report {}
    "options.option-3": 'final class Report {}',
    // EN: class Report { private int total; }
    "options.option-4": 'class Report { private int total; }',
  },
  // ── pro1.s14.interface-reference (single-select)
  // Prompt: Printable p refers to an Invoice. Printable declares void print(), while only Invoice declares int total(). Which call is valid through p as declared?
  "pro1.s14.interface-reference": {
    // EN: The declared reference type determines which methods a caller may invoke. The implementing object supplies the runtime implementation of print().
    "explanationDa": 'Den deklarerede referencetype bestemmer, hvilke metoder den kaldende kode kan kalde. Det implementerende objekt leverer køretidsimplementeringen af print().',
    // EN: p.total()
    "options.option-1": 'p.total()',
    // EN: Both calls are valid
    "options.option-2": 'Begge kald er gyldige',
    // EN: p.print()
    "options.option-3": 'p.print()',
    // EN: Neither call is valid
    "options.option-4": 'Ingen af kaldene er gyldige',
  },
  // ── pro1.s14.override (single-select)
  // Prompt: What does @Override help detect at compile time?
  "pro1.s14.override": {
    // EN: The compiler checks that the annotated declaration corresponds to a method supplied by a superclass or interface.
    "explanationDa": 'Compileren kontrollerer, at den annoterede deklaration svarer til en metode, som en superklasse eller et interface leverer.',
    // EN: A subclass constructor calling super
    "options.option-1": 'En subklassekonstruktør, der kalder super',
    // EN: A method declaration that does not actually override or implement an inherited method
    "options.option-2": 'En metodedeklaration, der ikke reelt overskriver eller implementerer en nedarvet metode',
    // EN: Two equal objects returning identical hash codes
    "options.option-3": 'To ens objekter, der returnerer identiske hash-koder',
    // EN: A null passed to an inherited method
    "options.option-4": 'En null, der sendes til en nedarvet metode',
  },
  // ── pro1.s14.practice-inheritance-roles (matching)
  // Prompt: Match each declaration to its role.
  "pro1.s14.practice-inheritance-roles": {
    // EN: Abstract classes describe a common base, extends declares inheritance, and @Override checks that a parent member is overridden.
    "explanationDa": 'Abstrakte klasser beskriver et fælles grundlag, extends deklarerer nedarvning, og @Override kontrollerer, at et medlem i en superklasse overskrives.',
    // EN: Declares a subclass / Deklarerer en subklasse
    "targets.job-2": 'Deklarerer en subklasse',
    // EN: Checks an intended override / Kontrollerer en overskrivning
    "targets.job-3": 'Kontrollerer en tilsigtet overskrivning',
    // EN: Declares a class that cannot be instantiated directly / Kan ikke instantieres direkte
    "targets.job-1": 'Deklarerer en klasse, der ikke kan instantieres direkte',
  },
  // ── pro1.s14.practice-parent-init (code-completion)
  // Prompt: Pass name to the superclass constructor in one statement.
  //   | class Fern extends Plant {
  //   |     Fern(String name) {
  //   | {{statement}}
  //   |     }
  //   | }
  "pro1.s14.practice-parent-init": {
    // EN: super(name) invokes the parent constructor with the name argument.
    "explanationDa": 'super(name) kalder forælderklassens konstruktør med argumentet name.',
  },
  // ── pro1.s14.safe-downcast (single-select)
  // Prompt: Which test guarantees item can be cast to Video and is non-null when the test is true?
  "pro1.s14.safe-downcast": {
    // EN: instanceof Video is true for an instance of Video or a subclass of Video, and false for null.
    "explanationDa": 'instanceof Video er true for en instans af Video eller en subklasse af Video og false for null.',
    // EN: item.getClass() == Asset.class
    "options.option-1": 'item.getClass() == Asset.class',
    // EN: item instanceof Asset
    "options.option-2": 'item instanceof Asset',
    // EN: item instanceof Video
    "options.option-3": 'item instanceof Video',
    // EN: item != null
    "options.option-4": 'item != null',
  },
  // ── pro1.s14.super-call (single-select)
  // Prompt: What does new WeekendFare().price() return?
  //   | class Fare { int price() { return 5; } }
  //   | class WeekendFare extends Fare {
  //   |     @Override int price() { return super.price() + 2; }
  //   | }
  "pro1.s14.super-call": {
    // EN: super.price() invokes Fare.price(), which returns 5. The override adds 2.
    "explanationDa": 'super.price() kalder Fare.price(), som returnerer 5. Overskrivningen lægger 2 til.',
    // EN: 2
    "options.option-1": '2',
    // EN: 5
    "options.option-2": '5',
    // EN: 7
    "options.option-3": '7',
    // EN: It calls itself recursively
    "options.option-4": 'Den kalder sig selv rekursivt',
  },
  // ── pro1.streams.pipeline (single-select)
  // Prompt: What list does this pipeline produce?
  //   | List.of(1, 3, 5).stream()
  //   |     .filter(n -> n > 1)
  //   |     .map(n -> n * 2)
  //   |     .toList();
  "pro1.streams.pipeline": {
    // EN: filter retains 3 and 5. map doubles those values, and toList collects them in their encounter order.
    "explanationDa": 'filter beholder 3 og 5. map fordobler disse værdier, og toList samler dem i den rækkefølge, de optræder i.',
    // EN: [6, 10]
    "options.option-1": '[6, 10]',
    // EN: [3, 5]
    "options.option-2": '[3, 5]',
    // EN: [2, 6, 10]
    "options.option-3": '[2, 6, 10]',
    // EN: [10, 6]
    "options.option-4": '[10, 6]',
  },
  // ── pro1.streams.terminal (single-select)
  // Prompt: Which operation is terminal?
  "pro1.streams.terminal": {
    // EN: count consumes the pipeline and returns a long. The other operations return another stream.
    "explanationDa": 'count forbruger pipelinen og returnerer en long. De andre operationer returnerer en ny stream.',
    // EN: filter
    "options.option-1": 'filter',
    // EN: map
    "options.option-2": 'map',
    // EN: sorted
    "options.option-3": 'sorted',
    // EN: count
    "options.option-4": 'count',
  },
};
