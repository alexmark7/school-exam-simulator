import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.23-arrays';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s06']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Creating and Initializing Arrays
    b.output({
      slug: 'defaults-zero',
      section: 'Creating and Initializing Arrays',
      code: 'int[] numbers = new int[5];\n\nSystem.out.println(numbers[0]);\nSystem.out.println(numbers[4]);',
      options: ['0\n0', '0\n5', '5\n5', 'null\nnull'],
      answer: 0,
      explanation: {
        en: '`new int[5]` fills all five elements with the default value 0, and index 4 is the last of the five elements — also 0. The size is not an element, so no 5 is printed.',
        da: '`new int[5]` fylder alle fem elementer med standardværdien 0, og indeks 4 er det sidste af de fem elementer — også 0. Størrelsen er ikke et element, så der udskrives ingen 5.',
      },
    }),
    b.typed({
      slug: 'init-literal',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'Fill in the missing part so `colors` holds "red", "green" and "blue", in that order.',
        da: 'Udfyld den manglende del, så `colors` indeholder "red", "green" og "blue" i den rækkefølge.',
      },
      code: 'String[] colors = {{answer}};',
      expected: '{"red", "green", "blue"}',
      alternatives: ['new String[]{"red", "green", "blue"}'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        String[] colors = {{answer}};\n        if (colors.length != 3) throw new AssertionError("wrong size");\n        if (!colors[0].equals("red") || !colors[1].equals("green") || !colors[2].equals("blue")) {\n            throw new AssertionError("wrong values");\n        }\n    }\n}',
      explanation: {
        en: 'The values inside the braces determine the array’s size and contents. `new String[]{"red", "green", "blue"}` is the same initializer written with `new`.',
        da: 'Værdierne i klammerne bestemmer arrayets størrelse og indhold. `new String[]{"red", "green", "blue"}` er den samme initialisering skrevet med `new`.',
      },
    }),
    b.matrix({
      slug: 'creation-facts',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'Is each statement about creating arrays true or false?',
        da: 'Er hvert udsagn om at oprette arrays sandt eller falsk?',
      },
      rows: [
        [{ en: '`int[] numbers = new int[5];` creates an array with 5 elements.', da: '`int[] numbers = new int[5];` opretter et array med 5 elementer.' }, 0],
        [{ en: 'In `int[] scores = {85, 92, 78};` the size is decided by the number of values.', da: 'I `int[] scores = {85, 92, 78};` bestemmes størrelsen af antallet af værdier.' }, 0],
        [{ en: '`new int[]{18, 25, 30}` holds the same values as `{18, 25, 30}`.', da: '`new int[]{18, 25, 30}` indeholder de samme værdier som `{18, 25, 30}`.' }, 0],
        [
          { en: 'After `int[] grades = new int[4];` the array can later be made to hold 6 elements.', da: 'Efter `int[] grades = new int[4];` kan arrayet senere gøres til at rumme 6 elementer.' },
          1,
        ],
        [{ en: '`new String[3]` creates three empty Strings, written as "".', da: '`new String[3]` opretter tre tomme strenge, skrevet som "".' }, 1],
      ],
      explanation: {
        en: 'The size is fixed when the array is created: `new` with a size gives that many elements with default values, and a value list decides its own size. `new String[3]` holds null, not empty Strings.',
        da: 'Størrelsen er fast, når arrayet oprettes: `new` med en størrelse giver så mange elementer med standardværdier, og en værdiliste bestemmer selv størrelsen. `new String[3]` indeholder null, ikke tomme strenge.',
      },
    }),
    b.single({
      slug: 'fixed-size',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'You have filled `int[] scores = new int[3];`, but you need room for 5 scores. How do you get an array that holds all 5?',
        da: 'Du har fyldt `int[] scores = new int[3];`, men du skal bruge plads til 5 scores. Hvordan får du et array, der rummer alle 5?',
      },
      options: [
        { en: 'Create a new array of size 5 and copy the values into it.', da: 'Lave et nyt array med plads til 5 og kopiere værdierne over i det.' },
        { en: 'Write `scores.length = 5;` and add the two values.', da: 'Skrive `scores.length = 5;` og tilføje de to værdier.' },
        { en: 'Just assign `scores[3]` and `scores[4]`; the array grows automatically.', da: 'Bare tildele `scores[3]` og `scores[4]`; arrayet vokser af sig selv.' },
        { en: 'Call `scores.add(value)` twice.', da: 'Kalde `scores.add(value)` to gange.' },
      ],
      answer: 0,
      explanation: {
        en: 'An array has a fixed size: once created it cannot grow or shrink, so a new, larger array is needed. (An ArrayList, which can grow, comes later in the course.)',
        da: 'Et array har fast størrelse: det kan hverken vokse eller skrumpe, når det først er oprettet, så der skal et nyt, større array til. (En ArrayList, der kan vokse, kommer senere på holdet.)',
      },
    }),
    retire(b.match({
      slug: 'creation-forms',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'Match each piece of code with what it produces.',
        da: 'Match hvert stykke kode med det, det giver.',
      },
      pairs: [
        [{ code: 'int[] a = new int[3];' }, { en: 'Three elements, all with the default value 0', da: 'Tre elementer, alle med standardværdien 0' }],
        [{ code: 'int[] a = {85, 92, 78};' }, { en: 'Three elements; the size follows from the values', da: 'Tre elementer; størrelsen følger af værdierne' }],
        [{ code: 'int[] a = new int[]{18, 25, 30};' }, { en: 'The same contents as {18, 25, 30}', da: 'Samme indhold som {18, 25, 30}' }],
        [{ code: 'int[] a = new int[4];\na[0] = 90;' }, { en: 'Created empty, then filled element by element', da: 'Oprettet tomt og derefter fyldt ét element ad gangen' }],
      ],
      explanation: {
        en: 'Empty with a size, values directly in { }, new together with values, or an empty array filled through its indexes — all create arrays, but they fill them differently.',
        da: 'Tomt med en størrelse, værdier direkte i { }, new sammen med værdier, eller et tomt array, der fyldes gennem sine indekser — alle opretter arrays, men de fyldes forskelligt.',
      },
    })),
    b.match({
      slug: 'creation-forms-default-values',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'Match each piece of code with the array it produces and how that array is filled.',
        da: 'Match hvert stykke kode med det array, det giver, og hvordan arrayet fyldes.',
      },
      pairs: [
        [{ code: 'int[] a = new int[3];' }, { en: 'Three elements, all with the default value 0', da: 'Tre elementer, alle med standardværdien 0' }],
        [{ code: 'int[] a = {85, 92, 78};' }, { en: 'Three elements; the size follows from the values', da: 'Tre elementer; størrelsen følger af værdierne' }],
        [{ code: 'int[] a = new int[]{18, 25, 30};' }, { en: 'The same contents as {18, 25, 30}', da: 'Samme indhold som {18, 25, 30}' }],
        [{ code: 'int[] a = new int[4];\na[0] = 90;' }, { en: 'Created with the default values, then filled element by element', da: 'Oprettet med standardværdier og derefter fyldt ét element ad gangen' }],
      ],
      explanation: {
        en: 'A size with default values, values directly in { }, new together with values, or an array with default values that is filled through its indexes — all create arrays, but they fill them differently.',
        da: 'En størrelse med standardværdier, værdier direkte i { }, new sammen med værdier, eller et array med standardværdier, der fyldes gennem sine indekser — alle opretter arrays, men de fyldes forskelligt.',
      },
    }),
    retire(b.match({
      slug: 'default-values',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'Java fills a new array with default values. Match each element type with its default value.',
        da: 'Java fylder et nyt array med standardværdier. Match hver elementtype med dens standardværdi.',
      },
      pairs: [
        [{ en: '`int[]`', da: '`int[]`' }, { en: '`0`', da: '`0`' }],
        [{ en: '`double[]`', da: '`double[]`' }, { en: '`0.0`', da: '`0.0`' }],
        [{ en: '`boolean[]`', da: '`boolean[]`' }, { en: '`false`', da: '`false`' }],
        [{ en: '`String[]`', da: '`String[]`' }, { en: '`null`', da: '`null`' }],
        [{ en: '`char[]`', da: '`char[]`' }, { en: `'"\\u0000"'`, da: `'"\\u0000"'` }],
      ],
      explanation: {
        en: 'Number types get 0 (or 0.0), boolean gets false, char gets the character \\u0000, and objects such as String get null — not an empty String.',
        da: 'Taltyper får 0 (eller 0.0), boolean får false, char får tegnet \\u0000, og objekter som String får null — ikke en tom streng.',
      },
    })),
    b.match({
      slug: 'default-values-reference-types',
      section: 'Creating and Initializing Arrays',
      prompt: {
        en: 'Java fills a new array with default values. Match each element type with the default value its elements get.',
        da: 'Java fylder et nyt array med standardværdier. Match hver elementtype med den standardværdi, dens elementer får.',
      },
      pairs: [
        [{ en: '`int[]`', da: '`int[]`' }, { en: '`0`', da: '`0`' }],
        [{ en: '`double[]`', da: '`double[]`' }, { en: '`0.0`', da: '`0.0`' }],
        [{ en: '`boolean[]`', da: '`boolean[]`' }, { en: '`false`', da: '`false`' }],
        [{ en: '`String[]`', da: '`String[]`' }, { en: '`null` — the default for elements of reference types', da: '`null` — standardværdien for elementer af referencetyper' }],
        [{ en: '`char[]`', da: '`char[]`' }, { en: `'\\u0000'`, da: `'\\u0000'` }],
      ],
      explanation: {
        en: 'Number types get 0 (or 0.0), boolean gets false, char gets the character \\u0000, and elements of reference types such as String get null — not an empty String.',
        da: 'Taltyper får 0 (eller 0.0), boolean får false, char får tegnet \\u0000, og elementer af referencetyper som String får null — ikke en tom streng.',
      },
    }),

    // Array Indexes
    b.output({
      slug: 'read-and-change',
      section: 'Array Indexes',
      code: 'int[] numbers = {10, 20, 30, 40, 50};\n\nnumbers[2] = 100;\n\nSystem.out.println(numbers[2]);\nSystem.out.println(numbers[3]);',
      options: ['100\n40', '100\n100', '30\n40', '30\n100'],
      answer: 0,
      explanation: {
        en: '`numbers[2]` is the third element, because indexes start at 0, so it now holds 100. Index 3 was never touched and still prints 40.',
        da: '`numbers[2]` er det tredje element, fordi indekser starter på 0, så det indeholder nu 100. Indeks 3 er ikke blevet ændret og udskriver stadig 40.',
      },
    }),
    b.typed({
      slug: 'set-last',
      section: 'Array Indexes',
      prompt: {
        en: 'Write the one statement that sets the last element of `scores` to 100.',
        da: 'Skriv den ene sætning, der sætter det sidste element i `scores` til 100.',
      },
      code: 'int[] scores = {85, 92, 78, 96, 88};\n{{answer}}',
      expected: 'scores[4] = 100;',
      alternatives: ['scores[scores.length - 1] = 100;'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        int[] scores = {85, 92, 78, 96, 88};\n        {{answer}}\n        if (scores[4] != 100) throw new AssertionError("last element not changed");\n        if (scores[0] != 85 || scores[1] != 92 || scores[2] != 78 || scores[3] != 96) {\n            throw new AssertionError("other elements changed");\n        }\n    }\n}',
      explanation: {
        en: 'The array has 5 elements, so the last index is 5 − 1 = 4: `scores[4] = 100;`. scores[5] would be out of bounds.',
        da: 'Arrayet har 5 elementer, så det sidste indeks er 5 − 1 = 4: `scores[4] = 100;`. scores[5] ville være uden for grænserne.',
      },
    }),
    b.bug({
      slug: 'first-element',
      section: 'Array Indexes',
      prompt: {
        en: 'The program should print the first element, 10. Mark the line with the bug.',
        da: 'Programmet skal udskrive det første element, 10. Markér linjen med fejlen.',
      },
      code: 'int[] numbers = {10, 20, 30};\n\nint first = numbers[1];\n\nSystem.out.println(first);',
      line: 3,
      explanation: {
        en: 'Indexes start at 0, so the first element is numbers[0]. numbers[1] is the second element, 20.',
        da: 'Indekser starter på 0, så det første element er numbers[0]. numbers[1] er det andet element, 20.',
      },
    }),
    b.matrix({
      slug: 'index-facts',
      section: 'Array Indexes',
      prompt: {
        en: 'Is each statement about array indexes true or false?',
        da: 'Er hvert udsagn om array-indekser sandt eller falsk?',
      },
      rows: [
        [{ en: 'The first element of an array has index 0.', da: 'Det første element i et array har indeks 0.' }, 0],
        [{ en: 'In `{10, 20, 30}`, the value 20 sits at index 1.', da: 'I `{10, 20, 30}` ligger værdien 20 på indeks 1.' }, 0],
        [{ en: 'The index of a value is the same as its position counted from 1.', da: 'En værdis indeks er det samme som dens position talt fra 1.' }, 1],
        [{ en: 'The valid indexes of `{10, 20, 30}` are 1, 2 and 3.', da: 'De gyldige indekser i `{10, 20, 30}` er 1, 2 og 3.' }, 1],
      ],
      explanation: {
        en: 'Indexes count from 0: the first element is index 0, so a 3-element array has the valid indexes 0, 1 and 2. The value at position 1 from the left sits at index 0.',
        da: 'Indekser tælles fra 0: det første element er indeks 0, så et array med 3 elementer har de gyldige indekser 0, 1 og 2. Værdien på position 1 fra venstre ligger på indeks 0.',
      },
    }),

    // Array Length
    b.output({
      slug: 'length-value',
      section: 'Array Length',
      code: 'int[] numbers = {10, 20, 30, 40, 50};\n\nint length = numbers.length;\n\nSystem.out.println(length);',
      options: ['5', '4', '10', '50'],
      answer: 0,
      explanation: {
        en: '`numbers.length` is the number of elements: 5. It is easy to mix up with the last index, which is 4.',
        da: '`numbers.length` er antallet af elementer: 5. Det er let at forveksle med det sidste indeks, som er 4.',
      },
    }),
    b.single({
      slug: 'length-vs-length',
      section: 'Array Length',
      prompt: {
        en: 'Which expression gives the number of elements in the array `numbers`?',
        da: 'Hvilket udtryk giver antallet af elementer i arrayet `numbers`?',
      },
      options: [
        { en: '`numbers.length`', da: '`numbers.length`' },
        { en: '`numbers.length()`', da: '`numbers.length()`' },
        { en: '`numbers.size()`', da: '`numbers.size()`' },
        { en: '`length(numbers)`', da: '`length(numbers)`' },
      ],
      answer: 0,
      explanation: {
        en: 'An array has a length field without parentheses: numbers.length. Strings use the method text.length(), and that habit makes the () version tempting — but arrays do not have it.',
        da: 'Et array har et length-felt uden parenteser: numbers.length. Strenge bruger metoden text.length(), og den vane gør ()-udgaven fristende — men den findes ikke for arrays.',
      },
    }),
    retire(b.matrix({
      slug: 'length-facts',
      section: 'Array Length',
      prompt: {
        en: 'Is each statement about `numbers.length` true or false?',
        da: 'Er hvert udsagn om `numbers.length` sandt eller falsk?',
      },
      rows: [
        [{ en: '`numbers.length` is the number of elements in the array.', da: '`numbers.length` er antallet af elementer i arrayet.' }, 0],
        [{ en: 'The last valid index of an array is `numbers.length - 1`.', da: 'Det sidste gyldige indeks i et array er `numbers.length - 1`.' }, 0],
        [{ en: '`numbers.length` changes when elements are assigned new values.', da: '`numbers.length` ændrer sig, når elementer får nye værdier.' }, 1],
        [{ en: '`.length` on an array is written with parentheses, like a String\u2019s `.length()`.', da: '`.length` på et array skrives med parenteser, ligesom en strengs `.length()`.' }, 1],
      ],
      explanation: {
        en: 'length counts the elements and stays the same for the array\u2019s whole life; on arrays it has no parentheses. Assigning new values never changes the size.',
        da: 'length tæller elementerne og er det samme i arrayets hele levetid; på arrays skrives den uden parenteser. Nye værdier ændrer aldrig størrelsen.',
      },
    })),
    b.matrix({
      slug: 'length-facts-non-empty',
      section: 'Array Length',
      prompt: {
        en: 'Is each statement about `numbers.length` true or false? Some of them only hold for an array that has elements.',
        da: 'Er hvert udsagn om `numbers.length` sandt eller falsk? Nogle af dem gælder kun et array, der har elementer.',
      },
      rows: [
        [{ en: '`numbers.length` is the number of elements in the array.', da: '`numbers.length` er antallet af elementer i arrayet.' }, 0],
        [
          {
            en: 'For a non-empty array, the last valid index is `numbers.length - 1`.',
            da: 'For et array, der ikke er tomt, er det sidste gyldige indeks `numbers.length - 1`.',
          },
          0,
        ],
        [{ en: '`numbers.length` changes when elements are assigned new values.', da: '`numbers.length` ændrer sig, når elementer får nye værdier.' }, 1],
        [{ en: '`.length` on an array is written with parentheses, like a String\u2019s `.length()`.', da: '`.length` på et array skrives med parenteser, ligesom en strengs `.length()`.' }, 1],
      ],
      explanation: {
        en: 'length counts the elements and stays the same for the array\u2019s whole life; on arrays it has no parentheses. Assigning new values never changes the size. An empty array has length 0 and no valid index at all.',
        da: 'length tæller elementerne og er det samme i arrayets hele levetid; på arrays skrives den uden parenteser. Nye værdier ændrer aldrig størrelsen. Et tomt array har længden 0 og intet gyldigt indeks.',
      },
    }),
    ...b.revisedTyped({
      slug: 'loop-condition',
      section: 'Array Length',
      prompt: {
        en: 'Complete the loop so it visits every index of `numbers`, no matter how long the array is.',
        da: 'Udfyld løkken, så den løber gennem alle indekser i `numbers`, uanset hvor langt arrayet er.',
      },
      code: 'int[] numbers = {10, 20, 30, 40, 50};\nint total = 0;\n\nfor (int i = 0; {{answer}}; i++) {\n    total += numbers[i];\n}',
      expected: 'i < numbers.length',
      alternatives: ['i <= numbers.length - 1'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30, 40, 50};\n        int total = 0;\n        for (int i = 0; {{answer}}; i++) {\n            total += numbers[i];\n        }\n        if (total != 150) throw new AssertionError("total: " + total);\n    }\n}',
      explanation: {
        en: '`i < numbers.length` stops before the first invalid index. `i <= numbers.length - 1` is equivalent. Using `i <= numbers.length` would also try `numbers[5]` in this example, but the last valid index is `4`.',
        da: '`i < numbers.length` stopper før det første ugyldige indeks. `i <= numbers.length - 1` giver samme resultat. Med `i <= numbers.length` ville koden også forsøge at læse `numbers[5]`, men det sidste gyldige indeks her er `4`.',
      },
    }, {
      en: 'Complete the condition so the loop sums every element of `numbers` exactly once. It must also work if `numbers` is empty.',
      da: 'Udfyld betingelsen, så løkken lægger hvert element i `numbers` til summen præcis én gang. Den skal også virke, hvis `numbers` er tomt.',
    }, ['i != numbers.length', 'numbers.length != i']),

    // Out of Bounds
    b.single({
      slug: 'index5-crash',
      section: 'Out of Bounds',
      prompt: {
        en: 'What happens with this code?',
        da: 'Hvad sker der med denne kode?',
      },
      code: 'int[] numbers = new int[5];\n\nSystem.out.println(numbers[5]);',
      options: [
        { en: 'It compiles, but at runtime it crashes with an ArrayIndexOutOfBoundsException.', da: 'Den kompilerer, men crasher ved kørsel med en ArrayIndexOutOfBoundsException.' },
        { en: 'It does not compile, because index 5 does not exist.', da: 'Den kan ikke kompilere, fordi indeks 5 ikke findes.' },
        { en: 'It prints 0, because that is the default value.', da: 'Den udskriver 0, fordi det er standardværdien.' },
        { en: 'It prints 5, the size of the array.', da: 'Den udskriver 5, arrayets størrelse.' },
      ],
      answer: 0,
      explanation: {
        en: 'The compiler does not compare indexes with the size, so the code compiles. At runtime the invalid index throws an ArrayIndexOutOfBoundsException; the valid indexes are 0\u20134.',
        da: 'Compileren sammenligner ikke indekser med størrelsen, så koden kompilerer. Ved kørsel kaster det ugyldige indeks en ArrayIndexOutOfBoundsException; de gyldige indekser er 0\u20134.',
      },
    }),
    b.output({
      slug: 'last-index',
      section: 'Out of Bounds',
      code: 'int[] numbers = {10, 20, 30, 40, 50};\n\nSystem.out.println(numbers[numbers.length - 1]);',
      options: ['50', '40', '5', '10'],
      answer: 0,
      explanation: {
        en: '`numbers.length` is 5, so `numbers.length - 1` is 4 — the last valid index. numbers[4] is 50; numbers[5] would be out of bounds.',
        da: '`numbers.length` er 5, så `numbers.length - 1` er 4 — det sidste gyldige indeks. numbers[4] er 50; numbers[5] ville være uden for grænserne.',
      },
    }),
    b.bug({
      slug: 'off-by-one-loop',
      section: 'Out of Bounds',
      prompt: {
        en: 'The code should add up all five numbers, but it crashes. Mark the line with the bug.',
        da: 'Koden skal lægge alle fem tal sammen, men den crasher. Markér linjen med fejlen.',
      },
      code: 'int[] numbers = {10, 20, 30, 40, 50};\nint total = 0;\nfor (int i = 0; i <= numbers.length; i++) {\n    total += numbers[i];\n}\nSystem.out.println(total);',
      line: 3,
      explanation: {
        en: 'With `<=` the loop also runs with i = 5, and numbers[5] does not exist, so an ArrayIndexOutOfBoundsException is thrown. The condition must be `i < numbers.length`.',
        da: 'Med `<=` løber løkken også med i = 5, og numbers[5] findes ikke, så der kastes en ArrayIndexOutOfBoundsException. Betingelsen skal være `i < numbers.length`.',
      },
    }),
    b.matrix({
      slug: 'valid-or-crash',
      section: 'Out of Bounds',
      prompt: {
        en: '`int[] a = new int[4];` has been created. What does each access do?',
        da: '`int[] a = new int[4];` er oprettet. Hvad gør hvert udtryk?',
      },
      rows: [
        [{ en: '`a[0]`', da: '`a[0]`' }, 0],
        [{ en: '`a[3]`', da: '`a[3]`' }, 0],
        [{ en: '`a[4]`', da: '`a[4]`' }, 1],
        [{ en: '`a[-1]`', da: '`a[-1]`' }, 1],
      ],
      columns: [
        { en: 'Works', da: 'Virker' },
        { en: 'Crashes with an exception', da: 'Crasher med en undtagelse' },
      ],
      explanation: {
        en: 'An array of size 4 has the valid indexes 0, 1, 2 and 3. Anything else — including 4 and −1 — throws an ArrayIndexOutOfBoundsException at runtime.',
        da: 'Et array med størrelsen 4 har de gyldige indekser 0, 1, 2 og 3. Alt andet — også 4 og −1 — kaster en ArrayIndexOutOfBoundsException ved kørsel.',
      },
    }),

    // Arrays Have One Type
    b.single({
      slug: 'string-in-int',
      section: 'Arrays Have One Type',
      prompt: {
        en: 'What happens with this code?',
        da: 'Hvad sker der med denne kode?',
      },
      code: 'int[] numbers = new int[3];\n\nnumbers[0] = 10;\nnumbers[1] = "Hello";',
      options: [
        { en: 'It does not compile: an `int[]` can only hold int values.', da: 'Den kan ikke kompilere: et `int[]` kan kun rumme int-værdier.' },
        { en: 'It compiles; "Hello" is converted to a number.', da: 'Den kompilerer; "Hello" bliver konverteret til et tal.' },
        { en: 'It compiles; element 1 becomes null.', da: 'Den kompilerer; element 1 bliver null.' },
        { en: 'It compiles, but crashes when it runs.', da: 'Den kompilerer, men crasher, når den kører.' },
      ],
      answer: 0,
      explanation: {
        en: 'All elements must match the array\u2019s type. Assigning a String to an element of an `int[]` is a compile error, so the program never gets to run.',
        da: 'Alle elementer skal passe til arrayets type. Tildeles en String til et element i et `int[]`, er det en kompileringsfejl, så programmet kommer aldrig til at køre.',
      },
    }),
    b.categorise({
      slug: 'fits-or-error',
      section: 'Arrays Have One Type',
      prompt: {
        en: 'Sort each assignment by whether it compiles.',
        da: 'Sortér hver tildeling efter, om den kan kompilere.',
      },
      categories: [
        { en: 'Compiles', da: 'Kan kompilere' },
        { en: 'Compile error', da: 'Kompileringsfejl' },
      ],
      items: [
        [{ en: '`numbers[0] = 42;` with `int[] numbers`', da: '`numbers[0] = 42;` med `int[] numbers`' }, 0],
        [{ en: '`names[0] = "Alice";` with `String[] names`', da: '`names[0] = "Alice";` med `String[] names`' }, 0],
        [{ en: '`prices[0] = 19.50;` with `double[] prices`', da: '`prices[0] = 19.50;` med `double[] prices`' }, 0],
        [{ en: '`numbers[0] = "Hello";` with `int[] numbers`', da: '`numbers[0] = "Hello";` med `int[] numbers`' }, 1],
        [{ en: '`names[0] = 42;` with `String[] names`', da: '`names[0] = 42;` med `String[] names`' }, 1],
        [{ en: '`results[0] = "true";` with `boolean[] results`', da: '`results[0] = "true";` med `boolean[] results`' }, 1],
      ],
      explanation: {
        en: 'Every element must match the array\u2019s type: int into `int[]`, String into `String[]`, double into `double[]`. A "true" written with quotes is a String, not a boolean.',
        da: 'Alle elementer skal passe til arrayets type: int i `int[]`, String i `String[]`, double i `double[]`. En "true" med citattegn er en String, ikke en boolean.',
      },
    }),
    retire(b.single({
      slug: 'one-type-scenario',
      section: 'Arrays Have One Type',
      prompt: {
        en: 'You want to keep a student\u2019s name (String) and their three grades (int) together in one array. What is true?',
        da: 'Du vil samle en students navn (String) og tre karakterer (int) i ét array. Hvad er sandt?',
      },
      options: [
        { en: 'Use two arrays: an array has one type, so it cannot hold both.', da: 'Brug to arrays: et array har én type, så det kan ikke rumme begge dele.' },
        { en: 'Use an `int[]`; Java stores the name as a number.', da: 'Brug et `int[]`; Java gemmer navnet som et tal.' },
        { en: 'Use a `String[]`; the numbers are converted to text automatically.', da: 'Brug et `String[]`; tallene bliver automatisk lavet om til tekst.' },
        { en: 'Arrays can mix types freely; only lists are single-typed.', da: 'Arrays kan frit blande typer; kun lister har én type.' },
      ],
      answer: 0,
      explanation: {
        en: 'An array stores multiple values of one type, so name and grades go in two different arrays (or, later, in a record or an ArrayList of objects).',
        da: 'Et array gemmer flere værdier af én type, så navn og karakterer lægges i to forskellige arrays (eller senere i en record eller en ArrayList af objekter).',
      },
    })),
    b.single({
      slug: 'one-type-scenario-string-and-int',
      section: 'Arrays Have One Type',
      prompt: {
        en: 'Can a `String[]` or an `int[]` hold both a student\u2019s name and their integer grades while keeping the type of each?',
        da: 'Kan et `String[]` eller et `int[]` rumme både en students navn og deres heltalskarakterer med de oprindelige typer?',
      },
      options: [
        {
          en: 'No. An array holds one element type, so the name and the grades go in separate arrays (or, later, in a record).',
          da: 'Nej. Et array har én elementtype, så navnet og karaktererne lægges i to forskellige arrays (eller senere i en record).',
        },
        { en: 'Yes. A `String[]` can hold the name and the grades as text.', da: 'Ja. Et `String[]` kan rumme navnet og karaktererne som tekst.' },
        { en: 'Yes. An `int[]` can hold the grades and the name as a number.', da: 'Ja. Et `int[]` kan rumme karaktererne og navnet som et tal.' },
        { en: 'Yes. An `Object[]` can hold both without changing the types.', da: 'Ja. Et `Object[]` kan rumme begge dele uden at ændre typerne.' },
      ],
      answer: 0,
      explanation: {
        en: 'A `String[]` holds text and an `int[]` holds integers. Keep the name as a `String` and the grades in an `int[]`, or put both in a record. An `Object[]` can hold a name and boxed grades, but reading an element gives you the type `Object`.',
        da: 'Et `String[]` indeholder tekst, og et `int[]` indeholder heltal. Gem navnet som en `String` og karaktererne i et `int[]`, eller læg begge dele i en record. Et `Object[]` kan indeholde et navn og karakterer pakket som `Integer`, men når du læser et element, har det typen `Object`.',
      },
    }),

    // Reading Values Into an Array
    b.tokens({
      slug: 'numbering',
      section: 'Reading Values Into an Array',
      prompt: {
        en: 'Complete the prompt text so the user is asked for number 1, then 2, and so on — even though the index starts at 0.',
        da: 'Udfyld teksten, så brugeren bliver bedt om nummer 1, derefter 2 og så videre — selv om indekset starter på 0.',
      },
      code: 'void main() {\n    int[] numbers = new int[5];\n\n    for (int i = 0; i < numbers.length; i++) {\n        numbers[i] = Integer.parseInt(\n            IO.readln("Enter number " + {{slot}} + ": ")\n        );\n    }\n}',
      tokens: ['i', 'i + 1', 'i++', 'numbers[i]'],
      answers: { slot: 1 },
      explanation: {
        en: 'The index i runs from 0 to 4, but people count from 1, so the text shows `i + 1` while the value is still stored at numbers[i].',
        da: 'Indekset i løber fra 0 til 4, men man tæller fra 1, så teksten viser `i + 1`, mens værdien stadig gemmes på numbers[i].',
      },
    }),
    b.output({
      slug: 'fill-loop',
      section: 'Reading Values Into an Array',
      code: 'int[] numbers = new int[3];\n\nfor (int i = 0; i < numbers.length; i++) {\n    numbers[i] = (i + 1) * 10;\n}\n\nSystem.out.println(numbers[1]);',
      options: ['20', '10', '30', '0'],
      answer: 0,
      explanation: {
        en: 'The loop fills index 0 with 10, index 1 with 20 and index 2 with 30, so `numbers[1]` is 20. The array started with 0 on every slot, but every element was assigned in the loop.',
        da: 'Løkken fylder indeks 0 med 10, indeks 1 med 20 og indeks 2 med 30, så `numbers[1]` er 20. Arrayet startede med 0 på alle pladser, men alle elementer blev tildelt i løkken.',
      },
    }),
    b.single({
      slug: 'parse-readln',
      section: 'Reading Values Into an Array',
      prompt: {
        en: 'What does the program do in this line?',
        da: 'Hvad gør programmet i denne linje?',
      },
      code: 'numbers[i] = Integer.parseInt(IO.readln("Enter number: "));',
      options: [
        { en: 'It waits for a line of input, converts the text to an int, and stores it at index i.', da: 'Den venter på en linje input, laver teksten om til et int og gemmer den på indeks i.' },
        { en: 'It stores the text "Enter number" in the array.', da: 'Den gemmer teksten "Enter number" i arrayet.' },
        { en: 'It prints the array element and reads it back as text.', da: 'Den udskriver array-elementet og læser det ind igen som tekst.' },
        { en: 'It converts the whole array to an int.', da: 'Den laver hele arrayet om til et int.' },
      ],
      answer: 0,
      explanation: {
        en: 'IO.readln reads one line of input as text, Integer.parseInt converts that text to an int, and the value is stored at index i. The text in the parentheses is the prompt shown to the user.',
        da: 'IO.readln læser en linje input som tekst, Integer.parseInt laver teksten om til et int, og værdien gemmes på indeks i. Teksten i parenteserne er den tekst, brugeren ser.',
      },
    }),

    // Enhanced For-Loop / For-Each
    b.output({
      slug: 'print-each',
      section: 'Enhanced For-Loop / For-Each',
      code: 'int[] numbers = {10, 20, 30, 40, 50};\n\nfor (int number : numbers) {\n    System.out.println(number);\n}',
      options: ['10\n20\n30\n40\n50', '10 20 30 40 50', '0\n1\n2\n3\n4', '50\n40\n30\n20\n10'],
      answer: 0,
      explanation: {
        en: 'The for-each loop visits every element in order, and println puts each value on its own line. The loop variable holds the values, not the indexes.',
        da: 'For-each-løkken besøger alle elementer i rækkefølge, og println sætter hver værdi på sin egen linje. Løkkevariablen indeholder værdierne, ikke indekserne.',
      },
    }),
    b.output({
      slug: 'sum-prices',
      section: 'Enhanced For-Loop / For-Each',
      code: 'double[] prices = {19.50, 25.50, 12.75};\ndouble total = 0;\n\nfor (double price : prices) {\n    total += price;\n}\n\nSystem.out.println(total);',
      options: ['57.75', '19.50', '12.75', '0.0'],
      answer: 0,
      explanation: {
        en: 'The total starts at 0 and grows by each price as the loop runs through all of them: 19.50 + 25.50 + 12.75 = 57.75. The loop variable price is a new value each round, not one that overwrites the total.',
        da: 'Totalen starter på 0. Løkken lægger hver pris til: 19,50 + 25,50 + 12,75 = 57,75. Java udskriver `57.75` med punktum.',
      },
    }),
    b.output({
      slug: 'count-grades',
      section: 'Enhanced For-Loop / For-Each',
      code: "char[] grades = {'A', 'B', 'A', 'C', 'A'};\nint countA = 0;\n\nfor (char grade : grades) {\n    if (grade == 'A') {\n        countA++;\n    }\n}\n\nSystem.out.println(countA);",
      options: ['3', '5', '2', '1'],
      answer: 0,
      explanation: {
        en: 'countA starts at 0 and goes up by one every time the loop meets an \'A\'. There are three A\u2019s, so it prints 3.',
        da: 'countA starter på 0 og stiger med én, hver gang løkken møder et \'A\'. Der er tre A\u2019er, så den udskriver 3.',
      },
    }),
    retire(b.single({
      slug: 'numbering-needs-index',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'You must print each score with its number, like "Score 1: 85", "Score 2: 92". Which loop fits, and why?',
        da: 'Du skal udskrive hver score med dens nummer, som "Score 1: 85", "Score 2: 92". Hvilken løkke passer, og hvorfor?',
      },
      options: [
        { en: 'A regular for loop, because the numbering comes from the index.', da: 'En almindelig for-løkke, fordi nummereringen kommer fra indekset.' },
        { en: 'A for-each loop, because the numbering comes automatically.', da: 'En for-each-løkke, fordi nummereringen kommer automatisk.' },
        { en: 'A for-each loop, because it can print Strings.', da: 'En for-each-løkke, fordi den kan udskrive strenge.' },
        { en: 'A regular for loop, because for-each cannot read int arrays.', da: 'En almindelig for-løkke, fordi for-each ikke kan læse int-arrays.' },
      ],
      answer: 0,
      explanation: {
        en: 'A for-each loop gives only the values, so there is no counter to print. A regular for loop has the index i, which gives both the numbering (i + 1) and the element (scores[i]).',
        da: 'En for-each-løkke giver kun værdierne, så der er ingen tæller at udskrive. En almindelig for-løkke har indekset i, som giver både nummereringen (i + 1) og elementet (scores[i]).',
      },
    })),
    b.single({
      slug: 'numbering-needs-index-counter',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'You must print each score with its number, like "Score 1: 85", "Score 2: 92". Which loop fits best, and why?',
        da: 'Du skal udskrive hver score med dens nummer, som "Score 1: 85", "Score 2: 92". Hvilken løkke passer bedst, og hvorfor?',
      },
      options: [
        { en: 'A regular for loop, because the index gives the numbering and the element together.', da: 'En almindelig for-løkke, fordi indekset giver både nummereringen og elementet samlet.' },
        { en: 'A for-each loop, because the numbering comes automatically.', da: 'En for-each-løkke, fordi nummereringen kommer automatisk.' },
        { en: 'A for-each loop, because it can print Strings.', da: 'En for-each-løkke, fordi den kan udskrive strenge.' },
        { en: 'A regular for loop, because for-each cannot read int arrays.', da: 'En almindelig for-løkke, fordi for-each ikke kan læse int-arrays.' },
      ],
      answer: 0,
      explanation: {
        en: 'A for-each loop gives only the values, so the number would have to come from a separate counter. A regular for loop has the index i, which gives both the numbering (i + 1) and the element (scores[i]).',
        da: 'En for-each-løkke giver kun værdierne, så tallet skulle komme fra en separat tæller. En almindelig for-løkke har indekset i, som giver både nummereringen (i + 1) og elementet (scores[i]).',
      },
    }),
    b.bug({
      slug: 'foreach-copy',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'The code should double every element in the array, but afterwards the array is unchanged. Mark the line with the bug.',
        da: 'Koden skal fordoble alle elementer i arrayet, men bagefter er arrayet uændret. Markér linjen med fejlen.',
      },
      code: 'int[] numbers = {1, 2, 3, 4, 5};\nfor (int number : numbers) {\n    number *= 2;\n}\nSystem.out.println(numbers[0]);',
      line: 3,
      explanation: {
        en: 'The for-each variable is a copy of the current element, so `number *= 2` changes only the copy. To modify the array, write through the index: `numbers[i] *= 2;` in a regular for loop.',
        da: 'For-each-variablen er en kopi af det aktuelle element, så `number *= 2` ændrer kun kopien. Skal arrayet ændres, skal der skrives gennem indekset: `numbers[i] *= 2;` i en almindelig for-løkke.',
      },
    }),
    b.typed({
      slug: 'foreach-header',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'Write the for-each loop header that runs through `numbers`, using `number` as the loop variable.',
        da: 'Skriv for-each-løkkens hoved, så den løber gennem `numbers` med `number` som løkkevariabel.',
      },
      code: 'int[] numbers = {10, 20, 30};\nint total = 0;\n\n{{answer}} {\n    total += number;\n}',
      expected: 'for (int number : numbers)',
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30};\n        int total = 0;\n        {{answer}} {\n            total += number;\n        }\n        if (total != 60) throw new AssertionError("total: " + total);\n    }\n}',
      explanation: {
        en: 'A for-each header reads "for each number in numbers": the element type, a variable name, a colon, then the array. The colon can be read as "in".',
        da: 'Et for-each-hoved læses "for hver number i numbers": elementtypen, et variabelnavn, et kolon og derefter arrayet. Kolonet kan læses som "i".',
      },
    }),
    retire(b.matrix({
      slug: 'for-vs-foreach',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'Which loop fits each job?',
        da: 'Hvilken løkke passer til hver opgave?',
      },
      rows: [
        [{ en: 'Only the values are needed, not their indexes.', da: 'Kun værdierne skal bruges, ikke deres indekser.' }, 0],
        [{ en: 'Every element must be given a new value.', da: 'Alle elementer skal have en ny værdi.' }, 1],
        [{ en: 'A sum over all elements is being calculated.', da: 'Der beregnes en sum over alle elementer.' }, 0],
        [{ en: 'The elements must be visited from last to first.', da: 'Elementerne skal besøges fra sidste til første.' }, 1],
        [{ en: 'Each element must be compared with its neighbour.', da: 'Hvert element skal sammenlignes med sin nabo.' }, 1],
      ],
      columns: [
        { en: 'For-each loop', da: 'For-each-løkke' },
        { en: 'Regular `for` loop', da: 'Almindelig `for`-løkke' },
      ],
      explanation: {
        en: 'For-each fits when only the values matter: reading, sums and counts. A regular for loop is needed to modify elements, to go backwards, or when neighbours and indexes are involved.',
        da: 'For-each passer, når kun værdierne betyder noget: læsning, summer og optælling. En almindelig for-løkke skal bruges til at ændre elementer, gå baglæns, eller når naboer og indekser er involveret.',
      },
    })),
    b.matrix({
      slug: 'for-vs-foreach-next-element',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'Which loop fits each job best without keeping a separate index or storing an earlier element? When comparing with the next element, skip the last position.',
        da: 'Hvilken løkke passer bedst til hver opgave uden at gemme et separat indeks eller et tidligere element? Spring den sidste position over, når du sammenligner med det næste element.',
      },
      rows: [
        [{ en: 'Only the values are needed, not their indexes.', da: 'Kun værdierne skal bruges, ikke deres indekser.' }, 0],
        [{ en: 'Every element must be given a new value.', da: 'Alle elementer skal have en ny værdi.' }, 1],
        [{ en: 'A sum over all elements is being calculated.', da: 'Der beregnes en sum over alle elementer.' }, 0],
        [{ en: 'The elements must be visited from last to first.', da: 'Elementerne skal besøges fra sidste til første.' }, 1],
        [
          {
            en: 'Each element must be compared with the element that follows it.',
            da: 'Hvert element skal sammenlignes med det element, der følger det.',
          },
          1,
        ],
      ],
      columns: [
        { en: 'For-each loop', da: 'For-each-løkke' },
        { en: 'Regular `for` loop', da: 'Almindelig `for`-løkke' },
      ],
      explanation: {
        en: 'Use for-each when you only need the values. A regular `for` loop gives you an index to replace an element, move backwards, or read the element that follows it from `array[i + 1]`. A for-each loop can also compare neighbours if it saves the previous value.',
        da: 'Brug for-each, når du kun skal bruge værdierne. En almindelig `for`-løkke giver et indeks, som du kan bruge til at erstatte et element, gå baglæns eller læse det næste element med `array[i + 1]`. En for-each-løkke kan også sammenligne naboer, hvis den gemmer den foregående værdi.',
      },
    }),
    b.annotate({
      slug: 'foreach-anatomy',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'Label each marked part of the for-each loop.',
        da: 'Sæt den rigtige forklaring på hver markeret del af for-each-løkken.',
      },
      code: 'for (int number : numbers) {',
      targets: [
        { text: 'int number', label: 'the loop variable' },
        { text: ':', label: 'the colon' },
        { text: 'numbers', label: 'the array' },
      ],
      annotations: [
        { en: 'A temporary variable holding the current element; its type comes first', da: 'En midlertidig variabel med det aktuelle element; typen står først' },
        { en: 'Reads as "in"', da: 'Læses som "i"' },
        { en: 'The array whose elements are visited one by one', da: 'Det array, hvis elementer besøges ét ad gangen' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The header reads "for each number in numbers": the type and the temporary variable come first, the colon is read as "in", and the array being looped through comes last.',
        da: 'Hovedet læses "for each number in numbers": typen og den midlertidige variabel kommer først, kolonet læses som "i", og arrayet, der løbes igennem, kommer til sidst.',
      },
    }),
    retire(b.multi({
      slug: 'foreach-facts',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'Which statements about the for-each loop are true? Select all that apply.',
        da: 'Hvilke udsagn om for-each-løkken er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'The loop variable is a copy of the current element.', da: 'Løkkevariablen er en kopi af det aktuelle element.' },
        { en: 'Changing the loop variable changes the array.', da: 'Ændres løkkevariablen, ændres arrayet.' },
        { en: 'The loop runs once for every element in the array.', da: 'Løkken kører én gang for hvert element i arrayet.' },
        { en: 'The loop variable holds the element\u2019s index.', da: 'Løkkevariablen indeholder elementets indeks.' },
        { en: 'Calculating a sum over all elements is a natural for-each job.', da: 'At beregne en sum over alle elementer er en naturlig opgave for for-each.' },
      ],
      answers: [0, 2, 4],
      explanation: {
        en: 'The loop visits every element once and is made for reading values, for example for sums. The variable is a copy of the element — not the index — so changing it never changes the array.',
        da: 'Løkken besøger hvert element én gang og er lavet til at læse værdier, for eksempel til summer. Variablen er en kopi af elementet — ikke indekset — så ændres den, ændres arrayet ikke.',
      },
    })),
    b.multi({
      slug: 'foreach-facts-loop-variable',
      section: 'Enhanced For-Loop / For-Each',
      prompt: {
        en: 'Which statements about the for-each loop and its loop variable are true? Select all that apply.',
        da: 'Hvilke udsagn om for-each-løkken og dens løkkevariabel er sande? Vælg alle, der passer.',
      },
      options: [
        { en: 'Each iteration copies the value or the reference into the loop variable.', da: 'For hver iteration kopieres værdien eller referencen til løkkevariablen.' },
        { en: 'Changing the loop variable changes the array.', da: 'Ændres løkkevariablen, ændres arrayet.' },
        { en: 'The loop runs once for every element in the array, if it completes normally.', da: 'Løkken kører én gang for hvert element i arrayet, hvis den kører til ende.' },
        { en: 'The loop variable holds the element\u2019s index.', da: 'Løkkevariablen indeholder elementets indeks.' },
        { en: 'Calculating a sum over all elements is a natural for-each job.', da: 'At beregne en sum over alle elementer er en naturlig opgave for for-each.' },
      ],
      answers: [0, 2, 4],
      explanation: {
        en: 'The loop visits every element once if it completes normally, and it is made for reading values, for example for sums. Each iteration copies the value or the reference into the loop variable — not the index — so a new assignment to the loop variable leaves the array slot alone.',
        da: 'Løkken besøger hvert element én gang, hvis den kører til ende, og den er lavet til at læse værdier, for eksempel til summer. For hver iteration kopieres værdien eller referencen til løkkevariablen — ikke indekset — så en ny tildeling til løkkevariablen ændrer ikke elementet på den tilsvarende plads i arrayet.',
      },
    }),

    // Printing Arrays
    retire(b.single({
      slug: 'direct-print',
      section: 'Printing Arrays',
      prompt: {
        en: 'What does this print?',
        da: 'Hvad udskriver dette?',
      },
      code: 'int[] numbers = {1, 2, 3, 4, 5};\n\nSystem.out.println(numbers);',
      options: [
        { en: 'Something like [I@1b6d3586 — the type and an id, not the values', da: 'Noget som [I@1b6d3586 — typen og et id, ikke værdierne' },
        { en: '[1, 2, 3, 4, 5]', da: '[1, 2, 3, 4, 5]' },
        { en: '12345', da: '12345' },
        { en: '1 2 3 4 5', da: '1 2 3 4 5' },
      ],
      answer: 0,
      explanation: {
        en: 'Printing the array variable directly does not show the contents — you get the internal type and id, something like [I@1b6d3586. To print the values nicely, use Arrays.toString(numbers).',
        da: 'Udskriver man array-variablen direkte, vises indholdet ikke — man får den interne type og et id, noget som [I@1b6d3586. Skal værdierne udskrives pænt, bruges Arrays.toString(numbers).',
      },
    })),
    b.single({
      slug: 'direct-print-hash-code',
      section: 'Printing Arrays',
      prompt: {
        en: 'What does this call to `println()` print?',
        da: 'Hvad udskriver dette kald til `println()`?',
      },
      code: 'int[] numbers = {1, 2, 3, 4, 5};\n\nSystem.out.println(numbers);',
      options: [
        { en: 'Something like [I@1b6d3586 — the type and a hexadecimal hash code, not the values', da: 'Noget som [I@1b6d3586 — typen og en hashkode i hexadecimal form, ikke værdierne' },
        { en: '[1, 2, 3, 4, 5]', da: '[1, 2, 3, 4, 5]' },
        { en: '12345', da: '12345' },
        { en: '1 2 3 4 5', da: '1 2 3 4 5' },
      ],
      answer: 0,
      explanation: {
        en: 'For this `int[]`, `println()` shows a type identifier and a hexadecimal hash code, such as `[I@1b6d3586`. Use `Arrays.toString(numbers)` to display the elements.',
        da: 'For dette `int[]` viser `println()` en typebetegnelse og en hashkode i hexadecimal form, f.eks. `[I@1b6d3586`. Brug `Arrays.toString(numbers)` for at vise elementerne.',
      },
    }),
    b.output({
      slug: 'tostring',
      section: 'Printing Arrays',
      code: 'int[] numbers = {1, 2, 3, 4, 5};\n\nSystem.out.println(Arrays.toString(numbers));',
      options: ['[1, 2, 3, 4, 5]', '12345', '1 2 3 4 5', '[I@1b6d3586'],
      answer: 0,
      explanation: {
        en: 'Arrays.toString(numbers) formats the whole array as one String: the elements in square brackets, separated by ", ". In a real program the class needs `import java.util.Arrays;`.',
        da: '`Arrays.toString(numbers)` samler alle elementerne i én streng med kantede parenteser og komma mellem værdierne. Importér `java.util.Arrays` for at bruge det korte klassenavn.',
      },
    }),
    b.typed({
      slug: 'tostring-statement',
      section: 'Printing Arrays',
      prompt: {
        en: 'Complete the code so the array is printed nicely, like [1, 2, 3, 4, 5]. Write one statement.',
        da: 'Udfyld koden, så arrayet udskrives pænt, som [1, 2, 3, 4, 5]. Skriv én sætning.',
      },
      code: 'import java.util.Arrays;\n\nint[] numbers = {1, 2, 3, 4, 5};\n{{answer}}',
      expected: 'System.out.println(Arrays.toString(numbers));',
      alternatives: ['System.out.print(Arrays.toString(numbers));'],
      codeCheck:
        'import java.io.ByteArrayOutputStream;\nimport java.io.PrintStream;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3, 4, 5};\n        ByteArrayOutputStream buffer = new ByteArrayOutputStream();\n        PrintStream original = System.out;\n        System.setOut(new PrintStream(buffer));\n        {{answer}}\n        System.out.flush();\n        System.setOut(original);\n        String printed = buffer.toString().trim();\n        if (!printed.equals("[1, 2, 3, 4, 5]")) {\n            throw new AssertionError("printed: " + printed);\n        }\n    }\n}',
      explanation: {
        en: 'Arrays.toString(numbers) turns the array into the text "[1, 2, 3, 4, 5]", which println can print. Printing numbers directly would show something like [I@1b6d3586.',
        da: 'Arrays.toString(numbers) laver arrayet om til teksten "[1, 2, 3, 4, 5]", som println kan udskrive. Udskrives numbers direkte, vises noget som [I@1b6d3586.',
      },
    }),

    // Multi-Dimensional Arrays
    b.output({
      slug: 'access-2d',
      section: 'Multi-Dimensional Arrays',
      code: 'int[][] numbers = {\n    {10, 20, 30},\n    {40, 50, 60},\n    {70, 80, 90}\n};\n\nSystem.out.println(numbers[1][2]);',
      options: ['60', '50', '30', '80'],
      answer: 0,
      explanation: {
        en: '`numbers[1]` is the second row, {40, 50, 60}, and [2] is its third element: 60. Both indexes start at 0.',
        da: '`numbers[1]` er den anden række, {40, 50, 60}, og [2] er dens tredje element: 60. Begge indekser starter på 0.',
      },
    }),
    b.single({
      slug: 'dims-3x4',
      section: 'Multi-Dimensional Arrays',
      prompt: {
        en: 'What does `int[][] matrix = new int[3][4];` create?',
        da: 'Hvad opretter `int[][] matrix = new int[3][4];`?',
      },
      options: [
        { en: 'An array with 3 rows and 4 columns, all with the value 0', da: 'Et array med 3 rækker og 4 kolonner, alle med værdien 0' },
        { en: 'An array with 4 rows and 3 columns, all with the value 0', da: 'Et array med 4 rækker og 3 kolonner, alle med værdien 0' },
        { en: 'An array with 3 rows and 4 columns, all null', da: 'Et array med 3 rækker og 4 kolonner, alle null' },
        { en: 'An array with 12 rows and 12 columns', da: 'Et array med 12 rækker og 12 kolonner' },
      ],
      answer: 0,
      explanation: {
        en: 'The first bracket is the number of rows, the second the number of columns: 3 rows and 4 columns. Because the element type is int, every cell starts at 0, not null.',
        da: 'Den første klamme er antallet af rækker, den anden antallet af kolonner: 3 rækker og 4 kolonner. Da elementtypen er int, starter hver celle på 0, ikke null.',
      },
    }),
    b.typed({
      slug: 'columns-expression',
      section: 'Multi-Dimensional Arrays',
      prompt: {
        en: 'Complete the statement so `columns` becomes the number of columns in the matrix.',
        da: 'Udfyld sætningen, så `columns` bliver antallet af kolonner i `matrix`.',
      },
      code: 'int[][] matrix = {\n    {1, 2, 3, 4},\n    {5, 6, 7, 8},\n    {9, 10, 11, 12}\n};\n\nint columns = {{answer}};',
      expected: 'matrix[0].length',
      alternatives: ['matrix[1].length', 'matrix[2].length'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        int[][] matrix = {\n            {1, 2, 3, 4},\n            {5, 6, 7, 8},\n            {9, 10, 11, 12}\n        };\n        int columns = {{answer}};\n        if (columns != 4) throw new AssertionError("columns: " + columns);\n    }\n}',
      explanation: {
        en: '`matrix.length` is the number of rows; the length of one row, `matrix[0].length`, is the number of columns. Any row works here, because all rows are the same length.',
        da: '`matrix.length` er antallet af rækker; længden af én række, `matrix[0].length`, er antallet af kolonner. Her kan enhver række bruges, da alle rækker er lige lange.',
      },
    }),
    b.output({
      slug: 'grid-print',
      section: 'Multi-Dimensional Arrays',
      code: 'int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\n\nfor (int row = 0; row < matrix.length; row++) {\n    for (int col = 0; col < matrix[row].length; col++) {\n        if (col > 0) {\n            System.out.print(" ");\n        }\n        System.out.print(matrix[row][col]);\n    }\n    System.out.println();\n}',
      options: ['1 2 3\n4 5 6\n7 8 9', '1 2 3 4 5 6 7 8 9', '123\n456\n789', '1 2 3\n1 2 3\n1 2 3'],
      answer: 0,
      explanation: {
        en: 'The outer loop walks through the rows; for each row the inner loop prints the row\u2019s elements separated by spaces, and println ends the line. `matrix[row]` follows the current row, so every row is printed.',
        da: 'Den ydre løkke går gennem rækkerne; for hver række udskriver den indre løkke rækkens elementer adskilt af mellemrum, og println afslutter linjen. `matrix[row]` følger den aktuelle række, så alle rækker udskrives.',
      },
    }),
    b.bug({
      slug: 'jagged-bound',
      section: 'Multi-Dimensional Arrays',
      prompt: {
        en: 'The code should print every element of every row, but it stops with an error. Mark the line with the bug.',
        da: 'Koden skal udskrive alle elementer i alle rækker, men den stopper med en fejl. Markér linjen med fejlen.',
      },
      code: 'int[][] numbers = {\n    {1, 2},\n    {3, 4, 5},\n    {6}\n};\n\nfor (int row = 0; row < numbers.length; row++) {\n    for (int col = 0; col < numbers[0].length; col++) {\n        System.out.print(numbers[row][col] + " ");\n    }\n    System.out.println();\n}',
      line: 8,
      explanation: {
        en: 'The rows have different lengths, so the inner bound must be `numbers[row].length`. With numbers[0].length the 3-element row is cut short, and numbers[2][1] throws an ArrayIndexOutOfBoundsException.',
        da: 'Rækkerne har forskellige længder, så den indre grænse skal være `numbers[row].length`. Med numbers[0].length klippes rækken med 3 elementer af, og numbers[2][1] kaster en ArrayIndexOutOfBoundsException.',
      },
    }),
    retire(b.matrix({
      slug: '2d-facts',
      section: 'Multi-Dimensional Arrays',
      prompt: {
        en: 'Is each statement about 2D arrays true or false?',
        da: 'Er hvert udsagn om 2D-arrays sandt eller falsk?',
      },
      rows: [
        [{ en: '`matrix.length` gives the number of rows.', da: '`matrix.length` giver antallet af rækker.' }, 0],
        [{ en: '`matrix[0].length` gives the number of elements in the first row.', da: '`matrix[0].length` giver antallet af elementer i første række.' }, 0],
        [{ en: 'Both indexes in `numbers[row][col]` start at 0.', da: 'Begge indekser i `numbers[row][col]` starter på 0.' }, 0],
        [{ en: 'In a jagged array, every row has the same length.', da: 'I et jagged array har alle rækker samme længde.' }, 1],
        [{ en: 'A 2D array is really an array of arrays.', da: 'Et 2D-array er i virkeligheden et array af arrays.' }, 0],
      ],
      explanation: {
        en: 'A 2D array is an array of arrays: matrix.length counts the rows, matrix[0].length the elements of the first row, and all indexes start at 0. In a jagged array the rows have different lengths.',
        da: 'Et 2D-array er et array af arrays: matrix.length tæller rækkerne og matrix[0].length elementerne i første række, og alle indekser starter på 0. I et jagged array har rækkerne forskellige længder.',
      },
    })),
    b.matrix({
      slug: '2d-facts-row-length',
      section: 'Multi-Dimensional Arrays',
      prompt: {
        en: 'Is each statement about 2D arrays true or false? Remember that a row can be null.',
        da: 'Er hvert udsagn om 2D-arrays sandt eller falsk? Husk, at en række kan være null.',
      },
      rows: [
        [{ en: '`matrix.length` gives the number of rows.', da: '`matrix.length` giver antallet af rækker.' }, 0],
        [
          {
            en: '`matrix[0].length` gives the number of elements in the first row, if that row is not null.',
            da: '`matrix[0].length` giver antallet af elementer i første række, hvis den række ikke er null.',
          },
          0,
        ],
        [{ en: 'Both indexes in `numbers[row][col]` start at 0.', da: 'Begge indekser i `numbers[row][col]` starter på 0.' }, 0],
        [
          {
            en: 'In an array whose rows have different lengths, every row has the same length.',
            da: 'I et array med rækker af forskellig længde har alle rækker samme længde.',
          },
          1,
        ],
        [{ en: 'A 2D array is really an array of arrays.', da: 'Et 2D-array er i virkeligheden et array af arrays.' }, 0],
      ],
      explanation: {
        en: 'A 2D array is an array of arrays: matrix.length counts the rows, matrix[0].length the elements of the first row as long as that row is not null, and all indexes start at 0. In an array whose rows have different lengths, the rows do not have the same length.',
        da: 'Et 2D-array er et array af arrays: matrix.length tæller rækkerne, matrix[0].length elementerne i første række, så længe den række ikke er null, og alle indekser starter på 0. I et array med rækker af forskellig længde har rækkerne ikke samme længde.',
      },
    }),
    b.output({
      slug: 'deeptostring',
      section: 'Multi-Dimensional Arrays',
      code: 'int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\n\nSystem.out.println(Arrays.deepToString(matrix));',
      options: ['[[1, 2, 3], [4, 5, 6], [7, 8, 9]]', '[1, 2, 3, 4, 5, 6, 7, 8, 9]', '1 2 3 4 5 6 7 8 9', '[I@1b6d3586'],
      answer: 0,
      explanation: {
        en: 'Arrays.deepToString() is the multi-dimensional version of Arrays.toString(): one bracketed list per row, inside an outer pair of square brackets. Arrays.toString() alone would show the row hash codes, not the values.',
        da: 'Arrays.deepToString() er den flerdimensionelle udgave af Arrays.toString(): én liste i klammer pr. række, inde i et ydre par kantede parenteser. Arrays.toString() alene ville vise rækkerne som hashkoder i hexadecimal form, ikke værdierne.',
      },
    }),
    b.output({
      slug: 'three-d-access',
      section: 'Multi-Dimensional Arrays',
      prompt: {
        en: 'A 3D array can be read as [depth][row][column].',
        da: 'Et 3D-array kan læses som [dybde][række][kolonne].',
      },
      code: 'int[][][] cube = new int[2][3][4];\n\ncube[0][0][0] = 1;\ncube[1][2][3] = 100;\n\nSystem.out.println(cube[0][0][0]);\nSystem.out.println(cube[1][2][3]);',
      options: ['1\n100', '100\n1', '0\n0', '1\n0'],
      answer: 0,
      explanation: {
        en: 'The three indexes reach one cell: the first picks depth, the second row and the third column. Both assigned cells keep their values, so the program prints 1 and 100.',
        da: 'De tre indekser peger på én celle: det første vælger dybde, det andet række og det tredje kolonne. Begge tildelte celler beholder deres værdier, så programmet udskriver 1 og 100.',
      },
    }),
  ],
};
