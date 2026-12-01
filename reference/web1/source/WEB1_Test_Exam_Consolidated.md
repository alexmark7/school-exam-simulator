# WEB1 Test Exam - Consolidated Reconstruction

Based on 51 photographs across three batches, covering all 12 WISEflow pages and 40 identifiable questions. English question wording and original answer order are retained where visible. Page-local question numbering is preserved; single-question pages 3 and 10 are numbered provisionally. Topic headings, table layouts and ASCII diagrams are added for usability. Existing answer selections have been removed. No answer key is included.

This is a reconstruction, not an official exam copy. Bracketed notes identify missing or inferred material. The remaining gaps are listed at the end.

# Page 1 - HTML Fundamentals

## Question 1 - Semantic and non-semantic HTML

[Original prompt not visible. Reconstructed task:] Classify the following HTML elements as semantic or non-semantic.

Available elements (order reset to avoid reproducing selections):

- `<div>`
- `<nav>`
- `<span>`
- `<main>`
- `<header>`
- `<section>`

Categories: Semantic / Non-semantic.

## Question 2 - HTML links

Match each HTML `<a>` element with what happens when it is clicked.

| HTML attributes | Match |
| --- | --- |
| `href="schedule.html"` | |
| `href="mailto:info@webdevsummit.com"` | |
| `href="#registration"` | |
| `href="https://www.webdevsummit.com" target="_blank"` | |

Available descriptions (order reset):

- Opens a new browser tab
- Navigates to a section on the same page
- [Inferred missing description: Opens the default email application]
- Navigates to another page on the same website

[The last attribute pair is normalized to valid HTML; the original screen displays a `+` between the URL and target and appears to omit a closing quote after the URL. The exact mailto description is cropped.]

## Question 3 - Relative and absolute URLs

Classify the following statement as true or false.

| Statement | True | False |
| --- | --- | --- |
| A. The URL "schedule.html" is an example of a relative URL. | ☐ | ☐ |
| B. A relative URL must always include the full file path from the server root. | ☐ | ☐ |
| C. An absolute URL includes the full web address including protocol. | ☐ | ☐ |
| D. A relative URL depends on the current page's location. | ☐ | ☐ |

## Question 4 - HTML tag nesting

Arrange the HTML tags so that they are nested correctly. The text "Registration closes on 1 October." should be bold, italic, and underlined.

```html
<p>
    [___][___][___]Registration closes on 1 October.[___][___][___]
</p>
```

Available tags, in original order:

`<u>` `</pre>` `</q>` `<q>` `<b>` `<i>` `</b>` `</i>` `</s>` `<pre>` `<s>` `</u>`

## Question 5 - HTML tables

You have to add a table to the website with some information about the schedule. Complete the HTML code below by selecting and drag and drop the correct tags into the empty containers. The completed code should create a 2 × 2 table where text in the first row is bold and centered.

```html
[___]
    [___]
        [___]Time[___]
        [___]Event[___]
    [___]
    [___]
        [___]9:00 AM[___]
        [___]Welcome Reception[___]
    [___]
[___]
```

Visible tag bank:

`</table>` `<td>` `</th>` `</td>` `<tr>` `<table>` `<th>`

[The closing row tag is not visible in the photograph. It may be missing from the captured tag bank; a usable practice version should additionally offer `</tr>`. Tags must be reusable.]

# Page 2 - CSS Fundamentals

## Shared source code

The following HTML and CSS are used by the questions on this page. Part of the HTML below the Mission paragraph is not captured. The missing tail is marked and closing tags for visible open elements are supplied for readability only.

### HTML

```html
<!DOCTYPE html>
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
</html>
```

### css/styles.css

```css
div {
    width: 100px;
    padding: 10px;
    border: 5px solid black;
    box-sizing: content-box;
}

p {
    color: blue;
}
```

## Question 1 - External CSS

The website is using external CSS. What is the advantage of external CSS?

A. It overrides all other styles.

B. It can be reused across multiple pages.

C. It must be written inside HTML.

D. It only affects one element.

