import type { Question } from '../../domain/types';

/**
 * Danish for the answer labels of the seed-dependent WEB1 scenario items.
 * Their prompts and explanations already carry Danish; the labels are mostly
 * code, numbers or printed values, which read the same in both languages.
 */
const PHRASES: Readonly<Record<string, string>> = {
  Semantic: 'Semantisk',
  'Non-semantic': 'Ikke-semantisk',
  'Opens a new browser tab': 'Åbner en ny fane i browseren',
  'Opens in a new tab or window': 'Åbner i en ny fane eller et nyt vindue',
  'Navigates to a section on the same page': 'Navigerer til en sektion på samme side',
  'Opens the default email application': 'Åbner standardprogrammet til e-mail',
  'Uses the configured mail handler': 'Bruger den konfigurerede mailhåndtering',
  'Navigates to another page on the same website': 'Navigerer til en anden side på samme websted',
  '100% of the browser window width.': '100 % af browservinduets bredde.',
  'Lowest specificity': 'Laveste specificitet',
  'Medium specificity': 'Middel specificitet',
  'High specificity': 'Høj specificitet',
  'Highest specificity': 'Højeste specificitet',
  'Takes precedence over the stylesheet rules': 'Har forrang for reglerne i stilarket',
  'It creates a new column': 'Det opretter en ny kolonne',
  'It overlaps existing items': 'Det overlapper eksisterende elementer',
  valid: 'gyldig',
  invalid: 'ugyldig',
  'Cannot be reassigned after initialization': 'Kan ikke tildeles en ny værdi efter initialiseringen',
  'Is hoisted with the value undefined': 'Bliver hoistet med værdien undefined',
  'Must be given a value when it is declared': 'Skal have en værdi, når den erklæres',
  'Has function scope rather than block scope': 'Har funktions-scope i stedet for blok-scope',
  'Can be reassigned, but is block-scoped': 'Kan tildeles en ny værdi, men har blok-scope',
  'Throws a ReferenceError before its declaration inside the block':
    'Kaster en ReferenceError før sin erklæring inde i blokken',
  'Has function scope rather than block scope when declared inside a function':
    'Har funktionsscope frem for blokscope ved deklaration inde i en funktion',
  'Requires an initializer in a standalone declaration':
    'Kræver en startværdi i en selvstændig deklaration',
  'Can be read as undefined before the declaration inside a function':
    'Kan læses som undefined før deklarationen inde i en funktion',
  'Can be reassigned, but reading it before its declaration within the same block throws ReferenceError':
    'Kan tildeles en ny værdi, men udløser ReferenceError, hvis den læses før deklarationen i samme blok',
  'Nothing (the <p> element is empty)': 'Ingenting (<p>-elementet er tomt)',
};

const PATTERNS: ReadonlyArray<[RegExp, (match: RegExpExecArray) => string]> = [
  [/^It fills the empty cell next to (\w+) in the existing row (\d+)$/, (m) => `Det udfylder den tomme celle ved siden af ${m[1]} i den eksisterende række ${m[2]}`],
  [/^It creates a new row \(row (\d+)\) automatically$/, (m) => `Det opretter automatisk en ny række (række ${m[1]})`],
  [/^Age: (\d+)$/, (m) => `Alder: ${m[1]}`],
];

/** The Danish of one label: a known phrase, a known pattern, or the label itself (code, numbers, printed values). */
export function scenarioLabelDa(label: string): string {
  if (PHRASES[label]) return PHRASES[label];
  for (const [pattern, render] of PATTERNS) {
    const match = pattern.exec(label);
    if (match) return render(match);
  }
  return label;
}

const labelled = <Item extends { label: string; labelDa?: string }>(items: readonly Item[]): Item[] =>
  items.map((item) => (item.labelDa ? item : { ...item, labelDa: scenarioLabelDa(item.label) }));

export function withScenarioDanish(question: Question): Question {
  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      return { ...question, options: labelled(question.options) };
    case 'matrix':
      return {
        ...question,
        rows: labelled(question.rows),
        columnsDa: question.columnsDa ?? question.columns.map(scenarioLabelDa),
      };
    case 'matching':
      return { ...question, fragments: labelled(question.fragments), targets: labelled(question.targets) };
    case 'categorisation':
      return { ...question, tiles: labelled(question.tiles), categories: labelled(question.categories) };
    case 'code-annotation':
      return { ...question, annotations: labelled(question.annotations) };
    case 'visual-choice':
      return { ...question, choices: labelled(question.choices) };
    default:
      return question;
  }
}
