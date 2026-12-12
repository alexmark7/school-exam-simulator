import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.09-equality-operators';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s03']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Simple Types
    b.single({
      slug: 'store-result-in-boolean',
      section: 'Simple Types',
      prompt: {
        en: 'You want to remember whether temperature equals 30 while the program runs. Which declaration stores that correctly?',
        da: 'Du vil gemme, om temperature er lig med 30, mens programmet kører. Hvilken deklaration gør det korrekt?',
      },
      options: [
        { en: 'boolean isWarm = temperature == 30;', da: 'boolean isWarm = temperature == 30;' },
        { en: 'int isWarm = temperature == 30;', da: 'int isWarm = temperature == 30;' },
        { en: 'String isWarm = temperature == 30;', da: 'String isWarm = temperature == 30;' },
        { en: 'double isWarm = temperature == 30;', da: 'double isWarm = temperature == 30;' },
      ],
      answer: 0,
      explanation: {
        en: 'An equality comparison always gives a boolean — true or false — so it must be stored in a boolean, or boxed into a Boolean. Of the listed declarations only the boolean one compiles: an int, a double or a String cannot hold it.',
        da: 'En lighedssammenligning giver altid en boolean — true eller false — så den skal gemmes i en boolean, eller pakkes i en Boolean. Af de viste deklarationer kompilerer kun den med boolean: en int, en double eller en String kan ikke rumme den.',
      },
    }),
    retire(b.matrix({
      slug: 'equality-facts',
      section: 'Simple Types',
      prompt: {
        en: 'Is each statement about the equality operators true or false?',
        da: 'Er hvert udsagn om lighedsoperatorerne sandt eller falsk?',
      },
      rows: [
        [{ en: 'The result of 5 == 5 is true.', da: 'Resultatet af 5 == 5 er true.' }, 0],
        [{ en: 'The result of 5 != 10 is false.', da: 'Resultatet af 5 != 10 er false.' }, 1],
        [{ en: 'Both == and != give a boolean result.', da: 'Både == og != giver et resultat af typen boolean.' }, 0],
        [{ en: 'The equality operators compare three values at a time.', da: 'Lighedsoperatorerne sammenligner tre værdier ad gangen.' }, 1],
        [{ en: '(a == b) and a == b give the same result.', da: '(a == b) og a == b giver samme resultat.' }, 0],
      ],
      explanation: {
        en: 'The equality operators each compare two values and give a boolean: == is true when the values are equal, != when they differ. The parentheses around a comparison are optional.',
        da: 'Lighedsoperatorerne sammenligner hver to værdier og giver en boolean: == er true, når værdierne er ens, != når de er forskellige. Parenteserne omkring en sammenligning er valgfrie.',
      },
    })),
    b.matrix({
      slug: 'equality-facts-standalone-condition',
      section: 'Simple Types',
      prompt: {
        en: 'Are these statements about `==` and `!=` true or false? Read the comparison of `a` and `b` as a whole expression, for example in a Boolean initializer or a condition.',
        da: 'Er udsagnene om `==` og `!=` sande eller falske? Læs sammenligningen af `a` og `b` som et helt udtryk, f.eks. som startværdi for en `boolean` eller i en betingelse.',
      },
      rows: [
        [{ en: 'The result of 5 == 5 is true.', da: 'Resultatet af 5 == 5 er true.' }, 0],
        [{ en: 'The result of 5 != 10 is false.', da: 'Resultatet af 5 != 10 er false.' }, 1],
        [{ en: 'Both == and != give a boolean result.', da: 'Både == og != giver et resultat af typen boolean.' }, 0],
        [{ en: 'The equality operators compare three values at a time.', da: 'Lighedsoperatorerne sammenligner tre værdier ad gangen.' }, 1],
        [{ en: 'A standalone condition can be written (a == b) or a == b.', da: 'En betingelse for sig selv kan skrives (a == b) eller a == b.' }, 0],
      ],
      explanation: {
        en: '== tests equality and != tests inequality. Both give a boolean. Parentheses are optional around the entire comparison in boolean equal = a == b;. In "Passed: " + (points == 100), they make Java do the comparison before joining the result to the text.',
        da: '== tester lighed, og != tester ulighed. Begge giver en boolean. Parenteser omkring hele sammenligningen er valgfrie i boolean equal = a == b;. I "Passed: " + (points == 100) sørger de for, at Java sammenligner først og derefter sætter resultatet sammen med teksten.',
      },
    }),
    b.output({
      slug: 'print-int-comparisons',
      section: 'Simple Types',
      code: 'int a = 5;\nint b = 5;\nint c = 10;\nSystem.out.println(a == c);\nSystem.out.println(a != c);',
      options: ['false\ntrue', 'true\nfalse', 'false\nfalse', 'true\ntrue'],
      answer: 0,
      explanation: {
        en: 'a == c compares 5 with 10 and gives false. a != c asks whether the values differ — they do — so it gives true.',
        da: 'a == c sammenligner 5 med 10 og giver false. a != c spørger, om værdierne er forskellige — det er de — så den giver true.',
      },
    }),
    b.output({
      slug: 'print-concatenated',
      section: 'Simple Types',
      code: 'int points = 100;\nSystem.out.println("Passed: " + (points == 100));',
      options: ['Passed: true', 'Passed: false', 'true', 'Passed: points == 100'],
      answer: 0,
      explanation: {
        en: 'points == 100 gives the boolean true, and + joins it onto the text, so the line prints Passed: true.',
        da: 'points == 100 giver boolean-værdien true, og + sætter den sammen med teksten, så linjen udskriver Passed: true.',
      },
    }),
    b.categorise({
      slug: 'sort-expressions',
      section: 'Simple Types',
      prompt: {
        en: 'Sort each expression by its value.',
        da: 'Sortér hvert udtryk efter dets værdi.',
      },
      categories: [
        { en: 'true', da: 'true' },
        { en: 'false', da: 'false' },
      ],
      items: [
        [{ en: '4 != 7', da: '4 != 7' }, 0],
        [{ en: '9 == 4', da: '9 == 4' }, 1],
        [{ en: "'x' == 'x'", da: "'x' == 'x'" }, 0],
        [{ en: '10 != 10', da: '10 != 10' }, 1],
        [{ en: '2.5 == 2.5', da: '2.5 == 2.5' }, 0],
        [{ en: "'a' != 'b'", da: "'a' != 'b'" }, 0],
      ],
      explanation: {
        en: '== gives true when the two values are equal, and != gives true when they differ. It works the same way for ints, doubles and chars.',
        da: '== giver true, når de to værdier er ens, og != giver true, når de er forskellige. Det virker på samme måde for int-, double- og char-værdier.',
      },
    }),
    retire(b.typed({
      slug: 'typed-equals-condition',
      section: 'Simple Types',
      prompt: {
        en: 'The method should report whether the score is exactly 100. Write the condition of the if statement.',
        da: 'Metoden skal fortælle, om score er præcis 100. Skriv betingelsen i if-sætningen.',
      },
      code: 'static boolean isPerfect(int score) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'score == 100',
      alternatives: ['(score == 100)', '100 == score'],
      codeCheck:
        'public class Main {\n    static boolean isPerfect(int score) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isPerfect(100)) throw new AssertionError("100 should be perfect");\n        if (isPerfect(99)) throw new AssertionError("99 should not be perfect");\n        if (isPerfect(-100)) throw new AssertionError("-100 should not be perfect");\n    }\n}',
      explanation: {
        en: '== compares the two values and gives the boolean the if needs. A single = would assign 100 to score instead of comparing.',
        da: '== sammenligner de to værdier og giver den boolean, som if skal bruge. Et enkelt = ville tildele 100 til score i stedet for at sammenligne.',
      },
    })),
    b.typed({
      slug: 'typed-equals-condition-comparison',
      section: 'Simple Types',
      prompt: {
        en: 'The method should report whether the score is exactly 100. Write the condition of the if statement with one comparison using the == operator.',
        da: 'Metoden skal fortælle, om score er præcis 100. Skriv betingelsen i if-sætningen med én sammenligning, der bruger ==-operatoren.',
      },
      code: 'static boolean isPerfect(int score) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'score == 100',
      alternatives: ['(score == 100)', '100 == score', '(100 == score)'],
      codeCheck:
        'public class Main {\n    static boolean isPerfect(int score) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isPerfect(100)) throw new AssertionError("100 should be perfect");\n        if (isPerfect(99)) throw new AssertionError("99 should not be perfect");\n        if (isPerfect(101)) throw new AssertionError("101 should not be perfect");\n        if (isPerfect(-100)) throw new AssertionError("-100 should not be perfect");\n    }\n}',
      explanation: {
        en: '== compares the two values and gives the boolean the if needs. A single = would assign 100 to score instead of comparing. The two values may be written in either order, with or without parentheses.',
        da: '== sammenligner de to værdier og giver den boolean, som if skal bruge. Et enkelt = ville tildele 100 til score i stedet for at sammenligne. De to værdier kan skrives i begge rækkefølger, med eller uden parenteser.',
      },
    }),
    retire(b.typed({
      slug: 'typed-not-equal-guard',
      section: 'Simple Types',
      prompt: {
        en: 'The method should report whether the guess differs from the secret number. Write the condition of the if statement.',
        da: 'Metoden skal fortælle, om gættet afviger fra det hemmelige tal. Skriv betingelsen i if-sætningen.',
      },
      code: 'static boolean isWrong(int guess, int secret) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'guess != secret',
      alternatives: ['(guess != secret)', 'secret != guess'],
      codeCheck:
        'public class Main {\n    static boolean isWrong(int guess, int secret) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isWrong(3, 7)) throw new AssertionError("3 against 7 is wrong");\n        if (isWrong(7, 7)) throw new AssertionError("equal values are not wrong");\n    }\n}',
      explanation: {
        en: '!= gives true when the two values differ, so the method returns true exactly when the guess is not the secret number.',
        da: '!= giver true, når de to værdier er forskellige, så metoden returnerer true præcis når gættet ikke er det hemmelige tal.',
      },
    })),
    b.typed({
      slug: 'typed-not-equal-guard-comparison',
      section: 'Simple Types',
      prompt: {
        en: 'The method should report whether the guess differs from the secret number. Write the condition of the if statement with one comparison using the != operator.',
        da: 'Metoden skal fortælle, om gættet afviger fra det hemmelige tal. Skriv betingelsen i if-sætningen med én sammenligning, der bruger !=-operatoren.',
      },
      code: 'static boolean isWrong(int guess, int secret) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'guess != secret',
      alternatives: ['(guess != secret)', 'secret != guess', '(secret != guess)'],
      codeCheck:
        'public class Main {\n    static boolean isWrong(int guess, int secret) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isWrong(3, 7)) throw new AssertionError("3 against 7 is wrong");\n        if (!isWrong(9, 7)) throw new AssertionError("9 against 7 is wrong");\n        if (!isWrong(7, 9)) throw new AssertionError("7 against 9 is wrong");\n        if (isWrong(7, 7) || isWrong(9, 9)) throw new AssertionError("equal values are not wrong");\n    }\n}',
      explanation: {
        en: '!= gives true when the two values differ, so the method returns true exactly when the guess is not the secret number. The two values may be written in either order, with or without parentheses.',
        da: '!= giver true, når de to værdier er forskellige, så metoden returnerer true præcis når gættet ikke er det hemmelige tal. De to værdier kan skrives i begge rækkefølger, med eller uden parenteser.',
      },
    }),
    b.output({
      slug: 'print-double-char',
      section: 'Simple Types',
      code: "double x = 1.5;\ndouble y = 1.5;\nchar c1 = 'A';\nchar c2 = 'B';\nSystem.out.println(x == y);\nSystem.out.println(c1 == c2);",
      options: ['true\nfalse', 'false\ntrue', 'true\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: '== works for every primitive type: 1.5 equals 1.5, so the first line prints true, while the chars A and B differ, so the second prints false.',
        da: '== virker for alle primitive typer: 1.5 er lig med 1.5, så første linje udskriver true, mens tegnene A og B er forskellige, så anden linje udskriver false.',
      },
    }),
    b.output({
      slug: 'print-boolean-comparison',
      section: 'Simple Types',
      code: 'boolean hasKey = false;\nSystem.out.println(hasKey == false);\nSystem.out.println(hasKey == true);',
      options: ['true\nfalse', 'false\ntrue', 'true\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: 'boolean is a primitive type too, so == can compare a boolean variable with true or false. hasKey is false, so the first comparison is true and the second is false.',
        da: 'boolean er også en primitiv type, så == kan sammenligne en boolean-variabel med true eller false. hasKey er false, så første sammenligning er true og den anden false.',
      },
    }),
    b.bug({
      slug: 'bug-assign-vs-compare',
      section: 'Simple Types',
      prompt: {
        en: 'The method should print "Top score" when the score is exactly 100, but the code does not compile. Mark the line with the bug.',
        da: 'Metoden skal udskrive "Top score", når score er præcis 100, men koden kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void checkScore(int score) {\n    if (score = 100) {\n        System.out.println("Top score");\n    }\n}',
      line: 2,
      explanation: {
        en: 'Line 2 uses =, which assigns 100 to score and gives an int — not the boolean an if needs. The equality operator is ==: if (score == 100).',
        da: 'Linje 2 bruger =, som tildeler 100 til score og giver en int — ikke den boolean, som if kræver. Lighedsoperatoren er ==: if (score == 100).',
      },
    }),
    b.multi({
      slug: 'multi-types-for-equals',
      section: 'Simple Types',
      prompt: {
        en: 'For which of these types does == compare primitive values rather than object references? Select all that apply.',
        da: 'For hvilke af disse typer sammenligner == primitive værdier i stedet for objektreferencer? Vælg alle, der passer.',
      },
      options: [
        { en: 'int', da: 'int' },
        { en: 'double', da: 'double' },
        { en: 'char', da: 'char' },
        { en: 'boolean', da: 'boolean' },
        { en: 'String', da: 'String' },
      ],
      answers: [0, 1, 2, 3],
      explanation: {
        en: 'For the primitive types int, double, char and boolean, == compares the values. With two references of a compatible type, == compares the references instead: it is true when they point to the same object. String is an object type, so string contents are compared with .equals() instead.',
        da: 'For de primitive typer int, double, char og boolean sammenligner == værdierne. Med to referencer af en kompatibel type sammenligner == referencerne i stedet: resultatet er true, når de peger på det samme objekt. String er en objekttype, så strenge sammenlignes med .equals() i stedet.',
      },
    }),
    b.annotate({
      slug: 'annotate-example',
      section: 'Simple Types',
      prompt: {
        en: 'Match each marked part of the code with the right explanation.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'int a = 5;\nint b = 5;\nint c = 10;\nboolean isEqual = (a == b);\nboolean isNotEqual = (a != c);\nSystem.out.println("Is a equal to b? " + isEqual);\nSystem.out.println("Is a not equal to c? " + isNotEqual);',
      targets: [
        { text: '(a == b)', label: 'the first comparison' },
        { text: '(a != c)', label: 'the second comparison' },
        { text: '"Is a equal to b? " + isEqual', label: 'the first print' },
      ],
      annotations: [
        { en: 'Gives true, because a and b hold the same value', da: 'Giver true, fordi a og b indeholder samme værdi' },
        { en: 'Gives true, because a and c hold different values', da: 'Giver true, fordi a og c indeholder forskellige værdier' },
        { en: 'Prints the text and then the boolean', da: 'Udskriver teksten og derefter boolean-værdien' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: '(a == b) and (a != c) both give true: 5 equals 5 and differs from 10. The marked + expression joins the text and the boolean value. The surrounding println call prints the resulting string.',
        da: '(a == b) og (a != c) giver begge true: 5 er lig med 5 og forskellig fra 10. Det markerede +-udtryk sætter teksten og boolean-værdien sammen. Det omgivende println-kald udskriver strengen.',
      },
    }),

    // Strings
    b.single({
      slug: 'why-equals-for-strings',
      section: 'Strings',
      prompt: {
        en: 'You want to check whether two String variables hold the same text. Why is == the wrong tool for that?',
        da: 'Du vil undersøge, om to String-variabler indeholder samme tekst. Hvorfor er == det forkerte værktøj til det?',
      },
      options: [
        { en: 'String is an object type, so the contents are compared with .equals()', da: 'String er en objekttype, så indholdet sammenlignes med .equals()' },
        { en: '== cannot be used on any values at all', da: '== kan slet ikke bruges på nogen værdier' },
        { en: 'String values can only be compared with < and >', da: 'String-værdier kan kun sammenlignes med < og >' },
        { en: 'The two variables must have the same name', da: 'De to variabler skal have samme navn' },
      ],
      answer: 0,
      explanation: {
        en: '== checks whether the references point to the same object or are both null. Two different String objects can hold the same text. Call .equals() on a non-null string to compare the text.',
        da: '== tjekker, om referencerne peger på samme objekt eller begge er null. To forskellige String-objekter kan indeholde samme tekst. Kald .equals() på en streng, der ikke er null, for at sammenligne teksten.',
      },
    }),
    b.output({
      slug: 'print-equals-content',
      section: 'Strings',
      code: 'String guess = "cat";\nSystem.out.println(guess.equals("cat"));\nSystem.out.println(guess.equals("dog"));',
      options: ['true\nfalse', 'false\ntrue', 'true\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: '.equals() compares the contents: guess and "cat" hold the same text, so the first line prints true, while "dog" is different, so the second prints false.',
        da: '.equals() sammenligner indholdet: guess og "cat" indeholder samme tekst, så første linje udskriver true, mens "dog" er anderledes, så anden linje udskriver false.',
      },
    }),
    b.output({
      slug: 'print-equals-case',
      section: 'Strings',
      code: 'System.out.println("Hello".equals("hello"));',
      options: ['false', 'true', 'Hello', 'hello'],
      answer: 0,
      explanation: {
        en: '.equals() checks whether the contents are the same, and the capital H makes "Hello" and "hello" different contents, so the result is false.',
        da: '.equals() undersøger, om indholdet er ens, og det store H gør "Hello" og "hello" til forskelligt indhold, så resultatet er false.',
      },
    }),
    retire(b.typed({
      slug: 'typed-string-equals',
      section: 'Strings',
      prompt: {
        en: 'The method should report whether the entered password matches the saved one. Both strings are non-null. Write one direct String.equals call as the return expression.',
        da: 'Metoden skal fortælle, om det indtastede kodeord matcher det gemte. Begge strenge er ikke null. Skriv ét direkte String.equals-kald som return-udtrykket.',
      },
      code: 'static boolean isCorrect(String entered, String saved) {\n    return {{answer}};\n}',
      expected: 'entered.equals(saved)',
      alternatives: ['saved.equals(entered)', '(entered.equals(saved))'],
      codeCheck:
        'public class Main {\n    static boolean isCorrect(String entered, String saved) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!isCorrect("open sesame", "open sesame")) throw new AssertionError("same content should pass");\n        if (isCorrect("open sesame", "Open Sesame")) throw new AssertionError("capital letters differ");\n        if (isCorrect("hi", "hello")) throw new AssertionError("different text should fail");\n    }\n}',
      explanation: {
        en: '.equals() compares the contents of the two strings, so the method returns true exactly when entered and saved hold the same text. Because both strings are non-null, either direction is safe here.',
        da: '.equals() sammenligner de to strenges indhold, så metoden returnerer true præcis når entered og saved indeholder samme tekst. Fordi begge strenge er ikke null, er begge rækkefølger sikre her.',
      },
    })),
    b.tokens({
      slug: 'string-content-comparison-block',
      section: 'Strings',
      prompt: {
        en: 'Complete the method so it returns `true` when `entered` and `saved` contain exactly the same text. Both strings are non-null.',
        da: 'Fuldfør metoden, så den returnerer `true`, når `entered` og `saved` indeholder præcis samme tekst. Begge strenge har en værdi.',
      },
      code: 'static boolean isCorrect(String entered, String saved) {\n    return {{comparison}};\n}',
      tokens: ['entered.equals(saved)', 'entered == saved', 'entered.equalsIgnoreCase(saved)', 'entered.startsWith(saved)'],
      answers: { comparison: 0 },
      explanation: {
        en: '`equals` checks the full text, including letter case. `==` compares the references. `equalsIgnoreCase` ignores case, and `startsWith` can return `true` for a string with extra text at the end.',
        da: '`equals` sammenligner hele teksten og skelner mellem store og små bogstaver. `==` sammenligner referencerne. `equalsIgnoreCase` ser bort fra forskelle i store og små bogstaver, og `startsWith` kan give `true` for en streng med ekstra tekst til sidst.',
      },
    }),
    b.bug({
      slug: 'bug-string-double-equals',
      section: 'Strings',
      prompt: {
        en: 'The program should print "Welcome, Anna" because both names have the same content, but nothing is printed. Mark the line with the bug.',
        da: 'Programmet skal udskrive "Welcome, Anna", fordi begge navne har samme indhold, men der udskrives intet. Markér linjen med fejlen.',
      },
      code: 'String saved = new String("Anna");\nString entered = "Anna";\nif (saved == entered) {\n    System.out.println("Welcome, Anna");\n}',
      line: 3,
      explanation: {
        en: 'Line 3 compares the two String objects with ==, which does not compare the contents: == compares the references, so saved and entered must point to the same object. Here they refer to two different objects, so the comparison is false even though the text is the same. Use saved.equals(entered).',
        da: 'Linje 3 sammenligner de to String-objekter med ==, som ikke sammenligner indholdet: == sammenligner referencerne, så saved og entered skal pege på det samme objekt. Her henviser de til hver sit objekt, så sammenligningen er false, selv om teksten er den samme. Brug saved.equals(entered).',
      },
    }),
    b.match({
      slug: 'match-tools',
      section: 'Strings',
      prompt: {
        en: 'Match each tool with its job.',
        da: 'Match hvert værktøj med dets opgave.',
      },
      pairs: [
        [{ code: '==' }, { en: 'Checks whether two primitive values are equal', da: 'Undersøger, om to primitive værdier er ens' }],
        [{ code: '!=' }, { en: 'Checks whether two values are different', da: 'Undersøger, om to værdier er forskellige' }],
        [{ code: '.equals()' }, { en: 'Checks whether two strings have the same content', da: 'Undersøger, om to strenge har samme indhold' }],
        [{ code: 'boolean' }, { en: 'The type that every equality comparison gives', da: 'Typen, som enhver lighedssammenligning giver' }],
      ],
      explanation: {
        en: '== and != each compare two values and give a boolean; for strings the content is compared with .equals() instead of ==.',
        da: '== og != sammenligner hver to værdier og giver en boolean; for strenge sammenlignes indholdet med .equals() i stedet for ==.',
      },
    }),
    b.multi({
      slug: 'multi-string-content-checks',
      section: 'Strings',
      prompt: {
        en: 'str1 and str2 are two String variables, and both are non-null. Which lines check whether they have the same content? Select all that apply.',
        da: 'str1 og str2 er to String-variabler, og begge er ikke null. Hvilke linjer undersøger, om de har samme indhold? Vælg alle, der passer.',
      },
      options: [
        { en: 'str1.equals(str2)', da: 'str1.equals(str2)' },
        { en: 'str2.equals(str1)', da: 'str2.equals(str1)' },
        { en: 'str1 == str2', da: 'str1 == str2' },
        { en: 'str1 != str2', da: 'str1 != str2' },
        { en: 'equals(str1, str2)', da: 'equals(str1, str2)' },
      ],
      answers: [0, 1],
      explanation: {
        en: '.equals() is called on one string with the other as argument, in either order; with two non-null strings both are safe. ==, != and a call like equals(str1, str2) do not compare the contents.',
        da: '.equals() kaldes på den ene streng med den anden som argument, i vilkårlig rækkefølge; med to strenge, der ikke er null, er begge rækkefølger sikre. ==, != og et kald som equals(str1, str2) sammenligner ikke indholdet.',
      },
    }),
  ],
};
