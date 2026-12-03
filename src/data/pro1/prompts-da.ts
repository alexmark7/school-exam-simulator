export const pro1PromptsDa: Readonly<Record<string, string>> = {
  's01.scope': 'Hvad sker der, når koden kompileres?',
  's01.declaration':
    'Hvilken linje deklarerer og initialiserer en lokal variabel af typen boolean?',
  's01.main': 'Hvilken metode er det traditionelle startpunkt for et Java-program?',
  's01.local': 'Hvorfor kan denne kode ikke kompileres?',
  's01.naming':
    'Hvilket par følger de almindelige navnekonventioner for en Java-klasse og en af dens metoder?',
  's02.division': 'Hvad udskriver koden?',
  's02.string': 'Hvad udskriver koden?',
  's02.widen-first': 'Hvilket udtryk giver 2.5?',
  's02.content':
    'Hvilket udtryk sammenligner indholdet af to String-objekter a og b, når ingen af dem er null?',
  's02.escape': 'Hvad repræsenterer denne strenglitteral?',
  's03.first-branch': 'Hvad bliver udskrevet?',
  's03.short-circuit': 'Hvad sker der, når betingelsen evalueres?',
  's03.ternary': 'Returnér den største af a og b med den ternære operator.',
  's03.bit-mask': 'Hvilken heltalsværdi gemmes i masked?',
  's04.arrow': 'Hvilken værdi får hrs?',
  's04.enum': 'Givet enum Size { SMALL, MEDIUM, LARGE }: Hvilken linje tildeler en enum-konstant?',
  's04.fallthrough': 'Hvad udskriver denne switch med kolonnotation?',
  's05.sum': 'Hvad bliver udskrevet, når løkken er færdig?',
  's05.nested': 'Hvor mange gange udføres kroppen af den inderste løkke i alt?',
  's05.skip-stop':
    'Spring udskrivningen af 3 over, og afbryd løkken ved 6. Koden efter løkken skal stadig køre.',
  's05.loop-kinds': 'Angiv, om hvert udsagn om Java-løkker er sandt eller falsk.',
  's05.while-trace': 'Hvor mange gange gentages løkken, før den stopper?',
  's05.reverse-count': 'Udskriv tallene 4, 3, 2 og 1 i den rækkefølge.',
  's05.post-increment': 'Hvad bliver udskrevet?',
  's06.index': 'Hvad udskriver koden?',
  's06.reverse':
    'Udskriv alle elementer i values i omvendt rækkefølge, inklusive elementet ved indeks 0.',
  's06.jagged': 'Hvad udskriver koden?',
  's06.foreach': 'Hvad bliver udskrevet efter for-each-løkken?',
  's06.fixed': 'Hvad bliver udskrevet?',
  's06.indexed-update': 'Fordobl værdien af hvert element i values.',
  's06.bounds': 'Koden forsøger at læse indeks 3 i et array med længden 3. Hvad sker der?',
  's07.accessor':
    'Givet record Ticket(int seat, String zone) {}: Hvilket udtryk kalder den genererede offentlige læsemetode for seat på Ticket-objektet ticket?',
  's07.method': 'Udfyld metodedeklarationen og udtrykket, så total(new Order(3, 5)) returnerer 15.',
  's07.equality': 'Hvad bliver udskrevet?',
  's07.call': 'Hvad returnerer metodekaldet clamp(9, 6)?',
  's07.mutable-component':
    'Recordtypen Bag har komponenten ArrayList<String> items. Hvad kan bag.items().add("pen") ændre?',
  's07.argument': 'Hvad returnerer twice(5)?',
  's07.new-record': 'Opret og returnér et Label-objekt ud fra de to parametre.',
  's08.mutate': 'Hvad bliver udskrevet?',
  's08.remove-int': 'Hvilket kald fjerner værdien 6 fra listen, også når 6 ikke er dens indeks?',
  's08.list-read':
    'Beregn summen af alle værdier i ArrayList<Integer> marks med en løkke, der bruger indeks.',
  's08.wrapper': 'Hvilken deklaration er gyldig for en liste af heltal, der kan ændre størrelse?',
  's08.remove-shift': 'Hvad returnerer names.get(1), efter at elementet er fjernet?',
  's08.list-methods': 'Angiv, hvad metoderne i ArrayList gør.',
  's09.catch-order': 'Hvad bliver udskrevet, og i hvilken rækkefølge?',
  's09.throw':
    'Deklarér og kast den kontrollerede undtagelse (checked exception), når input er null. Antag, at IOException er importeret.',
  's09.checked':
    'En metode kalder en anden metode, som deklarerer IOException. Hvad skal den kaldende metode gøre, for at compileren accepterer kaldet?',
  's09.unchecked': 'Hvilken undtagelse er ukontrolleret (unchecked)?',
  's09.specific-first':
    'Hvilken rækkefølge af catch-blokke er gyldig for kode, der kan kaste IOException eller FileNotFoundException?',
  's09.propagation': 'Angiv, om hvert udsagn om håndtering af undtagelser er sandt eller falsk.',
  's10.constructor': 'Udfyld konstruktøren, så hvert felt får værdien af det tilsvarende argument.',
  's10.alias': 'Hvilken værdi har a.value, efter at koden er kørt?',
  's10.class-diagram': 'Hvilken Java-metode svarer til operationen i denne UML-klasse?',
  's10.encapsulation':
    'Hvilken ændring gør det muligt for klassen at sikre, at capacity altid er positiv?',
  's10.separate-instances': 'Hvad bliver udskrevet?',
  's10.setter': 'Gem den modtagne værdi, som allerede er valideret.',
  's11.static-counter': 'Hvilken værdi har Counter.created bagefter?',
  's11.constructor-chaining':
    'Lad konstruktøren uden argumenter kalde int-konstruktøren med standardkapaciteten 8.',
  's11.value-methods': 'Angiv, om hvert udsagn om almindelige objektmetoder er sandt eller falsk.',
  's11.overload': 'Hvilken metode kan tilføjes som en overbelastning af int total(int count)?',
  's11.instance-field': 'Hvorfor kan denne metode ikke kompileres?',
  's11.printing':
    'Hvad udskriver System.out.println(badge), hvis badge.toString() returnerer "VIP"?',
  's12.one-many': 'Hvad er den præcise multiplicitet i Library-enden set fra én Book i diagrammet?',
  's12.multiple': 'Udfyld felttyperne, så et hold kan gemme højst én leder og nul eller flere medlemmer.',
  's12.optional': 'Hvilket udsagn følger af diagrammet?',
  's12.many-both': 'Hvor mange workshops må én deltager være med i?',
  's12.maintain-link':
    'Club har en liste over medlemmer. Member har også ét club-felt. Hvad skal addMember opdatere for at oprette relationen i begge retninger?',
  's12.read-multiplicity': 'Angiv, om hvert udsagn om UML-multiplicitet er sandt eller falsk.',
  's13.classify': 'Klassificér hver af de beskrevne relationer.',
  's13.diamond': 'Hvad betyder den udfyldte diamant i modellen?',
  's13.defensive-copy':
    'Getteren returnerer new ArrayList<>(entries), og Entry-objekterne kan ændres. Hvad kan den kaldende kode stadig ændre via den returnerede liste?',
  's13.shared-parts': 'Hvad betyder den hule diamant?',
  's13.temporary-use':
    'En metode modtager en Encoder, kalder encode én gang og gemmer ingen reference i et felt. Hvilken relation viser det?',
  's13.protect-parts':
    'Et dokument skal eje Section-objekter, der kan ændres. Hvordan skal en getter udformes for ikke at udlevere en reference til en del, der kan ændres?',
  's14.dispatch': 'Hvilken værdi bliver udskrevet?',
  's14.base-constructor':
    'Send name videre til superklassens konstruktør. Antag, at Asset kun har konstruktøren Asset(String name).',
  's14.safe-downcast':
    'Antag, at item er deklareret som Asset, og at Video arver fra Asset. Hvilken test garanterer, at item ikke er null og kan typekonverteres til Video, når testen er sand?',
  's14.abstract-interface':
    'Angiv, om hvert udsagn om abstrakte klasser og interfaces er sandt eller falsk.',
  's14.arrow': 'Den hule trekant sidder ved Shape. Hvad viser generaliseringslinjen i UML?',
  's14.super-call': 'Hvad returnerer new WeekendFare().price()?',
  's14.override': 'Hvad hjælper @Override compileren med at opdage?',
  's14.final': 'Hvilken deklaration forhindrer andre klasser i at nedarve fra Report?',
  's14.abstract-method':
    'Hvad skal en konkret subklasse af Shape gøre, hvis den arver den abstrakte metode double area()?',
  's14.interface-reference':
    'Printable p refererer til et Invoice-objekt. Printable deklarerer void print(), mens kun Invoice deklarerer int total(). Hvilket kald er gyldigt med den deklarerede type af p?',
  'lambdas.predicate': 'Hvilken værdi returnerer shortName.test("Ada")?',
  'lambdas.capture': 'Hvorfor kan denne kode ikke kompileres?',
  'streams.pipeline': 'Hvilken liste producerer denne stream-pipeline?',
  'streams.terminal': 'Hvilken operation afslutter stream-pipelinen?',
  'javadoc.tag': 'Hvilket tag beskriver returværdien for en metode, der ikke har returtypen void?',
  'javadoc.contract':
    'Hvilken beskrivelse dokumenterer, hvornår reserve(int seats) kaster IllegalArgumentException?',
};
