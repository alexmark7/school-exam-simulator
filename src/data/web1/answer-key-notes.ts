import type { Question } from '../../domain/types';

/**
 * Provisional answer-key notes for the reconstructed WEB1 exam. The
 * consolidated reconstruction ships without an answer key; these notes are the
 * reviewed provisional keys and their educational rationale. They are stored
 * separately from the transcribed question payloads.
 */
export interface Web1AnswerKeyNote {
  /** Clarifies the displayed prompt while retaining the transcribed source. */
  prompt?: string;
  /** Learner-facing explanation shown in review mode after submission. */
  explanation: string;
  /** Why the provisional key is defensible from the visible source. */
  basis?: string;
  /** Recorded uncertainty for gap items. */
  unresolved?: string;
}

export const WEB1_ANSWER_KEY_NOTES: Readonly<Record<string, Web1AnswerKeyNote>> = {
  'web1.p01.q01': {
    explanation:
      '<nav>, <main>, <header>, and <section> describe the meaning of their content, so they are semantic. <div> and <span> are generic containers without meaning, so they are non-semantic.',
    basis: 'Elements and the two categories are fully visible; only the prompt wording was cropped.',
  },
  'web1.p01.q02': {
    explanation:
      'schedule.html is a relative URL to another page on the same website. A mailto: link opens the default email application. href="#registration" jumps to the element with that id on the same page. An absolute https: URL with target="_blank" opens a new browser tab.',
    basis: 'The mailto description was cropped; the normalized wording is recorded in the question provenance.',
  },
  'web1.p01.q03': {
    prompt: 'For links to web pages over HTTP or HTTPS, classify each statement as true or false.',
    explanation:
      '`schedule.html` is a relative URL. The browser resolves it against the document’s base URL, which defaults to the current page’s URL. A relative reference can be a filename or a path starting at the site root. An absolute web URL supplies its own scheme, such as `https:`, and host.',
  },
  'web1.p01.q04': {
    explanation:
      'The three opening tags may be nested in any order, but the closing tags must appear in the reverse order so each element closes before the elements that contain it. All six opening permutations are accepted.',
    basis: 'The tag bank and the bold/italic/underline requirement are fully visible.',
  },
  'web1.p01.q05': {
    prompt:
      'You have to add a table to the website with some information about the schedule. Complete the HTML code below by selecting and dragging the correct tags into the empty containers. The completed code should create a 2 × 2 table where text in the first row is bold and centered.',
    explanation:
      'A table opens with <table>, each row with <tr>, and each cell with <td>. Header cells use <th>, which renders bold and centered, matching the first row of the 2 × 2 schedule. Closing tags mirror the opening order, and the reused row, header, and data tags require token reuse.',
    basis: 'The tag bank was cropped and omitted the closing row tag; the repaired variant adds </tr>.',
  },
  'web1.p02.q01': {
    explanation:
      'External CSS lives in its own file and can be linked from every page of a site, so one stylesheet is reused across multiple pages. It does not override other styles by itself, it is not written inside the HTML, and it can target more than one element.',
  },
  'web1.p02.q02': {
    explanation:
      'Specificity rises from the element selector (div) through the class selector (.content) to the id selector (#awesomeProducts). The style attribute is not a selector; inline declarations take precedence over same-importance stylesheet rules, which this question orders as the highest level.',
  },
  'web1.p02.q03': {
    explanation:
      'The paragraph inside #awesomeProducts carries the inline style color: red, and inline styles beat the p { color: blue } stylesheet rule. The paragraph inside #mission has no inline style, so the stylesheet rule applies and the text is blue.',
  },
  'web1.p02.q04': {
    explanation:
      'With `box-sizing: content-box`, the total is 130px: 100px of content, 10px of padding on each side, and a 5px border on each side.',
  },
  'web1.p02.q05': {
    explanation:
      '#mission h2 selects h2 elements inside the element with id="mission", which is exactly the "Mission" heading. .mission h2 needs a class, main h2 also matches the Products heading, and h2#mission would require the id on the h2 itself.',
  },
  'web1.p03.q01': {
    explanation:
      'At 400px both media queries match, and because they have equal specificity the last matching rule wins, so the 500px rule applies and the container shows a single column.',
    basis: 'Only options A (3) and B (2) were visible; option C (1) was added for practice.',
  },
  'web1.p04.q01': {
    explanation:
      'Item A spans grid-column 1 / 3, filling the whole first row across the two columns. Auto-placement then puts B and C in the second row and D in the third row, leaving the second cell of the third row empty.',
    basis: 'Layouts A and B are visible; the correct layout C was reconstructed from the shared CSS.',
  },
  'web1.p04.q02': {
    explanation:
      'grid-column: 1 / 3 makes the item start in column line 1 and end at column line 3, so it spans both columns of the two-column grid.',
  },
  'web1.p04.q03': {
    explanation:
      'Without the .a rule every item is one cell wide, so auto-placement simply fills the two columns in order: A and B in the first row and C and D in the second row.',
    basis: 'Layouts A and B are visible; the correct layout D was inferred from the code and the cropped fragments.',
  },
  'web1.p04.q04': {
    explanation:
      '`gap` sets the spacing between tracks. In this fixed-width grid, the two `1fr` columns share the space left after the gap, so each column becomes narrower.',
  },
  'web1.p04.q05': {
    explanation:
      'With A spanning the first row, B and C fill the second row and D takes the first cell of the third row. A fifth item therefore fills the remaining empty cell of that existing third row.',
    basis: 'The original visible options do not contain this answer; option E was added for a valid practice question.',
  },
  'web1.p05.q01': {
    prompt:
      'Classify the statements below as true or false based on the following code. Leave any statement about a field that the code does not show unanswered.',
    explanation:
      'The email input has type="email", so the browser checks the format. The age input has max="65", so it rejects values above 65. A textarea accepts multiple lines of text, so the comment statement is false.',
    unresolved:
      'The First Name field and its constraints are not captured, so that row is not graded and does not count toward the maximum score.',
  },
  'web1.p05.q02': {
    explanation:
      'Form fields are submitted as name/value pairs, the pair list is appended to the URL for a GET submission, and a form without a method attribute defaults to GET. The id attribute and fieldset grouping do not change what is sent.',
    basis: 'The opening form attributes are not captured; the GET default is an explicit assumption recorded in the provenance.',
  },
  'web1.p05.q03': {
    prompt:
      'Based on the code above, which of the following texts can be submitted in the `<textarea>` field? (Select all that apply.)',
    explanation:
      'The `<textarea>` has `minlength="10"` and omits `required`, so the empty value and “This is the WEB1 exam” (21 characters) both pass. “Hello” and “Hi” are shorter than 10 characters.',
    basis: 'The photographed question was single-select; the repaired variant accepts both defensible answers.',
  },
  'web1.p05.q04': {
    explanation:
      'The pattern [0-9]{3}-[0-9]{2}-[0-9]{3} requires exactly three digits, two digits, and three digits separated by hyphens, which only "123-45-678" satisfies.',
  },
  'web1.p05.q05': {
    explanation:
      ':invalid fields get the red border and :valid fields the green border. Age 16 is under min="18" and age 64 and 18 are within 18-65. "@via.dk" and "student.via.dk" are not valid email addresses. Phones must match the 3-2-3 digit pattern, so 33344555 is invalid while 333-44-555 and 777-88-999 are valid.',
  },
  'web1.p06.q01': {
    explanation:
      'A skip link is the first focusable link on the page and jumps keyboard and screen-reader users straight past the repeated navigation to the main content.',
  },
  'web1.p06.q02': {
    prompt: 'Classify each of the following statements as true or false.',
    explanation:
      'Accessibility helps users with visual, motor, cognitive, and hearing needs, not only blind users. Screen readers follow the HTML source order, good contrast improves readability, and removing CSS is a quick way to check that content order and structure still make sense.',
  },
  'web1.p06.q03': {
    prompt: 'Which accessibility issues would you find by running Lighthouse and checking the link text manually? Select all that apply.',
    explanation:
      'Lighthouse can flag low contrast for `#cccccc` on white and the missing `alt` attribute on `paris.jpg`. A manual check also finds that “Click here” does not describe the link destination. Lighthouse lists its descriptive-link-text check under SEO.',
    basis:
      'The prompt combines Lighthouse checks with a manual check for descriptive link text.',
  },
  'web1.p07.q01': {
    explanation:
      'greet() declares its own local message, so the first console.log inside the function prints "Hi" while the outer message still holds "Hello".',
  },
  'web1.p07.q02': {
    prompt: 'Classify each of the following statements as true or false.',
    explanation:
      'The function only assigns to its own local message, so the global variable is unchanged (false). The variable inside greet() has local scope (true), and two different variables named message exist (true).',
  },
  'web1.p08.q01': {
    explanation:
      'const cannot be reassigned after initialization, var has function scope rather than block scope, and let can be reassigned while staying block-scoped.',
  },
  'web1.p08.q02': {
    explanation:
      'Assigning to a const variable throws a TypeError at runtime, so the console.log line never runs and the program stops with an error.',
  },
  'web1.p09.q01': {
    explanation:
      'calculate(5) returns 10, display(10) returns "Result: 10", and that string is what the first console.log prints.',
  },
  'web1.p09.q02': {
    explanation:
      'calculate only assigns to its own local x, so the global x keeps its original value 10 at the second console.log.',
  },
  'web1.p09.q03': {
    explanation:
      'calculate is the function name, return x; is the return statement, value is the parameter, calculate(5) inside display(...) is the function call, and the 5 passed in is the argument.',
    basis: 'The photographed question was a pointer diagram over the shared code; it is converted to a matching table.',
  },
  'web1.p10.q01': {
    explanation:
      'The script sets the heading text to "WEB1 Exam" without touching its colour, so the heading shows "WEB1 Exam" in black at heading size. It sets the paragraph text to "Ready" and its colour to red, so the paragraph shows "Ready" in red at paragraph size.',
  },
  'web1.p11.q01': {
    explanation:
      'The click handler runs once: text is "Ready", so it becomes "Running", and the handler writes "Running" into the paragraph.',
  },
  'web1.p11.q02': {
    explanation:
      'The handler toggles the text on every click: Running, Ready, Running, Ready. After the fourth click the paragraph shows "Ready" again.',
  },
  'web1.p11.q03': {
    explanation:
      'function () {} is the event handler, addEventListener() registers the event listener, "click" is the event type, and updating .textContent changes the content on the page.',
  },
  'web1.p12.q01': {
    explanation: 'The JSON array holds two objects, one for the keyboard and one for the mouse.',
  },
  'web1.p12.q02': {
    explanation:
      'Array indexes start at 0, so data[1] is the second object, the mouse, and .name reads its "name" property, "Mouse".',
  },
  'web1.p12.q03': {
    prompt: 'Which choice represents the value printed by this code? Outer single quotes in a choice denote a string; the console does not print those quotes.',
    explanation:
      'JSON.stringify returns the array as one JSON text string, which is what console.log prints. The photographed option shows outer single quotes around the string; the console itself does not display them.',
    basis: 'The outer-quote ambiguity of the photographed option is preserved in the question provenance.',
  },
  'web1.p12.q04': {
    explanation:
      'fetch("products.json") requests the JSON file, response.json() converts the response to JavaScript objects, data[1] accesses the second object in the array, and data[1].name accesses that product name.',
  },
  'web1.p12.q05': {
    prompt: 'Which code logs “Error loading data” if the `fetch("products.json")` promise is rejected?',
    explanation:
      'A .catch handler runs when the fetch promise is rejected, for example when the network request fails. Note that an HTTP error status such as 404 does not reject the promise; HTTP-level failures need an explicit response.ok check in a .then handler.',
    basis: 'The visible options cover rejected-promise handling only; the response.ok caveat is recorded with the key.',
  },
};

/** Attach reviewed explanations and any approved prompt clarifications. */
export function applyWeb1AnswerKeys(questions: Question[]): Question[] {
  return questions.map((question) => {
    const note = WEB1_ANSWER_KEY_NOTES[question.id];
    if (!note) return question;
    return { ...question, prompt: note.prompt ?? question.prompt, explanation: note.explanation };
  });
}
