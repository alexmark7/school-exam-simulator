import type { ExamPage, Question, UmlMaterial } from '../../domain/types';
import { caseSpecs as loansBookingsWards } from './case-specs-loans-bookings-wards';
import { caseSpecs as parkingFestivalRecycling } from './case-specs-parking-festival-recycling';
import { caseSpecs as schoolDeliveryGym } from './case-specs-school-delivery-gym';
import { questionsFor } from './questions';

export type Case = {
  id: string;
  title: string;
  owner: string;
  group: string;
  base: string;
  subtype: string;
  otherSubtype: string;
  checker: string;
  date: string;
  count: string;
  minimum: number;
  predicate: string;
  method: string;
  operation: 'filter' | 'count' | 'find';
};

export const caseSpecs: Case[] = [
  {
    id: 'greenhouse',
    title: 'Drivhuset / The greenhouse',
    owner: 'BotanicalGarden',
    group: 'Greenhouse',
    base: 'Plant',
    subtype: 'Fern',
    otherSubtype: 'Succulent',
    checker: 'SoilSensor',
    date: 'lastWatered',
    count: 'frondCount',
    minimum: 2,
    predicate: 'needsMisting',
    method: 'findPlantsNeedingMisting',
    operation: 'filter',
  },
  {
    id: 'museum',
    title: 'Museets udstilling / The museum exhibition',
    owner: 'Museum',
    group: 'Gallery',
    base: 'Exhibit',
    subtype: 'Painting',
    otherSubtype: 'Sculpture',
    checker: 'ConditionCheck',
    date: 'lastInspected',
    count: 'frameWidthCm',
    minimum: 1,
    predicate: 'needsInspection',
    method: 'countNeedingInspection',
    operation: 'count',
  },
  {
    id: 'bike-hire',
    title: 'Cykeludlejningen / The bike hire station',
    owner: 'BikeCompany',
    group: 'HireStation',
    base: 'Bike',
    subtype: 'CargoBike',
    otherSubtype: 'CityBike',
    checker: 'HireStatus',
    date: 'lastServiced',
    count: 'maxLoadKg',
    minimum: 1,
    predicate: 'isAvailable',
    method: 'findFirstAvailable',
    operation: 'find',
  },
  ...loansBookingsWards,
  ...schoolDeliveryGym,
  ...parkingFestivalRecycling,
];

