import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.33-streams';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.streams']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Creating streams
    b.single({
      slug: 'stream-from-list',
      section: 'Creating streams',
      prompt: {
        en: 'names is a List<String>. What does names.stream() give you?',
        da: 'names er en List<String>. Hvad giver names.stream() dig?',
      },
      code: 'List<String> names = List.of("Alice", "Bob");',
      options: [
        { en: 'A sequential Stream<String> that reads its elements from the list', da: 'En sekventiel Stream<String>, der læser sine elementer fra listen' },
        { en: 'A copy of the list that can be modified independently', da: 'En kopi af listen, som kan ændres uafhængigt' },
        { en: 'A Stream<String> that replaces the list', da: 'En Stream<String>, der erstatter listen' },
        { en: 'An empty stream, because streams store nothing', da: 'En tom stream, fordi streams ikke gemmer noget' },
      ],
      answer: 0,
      explanation: {
        en: "names.stream() creates a sequential Stream<String> that describes how the list's elements should be processed. The source is still the list; creating the stream neither copies nor replaces it.",
        da: 'names.stream() opretter en sekventiel Stream<String>, der beskriver, hvordan listens elementer skal behandles. Kilden er stadig listen; at oprette streamen kopierer eller erstatter den ikke.',
      },
    }),
    b.output({
      slug: 'stream-of-values',
      section: 'Creating streams',
      code: 'Stream.of("red", "green", "blue")\n        .forEach(System.out::println);',
      run: 'import java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        Stream.of("red", "green", "blue")\n                .forEach(System.out::println);\n    }\n}',
      options: ['red\ngreen\nblue', 'red, green, blue', '[red, green, blue]', 'red green blue'],
      answer: 0,
      explanation: {
        en: 'Stream.of() builds a stream directly from the supplied values, and forEach prints each one on its own line. Nothing is collected into a list, so there are no brackets or commas.',
        da: 'Stream.of() bygger en stream direkte fra de angivne værdier, og forEach udskriver hver værdi på sin egen linje. Intet samles i en liste, så der er hverken klammer eller kommaer.',
      },
    }),
    b.single({
      slug: 'consumed-stream-reuse',
      section: 'Creating streams',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når denne kode kører?',
      },
      code: 'List<Integer> numbers = List.of(1, 2, 3);\nvar once = numbers.stream();\nonce.forEach(System.out::println);\nonce.forEach(System.out::println);',
      options: [
        { en: 'The first forEach prints 1, 2 and 3; then an IllegalStateException is thrown', da: 'Den første forEach udskriver 1, 2 og 3; derefter kastes en IllegalStateException' },
        { en: 'It prints 1, 2 and 3 twice', da: 'Den udskriver 1, 2 og 3 to gange' },
        { en: 'It prints 1, 2 and 3 once and stops without an error', da: 'Den udskriver 1, 2 og 3 én gang og stopper uden fejl' },
        { en: 'The code does not compile, because a stream may only be used once', da: 'Koden kan ikke kompilere, fordi en stream kun må bruges én gang' },
      ],
      answer: 0,
      explanation: {
        en: 'A stream is single-use: after a terminal operation has consumed it, another traversal of the same stream object throws an IllegalStateException. Calling numbers.stream() again creates a fresh stream and works.',
        da: 'En stream kan kun bruges én gang: Når en terminaloperation har brugt den, kaster et nyt gennemløb af samme stream-objekt en IllegalStateException. Et nyt kald numbers.stream() opretter en frisk stream og virker.',
      },
    }),
    b.match({
      slug: 'creation-forms',
      section: 'Creating streams',
      prompt: {
        en: 'Match each piece of code with what it does. names is a List<String> and numbers is a List<Integer>.',
        da: 'Match hvert stykke kode med, hvad det gør. names er en List<String>, og numbers er en List<Integer>.',
      },
      pairs: [
        [{ code: 'names.stream()' }, { en: 'Creates a sequential Stream<String> that reads from the list', da: 'Opretter en sekventiel Stream<String>, der læser fra listen' }],
        [{ code: 'Stream.of("red", "green", "blue")' }, { en: 'Creates a stream directly from the supplied values', da: 'Opretter en stream direkte fra de angivne værdier' }],
        [{ code: 'numbers.stream();\nnumbers.stream();' }, { en: 'Both calls work: each call gives a fresh stream from the list', da: 'Begge kald virker: Hvert kald giver en frisk stream fra listen' }],
      ],
      explanation: {
        en: 'A collection supplies a stream through stream(), and Stream.of() takes the values directly. Reusing the same source list is fine, because each call to stream() gives a new stream; only the stream object itself is single-use.',
        da: 'En samling leverer en stream gennem stream(), og Stream.of() tager værdierne direkte. At genbruge samme kildeliste er fint, fordi hvert kald af stream() giver en ny stream; det er kun selve stream-objektet, der kan bruges én gang.',
      },
    }),

    // The pipeline
    b.single({
      slug: 'missing-terminal',
      section: 'The pipeline',
      prompt: {
        en: 'A student wants to print the names longer than three characters, but nothing is printed. Why?',
        da: 'En studerende vil udskrive navnene på mere end tre tegn, men der udskrives ingenting. Hvorfor?',
      },
      code: 'List<String> names = List.of("Ann", "Bob", "Charlie", "Jo");\nvar longNames = names.stream()\n        .filter(name -> name.length() > 3);',
      options: [
        { en: 'There is no terminal operation, so the pipeline never runs', da: 'Der er ingen terminaloperation, så pipelinen kører aldrig' },
        { en: 'filter dropped every element, because the names are short', da: 'filter droppede alle elementerne, fordi navnene er korte' },
        { en: 'The stream prints itself when it is created', da: 'Streamen udskriver sig selv, når den oprettes' },
        { en: 'The code does not compile: filter must come before stream()', da: 'Koden kan ikke kompilere: filter skal komme før stream()' },
      ],
      answer: 0,
      explanation: {
        en: 'filter is an intermediate operation and is lazy: building the pipeline changes nothing. Without a terminal operation such as forEach or toList, the elements are never processed.',
        da: 'filter er en mellemoperation og er doven: At bygge pipelinen ændrer intet. Uden en terminaloperation som forEach eller toList bliver elementerne aldrig behandlet.',
      },
    }),
    b.output({
      slug: 'lazy-pipeline',
      section: 'The pipeline',
      code: 'List<String> names = List.of("Ann", "Bob", "Charlie", "Jo");\n\nvar longNames = names.stream()\n        .filter(name -> name.length() > 3);\n\nSystem.out.println("Pipeline created");\nlongNames.forEach(System.out::println);',
      options: ['Pipeline created\nCharlie', 'Charlie\nPipeline created', 'Pipeline created\nAnn\nBob\nCharlie\nJo', 'Pipeline created\nCharlie\nJo'],
      answer: 0,
      explanation: {
        en: 'Creating the pipeline only prints "Pipeline created". The lazy filter does no work until the terminal forEach triggers the traversal, which prints the one name longer than three characters: Charlie.',
        da: 'At bygge pipelinen udskriver kun "Pipeline created". Det dovne filter arbejder ikke, før terminaloperationen forEach udløser gennemløbet, som udskriver det ene navn på mere end tre tegn: Charlie.',
      },
    }),
    b.categorise({
      slug: 'intermediate-or-terminal',
      section: 'The pipeline',
      prompt: {
        en: 'Sort each stream operation by its role in the pipeline.',
        da: 'Sortér hver stream-operation efter sin rolle i pipelinen.',
      },
      categories: [
        { en: 'Intermediate: returns a stream for the next stage', da: 'Mellemoperation: returnerer en stream til næste trin' },
        { en: 'Terminal: consumes the pipeline', da: 'Terminaloperation: bruger pipelinen op' },
      ],
      items: [
        [{ en: 'filter', da: 'filter' }, 0],
        [{ en: 'map', da: 'map' }, 0],
        [{ en: 'sorted', da: 'sorted' }, 0],
        [{ en: 'limit', da: 'limit' }, 0],
        [{ en: 'forEach', da: 'forEach' }, 1],
        [{ en: 'toList', da: 'toList' }, 1],
        [{ en: 'count', da: 'count' }, 1],
        [{ en: 'anyMatch', da: 'anyMatch' }, 1],
      ],
      explanation: {
        en: 'filter, map, sorted and limit are intermediate and hand a stream on to the next stage. forEach, toList, count and anyMatch are terminal: they consume the pipeline and produce a result or a side effect.',
        da: 'filter, map, sorted og limit er mellemoperationer og giver en stream videre til næste trin. forEach, toList, count og anyMatch er terminaloperationer: De bruger pipelinen op og giver et resultat eller en sideeffekt.',
      },
    }),
    b.matrix({
      slug: 'pipeline-facts',
      section: 'The pipeline',
      prompt: {
        en: 'Is each statement about a stream pipeline true or false?',
        da: 'Er hvert udsagn om en stream-pipeline sandt eller falsk?',
      },
      rows: [
        [{ en: 'Intermediate operations are lazy: they run only when a terminal operation arrives.', da: 'Mellemoperationer er dovne: De kører først, når en terminaloperation kommer.' }, 0],
        [{ en: 'A pipeline can contain several intermediate operations.', da: 'En pipeline kan indeholde flere mellemoperationer.' }, 0],
        [{ en: 'forEach can sit in the middle of a pipeline, with more operations after it.', da: 'forEach kan stå midt i en pipeline, med flere operationer bagefter.' }, 1],
        [{ en: 'Each stage processes every element completely before the next stage starts.', da: 'Hvert trin behandler alle elementer færdigt, før næste trin starter.' }, 1],
      ],
      explanation: {
        en: 'A terminal operation triggers evaluation of the pipeline. Stateless stages can process elements one at a time, but sorted() may need to buffer the whole input, and short-circuiting may skip elements. forEach is terminal and returns void.',
        da: 'En terminaloperation starter evalueringen af pipelinen. Trin uden tilstand kan behandle elementerne enkeltvis, men sorted() kan have brug for at gemme hele inputtet, og operationer som findFirst() kan stoppe tidligt. forEach er en terminaloperation og returnerer void.',
      },
    }),

    // Printing with `forEach`
    b.single({
      slug: 'foreach-void',
      section: 'Printing with `forEach`',
      prompt: {
        en: 'The variable top should hold the scores of at least 5. What is wrong with this code?',
        da: 'Variablen top skal indeholde scorene på mindst 5. Hvad er der galt med denne kode?',
      },
      code: 'List<Integer> top = scores.stream()\n        .filter(score -> score >= 5)\n        .forEach(score -> System.out.println(score));',
      options: [
        { en: 'It does not compile: forEach is terminal and returns void, not a list', da: 'Koden kan ikke kompilere: forEach er terminal og returnerer void, ikke en liste' },
        { en: 'It compiles, but top always ends up empty', da: 'Den kompilerer, men top bliver altid tom' },
        { en: 'It compiles, and top receives the printed values', da: 'Den kompilerer, og top modtager de udskrevne værdier' },
        { en: 'It does not compile: forEach is not allowed after filter', da: 'Koden kan ikke kompilere: forEach må ikke komme efter filter' },
      ],
      answer: 0,
      explanation: {
        en: 'forEach() is terminal and returns void, so its result cannot be assigned to a List<Integer>. Use toList() when the result should be a list; forEach is for printing or other side effects.',
        da: 'forEach() er terminal og returnerer void, så dens resultat kan ikke tildeles en List<Integer>. Brug toList(), når resultatet skal være en liste; forEach er til udskrivning eller andre sideeffekter.',
      },
    }),
    b.output({
      slug: 'filter-foreach-prints',
      section: 'Printing with `forEach`',
      code: 'List<Integer> scores = List.of(7, 9, 4, 10);\nscores.stream()\n        .filter(score -> score >= 5)\n        .forEach(System.out::println);',
      options: ['7\n9\n10', '7\n9\n4\n10', '9\n10', '[7, 9, 10]'],
      answer: 0,
      explanation: {
        en: 'The filter keeps 7, 9 and 10 and drops 4. forEach prints each kept score on its own line; it does not build a list.',
        da: 'Filteret beholder 7, 9 og 10 og dropper 4. forEach udskriver hver beholdt score på sin egen linje; den bygger ikke en liste.',
      },
    }),
    b.tokens({
      slug: 'foreach-method-reference',
      section: 'Printing with `forEach`',
      prompt: {
        en: 'Complete the pipeline so it prints each name.',
        da: 'Udfyld pipelinen, så den udskriver hvert navn.',
      },
      code: 'names.stream()\n        .forEach({{ref}});',
      tokens: ['System.out::println', 'System.out.println()', 'System::out.println', 'out.println::System'],
      answers: { ref: 0 },
      explanation: {
        en: 'System.out::println is a method reference, equivalent here to name -> System.out.println(name). forEach sends each element to it.',
        da: 'System.out::println er en metodereference, der her svarer til name -> System.out.println(name). forEach sender hvert element til den.',
      },
    }),
    b.single({
      slug: 'parallel-foreach-order',
      section: 'Printing with `forEach`',
      prompt: {
        en: 'The elements of a parallel stream are printed with forEach(), and they do not always come out in the list\'s order. Which operation guarantees ordered traversal?',
        da: 'Elementerne i en parallel stream udskrives med forEach(), og de kommer ikke altid ud i listens rækkefølge. Hvilken operation garanterer ordnet gennemløb?',
      },
      options: [
        { en: 'forEachOrdered()', da: 'forEachOrdered()' },
        { en: 'sorted(), which makes forEach respect the encounter order', da: 'sorted(), som får forEach til at respektere den rækkefølge, elementerne kommer i' },
        { en: 'parallel(false)', da: 'parallel(false)' },
        { en: 'Nothing — a parallel stream can never guarantee order', da: 'Ingenting — en parallel stream kan aldrig garantere rækkefølgen' },
      ],
      answer: 0,
      explanation: {
        en: 'Parallel forEach() does not guarantee encounter order; forEachOrdered() is the operation to use when ordered traversal is required.',
        da: 'Parallel forEach() garanterer ikke den rækkefølge, elementerne kommer i; forEachOrdered() er operationen, der skal bruges, når der kræves ordnet gennemløb.',
      },
    }),

    // Collecting with `toList`
    b.single({
      slug: 'tolist-unmodifiable',
      section: 'Collecting with `toList`',
      prompt: {
        en: 'What happens on the last line?',
        da: 'Hvad sker der på den sidste linje?',
      },
      code: 'List<String> result = List.of("Alice", "Bob").stream().toList();\nresult.add("Charlie");',
      options: [
        { en: 'An UnsupportedOperationException is thrown', da: 'Der kastes en UnsupportedOperationException' },
        { en: 'Charlie is added to result', da: 'Charlie bliver tilføjet til result' },
        { en: 'An IllegalStateException is thrown', da: 'Der kastes en IllegalStateException' },
        { en: 'The line does not compile, because add is missing from List', da: 'Linjen kan ikke kompilere, fordi add mangler i List' },
      ],
      answer: 0,
      explanation: {
        en: 'Stream.toList() returns an unmodifiable list: add, remove and set throw UnsupportedOperationException. Copying the elements into an ArrayList gives a list you can edit.',
        da: 'Stream.toList() returnerer en liste, der ikke kan ændres: add, remove og set kaster UnsupportedOperationException. At kopiere elementerne ind i en ArrayList giver en liste, du kan redigere.',
      },
    }),
    b.output({
      slug: 'tolist-three-lists',
      section: 'Collecting with `toList`',
      code: 'List<String> names = List.of("Alice", "Bob", "Charlie");\nList<String> result = names.stream().toList();\nArrayList<String> editable = new ArrayList<>(result);\neditable.add("Diana");\n\nSystem.out.println(names);\nSystem.out.println(result);\nSystem.out.println(editable);',
      options: [
        '[Alice, Bob, Charlie]\n[Alice, Bob, Charlie]\n[Alice, Bob, Charlie, Diana]',
        '[Alice, Bob, Charlie]\n[Alice, Bob, Charlie, Diana]\n[Alice, Bob, Charlie, Diana]',
        '[Alice, Bob, Charlie]\n[Alice, Bob, Charlie]\n[Alice, Bob, Charlie]',
        '[Alice, Bob, Charlie, Diana]\n[Alice, Bob, Charlie]\n[Alice, Bob, Charlie]',
      ],
      answer: 0,
      explanation: {
        en: 'The pipeline does not modify the source list, and toList() preserves the order. The editable copy starts from the same elements, so only it gains Diana.',
        da: 'Pipelinen ændrer ikke kildelisten, og toList() bevarer rækkefølgen. Den redigerbare kopi starter med de samme elementer, så det er kun den, der får Diana.',
      },
    }),
    b.multi({
      slug: 'tolist-facts',
      section: 'Collecting with `toList`',
      prompt: {
        en: 'Which statements about Stream.toList() are correct? Select all that apply.',
        da: 'Hvilke udsagn om Stream.toList() passer? Vælg alle, der passer.',
      },
      options: [
        { en: 'It preserves the encounter order of the elements', da: 'Den bevarer den rækkefølge, elementerne kommer i' },
        { en: 'The list it returns cannot be modified', da: 'Listen, den returnerer, kan ikke ændres' },
        { en: 'It modifies the source collection', da: 'Den ændrer kildesamlingen' },
        { en: 'It deep-copies mutable elements, so the copies are independent', da: 'Den laver en dyb kopi af de ændrbare elementer, så kopierne er uafhængige' },
        { en: 'It always returns exactly an ArrayList', da: 'Den returnerer altid præcis en ArrayList' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'toList() gathers the stream\'s elements in encounter order into an unmodifiable list. The source is untouched, the elements are shared by reference rather than copied deeply, and no particular list implementation is guaranteed.',
        da: 'toList() samler streamens elementer i den rækkefølge, de kommer i, i en liste, der ikke kan ændres. Kilden er urørt, elementerne deles ved reference i stedet for at kopieres dybt, og ingen bestemt listeimplementering er garanteret.',
      },
    }),

    // Filtering with `filter`
    b.output({
      slug: 'filter-above-ten',
      section: 'Filtering with `filter`',
      code: 'List<Integer> numbers = List.of(4, 15, 8, 22, 11);\nList<Integer> aboveTen = numbers.stream()\n        .filter(number -> number > 10)\n        .toList();\nSystem.out.println(aboveTen);\nSystem.out.println(numbers);',
      options: [
        '[15, 22, 11]\n[4, 15, 8, 22, 11]',
        '[15, 22, 11]\n[15, 22, 11]',
        '[4, 8, 11]\n[4, 15, 8, 22, 11]',
        '[15, 22, 11]\n[]',
      ],
      answer: 0,
      explanation: {
        en: 'The predicate keeps the numbers above 10, so aboveTen holds 15, 22 and 11. filter is intermediate and never touches the source list, which still prints in full.',
        da: 'Prædikatet beholder tallene over 10, så aboveTen indeholder 15, 22 og 11. filter er en mellemoperation og rører aldrig kildelisten, som stadig udskrives uændret.',
      },
    }),
    b.typed({
      slug: 'filter-predicate',
      section: 'Filtering with `filter`',
      prompt: {
        en: 'Complete the method so it returns the scores of at least 5, in their original order. Name the lambda parameter score.',
        da: 'Udfyld metoden, så den returnerer scorene på mindst 5 i deres oprindelige rækkefølge. Kald lambda-parameteren score.',
      },
      code: 'static List<Integer> passing(List<Integer> scores) {\n    return scores.stream()\n            .filter({{answer}})\n            .toList();\n}',
      expected: 'score -> score >= 5',
      alternatives: ['(score) -> score >= 5', 'score -> 5 <= score'],
      codeCheck:
        'import java.util.List;\n\npublic class Main {\n    static List<Integer> passing(List<Integer> scores) {\n        return scores.stream()\n                .filter({{answer}})\n                .toList();\n    }\n\n    public static void main(String[] args) {\n        if (!passing(List.of(7, 2, 5, 9)).equals(List.of(7, 5, 9))) throw new AssertionError("keeps scores of at least 5 in order");\n        if (!passing(List.of(1, 2, 3)).isEmpty()) throw new AssertionError("no matches must give an empty list");\n        if (!passing(List.of(5)).equals(List.of(5))) throw new AssertionError("the boundary value 5 is kept");\n    }\n}',
      explanation: {
        en: 'filter takes a Predicate that returns boolean and keeps the elements for which it is true. score >= 5 keeps 5 itself and everything above it.',
        da: 'filter tager et Predicate, der returnerer boolean, og beholder de elementer, hvor den er sand. score >= 5 beholder 5 selv og alt over det.',
      },
    }),
    b.multi({
      slug: 'source-unchanged',
      section: 'Filtering with `filter`',
      prompt: {
        en: 'numbers is an ArrayList<Integer> holding 4, 15 and 8. Which statements leave numbers unchanged afterwards? Select all that apply.',
        da: 'numbers er en ArrayList<Integer> med 4, 15 og 8. Hvilke sætninger lader numbers være uændret bagefter? Vælg alle, der passer.',
      },
      options: [
        { en: 'numbers.stream().filter(n -> n > 10).toList();', da: 'numbers.stream().filter(n -> n > 10).toList();' },
        { en: 'numbers.removeIf(n -> n > 10);', da: 'numbers.removeIf(n -> n > 10);' },
        { en: 'numbers.stream().map(n -> n * 2).toList();', da: 'numbers.stream().map(n -> n * 2).toList();' },
        { en: 'numbers.stream().forEach(n -> System.out.println(n));', da: 'numbers.stream().forEach(n -> System.out.println(n));' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'Stream operations describe a processing pipeline and leave the source collection alone, even when the pipeline collects or prints a result. removeIf is different: it removes the matching elements from the mutable collection itself.',
        da: 'Stream-operationer beskriver en procespipeline og lader kildesamlingen i fred, selv når pipelinen samler eller udskriver et resultat. removeIf er anderledes: Den fjerner de matchende elementer fra selve den ændrbare samling.',
      },
    }),
    b.single({
      slug: 'chained-filters',
      section: 'Filtering with `filter`',
      prompt: {
        en: 'Which pipeline produces the same list as this one?',
        da: 'Hvilken pipeline giver samme liste som denne?',
      },
      code: 'names.stream()\n        .filter(name -> name.length() > 2)\n        .filter(name -> name.length() < 5)\n        .toList()',
      options: [
        { en: 'names.stream().filter(name -> name.length() > 2 && name.length() < 5).toList()', da: 'names.stream().filter(name -> name.length() > 2 && name.length() < 5).toList()' },
        { en: 'names.stream().filter(name -> name.length() > 2 || name.length() < 5).toList()', da: 'names.stream().filter(name -> name.length() > 2 || name.length() < 5).toList()' },
        { en: 'names.stream().filter(name -> name.length() >= 2 && name.length() <= 5).toList()', da: 'names.stream().filter(name -> name.length() >= 2 && name.length() <= 5).toList()' },
        { en: 'names.stream().map(name -> name.length() > 2 && name.length() < 5).toList()', da: 'names.stream().map(name -> name.length() > 2 && name.length() < 5).toList()' },
      ],
      answer: 0,
      explanation: {
        en: 'Both filters must pass, like two conditions joined by &&. With ||, every non-null string passes because every length meets at least one of the conditions. map would replace each name with a boolean.',
        da: 'Begge filtre skal være sande, ligesom to betingelser forbundet med &&. Med || består alle strenge, der ikke er null, fordi alle længder opfylder mindst én betingelse. map ville erstatte hvert navn med en boolesk værdi.',
      },
    }),

    // Transforming with `map`
    b.output({
      slug: 'map-lengths',
      section: 'Transforming with `map`',
      code: 'List<String> names = List.of("Alice", "Bob", "Charlie");\nList<Integer> lengths = names.stream()\n        .map(String::length)\n        .toList();\nList<String> upper = names.stream()\n        .map(name -> name.toUpperCase(Locale.ROOT))\n        .toList();\nSystem.out.println(lengths);\nSystem.out.println(upper);',
      options: [
        '[5, 3, 7]\n[ALICE, BOB, CHARLIE]',
        '[Alice, Bob, Charlie]\n[ALICE, BOB, CHARLIE]',
        '[5, 3, 7]\n[alice, bob, charlie]',
        '[3, 5, 7]\n[ALICE, BOB, CHARLIE]',
      ],
      answer: 0,
      explanation: {
        en: 'String::length maps each name to its length, giving one number per name: 5, 3 and 7. The uppercase pipeline stays a stream of strings, and Locale.ROOT makes the conversion independent of the machine\'s default language setting.',
        da: 'String::length afbilder hvert navn til dets længde og giver ét tal pr. navn: 5, 3 og 7. Uppercase-pipelinen forbliver en stream af strenge, og Locale.ROOT gør konverteringen uafhængig af maskinens standardsprogindstilling.',
      },
    }),
    b.single({
      slug: 'map-type-change',
      section: 'Transforming with `map`',
      prompt: {
        en: 'In this pipeline, what is the type of the stream right after the map stage?',
        da: 'I denne pipeline, hvilken type har streamen lige efter map-trinnet?',
      },
      code: 'names.stream()          // names is List<String>\n        .map(String::length)\n        .toList();',
      options: [
        { en: 'Stream<Integer>', da: 'Stream<Integer>' },
        { en: 'Stream<String>', da: 'Stream<String>' },
        { en: 'IntStream', da: 'IntStream' },
        { en: 'Stream<Long>', da: 'Stream<Long>' },
      ],
      answer: 0,
      explanation: {
        en: 'map applies a Function<T, R> to each element and may change the element type: String::length turns the Stream<String> into a Stream<Integer> of boxed integers. Only mapToInt creates the primitive IntStream.',
        da: 'map anvender en Function<T, R> på hvert element og kan ændre elementtypen: String::length gør Stream<String> til en Stream<Integer> med indpakkede heltal. Kun mapToInt skaber den primitive IntStream.',
      },
    }),
    b.typed({
      slug: 'map-lambda',
      section: 'Transforming with `map`',
      prompt: {
        en: 'Complete the method so it returns each name\'s length. Name the lambda parameter name.',
        da: 'Udfyld metoden, så den returnerer hvert navns længde. Kald lambda-parameteren name.',
      },
      code: 'static List<Integer> lengths(List<String> names) {\n    return names.stream()\n            .map({{answer}})\n            .toList();\n}',
      expected: 'name -> name.length()',
      alternatives: ['(name) -> name.length()', 'String::length'],
      codeCheck:
        'import java.util.List;\n\npublic class Main {\n    static List<Integer> lengths(List<String> names) {\n        return names.stream()\n                .map({{answer}})\n                .toList();\n    }\n\n    public static void main(String[] args) {\n        if (!lengths(List.of("Alice", "Bob", "Charlie")).equals(List.of(5, 3, 7))) throw new AssertionError("one length per name");\n        if (!lengths(List.of()).isEmpty()) throw new AssertionError("empty input gives an empty list");\n        if (!lengths(List.of("Jo")).equals(List.of(2))) throw new AssertionError("a single name");\n    }\n}',
      explanation: {
        en: 'map needs a Function<String, Integer>; the lambda name -> name.length() supplies it, and String::length says the same thing as a method reference. The result holds one value per input element.',
        da: 'map skal bruge en Function<String, Integer>; lambdaen name -> name.length() leverer den, og String::length siger det samme som metodereference. Resultatet indeholder én værdi pr. input-element.',
      },
    }),
    b.single({
      slug: 'locale-root-uppercase',
      section: 'Transforming with `map`',
      prompt: {
        en: 'Names must be shown in uppercase no matter which machine the program runs on. Which line is right?',
        da: 'Navnene skal vises med store bogstaver, uanset hvilken maskine programmet kører på. Hvilken linje er rigtig?',
      },
      options: [
        { en: 'map(name -> name.toUpperCase(Locale.ROOT))', da: 'map(name -> name.toUpperCase(Locale.ROOT))' },
        { en: 'map(String::toUpperCase)', da: 'map(String::toUpperCase)' },
        { en: 'map(name -> name.toUpperCase())', da: 'map(name -> name.toUpperCase())' },
        { en: 'map(name -> name.toLowerCase(Locale.ROOT))', da: 'map(name -> name.toLowerCase(Locale.ROOT))' },
      ],
      answer: 0,
      explanation: {
        en: 'toUpperCase(Locale.ROOT) makes the case conversion independent of the machine\'s default language setting. String::toUpperCase and plain toUpperCase() use the default locale, which can vary between machines, and the explicit locale argument needs the lambda form.',
        da: 'toUpperCase(Locale.ROOT) gør konverteringen af store/små bogstaver uafhængig af maskinens standardsprogindstilling. String::toUpperCase og almindelig toUpperCase() bruger standardsprogindstillingen, som kan variere mellem maskiner, og det udtrykkelige sprogargument kræver lambda-formen.',
      },
    }),

    // Combining operations
    b.output({
      slug: 'combined-pipeline',
      section: 'Combining operations',
      code: 'List<String> names = List.of("Diana", "Ann", "Bob", "Charlie", "Jo");\nList<String> result = names.stream()\n        .filter(name -> name.length() > 3)\n        .map(name -> name.toUpperCase(Locale.ROOT))\n        .sorted()\n        .toList();\nSystem.out.println(result);',
      options: ['[CHARLIE, DIANA]', '[DIANA, CHARLIE]', '[ANN, BOB, CHARLIE, DIANA]', '[CHARLIE]'],
      answer: 0,
      explanation: {
        en: 'Only Diana and Charlie are longer than three characters; they become DIANA and CHARLIE, and sorted() puts CHARLIE first. Each stage receives exactly the previous stage\'s output.',
        da: 'Kun Diana og Charlie er på mere end tre tegn; de bliver til DIANA og CHARLIE, og sorted() sætter CHARLIE først. Hvert trin modtager præcis forrige trins output.',
      },
    }),
    b.single({
      slug: 'stage-chaining',
      section: 'Combining operations',
      prompt: {
        en: 'In this pipeline, which elements reach the map stage?',
        da: 'I denne pipeline, hvilke elementer når frem til map-trinnet?',
      },
      code: 'words.stream()              // words is List<String>\n        .filter(word -> word.length() > 4)\n        .map(word -> word.length())\n        .toList();',
      options: [
        { en: 'Only the words longer than four characters', da: 'Kun ordene på mere end fire tegn' },
        { en: 'All the original words', da: 'Alle de oprindelige ord' },
        { en: 'Only the lengths of the words', da: 'Kun ordenes længder' },
        { en: 'No elements, because filter ends the pipeline', da: 'Ingen elementer, fordi filter afslutter pipelinen' },
      ],
      answer: 0,
      explanation: {
        en: 'Each stage receives the previous stage\'s output: the filter passes on only the long words, and map transforms exactly those into their lengths. The lengths never see the words the filter dropped.',
        da: 'Hvert trin modtager forrige trins output: Filteret giver kun de lange ord videre, og map omdanner præcis dem til deres længder. Længderne ser aldrig de ord, filteret droppede.',
      },
    }),
    b.single({
      slug: 'loop-vs-pipeline',
      section: 'Combining operations',
      prompt: {
        en: 'The loop version and the stream version produce lists with the same contents. What still differs between loopResult and streamResult?',
        da: 'Løkke-versionen og stream-versionen giver lister med samme indhold. Hvad er der stadig forskel på mellem loopResult og streamResult?',
      },
      code: 'List<String> loopResult = new ArrayList<>();\nfor (String name : names) {\n    if (name.length() > 3) {\n        loopResult.add(name.toUpperCase(Locale.ROOT));\n    }\n}\nCollections.sort(loopResult);\n\nList<String> streamResult = names.stream()\n        .filter(name -> name.length() > 3)\n        .map(name -> name.toUpperCase(Locale.ROOT))\n        .sorted()\n        .toList();',
      options: [
        { en: 'loopResult can still be edited; the list from toList() cannot', da: 'loopResult kan stadig redigeres; listen fra toList() kan ikke' },
        { en: 'streamResult is sorted, loopResult is not', da: 'streamResult er sorteret, loopResult er ikke' },
        { en: 'streamResult holds lowercase names', da: 'streamResult indeholder navne med små bogstaver' },
        { en: 'loopResult is unmodifiable, streamResult is not', da: 'loopResult kan ikke ændres, streamResult kan' },
      ],
      answer: 0,
      explanation: {
        en: 'Both lists hold the same sorted uppercase names, but loopResult is a mutable ArrayList while the pipeline\'s toList() result is unmodifiable. That is the one practical difference here.',
        da: 'Begge lister indeholder de samme sorterede navne med store bogstaver, men loopResult er en ændrbar ArrayList, mens pipelinens toList()-resultat ikke kan ændres. Det er den ene praktiske forskel her.',
      },
    }),
    b.bug({
      slug: 'filter-threshold-bug',
      section: 'Combining operations',
      prompt: {
        en: 'The method should keep only names longer than three characters, uppercase them and sort them. For List.of("Diana", "Ann", "Bob") it returns [ANN, BOB, DIANA] instead of [DIANA]. Mark the line with the bug.',
        da: 'Metoden skal kun beholde navne på mere end tre tegn, sætte dem med store bogstaver og sortere dem. For List.of("Diana", "Ann", "Bob") returnerer den [ANN, BOB, DIANA] i stedet for [DIANA]. Markér linjen med fejlen.',
      },
      code: 'static List<String> longUpperSorted(List<String> names) {\n    return names.stream()\n            .filter(name -> name.length() >= 3)\n            .map(name -> name.toUpperCase(Locale.ROOT))\n            .sorted()\n            .toList();\n}',
      line: 3,
      explanation: {
        en: 'Line 3 uses >= 3, which also keeps three-character names such as Ann and Bob. The condition must be name.length() > 3.',
        da: 'Linje 3 bruger >= 3, som også beholder navne på tre tegn som Ann og Bob. Betingelsen skal være name.length() > 3.',
      },
    }),

    // Sorting and removing duplicates
    b.output({
      slug: 'sorted-distinct-three',
      section: 'Sorting and removing duplicates',
      code: 'List<Integer> data = List.of(5, 1, 5, 3, 9, 1, 7, 3);\nSystem.out.println(data.stream().sorted().toList());\nSystem.out.println(data.stream().distinct().toList());\nSystem.out.println(data.stream().distinct().sorted().toList());',
      options: [
        '[1, 1, 3, 3, 5, 5, 7, 9]\n[5, 1, 3, 9, 7]\n[1, 3, 5, 7, 9]',
        '[1, 3, 5, 7, 9]\n[5, 1, 3, 9, 7]\n[1, 1, 3, 3, 5, 5, 7, 9]',
        '[1, 1, 3, 3, 5, 5, 7, 9]\n[1, 3, 5, 7, 9]\n[5, 1, 3, 9, 7]',
        '[1, 3, 5, 7, 9]\n[1, 3, 5, 7, 9]\n[1, 3, 5, 7, 9]',
      ],
      answer: 0,
      explanation: {
        en: 'sorted() orders all eight values; distinct() keeps the first occurrence of each value in list order, giving 5, 1, 3, 9, 7. Distinct first and sorted second combine both effects.',
        da: 'sorted() sorterer alle otte værdier; distinct() beholder den første forekomst af hver værdi i listens rækkefølge, hvilket giver 5, 1, 3, 9, 7. Først distinct og derefter sorted kombinerer begge effekter.',
      },
    }),
    b.output({
      slug: 'sorted-case-order',
      section: 'Sorting and removing duplicates',
      code: 'List<String> words = List.of("banana", "Apple", "cherry");\nSystem.out.println(words.stream().sorted().toList());',
      options: ['[Apple, banana, cherry]', '[banana, Apple, cherry]', '[apple, banana, cherry]', '[banana, cherry, Apple]'],
      answer: 0,
      explanation: {
        en: 'sorted() uses natural order, and for strings that is lexicographic by character value, so the capital A of Apple sorts before the lowercase b of banana. Case affects the result.',
        da: 'sorted() bruger naturlig rækkefølge, og for strenge er det leksikografisk efter tegnværdi, så det store A i Apple sorteres før det lille b i banana. Der er forskel på store og små bogstaver.',
      },
    }),
    b.single({
      slug: 'distinct-first-occurrence',
      section: 'Sorting and removing duplicates',
      prompt: {
        en: 'data is List.of(3, 1, 3, 2). What does data.stream().distinct().toList() return, and why?',
        da: 'data er List.of(3, 1, 3, 2). Hvad returnerer data.stream().distinct().toList(), og hvorfor?',
      },
      options: [
        { en: '[3, 1, 2] — the first occurrence of each value, in list order', da: '[3, 1, 2] — den første forekomst af hver værdi i liste-rækkefølge' },
        { en: '[1, 2, 3] — distinct sorts before removing duplicates', da: '[1, 2, 3] — distinct sorterer, før den fjerner dubletter' },
        { en: '[3, 1, 2] — the last occurrence of each value', da: '[3, 1, 2] — den sidste forekomst af hver værdi' },
        { en: '[1, 2] — distinct removes the first occurrence of each value', da: '[1, 2] — distinct fjerner den første forekomst af hver værdi' },
      ],
      answer: 0,
      explanation: {
        en: 'For an ordered stream such as a list stream, distinct() keeps the first occurrence of each equal value and preserves order. It does not sort; a separate sorted() would be needed for that.',
        da: 'For en ordnet stream som en liste-stream beholder distinct() den første forekomst af hver ens værdi og bevarer rækkefølgen. Den sorterer ikke; dertil kræves en separat sorted().',
      },
    }),
    b.single({
      slug: 'distinct-equals',
      section: 'Sorting and removing duplicates',
      prompt: {
        en: 'Point inherits equals() and hashCode() from Object. Two separately created Point objects hold the same x and y. What does distinct() do with them in a stream?',
        da: 'Point arver equals() og hashCode() fra Object. To separat oprettede Point-objekter har samme x og y. Hvad gør distinct() med dem i en stream?',
      },
      options: [
        { en: 'It keeps both, because equality depends on the equals implementation', da: 'Den beholder begge, fordi lighed afhænger af equals-implementeringen' },
        { en: 'It keeps one, because distinct compares field contents', da: 'Den beholder én, fordi distinct sammenligner feltindhold' },
        { en: 'It throws an exception, because Point is not comparable', da: 'Den kaster en undtagelse, fordi Point ikke er comparable' },
        { en: 'It keeps one, because objects with the same fields are always equal', da: 'Den beholder én, fordi objekter med samme felter altid er ens' },
      ],
      answer: 0,
      explanation: {
        en: 'distinct() removes duplicates according to equals(). The inherited Object.equals() checks whether the two references point to the same object. Matching field values do not make the points equal.',
        da: 'distinct() fjerner dubletter ud fra equals(). Den nedarvede Object.equals() undersøger, om referencerne peger på samme objekt. Ens feltværdier gør ikke de to punkter ens.',
      },
    }),
    b.single({
      slug: 'sorted-comparator',
      section: 'Sorting and removing duplicates',
      prompt: {
        en: 'A stream holds objects of a class that does not support natural comparison. What must be passed to sorted() for the pipeline to work?',
        da: 'En stream indeholder objekter af en klasse, der ikke understøtter naturlig sammenligning. Hvad skal gives med til sorted(), for at pipelinen virker?',
      },
      options: [
        { en: 'A suitable Comparator', da: 'En passende Comparator' },
        { en: 'Nothing — sorted() works on every type of object', da: 'Intet — sorted() virker på alle typer objekter' },
        { en: 'A Predicate that decides the order', da: 'Et Predicate, der beslutter rækkefølgen' },
        { en: 'A Function that converts the objects to numbers', da: 'En Function, der konverterer objekterne til tal' },
      ],
      answer: 0,
      explanation: {
        en: 'sorted() uses natural order, which requires the elements to support natural comparison. If they do not, a suitable Comparator must be passed to sorted(comparator).',
        da: 'sorted() bruger naturlig rækkefølge, hvilket kræver, at elementerne understøtter naturlig sammenligning. Gør de ikke det, skal en passende Comparator gives med til sorted(comparator).',
      },
    }),

    // Taking a slice with `skip` and `limit`
    b.output({
      slug: 'paging',
      section: 'Taking a slice with `skip` and `limit`',
      code: 'List<String> names = List.of("Alice", "Bob", "Charlie", "Diana", "Eve");\nSystem.out.println(names.stream().skip(2).limit(2).toList());\nSystem.out.println(names.stream().limit(2).toList());\nSystem.out.println(names.stream().skip(2).toList());',
      options: [
        '[Charlie, Diana]\n[Alice, Bob]\n[Charlie, Diana, Eve]',
        '[Charlie, Diana]\n[Alice, Bob]\n[Charlie, Diana]',
        '[Alice, Bob]\n[Charlie, Diana]\n[Charlie, Diana, Eve]',
        '[Bob, Charlie]\n[Alice, Bob]\n[Bob, Charlie, Diana, Eve]',
      ],
      answer: 0,
      explanation: {
        en: 'skip(2) discards Alice and Bob, and limit(2) then keeps at most two of the rest: Charlie and Diana. limit(2) alone takes the first two, and skip(2) alone keeps everything from the third onwards.',
        da: 'skip(2) dropper Alice og Bob, og limit(2) beholder derefter højst to af resten: Charlie og Diana. limit(2) alene tager de to første, og skip(2) alene beholder alt fra den tredje og frem.',
      },
    }),
    b.output({
      slug: 'limit-skip-empty',
      section: 'Taking a slice with `skip` and `limit`',
      code: 'List<String> names = List.of("Alice", "Bob", "Charlie", "Diana");\nSystem.out.println(names.stream().limit(2).skip(2).toList());',
      options: ['[]', '[Alice, Bob]', '[Charlie, Diana]', '[Bob, Charlie]'],
      answer: 0,
      explanation: {
        en: 'limit(2) keeps Alice and Bob, and skip(2) then discards exactly those, leaving nothing. With skip(2).limit(2) the result would be [Charlie, Diana]; the order of the two operations matters.',
        da: 'limit(2) beholder Alice og Bob, og skip(2) dropper derefter præcis dem, så resultatet er tomt. Med skip(2).limit(2) ville resultatet være [Charlie, Diana]; rækkefølgen af de to operationer betyder noget.',
      },
    }),
    b.match({
      slug: 'skip-limit-forms',
      section: 'Taking a slice with `skip` and `limit`',
      prompt: {
        en: 'students is List.of("Ann", "Bob", "Cara", "Dan", "Eve", "Finn"). Match each pipeline fragment with the list it produces.',
        da: 'students er List.of("Ann", "Bob", "Cara", "Dan", "Eve", "Finn"). Match hvert pipeline-fragment med listen, det giver.',
      },
      pairs: [
        [{ code: 'skip(2)' }, { en: '[Cara, Dan, Eve, Finn]', da: '[Cara, Dan, Eve, Finn]' }],
        [{ code: 'limit(2)' }, { en: '[Ann, Bob]', da: '[Ann, Bob]' }],
        [{ code: 'skip(2).limit(2)' }, { en: '[Cara, Dan]', da: '[Cara, Dan]' }],
        [{ code: 'limit(2).skip(2)' }, { en: '[]', da: '[]' }],
      ],
      explanation: {
        en: 'skip discards the first n elements and limit keeps at most the first n. skip(2).limit(2) takes elements three and four, while limit(2).skip(2) leaves nothing.',
        da: 'skip dropper de første n elementer, og limit beholder højst de første n. skip(2).limit(2) tager element tre og fire, mens limit(2).skip(2) efterlader ingenting.',
      },
    }),
    b.typed({
      slug: 'page-pipeline',
      section: 'Taking a slice with `skip` and `limit`',
      prompt: {
        en: 'Page 3 with a page size of 2 needs elements 5 and 6. Complete the pipeline with the two operations, in order: skip the earlier pages first, then limit to the page size.',
        da: 'Side 3 med en sidestørrelse på 2 skal bruge element 5 og 6. Udfyld pipelinen med de to operationer i rækkefølge: skip først de tidligere sider, og brug derefter limit med sidestørrelsen.',
      },
      code: 'static List<String> page3(List<String> names) {\n    return names.stream()\n            .{{answer}}\n            .toList();\n}',
      expected: 'skip(4).limit(2)',
      codeCheck:
        'import java.util.List;\n\npublic class Main {\n    static List<String> page3(List<String> names) {\n        return names.stream()\n                .{{answer}}\n                .toList();\n    }\n\n    public static void main(String[] args) {\n        if (!page3(List.of("A", "B", "C", "D", "E", "F")).equals(List.of("E", "F"))) throw new AssertionError("page 3 of six");\n        if (!page3(List.of("A", "B", "C", "D", "E")).equals(List.of("E"))) throw new AssertionError("a short last page keeps what is left");\n        if (!page3(List.of("A")).isEmpty()) throw new AssertionError("past the end gives nothing");\n    }\n}',
      explanation: {
        en: 'Pages 1 and 2 hold four elements, so skip(4) discards them and limit(2) keeps at most the two elements of page 3. The order matters: limit(2).skip(4) would leave nothing.',
        da: 'Side 1 og 2 indeholder fire elementer, så skip(4) dropper dem, og limit(2) beholder højst de to elementer på side 3. Rækkefølgen betyder noget: limit(2).skip(4) ville efterlade ingenting.',
      },
    }),
    b.single({
      slug: 'skip-negative-argument',
      section: 'Taking a slice with `skip` and `limit`',
      prompt: {
        en: 'What happens when this pipeline runs?',
        da: 'Hvad sker der, når denne pipeline kører?',
      },
      code: 'List<Integer> numbers = List.of(1, 2, 3);\nSystem.out.println(numbers.stream().skip(-1).toList());',
      options: [
        { en: 'It fails at runtime: skip requires a non-negative argument', da: 'Den fejler under kørslen: skip kræver et ikke-negativt argument' },
        { en: 'It prints [1, 2, 3] — a negative count skips nothing', da: 'Den udskriver [1, 2, 3] — et negativt antal dropper ingenting' },
        { en: 'It prints [] — a negative count skips everything', da: 'Den udskriver [] — et negativt antal dropper alt' },
        { en: 'It prints [3, 2, 1] — a negative count reverses the order', da: 'Den udskriver [3, 2, 1] — et negativt antal vender rækkefølgen' },
      ],
      answer: 0,
      explanation: {
        en: 'skip(n) and limit(n) are intermediate operations that require non-negative arguments. A negative value does not mean "skip nothing"; the pipeline fails when it runs.',
        da: 'skip(n) og limit(n) er mellemoperationer, der kræver ikke-negative argumenter. En negativ værdi betyder ikke "dropp ingenting"; pipelinen fejler, når den kører.',
      },
    }),

    // Counting and numeric summaries
    b.output({
      slug: 'numeric-summaries',
      section: 'Counting and numeric summaries',
      code: 'List<Integer> numbers = List.of(4, 15, 8, 22, 11);\nSystem.out.println(numbers.stream().filter(number -> number > 10).count());\nSystem.out.println(numbers.stream().mapToInt(number -> number).sum());\nSystem.out.println(numbers.stream().mapToInt(number -> number).average().orElse(0));\nSystem.out.println(numbers.stream().mapToInt(number -> number).min().orElse(0));\nSystem.out.println(numbers.stream().mapToInt(number -> number).max().orElse(0));',
      options: ['3\n60\n12.0\n4\n22', '3\n60\n12\n4\n22', '2\n60\n12.0\n4\n22', '3\n60\n12.0\n22\n4'],
      answer: 0,
      explanation: {
        en: 'Three numbers are above 10; the sum is 60, the average 12.0 (printed with the decimal part), the minimum 4 and the maximum 22. Each calculation uses its own fresh stream.',
        da: 'Tre tal er over 10; summen er 60, gennemsnittet 12.0, mindste værdi 4 og største værdi 22. Hver beregning bruger sin egen friske stream.',
      },
    }),
    b.matrix({
      slug: 'summary-results',
      section: 'Counting and numeric summaries',
      prompt: {
        en: 'For each operation on an IntStream, is the result a plain number or an Optional that may be empty?',
        da: 'For hver operation på en IntStream: Er resultatet et almindeligt tal eller en Optional, der kan være tom?',
      },
      columns: [
        { en: 'A plain number', da: 'Et almindeligt tal' },
        { en: 'An Optional that may be empty', da: 'En Optional, der kan være tom' },
      ],
      rows: [
        [{ en: 'sum()', da: 'sum()' }, 0],
        [{ en: 'average()', da: 'average()' }, 1],
        [{ en: 'min()', da: 'min()' }, 1],
        [{ en: 'max()', da: 'max()' }, 1],
      ],
      explanation: {
        en: 'sum() returns an int directly, and on an empty stream that is 0. average(), min() and max() return OptionalDouble or OptionalInt, because there may be no element; orElse supplies a fallback.',
        da: 'sum() returnerer en int direkte, og på en tom stream er det 0. average(), min() og max() returnerer OptionalDouble eller OptionalInt, fordi der kan mangle elementer; orElse leverer en standardværdi.',
      },
    }),
    b.single({
      slug: 'count-returns-long',
      section: 'Counting and numeric summaries',
      prompt: {
        en: 'This line compiles and runs. What type does the value of aboveTen have?',
        da: 'Denne linje kompilerer og kører. Hvilken type har værdien af aboveTen?',
      },
      code: 'long aboveTen = numbers.stream()\n        .filter(number -> number > 10)\n        .count();',
      options: [
        { en: 'long — count() returns the count as a long', da: 'long — count() returnerer antallet som en long' },
        { en: 'int — counts always fit in an int', da: 'int — antal passer altid i en int' },
        { en: 'OptionalLong, because the stream may be empty', da: 'OptionalLong, fordi streamen kan være tom' },
        { en: 'boolean, because it answers a question about the elements', da: 'boolean, fordi den svarer på et spørgsmål om elementerne' },
      ],
      answer: 0,
      explanation: {
        en: 'count() is terminal and returns a long. An empty stream simply counts 0; no optional wrapper is involved, and a long is used even though counts usually fit in an int.',
        da: 'count() er terminal og returnerer en long. En tom stream tæller bare 0; der er ingen Optional-indpakning, og en long bruges, selv om antal normalt kan være i en int.',
      },
    }),
    b.single({
      slug: 'orelse-meaning',
      section: 'Counting and numeric summaries',
      prompt: {
        en: 'An empty list is summarised: numbers.stream().mapToInt(n -> n).min().orElse(0). What does the result 0 mean?',
        da: 'En tom liste opsummeres: numbers.stream().mapToInt(n -> n).min().orElse(0). Hvad betyder resultatet 0?',
      },
      options: [
        { en: 'It is the chosen fallback; an empty dataset has no actual minimum', da: 'Det er den valgte standardværdi; et tomt datasæt har ingen faktisk mindste værdi' },
        { en: 'It proves that the minimum of an empty dataset is 0', da: 'Det beviser, at den mindste værdi i et tomt datasæt er 0' },
        { en: 'It is the minimum, because min() returns 0 when nothing matches', da: 'Det er den mindste værdi, fordi min() returnerer 0, når intet passer' },
        { en: 'It signals an error the program must check for', da: 'Det signalerer en fejl, programmet skal tjekke for' },
      ],
      answer: 0,
      explanation: {
        en: 'orElse(0) only supplies a fallback for an empty optional. It does not mean an empty dataset has a minimum, maximum or average of zero — the fallback must suit the problem.',
        da: 'orElse(0) leverer kun en standardværdi til en tom optional. Det betyder ikke, at et tomt datasæt har en mindste værdi, største værdi eller et gennemsnit på nul — standardværdien skal passe til problemet.',
      },
    }),
    b.typed({
      slug: 'maptoint-unbox',
      section: 'Counting and numeric summaries',
      prompt: {
        en: 'Complete the method so total returns the sum of the numbers. The slot must convert the Stream<Integer> into a primitive IntStream; name the lambda parameter number.',
        da: 'Udfyld metoden, så total returnerer summen af tallene. Pladsen skal konvertere Stream<Integer> til en primitiv IntStream; kald lambda-parameteren number.',
      },
      code: 'static int total(List<Integer> numbers) {\n    return numbers.stream()\n            .{{answer}}\n            .sum();\n}',
      expected: 'mapToInt(number -> number)',
      alternatives: ['mapToInt((number) -> number)', 'mapToInt(Integer::intValue)'],
      codeCheck:
        'import java.util.List;\n\npublic class Main {\n    static int total(List<Integer> numbers) {\n        return numbers.stream()\n                .{{answer}}\n                .sum();\n    }\n\n    public static void main(String[] args) {\n        if (total(List.of(4, 15, 8, 22, 11)) != 60) throw new AssertionError("the sum of the numbers");\n        if (total(List.of()) != 0) throw new AssertionError("an empty stream sums to 0");\n        if (total(List.of(-3)) != -3) throw new AssertionError("a negative value");\n    }\n}',
      explanation: {
        en: 'mapToInt unboxes each Integer into a primitive int, giving an IntStream whose sum() returns an int. The identity lambda number -> number passes each value through unchanged.',
        da: 'mapToInt udpakker hver Integer til en primitiv int og giver en IntStream, hvis sum() returnerer en int. Identitets-lambdaen number -> number giver hver værdi videre uændret.',
      },
    }),
    retire(b.matrix({
      slug: 'unboxing-facts',
      section: 'Counting and numeric summaries',
      prompt: {
        en: 'Is each statement about mapToInt and numeric summaries true or false?',
        da: 'Er hvert udsagn om mapToInt og numeriske opsummeringer sandt eller falsk?',
      },
      rows: [
        [{ en: 'mapToInt unboxes each Integer into a primitive int.', da: 'mapToInt udpakker hver Integer til en primitiv int.' }, 0],
        [{ en: 'A null element in the list fails during the unboxing.', da: 'Et null-element i listen fejler under udpakningen.' }, 0],
        [{ en: 'An int sum can still overflow.', da: 'En int-sum kan stadig få overflow.' }, 0],
        [{ en: 'Stream processing removes the numeric range limits.', da: 'Stream-behandling fjerner tallenes intervalgrænser.' }, 1],
      ],
      explanation: {
        en: 'mapToInt(number -> number) unboxes each Integer, so a null element fails during unboxing. Stream processing does not remove numeric range limits: an int sum can still overflow.',
        da: 'mapToInt(number -> number) udpakker hver Integer, så et null-element fejler under udpakningen. Stream-behandling fjerner ikke tallenes intervalgrænser: En int-sum kan stadig få overflow.',
      },
    })),
    b.matrix({
      slug: 'unboxing-facts-mapper',
      section: 'Counting and numeric summaries',
      prompt: {
        en: 'Is each statement about mapToInt and numeric summaries true or false? Look at the mapper in each case.',
        da: 'Er hvert udsagn om mapToInt og numeriske opsummeringer sandt eller falsk? Se på mapperen i hvert tilfælde.',
      },
      rows: [
        [
          {
            en: 'In numbers.stream().mapToInt(n -> n).sum(), mapToInt unboxes each Integer into a primitive int.',
            da: 'I numbers.stream().mapToInt(n -> n).sum() udpakker mapToInt hver Integer til en primitiv int.',
          },
          0,
        ],
        [
          {
            en: 'In numbers.stream().mapToInt(n -> n).sum(), a null element fails during the unboxing.',
            da: 'I numbers.stream().mapToInt(n -> n).sum() udløser et null-element en NullPointerException, når lambdaen forsøger at konvertere det til int.',
          },
          0,
        ],
        [
          {
            en: 'In numbers.stream().mapToInt(n -> 0).sum(), a null element is accepted, because the mapper never unboxes it.',
            da: 'I numbers.stream().mapToInt(n -> 0).sum() accepteres et null-element, fordi mapperen aldrig udpakker det.',
          },
          0,
        ],
        [{ en: 'An int sum can still overflow.', da: 'En int-sum kan stadig få overflow.' }, 0],
        [{ en: 'Stream processing removes the numeric range limits.', da: 'Stream-behandling fjerner tallenes intervalgrænser.' }, 1],
      ],
      explanation: {
        en: 'In numbers.stream().mapToInt(n -> n).sum(), mapToInt unboxes each Integer, so a null element fails during unboxing. A mapper such as n -> 0 never unboxes the element and accepts a null. Stream processing does not remove numeric range limits: an int sum can still overflow.',
        da: 'I numbers.stream().mapToInt(n -> n).sum() udpakker mapToInt hver Integer, så et null-element fejler under udpakningen. En mapper som n -> 0 udpakker aldrig elementet og accepterer null. Stream-behandling fjerner ikke tallenes intervalgrænser: En int-sum kan stadig få overflow.',
      },
    }),

    // Finding and matching
    b.match({
      slug: 'matching-ops',
      section: 'Finding and matching',
      prompt: {
        en: 'Match each operation with what it answers. scores is a List<Integer>.',
        da: 'Match hver operation med, hvad den svarer på. scores er en List<Integer>.',
      },
      pairs: [
        [{ code: 'anyMatch(score -> score >= 10)' }, { en: 'Whether at least one element matches', da: 'Om mindst ét element passer' }],
        [{ code: 'allMatch(score -> score >= 10)' }, { en: 'Whether every element matches', da: 'Om alle elementer passer' }],
        [{ code: 'noneMatch(score -> score >= 10)' }, { en: 'Whether no element matches', da: 'Om ingen elementer passer' }],
        [{ code: 'findFirst()' }, { en: 'The first remaining element, as an Optional', da: 'Det første resterende element, som en Optional' }],
      ],
      explanation: {
        en: 'The three matching operations take a predicate and return a boolean, and they can stop as soon as their answer is determined. findFirst() returns an Optional because there may be no element.',
        da: 'De tre match-operationer tager et prædikat og returnerer en boolean, og de kan stoppe, så snart deres svar står fast. findFirst() returnerer en Optional, fordi der kan mangle et element.',
      },
    }),
    b.output({
      slug: 'matching-example',
      section: 'Finding and matching',
      code: 'List<Integer> scores = List.of(4, 7, 2, 9, 5);\nSystem.out.println(scores.stream().anyMatch(score -> score >= 10));\nSystem.out.println(scores.stream().allMatch(score -> score >= 5));\nSystem.out.println(scores.stream().noneMatch(score -> score < 0));\nSystem.out.println(scores.stream().filter(score -> score > 6).findFirst().orElse(-1));\nSystem.out.println(scores.stream().filter(score -> score > 100).findFirst().orElse(-1));',
      options: ['false\nfalse\ntrue\n7\n-1', 'false\ntrue\ntrue\n7\n-1', 'true\nfalse\nfalse\n9\n-1', 'false\nfalse\ntrue\n7\n9'],
      answer: 0,
      explanation: {
        en: 'No score reaches 10, so anyMatch is false; 2 is below 5, so allMatch is false; no score is negative, so noneMatch is true. findFirst() takes the first score above 6, which is 7, and the fallback -1 when nothing is above 100.',
        da: 'Ingen score når op på 10, så anyMatch er falsk; 2 er under 5, så allMatch er falsk; ingen score er negativ, så noneMatch er sand. findFirst() tager den første score over 6, som er 7, og standardværdien -1, når intet er over 100.',
      },
    }),
    b.matrix({
      slug: 'empty-stream-behaviour',
      section: 'Finding and matching',
      prompt: {
        en: 'Is each statement about an empty stream true or false?',
        da: 'Er hvert udsagn om en tom stream sandt eller falsk?',
      },
      rows: [
        [{ en: 'anyMatch on an empty stream returns false.', da: 'anyMatch på en tom stream returnerer false.' }, 0],
        [{ en: 'allMatch on an empty stream returns false.', da: 'allMatch på en tom stream returnerer false.' }, 1],
        [{ en: 'noneMatch on an empty stream returns false.', da: 'noneMatch på en tom stream returnerer false.' }, 1],
        [{ en: 'findFirst() on an empty stream returns an empty Optional.', da: 'findFirst() på en tom stream returnerer en tom Optional.' }, 0],
      ],
      explanation: {
        en: 'On an empty stream, anyMatch has found no matching element and returns false, while allMatch and noneMatch both return true. findFirst() finds no element and gives an empty Optional.',
        da: 'På en tom stream har anyMatch intet matchende element fundet og returnerer false, mens allMatch og noneMatch begge returnerer true. findFirst() finder intet element og giver en tom Optional.',
      },
    }),
    b.single({
      slug: 'findfirst-not-min',
      section: 'Finding and matching',
      prompt: {
        en: 'scores is List.of(4, 7, 2, 9). What does scores.stream().filter(score -> score > 2).findFirst().orElse(-1) return?',
        da: 'scores er List.of(4, 7, 2, 9). Hvad returnerer scores.stream().filter(score -> score > 2).findFirst().orElse(-1)?',
      },
      options: [
        { en: '4 — the first matching element in the list\'s order, not the smallest', da: '4 — det første matchende element i listens rækkefølge, ikke det mindste' },
        { en: '9 — findFirst() finds the largest remaining value', da: '9 — findFirst() finder den største resterende værdi' },
        { en: '2 — findFirst() finds the smallest value', da: '2 — findFirst() finder den mindste værdi' },
        { en: '-1 — the filter removes every element', da: '-1 — filteret fjerner alle elementerne' },
      ],
      answer: 0,
      explanation: {
        en: 'findFirst() returns the first remaining element in encounter order: 4. It does not find the smallest unless the pipeline has first put the elements in the required order.',
        da: 'findFirst() returnerer det første resterende element i den rækkefølge, de kommer i: 4. Den finder ikke den mindste, medmindre pipelinen først har sat elementerne i den ønskede rækkefølge.',
      },
    }),

    // Processing objects
    b.output({
      slug: 'honour-roll',
      section: 'Processing objects',
      prompt: {
        en: 'Student is a class with getName(), getAge(), getAverage() and getProgramme().',
        da: 'Student er en klasse med getName(), getAge(), getAverage() og getProgramme().',
      },
      code: 'List<Student> students = List.of(\n        new Student("Alice", 19, 10.5, "Software"),\n        new Student("Ben", 17, 7.0, "Business"),\n        new Student("Cara", 22, 11.2, "Software"),\n        new Student("Dan", 18, 5.5, "Design"),\n        new Student("Finn", 16, 8.5, "Software"),\n        new Student("Hugo", 19, 12.0, "Software"));\n\nList<String> honourRoll = students.stream()\n        .filter(student -> student.getAge() >= 18)\n        .filter(student -> student.getAverage() >= 10.0)\n        .map(student -> student.getName().toUpperCase(Locale.ROOT)\n                + " (" + student.getProgramme() + "): " + student.getAverage())\n        .toList();\nhonourRoll.forEach(System.out::println);',
      run: 'import java.util.List;\nimport java.util.Locale;\n\npublic class Main {\n    static class Student {\n        private final String name;\n        private final int age;\n        private final double average;\n        private final String programme;\n\n        Student(String name, int age, double average, String programme) {\n            this.name = name;\n            this.age = age;\n            this.average = average;\n            this.programme = programme;\n        }\n\n        String getName() { return name; }\n        int getAge() { return age; }\n        double getAverage() { return average; }\n        String getProgramme() { return programme; }\n    }\n\n    public static void main(String[] args) {\n        List<Student> students = List.of(\n                new Student("Alice", 19, 10.5, "Software"),\n                new Student("Ben", 17, 7.0, "Business"),\n                new Student("Cara", 22, 11.2, "Software"),\n                new Student("Dan", 18, 5.5, "Design"),\n                new Student("Finn", 16, 8.5, "Software"),\n                new Student("Hugo", 19, 12.0, "Software"));\n\n        List<String> honourRoll = students.stream()\n                .filter(student -> student.getAge() >= 18)\n                .filter(student -> student.getAverage() >= 10.0)\n                .map(student -> student.getName().toUpperCase(Locale.ROOT)\n                        + " (" + student.getProgramme() + "): " + student.getAverage())\n                .toList();\n        honourRoll.forEach(System.out::println);\n    }\n}',
      options: [
        'ALICE (Software): 10.5\nCARA (Software): 11.2\nHUGO (Software): 12.0',
        'ALICE (Software): 10.5\nCARA (Software): 11.2\nDAN (Design): 5.5\nHUGO (Software): 12.0',
        'Alice (Software): 10.5\nCara (Software): 11.2\nHugo (Software): 12.0',
        'ALICE (Software): 10.5\nCARA (Software): 11.2\nFINN (Software): 8.5\nHUGO (Software): 12.0',
      ],
      answer: 0,
      explanation: {
        en: 'Both filters run before the formatting map, so only Alice, Cara and Hugo (18 or older and an average of at least 10) become labels. Dan is 18 but fails the average test, and Finn fails the age test, so neither is formatted.',
        da: 'Begge filtre kører før formaterings-mappet, så kun Alice, Cara og Hugo (18 eller ældre og et gennemsnit på mindst 10) bliver til etiketter. Dan er 18, men dumpede gennemsnitstesten, og Finn dumpede alderstesten, så ingen af dem formateres.',
      },
    }),
    b.single({
      slug: 'getaverage-boxed',
      section: 'Processing objects',
      prompt: {
        en: 'students is a List<Student>, and Student has a method double getAverage(). What is the type of the stream after .map(Student::getAverage)?',
        da: 'students er en List<Student>, og Student har en metode double getAverage(). Hvilken type har streamen efter .map(Student::getAverage)?',
      },
      options: [
        { en: 'Stream<Double> — the double values arrive boxed', da: 'Stream<Double> — double-værdierne kommer indpakkede' },
        { en: 'DoubleStream — map automatically picks the primitive type', da: 'DoubleStream — map vælger automatisk den primitive type' },
        { en: 'Stream<Student> — map keeps the element type', da: 'Stream<Student> — map beholder elementtypen' },
        { en: 'Stream<String> — averages become text', da: 'Stream<String> — gennemsnit bliver til tekst' },
      ],
      answer: 0,
      explanation: {
        en: 'Student::getAverage returns a double, which map boxes into Double, giving a Stream<Double>. map does not choose a primitive type on its own; converting to a primitive stream is what mapToInt does.',
        da: 'Student::getAverage returnerer en double, som map pakker ind i Double, hvilket giver en Stream<Double>. map vælger ikke selv en primitiv type; det er mapToInt, der konverterer til en primitiv stream.',
      },
    }),
    b.typed({
      slug: 'filter-ispassing',
      section: 'Processing objects',
      prompt: {
        en: 'Complete the pipeline so it keeps only the passing students. Student has a method boolean isPassing().',
        da: 'Udfyld pipelinen, så den kun beholder de bestående studerende. Student har en metode boolean isPassing().',
      },
      code: 'static List<Student> passing(List<Student> students) {\n    return students.stream()\n            .filter({{answer}})\n            .toList();\n}',
      expected: 'Student::isPassing',
      alternatives: ['student -> student.isPassing()', '(student) -> student.isPassing()'],
      codeCheck:
        'import java.util.List;\n\npublic class Main {\n    static class Student {\n        private final String name;\n        private final double average;\n\n        Student(String name, double average) {\n            this.name = name;\n            this.average = average;\n        }\n\n        String getName() { return name; }\n        boolean isPassing() { return average >= 6.0; }\n    }\n\n    static List<Student> passing(List<Student> students) {\n        return students.stream()\n                .filter({{answer}})\n                .toList();\n    }\n\n    public static void main(String[] args) {\n        List<Student> kept = passing(List.of(new Student("A", 7.0), new Student("B", 5.5), new Student("C", 6.0)));\n        if (kept.size() != 2) throw new AssertionError("keeps the students with average >= 6.0");\n        if (!kept.get(0).getName().equals("A") || !kept.get(1).getName().equals("C")) throw new AssertionError("the wrong students were kept");\n        if (!passing(List.of()).isEmpty()) throw new AssertionError("empty input gives an empty list");\n    }\n}',
      explanation: {
        en: 'Student::isPassing supplies a Predicate<Student> by calling each student\'s isPassing() method; the lambda student -> student.isPassing() is the same thing written out. The students stay Student objects; only a later map would change their type.',
        da: 'Student::isPassing leverer et Predicate<Student> ved at kalde hver students isPassing()-metode; lambdaen student -> student.isPassing() er det samme skrevet ud. De studerende forbliver Student-objekter; først et senere map ville ændre deres type.',
      },
    }),
    b.bug({
      slug: 'filter-after-map-bug',
      section: 'Processing objects',
      prompt: {
        en: 'The method should return the names of the passing students, but it does not compile. Mark the line with the bug.',
        da: 'Metoden skal returnere navnene på de bestående studerende, men den kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static List<String> passingNames(List<Student> students) {\n    return students.stream()\n            .map(Student::getName)\n            .filter(Student::isPassing)\n            .toList();\n}',
      line: 4,
      explanation: {
        en: 'After map the stream holds Strings, and a String has no isPassing() method, so line 4 does not compile. Filter first, while the elements are still Student objects, and then map to names.',
        da: 'Efter map indeholder streamen Strings, og en String har ingen isPassing()-metode, så linje 4 kan ikke kompilere. Filtrér først, mens elementerne stadig er Student-objekter, og map derefter til navne.',
      },
    }),
  ],
};
