export type Bilingual = { da: string; en: string };

type OralStep = {
  title: Bilingual;
  prompt: Bilingual;
  check: Bilingual;
  example?: string;
};

type CaseSpec = {
  id: string;
  title: Bilingual;
  context: Bilingual;
  owner: string;
  group: string;
  base: string;
  subtype: string;
  otherSubtype: string;
  checker: string;
  dateField: string;
  numberField: string;
  min: number;
  predicate: string;
  method: string;
  operation: 'filter' | 'count' | 'find';
};

const text = (da: string, en: string): Bilingual => ({ da, en });

function umlClass(name: string, fields: string[] = [], methods: string[] = []): string {
  const width = Math.max(...[name, ...fields, ...methods].map((line) => line.length));
  const rule = `+${'─'.repeat(width + 2)}+`;
  const row = (line: string) => `│ ${line.padEnd(width)} │`;
  return [
    rule,
    row(name),
    ...(fields.length ? [rule, ...fields.map(row)] : []),
    ...(methods.length ? [rule, ...methods.map(row)] : []),
    rule,
  ].join('\n');
}

function defineCase(spec: CaseSpec) {
  const {
    owner,
    group,
    base,
    subtype,
    otherSubtype,
    checker,
    dateField,
    numberField,
    min,
    predicate,
    method,
    operation,
  } = spec;
  const accessor = numberField[0].toUpperCase() + numberField.slice(1);
  const diagram = `${[
    umlClass(owner, ['- name: String']),
    umlClass(group, ['- label: String']),
    umlClass(`${base} {abstract}`, ['- code: String'], ['+ description(): String {abstract}']),
    umlClass(subtype, [`- ${numberField}: int`]),
    umlClass(otherSubtype),
    umlClass(checker, ['- active: boolean'], ['+ isActive(): boolean']),
  ].join('\n\n')}

${owner}  1 ◆──────── 0..*  ${group}
${group}  0..* ◇──────── 0..*  ${base}
${base} ─────────→ 1  ${checker}
${subtype} ─────────▷ ${base}
${otherSubtype} ─────────▷ ${base}`;

  const fieldCode = `private LocalDate ${dateField};`;
  const constructorCode = `public ${subtype}(int ${numberField}) {
    this.${numberField} = ${numberField};
}`;
  const inheritCode = `// In ${base}:
protected ${base}(String code) {
    this.code = code;
}

public String getCode() {
    return code;
}

// In ${subtype} extends ${base}:
public ${subtype}(String code, int ${numberField}) {
    super(code);
    this.${numberField} = ${numberField};
}

@Override
public String description() {
    return getCode() + ": " + ${numberField};
}

// In ${otherSubtype} extends ${base}:
public ${otherSubtype}(String code) {
    super(code);
}

@Override
public String description() {
    return getCode();
}`;
  const accessorCode = `public int get${accessor}() {
    return ${numberField};
}

public void set${accessor}(int ${numberField}) {
    if (${numberField} < ${min}) {
        throw new IllegalArgumentException("${numberField} must be at least ${min}");
    }
    this.${numberField} = ${numberField};
}`;
  const relationCode = `// In ${base} (add a ${checker} parameter to the constructor):
private final ${checker} checker;

public boolean ${predicate}() {
    return checker.isActive();
}

// In ${group}:
private final List<${base}> items = new ArrayList<>();

public void add(${base} item) {
    items.add(item);
}`;
  const operationDa = {
    filter: 'returnerer en ny liste med alle match i listens rækkefølge',
    count: 'returnerer antallet af match',
    find: 'returnerer det første match i listens rækkefølge eller null, hvis der ikke er noget match',
  }[operation];
  const operationEn = {
    filter: 'returns a new list with every match in list order',
    count: 'returns the number of matches',
    find: 'returns the first match in list order, or null if there is no match',
  }[operation];
  const edgeDa = { filter: 'en tom ny liste', count: '0', find: 'null' }[operation];
  const edgeEn = { filter: 'a new empty list', count: '0', find: 'null' }[operation];
  const returnType = { filter: `List<${base}>`, count: 'int', find: base }[operation];
  const initialise = {
    filter: `    List<${base}> matches = new ArrayList<>();\n`,
    count: '    int count = 0;\n',
    find: '',
  }[operation];
  const onMatch = { filter: 'matches.add(item);', count: 'count++;', find: 'return item;' }[
    operation
  ];
  const returnValue = { filter: 'matches', count: 'count', find: 'null' }[operation];
  const loopCode = `public ${returnType} ${method}() {
${initialise}    for (${base} item : items) {
        if (item.${predicate}()) {
            ${onMatch}
        }
    }
    return ${returnValue};
}`;
  const steps: OralStep[] = [
    {
      title: text('Forklar UML-diagrammet', 'Explain the UML diagram'),
      prompt: text(
        `Forklar diagrammet højt. Giv ét eksempel på et felt og én metode, og forklar −, + og indkapsling. Hvilken klasse er abstrakt? Forklar trekanten, de to diamanter og den almindelige pil. Læs 0..* og 1 fra den rigtige ende.`,
        `Explain the diagram aloud. Use one field and one method as examples and explain −, + and encapsulation. Which class is abstract? Explain the triangle, both diamonds and the plain arrow. Read 0..* and 1 from the correct end.`,
      ),
      check: text(
        `En boks viser klasse, felter og operationer; − er private, + er public. Private felter lader klassen kontrollere adgang og ændringer. Den hule trekant peger mod den abstrakte superklasse ${base}, som ikke kan instantieres direkte. Den udfyldte diamant viser komposition: Én ${owner} kan eje nul eller flere ${group}-objekter, og hvert ${group}-objekt har præcis én ejer. Den hule diamant viser aggregation: Ét ${group}-objekt kan have nul eller flere ${base}-objekter, og et ${base}-objekt kan være tilknyttet nul eller flere ${group}-objekter. Den almindelige pil viser en navigerbar association fra ét ${base}-objekt til én ${checker}.`,
        `A box shows the class, fields and operations; − is private, + is public. Private fields let the class control access and updates. The hollow triangle points to the abstract superclass ${base}, which cannot be instantiated directly. The filled diamond shows composition: one ${owner} can own zero or more ${group} objects, and each ${group} has exactly one owner. The hollow diamond shows aggregation: one ${group} can have zero or more ${base} objects, and each ${base} can belong to zero or more ${group} objects. The plain arrow shows a navigable association from one ${base} to one ${checker}.`,
      ),
    },
    {
      title: text('Tilføj et felt', 'Add a field'),
      prompt: text(
        `Tilføj et privat felt ved navn ${dateField} i ${base}. Det skal gemme en kalenderdato uden klokkeslæt. Forklar valg af type og synlighed, og hvad null kan betyde for et nyt objekt.`,
        `Add a private field named ${dateField} to ${base}. It should store a calendar date without a time of day. Explain the type and visibility, and what null could mean for a new object.`,
      ),
      check: text(
        'LocalDate er en dato uden tidspunkt. private begrænser den direkte adgang. null kan betyde, at hændelsen endnu ikke er sket.',
        'LocalDate represents a date without a time. private restricts direct access. null can represent an event that has not happened yet.',
      ),
      example: fieldCode,
    },
    {
      title: text('Skriv en konstruktør', 'Write a constructor'),
      prompt: text(
        `Giv ${subtype} en public konstruktør, der tager int ${numberField} og sætter feltet med samme navn. Forklar, hvad this refererer til, og hvad der sker, hvis du fjerner this. fra tildelingen.`,
        `Give ${subtype} a public constructor that takes int ${numberField} and sets the field of the same name. Explain what this refers to and what happens if you remove this. from the assignment.`,
      ),
      check: text(
        'En konstruktør har samme navn som klassen og ingen returtype. this er det aktuelle objekt. Uden this. skygger parameteren for feltet, så parameteren tildeles sin egen værdi.',
        'A constructor has the same name as the class and no return type. this is the current object. Without this., the parameter shadows the field, so the parameter is assigned its own value.',
      ),
      example: constructorCode,
    },
    {
      title: text('Implementér nedarvning', 'Implement inheritance'),
      prompt: text(
        `Lad ${subtype} og ${otherSubtype} nedarve fra ${base}. Tilføj en konstruktør i superklassen, som sætter code. Send code videre med super(code) fra hver subklasse. Overskriv description() i begge subklasser. Forklar, hvorfor new ${base}(...) ikke virker.`,
        `Make ${subtype} and ${otherSubtype} extend ${base}. Add a superclass constructor that sets code. Pass code to it with super(code) from each subclass. Override description() in both subclasses. Explain why new ${base}(...) does not work.`,
      ),
      check: text(
        'extends angiver nedarvning, og super kalder superklassens konstruktør. Hver konkret subklasse implementerer den abstrakte operation. @Override hjælper compileren med at kontrollere signaturen. Brug en getter til det private code-felt.',
        'extends declares inheritance and super calls the superclass constructor. Each concrete subclass implements the abstract operation; @Override lets the compiler check the signature. Use a getter to read the private code field.',
      ),
      example: inheritCode,
    },
    {
      title: text('Beskyt feltets værdi', 'Protect the field value'),
      prompt: text(
        `Tilføj en getter og en setter for ${numberField}. Afvis værdier under ${min} med IllegalArgumentException, også ved oprettelse. Forklar forskellen på metodernes returtyper, og hvorfor kontrollen skal ske før tildelingen.`,
        `Add a getter and a setter for ${numberField}. Reject values below ${min} with IllegalArgumentException, including during construction. Explain the difference between the return types and why validation comes before assignment.`,
      ),
      check: text(
        `Getteren returnerer en int og tager ingen argumenter. Setteren er void og kontrollerer værdien, før den ændrer feltet. Brug den samme kontrol i konstruktøren (fx ved at kalde set${accessor} fra subklassen, som er final).`,
        `The getter returns an int and takes no arguments. The setter is void and checks the value before changing the field. Apply the same check in the constructor (for example by calling set${accessor} from the final subclass).`,
      ),
      example: accessorCode,
    },
    {
      title: text('Implementér to relationer', 'Implement two relationships'),
      prompt: text(
        `Gem én ${checker}-reference i ${base}. Modtag den i konstruktøren, og lad ${predicate}() spørge checker.isActive(). Tilføj en tom liste i ${group} og en metode til at tilføje ${base}-objekter. Forklar, hvorfor listen kan indeholde begge subklasser, og hvorfor en ArrayList er praktisk frem for et array her. Du skal ikke kode relationen til ${owner}.`,
        `Store one ${checker} reference in ${base}. Pass it into the constructor and have ${predicate}() ask checker.isActive(). In ${group}, add an empty list and a method to add ${base} objects. Explain why the list accepts both subclasses and why an ArrayList is practical compared with an array. Do not implement the relationship to ${owner}.`,
      ),
      check: text(
        `Én reference modelleres som et felt; brug Objects.requireNonNull, hvis den altid skal være sat. De to subklassers objekter kan begge bruges som ${base}. En ArrayList kan vokse, hvor et array har fast længde. Brug new ArrayList<>(), ikke new List<>(): List er en interfacetype, ikke en konkret klasse.`,
        `One reference is represented by a field; use Objects.requireNonNull if it is required. Instances of both subclasses can be treated as ${base}. An ArrayList can grow whereas an array has fixed length. Use new ArrayList<>(), not new List<>(): List is an interface type, not a concrete class.`,
      ),
      example: relationCode,
    },
    {
      title: text('Løs listeopgaven med en løkke', 'Solve the list task with a loop'),
      prompt: text(
        `Skriv ${method}() i ${group}. Et objekt matcher, når ${predicate}() returnerer true. Metoden ${operationDa}. Brug en for- eller for-each-løkke, og forklar højt, hvad du gør, før du skriver koden. Listen med de oprindelige objekter må ikke ændres.`,
        `Write ${method}() in ${group}. An object matches when ${predicate}() returns true. The method ${operationEn}. Use a for or enhanced for loop and explain your plan aloud before coding. Do not change the original list.`,
      ),
      check: text(
        `Gennemløb listen, kald ${predicate}() på hvert objekt, og håndtér kun match. Uden match skal metoden returnere ${edgeDa}. Prøv med en tom liste, et objekt der ikke matcher, og to match af forskellige subklasser.`,
        `Traverse the list, call ${predicate}() on each object and handle only matches. With no matches the method should return ${edgeEn}. Try an empty list, a non-matching object, and two matches of different subclasses.`,
      ),
      example: loopCode,
    },
  ];

  const starter = `public static void main(String[] args) {
    // Add your test calls here.
}

static class ${owner} {
    private String name;
}

static class ${group} {
    private String label;
}

static abstract class ${base} {
    private String code;
    public abstract String description();
}

static final class ${subtype} {
    private int ${numberField};
}

static final class ${otherSubtype} {}

static final class ${checker} {
    private final boolean active;

    ${checker}(boolean active) {
        this.active = active;
    }

    public boolean isActive() {
        return active;
    }
}
`;
  const checkNoMatches = {
    filter: `assert group.${method}().isEmpty();`,
    count: `assert group.${method}() == 0;`,
    find: `assert group.${method}() == null;`,
  }[operation];
  const checkMatches = {
    filter: `assert group.${method}().equals(List.of(first, second));
        group.${method}().clear();
        assert group.${method}().size() == 2;`,
    count: `assert group.${method}() == 2;`,
    find: `assert group.${method}() == first;`,
  }[operation];
  const indent = (value: string) =>
    value
      .split('\n')
      .map((line) => (line ? `    ${line}` : ''))
      .join('\n');
  const solution = starter
    .replace(
      '// Add your test calls here.',
      `${group} group = new ${group}();
        ${checkNoMatches}
        group.add(new ${otherSubtype}("skip", new ${checker}(false)));
        ${checkNoMatches}
        ${subtype} first = new ${subtype}("first", new ${checker}(true), ${min});
        ${base} second = new ${otherSubtype}("second", new ${checker}(true));
        group.add(first);
        group.add(second);
        ${checkMatches}
        assert first.get${accessor}() == ${min};
        assert "first: ${min}".equals(first.description());
        assert "second".equals(second.description());
        try {
            first.set${accessor}(${min - 1});
            throw new AssertionError("Invalid update was accepted");
        } catch (IllegalArgumentException expected) {
            assert first.get${accessor}() == ${min};
        }
        try {
            new ${subtype}("invalid", new ${checker}(true), ${min - 1});
            throw new AssertionError("Invalid construction was accepted");
        } catch (IllegalArgumentException expected) {
            // Correct: only valid instances are created.
        }`.replace(/^ {4}/gm, ''),
    )
    .replace(
      `    private String label;\n}`,
      `    private String label;
    private final List<${base}> items = new ArrayList<>();

    public void add(${base} item) {
        items.add(item);
    }

${indent(loopCode)}
}`,
    )
    .replace(
      `    private String code;\n`,
      `    private final String code;
    ${fieldCode}
    private final ${checker} checker;

    protected ${base}(String code, ${checker} checker) {
        this.code = code;
        this.checker = Objects.requireNonNull(checker);
    }

    public String getCode() {
        return code;
    }

    public boolean ${predicate}() {
        return checker.isActive();
    }

`,
    )
    .replace(
      `final class ${subtype} {\n    private int ${numberField};\n}`,
      `final class ${subtype} extends ${base} {
    private int ${numberField};

    public ${subtype}(String code, ${checker} checker, int ${numberField}) {
        super(code, checker);
        set${accessor}(${numberField});
    }

    @Override
    public String description() {
        return getCode() + ": " + ${numberField};
    }

${indent(accessorCode)}
}`,
    )
    .replace(
      `final class ${otherSubtype} {}`,
      `final class ${otherSubtype} extends ${base} {
    public ${otherSubtype}(String code, ${checker} checker) {
        super(code, checker);
    }

    @Override
    public String description() {
        return getCode();
    }
}`,
    );

  const classPrefix = spec.id
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
  const standalone = (suffix: 'Starter' | 'Solution', body: string) => {
    const className = `${classPrefix}${suffix}`;
    return {
      filename: `${className}.java`,
      source: `import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class ${className} {
${indent(body.trimEnd())}
}
`,
    };
  };
  return {
    id: spec.id,
    title: spec.title,
    context: spec.context,
    diagram,
    steps,
    starter: standalone('Starter', starter),
    solution: standalone('Solution', solution),
  };
}

