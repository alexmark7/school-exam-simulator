type AdditionalQuestion = [
  topic: string,
  prompt: string,
  expected: string,
  distractors: [string, string, string],
  explanation: string,
];

export const additionalMockQuestions: Partial<Record<number, AdditionalQuestion[]>> = {
  1: [
    [
      'html-fundamentals',
      'Which markup gives a column header to the data cells beneath it?',
      '<th scope="col">Price</th>',
      ['<td scope="col">Price</td>', '<label>Price</label>', '<th scope="row">Price</th>'],
      'A th cell is a header. scope="col" identifies the cells in its column.',
    ],
    [
      'html-fundamentals',
      'From /courses/web1/index.html, which href links to /courses/assets/guide.pdf without starting at the site root?',
      '../assets/guide.pdf',
      ['./assets/guide.pdf', '../../assets/guide.pdf', 'courses/assets/guide.pdf'],
      'The first .. moves from /courses/web1/ to /courses/. The remaining segments select the PDF.',
    ],
  ],
  2: [
    [
      'css-fundamentals',
      'A box has width: 200px, padding: 12px, border: 2px solid, and box-sizing: border-box. How wide is its content area?',
      '172px',
      ['200px', '224px', '176px'],
      'Both horizontal paddings and both borders are included in the declared 200px. The content has 200 − 24 − 4 = 172px.',
    ],
    [
      'css-fundamentals',
      'These selectors all match the same element. With equal origin, importance and layer, which selector has the highest specificity?',
      '#cart p',
      ['.panel .active p', 'main article p', '[data-open] .active'],
      'An ID beats any number of classes, attributes, and type selectors when comparing specificity.',
    ],
  ],
  4: [
    [
      'css-grid',
      'A grid has three explicit columns. Which declaration places an item across the second and third columns?',
      'grid-column: 2 / 4',
      ['grid-column: 2 / 3', 'grid-column: 1 / 3', 'grid-column: 3 / 4'],
      'The three columns are bounded by lines 1 through 4. Lines 2 and 4 enclose columns 2 and 3.',
    ],
    [
      'css-grid',
      'What does row-gap: 12px add to a CSS grid?',
      '12px between adjacent rows',
      [
        '12px before the first row and after the last',
        '12px between adjacent columns',
        '12px of padding inside every grid item',
      ],
      'A row gap is a gutter between rows. The grid container’s outer spacing is controlled separately.',
    ],
  ],
  5: [
    [
      'html-forms',
      'Two radio buttons in the same form should submit one delivery choice named delivery. How should their name and value attributes be set?',
      'Use the same name and distinct values',
      [
        'Use distinct names and the same value',
        'Use the same id and distinct names',
        'Omit both names and use distinct values',
      ],
      'Radio buttons sharing a name in the same form are a group. The selected radio contributes its value under that name.',
    ],
    [
      'html-forms',
      'A form contains a named, disabled input whose current value is Ada. What does native form submission include for this input?',
      'No entry',
      ['The value Ada', 'An entry with an empty value', 'An entry with the value disabled'],
      'Disabled controls are excluded when the browser constructs the form data.',
    ],
  ],
  6: [
    [
      'web-accessibility',
      'An icon-only button opens the shopping cart. What supplies a usable accessible name for the button?',
      'aria-label="Open cart" on the button',
      [
        'aria-hidden="true" on the button',
        'tabindex="0" on the button',
        'class="open-cart" on the button',
      ],
      'An aria-label gives the button a name assistive technology can announce. Focusability and CSS classes do not supply that name.',
    ],
  ],
  7: [
    [
      'js-variables-scope',
      'Inside a function, var total = 2 is declared inside an if block that runs. What can code after that block, inside the same function, read from total?',
      '2',
      ['undefined', 'A ReferenceError occurs', 'The outer global total is required'],
      'A var declaration is scoped to the function. Once its assignment executes, the value is also readable after the block.',
    ],
  ],
  8: [
    [
      'js-variables-scope',
      'After const cart = { count: 1 }, which line is valid and sets the stored count to 2?',
      'cart.count = 2;',
      ['cart = { count: 2 };', 'const cart = { count: 2 };', 'cart = 2;'],
      'const prevents reassignment of the variable. The ordinary object it refers to still permits changes to its properties.',
    ],
  ],
  9: [
    [
      'js-functions',
      'What does a call to a synchronous, non-generator JavaScript function with a block body return if execution reaches the end without a return statement?',
      'undefined',
      ['null', 'The value of the last expression', 'false'],
      'JavaScript returns undefined when execution reaches the end of an ordinary function without an explicit return value.',
    ],
  ],
  11: [
    [
      'js-events',
      'In a non-passive listener for a cancelable submit event, what prevents the browser’s default form submission without stopping other listeners from running?',
      'event.preventDefault()',
      ['event.stopPropagation()', 'event.stopImmediatePropagation()', 'event.target.blur()'],
      'Preventing the default action and stopping event propagation are separate operations.',
    ],
  ],
  12: [
    [
      'json',
      'Which string is valid JSON for an object with a boolean property named active?',
      '{"active":true}',
      ["{'active':true}", '{active:true}', '{"active":True}'],
      'JSON object keys use double quotes, and the boolean literals are lowercase true and false.',
    ],
    [
      'fetch-api',
      'Which expression reads and parses the JSON response body when response is a Fetch Response?',
      'await response.json()',
      [
        'await JSON.stringify(response)',
        'await JSON.parse(response)',
        'await response.headers.json()',
      ],
      'Response.json() consumes the body asynchronously and parses its JSON text into a JavaScript value.',
    ],
  ],
};
