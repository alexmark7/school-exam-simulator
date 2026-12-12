import type { AnnotationTarget, CodeAnnotationQuestion, Material, Question, QuestionBank, Exam } from '../../domain/types';
import { applyWeb1AnswerKeys } from './answer-key-notes';
import { WEB1_PAGE_TOPICS } from './topics';
import {
  option,
  tile,
  web1Bank,
  web1Categorisation,
  web1CodeCompletion,
  web1Exam,
  web1Grading,
  web1Matching,
  web1Matrix,
  web1Multi,
  web1Page,
  web1Provenance,
  web1Single,
  web1VisualChoice,
  web1VisualCompletion,
} from './question-builders';

/**
 * The reconstructed WEB1 test exam.
 *
 * Twelve pages, forty identifiable questions, in photographed page order with
 * page-local numbering. Wording, option order, shared code, and visual layout
 * geometry follow the consolidated reconstruction and the supplied legacy
 * data. Items whose photographed answer content was cropped or ambiguous are
 * repaired here and flagged with `repaired` provenance; their unrepaired
 * originals are kept separately in `repaired-exam.ts` as the reconstruction
 * archive. Nothing in this file claims uncropped official wording.
 */

const RECONSTRUCTED = 'reconstructed' as const;
const REPAIRED = 'repaired' as const;

/* ------------------------------------------------------------------ *
 * Shared page materials (photographed code shown beside the questions)
 * ------------------------------------------------------------------ */

const p02HtmlMaterial: Material = {
  id: 'web1.p02.mat.html',
  type: 'code',
  language: 'html',
  title: 'Shared HTML',
  content: `<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>WEB1 Exam</title>
    <link href="css/styles.css" type="text/css" rel="stylesheet" />
</head>

<body>
    <header>
        <h1>Awesome Products</h1>
        <nav>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <div id="awesomeProducts" class="content">
            <h2>Products</h2>
            <img src="shoppingBasket.png" alt="Shopping basket image" />
            <p style="color: red;">
                Buy awesome products from our online store! We offer a wide range of high-quality items, including
                electronics, fashion, home goods, and more. Our products are carefully selected to ensure that you get
                the best value for your money. Shop now and enjoy fast shipping and excellent customer service.
            </p>
        </div>

        <div id="mission" class="content">
            <h2>Mission</h2>
            <img src="mission.png" alt="Mission image" />
            <p>
                <!-- Remaining HTML not captured -->
            </p>
        </div>
    </main>
</body>
</html>`,
};

const p02CssMaterial: Material = {
  id: 'web1.p02.mat.css',
  type: 'code',
  language: 'css',
  title: 'css/styles.css',
  content: `div {
    width: 100px;
    padding: 10px;
    border: 5px solid black;
    box-sizing: content-box;
}

p {
    color: blue;
}`,
};

const p04HtmlMaterial: Material = {
  id: 'web1.p04.mat.html',
  type: 'code',
  language: 'html',
  title: 'Shared HTML and CSS',
  content: `<head>
    <meta charset="utf-8">
    <title>WEB1 Exam</title>
    <style>
        .container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }

        .item {
            background-color: lightblue;
            padding: 20px;
            text-align: center;
        }

        .a {
            grid-column: 1 / 3;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="item a">A</div>
        <div class="item b">B</div>
        <div class="item c">C</div>
        <div class="item d">D</div>
    </div>`,
};

const p05HtmlMaterial: Material = {
  id: 'web1.p05.mat.html',
  type: 'code',
  language: 'html',
  title: 'Shared HTML',
  content: `<!-- Beginning of form, fieldset, First Name and Last Name input omitted: not visible -->
    <!-- Last Name input begins above the visible area -->
        id="lastName"
        name="lastName"
        required
        minlength="2"
        maxlength="20">

    <label for="email">Email</label>
    <input
        type="email"
        id="email"
        name="email"
        required>

    <label for="phone">Phone Number</label>
    <input
        type="tel"
        id="phone"
        name="phone"
        pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}"
        required>

    <label for="age">Age</label>
    <input
        type="number"
        id="age"
        name="age"
        min="18"
        max="65">

    <label for="comment">Comment</label>
    <textarea
        id="comment"
        name="comment"
        minlength="10"
        maxlength="100">
    </textarea><!-- Closing tag inferred -->

    <!-- Any intervening content is not visible -->
    <input type="submit" value="Submit">
</fieldset>
</form>`,
};

const p06HtmlMaterial: Material = {
  id: 'web1.p06.mat.html',
  type: 'code',
  language: 'html',
  title: 'Shared HTML',
  content: `<body>
    <a href="#main-content">Skip to main content</a>

    <header>
        <h1>VIA Travel</h1>
    </header>

    <nav>
        <a href="index.html">Home</a>
        <a href="destinations.html">Read more</a>
    </nav>

    <main id="main-content">
        <h2>Paris</h2>

        <img src="paris.jpg">

        <p style="color: #cccccc; background: #ffffff;">
            Visit Paris this summer.
        </p>

        <a href="booking.html">Click here</a>
    </main>

    <!-- Footer opening tag partially visible; footer contents missing -->
</body>`,
};

const p07JsMaterial: Material = {
  id: 'web1.p07.mat.js',
  type: 'code',
  language: 'javascript',
  title: 'Shared JavaScript',
  content: `let message = "Hello";
function greet() {
    let message = "Hi";
    console.log(message);
}

greet();
console.log(message);`,
};

const p09JsMaterial = {
  id: 'web1.p09.mat.js',
  type: 'code',
  language: 'javascript',
  title: 'Shared JavaScript',
  content: `let x = 10;

function calculate(a) {
    let x = a * 2;
    return x;
}

function display(value) {
    return "Result: " + value;
}

let result = display(calculate(5));

console.log(result);
console.log(x);`,
} satisfies Material;

const p10HtmlMaterial: Material = {
  id: 'web1.p10.mat.html',
  type: 'code',
  language: 'html',
  title: 'HTML',
  content: `<h1 id="title">Welcome</h1>

<p id="status">Not started</p>`,
};

const p10JsMaterial: Material = {
  id: 'web1.p10.mat.js',
  type: 'code',
  language: 'javascript',
  title: 'JavaScript',
  content: `let heading = document.getElementById("title");

let status = document.getElementById("status");

heading.textContent = "WEB1 Exam";

status.style.color = "red";

status.textContent = "Ready";`,
};

