import type { CodeMaterial, Question } from '../../domain/types';
import type { T } from '../pools/types';

interface Revision {
  language: CodeMaterial['language'];
  code: string;
  prompt: T;
  explanation: T;
  optionLabels?: Record<string, T>;
}

const revisions: Readonly<Record<string, Revision>> = {
  'web1.gen.p02.q02': {
    language: 'html',
    code: `<section style="color: teal; width: 300px; padding: 16px; border: 2px solid;">
    <p>Registration is open.</p>
</section>`,
    prompt: {
      en: 'Assume there are no other author styles. Which of the four declarations sets a value that the paragraph inherits from the section?',
      da: 'Antag, at der ikke er andre typografiregler fra forfatteren. Hvilken af de fire deklarationer angiver en værdi, som afsnittet arver fra sektionen?',
    },
    explanation: {
      en: 'The paragraph inherits `color: teal`, so its text is teal. Only the section gets the declared `width`, `padding`, and `border`.',
      da: 'Afsnittet arver `color: teal`, så teksten bliver blågrøn. Det er kun sektionen, der får den angivne `width`, `padding` og `border`.',
    },
  },
  'web1.gen.p02.q04': {
    language: 'css',
    code: `.card {
    box-sizing: border-box;
    width: 200px;
    padding: 12px;
    border: 2px solid;
}`,
    prompt: {
      en: 'How wide is the content area of `.card`?',
      da: 'Hvor bredt er indholdsområdet i `.card`?',
    },
    explanation: {
      en: 'With `border-box`, the 200px includes both sides of the padding and border. The content width is 200 − 2 × 12 − 2 × 2 = 172px.',
      da: 'Med `border-box` omfatter de 200px både padding og kant i hver side. Indholdets bredde er 200 − 2 × 12 − 2 × 2 = 172px.',
    },
  },
  'web1.gen.p03.q02': {
    language: 'css',
    code: `.gallery {
    display: flex;
    flex-wrap: wrap;
    width: 220px;
    gap: 12px;
}

.gallery > div {
    flex: 0 0 100px;
}`,
    prompt: {
      en: 'A gallery has three child `<div>` elements, A, B and C, in that order. Which items are on the first flex line?',
      da: 'Et galleri har tre direkte `<div>`-børn, A, B og C, i den rækkefølge. Hvilke elementer ligger på den første flexlinje?',
    },
    optionLabels: {
      'opt-stack-like-blocks': { en: 'A only', da: 'Kun A' },
      'opt-wrap-new-lines': { en: 'A and B', da: 'A og B' },
      'opt-overflow-one-line': { en: 'A, B and C', da: 'A, B og C' },
      'opt-shrink-to-zero': { en: 'B and C', da: 'B og C' },
    },
    explanation: {
      en: 'A and B occupy 100 + 12 + 100 = 212px, which fits within 220px. Adding C requires another gap and 100px, so `flex-wrap: wrap` places C on a new line.',
      da: 'A og B fylder 100 + 12 + 100 = 212px og kan være inden for de 220px. C kræver endnu et mellemrum og 100px, så `flex-wrap: wrap` placerer C på en ny linje.',
    },
  },
  'web1.gen.p07.q02': {
    language: 'javascript',
    code: `function showTotal() {
    if (true) {
        var total = 2;
    }
    console.log(total);
}

showTotal();`,
    prompt: { en: 'What does this program log?', da: 'Hvad udskriver programmet?' },
    optionLabels: { 'opt-1193888557': { en: '0', da: '0' } },
    explanation: {
      en: '`var total` belongs to the whole function. The `if` block runs and assigns `2`, so `console.log(total)` reads `2` after the block.',
      da: '`var total` hører til hele funktionen. `if`-blokken kører og tildeler `2`, så `console.log(total)` læser `2` efter blokken.',
    },
  },
  'web1.gen.p08.q02': {
    language: 'javascript',
    code: `const cart = { count: 1 };

// Insert one line here.

console.log(cart.count);`,
    prompt: {
      en: 'Which line can you insert so the program logs `2` without an error?',
      da: 'Hvilken linje kan du indsætte, så programmet udskriver `2` uden en fejl?',
    },
    explanation: {
      en: '`cart.count = 2;` updates the property of the existing object. `const` prevents assigning a new value to `cart` or declaring `cart` again in the same scope.',
      da: '`cart.count = 2;` ændrer egenskaben i det eksisterende objekt. Med `const` kan du hverken tildele `cart` en ny værdi eller deklarere `cart` igen i samme scope.',
    },
  },
  'web1.gen.p09.q03': {
    language: 'javascript',
    code: `function label(name) {
    const text = "Hello, " + name;
}

console.log(label("Ada"));`,
    prompt: { en: 'What does this program log?', da: 'Hvad udskriver programmet?' },
    optionLabels: { 'opt-2035604755': { en: 'Hello, Ada', da: 'Hello, Ada' } },
    explanation: {
      en: '`label` creates `text` inside the function. Execution reaches the closing brace without a `return`, so the call evaluates to `undefined` and the console displays that value.',
      da: '`label` opretter `text` inde i funktionen. Kørslen når slutningen uden en `return`-sætning, så kaldet giver `undefined`, og konsollen viser den værdi.',
    },
  },
  'web1.gen.p10.q02': {
    language: 'html',
    code: `<p id="message"></p>
<script>
    const message = document.querySelector("#message");
    const input = "<em>Open</em>";
    message._____ = input;
</script>`,
    prompt: {
      en: 'Which property fills the blank so the paragraph displays the literal text `<em>Open</em>`, including the tag characters?',
      da: 'Hvilken egenskab udfylder feltet, så afsnittet viser teksten `<em>Open</em>` ordret med tagtegnene?',
    },
    explanation: {
      en: 'Assigning `textContent` creates a text node containing `<em>Open</em>`. `innerHTML` would parse the same string into an `<em>` element and show only its text.',
      da: 'Tildeling til `textContent` opretter en tekstnode med `<em>Open</em>`. `innerHTML` ville fortolke den samme streng som et `<em>`-element og kun vise elementets tekst.',
    },
  },
};

export function reviseMockPractice(question: Question): Question[] {
  if (question.id === 'web1.gen.p12.q05') return [{ ...question, retired: true }];
  const revision = revisions[question.id];
  if (!revision || question.type !== 'single-select') return [question];
  const id = `${question.id}.v2`;
  return [
    { ...question, retired: true },
    {
      ...question,
      id,
      retired: false,
      prompt: revision.prompt.en,
      promptDa: revision.prompt.da,
      explanation: revision.explanation.en,
      explanationDa: revision.explanation.da,
      material: { id: `${id}.code`, type: 'code', language: revision.language, content: revision.code },
      options: question.options.map((option) => {
        const labels = revision.optionLabels?.[option.id];
        return labels ? { ...option, label: labels.en, labelDa: labels.da } : option;
      }),
    },
  ];
}
