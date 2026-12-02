import type { Topic } from '../../domain/types';

/**
 * The 12 WEB1 exam topics, plus three drill-only topics for notes the exam
 * pages do not test. The topic list is course-independent data: every WEB1
 * question, bank, and exam references these IDs, and no renderer or grader
 * may branch on them. Topics 1-12 mirror the photographed WISEflow page
 * topics; the JSON and Fetch topics share the final exam page.
 */
export const WEB1_TOPIC_IDS = [
  'web1.html-fundamentals',
  'web1.css-fundamentals',
  'web1.responsive-design',
  'web1.css-grid',
  'web1.html-forms',
  'web1.web-accessibility',
  'web1.js-variables-scope',
  'web1.js-functions',
  'web1.dom-manipulation',
  'web1.js-events',
  'web1.json',
  'web1.fetch-api',
] as const;

export type Web1TopicId = (typeof WEB1_TOPIC_IDS)[number];

export const web1Topics: Topic[] = [
  {
    id: 'web1.html-fundamentals',
    courseId: 'web1',
    title: 'HTML Fundamentals',
    description:
      'Semantic and non-semantic elements, links and URL forms, tag nesting, and table structure.',
  },
  {
    id: 'web1.css-fundamentals',
    courseId: 'web1',
    title: 'CSS Fundamentals',
    description:
      'Selectors, specificity, the cascade, inheritance, the box model, and external stylesheets.',
  },
  {
    id: 'web1.responsive-design',
    courseId: 'web1',
    title: 'Responsive Design',
    description: 'Media queries, viewport thresholds, and flexible multi-column layouts.',
  },
  {
    id: 'web1.css-grid',
    courseId: 'web1',
    title: 'CSS Grid',
    description: 'Grid columns, row and column spanning, auto-placement, and the gap property.',
  },
  {
    id: 'web1.html-forms',
    courseId: 'web1',
    title: 'HTML Forms and Validation',
    description:
      'Form controls, native validation attributes, submission behaviour, and the :valid and :invalid pseudo-classes.',
  },
  {
    id: 'web1.web-accessibility',
    courseId: 'web1',
    title: 'Web Accessibility',
    description:
      'Skip links, screen-reader order, colour contrast, alt text, and automated audit limitations.',
  },
  {
    id: 'web1.js-variables-scope',
    courseId: 'web1',
    title: 'JavaScript Variables and Scope',
    description:
      'const, let, and var declarations, global and local scope, shadowing, and reassignment rules.',
  },
  {
    id: 'web1.js-functions',
    courseId: 'web1',
    title: 'JavaScript Functions',
    description:
      'Parameters, arguments, return statements, nested calls, and function terminology.',
  },
  {
    id: 'web1.dom-manipulation',
    courseId: 'web1',
    title: 'DOM Manipulation',
    description: 'Selecting elements and predicting browser output after text and style updates.',
  },
  {
    id: 'web1.js-events',
    courseId: 'web1',
    title: 'JavaScript Event Handling',
    description: 'Event registration, event types, handlers, and state toggling on click.',
  },
  {
    id: 'web1.json',
    courseId: 'web1',
    title: 'JSON',
    description: 'JSON arrays and objects, indexing, property access, and JSON.stringify output.',
  },
  {
    id: 'web1.fetch-api',
    courseId: 'web1',
    title: 'Fetch API',
    description:
      'Requesting data with fetch, converting responses, promises, and rejected versus HTTP error handling.',
  },
  {
    id: 'web1.web-foundations',
    courseId: 'web1',
    title: 'Web foundations and tools',
    description:
      'How the web delivers a page, hosting with GitHub Pages, and the browser developer tools.',
    drillOnly: true,
  },
  {
    id: 'web1.web-design-ux',
    courseId: 'web1',
    title: 'Web design and UX',
    description:
      'UX and UI, wireframes and prototypes, design systems, heuristic evaluation and usability testing.',
    drillOnly: true,
  },
  {
    id: 'web1.js-dates-regex-timers',
    courseId: 'web1',
    title: 'Dates, regular expressions and timers',
    description: 'The Date object, regular expressions, and setTimeout and setInterval.',
    drillOnly: true,
  },
];

/** Maps a reconstructed or generated exam page number (1-12) to its topics. */
export const WEB1_PAGE_TOPICS: readonly (readonly Web1TopicId[])[] = [
  ['web1.html-fundamentals'],
  ['web1.css-fundamentals'],
  ['web1.responsive-design'],
  ['web1.css-grid'],
  ['web1.html-forms'],
  ['web1.web-accessibility'],
  ['web1.js-variables-scope'],
  ['web1.js-variables-scope'],
  ['web1.js-functions'],
  ['web1.dom-manipulation'],
  ['web1.js-events'],
  ['web1.json', 'web1.fetch-api'],
];
