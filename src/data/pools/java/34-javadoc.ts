import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.34-javadoc';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.javadoc']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Documentation comments and ordinary comments
    b.single({
      slug: 'ordinary-block-comment-ignored',
      section: 'Documentation comments and ordinary comments',
      prompt: {
        en: 'The comment above add() uses /* ... */. What does Javadoc do with that comment?',
        da: 'Kommentaren over add() bruger /* ... */. Hvad gør Javadoc med den kommentar?',
      },
      code: '/* Adds two integers and returns their sum. */\npublic static int add(int left, int right) {\n    return left + right;\n}',
      options: [
        {
          en: 'It ignores it, so add() has no description in the generated page.',
          da: 'Den ignorerer den, så add() ikke har nogen beskrivelse på den genererede side.',
        },
        {
          en: "It uses it as the method's main description.",
          da: 'Den bruger den som metodens hovedbeskrivelse.',
        },
        {
          en: 'It treats it as the summary and stops generation with an error.',
          da: 'Den behandler den som opsummering og stopper genereringen med en fejl.',
        },
        {
          en: 'It copies it into the page as a code block.',
          da: 'Den kopierer den ind på siden som en kodeblok.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Only the traditional /** ... */ block is a documentation comment; /* ... */ is an ordinary block comment, so Javadoc ignores it. Markdown documentation comments use /// from JDK 23. A missing description is not an error for the tool.',
        da: 'Kun den traditionelle /** ... */-blok er en dokumentationskommentar; /* ... */ er en almindelig blokkommentar, så Javadoc ignorerer den. Markdown-dokumentationskommentarer bruger /// fra JDK 23. En manglende beskrivelse er ikke en fejl for værktøjet.',
      },
    }),
    b.matrix({
      slug: 'placement-rules',
      section: 'Documentation comments and ordinary comments',
      prompt: {
        en: 'Are these statements about documentation comments true or false?',
        da: 'Er disse udsagn om dokumentationskommentarer sande eller falske?',
      },
      rows: [
        [
          {
            en: 'A documentation comment is placed immediately before its declaration, before any annotations.',
            da: 'En dokumentationskommentar placeres umiddelbart før sin deklaration, før eventuelle annotationer.',
          },
          0,
        ],
        [
          {
            en: 'A /** ... */ block inside a method body documents the local variable declared after it.',
            da: 'En /** ... */ blok inde i en metodekrop dokumenterer den lokale variabel, der erklæres efter den.',
          },
          1,
        ],
        [
          {
            en: 'The leading * on each line is required for Javadoc to recognise the comment.',
            da: 'Den ledende * på hver linje er påkrævet, for at Javadoc genkender kommentaren.',
          },
          1,
        ],
        [
          {
            en: "A method's documentation belongs outside the method body, above the header.",
            da: 'En metodes dokumentation hører uden for metodekroppen, over metodehovedet.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Documentation comes before the declaration and before annotations. The leading asterisks are only a formatting convention, and local variables are not API entries.',
        da: 'Dokumentation står før deklarationen og før annotationer. De ledende stjerner er kun en formateringskonvention, og lokale variabler er ikke API-poster.',
      },
    }),
    b.multi({
      slug: 'what-becomes-an-entry',
      section: 'Documentation comments and ordinary comments',
      prompt: {
        en: 'Which of these can have a documentation comment that becomes an API entry in the standard generated documentation? Select all that apply.',
        da: 'Hvilke af disse kan have en dokumentationskommentar, som bliver en API-post i den standardgenererede dokumentation? Vælg alle, der passer.',
      },
      options: [
        { en: 'A class', da: 'En klasse' },
        { en: 'A public constant field', da: 'Et offentligt konstantfelt' },
        { en: 'A local variable inside a method', da: 'En lokal variabel inde i en metode' },
        { en: 'A constructor', da: 'En konstruktør' },
        { en: 'A method parameter in the signature', da: 'En metodeparameter i signaturen' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: 'Classes, fields (including public constants) and constructors are API entries. Local variables and individual parameters are not separate entries; parameters are described with @param.',
        da: 'Klasser, felter (også offentlige konstanter) og konstruktører er API-poster. Lokale variabler og enkelte parametre er ikke selvstændige poster; parametre beskrives med @param.',
      },
    }),
    b.single({
      slug: 'markdown-doc-comments',
      section: 'Documentation comments and ordinary comments',
      prompt: {
        en: 'A project compiles with JDK 23. A developer documents a method with lines beginning ///. What is correct?',
        da: 'Et projekt kompilerer med JDK 23. En udvikler dokumenterer en metode med linjer, der begynder med ///. Hvad er korrekt?',
      },
      options: [
        {
          en: 'It is a Markdown documentation comment, so the description may use Markdown syntax.',
          da: 'Det er en Markdown-dokumentationskommentar, så beskrivelsen kan bruge Markdown-syntaks.',
        },
        {
          en: 'It is an ordinary line comment and is ignored by Javadoc.',
          da: 'Det er en almindelig linjekommentar og ignoreres af Javadoc.',
        },
        {
          en: 'It is only valid inside a /** ... */ block.',
          da: 'Den er kun gyldig inde i en /** ... */ blok.',
        },
        {
          en: 'It makes javac reject the file because documentation must use /**.',
          da: 'Den får javac til at afvise filen, fordi dokumentation skal bruge /**.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'JDK 23 and later support Markdown documentation comments beginning with ///. The traditional /** ... */ format still exists, but its descriptions use HTML rather than Markdown.',
        da: 'JDK 23 og nyere understøtter Markdown-dokumentationskommentarer, der begynder med ///. Det traditionelle /** ... */-format findes stadig, men dets beskrivelser bruger HTML i stedet for Markdown.',
      },
    }),

    // Descriptions and tags
    b.single({
      slug: 'summary-is-first-sentence',
      section: 'Descriptions and tags',
      prompt: {
        en: 'Which part supplies the summary shown in the member list for getName()?',
        da: 'Hvilken del leverer den opsummering, der vises i medlemslisten for getName()?',
      },
      code: "/**\n * Returns the student's name without trimming or other changes.\n * <p>The returned text is exactly the text supplied at construction.</p>\n *\n * @return the non-null name supplied at construction\n */\npublic String getName() {\n    return name;\n}",
      options: [
        {
          en: 'The first sentence of the main description.',
          da: 'Den første sætning i hovedbeskrivelsen.',
        },
        {
          en: 'The complete main description, including the <p> paragraph.',
          da: 'Hele hovedbeskrivelsen, inklusive <p>-afsnittet.',
        },
        { en: 'The text of the @return tag.', da: 'Teksten i @return-tagget.' },
        { en: 'The method signature.', da: 'Metodens signatur.' },
      ],
      answer: 0,
      explanation: {
        en: 'The first sentence of the main description normally becomes the summary in member lists. The @return text belongs on the detail page, not in the summary.',
        da: 'Den første sætning i hovedbeskrivelsen bliver normalt opsummeringen i medlemslister. @return-teksten hører til på detaljsiden, ikke i opsummeringen.',
      },
    }),
    b.tokens({
      slug: 'return-tag',
      section: 'Descriptions and tags',
      prompt: {
        en: 'Complete the documentation so it describes the returned value.',
        da: 'Udfyld dokumentationen, så den beskriver den returnerede værdi.',
      },
      code: '/**\n * Returns the identifier supplied at construction.\n *\n * {{tag}} the positive student identifier\n */\npublic int getStudentId() {\n    return studentId;\n}',
      tokens: ['@return', '@param', '@throws', '@since'],
      answers: { tag: 0 },
      explanation: {
        en: '@return documents the result of a value-returning method. @param is for parameters, @throws for exceptions, and @since records when the API became available.',
        da: '@return dokumenterer resultatet af en metode, der returnerer en værdi. @param er til parametre, @throws til undtagelser, og @since angiver, hvornår API’en blev tilgængelig.',
      },
    }),
    b.categorise({
      slug: 'block-or-inline-tag',
      section: 'Descriptions and tags',
      prompt: {
        en: 'Sort each Javadoc element as a block tag or an inline tag.',
        da: 'Sortér hvert Javadoc-element som block-tag eller inline-tag.',
      },
      categories: [
        { en: 'Block tag on its own line', da: 'Block-tag på sin egen linje' },
        { en: 'Inline tag inside a description', da: 'Inline-tag inde i en beskrivelse' },
      ],
      items: [
        [{ en: '@param', da: '@param' }, 0],
        [{ en: '@throws', da: '@throws' }, 0],
        [{ en: '@return', da: '@return' }, 0],
        [{ en: '{@code}', da: '{@code}' }, 1],
        [{ en: '{@link}', da: '{@link}' }, 1],
        [{ en: '{@literal}', da: '{@literal}' }, 1],
      ],
      explanation: {
        en: 'Block tags start on their own documentation lines after the main description. Inline tags such as {@code}, {@link} and {@literal} appear within a description.',
        da: 'Block-tags begynder på deres egne dokumentationslinjer efter hovedbeskrivelsen. Inline-tags som {@code}, {@link} og {@literal} står inde i en beskrivelse.',
      },
    }),
    b.single({
      slug: 'generic-type-parameter-tag',
      section: 'Descriptions and tags',
      prompt: {
        en: 'A generic method is declared as `public static <T> T first(List<T> items)`. How is its type parameter documented?',
        da: 'En generisk metode er erklæret som `public static <T> T first(List<T> items)`. Hvordan dokumenteres dens typeparameter?',
      },
      options: [
        { en: '@param <T> the element type of the list', da: '@param <T> listens elementtype' },
        { en: '@param T the element type of the list', da: '@param T listens elementtype' },
        { en: '@typeparam T the element type of the list', da: '@typeparam T listens elementtype' },
        { en: '@param items the element type of the list', da: '@param items listens elementtype' },
      ],
      answer: 0,
      explanation: {
        en: 'A generic type parameter is documented with the parameter name in angle brackets: @param <T>. Writing @param T describes a value parameter named T, which this method does not have.',
        da: 'En generisk typeparameter dokumenteres med parameternavnet i vinkelparenteser: @param <T>. Skriver man @param T, beskriver man en værdiparameter med navnet T, som metoden ikke har.',
      },
    }),
    b.single({
      slug: 'exception-tag-synonym',
      section: 'Descriptions and tags',
      prompt: {
        en: 'Which tag is a synonym for @throws?',
        da: 'Hvilket tag er et synonym for @throws?',
      },
      options: [
        { en: '@exception', da: '@exception' },
        { en: '@error', da: '@error' },
        { en: '@raise', da: '@raise' },
        { en: '@throw', da: '@throw' },
      ],
      answer: 0,
      explanation: {
        en: '@exception ExceptionType description is a synonym for @throws ExceptionType description. A bare @throw is not a Javadoc tag; throw is the Java statement.',
        da: '@exception ExceptionType description er et synonym for @throws ExceptionType description. Et bart @throw er ikke et Javadoc-tag; throw er Java-sætningen.',
      },
    }),
    b.single({
      slug: 'constructor-no-return-tag',
      section: 'Descriptions and tags',
      prompt: {
        en: 'What is wrong with this documentation?',
        da: 'Hvad er galt med denne dokumentation?',
      },
      code: "/**\n * Creates a student with the supplied identifier and name.\n *\n * @param studentId the positive student identifier\n * @param name the student's name, which must not be null or blank\n * @return the new student\n * @throws IllegalArgumentException if the identifier is less than MIN_ID\n */\npublic Student(int studentId, String name) {",
      options: [
        {
          en: 'A constructor has no return value, so @return must be omitted.',
          da: 'En konstruktør har ingen returværdi, så @return skal udelades.',
        },
        {
          en: '@return must be written before @param.',
          da: '@return skal stå før @param.',
        },
        {
          en: 'The tag must be spelled @returns for constructors.',
          da: 'Tagget skal staves @returns for konstruktører.',
        },
        {
          en: 'Nothing is wrong; @return describes the created object.',
          da: 'Der er intet galt; @return beskriver det oprettede objekt.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Omit @return for constructors and void methods. The constructor describes the initial state and validation; the created object is not a return value.',
        da: 'Udelad @return for konstruktører og void-metoder. Konstruktøren beskriver starttilstanden og valideringen; det oprettede objekt er ikke en returværdi.',
      },
    }),
    retire(b.single({
      slug: 'throws-tag-adds-no-clause',
      section: 'Descriptions and tags',
      prompt: {
        en: 'The method documents IOException but never throws it and has no throws clause. What happens when the code is compiled?',
        da: 'Metoden dokumenterer IOException, men kaster den aldrig og har ingen throws-erklæring. Hvad sker der, når koden kompileres?',
      },
      code: '/**\n * Reads the configuration from disk.\n *\n * @throws IOException if the file cannot be read\n */\npublic static String readConfig() {\n    return "default";\n}',
      options: [
        {
          en: 'It compiles; the @throws tag is documentation only.',
          da: 'Den kompilerer; @throws-tagget er kun dokumentation.',
        },
        {
          en: 'It fails because IOException is checked and must be declared.',
          da: 'Den fejler, fordi IOException er checked og skal erklæres.',
        },
        {
          en: 'It fails because @throws requires a matching throws clause.',
          da: 'Den fejler, fordi @throws kræver en tilsvarende throws-erklæring.',
        },
        {
          en: 'It compiles only if callers wrap the call in try-catch.',
          da: 'Den kompilerer kun, hvis den kaldende kode pakker kaldet i try-catch.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An @throws tag explains an exception; it does not add a Java throws clause, validate anything, or change the exception rules. Only the Java code decides what must be caught or declared.',
        da: 'Et @throws-tag forklarer en undtagelse; det tilføjer ikke en Java throws-erklæring, validerer intet eller ændrer undtagelsesreglerne. Kun Java-koden afgør, hvad der skal fanges eller erklæres.',
      },
    })),
    b.single({
      slug: 'throws-tag-adds-no-clause-javadoc',
      section: 'Descriptions and tags',
      prompt: {
        en: 'The method documents IOException but never throws it and has no throws clause. What happens when the code is compiled and the documentation is generated?',
        da: 'Metoden dokumenterer IOException, men kaster den aldrig og har ingen throws-erklæring. Hvad sker der, når koden kompileres, og dokumentationen genereres?',
      },
      code: '/**\n * Reads the configuration from disk.\n *\n * @throws IOException if the file cannot be read\n */\npublic static String readConfig() {\n    return "default";\n}',
      options: [
        {
          en: 'It compiles; the tag does not affect javac, and Javadoc can still reject an invalid @throws tag.',
          da: 'Den kompilerer; tagget ændrer ikke, hvad javac accepterer, og Javadoc kan stadig afvise et ugyldigt @throws-tag.',
        },
        {
          en: 'It fails because IOException is checked and must be declared.',
          da: 'Den fejler, fordi IOException er checked og skal erklæres.',
        },
        {
          en: 'It fails because @throws requires a matching throws clause.',
          da: 'Den fejler, fordi @throws kræver en tilsvarende throws-erklæring.',
        },
        {
          en: 'It compiles only if callers wrap the call in try-catch.',
          da: 'Den kompilerer kun, hvis den kaldende kode pakker kaldet i try-catch.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An @throws tag explains an exception; it does not add a Java throws clause or change the exception rules, so javac is unaffected. Javadoc can still reject a documented checked exception that the method never declares.',
        da: 'Et @throws-tag forklarer en undtagelse; det tilføjer ikke en Java throws-erklæring og ændrer ikke undtagelsesreglerne, så javac påvirkes ikke. Javadoc kan stadig afvise en dokumenteret kontrolleret undtagelse, som metoden aldrig erklærer.',
      },
    }),

    b.matrix({
      slug: 'description-vs-tag-content',
      section: 'Descriptions and tags',
      prompt: {
        en: 'What belongs in each part of a documentation comment?',
        da: 'Hvad hører i hver del af en dokumentationskommentar?',
      },
      columns: [
        { en: 'Main description', da: 'Hovedbeskrivelse' },
        { en: 'Block tags', da: 'Block-tags' },
        { en: 'Neither — Java declaration', da: 'Ingen af dem — Java-deklaration' },
      ],
      rows: [
        [
          {
            en: 'The opening sentence that becomes the summary',
            da: 'Åbningssætningen, der bliver opsummeringen',
          },
          0,
        ],
        [
          {
            en: '@param left the first integer',
            da: '@param left det første heltal',
          },
          1,
        ],
        [
          {
            en: '@Override',
            da: '@Override',
          },
          2,
        ],
        [
          {
            en: 'Additional paragraphs about side effects',
            da: 'Yderligere afsnit om sideeffekter',
          },
          0,
        ],
        [
          {
            en: '@Deprecated annotation',
            da: '@Deprecated-annotationen',
          },
          2,
        ],
      ],
      explanation: {
        en: 'The main description holds the summary sentence and further paragraphs. Block tags such as @param follow on their own lines. @Override and @Deprecated are Java annotations outside the comment, not Javadoc tags.',
        da: 'Hovedbeskrivelsen indeholder opsummeringssætningen og yderligere afsnit. Block-tags som @param følger på deres egne linjer. @Override og @Deprecated er Java-annotationer uden for kommentaren, ikke Javadoc-tags.',
      },
    }),

    // Documenting a class, constructor, and methods
    b.single({
      slug: 'class-doc-purpose',
      section: 'Documenting a class, constructor, and methods',
      prompt: {
        en: 'A class stores a bank account balance and prevents it from becoming negative. What should its class documentation explain?',
        da: 'En klasse gemmer en bankkontos saldo og forhindrer, at den bliver negativ. Hvad skal klassens dokumentation forklare?',
      },
      options: [
        {
          en: "The type's purpose and its important constraints.",
          da: 'Typens formål og dens vigtige begrænsninger.',
        },
        {
          en: "Every line of the constructor's implementation.",
          da: 'Hver linje i konstruktørens implementering.',
        },
        {
          en: "Only the author's name and the version number.",
          da: 'Kun forfatterens navn og versionsnummeret.',
        },
        {
          en: "The private fields' types, repeated one by one.",
          da: 'De private felters typer, gentaget én for én.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Class documentation explains what the type is for and which constraints matter to users, such as the non-negative balance. Implementation detail and metadata alone do not describe the type.',
        da: 'Klassedokumentation forklarer, hvad typen bruges til, og hvilke begrænsninger der er vigtige for brugerne, som den ikke-negative saldo. Implementeringsdetaljer og metadata alene beskriver ikke typen.',
      },
    }),
    b.match({
      slug: 'author-version-since-output',
      section: 'Documenting a class, constructor, and methods',
      prompt: {
        en: 'Match each tag with how the standard generated documentation treats it.',
        da: 'Match hvert tag med hvordan den standardgenererede dokumentation behandler det.',
      },
      pairs: [
        [
          { code: '@author' },
          { en: 'Included only with -author', da: 'Medtages kun med -author' },
        ],
        [
          { code: '@version' },
          { en: 'Included only with -version', da: 'Medtages kun med -version' },
        ],
        [
          { code: '@since 1.0' },
          { en: 'Included without a special switch', da: 'Medtages uden et særligt flag' },
        ],
      ],
      explanation: {
        en: '@author and @version are omitted unless -author or -version is given, while @since is included by default. These tags follow project conventions and are not required on every class.',
        da: '@author og @version udelades, medmindre -author eller -version angives, mens @since medtages som standard. Disse tags følger projektets konventioner og er ikke påkrævet på hver klasse.',
      },
    }),
    b.matrix({
      slug: 'private-documentation-visibility',
      section: 'Documenting a class, constructor, and methods',
      prompt: {
        en: 'Are these statements about documenting classes true or false?',
        da: 'Er disse udsagn om at dokumentere klasser sande eller falske?',
      },
      rows: [
        [
          {
            en: 'Documentation on a private field is excluded from the standard output by default.',
            da: 'Dokumentation på et privat felt er udeladt fra standardoutputtet som standard.',
          },
          0,
        ],
        [
          {
            en: 'Ordinary comments are often enough for private implementation details.',
            da: 'Almindelige kommentarer er ofte tilstrækkelige til private implementeringsdetaljer.',
          },
          0,
        ],
        [
          {
            en: 'Public and protected API documentation is especially useful to callers and subclasses.',
            da: 'Dokumentation af offentlig og protected API er især nyttig for den kaldende kode og for underklasser.',
          },
          0,
        ],
        [
          {
            en: 'Every class must have @author and @version for documentation to be generated.',
            da: 'Hver klasse skal have @author og @version, for at dokumentationen kan genereres.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'Private members are excluded by default; public and protected documentation serves callers and subclasses. Private field documentation may exist but is not required to be Javadoc, and @author and @version are conventions.',
        da: 'Private medlemmer udelades som standard; offentlig og protected dokumentation tjener den kaldende kode og underklasser. Privat feltdokumentation kan findes, men behøver ikke være Javadoc, og @author og @version er konventioner.',
      },
    }),
    b.multi({
      slug: 'method-documentation-content',
      section: 'Documenting a class, constructor, and methods',
      prompt: {
        en: 'Which statements belong in the documentation of a public method? Select all that apply.',
        da: 'Hvilke oplysninger hører i dokumentationen af en offentlig metode? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'What the operation does and what its result means.',
          da: 'Hvad operationen gør, og hvad resultatet betyder.',
        },
        {
          en: 'What each parameter means or which values are permitted.',
          da: 'Hvad hver parameter betyder, eller hvilke værdier der er tilladte.',
        },
        { en: 'When the method throws an exception.', da: 'Hvornår metoden kaster en undtagelse.' },
        {
          en: 'The name of the local variable used in the loop body.',
          da: 'Navnet på den lokale variabel, der bruges i løkkens krop.',
        },
        {
          en: 'Which private field the method happens to update first.',
          da: 'Hvilket privat felt metoden tilfældigvis opdaterer først.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Method documentation explains the operation, its parameters and its result, and the conditions for exceptions. Local variables and the internal order of field updates are implementation detail.',
        da: 'Metodedokumentation forklarer operationen, dens parametre og resultat samt betingelserne for undtagelser. Lokale variabler og den interne rækkefølge af feltopdateringer er implementeringsdetaljer.',
      },
    }),

    // Writing an accurate contract
    b.single({
      slug: 'javadoc-does-not-prove-contract',
      section: 'Writing an accurate contract',
      prompt: {
        en: 'The comment promises the sum, but the method returns `left - right`. Generate the documentation with `javadoc -d docs -Xdoclint:all,-missing -Werror IntegerMath.java`. What does the resulting page document?',
        da: 'Kommentaren lover summen, men metoden returnerer `left - right`. Generér dokumentationen med `javadoc -d docs -Xdoclint:all,-missing -Werror IntegerMath.java`. Hvad står der på den genererede side?',
      },
      code: '/**\n * Provides integer arithmetic.\n */\npublic final class IntegerMath {\n    /**\n     * Returns the sum of two integers.\n     *\n     * @param left the first integer\n     * @param right the second integer\n     * @return the sum of left and right\n     */\n    public static int add(int left, int right) {\n        return left - right;\n    }\n}',
      options: [
        {
          en: 'The page documents add as returning the sum, because Javadoc never runs the method.',
          da: 'Siden dokumenterer add som returnerende summen, fordi Javadoc aldrig kører metoden.',
        },
        {
          en: 'Generation fails, because the comment and the body disagree.',
          da: 'Genereringen fejler, fordi kommentaren og kroppen er uenige.',
        },
        {
          en: 'The page documents add as subtracting, because Javadoc reads the body.',
          da: 'Siden dokumenterer add som subtraherende, fordi Javadoc læser kroppen.',
        },
        {
          en: 'The @return tag is dropped, because its claim cannot be verified.',
          da: '@return-tagget fjernes, fordi dets påstand ikke kan verificeres.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Javadoc reads declarations and documentation comments; it never runs the method. Even -Xdoclint checks references, tags and HTML, not whether the implementation fulfils the described behaviour.',
        da: 'Javadoc læser deklarationer og dokumentationskommentarer; det kører aldrig metoden. Selv -Xdoclint kontrollerer referencer, tags og HTML, ikke om implementeringen opfylder den beskrevne adfærd.',
      },
    }),
    b.categorise({
      slug: 'contract-or-implementation',
      section: 'Writing an accurate contract',
      prompt: {
        en: 'Sort each sentence into API contract or implementation detail.',
        da: 'Sortér hver sætning som API-kontrakt eller implementeringsdetalje.',
      },
      categories: [
        { en: 'API contract, useful to callers', da: 'API-kontrakt, nyttig for den kaldende kode' },
        { en: 'Implementation detail, how the code works', da: 'Implementeringsdetalje, hvordan koden virker' },
      ],
      items: [
        [
          {
            en: 'The rate is a fraction, so 0.25 means 25%.',
            da: 'Satsen er en brøkdel, så 0.25 betyder 25%.',
          },
          0,
        ],
        [
          {
            en: 'Returns null when no matching customer is found.',
            da: 'Returnerer null, når der ikke findes en matchende kunde.',
          },
          0,
        ],
        [
          {
            en: 'The method iterates the array and calls equals on each element.',
            da: 'Metoden gennemløber arrayet og kalder equals på hvert element.',
          },
          1,
        ],
        [
          {
            en: 'Throws IllegalArgumentException when the list is empty.',
            da: 'Kaster IllegalArgumentException, når listen er tom.',
          },
          0,
        ],
        [
          {
            en: 'The loop stores each intermediate result in a local variable.',
            da: 'Løkken gemmer hvert mellemresultat i en lokal variabel.',
          },
          1,
        ],
        [
          {
            en: 'The returned list is sorted by name.',
            da: 'Den returnerede liste er sorteret efter navn.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'API documentation describes units, null handling, ordering, exceptional cases and other observable behaviour. Calls, loops and temporary variables describe how the code works and are usually implementation comments.',
        da: 'API-dokumentation beskriver enheder, null-håndtering, sortering, særlige tilfælde og anden observerbar adfærd. Kald, løkker og midlertidige variabler beskriver, hvordan koden virker, og er normalt implementeringskommentarer.',
      },
    }),
    b.bug({
      slug: 'stale-param-name',
      section: 'Writing an accurate contract',
      prompt: {
        en: 'The parameter was renamed from id to studentId, but the documentation was not updated. Mark the line that is now wrong.',
        da: 'Parameteren blev omdøbt fra id til studentId, men dokumentationen blev ikke opdateret. Markér den linje, der nu er forkert.',
      },
      code: '/**\n * Creates a student with the supplied identifier.\n *\n * @param id the positive student identifier\n */\npublic Student(int studentId) {\n    this.studentId = studentId;\n}',
      line: 4,
      explanation: {
        en: '@param must use the exact parameter name, so line 4 should say @param studentId. Renaming a parameter can silently leave the documentation inaccurate, and the generator does not catch every such contradiction.',
        da: '@param skal bruge det præcise parameternavn, så linje 4 skal hedde @param studentId. En omdøbning kan stille efterlade dokumentationen unøjagtig, og generatoren fanger ikke enhver sådan modsætning.',
      },
    }),

    b.matrix({
      slug: 'student-guarantees',
      section: 'Writing an accurate contract',
      prompt: {
        en: 'A Student constructor rejects a null or blank name and an identifier below 1. It stores the name as supplied, and getName() returns that stored value unchanged. Which claims does the class guarantee?',
        da: 'En Student-konstruktør afviser id’er under 1 og navne, der er null, tomme eller kun indeholder blanktegn. Den gemmer navnet som angivet, og getName() returnerer værdien uændret. Hvilke påstande garanterer klassen?',
      },
      columns: [
        { en: 'Guaranteed by the class', da: 'Garanteret af klassen' },
        { en: 'Not guaranteed', da: 'Ikke garanteret' },
      ],
      rows: [
        [
          {
            en: 'The student identifier is positive.',
            da: 'Studie-id’et er positivt.',
          },
          0,
        ],
        [
          {
            en: 'Identifiers are unique across Student objects.',
            da: 'Id’er er unikke på tværs af Student-objekter.',
          },
          1,
        ],
        [
          {
            en: 'getName() returns a name without leading or trailing spaces.',
            da: 'getName() returnerer et navn uden mellemrum i starten og slutningen.',
          },
          1,
        ],
        [
          {
            en: 'getName() never returns null.',
            da: 'getName() returnerer aldrig null.',
          },
          0,
        ],
        [
          {
            en: 'The name is stored exactly as it was supplied.',
            da: 'Navnet gemmes præcis som det blev angivet.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'The constructor enforces a positive identifier and a non-null, non-blank name, and the name is stored without trimming. Uniqueness is neither checked nor claimed, so the documentation must not promise it.',
        da: 'Konstruktøren håndhæver et positivt id og et ikke-null, ikke-blankt navn, og navnet gemmes uden trimning. Unikhed kontrolleres ikke og loves ikke, så dokumentationen må ikke påstå det.',
      },
    }),
    b.single({
      slug: 'contract-change-updates-docs',
      section: 'Writing an accurate contract',
      prompt: {
        en: 'A method used to return null for a missing customer. It is changed to throw CustomerNotFoundException, but the comment still says "@return null if no customer matches". What is the consequence?',
        da: 'En metode returnerede tidligere null for en manglende kunde. Den ændres til at kaste CustomerNotFoundException, men kommentaren siger stadig "@return null if no customer matches". Hvad er konsekvensen?',
      },
      options: [
        {
          en: 'The documentation is now inaccurate; it must be updated when the contract changes.',
          da: 'Dokumentationen er nu unøjagtig; den skal opdateres, når kontrakten ændres.',
        },
        {
          en: 'javac refuses to compile because the tag and the body disagree.',
          da: 'javac nægter at kompilere, fordi tagget og kroppen er uenige.',
        },
        {
          en: 'javadoc rewrites the @return text from the new behaviour.',
          da: 'javadoc omskriver @return-teksten ud fra den nye adfærd.',
        },
        {
          en: 'Nothing changes for callers, because @return is only a comment.',
          da: 'Intet ændrer sig for den kaldende kode, fordi @return kun er en kommentar.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Documentation must change when the contract changes: null handling and the exception policy are part of the contract. The generator cannot detect every contradiction, so the stale comment survives into the HTML.',
        da: 'Dokumentationen skal ændres, når kontrakten ændres: null-håndtering og undtagelsespolitik er en del af kontrakten. Generatoren kan ikke fange enhver modsætning, så den forældede kommentar ender i HTML’en.',
      },
    }),

    b.output({
      slug: 'blank-name-rejected',
      section: 'Writing an accurate contract',
      code: 'String name = "   ";\ntry {\n    if (name == null || name.isBlank()) {\n        throw new IllegalArgumentException("blank");\n    }\n    System.out.print("stored");\n} catch (IllegalArgumentException e) {\n    System.out.print("rejected");\n}\nSystem.out.print(":" + name.length());',
      options: ['rejected:3', 'stored:3', 'rejected:0', 'stored:0'],
      answer: 0,
      explanation: {
        en: 'isBlank() is true for a string of spaces, so the constructor contract rejects the name. The original string is unchanged and still has length 3.',
        da: 'isBlank() er sand for en streng af mellemrum, så konstruktørens kontrakt afviser navnet. Den oprindelige streng er uændret og har stadig længden 3.',
      },
    }),

    // HTML, code, and links
    b.single({
      slug: 'blank-line-no-paragraph',
      section: 'HTML, code, and links',
      prompt: {
        en: 'How do the two sentences appear in the generated HTML?',
        da: 'Hvordan vises de to sætninger i den genererede HTML?',
      },
      code: '/**\n * Returns whether the value is present.\n *\n * A blank source line does not start a new paragraph here.\n */\npublic boolean contains(int value) {',
      options: [
        {
          en: 'In one paragraph, because a blank source line alone does not create a paragraph.',
          da: 'I ét afsnit, fordi en tom kildelinje alene ikke opretter et afsnit.',
        },
        {
          en: 'In two paragraphs, because every blank line starts a new one.',
          da: 'I to afsnit, fordi hver tom linje starter et nyt.',
        },
        {
          en: 'On two lines separated by a line break.',
          da: 'På to linjer adskilt af et linjeskift.',
        },
        {
          en: 'Inside a preformatted block that keeps the blank line.',
          da: 'Inde i en præformateret blok, der bevarer den tomme linje.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Blank source lines alone do not split paragraphs; use <p>...</p> for that. Inline formatting such as a line break also requires its own tag, <br>.',
        da: 'Tomme kildelinjer opdeler ikke i sig selv afsnit; brug <p>...</p> til det. Inline-formatering som et linjeskift kræver også sit eget tag, <br>.',
      },
    }),
    b.single({
      slug: 'code-tag-escapes-generics',
      section: 'HTML, code, and links',
      prompt: {
        en: 'A description must show the text List<String>. Which form displays it literally in the generated HTML?',
        da: 'En beskrivelse skal vise teksten List<String>. Hvilken form viser den ordret i den genererede HTML?',
      },
      options: [
        { en: '{@code List<String>}', da: '{@code List<String>}' },
        { en: '<code>List<String></code>', da: '<code>List<String></code>' },
        { en: '<pre>List<String></pre>', da: '<pre>List<String></pre>' },
        { en: 'List<String>', da: 'List<String>' },
      ],
      answer: 0,
      explanation: {
        en: '{@code ...} displays its content literally, so the angle brackets are not parsed as an HTML tag. <code> alone does not escape its contents, and bare or <pre> text is still parsed as HTML.',
        da: '{@code ...} viser indholdet ordret, så vinkelparenteserne ikke tolkes som et HTML-tag. <code> alene escaper ikke indholdet, og bar eller <pre>-omsluttet tekst tolkes stadig som HTML.',
      },
    }),
    b.tokens({
      slug: 'literal-less-than-entity',
      section: 'HTML, code, and links',
      prompt: {
        en: 'Complete the description so a literal less-than sign is displayed. The text is outside {@code} and {@literal}.',
        da: 'Udfyld beskrivelsen, så et ordret mindre-end-tegn vises. Teksten står uden for {@code} og {@literal}.',
      },
      code: '/**\n * Returns true when the first value is {{entity}} the second.\n *\n * @param first the first value\n * @param second the second value\n * @return true if first is smaller than second\n */\npublic static boolean isLessThan(int first, int second) {',
      tokens: ['&lt;', '&gt;', '&amp;', '<'],
      answers: { entity: 0 },
      explanation: {
        en: 'Outside {@code} and {@literal}, a literal < must be escaped as &lt;, or the browser treats the following text as an HTML tag. &gt; and &amp; escape the other two characters shown in the table.',
        da: 'Uden for {@code} og {@literal} skal et ordret < escapres som &lt;, ellers behandler browseren den følgende tekst som et HTML-tag. &gt; og &amp; escaper de to andre tegn fra tabellen.',
      },
    }),
    b.single({
      slug: 'link-from-another-type',
      section: 'HTML, code, and links',
      prompt: {
        en: 'The documentation for total() should link to IntegerMath.addExact(int, int). Which tag is correct?',
        da: 'Dokumentationen for total() skal linke til IntegerMath.addExact(int, int). Hvilket tag er korrekt?',
      },
      code: 'public final class Report {\n    /**\n     * Totals the two values.\n     *\n     * See ...\n     */\n    public int total(int left, int right) {\n        return IntegerMath.addExact(left, right);\n    }\n}',
      options: [
        { en: '{@link IntegerMath#addExact(int, int)}', da: '{@link IntegerMath#addExact(int, int)}' },
        { en: '{@link #addExact(int, int)}', da: '{@link #addExact(int, int)}' },
        { en: '{@link IntegerMath.addExact(int, int)}', da: '{@link IntegerMath.addExact(int, int)}' },
        { en: '{@link addExact(int, int)}', da: '{@link addExact(int, int)}' },
      ],
      answer: 0,
      explanation: {
        en: 'From another type, the link names the declaring type, then #, then the method; parameter types distinguish overloads. A leading # would search inside Report, and a dot or a bare name does not identify the member.',
        da: 'Fra en anden type angiver linket den erklærende type, derefter # og så metoden; parametertyperne skelner overloads. Et ledende # ville søge inde i Report, og en prik eller et bart navn identificerer ikke medlemmet.',
      },
    }),
    b.single({
      slug: 'inherit-doc',
      section: 'HTML, code, and links',
      prompt: {
        en: 'A subclass overrides a method whose contract is unchanged, and the override adds no new behaviour. What is the best documentation for the override?',
        da: 'En underklasse overskriver en metode, hvis kontrakt er uændret, og overskrivningen tilføjer ingen ny adfærd. Hvad er den bedste dokumentation for overskrivningen?',
      },
      options: [
        {
          en: '{@inheritDoc} so the inherited description is inserted.',
          da: '{@inheritDoc}, så den nedarvede beskrivelse indsættes.',
        },
        {
          en: 'An empty comment /** */, because the method is an override.',
          da: 'En tom kommentar /** */, fordi metoden er en overskrivning.',
        },
        {
          en: 'A copy of the superclass comment, maintained separately.',
          da: 'En kopi af superklassens kommentar, der vedligeholdes separat.',
        },
        {
          en: 'No comment at all, because overrides are never documented.',
          da: 'Ingen kommentar overhovedet, fordi overskrivninger aldrig dokumenteres.',
        },
      ],
      answer: 0,
      explanation: {
        en: '{@inheritDoc} inserts the inherited method documentation instead of copying and maintaining the same contract twice. If the override adds observable behaviour, that still needs its own explanation.',
        da: '{@inheritDoc} indsætter den nedarvede metodedokumentation i stedet for at kopiere og vedligeholde den samme kontrakt to steder. Tilføjer overskrivningen observerbar adfærd, skal den stadig forklares særskilt.',
      },
    }),
    b.match({
      slug: 'html-formatting-forms',
      section: 'HTML, code, and links',
      prompt: {
        en: 'Match each form with what it produces in the generated documentation.',
        da: 'Match hver form med det, den producerer i den genererede dokumentation.',
      },
      pairs: [
        [
          { code: '<p>...</p>' },
          { en: 'A paragraph', da: 'Et afsnit' },
        ],
        [
          { code: '<ul><li>...</li></ul>' },
          { en: 'An unordered list', da: 'En punktliste' },
        ],
        [
          { code: '<pre>...</pre>' },
          {
            en: 'A block that preserves spacing and line breaks',
            da: 'En blok, der bevarer afstand og linjeskift',
          },
        ],
        [
          { code: '{@literal ...}' },
          { en: 'Literal text without code formatting', da: 'Ordret tekst uden kodeformatering' },
        ],
      ],
      explanation: {
        en: 'Traditional Javadoc descriptions support a subset of HTML: p, lists, strong/em, br and pre. {@literal} shows text exactly without the monospace code styling of {@code}.',
        da: 'Traditionelle Javadoc-beskrivelser understøtter en delmængde af HTML: p, lister, strong/em, br og pre. {@literal} viser tekst ordret uden den monospace-kodeformatering, som {@code} giver.',
      },
    }),
    b.single({
      slug: 'see-tag-section',
      section: 'HTML, code, and links',
      prompt: {
        en: 'A method comment ends with the line `@see IntegerMath#addExact(int, int)`. Where does that reference appear?',
        da: 'En metodekommentar slutter med linjen `@see IntegerMath#addExact(int, int)`. Hvor vises den reference?',
      },
      options: [
        {
          en: 'In the generated See Also section.',
          da: 'I den genererede See Also-sektion.',
        },
        { en: 'Inline, where the tag stands in the sentence.', da: 'Inline, hvor tagget står i sætningen.' },
        {
          en: 'In the method summary line instead of the first sentence.',
          da: 'På opsummeringslinjen i stedet for den første sætning.',
        },
        {
          en: 'Only in the source code, never in the HTML.',
          da: 'Kun i kildekoden, aldrig i HTML’en.',
        },
      ],
      answer: 0,
      explanation: {
        en: '@see adds a related reference to the generated See Also section. An inline {@link ...} is the form that appears inside a sentence.',
        da: '@see tilføjer en relateret reference til den genererede See Also-sektion. Et inline {@link ...} er den form, der vises inde i en sætning.',
      },
    }),
    b.single({
      slug: 'external-link-option',
      section: 'HTML, code, and links',
      prompt: {
        en: 'A comment links to a class from a third-party library. Links in the output are dead. Which option connects references to existing external API documentation?',
        da: 'En kommentar linker til en klasse fra et tredjepartsbibliotek. Linkene i outputtet virker ikke. Hvilken indstilling forbinder referencer til eksisterende ekstern API-dokumentation?',
      },
      options: [
        { en: '-link', da: '-link' },
        { en: '-sourcepath', da: '-sourcepath' },
        { en: '-classpath', da: '-classpath' },
        { en: '-Xdoclint:all', da: '-Xdoclint:all' },
      ],
      answer: 0,
      explanation: {
        en: '-link connects Javadoc references to existing external API documentation. -sourcepath locates source files and is not a replacement for an external documentation link; a class path only helps the tool resolve types.',
        da: '-link forbinder Javadoc-referencer med eksisterende ekstern API-dokumentation. -sourcepath finder kildefiler og er ikke en erstatning for et eksternt dokumentationslink; et class path hjælper kun værktøjet med at opløse typer.',
      },
    }),

    b.bug({
      slug: 'unescaped-angle-brackets',
      section: 'HTML, code, and links',
      prompt: {
        en: 'The generated page loses "<String>" from the description. Mark the line with the bug.',
        da: 'Den genererede side mister "<String>" fra beskrivelsen. Markér linjen med fejlen.',
      },
      code: '/**\n * Returns the first element of a List<String>.\n *\n * @param items the list to read\n * @return the first element\n */\npublic static String first(java.util.List<String> items) {\n    return items.get(0);\n}',
      line: 2,
      explanation: {
        en: 'Outside {@code} and {@literal}, List<String> is parsed as HTML instead of being shown literally. Line 2 needs {@code List<String>} or the escaped List&lt;String&gt;.',
        da: 'Uden for {@code} og {@literal} tolkes List<String> som HTML i stedet for at blive vist ordret. Linje 2 skal bruge {@code List<String>} eller escape vinkelparenteserne som i List&lt;String&gt;.',
      },
    }),

    // Packages
    b.single({
      slug: 'package-info-file',
      section: 'Packages',
      prompt: {
        en: 'Where does documentation for the package com.example.arithmetic normally belong?',
        da: 'Hvor hører dokumentationen for pakken com.example.arithmetic normalt hjemme?',
      },
      options: [
        { en: 'In package-info.java in that package.', da: 'I package-info.java i den pakke.' },
        {
          en: 'In module-info.java in the project root.',
          da: 'I module-info.java i projektets rod.',
        },
        {
          en: "At the top of the package's first class.",
          da: 'Øverst i pakkens første klasse.',
        },
        {
          en: 'In a README.md inside the source directory.',
          da: 'I en README.md inde i kildekataloget.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Package documentation normally lives in package-info.java in the package. module-info.java documents modules, not an individual package.',
        da: 'Pakkens dokumentation hører normalt i package-info.java i pakken. module-info.java dokumenterer moduler, ikke en enkelt pakke.',
      },
    }),
    b.tokens({
      slug: 'package-info-declaration',
      section: 'Packages',
      prompt: {
        en: 'Complete src/com/example/arithmetic/package-info.java so it declares the documented package.',
        da: 'Udfyld src/com/example/arithmetic/package-info.java, så den erklærer den dokumenterede pakke.',
      },
      code: '/**\n * Provides exact integer arithmetic operations.\n */\n{{declaration}}',
      tokens: [
        'package com.example.arithmetic;',
        'package com.example;',
        'import com.example.arithmetic;',
        'module com.example.arithmetic;',
      ],
      answers: { declaration: 0 },
      explanation: {
        en: 'package-info.java contains the package comment followed by the package declaration. The classes in the package must also declare the same package, and they live under the matching source directory when the tool finds sources through -sourcepath or when the course build expects it.',
        da: 'package-info.java indeholder pakkekommentaren efterfulgt af pakke-erklæringen. Klasserne i pakken skal også erklære samme pakke, og de ligger under det matchende kildekatalog, når værktøjet finder kilder via -sourcepath, eller når holdets build forventer det.',
      },
    }),
    retire(b.matrix({
      slug: 'package-structure',
      section: 'Packages',
      prompt: {
        en: 'Are these statements about package documentation true or false?',
        da: 'Er disse udsagn om pakkedokumentation sande eller falske?',
      },
      rows: [
        [
          {
            en: 'A class in com.example.arithmetic must declare package com.example.arithmetic;.',
            da: 'En klasse i com.example.arithmetic skal erklære package com.example.arithmetic;.',
          },
          0,
        ],
        [
          {
            en: 'The source file must live under a directory matching the package name.',
            da: 'Kildefilen skal ligge under et katalog, der matcher pakkenavnet.',
          },
          0,
        ],
        [
          {
            en: 'package-info.java contains a package declaration after its documentation comment.',
            da: 'package-info.java indeholder en pakke-erklæring efter sin dokumentationskommentar.',
          },
          0,
        ],
        [
          {
            en: "Package documentation can be placed in any of the package's classes instead.",
            da: 'Pakkens dokumentation kan i stedet lægges i en vilkårlig af pakkens klasser.',
          },
          1,
        ],
        [
          {
            en: "module-info.java is the standard place for a single package's documentation.",
            da: 'module-info.java er standardstedet for en enkelt pakkes dokumentation.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'A package has one package-info.java, and every class declares the same package and sits in the matching directory. module-info.java is for modules, not for documenting one package.',
        da: 'En pakke har én package-info.java, og hver klasse erklærer samme pakke og ligger i det matchende katalog. module-info.java er til moduler, ikke til at dokumentere én pakke.',
      },
    })),
    b.matrix({
      slug: 'package-structure-source-path',
      section: 'Packages',
      prompt: {
        en: 'Are these statements about package documentation and the source layout true or false?',
        da: 'Er disse udsagn om pakkedokumentation og kildekatalogernes struktur sande eller falske?',
      },
      rows: [
        [
          {
            en: 'A class in com.example.arithmetic must declare package com.example.arithmetic;.',
            da: 'En klasse i com.example.arithmetic skal erklære package com.example.arithmetic;.',
          },
          0,
        ],
        [
          {
            en: 'When the tool finds source files through -sourcepath, the package directories must match the package name.',
            da: 'Når værktøjet finder kildefiler via -sourcepath, skal pakkekatalogerne svare til pakkenavnet.',
          },
          0,
        ],
        [
          {
            en: 'package-info.java contains a package declaration after its documentation comment.',
            da: 'package-info.java indeholder en pakke-erklæring efter sin dokumentationskommentar.',
          },
          0,
        ],
        [
          {
            en: "Package documentation can be placed in any of the package's classes instead.",
            da: 'Pakkens dokumentation kan i stedet lægges i en vilkårlig af pakkens klasser.',
          },
          1,
        ],
        [
          {
            en: "module-info.java is the standard place for a single package's documentation.",
            da: 'module-info.java er standardstedet for en enkelt pakkes dokumentation.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'A package has one package-info.java, and every class declares the same package. The directory layout matters when the tool finds sources through -sourcepath or when the course build expects it; an explicitly given source file can declare another package. module-info.java is for modules, not for documenting one package.',
        da: 'En pakke har én package-info.java, og hver klasse erklærer samme pakke. Kataloglayoutet betyder noget, når værktøjet finder kilder via -sourcepath, eller når holdets build forventer det; en eksplicit angivet kildefil kan erklære en anden pakke. module-info.java er til moduler, ikke til at dokumentere én pakke.',
      },
    }),

    // Generating HTML documentation
    b.single({
      slug: 'javadoc-does-not-execute',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'A class has a main method that deletes files. A developer runs `javadoc -d docs FileCleaner.java`. What happens?',
        da: 'En klasse har en main-metode, der sletter filer. En udvikler kører `javadoc -d docs FileCleaner.java`. Hvad sker der?',
      },
      options: [
        {
          en: 'Documentation is generated; the program is not executed.',
          da: 'Dokumentationen genereres; programmet bliver ikke kørt.',
        },
        {
          en: 'The main method runs once to collect its output for the docs.',
          da: 'Main-metoden kører én gang for at samle dens output til dokumentationen.',
        },
        {
          en: 'The files are deleted before the HTML is written.',
          da: 'Filerne bliver slettet, før HTML’en skrives.',
        },
        {
          en: 'javadoc refuses to document a class with a main method.',
          da: 'javadoc nægter at dokumentere en klasse med en main-metode.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'javadoc reads declarations and documentation comments and writes HTML; it does not run the program. That is why generation cannot check the behaviour behind the comments.',
        da: 'javadoc læser deklarationer og dokumentationskommentarer og skriver HTML; det kører ikke programmet. Derfor kan genereringen ikke kontrollere adfærden bag kommentarerne.',
      },
    }),
    b.single({
      slug: 'java-glob-not-recursive',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'src/ contains App.java and the nested package path com/example/Util.java. From src/, the developer runs `javadoc -d docs *.java`. Which files are documented?',
        da: 'src/ indeholder App.java og den indlejrede pakkesti com/example/Util.java. Fra src/ kører udvikleren `javadoc -d docs *.java`. Hvilke filer bliver dokumenteret?',
      },
      options: [
        {
          en: 'Only App.java, because the pattern matches files in the current directory.',
          da: 'Kun App.java, fordi mønstret matcher filer i det aktuelle katalog.',
        },
        {
          en: 'App.java and every .java file below src/, including Util.java.',
          da: 'App.java og alle .java-filer under src/, inklusive Util.java.',
        },
        {
          en: 'Only Util.java, because nested packages are documented first.',
          da: 'Kun Util.java, fordi indlejrede pakker dokumenteres først.',
        },
        {
          en: 'All .java files in the project, because javadoc searches upwards.',
          da: 'Alle .java-filer i projektet, fordi javadoc søger opad.',
        },
      ],
      answer: 0,
      explanation: {
        en: '*.java expands to source files in the current directory only. To document the package under com/example, use `javadoc -d docs -sourcepath src com.example` instead.',
        da: '*.java udvides kun til kildefiler i det aktuelle katalog. For at dokumentere pakken under com/example skal man i stedet bruge `javadoc -d docs -sourcepath src com.example`.',
      },
    }),
    b.matrix({
      slug: 'visibility-options-private',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'Does each javadoc option include private members in the generated documentation?',
        da: 'Medtager hver javadoc-indstilling private medlemmer i den genererede dokumentation?',
      },
      rows: [
        [{ en: '-public', da: '-public' }, 1],
        [{ en: '-protected', da: '-protected' }, 1],
        [{ en: '-package', da: '-package' }, 1],
        [{ en: '-private', da: '-private' }, 0],
        [{ en: 'default (no option)', da: 'standard (ingen indstilling)' }, 1],
      ],
      explanation: {
        en: 'The default is -protected: public and protected only, so private members stay hidden. -package adds package-private members, and only -private includes all visibility levels.',
        da: 'Standard er -protected: kun offentlige og protected medlemmer, så private medlemmer forbliver skjulte. -package tilføjer package-private medlemmer, og kun -private medtager alle synlighedsniveauer.',
      },
    }),
    b.match({
      slug: 'generated-file-purposes',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'Match each generated file with its purpose.',
        da: 'Match hver genereret fil med dens formål.',
      },
      pairs: [
        [
          { code: 'index.html' },
          {
            en: 'Entry point for the generated API documentation',
            da: 'Indgangspunkt for den genererede API-dokumentation',
          },
        ],
        [
          { code: 'allclasses-index.html' },
          { en: 'Index of documented types', da: 'Indeks over dokumenterede typer' },
        ],
        [
          { code: 'overview-tree.html' },
          { en: 'Type hierarchy', da: 'Typehierarki' },
        ],
        [
          { code: 'deprecated-list.html' },
          { en: 'Deprecated API entries', da: 'Forældede API-poster' },
        ],
      ],
      explanation: {
        en: 'Open index.html as the entry point; allclasses-index.html lists types, overview-tree.html shows the hierarchy, and deprecated-list.html collects deprecated entries. Modern output has search and pages rather than the old three-frame layout.',
        da: 'Åbn index.html som indgangspunkt; allclasses-index.html viser typer, overview-tree.html viser hierarkiet, og deprecated-list.html samler forældede poster. Moderne output har søgning og sider i stedet for det gamle tre-frames-layout.',
      },
    }),
    b.multi({
      slug: 'doclint-warnings',
      section: 'Generating HTML documentation',
      prompt: {
        en: '`javadoc -d docs -Xdoclint:all -Werror` reports warnings. Which problems can such warnings reveal? Select all that apply.',
        da: '`javadoc -d docs -Xdoclint:all -Werror` rapporterer advarsler. Hvilke problemer kan sådanne advarsler afsløre? Vælg alle, der passer.',
      },
      options: [
        { en: 'An unresolved {@link} reference.', da: 'En {@link}-reference, der ikke kan opløses.' },
        { en: 'Invalid HTML in a comment.', da: 'Ugyldig HTML i en kommentar.' },
        { en: 'A missing @return description.', da: 'En manglende @return-beskrivelse.' },
        {
          en: 'A method body that disagrees with its documentation.',
          da: 'En metodekrop, der er uenig med sin dokumentation.',
        },
        {
          en: 'A private field that is declared but never read.',
          da: 'Et privat felt, der er erklæret, men aldrig læses.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Doclint warns about missing parameter and return documentation, unresolved references and invalid HTML. It does not compare the described behaviour with the implementation or inspect field usage.',
        da: 'Doclint advarer om manglende parameter- og returværdidokumentation, uopløste referencer og ugyldig HTML. Den sammenligner ikke den beskrevne adfærd med implementeringen og undersøger ikke feltbrug.',
      },
    }),
    b.single({
      slug: 'double-dash-version',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'Which command prints the version of the javadoc tool itself?',
        da: 'Hvilken kommando udskriver versionen af selve javadoc-værktøjet?',
      },
      options: [
        { en: 'javadoc --version', da: 'javadoc --version' },
        { en: 'javadoc -version', da: 'javadoc -version' },
        { en: 'javadoc -author', da: 'javadoc -author' },
        { en: 'javadoc -Xdoclint:all', da: 'javadoc -Xdoclint:all' },
      ],
      answer: 0,
      explanation: {
        en: 'The double-dash option --version prints the tool version. The single-dash -version is a documentation option that includes @version information in the generated pages.',
        da: 'Dobbelt-streg-indstillingen --version udskriver værktøjets version. Enkelt-streg -version er en dokumentationsindstilling, der medtager @version-oplysninger på de genererede sider.',
      },
    }),
    b.single({
      slug: 'output-directory-default',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'A developer runs `javadoc IntegerMath.java` without -d. Where does the generated documentation go?',
        da: 'En udvikler kører `javadoc IntegerMath.java` uden -d. Hvor havner den genererede dokumentation?',
      },
      options: [
        {
          en: 'In the current directory, which is why a separate docs directory is usually clearer.',
          da: 'I det aktuelle katalog, og derfor er et separat docs-katalog normalt klarere.',
        },
        {
          en: 'In a docs directory created automatically.',
          da: 'I et docs-katalog, der oprettes automatisk.',
        },
        {
          en: 'In the directory that contains the JDK.',
          da: 'I det katalog, der indeholder JDK’et.',
        },
        {
          en: 'Nowhere; javadoc requires -d.',
          da: 'Ingen steder; javadoc kræver -d.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Without -d, output goes into the current directory. A separate docs directory keeps the generated HTML away from the sources.',
        da: 'Uden -d havner output i det aktuelle katalog. Et separat docs-katalog holder den genererede HTML væk fra kildefilerne.',
      },
    }),
    b.single({
      slug: 'regenerate-not-edit-html',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'A developer spots a wrong sentence in docs/IntegerMath.html and fixes the HTML file directly. What is the problem?',
        da: 'En udvikler opdager en forkert sætning i docs/IntegerMath.html og retter HTML-filen direkte. Hvad er problemet?',
      },
      options: [
        {
          en: 'The next generation overwrites the fix; the source comment must be corrected and the docs regenerated.',
          da: 'Den næste generering overskriver rettelsen; kildekommentaren skal rettes, og dokumentationen skal genereres igen.',
        },
        {
          en: 'Nothing; generated HTML is the canonical place to edit documentation.',
          da: 'Intet; genereret HTML er det rette sted at redigere dokumentationen.',
        },
        {
          en: 'The HTML file becomes read-only after generation.',
          da: 'HTML-filen bliver skrivebeskyttet efter genereringen.',
        },
        {
          en: 'javadoc refuses to run again until the file is deleted.',
          da: 'javadoc nægter at køre igen, før filen er slettet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Generated HTML is an output, not a second copy of the comments. Fix the documentation comment in the source and regenerate; otherwise the next run discards the edit.',
        da: 'Genereret HTML er et output, ikke en kopi af kommentarerne. Ret dokumentationskommentaren i kilden, og generér igen; ellers kasserer næste kørsel rettelsen.',
      },
    }),
    b.single({
      slug: 'windowtitle-vs-doctitle',
      section: 'Generating HTML documentation',
      prompt: {
        en: 'A team wants "Arithmetic API" as the overview title on the documentation page and also as the browser window title. Which pair of options does that?',
        da: 'Et team vil have "Arithmetic API" som overskrift på dokumentationssiden og også som browserens vinduestitel. Hvilket par af indstillinger gør det?',
      },
      options: [
        {
          en: '-doctitle "Arithmetic API" and -windowtitle "Arithmetic API"',
          da: '-doctitle "Arithmetic API" og -windowtitle "Arithmetic API"',
        },
        {
          en: '-title "Arithmetic API" and -header "Arithmetic API"',
          da: '-title "Arithmetic API" og -header "Arithmetic API"',
        },
        {
          en: '-doctitle "Arithmetic API" alone sets both.',
          da: '-doctitle "Arithmetic API" alene sætter begge.',
        },
        {
          en: '-windowtitle "Arithmetic API" alone sets both.',
          da: '-windowtitle "Arithmetic API" alene sætter begge.',
        },
      ],
      answer: 0,
      explanation: {
        en: '-doctitle sets the overview title and -windowtitle sets the browser window title; each controls its own place. Neither alone sets both.',
        da: '-doctitle sætter overskriften på oversigtssiden, og -windowtitle sætter browserens vinduestitel; hver især styrer sit eget sted. Ingen af dem sætter begge alene.',
      },
    }),

    // Javadoc in IntelliJ IDEA
    b.matrix({
      slug: 'quick-documentation',
      section: 'Javadoc in IntelliJ IDEA',
      prompt: {
        en: 'Are these statements about Quick Documentation in IntelliJ IDEA true or false?',
        da: 'Er disse udsagn om Quick Documentation i IntelliJ IDEA sande eller falske?',
      },
      rows: [
        [
          {
            en: 'Quick Documentation shows the documentation for the selected class, method or member.',
            da: 'Quick Documentation viser dokumentationen for den valgte klasse, metode eller medlem.',
          },
          0,
        ],
        [
          {
            en: 'Ctrl+Q is the usual Windows/Linux shortcut in the default keymap.',
            da: 'Ctrl+Q er den sædvanlige Windows/Linux-genvej i standardtastaturlayoutet.',
          },
          0,
        ],
        [
          {
            en: 'Hover behaviour and shortcuts are fixed and cannot depend on settings.',
            da: 'Hover-adfærd og genveje er faste og kan ikke afhænge af indstillinger.',
          },
          1,
        ],
        [
          {
            en: 'Find Action can locate Quick Documentation when the shortcut differs.',
            da: 'Find Action kan finde Quick Documentation, når genvejen er anderledes.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Quick Documentation shows the documentation for the selected element, with Ctrl+Q as the usual default shortcut. Hover behaviour and keymaps can be configured, and Find Action finds the action when the shortcut differs.',
        da: 'Quick Documentation viser dokumentationen for det valgte element, med Ctrl+Q som den sædvanlige standardgenvej. Hover-adfærd og tastaturlayout kan konfigureres, og Find Action finder handlingen, når genvejen er anderledes.',
      },
    }),
    b.single({
      slug: 'intellij-generate-javadoc',
      section: 'Javadoc in IntelliJ IDEA',
      prompt: {
        en: 'A developer uses Tools → Generate JavaDoc in IntelliJ IDEA. What is the result?',
        da: 'En udvikler bruger Tools → Generate JavaDoc i IntelliJ IDEA. Hvad er resultatet?',
      },
      options: [
        {
          en: 'Javadoc HTML for the selected scope, output directory and visibility; warnings should be inspected.',
          da: 'Javadoc-HTML for det valgte område, outputkatalog og synlighed; advarsler bør gennemgås.',
        },
        {
          en: "A Word document with the project's comments.",
          da: 'Et Word-dokument med projektets kommentarer.',
        },
        {
          en: 'A test report that proves the comments match the code.',
          da: 'En testrapport, der beviser, at kommentarerne passer til koden.',
        },
        {
          en: "An upload of the documentation to the project's website.",
          da: 'En upload af dokumentationen til projektets hjemmeside.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The action generates ordinary Javadoc output for the chosen project, module or source scope, output directory and visibility. Inspect the generation messages for warnings and open the resulting index.html; the action name or location can vary between IDE versions.',
        da: 'Handlingen genererer almindeligt Javadoc-output for det valgte projekt, modul eller kildeområde, outputkatalog og synlighed. Gennemgå genereringsbeskederne for advarsler, og åbn den genererede index.html; handlingens navn eller placering kan variere mellem IDE-versioner.',
      },
    }),
    b.single({
      slug: 'ide-links-not-source-path',
      section: 'Javadoc in IntelliJ IDEA',
      prompt: {
        en: 'A developer adds a library’s JDK sources to IntelliJ so the classes resolve, but {@link} references to that library are still plain text in the generated HTML. What is missing?',
        da: 'En udvikler tilføjer et biblioteks JDK-kilder til IntelliJ, så klasserne kan opløses, men {@link}-referencer til biblioteket er stadig ren tekst i den genererede HTML. Hvad mangler?',
      },
      options: [
        {
          en: 'Links to the library’s generated API pages must be configured; adding sources is not the same.',
          da: 'Der skal konfigureres links til bibliotekets genererede API-sider; at tilføje kilder er ikke det samme.',
        },
        {
          en: 'The sources must be compiled to HTML before {@link} works.',
          da: 'Kilderne skal kompileres til HTML, før {@link} virker.',
        },
        {
          en: 'The library must be placed in the default package.',
          da: 'Biblioteket skal placeres i standardpakken.',
        },
        {
          en: 'Every {@link} must be rewritten as an Obsidian wikilink.',
          da: 'Hver {@link} skal skrives om til et Obsidian-wikilink.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Merely adding JDK or library sources to a source path lets the IDE resolve the types; it is not the same as configuring links to their generated API pages. Javadoc references are not Obsidian wikilinks.',
        da: 'At tilføje JDK- eller bibliotekskilder til en source path lader IDE’en opløse typerne; det er ikke det samme som at konfigurere links til deres genererede API-sider. Javadoc-referencer er ikke Obsidian-wikilinks.',
      },
    }),

    // Deprecation
    b.single({
      slug: 'deprecated-meaning',
      section: 'Deprecation',
      prompt: {
        en: 'What does it mean that an API is deprecated?',
        da: 'Hvad betyder det, at en API er forældet (deprecated)?',
      },
      options: [
        {
          en: 'It is discouraged for new use, but it usually remains available for compatibility.',
          da: 'Den frarådes til ny brug, men er normalt stadig tilgængelig for kompatibilitet.',
        },
        { en: 'It has been deleted from the library.', da: 'Den er blevet slettet fra biblioteket.' },
        {
          en: 'It will be removed on a fixed date announced by the compiler.',
          da: 'Den bliver fjernet på en fast dato, som compileren annoncerer.',
        },
        {
          en: 'It can no longer be called by existing code.',
          da: 'Den kan ikke længere kaldes af eksisterende kode.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Deprecation discourages new use while the API stays available for existing callers. It does not by itself remove the code or promise a removal date.',
        da: 'Forældelse fraråder ny brug, mens API’en forbliver tilgængelig for eksisterende kaldende kode. Den fjerner ikke i sig selv koden eller lover en fjernelsesdato.',
      },
    }),
    b.match({
      slug: 'deprecation-elements',
      section: 'Deprecation',
      prompt: {
        en: 'Match each deprecation element with its role.',
        da: 'Match hvert deprecation-element med dets rolle.',
      },
      pairs: [
        [
          { code: '@Deprecated' },
          {
            en: 'Marks the declaration for compilers and IDEs',
            da: 'Markerer deklarationen for compiler og IDE',
          },
        ],
        [
          { code: '@deprecated' },
          {
            en: 'Explains why and how callers should migrate',
            da: 'Forklarer hvorfor, og hvordan den kaldende kode skal migrere',
          },
        ],
        [
          { code: 'since = "1.1"' },
          {
            en: 'Records the version where deprecation began',
            da: 'Angiver versionen, hvor forældelsen begyndte',
          },
        ],
        [
          { code: 'forRemoval = true' },
          { en: 'Marks an API intended for removal', da: 'Markerer en API, der er tiltænkt fjernelse' },
        ],
      ],
      explanation: {
        en: 'Pair the @Deprecated annotation, which tools see, with the @deprecated tag, which explains the migration. The since element records when deprecation began, and forRemoval marks an API intended for removal.',
        da: 'Kombinér @Deprecated-annotationen, som værktøjerne ser, med @deprecated-tagget, som forklarer migreringen. since-elementet angiver, hvornår forældelsen begyndte, og forRemoval markerer en API, der er tiltænkt fjernelse.',
      },
    }),
    b.typed({
      slug: 'write-deprecated-annotation',
      section: 'Deprecation',
      prompt: {
        en: 'Write the annotation, without elements, that marks sum as deprecated for compilers and IDEs.',
        da: 'Skriv annotationen uden elementer, der markerer sum som forældet for compiler og IDE.',
      },
      code: '/**\n * Adds two integers.\n *\n * @deprecated Use addExact instead.\n */\n{{answer}}\npublic static int sum(int left, int right) {\n    return Math.addExact(left, right);\n}',
      expected: '@Deprecated',
      alternatives: ['@Deprecated()', '@java.lang.Deprecated', '@java.lang.Deprecated()'],
      codeCheck:
        'public class Main {\n    {{answer}}\n    public static int sum(int left, int right) {\n        return Math.addExact(left, right);\n    }\n\n    public static void main(String[] args) throws Exception {\n        java.lang.reflect.Method method = Main.class.getMethod("sum", int.class, int.class);\n        if (!method.isAnnotationPresent(Deprecated.class)) {\n            throw new AssertionError("sum is not marked as deprecated");\n        }\n    }\n}',
      explanation: {
        en: 'The @Deprecated annotation is a Java declaration outside the documentation comment, and it is what compilers and IDEs see. The @deprecated tag inside the comment explains the reason and the replacement.',
        da: '@Deprecated-annotationen er en Java-deklaration uden for dokumentationskommentaren, og det er den, compiler og IDE ser. @deprecated-tagget inde i kommentaren forklarer årsagen og erstatningen.',
      },
    }),
    b.matrix({
      slug: 'since-and-for-removal',
      section: 'Deprecation',
      prompt: {
        en: 'Are these statements about @Deprecated(since = "1.1", forRemoval = true) true or false?',
        da: 'Er disse udsagn om @Deprecated(since = "1.1", forRemoval = true) sande eller falske?',
      },
      rows: [
        [
          {
            en: 'It records that deprecation began in example API version 1.1.',
            da: 'Det angiver, at forældelsen begyndte i eksempel-API-version 1.1.',
          },
          0,
        ],
        [
          {
            en: 'It guarantees removal in version 1.2.',
            da: 'Det garanterer fjernelse i version 1.2.',
          },
          1,
        ],
        [
          {
            en: 'It marks the API as intended for removal, without an exact release.',
            da: 'Det markerer API’en som tiltænkt fjernelse uden en præcis udgivelse.',
          },
          0,
        ],
        [
          {
            en: 'since and forRemoval require Java 9 or later.',
            da: 'since og forRemoval kræver Java 9 eller nyere.',
          },
          0,
        ],
        [
          {
            en: 'since = "1.1" means the method was introduced in version 1.1.',
            da: 'since = "1.1" betyder, at metoden blev introduceret i version 1.1.',
          },
          1,
        ],
      ],
      explanation: {
        en: 'The annotation since element records when deprecation began, not when the method was introduced; that is the separate @since tag. forRemoval marks an intention to remove but names no release or date, and both elements require Java 9+.',
        da: 'Annotationens since-element angiver, hvornår forældelsen begyndte, ikke hvornår metoden blev introduceret; det er det separate @since-tag. forRemoval markerer en hensigt om fjernelse, men angiver ingen udgivelse eller dato, og begge elementer kræver Java 9+.',
      },
    }),
    b.single({
      slug: 'deprecation-reporting',
      section: 'Deprecation',
      prompt: {
        en: 'A team wants the compiler to report ordinary deprecated API usage in detail. Which command should they use?',
        da: 'Et team vil have compileren til at rapportere almindelig brug af forældede API’er i detaljer. Hvilken kommando skal de bruge?',
      },
      options: [
        { en: 'javac -Xlint:deprecation Caller.java', da: 'javac -Xlint:deprecation Caller.java' },
        { en: 'javadoc -Xdoclint:all Caller.java', da: 'javadoc -Xdoclint:all Caller.java' },
        { en: 'javac -Werror Caller.java', da: 'javac -Werror Caller.java' },
        { en: 'javac -verbose Caller.java', da: 'javac -verbose Caller.java' },
      ],
      answer: 0,
      explanation: {
        en: '-Xlint:deprecation makes javac report ordinary deprecated API usage in detail. APIs marked for removal have a separate removal warning category, and IDEs commonly show deprecated declarations with strike-through styling.',
        da: '-Xlint:deprecation får javac til at rapportere almindelig brug af forældede API’er i detaljer. API’er markeret til fjernelse har en separat removal-advarselskategori, og IDE’er viser ofte forældede deklarationer med gennemstregning.',
      },
    }),
    b.bug({
      slug: 'annotation-inside-comment',
      section: 'Deprecation',
      prompt: {
        en: 'The method should make compilers warn when callers use it, but no deprecation warning appears. Mark the line with the bug.',
        da: 'Metoden skal få compileren til at advare, når den kaldende kode bruger den, men der vises ingen deprecation-advarsel. Markér linjen med fejlen.',
      },
      code: '/**\n * Adds two integers without silently overflowing.\n *\n * @deprecated Use addExact instead.\n * @Deprecated\n */\npublic static int sum(int left, int right) {\n    return Math.addExact(left, right);\n}',
      line: 5,
      explanation: {
        en: 'Line 5 puts @Deprecated inside the documentation comment, where it is only text. The annotation must be a Java declaration outside the comment; the @deprecated tag on line 4 stays inside.',
        da: 'Linje 5 sætter @Deprecated inde i dokumentationskommentaren, hvor den kun er tekst. Annotationen skal være en Java-deklaration uden for kommentaren; @deprecated-tagget på linje 4 bliver inde.',
      },
    }),
    b.multi({
      slug: 'good-deprecation-practice',
      section: 'Deprecation',
      prompt: {
        en: 'A team deprecates an old method. Which actions follow good deprecation practice? Select all that apply.',
        da: 'Et team gør en gammel metode forældet. Hvilke handlinger følger god praksis for deprecation? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Explain the reason and point to a usable replacement.',
          da: 'Forklar årsagen, og henvis til en brugbar erstatning.',
        },
        {
          en: 'Keep the old method working for compatibility while it is deprecated.',
          da: 'Behold den gamle metode, så den virker for kompatibilitet, mens den er forældet.',
        },
        {
          en: 'Give a removal version only when it is actually known.',
          da: 'Angiv kun en fjernelsesversion, når den faktisk er kendt.',
        },
        {
          en: 'Delete the method at once so nobody can call it.',
          da: 'Slet metoden med det samme, så ingen kan kalde den.',
        },
        {
          en: 'Invent a removal date so callers feel urgency.',
          da: 'Opfind en fjernelsesdato, så den kaldende kode føler hastværk.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Good deprecation explains why, offers a migration path, keeps the API available for compatibility, and states a removal version only when it is known. Deleting immediately defeats the compatibility purpose, and an invented date is false information.',
        da: 'God deprecation forklarer hvorfor, tilbyder en migreringsvej, holder API’en tilgængelig for kompatibilitet og angiver kun en fjernelsesversion, når den er kendt. Øjeblikkelig sletning ødelægger kompatibilitetsformålet, og en opfundet dato er forkert information.',
      },
    }),
  ],
};