export function buildCase(spec: Case, version: 1 | 2 | 3): { page: ExamPage; questions: Question[] } {
  const {
    id,
    title,
    owner,
    group,
    base,
    subtype,
    otherSubtype,
    checker,
    date,
    count,
    minimum,
    predicate,
    method,
    operation,
  } = spec;
  const forUml = questionsFor('s13', '28 UML (Unified Modeling Language)', '29 Relationships');
  const forInheritance = questionsFor('s14', '30 Inheritance', '31 Abstract Classes & Interfaces');
  const forRelationships = questionsFor('s12', '29 Relationships', '25 ArrayLists');
  const forLoops = questionsFor('s05', '19 For Loop', '25 ArrayLists');
  const updated = version >= 2;
  /** Adds the Danish: prompt, explanation and, in order, the option or category labels. Code tiles read the same. */
  const fromMock = (question: Question, promptDa: string, explanationDa: string, labelsDa: string[] = []): Question => ({
    ...question,
    promptDa,
    explanationDa,
    ...(question.type === 'single-select'
      ? { options: question.options.map((option, index) => ({ ...option, labelDa: labelsDa[index] })) }
      : {}),
    ...(question.type === 'categorisation'
      ? {
          categories: question.categories.map((category, index) => ({ ...category, labelDa: labelsDa[index] })),
          tiles: question.tiles.map((tile) => ({ ...tile, labelDa: tile.label })),
        }
      : {}),
    provenance: {
      ...question.provenance,
      note: 'Original practice adapted from the UML and live-coding part of the PRO1 mock oral exam.',
    },
  });
  const diagram: UmlMaterial = {
    id: `pro1.${id}.uml`,
    type: 'uml',
    title,
    description: `${owner}: minus name, String. ${group}: minus label, String. ${base} is italic, with minus code: String and italic plus description(): String. ${subtype}: minus ${count}, int. ${checker}: minus active, boolean, and plus isActive(): boolean. There is a filled diamond at ${owner}, with 1 at that end and 0..* at ${group}. There is an open diamond at ${group} on its line to ${base}, with 0..* at both ends. An open arrow at ${checker} points from ${base} to ${checker}, with 1 at the ${checker} end. Hollow triangles touch ${base} on the lines from ${subtype} and ${otherSubtype}.`,
    classes: [
      { name: owner, x: 306, y: 12, fields: ['- name: String'] },
      { name: group, x: 12, y: 12, fields: ['- label: String'] },
      {
        name: base,
        x: 12,
        y: 152,
        abstract: true,
        fields: ['- code: String'],
        methods: ['+ description(): String'],
      },
      {
        name: checker,
        x: 306,
        y: 152,
        fields: ['- active: boolean'],
        methods: ['+ isActive(): boolean'],
      },
      { name: subtype, x: 12, y: 320, fields: [`- ${count}: int`] },
      { name: otherSubtype, x: 306, y: 320 },
    ],
    relations: [
      {
        from: owner,
        to: group,
        kind: 'composition',
        fromMultiplicity: '1',
        toMultiplicity: '0..*',
      },
      {
        from: group,
        to: base,
        kind: 'aggregation',
        vertical: true,
        fromMultiplicity: '0..*',
        toMultiplicity: '0..*',
      },
      { from: base, to: checker, kind: 'association', navigable: true, toMultiplicity: '1' },
      { from: subtype, to: base, kind: 'generalization', vertical: true },
      { from: otherSubtype, to: base, kind: 'generalization', vertical: true },
    ],
  };
  const taskEn = {
    filter: 'returns a new list containing all matches in order',
    count: 'returns the number of matches',
    find: 'returns the first match in order, or null if nothing matches',
  }[operation];
  const loopExplanationDa = `Gå igennem hvert objekt i listens rækkefølge, og brug dets boolean-metode som betingelse. ${
    operation === 'find'
      ? 'Returnér med det samme ved det første match, og returnér først null efter løkken, hvis intet matchede.'
      : operation === 'count'
        ? 'Tæl kun op ved match; resultatet er 0, hvis intet matcher.'
        : 'Tilføj match til den nye resultatliste, ikke til den oprindelige. Uden match er den nye liste tom.'
  }`;
  const taskDa = {
    filter: 'returnerer en ny liste med alle match i listens rækkefølge',
    count: 'returnerer antallet af match',
    find: 'returnerer det første match i listens rækkefølge, eller null hvis ingen matcher',
  }[operation];
  const returnType = { filter: `List<${base}>`, count: 'int', find: base }[operation];
  const initialise = {
    filter: `    List<${base}> result = new ArrayList<>();\n`,
    count: '    int result = 0;\n',
    find: '',
  }[operation];
  const onMatch = { filter: 'result.add(item)', count: 'result++', find: 'return item' }[operation];
  const result = operation === 'find' ? 'null' : 'result';
  const wrongAction = {
    filter: 'items.add(item)',
    count: 'result--',
    find: 'return null',
  }[operation];
  const loopExplanation = `Visit each object in list order and use its boolean method as the condition. ${
    operation === 'find'
      ? 'Return immediately at the first match and return null only after the loop if there was no match.'
      : operation === 'count'
        ? 'Increment only for matches; 0 is the result if none match.'
        : 'Add matches to the new result list, not the original. With no matches the new list is empty.'
  }`;
  const loopHeader = `for (${base} item : items)`;
  const loopCondition = `if (item.${predicate}())`;
  const getter = `get${count[0].toUpperCase()}${count.slice(1)}`;

  const diagramQuestion =
    operation === 'count'
      ? fromMock(
          forUml.categorise(
            `${id}-diagram`,
            'Read the UML diagram. Match each pair of classes with the relationship shown. Explain what 0..* means aloud.',
            [
              'Association / Association',
              'Aggregation / Aggregation',
              'Composition / Komposition',
              'Inheritance / Nedarvning',
            ],
            [
              [`${group} → ${base}`, 2],
              [`${owner} → ${group}`, 3],
              [`${base} → ${checker}`, 1],
              [`${subtype} → ${base}`, 4],
            ],
            updated
              ? 'The open diamond marks aggregation. At either end, 0..* means that one object at the opposite end can be linked to zero or more objects at this end. The filled diamond marks composition. The open arrow marks a navigable association. The hollow triangle points to the superclass.'
              : 'The open diamond marks aggregation, and the 0..* labels allow multiple links in both directions. The filled diamond marks composition. The open arrow marks a navigable association. The hollow triangle points to the superclass.',
          ),
          'Brug UML-diagrammet. Match hvert klassepar med den viste relation. Forklar højt, hvad 0..* betyder.',
          updated
            ? 'Den hule diamant markerer aggregering. I hver ende betyder 0..*, at ét objekt i den modsatte ende kan være knyttet til nul eller flere objekter i denne ende. Den udfyldte diamant markerer komposition. Den åbne pil markerer en navigerbar association. Den hule trekant peger på superklassen.'
            : 'Den åbne diamant markerer aggregering, og 0..* i begge ender tillader flere forbindelser begge veje. Den udfyldte diamant markerer komposition. Den åbne pil markerer en navigerbar association. Den hule trekant peger på superklassen.',
          ['Association', 'Aggregering', 'Komposition', 'Nedarvning'],
        )
      : operation === 'find'
        ? fromMock(
            forUml.choice(
              `${id}-diagram`,
              `Read the UML diagram. What does the link from ${base} to ${checker} mean, and what does + next to isActive() mean? Explain your reasoning aloud.`,
              [
                `Each ${base} refers to one ${checker}, and isActive() is public.`,
                `Each ${base} refers to ${updated ? 'zero or more' : 'zero or many'} ${checker} objects, and isActive() is private.`,
                `${checker} extends ${base}, and isActive() is public.`,
                `${base} extends ${checker}, and isActive() is private.`,
              ],
              1,
              `The open arrow points to the class that can be navigated to. The 1 at the ${checker} end means one per ${base}. A + operation is public; a − field is private.`,
            ),
            `Brug UML-diagrammet. Hvad betyder forbindelsen fra ${base} til ${checker}, og hvad betyder + ved isActive()? Forklar dit valg højt.`,
            `Den åbne pil peger på den klasse, man kan navigere til. 1 i ${checker}-enden betyder én pr. ${base}. En operation med + er public; et felt med − er ${updated ? 'privat' : 'private'}.`,
            [
              `Hvert ${base}-objekt refererer til ét ${checker}-objekt, og isActive() er public.`,
              `Hvert ${base}-objekt refererer til nul eller flere ${checker}-objekter, og isActive() er private.`,
              `${checker} arver fra ${base}, og isActive() er public.`,
              `${base} arver fra ${checker}, og isActive() er private.`,
            ],
          )
        : fromMock(
            forUml.choice(
              `${id}-diagram`,
              `Read the UML diagram. Which statement correctly explains ${subtype}, ${base}, and the filled diamond? Explain your reasoning aloud before choosing.`,
              [
                `${base} extends ${subtype}; the filled diamond marks an ordinary association.`,
                `${subtype} extends ${base}; the filled diamond marks composition with ${owner} as the whole.`,
                `${subtype} implements the interface ${base}; the filled diamond marks aggregation.`,
                `${subtype} owns ${base}; the filled diamond marks inheritance.`,
              ],
              2,
              `A hollow triangle points to the superclass, so ${subtype} extends ${base}. An italic class name indicates an abstract class. The filled diamond marks composition at ${owner}; the hollow diamond marks aggregation at ${group}. A + operation is public and a − field is private.`,
            ),
            `Brug UML-diagrammet. Hvilket udsagn forklarer ${subtype}, ${base} og den udfyldte diamant korrekt? Forklar dit valg højt, før du svarer.`,
            `En hul trekant peger på superklassen, så ${subtype} arver fra ${base}. Et klassenavn i kursiv betyder en abstrakt klasse. Den udfyldte diamant markerer komposition ved ${owner}; den hule diamant markerer aggregering ved ${group}. En operation med + er public, og et felt med − er private.`,
            [
              `${base} arver fra ${subtype}; den udfyldte diamant markerer en almindelig association.`,
              `${subtype} arver fra ${base}; den udfyldte diamant markerer komposition med ${owner} som helheden.`,
              `${subtype} implementerer interfacet ${base}; den udfyldte diamant markerer aggregering.`,
              `${subtype} ejer ${base}; den udfyldte diamant markerer nedarvning.`,
            ],
          );

  const questions = [
    diagramQuestion,
    fromMock(
      forInheritance.complete(
        `${id}-constructor`,
        updated
          ? `Complete the field, constructor, and getter in these snippets. Assume java.time.LocalDate is imported and ${base}(String code) exists for this question. Reject values below ${minimum} before assigning the private field. The ${date} field stores ${id === 'ward' ? 'the date the hospital registered the patient' : 'a date without a time'}.`
          : `Complete the field, constructor, and getter. ${date} stores a date without a time. Assume java.time.LocalDate is imported and ${base}(String code) exists. Reject values below ${minimum} before assigning the private field.`,
        `// In ${base}:
private {{dateType}} ${date};

// In the subtype:
final class ${subtype} {{inheritance}} ${base} {
    private int ${count};

    ${subtype}(String code, int ${count}) {
        {{baseCall}}(code);
        if (${count} < ${minimum}) {
            throw new {{exception}}("Invalid value");
        }
        {{field}} = ${count};
    }

    public {{getterType}} ${getter}() { return ${count}; }

    @Override
    public String description() { return "${subtype}"; }
}`,
        [
          'super',
          'implements',
          'LocalDate',
          'extends',
          count,
          'IllegalArgumentException',
          `this.${count}`,
          'LocalDateTime',
          'this',
          'int',
          'void',
        ],
        { dateType: 3, inheritance: 4, baseCall: 1, exception: 6, field: 7, getterType: 10 },
        `LocalDate stores a date without the time. extends declares inheritance and super(code) initializes the base state. Reject bad arguments before assignment; this.${count} refers to the instance field rather than the parameter that shadows it. The getter returns the int without exposing the field for direct writes.`,
      ),
      updated
        ? `Udfyld feltet, konstruktøren og getteren i kodeudsnittene. Antag i denne opgave, at java.time.LocalDate er importeret, og at ${base}(String code) findes. Afvis værdier under ${minimum}, før du tildeler det private felt en værdi. Feltet ${date} gemmer ${id === 'ward' ? 'datoen for hospitalets registrering af patienten' : 'en dato uden klokkeslæt'}.`
        : `Udfyld feltet, konstruktøren og getteren. ${date} gemmer en dato uden klokkeslæt. Antag, at ${base}(String code) findes. Afvis værdier under ${minimum}, før det private felt får en værdi.`,
      `LocalDate gemmer en dato uden klokkeslæt. extends erklærer nedarvning, og super(code) initialiserer basisklassens tilstand. Afvis ugyldige argumenter før tildelingen; this.${count} henviser til instansfeltet og ikke til parameteren, der skygger for det. Getteren returnerer int-værdien uden at give direkte skriveadgang til feltet.`,
    ),
    fromMock(
      forRelationships.complete(
        `${id}-relationships`,
        updated
          ? `Use the UML multiplicities to complete these declarations independently of the previous question. Assume the constructor receives and stores one required ${checker} for each ${base}. In this model, the checker's boolean result is the value of ${predicate}(). A ${group} can hold objects of both subtypes. Assume List and ArrayList are imported.`
          : `Use the UML multiplicities to complete the declarations. Each ${base} gets one required ${checker} in its constructor. Each ${group} can hold both subtypes. Use the existing List and ArrayList imports.`,
        `// In ${base} (assigned by the constructor):
private final {{reference}} checker;

public boolean ${predicate}() {
    return checker.{{check}}();
}

// In ${group}:
private final {{elementType}} items = {{create}};
`,
        [
          checker,
          `List<${subtype}>`,
          'new List<>()',
          'isActive',
          `List<${base}>`,
          'new ArrayList<>()',
          `${checker}[]`,
        ],
        { reference: 1, check: 4, elementType: 5, create: 6 },
        updated
          ? `The required association uses one reference. ${predicate}() calls checker.isActive(). Both ends of the aggregation have multiplicity 0..*. A group can store objects of either subtype in a List<${base}> backed by an ArrayList.`
          : `One required association is a single reference. ${predicate}() delegates to ${checker}. The aggregation is 0..* on both ends; a group can store a growing List<${base}> containing instances of either subtype. ArrayList is the concrete implementation.`,
      ),
      updated
        ? `Brug multipliciteterne i UML-diagrammet til at udfylde deklarationerne uafhængigt af den forrige opgave. Antag, at konstruktøren modtager og gemmer præcis ét ${checker}-objekt for hvert ${base}-objekt. I denne model bruger ${predicate}() kontrolobjektets booleske resultat. Et ${group}-objekt kan indeholde objekter af begge undertyper. Antag, at List og ArrayList er importeret.`
        : `Brug multipliciteterne i UML-diagrammet til at udfylde deklarationerne. Hvert ${base}-objekt får præcis én ${checker} i konstruktøren. Hvert ${group}-objekt kan indeholde begge subtyper. Brug de eksisterende importer af List og ArrayList.`,
      updated
        ? `Den påkrævede association bruger én reference. ${predicate}() kalder checker.isActive(). Aggregeringen har multipliciteten 0..* i begge ender. En gruppe kan gemme objekter af begge undertyper i en List<${base}>, som er implementeret med en ArrayList.`
        : `En påkrævet association er én enkelt reference. ${predicate}() uddelegerer til ${checker}. Aggregeringen er 0..* i begge ender; en gruppe kan gemme en voksende List<${base}> med instanser af begge subtyper. ArrayList er den konkrete implementering.`,
    ),
    fromMock(
      forLoops.complete(
        `${id}-loop`,
        `Complete ${method}() in ${group}. It ${taskEn}. An item matches when ${predicate}() returns true. Use this for-each loop without modifying items.`,
        `public ${returnType} ${method}() {
${initialise}    for (${base} item : {{source}}) {
        if ({{predicate}}) {
            {{match}};
        }
    }
    return {{end}};
}`,
        [wrongAction, 'items', result, `item.${predicate}()`, onMatch],
        { source: 2, predicate: 4, match: 5, end: 3 },
        loopExplanation,
      ),
      `Udfyld ${method}() i ${group}. Metoden ${taskDa}. Et objekt matcher, når ${predicate}() returnerer true. Brug den viste for-each-løkke uden at ændre items.`,
      loopExplanationDa,
    ),
  ];

  const page = {
    id: `pro1.mock.${id}`,
    title,
    materials: [diagram],
  };
  if (version === 3) {
    return { page: { ...page, questionIds: questions.map((question) => question.id) }, questions };
  }

  const checkMatches = {
    filter: `if (!result.equals(List.of(first, second))) throw new AssertionError("wrong matches or order");`,
    count: `if (result != 2) throw new AssertionError("wrong count");`,
    find: `if (result != first) throw new AssertionError("not the first match");`,
  }[operation];
  const checkNoMatches = {
    filter: `if (!result.isEmpty()) throw new AssertionError("should be empty");`,
    count: `if (result != 0) throw new AssertionError("should be zero");`,
    find: `if (result != null) throw new AssertionError("should be null");`,
  }[operation];
  const typedLoopHarness = `import java.util.*;
public class Main {
  record ${base}(int id, boolean matches) {
    boolean ${predicate}() { return matches; }
  }
  static ${returnType} ${method}(List<${base}> items) {
${initialise}    {{answer}}
    return ${result};
  }
  public static void main(String[] args) {
    var miss = new ${base}(0, false);
    var first = new ${base}(1, true);
    var second = new ${base}(2, true);
    {
      var result = ${method}(List.of(miss, first, miss, second));
      ${checkMatches}
    }
    {
      var result = ${method}(List.of(miss));
      ${checkNoMatches}
    }
  }
}`;
  const loopAlternatives = [
    `${loopHeader} { ${loopCondition} ${onMatch}; }`,
    `${loopHeader} ${loopCondition} ${onMatch};`,
    ...(operation === 'count' ? [
      `${loopHeader} { ${loopCondition} { ++result; } }`,
      `${loopHeader} { ${loopCondition} { result += 1; } }`,
      `${loopHeader} { ${loopCondition} ++result; }`,
      `${loopHeader} { ${loopCondition} result += 1; }`,
    ] : []),
  ];
  // v2 accepts either brace style at each level, with or without extra parentheses around the predicate.
  const acceptedLoops = updated
    ? [loopCondition, `if ((item.${predicate}()))`].flatMap((condition) =>
        (operation === 'count' ? [onMatch, '++result', 'result += 1'] : [onMatch]).flatMap((action) => {
          const bare = `${condition} ${action};`;
          const braced = `${condition} { ${action}; }`;
          return [`${loopHeader} { ${bare} }`, `${loopHeader} { ${braced} }`, `${loopHeader} ${bare}`, `${loopHeader} ${braced}`];
        }),
      )
    : loopAlternatives;
  const typedLoop = fromMock(
    { ...forLoops.typed(
      `${id}-write-loop`,
      updated
        ? `Write only the for-each loop in ${method}(). Use ${base} item as the loop variable and iterate over items. Use one if that calls item.${predicate}() and runs a single statement on a match. The method ${taskEn}; do not modify items.`
        : `Write the for-each loop in ${method}(). Use item as the loop variable. An item matches when ${predicate}() returns true. The method ${taskEn}; do not modify items. Write only the loop, not the last return statement.`,
      `public ${returnType} ${method}() {\n${initialise}{{loop}}\n    return ${result};\n}`,
      'loop',
      `${loopHeader} {\n    ${loopCondition} {\n        ${onMatch};\n    }\n}`,
      loopExplanation,
      acceptedLoops,
    ), codeCheck: { language: 'java', harness: typedLoopHarness } },
    updated
      ? `Skriv kun for-each-løkken i ${method}(). Brug ${base} item som løkkevariabel, og gennemløb items. Brug én if-sætning, der kalder item.${predicate}() og udfører én sætning ved et match. Metoden ${taskDa}; ændr ikke items.`
      : `Skriv for-each-løkken i ${method}(). Brug item som løkkevariabel. Et objekt matcher, når ${predicate}() returnerer true. Metoden ${taskDa}; ændr ikke items. Skriv kun løkken, ikke den afsluttende return-sætning.`,
    loopExplanationDa,
  );
  const questionIds = [...questions.slice(0, -1), typedLoop].map((question) => question.id);
  return {
    page: {
      ...page,
      questionIds,
    },
    questions: [...questions, typedLoop],
  };
}

export const pro1MockCases = caseSpecs.map((spec) => buildCase(spec, 1));
