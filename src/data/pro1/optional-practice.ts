import { questionsFor, type TopicContent } from './questions';

const lambdas = questionsFor('lambdas', '32 Lambda Expressions');
const streams = questionsFor('streams', '33 Streams');
const javadoc = questionsFor('javadoc', '34 Javadoc');

export const optionalPractice: TopicContent[] = [
  {
    id: 'lambdas',
    title: 'Lambda expressions (optional)',
    refresher:
      'A lambda implements the single abstract method of a functional interface. Its parameter and return types follow the target interface. A captured local variable must be final or effectively final.',
    refresherDa:
      'En lambda implementerer den ene abstrakte metode i et funktionelt interface. Parameter- og returtyperne følger det pågældende interface. En lokal variabel, som lambdaen bruger fra det omgivende scope, skal være final eller reelt final.',
    mock: [],
    practice: [
      lambdas.choice(
        'predicate',
        'What value does shortName.test("Ada") return?',
        ['true', 'false', '3', 'The lambda fails to compile'],
        1,
        'Ada has length 3, so the boolean expression in the Predicate evaluates to true.',
        'Predicate<String> shortName = name -> name.length() < 4;',
      ),
      lambdas.choice(
        'capture',
        'Why does this code fail to compile?',
        [
          'A lambda cannot return an int',
          'Local variables cannot be captured under any circumstance',
          'base is reassigned and is no longer effectively final',
          'Only fields named base may be captured',
        ],
        3,
        'Incrementing base after initialization makes it mutable, so the lambda cannot capture that local variable.',
        'int base = 2;\nIntUnaryOperator addBase = n -> n + base;\nbase++;',
      ),
    ],
  },
  {
    id: 'streams',
    title: 'Streams (optional)',
    refresher:
      'In a stream pipeline, filter keeps matching elements, map transforms each element, and a terminal operation such as count or toList produces a result. Intermediate operations are lazy.',
    refresherDa:
      'I en stream-kæde beholder filter de elementer, der opfylder betingelsen, mens map omdanner hvert element. En afsluttende operation som count eller toList giver et resultat. Mellemoperationerne udføres først, når resultatet skal bruges.',
    mock: [],
    practice: [
      streams.choice(
        'pipeline',
        'What list does this pipeline produce?',
        ['[6, 10]', '[3, 5]', '[2, 6, 10]', '[10, 6]'],
        1,
        'filter retains 3 and 5. map doubles those values, and toList collects them in their encounter order.',
        'List.of(1, 3, 5).stream()\n    .filter(n -> n > 1)\n    .map(n -> n * 2)\n    .toList();',
      ),
      streams.choice(
        'terminal',
        'Which operation is terminal?',
        ['filter', 'map', 'sorted', 'count'],
        4,
        'count consumes the pipeline and returns a long. The other operations return another stream.',
      ),
    ],
  },
  {
    id: 'javadoc',
    title: 'Javadoc and method contracts',
    refresher:
      'A Javadoc comment begins with /**. Describe the public contract, then use @param for parameters, @return for the result, and @throws to document when an exception can occur.',
    refresherDa:
      'En Javadoc-kommentar starter med /**. Beskriv metodens offentlige kontrakt, og brug derefter @param til parametre, @return til resultatet og @throws til at beskrive, hvornår metoden kan kaste en undtagelse.',
    mock: [],
    practice: [
      javadoc.choice(
        'tag',
        'Which tag describes the return value of a non-void method?',
        ['@param', '@return', '@throws', '@see'],
        2,
        '@return explains the meaning of the value produced by the method.',
      ),
      javadoc.choice(
        'contract',
        'Which description documents when reserve(int seats) throws IllegalArgumentException?',
        [
          '@throws IllegalArgumentException if seats is less than 1',
          '@return IllegalArgumentException',
          '@param IllegalArgumentException runtime error',
          '@see seats',
        ],
        1,
        'Use @throws with the exception type and the condition that triggers it.',
      ),
    ],
  },
];