## Question 2 - CSS specificity

The website uses different CSS selectors. Match the selector with its specificity level.

| Selector | Specificity level |
| --- | --- |
| `div` | |
| `style=""` | |
| `#awesomeProducts` | |
| `.content` | |

Available levels:

- Lowest specificity
- Medium specificity
- High specificity
- Highest specificity

## Question 3 - CSS cascade

What color will the text inside the `<p>` elements be?

| Option | #awesomeProducts | #mission p |
| --- | --- | --- |
| A | black | black |
| B | blue | blue |
| C | red | red |
| D | red | blue |
| E | red | black |

[The original answer choices omit `p` after `#awesomeProducts`; retained here.]

## Question 4 - CSS box model

What is the total width of the `<div>` elements?

A. 100px

B. 120px

C. 130px

D. 150px

E. 100% of the browser window width.

## Question 5 - CSS selectors

Which CSS selector targets only the `<h2>` tag with the text "Mission"?

A. `.mission h2`

B. `#mission h2`

C. `main h2`

D. `h2#mission`

# Page 3 - Responsive Design

## Question 1 - Media queries

[No question number is shown; assigned Question 1 provisionally.]

How many columns are shown at 400px screen width (see code below)?

```css
.container {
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
}
```

A. 3

B. 2

[Remaining options cropped. For practice, answer with a number if the visible choices do not include your answer.]

# Page 4 - CSS Grid

## Shared source code

The screenshot begins at `<head>` and ends after the container's closing `</div>`. Document wrapper and closing body tags are not visible, so the excerpt is reproduced as shown.

```html
<head>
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
    </div>
```

## Question 1 - Grid layout

How will the items be placed in the grid?

A.

```text
┌─────────┐ ┌─────────┐
│    A    │ │    B    │
└─────────┘ └─────────┘
┌─────────┐ ┌─────────┐
│    C    │ │    D    │
└─────────┘ └─────────┘
```

B.

```text
┌─────────┐ ┌─────────┐
│    A    │ │    A    │
└─────────┘ └─────────┘
┌─────────┐ ┌─────────┐
│    B    │ │    C    │
└─────────┘ └─────────┘
┌─────────┐
│    D    │
└─────────┘
```

C. [Only the top edge of the full-width block is visible. The bottom of an unidentified option showing D on the left is visible immediately before Question 2; it cannot be linked definitively to C.]

[Remaining layout options, if any, are not captured. For practice, sketch the expected layout.]

## Question 2 - Grid column spanning

What does the CSS rule `.a { grid-column: 1 / 3; }` do?

A. Spans across both columns in the CSS grid

B. Places item in column 1 only

C. Places the item starting in column 1 with a width of 3 columns

D. Creates a new column

E. Moves item to row 3

## Question 3 - Removing grid placement rules

What would the layout look like if the `.a` rule was removed?

A.

```text
┌─────────┐
│    A    │
└─────────┘
┌─────────┐ ┌─────────┐
│    B    │ │    C    │
└─────────┘ └─────────┘
┌─────────┐
│    D    │
└─────────┘
```

B.

```text
┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐
│  A  │ │  B  │ │  C  │ │  D  │
└─────┘ └─────┘ └─────┘ └─────┘
```

C. [Only the first full-width A block is visible.]

```text
┌─────────────────────┐
│          A          │
└─────────────────────┘
[Rest cropped]
```

[Remaining layout options, if any, are not captured. For practice, sketch the expected layout.]

[Additional evidence for Question 3: IMG_0980 shows the bottom row of a layout with C and D side by side immediately before Question 4. Its option letter and upper row are cropped; it cannot be assigned to a specific option with certainty.]

## Question 4 - Grid gap

What is the effect of "gap: 10px" in this layout?

A. Adds space between items

B. Increases item size

C. Adds margin to container

D. Positions items differently

## Question 5 - Grid auto-placement

What happens if a fifth element is added?

A. It creates a new column

B. It overlaps existing items

C. It disappears

D. It creates a new row automatically