export const oralCases = [
  defineCase({
    id: 'greenhouse',
    title: text('Drivhuset', 'The greenhouse'),
    context: text(
      'Find de planter, som sensorerne markerer til vanding.',
      'Find the plants flagged for misting by their sensors.',
    ),
    owner: 'BotanicalGarden',
    group: 'Greenhouse',
    base: 'Plant',
    subtype: 'Fern',
    otherSubtype: 'Succulent',
    checker: 'SoilSensor',
    dateField: 'lastWatered',
    numberField: 'frondCount',
    min: 2,
    predicate: 'needsMisting',
    method: 'findPlantsNeedingMisting',
    operation: 'filter',
  }),
  defineCase({
    id: 'museum',
    title: text('Museets udstilling', 'The museum exhibition'),
    context: text(
      'Tæl de genstande, som tilstandskontrollen markerer til eftersyn.',
      'Count the exhibits flagged for inspection by their condition checks.',
    ),
    owner: 'Museum',
    group: 'Gallery',
    base: 'Exhibit',
    subtype: 'Painting',
    otherSubtype: 'Sculpture',
    checker: 'ConditionCheck',
    dateField: 'lastInspected',
    numberField: 'frameWidthCm',
    min: 1,
    predicate: 'needsInspection',
    method: 'countNeedingInspection',
    operation: 'count',
  }),
  defineCase({
    id: 'bike-hire',
    title: text('Cykeludlejningen', 'The bike hire station'),
    context: text(
      'Find den første cykel, som kan lejes ifølge dens status.',
      'Find the first bike whose status shows it is available for hire.',
    ),
    owner: 'BikeCompany',
    group: 'HireStation',
    base: 'Bike',
    subtype: 'CargoBike',
    otherSubtype: 'CityBike',
    checker: 'HireStatus',
    dateField: 'lastServiced',
    numberField: 'maxLoadKg',
    min: 1,
    predicate: 'isAvailable',
    method: 'findFirstAvailable',
    operation: 'find',
  }),
];
