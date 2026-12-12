import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.14-if-statements';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s03']);

export const pool: NotePool = {
  noteId,
  questions: [
    // `if`
    b.output({
      slug: 'skips-false-if-block',
      section: '`if`',
      code: 'int age = 17;\nif (age >= 18) {\n    System.out.println("Adult");\n}\nSystem.out.println("Done");',
      options: ['Done', 'Adult\nDone', 'Adult', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Intet bliver udskrevet' },
      answer: 0,
      explanation: {
        en: '17 is not at least 18, so the block is skipped and only the println after it runs. Execution continues after an if whose condition is false.',
        da: '17 er ikke mindst 18, så blokken springes over, og kun println efter den kører. Udførelsen fortsætter efter en if, hvis betingelse er falsk.',
      },
    }),
    b.single({
      slug: 'condition-must-be-boolean',
      section: '`if`',
      prompt: {
        en: 'isReady is a boolean and count is an int. Which expression can stand as the condition inside an if?',
        da: 'isReady er en boolean, og count er en int. Hvilket udtryk kan stå som betingelse inde i en if?',
      },
      options: [
        { en: 'isReady', da: 'isReady' },
        { en: 'count = 1', da: 'count = 1' },
        { en: '1', da: '1' },
        { en: '"true"', da: '"true"' },
      ],
      answer: 0,
      explanation: {
        en: 'An if condition must produce a boolean value. isReady already is one; count = 1 is an int assignment, 1 is an int literal, and "true" is a String, so none of those produces a boolean. A Boolean object is also accepted, because it is unboxed into a boolean.',
        da: 'En if-betingelse skal give en boolean-værdi. isReady er allerede en; count = 1 er en int-tildeling, 1 er et heltalsliteral, og "true" er en String, så ingen af dem giver en boolean. Et Boolean-objekt accepteres også, fordi det pakkes ud til en boolean.',
      },
    }),
    b.bug({
      slug: 'semicolon-after-condition',
      section: '`if`',
      prompt: {
        en: 'The program should print "Adult" only for ages 18 and above, but it prints it for every age. Mark the line with the bug.',
        da: 'Programmet skal kun udskrive "Adult" for alderen 18 og derover, men det udskriver det for enhver alder. Markér linjen med fejlen.',
      },
      code: 'static void printMessage(int age) {\n    if (age >= 18); {\n        System.out.println("Adult");\n    }\n}',
      line: 2,
      explanation: {
        en: 'The semicolon after the condition ends the if statement, so the braces below form an ordinary block that always runs. Remove the semicolon so the println becomes the body of the if.',
        da: 'Semikolonnet efter betingelsen afslutter if-sætningen, så klammeparenteserne nedenunder udgør en almindelig blok, der altid kører. Fjern semikolonnet, så println bliver selve indholdet af if-sætningen.',
      },
    }),
    retire(b.typed({
      slug: 'cold-condition',
      section: '`if`',
      prompt: {
        en: 'Write the condition so the block runs only when temperature is below 10. Use the variable temperature.',
        da: 'Skriv betingelsen, så blokken kun kører, når temperature er under 10. Brug variablen temperature.',
      },
      code: 'static boolean isCold(int temperature) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'temperature < 10',
      alternatives: ['temperature <= 9', '10 > temperature', '9 >= temperature'],
      codeCheck:
        'public class Main {\n    static boolean isCold(int temperature) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isCold(9)) throw new AssertionError("9 should be cold");\n        if (!isCold(-20)) throw new AssertionError("-20 should be cold");\n        if (isCold(10)) throw new AssertionError("10 must not be cold");\n        if (isCold(25)) throw new AssertionError("25 must not be cold");\n    }\n}',
      explanation: {
        en: 'Below 10 means strictly less than 10. Choosing <= 10 would wrongly make 10 itself cold, so the boundary is what matters.',
        da: 'Under 10 betyder strengt mindre end 10. Vælger man <= 10, bliver 10 selv regnet som koldt, så det er grænsen, der afgør svaret.',
      },
    })),
    ...b.revisedTyped({
      slug: 'cold-condition-equivalents',
      section: '`if`',
      prompt: {
        en: 'Write the condition so the block runs only when temperature is below 10. Use the variable temperature. One comparison is enough.',
        da: 'Skriv betingelsen, så blokken kun kører, når temperature er under 10. Brug variablen temperature. Én sammenligning er nok.',
      },
      code: 'static boolean isCold(int temperature) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'temperature < 10',
      alternatives: ['temperature <= 9', '10 > temperature', '9 >= temperature', '!(temperature >= 10)'],
      codeCheck:
        'public class Main {\n    static boolean isCold(int temperature) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isCold(9)) throw new AssertionError("9 should be cold");\n        if (!isCold(-20)) throw new AssertionError("-20 should be cold");\n        if (isCold(10)) throw new AssertionError("10 must not be cold");\n        if (isCold(25)) throw new AssertionError("25 must not be cold");\n    }\n}',
      explanation: {
        en: 'Below 10 means strictly less than 10. Choosing <= 10 would wrongly make 10 itself cold, so the boundary is what matters. The negated form !(temperature >= 10) says the same thing for an int temperature.',
        da: 'Under 10 betyder strengt mindre end 10. Vælger man <= 10, bliver 10 selv regnet som koldt, så det er grænsen, der afgør svaret. Den negerede form !(temperature >= 10) siger det samme for en int-temperature.',
      },
    }, {
      en: 'Fill in a condition that is true for integer values of `temperature` below `10` and false otherwise.',
      da: 'Udfyld en betingelse, der er sand for heltalsværdier af `temperature` under `10` og ellers falsk.',
    }, ['!(temperature > 9)']),

    b.output({
      slug: 'whole-block-runs',
      section: '`if`',
      code: 'int age = 20;\nif (age >= 18) {\n    System.out.println("Welcome");\n    System.out.println("You may enter");\n}',
      options: ['Welcome\nYou may enter', 'Welcome', 'You may enter', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Intet bliver udskrevet' },
      answer: 0,
      explanation: {
        en: 'The condition is true, so the whole block runs from the first statement to the last. Braces group both println calls into the body of the if.',
        da: 'Betingelsen er sand, så hele blokken kører fra den første til den sidste sætning. Klammeparenteserne samler begge println-kald i selve if-blokken.',
      },
    }),

    // `if` and `else`
    b.output({
      slug: 'else-runs-when-false',
      section: '`if` and `else`',
      code: 'int score = 50;\nif (score >= 60) {\n    System.out.println("Pass");\n} else {\n    System.out.println("Fail");\n}',
      options: ['Fail', 'Pass', 'Pass\nFail', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Intet bliver udskrevet' },
      answer: 0,
      explanation: {
        en: 'score is 50, so score >= 60 is false and the else branch runs. An if and its else are exclusive: exactly one block runs.',
        da: 'score er 50, så score >= 60 er falsk, og else-grenen kører. En if og dens else er gensidigt udelukkende: præcis én blok kører.',
      },
    }),
    b.matrix({
      slug: 'if-else-branches',
      section: '`if` and `else`',
      prompt: {
        en: 'Is each statement about if and else true or false? The statements assume a condition that evaluates normally, without an exception.',
        da: 'Er hvert udsagn om if og else sandt eller falsk? Udsagnene antager, at betingelsen evalueres normalt, uden en undtagelse.',
      },
      rows: [
        [{ en: 'Exactly one of the two blocks runs.', da: 'Præcis én af de to blokke kører.' }, 0],
        [{ en: 'The else block runs when the condition is false.', da: 'else-blokken kører, når betingelsen er falsk.' }, 0],
        [{ en: 'Both blocks can run in the same pass.', da: 'Begge blokke kan køre i samme gennemløb.' }, 1],
        [{ en: 'An else block must follow every if.', da: 'En else-blok skal følge efter enhver if.' }, 1],
      ],
      explanation: {
        en: 'if and else are two exclusive branches: Java chooses one of them and runs only that one, and else runs only when the condition is false. An if without else is perfectly legal, and the two blocks can never both run in one pass.',
        da: 'if og else er to gensidigt udelukkende grene: Java vælger én af dem og kører kun den, og else kører kun, når betingelsen er falsk. En if uden else er helt lovlig, og de to blokke kan aldrig begge køre i samme gennemløb.',
      },
    }),
    retire(b.typed({
      slug: 'minor-or-adult',
      section: '`if` and `else`',
      prompt: {
        en: 'Write an if-else that returns "Minor" when age is below 18 and "Adult" otherwise. Use return statements.',
        da: 'Skriv en if-else, der returnerer "Minor", når age er under 18, og "Adult" ellers. Brug return-sætninger.',
      },
      code: 'static String category(int age) {\n{{answer}}\n}',
      expected: 'if (age < 18) {\n    return "Minor";\n} else {\n    return "Adult";\n}',
      alternatives: [
        'if (age < 18) return "Minor"; else return "Adult";',
        'if (age <= 17) {\n    return "Minor";\n} else {\n    return "Adult";\n}',
        'if (18 > age) {\n    return "Minor";\n} else {\n    return "Adult";\n}',
        'if (age >= 18) {\n    return "Adult";\n} else {\n    return "Minor";\n}',
      ],
      codeCheck:
        'public class Main {\n    static String category(int age) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (!"Minor".equals(category(17))) throw new AssertionError("17");\n        if (!"Minor".equals(category(0))) throw new AssertionError("0");\n        if (!"Adult".equals(category(18))) throw new AssertionError("18");\n        if (!"Adult".equals(category(65))) throw new AssertionError("65");\n    }\n}',
      explanation: {
        en: 'The if branch returns "Minor" for ages below 18, and the else branch handles every other age, so 18 itself is "Adult". Java chooses one branch and runs only that one, whether or not the branch returns.',
        da: 'if-grenen returnerer "Minor" for alderen under 18, og else-grenen tager sig af alle andre aldre, så 18 selv er "Adult". Java vælger én gren og kører kun den, uanset om grenen returnerer.',
      },
    })),
    b.typed({
      slug: 'minor-or-adult-forms',
      section: '`if` and `else`',
      prompt: {
        en: 'Write an if-else that returns "Minor" when age is below 18 and "Adult" otherwise. Use return statements. The two branches may be written with or without braces.',
        da: 'Skriv en if-else, der returnerer "Minor", når age er under 18, og "Adult" ellers. Brug return-sætninger. De to grene må skrives med eller uden klammeparenteser.',
      },
      code: 'static String category(int age) {\n{{answer}}\n}',
      expected: 'if (age < 18) {\n    return "Minor";\n} else {\n    return "Adult";\n}',
      alternatives: [
        'if (age < 18) return "Minor"; else return "Adult";',
        'if (age <= 17) {\n    return "Minor";\n} else {\n    return "Adult";\n}',
        'if (18 > age) {\n    return "Minor";\n} else {\n    return "Adult";\n}',
        'if (age >= 18) {\n    return "Adult";\n} else {\n    return "Minor";\n}',
        'if (age >= 18) return "Adult"; else return "Minor";',
        'if (age <= 17) return "Minor"; else return "Adult";',
      ],
      codeCheck:
        'public class Main {\n    static String category(int age) {\n        {{answer}}\n    }\n\n    public static void main(String[] args) {\n        if (!"Minor".equals(category(17))) throw new AssertionError("17");\n        if (!"Minor".equals(category(0))) throw new AssertionError("0");\n        if (!"Adult".equals(category(18))) throw new AssertionError("18");\n        if (!"Adult".equals(category(65))) throw new AssertionError("65");\n    }\n}',
      explanation: {
        en: 'The if branch returns "Minor" for ages below 18, and the else branch handles every other age, so 18 itself is "Adult". Java chooses one branch and runs only that one, whether or not the branch returns, and the braces around a single statement are optional.',
        da: 'if-grenen returnerer "Minor" for alderen under 18, og else-grenen tager sig af alle andre aldre, så 18 selv er "Adult". Java vælger én gren og kører kun den, uanset om grenen returnerer, og klammeparenteserne omkring én sætning er valgfrie.',
      },
    }),
    b.bug({
      slug: 'else-takes-no-condition',
      section: '`if` and `else`',
      prompt: {
        en: 'This method should print "Minor" for ages below 18, but it does not compile. Mark the line with the bug.',
        da: 'Denne metode skal udskrive "Minor" for aldre under 18, men den kan ikke kompilere. Markér linjen med fejlen.',
      },
      code: 'static void describe(int age) {\n    if (age >= 18) {\n        System.out.println("Adult");\n    } else (age < 18) {\n        System.out.println("Minor");\n    }\n}',
      line: 4,
      explanation: {
        en: 'else never takes a condition of its own, so line 4 cannot compile. Write } else {, or use } else if (age < 18) { if another test is really needed.',
        da: 'else tager aldrig sin egen betingelse, så linje 4 kan ikke kompilere. Skriv } else {, eller brug } else if (age < 18) { hvis der virkelig er brug for endnu en test.',
      },
    }),

    // `else if`
    b.output({
      slug: 'second-branch-wins',
      section: '`else if`',
      code: 'int score = 85;\nif (score >= 90) {\n    System.out.println("A");\n} else if (score >= 80) {\n    System.out.println("B");\n} else if (score >= 70) {\n    System.out.println("C");\n} else {\n    System.out.println("F");\n}',
      options: ['B', 'A', 'C', 'B\nC'],
      answer: 0,
      explanation: {
        en: '85 is below 90 but at least 80, so the second condition is the first true one. Java stops the chain there and never tests the later branches.',
        da: '85 er under 90, men mindst 80, så den anden betingelse er den første, der er sand. Java stopper kæden der og tester aldrig de senere grene.',
      },
    }),
    b.single({
      slug: 'separate-ifs-all-run',
      section: '`else if`',
      prompt: {
        en: 'What is printed?',
        da: 'Hvad bliver udskrevet?',
      },
      code: 'int score = 95;\nif (score >= 70) {\n    System.out.println("Good");\n}\nif (score >= 90) {\n    System.out.println("Excellent");\n}',
      options: [
        { en: 'Good\nExcellent', da: 'Good\nExcellent' },
        { en: 'Good', da: 'Good' },
        { en: 'Excellent', da: 'Excellent' },
        { en: 'Nothing is printed', da: 'Intet bliver udskrevet' },
      ],
      answer: 0,
      explanation: {
        en: 'These are two separate if statements, not a chain, so both conditions are tested and both blocks run. Only an else if chain would stop after the first true condition.',
        da: 'Det er to selvstændige if-sætninger, ikke en kæde, så begge betingelser testes, og begge blokke kører. Kun en kæde med else if ville stoppe efter den første sande betingelse.',
      },
    }),
    b.output({
      slug: 'falls-through-to-else',
      section: '`else if`',
      code: 'int score = 49;\nif (score >= 90) {\n    System.out.println("Top");\n} else if (score >= 50) {\n    System.out.println("Middle");\n} else {\n    System.out.println("Low");\n}',
      options: ['Low', 'Middle', 'Top', 'Low\nMiddle'],
      answer: 0,
      explanation: {
        en: '49 fails both tests, so neither branch runs and control reaches the final else, which prints Low. The else needs no condition of its own.',
        da: 'Begge betingelser er falske for 49, så ingen af grenene kører, og udførelsen når den sidste else, som udskriver Low. else kræver ikke sin egen betingelse.',
      },
    }),
    b.matrix({
      slug: 'else-if-behaviour',
      section: '`else if`',
      prompt: {
        en: 'Is each statement about an if / else if / else chain true or false?',
        da: 'Er hvert udsagn om en kæde med if / else if / else sandt eller falsk?',
      },
      rows: [
        [{ en: 'The conditions are checked from top to bottom.', da: 'Betingelserne kontrolleres oppefra og ned.' }, 0],
        [{ en: 'Java keeps testing the remaining conditions after one is true.', da: 'Java fortsætter med at teste de resterende betingelser, efter én er sand.' }, 1],
        [{ en: 'The final else runs when no earlier condition was true.', da: 'Den sidste else kører, når ingen tidligere betingelse var sand.' }, 0],
        [{ en: 'A chain may contain several else if parts.', da: 'En kæde kan indeholde flere else if-dele.' }, 0],
      ],
      explanation: {
        en: 'An else-if chain is checked in order and stops at the first true condition; the later conditions are skipped, not tested. The else is the fallback when all of them were false, and any number of else if parts is allowed.',
        da: 'En else if-kæde gennemgås i rækkefølge og stopper ved den første sande betingelse; de senere betingelser springes over i stedet for at blive testet. else er reservegrenen, når alle var falske, og der må gerne være flere else if-dele.',
      },
    }),
    b.bug({
      slug: 'threshold-skips-grade',
      section: '`else if`',
      prompt: {
        en: 'The Middle grade covers the scores from 60 to 89. A score of 65 should print "Middle", but it prints "Low". Mark the line with the bug.',
        da: 'Middelkarakteren dækker scorerne fra 60 til 89. En score på 65 skal udskrive "Middle", men den udskriver "Low". Markér linjen med fejlen.',
      },
      code: 'static void grade(int score) {\n    if (score >= 90) {\n        System.out.println("Top");\n    } else if (score >= 70) {\n        System.out.println("Middle");\n    } else {\n        System.out.println("Low");\n    }\n}',
      line: 4,
      explanation: {
        en: 'The middle threshold of 70 is too high: 65 fails it and falls through to else. The Middle range is 60 to 89, so lower the threshold to 60: then 65 prints Middle, while 90 and above still prints Top.',
        da: 'Den midterste grænse på 70 er for høj: 65 fejler den og falder igennem til else. Middle-området er 60 til 89, så sænk grænsen til 60: så udskriver 65 Middle, mens 90 og derover stadig udskriver Top.',
      },
    }),

    retire(b.typed({
      slug: 'middle-range-condition',
      section: '`else if`',
      prompt: {
        en: 'The first branch handles values below 10 and the last branch handles 100 and above. Write the condition for the middle branch, so it covers 10 to 99.',
        da: 'Den første gren tager værdier under 10, og den sidste gren tager 100 og derover. Skriv betingelsen til den midterste gren, så den dækker 10 til 99.',
      },
      code: 'static String size(int x) {\n    if (x < 10) {\n        return "Small";\n    } else if ({{answer}}) {\n        return "Medium";\n    } else {\n        return "Large";\n    }\n}',
      expected: 'x >= 10 && x < 100',
      alternatives: ['x < 100', 'x >= 10 && 100 > x', '10 <= x && x < 100', 'x > 9 && x < 100'],
      codeCheck:
        'public class Main {\n    static String size(int x) {\n        if (x < 10) {\n            return "Small";\n        } else if ({{answer}}) {\n            return "Medium";\n        } else {\n            return "Large";\n        }\n    }\n\n    public static void main(String[] args) {\n        if (!"Small".equals(size(9))) throw new AssertionError("9");\n        if (!"Medium".equals(size(10))) throw new AssertionError("10");\n        if (!"Medium".equals(size(99))) throw new AssertionError("99");\n        if (!"Large".equals(size(100))) throw new AssertionError("100");\n        if (!"Large".equals(size(500))) throw new AssertionError("500");\n    }\n}',
      explanation: {
        en: 'A condition with two bounds uses &&: at least 10 and below 100. Because the first branch already handled x < 10, x < 100 alone would also work here.',
        da: 'En betingelse med to grænser bruger &&: mindst 10 og under 100. Fordi den første gren allerede har taget x < 10, ville x < 100 alene også virke her.',
      },
    })),
    ...b.revisedTyped({
      slug: 'middle-range-condition-equivalents',
      section: '`else if`',
      prompt: {
        en: 'The first branch handles values below 10 and the last branch handles 100 and above. Write the condition for the middle branch, so it covers 10 to 99. The lower bound does not have to be checked again.',
        da: 'Den første gren tager værdier under 10, og den sidste gren tager 100 og derover. Skriv betingelsen til den midterste gren, så den dækker 10 til 99. Den nedre grænse behøver ikke tjekkes igen.',
      },
      code: 'static String size(int x) {\n    if (x < 10) {\n        return "Small";\n    } else if ({{answer}}) {\n        return "Medium";\n    } else {\n        return "Large";\n    }\n}',
      expected: 'x >= 10 && x < 100',
      alternatives: ['x < 100', 'x >= 10 && 100 > x', '10 <= x && x < 100', 'x > 9 && x < 100', 'x <= 99'],
      codeCheck:
        'public class Main {\n    static String size(int x) {\n        if (x < 10) {\n            return "Small";\n        } else if ({{answer}}) {\n            return "Medium";\n        } else {\n            return "Large";\n        }\n    }\n\n    public static void main(String[] args) {\n        if (!"Small".equals(size(9))) throw new AssertionError("9");\n        if (!"Medium".equals(size(10))) throw new AssertionError("10");\n        if (!"Medium".equals(size(99))) throw new AssertionError("99");\n        if (!"Large".equals(size(100))) throw new AssertionError("100");\n        if (!"Large".equals(size(500))) throw new AssertionError("500");\n    }\n}',
      explanation: {
        en: 'A condition with two bounds uses &&: at least 10 and below 100. Because the first branch already handled x < 10, the middle branch does not have to check the lower bound again, so x < 100 and x <= 99 work here as well.',
        da: 'En betingelse med to grænser bruger &&: mindst 10 og under 100. Fordi den første gren allerede har taget x < 10, behøver den midterste gren ikke tjekke den nedre grænse igen, så x < 100 og x <= 99 også virker her.',
      },
    }, {
      en: 'Fill in the middle condition so `size` returns `"Medium"` for integers from `10` through `99`. The first branch already handles values below `10`.',
      da: 'Udfyld den midterste betingelse, så `size` returnerer `"Medium"` for heltal fra `10` til og med `99`. Den første gren håndterer allerede tal under `10`.',
    }, ['x >= 10 && x <= 99', 'x > 9 && x <= 99']),

    b.single({
      slug: 'chain-without-else',
      section: '`else if`',
      prompt: {
        en: 'score is 40. What happens?',
        da: 'score er 40. Hvad sker der?',
      },
      code: 'if (score >= 90) {\n    System.out.println("Top");\n} else if (score >= 50) {\n    System.out.println("Middle");\n}',
      options: [
        { en: 'Nothing is printed, because neither condition is true and there is no else.', da: 'Der bliver ikke udskrevet noget, fordi ingen af betingelserne er sande, og der ikke er nogen else.' },
        { en: 'Middle is printed, because the last branch listed handles every remaining case.', da: 'Middle bliver udskrevet, fordi den sidst anførte gren tager sig af alle resterende tilfælde.' },
        { en: 'Top is printed, because the first branch is checked first.', da: 'Top bliver udskrevet, fordi den første gren kontrolleres først.' },
        { en: 'The program does not compile without a final else.', da: 'Programmet kan ikke kompilere uden en afsluttende else.' },
      ],
      answer: 0,
      explanation: {
        en: '40 fails both tests, and the chain has no else to fall back on, so every branch is skipped. A final else is optional, as is the whole else if part.',
        da: '40 fejler begge tests, og kæden har ingen else at falde tilbage på, så alle grene springes over. En afsluttende else er valgfri, og det samme er hele else if-delen.',
      },
    }),

    // Logical Operators
    b.output({
      slug: 'and-needs-both',
      section: 'Logical Operators',
      code: 'int age = 20;\nboolean hasLicense = false;\nif (age >= 18 && hasLicense) {\n    System.out.println("Can drive");\n} else {\n    System.out.println("Cannot drive");\n}',
      options: ['Cannot drive', 'Can drive', 'Can drive\nCannot drive', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Intet bliver udskrevet' },
      answer: 0,
      explanation: {
        en: 'age >= 18 is true, but hasLicense is false, and && needs both sides true. The else branch therefore runs.',
        da: 'age >= 18 er sand, men hasLicense er falsk, og && kræver, at begge sider er sande. Derfor kører else-grenen.',
      },
    }),
    b.output({
      slug: 'or-needs-one',
      section: 'Logical Operators',
      code: 'int day = 3;\nif (day == 6 || day == 7) {\n    System.out.println("Weekend");\n} else {\n    System.out.println("Weekday");\n}',
      options: ['Weekday', 'Weekend', 'Weekend\nWeekday', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Intet bliver udskrevet' },
      answer: 0,
      explanation: {
        en: 'day is 3, so neither day == 6 nor day == 7 is true. || needs only one true side, so the else branch runs and prints Weekday.',
        da: 'day er 3, så hverken day == 6 eller day == 7 er sand. || kræver kun én sand side, så else-grenen kører og udskriver Weekday.',
      },
    }),
    b.single({
      slug: 'negation-boundary',
      section: 'Logical Operators',
      prompt: {
        en: 'Which condition is equivalent to !(age >= 18)? age is an int.',
        da: 'age er en int. Hvilken betingelse svarer til !(age >= 18)?',
      },
      options: [
        { en: 'age < 18', da: 'age < 18' },
        { en: 'age <= 18', da: 'age <= 18' },
        { en: 'age > 18', da: 'age > 18' },
        { en: 'age != 18', da: 'age != 18' },
      ],
      answer: 0,
      explanation: {
        en: '!(age >= 18) is true exactly when age is below 18. age <= 18 would still be true for 18, and age != 18 is true for 20 as well.',
        da: '!(age >= 18) er sand præcis når age er under 18. age <= 18 ville stadig være sand for 18, og age != 18 er også sand for 20.',
      },
    }),
    b.multi({
      slug: 'logged-in-and-not-banned',
      section: 'Logical Operators',
      prompt: {
        en: 'The user may post only when logged in and not banned. Which conditions express that rule? Select all that apply.',
        da: 'Brugeren må kun lægge noget op, når vedkommende er logget ind og ikke er udelukket. Hvilke betingelser udtrykker den regel? Vælg alle, der passer.',
      },
      options: [
        { en: 'isLoggedIn && !isBanned', da: 'isLoggedIn && !isBanned' },
        { en: '!isBanned && isLoggedIn', da: '!isBanned && isLoggedIn' },
        { en: 'isLoggedIn || !isBanned', da: 'isLoggedIn || !isBanned' },
        { en: '!isLoggedIn && !isBanned', da: '!isLoggedIn && !isBanned' },
        { en: '!(isLoggedIn && isBanned)', da: '!(isLoggedIn && isBanned)' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Both requirements must hold, so && joins isLoggedIn with the negation !isBanned; the order of the two sides does not matter. || would let a banned user post, !isLoggedIn demands the opposite, and !(isLoggedIn && isBanned) is true for someone who is not logged in at all.',
        da: 'Begge krav skal være opfyldt, så && forbinder isLoggedIn med negationen !isBanned; rækkefølgen af de to sider er ligegyldig. || ville lade en udelukket bruger lægge noget op, !isLoggedIn kræver det modsatte, og !(isLoggedIn && isBanned) er sand for en person, der slet ikke er logget ind.',
      },
    }),
    b.match({
      slug: 'operator-meanings',
      section: 'Logical Operators',
      prompt: {
        en: 'Match each operator with the rule it applies to its operands.',
        da: 'Match hver operator med den regel, den anvender på sine operander.',
      },
      pairs: [
        [{ code: '&&' }, { en: 'Both conditions must be true', da: 'Begge betingelser skal være sande' }],
        [{ code: '||' }, { en: 'At least one condition must be true', da: 'Mindst én betingelse skal være sand' }],
        [{ code: '!' }, { en: 'Reverses true to false and false to true', da: 'Vender true til false og false til true' }],
      ],
      explanation: {
        en: '&& is AND and demands two true sides; || is OR and is satisfied by one; ! is NOT and negates a single boolean value.',
        da: '&& er AND og kræver to sande sider; || er OR og er tilfreds med én; ! er NOT og negerer en enkelt boolean-værdi.',
      },
    }),
    b.bug({
      slug: 'or-lets-license-through',
      section: 'Logical Operators',
      prompt: {
        en: 'canDrive(16, true) should be false, because this program requires both an age of at least 18 and a license. Mark the line with the bug.',
        da: 'canDrive(16, true) skal være false, fordi programmet kræver både en alder på mindst 18 og et kørekort. Markér linjen med fejlen.',
      },
      code: 'static boolean canDrive(int age, boolean hasLicense) {\n    if (age >= 18 || hasLicense) {\n        return true;\n    } else {\n        return false;\n    }\n}',
      line: 2,
      explanation: {
        en: '|| accepts anyone who is either an adult or holds a license, so a 16-year-old with a license passes. The program requires both an age of at least 18 and a license, which needs &&.',
        da: '|| accepterer alle, der enten er voksne eller har kørekort, så en 16-årig med kørekort slipper igennem. Programmet kræver både en alder på mindst 18 og et kørekort, og det kræver &&.',
      },
    }),
    retire(b.typed({
      slug: 'adult-with-license',
      section: 'Logical Operators',
      prompt: {
        en: 'Write the condition so the block runs only when age is at least 18 and hasLicense is true.',
        da: 'Skriv betingelsen, så blokken kun kører, når age er mindst 18, og hasLicense er true.',
      },
      code: 'static boolean mayDrive(int age, boolean hasLicense) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'age >= 18 && hasLicense',
      alternatives: ['hasLicense && age >= 18', '18 <= age && hasLicense', 'age > 17 && hasLicense'],
      codeCheck:
        'public class Main {\n    static boolean mayDrive(int age, boolean hasLicense) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!mayDrive(18, true)) throw new AssertionError("18 with license");\n        if (!mayDrive(40, true)) throw new AssertionError("40 with license");\n        if (mayDrive(17, true)) throw new AssertionError("17 with license");\n        if (mayDrive(18, false)) throw new AssertionError("18 without license");\n        if (mayDrive(17, false)) throw new AssertionError("17 without license");\n    }\n}',
      explanation: {
        en: '&& requires both sides to be true, which is exactly the rule: adult and licensed. Using || would let a licensed child or an unlicensed adult through.',
        da: '&& kræver, at begge sider er sande, hvilket præcis er reglen: myndig og med kørekort. Med || ville et barn med kørekort eller en voksen uden kørekort slippe igennem.',
      },
    })),
    ...b.revisedTyped({
      slug: 'adult-with-license-equivalents',
      section: 'Logical Operators',
      prompt: {
        en: 'Write the condition so the block runs only when age is at least 18 and hasLicense is true. The two parts may be written in either order.',
        da: 'Skriv betingelsen, så blokken kun kører, når age er mindst 18, og hasLicense er true. De to dele må skrives i begge rækkefølger.',
      },
      code: 'static boolean mayDrive(int age, boolean hasLicense) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'age >= 18 && hasLicense',
      alternatives: [
        'hasLicense && age >= 18',
        '18 <= age && hasLicense',
        'age > 17 && hasLicense',
        'hasLicense && 18 <= age',
      ],
      codeCheck:
        'public class Main {\n    static boolean mayDrive(int age, boolean hasLicense) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!mayDrive(18, true)) throw new AssertionError("18 with license");\n        if (!mayDrive(40, true)) throw new AssertionError("40 with license");\n        if (mayDrive(17, true)) throw new AssertionError("17 with license");\n        if (mayDrive(18, false)) throw new AssertionError("18 without license");\n        if (mayDrive(17, false)) throw new AssertionError("17 without license");\n    }\n}',
      explanation: {
        en: '&& requires both sides to be true, which is exactly the rule: adult and licensed. The two sides may be written in either order. Using || would let a licensed child or an unlicensed adult through.',
        da: '&& kræver, at begge sider er sande, hvilket præcis er reglen: myndig og med kørekort. De to sider må skrives i begge rækkefølger. Med || ville et barn med kørekort eller en voksen uden kørekort slippe igennem.',
      },
    }, {
      en: 'Complete the `if` condition using `age` and `hasLicense`. Both must qualify: the age must be at least `18`, and the license flag must be `true`. Either order is fine.',
      da: 'Udfyld `if`-betingelsen med `age` og `hasLicense`. Begge krav skal være opfyldt: Alderen skal være mindst `18`, og kørekortflaget skal være `true`. Rækkefølgen er valgfri.',
    }, ['hasLicense && age > 17', '17 < age && hasLicense', 'hasLicense && 17 < age']),
    b.categorise({
      slug: 'reaches-which-branch',
      section: 'Logical Operators',
      prompt: {
        en: 'name is "Alex" and isLoggedIn is true. Sort each condition by whether its block runs.',
        da: 'name er "Alex", og isLoggedIn er true. Sortér hver betingelse efter, om dens blok kører.',
      },
      categories: [
        { en: 'Block runs', da: 'Blokken kører' },
        { en: 'Block is skipped', da: 'Blokken springes over' },
      ],
      items: [
        [{ en: 'name.equals("Alex") && isLoggedIn', da: 'name.equals("Alex") && isLoggedIn' }, 0],
        [{ en: '!isLoggedIn', da: '!isLoggedIn' }, 1],
        [{ en: 'name.equals("alex") || isLoggedIn', da: 'name.equals("alex") || isLoggedIn' }, 0],
        [{ en: 'name.equals("Alex") && !isLoggedIn', da: 'name.equals("Alex") && !isLoggedIn' }, 1],
        [{ en: '!name.equals("Bob")', da: '!name.equals("Bob")' }, 0],
      ],
      explanation: {
        en: 'The && condition is true because both parts hold, and the || condition is true because isLoggedIn alone is enough. !isLoggedIn is false, the mixed && is false because !isLoggedIn is false, and !name.equals("Bob") is true because the name is not Bob.',
        da: '&&-betingelsen er sand, fordi begge dele holder, og ||-betingelsen er sand, fordi isLoggedIn alene er nok. !isLoggedIn er falsk, den blandede && er falsk, fordi !isLoggedIn er falsk, og !name.equals("Bob") er sand, fordi navnet ikke er Bob.',
      },
    }),

    // Strings in `if` Statements
    b.output({
      slug: 'equals-is-case-sensitive',
      section: 'Strings in `if` Statements',
      code: 'String password = "secret";\nif (password.equals("Secret")) {\n    System.out.println("Access granted");\n} else {\n    System.out.println("Access denied");\n}',
      options: ['Access denied', 'Access granted', 'Access granted\nAccess denied', 'Nothing is printed'],
      optionLabelsDa: { 'Nothing is printed': 'Intet bliver udskrevet' },
      answer: 0,
      explanation: {
        en: 'equals is case-sensitive, so "secret" does not equal "Secret". The else branch therefore prints Access denied.',
        da: 'equals skelner mellem store og små bogstaver, så "secret" er ikke lig med "Secret". Derfor udskriver else-grenen Access denied.',
      },
    }),
    b.single({
      slug: 'compare-contents-with-equals',
      section: 'Strings in `if` Statements',
      prompt: {
        en: 'name is not null. Which expression correctly checks whether the String name has the same text as "Alex"?',
        da: 'name er ikke null. Hvilket udtryk kontrollerer korrekt, om String-variablen name har samme tekst som "Alex"?',
      },
      options: [
        { en: 'name.equals("Alex")', da: 'name.equals("Alex")' },
        { en: 'name == "Alex"', da: 'name == "Alex"' },
        { en: 'name != "Alex"', da: 'name != "Alex"' },
        { en: 'name = "Alex"', da: 'name = "Alex"' },
      ],
      answer: 0,
      explanation: {
        en: 'equals compares the characters inside the String. == compares whether two variables point to the same object, != is the opposite test, and = assigns instead of comparing.',
        da: 'equals sammenligner tegnene inde i String-objektet. == sammenligner, om to variabler peger på samme objekt, != er den modsatte test, og = tildeler i stedet for at sammenligne.',
      },
    }),
    b.bug({
      slug: 'reference-comparison',
      section: 'Strings in `if` Statements',
      prompt: {
        en: 'greet(new String("Alex")) should print "Welcome, Alex", but it prints "Unknown user". Mark the line with the bug.',
        da: 'greet(new String("Alex")) skal udskrive "Welcome, Alex", men den udskriver "Unknown user". Markér linjen med fejlen.',
      },
      code: 'static void greet(String name) {\n    if (name == "Alex") {\n        System.out.println("Welcome, Alex");\n    } else {\n        System.out.println("Unknown user");\n    }\n}',
      line: 2,
      explanation: {
        en: 'greet(new String("Alex")) passes a fresh object, so == against the literal fails even though the text matches. equals compares the characters and is the correct test.',
        da: 'greet(new String("Alex")) sender et nyt objekt ind, så == mod literalen fejler, selv om teksten er den samme. equals sammenligner tegnene og er den korrekte test.',
      },
    }),
    b.matrix({
      slug: 'string-condition-checks',
      section: 'Strings in `if` Statements',
      prompt: {
        en: 'name is "Alex". Is each condition true or false?',
        da: 'name er "Alex". Er hver betingelse sand eller falsk?',
      },
      rows: [
        [{ en: 'name.equals("Alex")', da: 'name.equals("Alex")' }, 0],
        [{ en: 'name.equals("alex")', da: 'name.equals("alex")' }, 1],
        [{ en: '!name.equals("Alex")', da: '!name.equals("Alex")' }, 1],
        [{ en: 'name.equals("Alex") || name.equals("Bob")', da: 'name.equals("Alex") || name.equals("Bob")' }, 0],
      ],
      explanation: {
        en: 'equals matches exactly, including capital letters, so "Alex" matches and "alex" does not. Negating the true match makes it false, while the || is true because the first side already matches.',
        da: 'equals kræver fuldstændig lighed, også med store og små bogstaver, så "Alex" passer, og "alex" gør ikke. En negation af det sande match gør det falsk, mens || er sand, fordi den første side allerede passer.',
      },
    }),
    b.typed({
      slug: 'role-check',
      section: 'Strings in `if` Statements',
      prompt: {
        en: 'role is not null. Write the condition so the block runs when role has the text "admin". Compare with equals.',
        da: 'role er ikke null. Skriv betingelsen, så blokken kører, når role har teksten "admin". Sammenlign med equals.',
      },
      code: 'static boolean isAdmin(String role) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'role.equals("admin")',
      alternatives: ['"admin".equals(role)'],
      codeCheck:
        'public class Main {\n    static boolean isAdmin(String role) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isAdmin("admin")) throw new AssertionError("admin");\n        if (isAdmin("Admin")) throw new AssertionError("Admin");\n        if (isAdmin("user")) throw new AssertionError("user");\n        if (isAdmin("root")) throw new AssertionError("root");\n    }\n}',
      explanation: {
        en: 'equals compares the contents of role with "admin". Using == would compare references and can fail even when the text is the same.',
        da: 'equals sammenligner indholdet af role med "admin". Brug af == ville sammenligne referencer og kan fejle, selv når teksten er den samme.',
      },
    }),

    b.output({
      slug: 'role-chain',
      section: 'Strings in `if` Statements',
      code: 'String role = "editor";\nif (role.equals("admin")) {\n    System.out.println("Full access");\n} else if (role.equals("editor")) {\n    System.out.println("Edit access");\n} else {\n    System.out.println("Read access");\n}',
      options: ['Edit access', 'Full access', 'Read access', 'Edit access\nRead access'],
      answer: 0,
      explanation: {
        en: 'role is "editor", which fails the admin test but matches the else if test, so Edit access is printed. The chain stops there and never reaches the final else.',
        da: 'role er "editor", som fejler admin-testen, men passer på else if-testen, så Edit access udskrives. Kæden stopper der og når aldrig den sidste else.',
      },
    }),
    b.typed({
      slug: 'weekend-or-condition',
      section: 'Strings in `if` Statements',
      prompt: {
        en: 'day is not null. Write the condition so the block runs when day is "Saturday" or day is "Sunday". Use equals.',
        da: 'day er ikke null. Skriv betingelsen, så blokken kører, når day er "Saturday", eller når day er "Sunday". Brug equals.',
      },
      code: 'static boolean isWeekend(String day) {\n    if ({{answer}}) {\n        return true;\n    }\n    return false;\n}',
      expected: 'day.equals("Saturday") || day.equals("Sunday")',
      alternatives: [
        'day.equals("Sunday") || day.equals("Saturday")',
        '"Saturday".equals(day) || "Sunday".equals(day)',
        '"Sunday".equals(day) || "Saturday".equals(day)',
      ],
      codeCheck:
        'public class Main {\n    static boolean isWeekend(String day) {\n        if ({{answer}}) {\n            return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        if (!isWeekend("Saturday")) throw new AssertionError("Saturday");\n        if (!isWeekend("Sunday")) throw new AssertionError("Sunday");\n        if (isWeekend("Monday")) throw new AssertionError("Monday");\n        if (isWeekend("saturday")) throw new AssertionError("saturday");\n    }\n}',
      explanation: {
        en: 'Two separate equals calls are joined with ||, so one matching day is enough. && would require the same String to be both days at once, which is impossible.',
        da: 'To separate kald til equals forbindes med ||, så én af dagene er nok. && ville kræve, at den samme String var begge dage på én gang, hvilket er umuligt.',
      },
    }),

    // Nested `if` Statements
    b.output({
      slug: 'inner-else-path',
      section: 'Nested `if` Statements',
      code: 'int age = 20;\nboolean hasLicense = false;\nif (age >= 18) {\n    System.out.print("A");\n    if (hasLicense) {\n        System.out.print("B");\n    } else {\n        System.out.print("C");\n    }\n    System.out.print("D");\n}\nSystem.out.print("E");',
      options: ['ACDE', 'ABCDE', 'AE', 'ADE'],
      answer: 0,
      explanation: {
        en: 'The outer condition is true, so A is printed. hasLicense is false, so the inner else prints C, and D runs after the inner if. When the outer if ends, E is printed.',
        da: 'Den ydre betingelse er sand, så A udskrives. hasLicense er falsk, så den indre else udskriver C, og D kører efter den indre if. Da den ydre if slutter, udskrives E.',
      },
    }),
    b.single({
      slug: 'nested-as-and',
      section: 'Nested `if` Statements',
      prompt: {
        en: 'Which single if produces exactly the same result as this nested if?',
        da: 'Hvilken enkelt if giver præcis samme resultat som denne indlejrede if?',
      },
      code: 'if (age >= 18) {\n    if (hasLicense) {\n        System.out.println("Can drive");\n    }\n}',
      options: [
        { en: 'if (age >= 18 && hasLicense)', da: 'if (age >= 18 && hasLicense)' },
        { en: 'if (age >= 18 || hasLicense)', da: 'if (age >= 18 || hasLicense)' },
        { en: 'if (age >= 18)', da: 'if (age >= 18)' },
        { en: 'if (hasLicense)', da: 'if (hasLicense)' },
      ],
      answer: 0,
      explanation: {
        en: 'The inner if runs only if the outer condition was true, so both age >= 18 and hasLicense must be true. That is exactly what && expresses; || would let just one condition be enough.',
        da: 'Den indre if kører kun, hvis den ydre betingelse var sand, så både age >= 18 og hasLicense skal være sande. Det er præcis, hvad && udtrykker; || ville gøre én betingelse nok.',
      },
    }),
    b.bug({
      slug: 'inner-condition-inverted',
      section: 'Nested `if` Statements',
      prompt: {
        en: 'check(20, true) should print "Can drive", but nothing is printed. Mark the line with the bug.',
        da: 'check(20, true) skal udskrive "Can drive", men der bliver ikke udskrevet noget. Markér linjen med fejlen.',
      },
      code: 'static void check(int age, boolean hasLicense) {\n    if (age >= 18) {\n        if (!hasLicense) {\n            System.out.println("Can drive");\n        }\n    }\n}',
      line: 3,
      explanation: {
        en: 'The inner condition is inverted: !hasLicense is false when the person actually has a license, so the print is skipped. Remove the ! so the inner if tests hasLicense itself.',
        da: 'Den indre betingelse er vendt om: !hasLicense er falsk, når personen rent faktisk har kørekort, så udskriften springes over. Fjern !, så den indre if tester hasLicense selv.',
      },
    }),
    b.annotate({
      slug: 'nested-parts',
      section: 'Nested `if` Statements',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'if (isMember) {\n    if (hasPaid) {\n        System.out.println("Access to the club");\n    }\n}',
      targets: [
        { text: 'isMember', label: 'outer condition' },
        { text: 'hasPaid', label: 'inner condition' },
        { text: 'System.out.println("Access to the club");', label: 'inner body' },
      ],
      annotations: [
        { en: 'Must be true before the inner if is tested at all', da: 'Skal være sand, før den indre if overhovedet testes' },
        { en: 'Is tested only when the outer condition is true', da: 'Testes kun, når den ydre betingelse er sand' },
        { en: 'Runs only when both conditions are true', da: 'Kører kun, når begge betingelser er sande' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'The outer if guards the whole inner statement, so hasPaid is checked only for members. The println requires both tests to pass.',
        da: 'Den ydre if beskytter hele den indre sætning, så hasPaid kontrolleres kun for medlemmer. println kræver, at begge tests består.',
      },
    }),
  ],
};