# Page 5 - HTML Forms and Validation

## Shared source code

[The beginning of the form, including the opening form and fieldset tags, the First Name field and the start of the Last Name input, is not visible. The following is a transcription of the visible code, with gaps explicitly marked. The textarea closing tag is supplied for readability; it is not visible. The submit input and closing tags are visible in another photograph.]

```html
<!-- Beginning of form, fieldset, First Name and Last Name input omitted: not visible -->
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
</form>
```

[The screenshot shows no `required` attribute in the textarea's visible opening tag. The actual contents of the textarea are not visible. The opening form attributes and First Name constraints are not captured; do not infer them from the answer options alone.]

## Question 1 - Form validation

Classify the statements below as true or false based on the following code.

| Statement | True | False |
| --- | --- | --- |
| The Email field checks whether the input looks like an email address | ☐ | ☐ |
| The Age field accepts values above 65 | ☐ | ☐ |
| The First Name field must contain at least 2 characters | ☐ | ☐ |
| The Comment field accepts only one line of text | ☐ | ☐ |

## Question 2 - Form submission

The user fills in all fields correctly and clicks Submit. Which statements are correct? (Multiple responses can be selected)

A. Each field is sent using its "name" attribute, e.g. "firstName=Ada"

B. The submitted data is visible in the browser's address bar

C. With no "method" attribute, the data is sent with GET

D. Each field is sent using its "id" attribute

E. The `<fieldset>` tag groups the fields, so they are sent as one combined value

## Question 3 - Textarea validation

Based on the code above, which text input in the `<textarea>` field can be submitted?

A. "Hello"

B. "This is the WEB1 exam"

C. "Hi"

D. "" (empty text)

## Question 4 - Telephone number validation

Based on the code above, which of the following formats for telephone number would be considered valid?

A. ABC-12-345

B. 123-45-678

C. 12-345-678

D. 1234-56-78

E. 12345678

## Question 5 - CSS validation pseudo-classes

We will add the CSS code below to out HTML form. Classify each field value according to whether it will receive a green border (:valid) or a red border (:invalid).

[The original screenshot says "out HTML form"; likely a typo for "our HTML form".]

```css
input:invalid {
    border: 2px solid red;
}

input:valid {
    border: 2px solid green;
}
```

| Field value | Green border | Red border |
| --- | --- | --- |
| A. Age: 16 | ☐ | ☐ |
| B. Email: @via.dk | ☐ | ☐ |
| C. Age: 64 | ☐ | ☐ |
| D. Email: frontend.dev@example.com | ☐ | ☐ |
| E. Phone: 33344555 | ☐ | ☐ |
| F. Email: grace.hopper@navy.mil | ☐ | ☐ |
| G. Phone: 333-44-555 | ☐ | ☐ |
| H. Email: student.via.dk | ☐ | ☐ |
| I. Age: 18 | ☐ | ☐ |
| J. Phone: 777-88-999 | ☐ | ☐ |

# Page 6 - Web Accessibility

## Shared source code

```html
<body>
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
</body>
```

[The footer is not fully captured. Closing body tag visible in another photograph. Color preview squares displayed by the code editor are not literal source characters.]

## Question 1 - Skip links

What is the primary purpose of a skip link?

A. Validate forms

B. Change text size

C. Open a new browser tab

D. Jump directly to important content

## Question 2 - Accessibility principles

Classify the following statement as true or false.

| Statement | True | False |
| --- | --- | --- |
| Accessibility is only relevant for blind user | ☐ | ☐ |
| Screen readers read content based on the HTML source order | ☐ | ☐ |
| Good color contrast improves readability | ☐ | ☐ |
| Removing CSS can help evaluate accessibility | ☐ | ☐ |

## Question 3 - Lighthouse accessibility audit

Based on th code snippet above, which issues would Lighthouse likely report under Accessibility? Multiple answers options may be correct.

[Original wording retained, including apparent typos.]

A. Poor color contrast

B. Generic link text ("Click here")

C. Link uses a relative URL

D. The text is placed inside a `<p>` element

E. The page contains only one image

F. Missing alt text

# Page 7 - JavaScript Variable Scope

## Shared source code

The code below implements different elements /principles to make a JavaScript function. Multiple questions will be based on this code.

```javascript
let message = "Hello";
function greet() {
    let message = "Hi";
    console.log(message);
}

greet();
console.log(message);
```

## Question 1 - Console output

What is printed first?

A. Error

B. undefined

C. Hello

D. Hi

## Question 2 - Global and local scope

Classify the following statement as true or false.

| Statement | True | False |
| --- | --- | --- |
| A. The global variable is changed by the function | ☐ | ☐ |
| B. The variable inside greet() has local scope | ☐ | ☐ |
| C. Two different variables named message exist | ☐ | ☐ |

# Page 8 - JavaScript Variable Declarations

## Question 1 - const, let and var

Classify each statement according to whether it applies to const, let, or var.

(Answer options can be reused)

| Statement | Keyword |
| --- | --- |
| Cannot be reassigned after initialization | |
| Has function scope rather than block scope | |
| Can be reassigned, but is block-scoped | |

Available options: `const`, `var`, `let`.

## Question 2 - Constant reassignment

What is printed by the following code?

```javascript
const age = 20;
age = 21;

console.log(age);
```

A. 21

B. 20

C. An error

D. undefined

# Page 9 - JavaScript Functions

## Shared source code

The code below implements different elements /principles to make JavaScript functions. Multiple questions will be based on this code.

```javascript
let x = 10;

function calculate(a) {
    let x = a * 2;
    return x;
}

function display(value) {
    return "Result: " + value;
}

let result = display(calculate(5));

console.log(result);
console.log(x);
```

## Question 1 - Nested function calls

What is printed by the first console.log()?

A. Result: 10

B. 20

C. Result: 5

D. 10

## Question 2 - Variable scope

What is printed by the second console.log()?

A. 5

B. 10

C. undefined

D. 20

## Question 3 - Function terminology

Match each code fragment with its role.

The original drag-and-drop diagram points at five locations in the shared source code. These are represented as a matching table below, in top-to-bottom order. The fourth pointer is at the start of `calculate(5)` inside `display(...)`.

| Code fragment / location | Role |
| --- | --- |
| `calculate` in `function calculate(a)` | |
| `return x;` | |
| `value` in `function display(value)` | |
| `calculate(5)` in `display(calculate(5))` | |
| `5` in `calculate(5)` | |

Available labels (original order):

- Return statement
- Function call
- Argument
- Parameter
- Function name

# Page 10 - DOM Manipulation

## Question 1 - Browser output

[No question number appears in the photograph; Question 1 is assigned for consistent reference.]

How will the output in the browser window look after executing the JavaScript?

### HTML

```html
<h1 id="title">Welcome</h1>

<p id="status">Not started</p>
```

### JavaScript

```javascript
let heading = document.getElementById("title");

let status = document.getElementById("status");

heading.textContent = "WEB1 Exam";

status.style.color = "red";

status.textContent = "Ready";
```

### Browser window before JavaScript

| Browser window |
| --- |
| **Welcome** (large heading, black) |
| Not started (paragraph, black) |

### Browser window after JavaScript

| Position | Select one tile |
| --- | --- |
| Heading | __________ |
| Paragraph | __________ |

Available drag-and-drop tiles (text and color reproduced; original tile order retained):

| Tile | Text | Color | Size |
| --- | --- | --- | --- |
| A | Welcome | Red | Large |
| B | WEB1 Exam | Black | Large |
| C | Ready | Red | Small |
| D | Not started | Red | Small |
| E | Ready | Black | Small |
| F | Not started | Black | Small |
| G | WEB1 Exam | Red | Large |
| H | Welcome | Black | Large |

[Letters are added for practice; the original tiles are unlettered. Font sizes are represented relatively rather than reproducing the screenshot's exact pixel measurements.]

# Page 11 - JavaScript Event Handling

## Shared source code

The code below implements different elements /principles to implement event handeling in JavaScript. Multiple questions will be based on this code.

[Original spelling of "handeling" retained.]

### HTML

```html
<button id="btn">Change</button>

<p id="message">Ready</p>
```

### JavaScript

```javascript
let text = "Ready";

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
    });
```

### Browser window (initial state)

```text
┌──────────┐
│  Change  │
└──────────┘

Ready
```

## Question 1 - First click

What is displayed after the first click?

A. Ready

B. Running

C. text

D. Nothing (the `<p>` element is empty)

## Question 2 - Fourth click

What is shown after the 4th click?

A. Ready

B. Running

C. text

D. Nothing (the `<p>` element is empty)

## Question 3 - Event handling terminology

Match each code fragment with its role.

| Code fragment | Role |
| --- | --- |
| `function () {}` | |
| `addEventListener()` | |
| `"click"` | |
| `document.getElementById("message").textContent` | |

Available roles (original order):

- Event type
- Registers an event listener
- Event handler
- Updates content on the page

# Page 12 - JSON and Fetch API

## Shared source code

The code below implements different elements /principles to store and access data in JSON format. Multiple questions will be based on this code.

### JSON (products.json)

```json
[
    {
        "name": "Keyboard",
        "price": 299
    },
    {
        "name": "Mouse",
        "price": 149
    }
]
```

### JavaScript

```javascript
fetch("products.json")
    .then(response => response.json())
    .then(data => {
        console.log(data[1].price);
    });
```

## Question 1 - JSON arrays

How many objects are stored in the JSON array?

A. 0

B. 1

C. 2

D. 4

## Question 2 - Array indexing and object properties

What value does `data[1].name` return?

A. Keyboard

B. Mouse

C. 299

D. 149

E. undefined

## Question 3 - JSON.stringify()

What does this code print?

```javascript
console.log(JSON.stringify(data));
```

A.

```text
299 149
```

B.

```text
'[{"name":"Keyboard","price":299},{"name":"Mouse","price":149}]'
```

[Outer single quotes appear in the photographed option.]

C.

```text
Keyboard: 299
Mouse: 149
```

D.

```text
Keyboard Mouse
```

## Question 4 - Fetch and JSON code fragments

Match each code fragment with its purpose (from the JavaScript code).

| Code fragment | Purpose |
| --- | --- |
| `fetch("products.json")` | |
| `response.json()` | |
| `data[1]` | |
| `data[1].name` | |

Available descriptions (order reset):

- Accesses the product name
- Converts the response to JavaScript object
- Requests the JSON file
- Accesses the second object in the array

## Question 5 - Promise error handling

You want to display "Error loading data" in the console log if products.json cannot be loaded. Which code should be added?

A.

```javascript
.then(error => {
    console.log("Error loading data");
})
```

B.

```javascript
.finally(error => {
    console.log("Error loading data");
});
```

C.

```javascript
.error(error => {
    console.log("Error loading data");
})
```

D.

```javascript
.catch(error => {
    console.log("Error loading data");
})
```

# Remaining reconstruction gaps

- Page 1: Original Question 1 prompt, exact mailto matching label, and closing row tag in the visible tag bank are not captured.
- Page 2: The HTML after the start of the Mission paragraph is missing; the visible fragment has been closed for readability.
- Page 3: Only answer options A and B are visible. Other options are not invented.
- Page 4: Some graphical options in Questions 1 and 3 are cropped. A diagram fragment with C and D side by side is visible immediately before Question 4, but its option letter is unknown.
- Page 5: The beginning of the HTML form, First Name constraints and opening form attributes are missing. The textarea ending is not visible.
- Page 6: Footer content is missing.
- Pages 9–12: All questions identifiable from the supplied photos have their shared source and visible answer options. The pointer diagram on page 9 and the drag-and-drop tiles on page 10 are represented as matching tables.

Some questions may be ambiguous even when fully transcribed, particularly Page 4 Question 5 and Page 5 Question 3. The original wording is preserved; these issues can be discussed separately in an answer key.
