import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.css.14-custom-properties';
const b = poolBuilder('web1', noteId, ['web1.css-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Declaration and substitution
    b.single({
      slug: 'names-are-case-sensitive',
      section: 'Declaration and substitution',
      prompt: {
        en: 'What is the button’s background colour?',
        da: 'Hvad bliver knappens baggrundsfarve?',
      },
      code: ':root {\n    --brand: #1d4ed8;\n}\n\n.button {\n    background-color: var(--Brand, red);\n}',
      language: 'css',
      options: [
        {
          en: 'Red, because `--Brand` is a different name from `--brand` and is missing.',
          da: 'Rød, fordi `--Brand` er et andet navn end `--brand` og mangler.',
        },
        { en: 'Blue, because custom property names ignore case.', da: 'Blå, fordi navne på custom properties ignorerer store og små bogstaver.' },
        { en: 'Transparent, because a fallback cannot be a colour name.', da: 'Gennemsigtig, fordi en fallback ikke kan være et farvenavn.' },
        { en: 'The browser’s default button colour, because `var()` failed.', da: 'Browserens standardknapfarve, fordi `var()` fejlede.' },
      ],
      answer: 0,
      explanation: {
        en: 'Custom property names are case-sensitive, so `var(--Brand)` does not find `--brand`. The fallback `red` is used because the referenced property is missing.',
        da: 'Navne på custom properties skelner mellem store og små bogstaver, så `var(--Brand)` finder ikke `--brand`. Fallbacken `red` bruges, fordi den refererede egenskab mangler.',
      },
    }),
    b.multi({
      slug: 'syntax-facts',
      section: 'Declaration and substitution',
      prompt: {
        en: 'Which statements about custom properties are correct? Select all that apply.',
        da: 'Hvilke udsagn om custom properties er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'Their names begin with two hyphens.', da: 'Deres navne begynder med to bindestreger.' },
        { en: 'Their names are case-sensitive.', da: 'Deres navne skelner mellem store og små bogstaver.' },
        {
          en: 'An unregistered custom property stores a token sequence rather than enforcing a property type.',
          da: 'En ikke-registreret custom property gemmer en token-sekvens i stedet for at håndhæve en egenskabstype.',
        },
        { en: 'A custom property must be declared inside `:root`.', da: 'En custom property skal deklareres inde i `:root`.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Custom properties are named with `--`, are case-sensitive and store token sequences. They can be declared on any element, and validity is checked after substitution in the receiving declaration.',
        da: 'Custom properties navngives med `--`, skelner mellem store og små bogstaver og gemmer token-sekvenser. De kan deklareres på ethvert element, og gyldigheden kontrolleres efter substitutionen i den modtagende deklaration.',
      },
    }),
    { ...b.typed({
      slug: 'define-space',
      section: 'Declaration and substitution',
      prompt: {
        en: 'Write the declaration that defines a custom property named `--space` with the value `1rem`.',
        da: 'Skriv deklarationen, der definerer en custom property med navnet `--space` og værdien `1rem`.',
      },
      code: ':root {\n{{answer}}\n}',
      expected: '--space: 1rem;',
      alternatives: ['--space: 1rem', '--space:1rem;', '--space:1rem'],
      language: 'css',
      explanation: {
        en: 'A custom property is declared like any other property, but its name starts with `--`. The stored value is later read with `var(--space)`.',
        da: 'En custom property deklareres som en almindelig egenskab, men navnet begynder med `--`. Den gemte værdi læses senere med `var(--space)`.',
      },
    }), retired: true },
    b.typed({
      slug: 'set-space-value',
      section: 'Declaration and substitution',
      prompt: {
        en: 'Fill in the value of the custom property --space so it stores a length of one rem.',
        da: 'Udfyld værdien for den brugerdefinerede egenskab --space, så den gemmer længden én rem.',
      },
      code: ':root {\n    --space: {{answer}};\n}',
      expected: '1rem',
      language: 'css',
      explanation: {
        en: '--space: 1rem assigns the value 1rem. You can later substitute it with var(--space). Custom property names are case-sensitive.',
        da: '--space: 1rem tildeler værdien 1rem. Brug var(--space) til at indsætte værdien senere. Navnene skelner mellem store og små bogstaver.',
      },
    }),
    b.match({
      slug: 'parts-of-a-custom-property',
      section: 'Declaration and substitution',
      prompt: {
        en: 'Match each piece of code to its role.',
        da: 'Match hvert stykke kode med dets rolle.',
      },
      pairs: [
        [{ code: '--radius: 0.75rem' }, { en: 'A custom property declaration', da: 'En deklaration af en custom property' }],
        [{ code: 'var(--radius)' }, { en: 'Substitutes the stored value', da: 'Indsætter den gemte værdi' }],
        [{ code: 'var(--ink, #0f172a)' }, { en: 'Provides a fallback', da: 'Angiver en fallback' }],
        [{ code: ':root' }, { en: 'The document’s root element', da: 'Dokumentets rod-element' }],
      ],
      explanation: {
        en: 'The declaration stores a token sequence, `var()` substitutes it, the second argument is a fallback, and `:root` is the root element whose custom properties reach the whole document.',
        da: 'Deklarationen gemmer en token-sekvens, `var()` indsætter den, det andet argument er en fallback, og `:root` er rod-elementet, hvis custom properties når hele dokumentet.',
      },
    }),

    // Scope and inheritance
    b.single({
      slug: 'dark-panel-override',
      section: 'Scope and inheritance',
      prompt: {
        en: 'One `.card` sits inside `.dark-panel`, and another `.card` is elsewhere on the page. How do they look?',
        da: 'Det ene `.card` ligger inde i `.dark-panel`, og det andet `.card` står et andet sted på siden. Hvordan ser de ud?',
      },
      code: ':root {\n    --surface: white;\n    --ink: #1f2937;\n}\n\n.dark-panel {\n    --surface: #111827;\n    --ink: #f9fafb;\n}\n\n.card {\n    background-color: var(--surface);\n    color: var(--ink);\n}',
      language: 'css',
      options: [
        {
          en: 'The card inside the panel is dark with light text; the other card uses the root colours.',
          da: 'Kortet inde i panelet er mørkt med lys tekst; det andet kort bruger rodens farver.',
        },
        {
          en: 'Both cards are dark, because values on `:root` always win.',
          da: 'Begge kort er mørke, fordi værdier på `:root` altid vinder.',
        },
        {
          en: 'Both cards use the root colours, because a descendant cannot override inherited custom properties.',
          da: 'Begge kort bruger rodens farver, fordi en efterkommer ikke kan tilsidesætte nedarvede custom properties.',
        },
        {
          en: 'The card inside the panel keeps the root colours, because custom properties do not inherit.',
          da: 'Kortet inde i panelet beholder rodens farver, fordi custom properties ikke nedarves.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Custom properties inherit, and the declarations on `.dark-panel` override the inherited values for its subtree. Redeclarations participate in the cascade like other declarations.',
        da: 'Custom properties nedarves, og deklarationerne på `.dark-panel` tilsidesætter de nedarvede værdier for dens undertræ. Nydeklarationer deltager i cascade som andre deklarationer.',
      },
    }),
    b.matrix({
      slug: 'inheritance-facts',
      section: 'Scope and inheritance',
      prompt: {
        en: 'Is each statement about the scope of custom properties true or false?',
        da: 'Er hvert udsagn om scope for custom properties sandt eller falsk?',
      },
      rows: [
        [{ en: 'Custom properties normally inherit.', da: 'Custom properties nedarves normalt.' }, 0],
        [
          {
            en: 'A value on `:root` is available to descendants unless it is overridden.',
            da: 'En værdi på `:root` er tilgængelig for efterkommere, medmindre den tilsidesættes.',
          },
          0,
        ],
        [
          {
            en: 'A value declared on one card is also visible to a sibling card.',
            da: 'En værdi, der er deklareret på det ene kort, er også synlig for et søskendekort.',
          },
          1,
        ],
        [
          {
            en: 'A custom property declared on a child overrides the inherited value for that child’s subtree.',
            da: 'En custom property, der er deklareret på et barn, tilsidesætter den nedarvede værdi for barnets undertræ.',
          },
          0,
        ],
      ],
      explanation: {
        en: 'Inheritance follows the element tree downward, never sideways to siblings. A declaration on an element becomes the value its descendants inherit.',
        da: 'Nedarving følger elementtræet nedad, aldrig sidelæns til søskende. En deklaration på et element bliver den værdi, dets efterkommere nedarver.',
      },
    }),

    // Fallback values
    b.single({
      slug: 'fallback-when-missing',
      section: 'Fallback values',
      prompt: {
        en: 'When is the second argument of `var(--ink, #0f172a)` used?',
        da: 'Hvornår bruges det andet argument i `var(--ink, #0f172a)`?',
      },
      options: [
        {
          en: 'When `--ink` is missing or has the guaranteed-invalid value.',
          da: 'Når `--ink` mangler eller har den garanteret ugyldige værdi.',
        },
        {
          en: 'Whenever `--ink` has a value of the wrong type for the property.',
          da: 'Hver gang `--ink` har en værdi af den forkerte type til egenskaben.',
        },
        { en: 'Only when `--ink` is inherited from `:root`.', da: 'Kun når `--ink` er nedarvet fra `:root`.' },
        { en: 'Whenever the browser does not support custom properties.', da: 'Hver gang browseren ikke understøtter custom properties.' },
      ],
      answer: 0,
      explanation: {
        en: 'The fallback is used when the referenced property is missing or guaranteed-invalid. It does not repair a value that exists but has the wrong type for the receiving property.',
        da: 'Fallbacken bruges, når den refererede egenskab mangler eller er garanteret ugyldig. Den reparerer ikke en værdi, der findes, men har den forkerte type til den modtagende egenskab.',
      },
    }),
    b.single({
      slug: 'wrong-type-fallback',
      section: 'Fallback values',
      prompt: {
        en: 'The parent of `.message` has purple text. Which answer explains the text colour inside `.message`?',
        da: 'Forældreelementet til `.message` har lilla tekst. Hvilket svar forklarer tekstfarven i `.message`?',
      },
      code: '.message {\n    --space: 10px;\n    color: green;\n    color: var(--space, red);\n}',
      language: 'css',
      options: [
        {
          en: 'The inherited colour, because `color: 10px` is invalid at computed-value time and behaves like `unset`.',
          da: 'Den nedarvede farve, fordi `color: 10px` er ugyldig på computed-value-tidspunktet og opfører sig som `unset`.',
        },
        { en: 'Red, because `10px` is not a colour and the fallback applies.', da: 'Rød, fordi `10px` ikke er en farve, og fallbacken bruges.' },
        { en: 'Green, because the earlier declaration is restored.', da: 'Grøn, fordi den tidligere deklaration gendannes.' },
        { en: 'Black, because invalid declarations fall back to the initial colour.', da: 'Sort, fordi ugyldige deklarationer falder tilbage til den oprindelige farve.' },
      ],
      answer: 0,
      explanation: {
        en: '`--space` exists, so `10px` is substituted and the fallback is not used. The resulting `color: 10px` is invalid at computed-value time, behaves like `unset` and inherits; the earlier `green` is not restored.',
        da: '`--space` findes, så `10px` indsættes, og fallbacken bruges ikke. Resultatet `color: 10px` er ugyldigt på computed-value-tidspunktet, opfører sig som `unset` og nedarves; den tidligere `green` gendannes ikke.',
      },
    }),
    b.single({
      slug: 'nested-fallback',
      section: 'Fallback values',
      prompt: {
        en: 'Neither `--border` nor `--brand` is defined. What is the border colour?',
        da: 'Hverken `--border` eller `--brand` er defineret. Hvilken farve får kanten?',
      },
      code: '.card {\n    border-color: var(--border, var(--brand, blue));\n}',
      language: 'css',
      options: [
        { en: 'Blue, from the innermost fallback', da: 'Blå, fra den inderste fallback' },
        { en: 'The browser’s default border colour, because nested fallbacks are invalid', da: 'Browserens standardkantfarve, fordi indlejrede fallbacks er ugyldige' },
        { en: 'Transparent, because two `var()` calls cancel each other', da: 'Gennemsigtig, fordi to `var()`-kald ophæver hinanden' },
        { en: 'The inherited colour, because the outer fallback is missing', da: 'Den nedarvede farve, fordi den ydre fallback mangler' },
      ],
      answer: 0,
      explanation: {
        en: 'A fallback may itself contain `var()`. When `--border` is missing, the browser evaluates `var(--brand, blue)`; with `--brand` also missing, `blue` is used.',
        da: 'En fallback må selv indeholde `var()`. Når `--border` mangler, evaluerer browseren `var(--brand, blue)`; også `--brand` mangler, så `blue` bruges.',
      },
    }),
    b.single({
      slug: 'dependency-cycle',
      section: 'Fallback values',
      prompt: {
        en: 'What text colour does .box get?',
        da: 'Hvilken tekstfarve får .box?',
      },
      code: ':root {\n    --a: var(--b);\n    --b: var(--a);\n}\n\n.box {\n    color: var(--a, red);\n}',
      language: 'css',
      options: [
        {
          en: 'Red, because the cycle makes `--a` invalid and the fallback applies.',
          da: 'Rød, fordi cyklussen gør `--a` ugyldig, og fallbacken bruges.',
        },
        { en: 'The inherited colour, because cycles cannot use fallbacks.', da: 'Den nedarvede farve, fordi cyklusser ikke kan bruge fallbacks.' },
        { en: 'Black, because invalid custom properties become the initial value.', da: 'Sort, fordi ugyldige custom properties bliver den oprindelige værdi.' },
        { en: 'Transparent, because `var(--a)` resolves to nothing.', da: 'Gennemsigtig, fordi `var(--a)` ikke giver nogen værdi.' },
      ],
      answer: 0,
      explanation: {
        en: 'An unresolved dependency cycle in unregistered properties produces the guaranteed-invalid value. `var(--a, red)` therefore falls back to `red`.',
        da: 'En uopløst afhængighedscyklus i ikke-registrerede egenskaber giver den garanteret ugyldige værdi. `var(--a, red)` falder derfor tilbage til `red`.',
      },
    }),

    // Calculations
    { ...b.typed({
      slug: 'double-the-gap',
      section: 'Calculations',
      prompt: {
        en: 'Write a padding declaration that is twice the value of `--gap`. Put the arithmetic in the correct function.',
        da: 'Skriv en padding-deklaration, der er dobbelt så stor som værdien af `--gap`. Sæt regneoperationen i den rigtige funktion.',
      },
      code: '.card {\n{{answer}}\n}',
      expected: 'padding: calc(var(--gap) * 2);',
      alternatives: [
        'padding: calc(2 * var(--gap));',
        'padding: calc(var(--gap)*2);',
        'padding: calc(var(--gap) * 2)',
        'padding: calc(2 * var(--gap))',
      ],
      language: 'css',
      explanation: {
        en: '`var()` can supply a value inside a function, but arithmetic must sit inside `calc()`. `var(--gap) * 2` outside a calculation is not a valid padding value.',
        da: '`var()` kan levere en værdi inde i en funktion, men regnearbejdet skal stå inde i `calc()`. `var(--gap) * 2` uden for en beregning er ikke en gyldig padding-værdi.',
      },
    }), retired: true },
    b.typed({
      slug: 'double-gap-factor',
      section: 'Calculations',
      prompt: {
        en: 'Assume --gap is a valid length. Fill in the multiplier so padding is twice that length.',
        da: 'Antag, at --gap indeholder en gyldig længde. Udfyld faktoren, så padding bliver dobbelt så stor.',
      },
      code: '.card {\n    padding: calc(var(--gap) * {{answer}});\n}',
      expected: '2',
      alternatives: ['2.0'],
      language: 'css',
      explanation: {
        en: 'var(--gap) supplies the length. calc() multiplies that length by 2.',
        da: 'var(--gap) indsætter længden. calc() ganger længden med 2.',
      },
    }),
    // Retired: the snippet read an undefined --gap; replaced by var-inside-repeat.v2.
    { ...b.single({
      slug: 'var-inside-repeat',
      section: 'Calculations',
      prompt: {
        en: '`--columns` is 3. What does this declaration produce?',
        da: '`--columns` er 3. Hvad giver denne deklaration?',
      },
      code: '.grid {\n    display: grid;\n    gap: var(--gap);\n    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));\n}',
      language: 'css',
      options: [
        { en: 'Three equal columns with a minimum of 0', da: 'Tre lige store kolonner med et minimum på 0' },
        { en: 'One column, because `var()` cannot appear inside `repeat()`', da: 'Én kolonne, fordi `var()` ikke kan stå inde i `repeat()`' },
        { en: 'A syntax error, because custom properties only work at the top level of a declaration', da: 'En syntaksfejl, fordi custom properties kun virker på topniveau i en deklaration' },
        { en: 'Three columns of zero width', da: 'Tre kolonner med nul i bredde' },
      ],
      answer: 0,
      explanation: {
        en: '`var()` substitutes its value inside functions as well as directly in a declaration. Here `repeat(3, minmax(0, 1fr))` creates three flexible columns.',
        da: '`var()` indsætter sin værdi inde i funktioner såvel som direkte i en deklaration. Her skaber `repeat(3, minmax(0, 1fr))` tre fleksible kolonner.',
      },
    }), retired: true },
    b.single({
      slug: 'var-inside-repeat.v2',
      section: 'Calculations',
      prompt: {
        en: '`:root` sets `--gap: 1rem` and `--columns: 3`. What does the `grid-template-columns` declaration produce?',
        da: '`:root` sætter `--gap: 1rem` og `--columns: 3`. Hvad giver `grid-template-columns`-deklarationen?',
      },
      code: ':root {\n    --gap: 1rem;\n    --columns: 3;\n}\n\n.grid {\n    display: grid;\n    gap: var(--gap);\n    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));\n}',
      language: 'css',
      options: [
        { en: 'Three equal columns with a minimum of 0', da: 'Tre lige store kolonner med et minimum på 0' },
        { en: 'One column, because `var()` cannot appear inside `repeat()`', da: 'Én kolonne, fordi `var()` ikke kan stå inde i `repeat()`' },
        { en: 'A syntax error, because custom properties only work at the top level of a declaration', da: 'En syntaksfejl, fordi custom properties kun virker på topniveau i en deklaration' },
        { en: 'Three columns of zero width', da: 'Tre kolonner med nul i bredde' },
      ],
      answer: 0,
      explanation: {
        en: '`var(--columns)` substitutes 3 inside `repeat()`, giving `repeat(3, minmax(0, 1fr))`: three equal flexible columns, each with a minimum of 0. The defined `--gap` supplies the row and column gap.',
        da: '`var(--columns)` indsætter 3 inde i `repeat()`, så resultatet er `repeat(3, minmax(0, 1fr))`: tre lige store fleksible kolonner med minimum 0. Den definerede `--gap` giver afstanden mellem rækker og kolonner.',
      },
    }),
    { ...b.single({
      slug: 'var-in-media-query',
      section: 'Calculations',
      prompt: {
        en: 'What happens to this media query?',
        da: 'Hvad sker der med denne media query?',
      },
      code: ':root {\n    --breakpoint: 48rem;\n}\n\n@media (min-width: var(--breakpoint)) {\n    .layout {\n        grid-template-columns: 1fr 2fr;\n    }\n}',
      language: 'css',
      options: [
        {
          en: 'It does not work; a media-query condition must use a literal value, not a custom property.',
          da: 'Den virker ikke; en media query-betingelse skal bruge en konkret værdi, ikke en custom property.',
        },
        { en: 'It works, because `:root` values are inherited everywhere.', da: 'Den virker, fordi værdier på `:root` nedarves overalt.' },
        { en: 'It works only if `--breakpoint` is registered with `@property`.', da: 'Den virker kun, hvis `--breakpoint` registreres med `@property`.' },
        { en: 'It works for print media but not for screens.', da: 'Den virker til print-medie, men ikke til skærme.' },
      ],
      answer: 0,
      explanation: {
        en: 'The media query cannot read `--breakpoint` from `:root`, because a media condition has no element to resolve custom properties against. Use a width value such as `48rem` or `calc(24rem * 2)` instead. The stored key keeps the older literal-value wording; a calculation is also valid.',
        da: 'Medieforespørgslen kan ikke læse `--breakpoint` fra `:root`, fordi en mediebetingelse ikke har et element at opløse brugerdefinerede egenskaber imod. Brug i stedet en breddeværdi som `48rem` eller `calc(24rem * 2)`. Det gemte facit beholder den ældre ordlyd om en konkret værdi; en beregning er også gyldig.',
      },
    }), retired: true },
    b.single({
      slug: 'var-media-query-condition',
      section: 'Calculations',
      prompt: {
        en: 'Can the min-width media feature use var(--breakpoint) as shown?',
        da: 'Kan min-width i denne media query bruge var(--breakpoint) som vist?',
      },
      code: ':root {\n    --breakpoint: 48rem;\n}\n\n@media (min-width: var(--breakpoint)) {\n    .layout {\n        grid-template-columns: 1fr 2fr;\n    }\n}',
      language: 'css',
      options: [
        { en: 'No. The media query cannot read a custom property from an element.', da: 'Nej. Media queryen kan ikke læse en brugerdefineret egenskab fra et element.' },
        { en: 'Yes, because :root values are inherited.', da: 'Ja, fordi værdier fra :root nedarves.' },
        { en: 'Only if --breakpoint is registered with @property.', da: 'Kun hvis --breakpoint registreres med @property.' },
        { en: 'Only for print media.', da: 'Kun ved udskrift.' },
      ],
      answer: 0,
      explanation: {
        en: 'var() substitutes element-specific values in declarations. This media condition has no element to read from. Use a valid breakpoint value such as 48rem or calc(24rem * 2).',
        da: 'var() indsætter værdier fra et bestemt element i deklarationer. Denne mediebetingelse har intet element at læse fra. Brug en gyldig grænseværdi som 48rem eller calc(24rem * 2).',
      },
    }),
    b.bug({
      slug: 'arithmetic-without-calc',
      section: 'Calculations',
      prompt: {
        en: 'The card’s padding is ignored. Mark the line with the bug.',
        da: 'Kortets padding ignoreres. Markér linjen med fejlen.',
      },
      code: '.card {\n    --gap: 1rem;\n    padding: var(--gap) * 2;\n}',
      line: 3,
      language: 'css',
      explanation: {
        en: 'Arithmetic must be inside a calculation function. Line 3 needs to read `padding: calc(var(--gap) * 2);`.',
        da: 'Regnearbejdet skal stå inde i en beregningsfunktion. Linje 3 skal være `padding: calc(var(--gap) * 2);`.',
      },
    }),

    // Themes
    b.multi({
      slug: 'theme-practices',
      section: 'Themes',
      prompt: {
        en: 'Which practices fit a theme approach with custom properties? Select all that apply.',
        da: 'Hvilke fremgangsmåder passer til en tema-tilgang med custom properties? Vælg alle, der passer.',
      },
      options: [
        {
          en: 'Define semantic names such as `--text` and `--surface` for roles rather than specific colours.',
          da: 'Definer semantiske navne som `--text` og `--surface` for roller i stedet for bestemte farver.',
        },
        {
          en: 'Override the palette under a selector such as `[data-theme="dark"]`.',
          da: 'Tilsidesæt paletten under en selector som `[data-theme="dark"]`.',
        },
        {
          en: 'Put `data-theme="dark"` on `<html>` so the inherited palette changes for the page.',
          da: 'Sæt `data-theme="dark"` på `<html>`, så den nedarvede palette ændres for siden.',
        },
        {
          en: 'Write every colour directly into each component so a theme can never override it.',
          da: 'Skriv hver farve direkte i hver komponent, så et tema aldrig kan tilsidesætte den.',
        },
        {
          en: 'Prefer preprocessor variables, because custom properties cannot change at runtime.',
          da: 'Foretræk præprocessorvariabler, fordi custom properties ikke kan ændres ved runtime.',
        },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Semantic names describe roles, and a palette can be overridden under a selector such as `[data-theme="dark"]` or by putting `data-theme="dark"` on `<html>`, whose descendants inherit the changed values. Hard-coded component colours and preprocessor variables cannot switch with the theme: the former bypass the tokens, and the latter are replaced before delivery.',
        da: 'Semantiske navne beskriver roller, og en palet kan tilsidesættes under en selector som `[data-theme="dark"]` eller ved at sætte `data-theme="dark"` på `<html>`, hvis efterkommere arver de ændrede værdier. Hårdkodede komponentfarver og præprocessorvariabler kan ikke skifte med temaet: de første omgår tokens, og de sidste erstattes før levering.',
      },
    }),
    // Retired: redundant with the code-based media-queries.prefers-color-scheme question.
    { ...b.single({
      slug: 'prefers-color-scheme',
      section: 'Themes',
      prompt: {
        en: 'A page must supply one palette for a user who prefers dark mode and another for a user who prefers light mode. Which mechanism fits?',
        da: 'En side skal levere én palette til en bruger, der foretrækker mørk tilstand, og en anden til en bruger, der foretrækker lys tilstand. Hvilken mekanisme passer?',
      },
      options: [
        { en: 'A `prefers-color-scheme` media query', da: 'En `prefers-color-scheme`-media query' },
        { en: 'The `:root` selector alone', da: 'Kun `:root`-selectoren' },
        { en: 'A `@font-face` rule', da: 'En `@font-face`-regel' },
        { en: 'The `color-scheme` property on every card', da: 'Egenskaben `color-scheme` på hvert kort' },
      ],
      answer: 0,
      explanation: {
        en: 'A `prefers-color-scheme` media query can supply values based on the user’s colour preference. `:root` alone cannot detect that preference.',
        da: 'En `prefers-color-scheme`-media query kan levere værdier ud fra brugerens farvepræference. `:root` alene kan ikke registrere den præference.',
      },
    }), retired: true },

    // Changing values with JavaScript
    b.single({
      slug: 'js-progress',
      section: 'Changing values with JavaScript',
      prompt: {
        en: 'Which JavaScript call makes the bar 72% wide through the inherited custom property?',
        da: 'Hvilket JavaScript-kald gør baren 72% bred via den nedarvede custom property?',
      },
      code: '.progress-bar {\n    width: var(--progress, 0%);\n}',
      language: 'css',
      options: [
        {
          en: '`document.documentElement.style.setProperty("--progress", "72%")`',
          da: '`document.documentElement.style.setProperty("--progress", "72%")`',
        },
        {
          en: '`document.documentElement.style.setProperty("progress", "72%")`',
          da: '`document.documentElement.style.setProperty("progress", "72%")`',
        },
        {
          en: '`document.documentElement.style.progress = "72%"`',
          da: '`document.documentElement.style.progress = "72%"`',
        },
        {
          en: '`document.documentElement.setAttribute("progress", "72%")`',
          da: '`document.documentElement.setAttribute("progress", "72%")`',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The custom property must be set with its `--` name through `style.setProperty`. The inline property on the root element then inherits to the progress bar.',
        da: 'Custom propertyen skal sættes med sit `--`-navn via `style.setProperty`. Den inline egenskab på rod-elementet nedarves derefter til statusbaren.',
      },
    }),
    b.typed({
      slug: 'set-progress-with-js',
      section: 'Changing values with JavaScript',
      prompt: {
        en: 'Write the statement that sets the custom property `--progress` to `72%` on the document’s root element.',
        da: 'Skriv sætningen, der sætter custom propertyen `--progress` til `72%` på dokumentets rod-element.',
      },
      code: '{{answer}}',
      expected: 'document.documentElement.style.setProperty("--progress", "72%");',
      alternatives: [
        'document.documentElement.style.setProperty("--progress", "72%")',
        "document.documentElement.style.setProperty('--progress', '72%');",
        "document.documentElement.style.setProperty('--progress', '72%')",
      ],
      language: 'javascript',
      codeCheck:
        'const calls = [];\nglobalThis.document = {\n    documentElement: {\n        style: {\n            setProperty(name, value) {\n                calls.push([name, value]);\n            }\n        }\n    }\n};\n\n{{answer}}\n\nif (calls.length !== 1) throw new Error("expected one setProperty call, got " + calls.length);\nif (calls[0][0] !== "--progress") throw new Error("wrong property name: " + calls[0][0]);\nif (calls[0][1] !== "72%") throw new Error("wrong value: " + calls[0][1]);',
      explanation: {
        en: 'Set the property on `document.documentElement.style` so it inherits from the root. Use the exact `--progress` name and a value with a unit, `"72%"`.',
        da: 'Sæt egenskaben på `document.documentElement.style`, så den nedarves fra roden. Brug det præcise navn `--progress` og en værdi med enhed, `"72%"`.',
      },
    }),
    b.single({
      slug: 'runtime-cascade',
      section: 'Changing values with JavaScript',
      prompt: {
        en: 'What can CSS custom properties do that preprocessor variables cannot?',
        da: 'Hvad kan CSS custom properties, som præprocessorvariabler ikke kan?',
      },
      options: [
        {
          en: 'Remain part of the browser’s cascade at runtime, so JavaScript can change them.',
          da: 'Forblive en del af browserens cascade ved runtime, så JavaScript kan ændre dem.',
        },
        { en: 'Be replaced before the stylesheet is delivered.', da: 'Blive erstattet, før stylesheetet leveres.' },
        { en: 'Avoid inheritance to descendant elements.', da: 'Undgå nedarving til efterkommere.' },
        { en: 'Work without a CSS declaration.', da: 'Virke uden en CSS-deklaration.' },
      ],
      answer: 0,
      explanation: {
        en: 'Preprocessor variables are replaced before delivery. Custom properties stay in the browser’s cascade and can be read and changed at runtime.',
        da: 'Præprocessorvariabler erstattes før levering. Custom properties bliver i browserens cascade og kan læses og ændres ved runtime.',
      },
    }),
    // Retired: one-line annotation was automatic; replaced by js-missing-dashes.v2.
    { ...b.bug({
      slug: 'js-missing-dashes',
      section: 'Changing values with JavaScript',
      prompt: {
        en: 'The progress bar does not change because `--progress` is never set. Mark the line with the bug.',
        da: 'Statusbaren ændrer sig ikke, fordi `--progress` aldrig bliver sat. Markér linjen med fejlen.',
      },
      code: 'document.documentElement.style.setProperty("progress", "72%");',
      line: 1,
      language: 'javascript',
      explanation: {
        en: 'The browser ignores progress because it is not a supported property name. Use --progress to set the custom property that var(--progress) reads.',
        da: 'Browseren ignorerer progress, fordi det ikke er et understøttet egenskabsnavn. Brug --progress for at sætte den brugerdefinerede egenskab, som var(--progress) læser.',
      },
    }), retired: true },
    b.bug({
      slug: 'js-missing-dashes.v2',
      section: 'Changing values with JavaScript',
      prompt: {
        en: 'The bar uses `width: var(--progress, 0%)` but stays at 0%. Mark the JavaScript line that fails to set the custom property.',
        da: 'Baren bruger `width: var(--progress, 0%)`, men forbliver på 0%. Markér den JavaScript-linje, der ikke sætter den brugerdefinerede egenskab.',
      },
      code: '// .progress-bar { width: var(--progress, 0%); }\nconst bar = document.querySelector(".progress-bar");\nconst current = getComputedStyle(bar).getPropertyValue("--progress");\nconst percent = 72;\ndocument.documentElement.style.setProperty("progress", `${percent}%`);\nconsole.log(current || "0%");',
      line: 5,
      language: 'javascript',
      explanation: {
        en: '`setProperty("progress", ...)` sets an unsupported normal property and is ignored. A custom property must keep its two leading hyphens: `setProperty("--progress", "72%")`. The other lines only declare, read or log values.',
        da: '`setProperty("progress", ...)` sætter en ikke-understøttet almindelig egenskab og ignoreres. En brugerdefineret egenskab skal beholde de to bindestreger: `setProperty("--progress", "72%")`. De øvrige linjer erklærer, læser eller logger kun værdier.',
      },
    }),
  ],
};