const p10PreviewMaterial: Material = {
  id: 'web1.p10.mat.preview',
  type: 'browser-preview',
  title: 'Browser window before JavaScript',
  titleDa: 'Browservindue før JavaScript',
  tiles: [
    { id: 'web1.p10.preview.heading', text: 'Welcome', color: 'black', size: 'large' },
    { id: 'web1.p10.preview.paragraph', text: 'Not started', color: 'black', size: 'small' },
  ],
  viewport: { width: 360, height: 160 },
};

const p11HtmlMaterial: Material = {
  id: 'web1.p11.mat.html',
  type: 'code',
  language: 'html',
  title: 'HTML',
  content: `<button id="btn">Change</button>

<p id="message">Ready</p>`,
};

const p11JsMaterial: Material = {
  id: 'web1.p11.mat.js',
  type: 'code',
  language: 'javascript',
  title: 'JavaScript',
  content: `let text = "Ready";

document.getElementById("btn")
    .addEventListener("click", function () {

        if (text === "Ready") {
            text = "Running";
        }
        else {
            text = "Ready";
        }

        document.getElementById("message")
            .textContent = text;
    });`,
};

const p11PreviewMaterial: Material = {
  id: 'web1.p11.mat.preview',
  type: 'browser-preview',
  title: 'Browser window (initial state)',
  titleDa: 'Browservindue (starttilstand)',
  tiles: [
    { id: 'web1.p11.preview.button', text: 'Change', control: 'button' },
    { id: 'web1.p11.preview.message', text: 'Ready' },
  ],
  viewport: { width: 360, height: 160 },
};

const p12JsonMaterial: Material = {
  id: 'web1.p12.mat.json',
  type: 'code',
  language: 'json',
  title: 'products.json',
  content: `[
    {
        "name": "Keyboard",
        "price": 299
    },
    {
        "name": "Mouse",
        "price": 149
    }
]`,
};

const p12JsMaterial: Material = {
  id: 'web1.p12.mat.js',
  type: 'code',
  language: 'javascript',
  title: 'JavaScript',
  content: `fetch("products.json")
    .then(response => response.json())
    .then(data => {
        console.log(data[1].price);
    });`,
};

/* ------------------------------------------------------------------ *
 * Page 1 - HTML Fundamentals
 * ------------------------------------------------------------------ */

const p01: Question[] = [
  web1Categorisation('web1.p01.q01', {
    prompt: 'Classify the following HTML elements as semantic or non-semantic.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Original prompt not captured; reconstructed from visible elements.',
      { confidence: 'inferred' },
    ),
    difficulty: 'introductory',
    tiles: [
      tile('tile-div', '<div>'),
      tile('tile-nav', '<nav>'),
      tile('tile-span', '<span>'),
      tile('tile-main', '<main>'),
      tile('tile-header', '<header>'),
      tile('tile-section', '<section>'),
    ],
    categories: [tile('category-semantic', 'Semantic'), tile('category-non-semantic', 'Non-semantic')],
    grading: web1Grading('categorisation', 1, {
      expected: {
        'tile-div': 'category-non-semantic',
        'tile-nav': 'category-semantic',
        'tile-span': 'category-non-semantic',
        'tile-main': 'category-semantic',
        'tile-header': 'category-semantic',
        'tile-section': 'category-semantic',
      },
    }),
  }),
  web1Matching('web1.p01.q02', {
    prompt: 'Match each HTML <a> element with what happens when it is clicked.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(
      REPAIRED,
      'Email option inferred; malformed attribute pair normalized. The photographed attribute pair shows a "+" between the URL and target and omits a closing quote; the original form is preserved in the archive variant.',
    ),
    difficulty: 'introductory',
    fragments: [
      tile('frag-schedule', 'href="schedule.html"'),
      tile('frag-mailto', 'href="mailto:info@webdevsummit.com"'),
      tile('frag-registration', 'href="#registration"'),
      tile('frag-external', 'href="https://www.webdevsummit.com" target="_blank"'),
    ],
    targets: [
      tile('target-new-tab', 'Opens a new browser tab'),
      tile('target-section', 'Navigates to a section on the same page'),
      tile('target-email', 'Opens the default email application'),
      tile('target-page', 'Navigates to another page on the same website'),
    ],
    oneToOne: true,
    grading: web1Grading('matching', 1, {
      expected: {
        'frag-schedule': 'target-page',
        'frag-mailto': 'target-email',
        'frag-registration': 'target-section',
        'frag-external': 'target-new-tab',
      },
    }),
  }),
  web1Matrix('web1.p01.q03', {
    prompt: 'Classify the following statement as true or false.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    rows: [
      { id: 'row-a', label: 'The URL "schedule.html" is an example of a relative URL.' },
      {
        id: 'row-b',
        label: 'A relative URL must always include the full file path from the server root.',
      },
      { id: 'row-c', label: 'An absolute URL includes the full web address including protocol.' },
      { id: 'row-d', label: 'A relative URL depends on the current page\u2019s location.' },
    ],
    columns: ['true', 'false'],
    grading: web1Grading('per-row', 4, {
      expected: { 'row-a': 'true', 'row-b': 'false', 'row-c': 'true', 'row-d': 'true' },
    }),
  }),
  web1CodeCompletion('web1.p01.q04', {
    prompt:
      'Arrange the HTML tags so that they are nested correctly. The text "Registration closes on 1 October." should be bold, italic, and underlined.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    code: '<p>\n    {{open-1}}{{open-2}}{{open-3}}Registration closes on 1 October.{{close-1}}{{close-2}}{{close-3}}\n</p>',
    slots: [
      { id: 'open-1', placeholder: '___' },
      { id: 'open-2', placeholder: '___' },
      { id: 'open-3', placeholder: '___' },
      { id: 'close-1', placeholder: '___' },
      { id: 'close-2', placeholder: '___' },
      { id: 'close-3', placeholder: '___' },
    ],
    tokens: [
      tile('token-u-open', '<u>'),
      tile('token-pre-close', '</pre>'),
      tile('token-q-close', '</q>'),
      tile('token-q-open', '<q>'),
      tile('token-b-open', '<b>'),
      tile('token-i-open', '<i>'),
      tile('token-b-close', '</b>'),
      tile('token-i-close', '</i>'),
      tile('token-s-close', '</s>'),
      tile('token-pre-open', '<pre>'),
      tile('token-s-open', '<s>'),
      tile('token-u-close', '</u>'),
    ],
    grading: web1Grading('code-slots', 1, {
      expected: {
        'open-1': 'token-b-open',
        'open-2': 'token-i-open',
        'open-3': 'token-u-open',
        'close-1': 'token-u-close',
        'close-2': 'token-i-close',
        'close-3': 'token-b-close',
      },
      acceptedAlternatives: [
        {
          'open-1': 'token-b-open',
          'open-2': 'token-u-open',
          'open-3': 'token-i-open',
          'close-1': 'token-i-close',
          'close-2': 'token-u-close',
          'close-3': 'token-b-close',
        },
        {
          'open-1': 'token-i-open',
          'open-2': 'token-b-open',
          'open-3': 'token-u-open',
          'close-1': 'token-u-close',
          'close-2': 'token-b-close',
          'close-3': 'token-i-close',
        },
        {
          'open-1': 'token-i-open',
          'open-2': 'token-u-open',
          'open-3': 'token-b-open',
          'close-1': 'token-b-close',
          'close-2': 'token-u-close',
          'close-3': 'token-i-close',
        },
        {
          'open-1': 'token-u-open',
          'open-2': 'token-b-open',
          'open-3': 'token-i-open',
          'close-1': 'token-i-close',
          'close-2': 'token-b-close',
          'close-3': 'token-u-close',
        },
        {
          'open-1': 'token-u-open',
          'open-2': 'token-i-open',
          'open-3': 'token-b-open',
          'close-1': 'token-b-close',
          'close-2': 'token-i-close',
          'close-3': 'token-u-close',
        },
      ],
      sourceNote:
        'Any nesting order of the three opening tags is accepted as long as the closing tags appear in the reverse order.',
    }),
  }),
  web1CodeCompletion('web1.p01.q05', {
    prompt:
      'You have to add a table to the website with some information about the schedule. Complete the HTML code below by selecting and drag and drop the correct tags into the empty containers. The completed code should create a 2 \u00d7 2 table where text in the first row is bold and centered.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(
      REPAIRED,
      'Closing row tag added to the cropped tag bank; tags are reusable. The photographed seven-token bank is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    code: '{{slot-01}}\n    {{slot-02}}\n        {{slot-03}}Time{{slot-04}}\n        {{slot-05}}Event{{slot-06}}\n    {{slot-07}}\n    {{slot-08}}\n        {{slot-09}}9:00 AM{{slot-10}}\n        {{slot-11}}Welcome Reception{{slot-12}}\n    {{slot-13}}\n{{slot-14}}',
    slots: [
      { id: 'slot-01', placeholder: '___' },
      { id: 'slot-02', placeholder: '___' },
      { id: 'slot-03', placeholder: '___' },
      { id: 'slot-04', placeholder: '___' },
      { id: 'slot-05', placeholder: '___' },
      { id: 'slot-06', placeholder: '___' },
      { id: 'slot-07', placeholder: '___' },
      { id: 'slot-08', placeholder: '___' },
      { id: 'slot-09', placeholder: '___' },
      { id: 'slot-10', placeholder: '___' },
      { id: 'slot-11', placeholder: '___' },
      { id: 'slot-12', placeholder: '___' },
      { id: 'slot-13', placeholder: '___' },
      { id: 'slot-14', placeholder: '___' },
    ],
    tokens: [
      tile('token-table-close', '</table>'),
      tile('token-td-open', '<td>'),
      tile('token-th-close', '</th>'),
      tile('token-td-close', '</td>'),
      tile('token-tr-open', '<tr>'),
      tile('token-table-open', '<table>'),
      tile('token-th-open', '<th>'),
      tile('token-tr-close', '</tr>'),
    ],
    allowTokenReuse: true,
    grading: web1Grading('code-slots', 1, {
      expected: {
        'slot-01': 'token-table-open',
        'slot-02': 'token-tr-open',
        'slot-03': 'token-th-open',
        'slot-04': 'token-th-close',
        'slot-05': 'token-th-open',
        'slot-06': 'token-th-close',
        'slot-07': 'token-tr-close',
        'slot-08': 'token-tr-open',
        'slot-09': 'token-td-open',
        'slot-10': 'token-td-close',
        'slot-11': 'token-td-open',
        'slot-12': 'token-td-close',
        'slot-13': 'token-tr-close',
        'slot-14': 'token-table-close',
      },
    }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 2 - CSS Fundamentals
 * ------------------------------------------------------------------ */

const p02: Question[] = [
  web1Single('web1.p02.q01', {
    prompt: 'The website is using external CSS. What is the advantage of external CSS?',
    topics: [...WEB1_PAGE_TOPICS[1]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-overrides', 'It overrides all other styles.'),
      option('opt-reusable', 'It can be reused across multiple pages.'),
      option('opt-inside-html', 'It must be written inside HTML.'),
      option('opt-one-element', 'It only affects one element.'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-reusable' }),
  }),
  web1Matching('web1.p02.q02', {
    prompt: 'The website uses different CSS selectors. Match the selector with its specificity level.',
    topics: [...WEB1_PAGE_TOPICS[1]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    fragments: [
      tile('frag-element', 'div'),
      tile('frag-inline', 'style=""'),
      tile('frag-id', '#awesomeProducts'),
      tile('frag-class', '.content'),
    ],
    targets: [
      tile('target-lowest', 'Lowest specificity'),
      tile('target-medium', 'Medium specificity'),
      tile('target-high', 'High specificity'),
      tile('target-highest', 'Highest specificity'),
    ],
    oneToOne: true,
    grading: web1Grading('matching', 1, {
      expected: {
        'frag-element': 'target-lowest',
        'frag-inline': 'target-highest',
        'frag-id': 'target-high',
        'frag-class': 'target-medium',
      },
    }),
  }),
  web1Single('web1.p02.q03', {
    prompt: 'What color will the text inside the <p> elements be?',
    topics: [...WEB1_PAGE_TOPICS[1]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'The photographed answer choices omit "p" after #awesomeProducts; the wording is retained as photographed.',
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-black-black', '#awesomeProducts = black / #mission p = black'),
      option('opt-blue-blue', '#awesomeProducts = blue / #mission p = blue'),
      option('opt-red-red', '#awesomeProducts = red / #mission p = red'),
      option('opt-red-blue', '#awesomeProducts = red / #mission p = blue'),
      option('opt-red-black', '#awesomeProducts = red / #mission p = black'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-red-blue' }),
  }),
  web1Single('web1.p02.q04', {
    prompt: 'What is the total width of the <div> elements?',
    topics: [...WEB1_PAGE_TOPICS[1]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    options: [
      option('opt-100px', '100px'),
      option('opt-120px', '120px'),
      option('opt-130px', '130px'),
      option('opt-150px', '150px'),
      option('opt-window-width', '100% of the browser window width.'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-130px' }),
  }),
  web1Single('web1.p02.q05', {
    prompt: 'Which CSS selector targets only the <h2> tag with the text "Mission"?',
    topics: [...WEB1_PAGE_TOPICS[1]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-class-mission-h2', '.mission h2'),
      option('opt-id-mission-h2', '#mission h2'),
      option('opt-main-h2', 'main h2'),
      option('opt-h2-id-mission', 'h2#mission'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-id-mission-h2' }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 3 - Responsive Design
 * ------------------------------------------------------------------ */

const p03: Question[] = [
  web1Single('web1.p03.q01', {
    prompt: 'How many columns are shown at 400px screen width (see code below)?',
    topics: [...WEB1_PAGE_TOPICS[2]],
    provenance: web1Provenance(
      REPAIRED,
      'Only A and B visible; C added for practice. Other original choices unknown. The photographed option set is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    material: {
      id: 'web1.p03.q01.mat.css',
      type: 'code',
      language: 'css',
      title: 'CSS',
      content: `.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}

@media (max-width: 800px) {
    .container {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 500px) {
    .container {
        grid-template-columns: 1fr;
    }
}`,
    },
    options: [
      option('opt-3-columns', '3'),
      option('opt-2-columns', '2'),
      option('opt-1-column', '1'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-1-column' }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 4 - CSS Grid
 * ------------------------------------------------------------------ */

const cell = (choiceId: string, row: number, column: number, label: string, columnSpan?: number) => ({
  id: `${choiceId}-r${row}c${column}`,
  row,
  column,
  ...(columnSpan === undefined ? {} : { columnSpan }),
  label,
});

const p04: Question[] = [
  web1VisualChoice('web1.p04.q01', {
    prompt: 'How will the items be placed in the grid?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(
      REPAIRED,
      'A and B visible; C reconstructed from the shared CSS and cropped diagram. Other options unknown. The visible option set is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    choices: [
      {
        id: 'choice-a',
        label: 'Layout A',
        layout: [
          cell('choice-a', 0, 0, 'A'),
          cell('choice-a', 0, 1, 'B'),
          cell('choice-a', 1, 0, 'C'),
          cell('choice-a', 1, 1, 'D'),
        ],
      },
      {
        id: 'choice-b',
        label: 'Layout B',
        layout: [
          cell('choice-b', 0, 0, 'A'),
          cell('choice-b', 0, 1, 'A'),
          cell('choice-b', 1, 0, 'B'),
          cell('choice-b', 1, 1, 'C'),
          cell('choice-b', 2, 0, 'D'),
          cell('choice-b', 2, 1, ''),
        ],
      },
      {
        id: 'choice-c',
        label: 'Layout C',
        layout: [
          cell('choice-c', 0, 0, 'A', 2),
          cell('choice-c', 1, 0, 'B'),
          cell('choice-c', 1, 1, 'C'),
          cell('choice-c', 2, 0, 'D'),
          cell('choice-c', 2, 1, ''),
        ],
      },
    ],
    grading: web1Grading('visual-choice', 1, { expected: 'choice-c' }),
  }),
  web1Single('web1.p04.q02', {
    prompt: 'What does the CSS rule ".a { grid-column: 1 / 3; }" do?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-spans-both', 'Spans across both columns in the CSS grid'),
      option('opt-column-1-only', 'Places item in column 1 only'),
      option('opt-start-1-width-3', 'Places the item starting in column 1 with a width of 3 columns'),
      option('opt-creates-column', 'Creates a new column'),
      option('opt-moves-row-3', 'Moves item to row 3'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-spans-both' }),
  }),
  web1VisualChoice('web1.p04.q03', {
    prompt: 'What would the layout look like if the .a rule was removed?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(
      REPAIRED,
      'C only partially visible; D letter and full layout inferred from cropped C/D row and the code. The visible option set is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    choices: [
      {
        id: 'choice-a',
        label: 'Layout A',
        layout: [
          cell('choice-a', 0, 0, 'A'),
          cell('choice-a', 0, 1, ''),
          cell('choice-a', 1, 0, 'B'),
          cell('choice-a', 1, 1, 'C'),
          cell('choice-a', 2, 0, 'D'),
          cell('choice-a', 2, 1, ''),
        ],
      },
      {
        id: 'choice-b',
        label: 'Layout B',
        layout: [
          cell('choice-b', 0, 0, 'A'),
          cell('choice-b', 0, 1, 'B'),
          cell('choice-b', 0, 2, 'C'),
          cell('choice-b', 0, 3, 'D'),
        ],
      },
      {
        id: 'choice-c',
        label: 'Layout C',
        layout: [
          cell('choice-c', 0, 0, 'A', 2),
          cell('choice-c', 1, 0, 'B'),
          cell('choice-c', 1, 1, 'C'),
          cell('choice-c', 2, 0, 'D'),
          cell('choice-c', 2, 1, ''),
        ],
      },
      {
        id: 'choice-d',
        label: 'Layout D',
        layout: [
          cell('choice-d', 0, 0, 'A'),
          cell('choice-d', 0, 1, 'B'),
          cell('choice-d', 1, 0, 'C'),
          cell('choice-d', 1, 1, 'D'),
        ],
      },
    ],
    grading: web1Grading('visual-choice', 1, { expected: 'choice-d' }),
  }),
  web1Single('web1.p04.q04', {
    prompt: 'What is the effect of "gap: 10px" in this layout?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-adds-space', 'Adds space between items'),
      option('opt-increases-size', 'Increases item size'),
      option('opt-adds-margin', 'Adds margin to container'),
      option('opt-positions-differently', 'Positions items differently'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-adds-space' }),
  }),
  web1Single('web1.p04.q05', {
    prompt: 'What happens if a fifth element is added?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(
      REPAIRED,
      'Original A\u2013D have no correct option with the shown .a rule; E added for a valid practice question. The photographed option set is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-new-column', 'It creates a new column'),
      option('opt-overlaps', 'It overlaps existing items'),
      option('opt-disappears', 'It disappears'),
      option('opt-new-row', 'It creates a new row automatically'),
      option(
        'opt-fills-third-row-cell',
        'It fills the empty cell in the existing third row (added for practice)',
      ),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-fills-third-row-cell' }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 5 - HTML Forms and Validation
 * ------------------------------------------------------------------ */

const p05: Question[] = [
  web1Matrix('web1.p05.q01', {
    prompt: 'Classify the statements below as true or false based on the following code.',
    topics: [...WEB1_PAGE_TOPICS[4]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'First Name source is missing; that row is not graded. The First Name field and its constraints are not captured, so the row is excluded from the maximum score.',
    ),
    difficulty: 'intermediate',
    rows: [
      { id: 'row-email-format', label: 'The Email field checks whether the input looks like an email address' },
      { id: 'row-age-above-65', label: 'The Age field accepts values above 65' },
      {
        id: 'row-first-name',
        label: 'The First Name field must contain at least 2 characters',
        graded: false,
        sourceNote:
          'The First Name field and its constraints are missing from the reconstruction; this row is not graded.',
      },
      { id: 'row-comment-single-line', label: 'The Comment field accepts only one line of text' },
    ],
    columns: ['true', 'false'],
    grading: web1Grading('per-row', 3, {
      expected: {
        'row-email-format': 'true',
        'row-age-above-65': 'false',
        'row-comment-single-line': 'false',
      },
    }),
  }),
  web1Multi('web1.p05.q02', {
    prompt:
      'The user fills in all fields correctly and clicks Submit. Which statements are correct? (Multiple responses can be selected)',
    topics: [...WEB1_PAGE_TOPICS[4]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Grading assumes the opening form has no method attribute; it is not captured.',
      { confidence: 'assumed' },
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-name-attribute', 'Each field is sent using its "name" attribute, e.g. "firstName=Ada"'),
      option('opt-address-bar', 'The submitted data is visible in the browser\u2019s address bar'),
      option('opt-default-get', 'With no "method" attribute, the data is sent with GET'),
      option('opt-id-attribute', 'Each field is sent using its "id" attribute'),
      option(
        'opt-fieldset-combined',
        'The <fieldset> tag groups the fields, so they are sent as one combined value',
      ),
    ],
    grading: web1Grading('all', 1, {
      expected: ['opt-name-attribute', 'opt-address-bar', 'opt-default-get'],
    }),
  }),
  web1Multi('web1.p05.q03', {
    prompt:
      'Based on the code above, which text input in the <textarea> field can be submitted? (Select all that apply.)',
    topics: [...WEB1_PAGE_TOPICS[4]],
    provenance: web1Provenance(
      REPAIRED,
      'Original was single-choice; changed to multi-select because the shown textarea is not required and accepts an empty value. The original single-select form is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-hello', '"Hello"'),
      option('opt-web1-exam', '"This is the WEB1 exam"'),
      option('opt-hi', '"Hi"'),
      option('opt-empty', '"" (empty text)'),
    ],
    grading: web1Grading('all', 1, { expected: ['opt-web1-exam', 'opt-empty'] }),
  }),
  web1Single('web1.p05.q04', {
    prompt:
      'Based on the code above, which of the following formats for telephone number would be considered valid?',
    topics: [...WEB1_PAGE_TOPICS[4]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    options: [
      option('opt-abc-12-345', 'ABC-12-345'),
      option('opt-123-45-678', '123-45-678'),
      option('opt-12-345-678', '12-345-678'),
      option('opt-1234-56-78', '1234-56-78'),
      option('opt-12345678', '12345678'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-123-45-678' }),
  }),
  web1Matrix('web1.p05.q05', {
    prompt:
      'We will add the CSS code below to out HTML form. Classify each field value according to whether it will receive a green border (:valid) or a red border (:invalid).',
    topics: [...WEB1_PAGE_TOPICS[4]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Original wording retained, including the "out HTML form" typo visible in the photograph.',
    ),
    difficulty: 'intermediate',
    material: {
      id: 'web1.p05.q05.mat.css',
      type: 'code',
      language: 'css',
      title: 'CSS',
      content: `input:invalid {
    border: 2px solid red;
}

input:valid {
    border: 2px solid green;
}`,
    },
    rows: [
      { id: 'row-a', label: 'A. Age: 16' },
      { id: 'row-b', label: 'B. Email: @via.dk' },
      { id: 'row-c', label: 'C. Age: 64' },
      { id: 'row-d', label: 'D. Email: frontend.dev@example.com' },
      { id: 'row-e', label: 'E. Phone: 33344555' },
      { id: 'row-f', label: 'F. Email: grace.hopper@navy.mil' },
      { id: 'row-g', label: 'G. Phone: 333-44-555' },
      { id: 'row-h', label: 'H. Email: student.via.dk' },
      { id: 'row-i', label: 'I. Age: 18' },
      { id: 'row-j', label: 'J. Phone: 777-88-999' },
    ],
    columns: ['green-border', 'red-border'],
    grading: web1Grading('per-row', 10, {
      expected: {
        'row-a': 'red-border',
        'row-b': 'red-border',
        'row-c': 'green-border',
        'row-d': 'green-border',
        'row-e': 'red-border',
        'row-f': 'green-border',
        'row-g': 'green-border',
        'row-h': 'red-border',
        'row-i': 'green-border',
        'row-j': 'green-border',
      },
    }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 6 - Web Accessibility
 * ------------------------------------------------------------------ */

const p06: Question[] = [
  web1Single('web1.p06.q01', {
    prompt: 'What is the primary purpose of a skip link?',
    topics: [...WEB1_PAGE_TOPICS[5]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-validate-forms', 'Validate forms'),
      option('opt-change-text-size', 'Change text size'),
      option('opt-open-new-tab', 'Open a new browser tab'),
      option('opt-jump-to-content', 'Jump directly to important content'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-jump-to-content' }),
  }),
  web1Matrix('web1.p06.q02', {
    prompt: 'Classify the following statement as true or false.',
    topics: [...WEB1_PAGE_TOPICS[5]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Original wording retained, including the "blind user" wording visible in the photograph.',
    ),
    difficulty: 'introductory',
    rows: [
      { id: 'row-only-blind', label: 'Accessibility is only relevant for blind user' },
      { id: 'row-source-order', label: 'Screen readers read content based on the HTML source order' },
      { id: 'row-contrast', label: 'Good color contrast improves readability' },
      { id: 'row-removing-css', label: 'Removing CSS can help evaluate accessibility' },
    ],
    columns: ['true', 'false'],
    grading: web1Grading('per-row', 4, {
      expected: {
        'row-only-blind': 'false',
        'row-source-order': 'true',
        'row-contrast': 'true',
        'row-removing-css': 'true',
      },
    }),
  }),
  web1Multi('web1.p06.q03', {
    prompt:
      'Based on th code snippet above, which issues would Lighthouse likely report under Accessibility? Multiple answers options may be correct.',
    topics: [...WEB1_PAGE_TOPICS[5]],
    provenance: web1Provenance(
      REPAIRED,
      'Uses the likely intended accessibility answer; generic link text may be reported under SEO depending on Lighthouse version. Original wording retained, including the "th code" typo.',
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-poor-contrast', 'Poor color contrast'),
      option('opt-generic-link-text', 'Generic link text ("Click here")'),
      option('opt-relative-url', 'Link uses a relative URL'),
      option('opt-p-element', 'The text is placed inside a <p> element'),
      option('opt-one-image', 'The page contains only one image'),
      option('opt-missing-alt', 'Missing alt text'),
    ],
    grading: web1Grading('all', 1, {
      expected: ['opt-poor-contrast', 'opt-generic-link-text', 'opt-missing-alt'],
    }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 7 - JavaScript Variable Scope
 * ------------------------------------------------------------------ */

const p07: Question[] = [
  web1Single('web1.p07.q01', {
    prompt: 'What is printed first?',
    topics: [...WEB1_PAGE_TOPICS[6]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-error', 'Error'),
      option('opt-undefined', 'undefined'),
      option('opt-hello', 'Hello'),
      option('opt-hi', 'Hi'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-hi' }),
  }),
  web1Matrix('web1.p07.q02', {
    prompt: 'Classify the following statement as true or false.',
    topics: [...WEB1_PAGE_TOPICS[6]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    rows: [
      { id: 'row-global-changed', label: 'A. The global variable is changed by the function' },
      { id: 'row-local-scope', label: 'B. The variable inside greet() has local scope' },
      { id: 'row-two-variables', label: 'C. Two different variables named message exist' },
    ],
    columns: ['true', 'false'],
    grading: web1Grading('per-row', 3, {
      expected: {
        'row-global-changed': 'false',
        'row-local-scope': 'true',
        'row-two-variables': 'true',
      },
    }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 8 - JavaScript Variable Declarations
 * ------------------------------------------------------------------ */

const p08: Question[] = [
  web1Matching('web1.p08.q01', {
    prompt: 'Classify each statement according to whether it applies to const, let, or var. (Answer options can be reused.)',
    topics: [...WEB1_PAGE_TOPICS[7]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'The photographed reusable-options remark is merged into the prompt wording.',
    ),
    difficulty: 'intermediate',
    fragments: [
      tile('frag-cannot-reassign', 'Cannot be reassigned after initialization'),
      tile('frag-function-scope', 'Has function scope rather than block scope'),
      tile('frag-reassignable-block', 'Can be reassigned, but is block-scoped'),
    ],
    targets: [tile('target-const', 'const'), tile('target-var', 'var'), tile('target-let', 'let')],
    allowReuse: true,
    grading: web1Grading('matching', 1, {
      expected: {
        'frag-cannot-reassign': 'target-const',
        'frag-function-scope': 'target-var',
        'frag-reassignable-block': 'target-let',
      },
    }),
  }),
  web1Single('web1.p08.q02', {
    prompt: 'What is printed by the following code?',
    topics: [...WEB1_PAGE_TOPICS[7]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    material: {
      id: 'web1.p08.q02.mat.js',
      type: 'code',
      language: 'javascript',
      title: 'JavaScript',
      content: 'const age = 20;\nage = 21;\n\nconsole.log(age);',
    },
    options: [
      option('opt-21', '21'),
      option('opt-20', '20'),
      option('opt-error', 'An error'),
      option('opt-undefined', 'undefined'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-error' }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 9 - JavaScript Functions
 * ------------------------------------------------------------------ */

const p09: Question[] = [
  web1Single('web1.p09.q01', {
    prompt: 'What is printed by the first console.log()?',
    topics: [...WEB1_PAGE_TOPICS[8]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    options: [
      option('opt-result-10', 'Result: 10'),
      option('opt-20', '20'),
      option('opt-result-5', 'Result: 5'),
      option('opt-10', '10'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-result-10' }),
  }),
  web1Single('web1.p09.q02', {
    prompt: 'What is printed by the second console.log()?',
    topics: [...WEB1_PAGE_TOPICS[8]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    options: [
      option('opt-5', '5'),
      option('opt-10', '10'),
      option('opt-undefined', 'undefined'),
      option('opt-20', '20'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-10' }),
  }),
  web1Matching('web1.p09.q03', {
    prompt: 'Match each code fragment with its role.',
    topics: [...WEB1_PAGE_TOPICS[8]],
    provenance: web1Provenance(
      REPAIRED,
      'The photographed question is an unlabeled pointer diagram over the shared code; it is converted to a matching table in the reconstruction\u2019s top-to-bottom pointer order.',
    ),
    difficulty: 'intermediate',
    fragments: [
      tile('frag-calculate-name', 'calculate (in function calculate(a))'),
      tile('frag-return-x', 'return x;'),
      tile('frag-parameter-value', 'value (in function display(value))'),
      tile('frag-function-call', 'calculate(5) (inside display(...))'),
      tile('frag-argument-5', '5 (in calculate(5))'),
    ],
    targets: [
      tile('target-return-statement', 'Return statement'),
      tile('target-function-call', 'Function call'),
      tile('target-argument', 'Argument'),
      tile('target-parameter', 'Parameter'),
      tile('target-function-name', 'Function name'),
    ],
    oneToOne: true,
    grading: web1Grading('matching', 1, {
      expected: {
        'frag-calculate-name': 'target-function-name',
        'frag-return-x': 'target-return-statement',
        'frag-parameter-value': 'target-parameter',
        'frag-function-call': 'target-function-call',
        'frag-argument-5': 'target-argument',
      },
    }),
  }),
];

const originalFunctionRolesId = 'web1.p09.q03';
const functionRolesCode = p09JsMaterial.content;

function functionRoleTarget(id: string, context: string, label: string, anchor = label): AnnotationTarget {
  const contextStart = functionRolesCode.indexOf(context);
  const anchorStart = context.lastIndexOf(anchor);
  if (contextStart < 0 || anchorStart < 0) throw new Error(`Missing WEB1 function-role anchor: ${id}`);
  const start = contextStart + anchorStart;
  return { id, label, start, end: start + anchor.length };
}

// Keep the v1 matching record intact for existing drafts and results.
const functionRolesWithPointers: CodeAnnotationQuestion = {
  id: 'web1.p09.q03.v2',
  courseId: 'web1',
  type: 'code-annotation',
  prompt: 'Match each marked part of the code with its role.',
  promptDa: 'Match hver markeret del af koden med dens rolle.',
  topics: [...WEB1_PAGE_TOPICS[8]],
  provenance: web1Provenance(REPAIRED, 'Restores the five pointers shown on the photographed JavaScript Functions page.'),
  difficulty: 'intermediate',
  code: functionRolesCode,
  language: p09JsMaterial.language,
  targets: [
    functionRoleTarget('frag-calculate-name', 'function calculate(a)', 'calculate'),
    functionRoleTarget('frag-return-x', 'return x;', 'return x;'),
    functionRoleTarget('frag-parameter-value', 'function display(value)', 'value'),
    functionRoleTarget('frag-function-call', 'display(calculate(5))', 'calculate(5)', 'calculate'),
    functionRoleTarget('frag-argument-5', 'calculate(5)', '5'),
  ],
  annotations: [
    { id: 'target-return-statement', label: 'Return statement', labelDa: 'Return-sætning' },
    { id: 'target-function-call', label: 'Function call', labelDa: 'Funktionskald' },
    { id: 'target-argument', label: 'Argument', labelDa: 'Argument' },
    { id: 'target-parameter', label: 'Parameter', labelDa: 'Parameter' },
    { id: 'target-function-name', label: 'Function name', labelDa: 'Funktionsnavn' },
  ],
  grading: web1Grading('annotation', 1, {
    expected: {
      'frag-calculate-name': 'target-function-name',
      'frag-return-x': 'target-return-statement',
      'frag-parameter-value': 'target-parameter',
      'frag-function-call': 'target-function-call',
      'frag-argument-5': 'target-argument',
    },
  }),
  explanation: 'The declaration names the function `calculate`. `return x;` sends back its local value. `value` is the parameter in the `display` declaration. `calculate(5)` calls `calculate`, and `5` is the argument passed to it.',
  explanationDa: 'Deklarationen giver funktionen navnet `calculate`. `return x;` sender den lokale værdi tilbage. `value` er parameteren i deklarationen af `display`. `calculate(5)` kalder `calculate`, og `5` er argumentet, der sendes ind.',
};

/* ------------------------------------------------------------------ *
 * Page 10 - DOM Manipulation
 * ------------------------------------------------------------------ */

const browserTile = (id: string, letter: string, text: string, color: string, size: string) =>
  tile(id, letter, { text, color, size });

const p10: Question[] = [
  web1VisualCompletion('web1.p10.q01', {
    prompt: 'How will the output in the browser window look after executing the JavaScript?',
    topics: [...WEB1_PAGE_TOPICS[9]],
    provenance: web1Provenance(
      REPAIRED,
      'The original drag-and-drop tiles are unlettered; stable letters and text/colour/size metadata are added for practice and font sizes are relative rather than the photographed pixels. The unlettered tile set is preserved in the archive variant.',
    ),
    difficulty: 'intermediate',
    tiles: [
      browserTile('tile-a', 'A', 'Welcome', 'red', 'large'),
      browserTile('tile-b', 'B', 'WEB1 Exam', 'black', 'large'),
      browserTile('tile-c', 'C', 'Ready', 'red', 'small'),
      browserTile('tile-d', 'D', 'Not started', 'red', 'small'),
      browserTile('tile-e', 'E', 'Ready', 'black', 'small'),
      browserTile('tile-f', 'F', 'Not started', 'black', 'small'),
      browserTile('tile-g', 'G', 'WEB1 Exam', 'red', 'large'),
      browserTile('tile-h', 'H', 'Welcome', 'black', 'large'),
    ],
    cells: [
      {
        id: 'cell-heading',
        row: 0,
        column: 0,
        label: 'Heading',
        labelDa: 'Overskrift',
      },
      {
        id: 'cell-paragraph',
        row: 1,
        column: 0,
        label: 'Paragraph',
        labelDa: 'Afsnit',
      },
    ],
    grading: web1Grading('visual-completion', 2, {
      expected: { 'cell-heading': 'tile-b', 'cell-paragraph': 'tile-c' },
    }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 11 - JavaScript Event Handling
 * ------------------------------------------------------------------ */

const p11: Question[] = [
  web1Single('web1.p11.q01', {
    prompt: 'What is displayed after the first click?',
    topics: [...WEB1_PAGE_TOPICS[10]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-ready', 'Ready'),
      option('opt-running', 'Running'),
      option('opt-text', 'text'),
      option('opt-empty', 'Nothing (the <p> element is empty)'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-running' }),
  }),
  web1Single('web1.p11.q02', {
    prompt: 'What is shown after the 4th click?',
    topics: [...WEB1_PAGE_TOPICS[10]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    options: [
      option('opt-ready', 'Ready'),
      option('opt-running', 'Running'),
      option('opt-text', 'text'),
      option('opt-empty', 'Nothing (the <p> element is empty)'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-ready' }),
  }),
  web1Matching('web1.p11.q03', {
    prompt: 'Match each code fragment with its role.',
    topics: [...WEB1_PAGE_TOPICS[10]],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    fragments: [
      tile('frag-anonymous-function', 'function () {}'),
      tile('frag-registration', 'addEventListener()'),
      tile('frag-click-type', '"click"'),
      tile('frag-content-update', 'document.getElementById("message").textContent'),
    ],
    targets: [
      tile('target-event-type', 'Event type'),
      tile('target-registers-listener', 'Registers an event listener'),
      tile('target-event-handler', 'Event handler'),
      tile('target-updates-content', 'Updates content on the page'),
    ],
    oneToOne: true,
    grading: web1Grading('matching', 1, {
      expected: {
        'frag-anonymous-function': 'target-event-handler',
        'frag-registration': 'target-registers-listener',
        'frag-click-type': 'target-event-type',
        'frag-content-update': 'target-updates-content',
      },
    }),
  }),
];

/* ------------------------------------------------------------------ *
 * Page 12 - JSON and Fetch API
 * ------------------------------------------------------------------ */

const p12: Question[] = [
  web1Single('web1.p12.q01', {
    prompt: 'How many objects are stored in the JSON array?',
    topics: ['web1.json'],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [option('opt-0', '0'), option('opt-1', '1'), option('opt-2', '2'), option('opt-4', '4')],
    grading: web1Grading('exact', 1, { expected: 'opt-2' }),
  }),
  web1Single('web1.p12.q02', {
    prompt: 'What value does data[1].name return?',
    topics: ['web1.json'],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'introductory',
    options: [
      option('opt-keyboard', 'Keyboard'),
      option('opt-mouse', 'Mouse'),
      option('opt-299', '299'),
      option('opt-149', '149'),
      option('opt-undefined', 'undefined'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-mouse' }),
  }),
  web1Single('web1.p12.q03', {
    prompt: 'What does this code print?',
    topics: ['web1.json'],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'The photographed option B shows outer single quotes around the JSON.stringify output; console.log itself does not display quotes around the string. The photographed option wording is preserved.',
    ),
    difficulty: 'intermediate',
    material: {
      id: 'web1.p12.q03.mat.js',
      type: 'code',
      language: 'javascript',
      title: 'JavaScript',
      content: 'console.log(JSON.stringify(data));',
    },
    options: [
      option('opt-space-separated', '299 149'),
      option('opt-json-string', '\'[{"name":"Keyboard","price":299},{"name":"Mouse","price":149}]\''),
      option('opt-key-value-lines', 'Keyboard: 299\nMouse: 149'),
      option('opt-names-only', 'Keyboard Mouse'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-json-string' }),
  }),
  web1Matching('web1.p12.q04', {
    prompt: 'Match each code fragment with its purpose (from the JavaScript code).',
    topics: ['web1.json', 'web1.fetch-api'],
    provenance: web1Provenance(RECONSTRUCTED),
    difficulty: 'intermediate',
    fragments: [
      tile('frag-fetch-call', 'fetch("products.json")'),
      tile('frag-response-json', 'response.json()'),
      tile('frag-data-index', 'data[1]'),
      tile('frag-data-name', 'data[1].name'),
    ],
    targets: [
      tile('target-access-name', 'Accesses the product name'),
      tile('target-convert-response', 'Converts the response to JavaScript object'),
      tile('target-request-json', 'Requests the JSON file'),
      tile('target-second-object', 'Accesses the second object in the array'),
    ],
    oneToOne: true,
    grading: web1Grading('matching', 1, {
      expected: {
        'frag-fetch-call': 'target-request-json',
        'frag-response-json': 'target-convert-response',
        'frag-data-index': 'target-second-object',
        'frag-data-name': 'target-access-name',
      },
    }),
  }),
  web1Single('web1.p12.q05', {
    prompt:
      'You want to display "Error loading data" in the console log if products.json cannot be loaded. Which code should be added?',
    topics: ['web1.fetch-api'],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'As intended for a rejected promise; HTTP error statuses require an explicit response.ok check.',
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-then-error', '.then(error => {\n    console.log("Error loading data");\n})'),
      option('opt-finally-error', '.finally(error => {\n    console.log("Error loading data");\n});'),
      option('opt-error-method', '.error(error => {\n    console.log("Error loading data");\n})'),
      option('opt-catch-error', '.catch(error => {\n    console.log("Error loading data");\n})'),
    ],
    grading: web1Grading('exact', 1, { expected: 'opt-catch-error' }),
  }),
];

/* ------------------------------------------------------------------ *
 * Assembly
 * ------------------------------------------------------------------ */

/** The 40 canonical reconstructed questions, in photographed page order. */
export const web1ReconstructedQuestions: Question[] = applyWeb1AnswerKeys([
  ...p01,
  ...p02,
  ...p03,
  ...p04,
  ...p05,
  ...p06,
  ...p07,
  ...p08,
  ...p09,
  ...p10,
  ...p11,
  ...p12,
]);

/** Question IDs per page for new attempts, in the photographed order. */
export const WEB1_RECONSTRUCTED_PAGE_QUESTION_IDS: string[][] = [
  p01.map((question) => question.id),
  p02.map((question) => question.id),
  p03.map((question) => question.id),
  p04.map((question) => question.id),
  p05.map((question) => question.id),
  p06.map((question) => question.id),
  p07.map((question) => question.id),
  p08.map((question) => question.id),
  p09.map(({ id }) => id === originalFunctionRolesId ? functionRolesWithPointers.id : id),
  p10.map((question) => question.id),
  p11.map((question) => question.id),
  p12.map((question) => question.id),
];

const WEB1_PAGE_TITLES: string[] = [
  'HTML Fundamentals',
  'CSS Fundamentals',
  'Responsive Design',
  'CSS Grid',
  'HTML Forms and Validation',
  'Web Accessibility',
  'JavaScript Variable Scope',
  'JavaScript Variable Declarations',
  'JavaScript Functions',
  'DOM Manipulation',
  'JavaScript Event Handling',
  'JSON and Fetch API',
];

/** Shared materials per page. Pages without a code block keep their materials on the questions. */
const WEB1_PAGE_MATERIALS: Material[][] = [
  [],
  [p02HtmlMaterial, p02CssMaterial],
  [],
  [p04HtmlMaterial],
  [p05HtmlMaterial],
  [p06HtmlMaterial],
  [p07JsMaterial],
  [],
  [p09JsMaterial],
  [p10HtmlMaterial, p10JsMaterial, p10PreviewMaterial],
  [p11HtmlMaterial, p11JsMaterial, p11PreviewMaterial],
  [p12JsonMaterial, p12JsMaterial],
];

export const web1ReconstructedBank: QuestionBank = web1Bank(
  'web1-reconstructed-v1',
  [...web1ReconstructedQuestions, functionRolesWithPointers],
);

const reconstructedDefinition = web1Exam(
  'web1.reconstructed.exam',
  'web1.reconstructed.blueprint',
  'WEB1 reconstructed test exam',
  WEB1_PAGE_TITLES.map((title, index) =>
    web1Page(
      `web1.reconstructed.page-${String(index + 1).padStart(2, '0')}`,
      title,
      WEB1_RECONSTRUCTED_PAGE_QUESTION_IDS[index],
      WEB1_PAGE_MATERIALS[index],
    ),
  ),
);

export const web1ReconstructedExam: Exam = { ...reconstructedDefinition, version: 2 };
