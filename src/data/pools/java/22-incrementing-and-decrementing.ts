import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.22-incrementing-and-decrementing';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s05']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Operation and Assignment
    b.output({
      slug: 'compound-chain',
      section: 'Operation and Assignment',
      code: 'int number = 5;\nnumber += 2;\nSystem.out.println(number);\nnumber -= 2;\nSystem.out.println(number);\nnumber *= 2;\nSystem.out.println(number);\nnumber /= 2;\nSystem.out.println(number);',
      options: ['7\n5\n10\n5', '7\n5\n10\n10', '5\n7\n10\n5', '7\n7\n10\n5'],
      answer: 0,
      explanation: {
        en: 'Each compound assignment stores its result in number: 5 + 2 = 7, 7 - 2 = 5, 5 * 2 = 10 and 10 / 2 = 5.',
        da: 'Hver sammensat tildeling gemmer resultatet i number: 5 + 2 = 7, 7 - 2 = 5, 5 * 2 = 10 og 10 / 2 = 5.',
      },
    }),
    b.match({
      slug: 'shorthand-long-forms',
      section: 'Operation and Assignment',
      prompt: {
        en: 'Match each shorthand statement to the longer statement it replaces. Here number is an int.',
        da: 'Match hver kort form med den længere sætning, den erstatter. Her er number en int.',
      },
      pairs: [
        [{ code: 'number += 2;' }, { en: 'number = number + 2;', da: 'number = number + 2;' }],
        [{ code: 'number -= 2;' }, { en: 'number = number - 2;', da: 'number = number - 2;' }],
        [{ code: 'number *= 2;' }, { en: 'number = number * 2;', da: 'number = number * 2;' }],
        [{ code: 'number /= 2;' }, { en: 'number = number / 2;', da: 'number = number / 2;' }],
      ],
      explanation: {
        en: 'A compound assignment applies the operator to the variable itself and stores the result back in it, so for an int, number += 2 means number = number + 2. With a byte the two are not equivalent, because the arithmetic is done in int and then converted back.',
        da: 'En sammensat tildeling anvender operatoren på variablen selv og gemmer resultatet tilbage i den, så for en int betyder number += 2, at number = number + 2. Med en byte er de to ikke ens, fordi regnestykket laves i int og derefter laves om tilbage.',
      },
    }),
    b.multi({
      slug: 'increase-by-one',
      section: 'Operation and Assignment',
      prompt: {
        en: 'Which statements increase number by exactly 1? Select all that apply.',
        da: 'Hvilke sætninger øger number med præcis 1? Vælg alle, der passer.',
      },
      options: [
        { en: 'number++;', da: 'number++;' },
        { en: '++number;', da: '++number;' },
        { en: 'number += 1;', da: 'number += 1;' },
        { en: 'number--;', da: 'number--;' },
        { en: 'number += 2;', da: 'number += 2;' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'number++, ++number and number += 1 all add exactly 1. number-- subtracts 1, and number += 2 adds 2.',
        da: 'number++, ++number og number += 1 lægger alle præcis 1 til. number-- trækker 1 fra, og number += 2 lægger 2 til.',
      },
    }),
    b.typed({
      slug: 'add-bonus-typed',
      section: 'Operation and Assignment',
      prompt: {
        en: 'Write the compound assignment statement that adds 3 to score.',
        da: 'Skriv den sammensatte tildeling, der lægger 3 til score.',
      },
      code: 'int score = 10;\n{{answer}}\nSystem.out.println(score);',
      expected: 'score += 3;',
      codeCheck:
        'public class Main {\n    static int bonus(int start) {\n        int score = start;\n        {{answer}}\n        return score;\n    }\n\n    public static void main(String[] args) {\n        if (bonus(10) != 13) throw new AssertionError("10 + 3");\n        if (bonus(0) != 3) throw new AssertionError("0 + 3");\n        if (bonus(-5) != -2) throw new AssertionError("-5 + 3");\n    }\n}',
      explanation: {
        en: 'The += operator adds the right-hand side to score and assigns the sum back to score, so 10 becomes 13 and -5 becomes -2.',
        da: 'Operatoren += lægger højresiden til score og tildeler summen tilbage til score, så 10 bliver 13 og -5 bliver -2.',
      },
    }),
    b.bug({
      slug: 'double-bug',
      section: 'Operation and Assignment',
      prompt: {
        en: 'The code should double number, so it prints 10, but it prints 7. Mark the line with the bug.',
        da: 'Koden skal fordoble number, så den udskriver 10, men den udskriver 7. Markér linjen med fejlen.',
      },
      code: 'int number = 5;\nnumber += 2;\nSystem.out.println(number);',
      line: 2,
      explanation: {
        en: 'Line 2 adds 2 to number. Doubling needs the multiplication assignment number *= 2.',
        da: 'Linje 2 lægger 2 til number. Fordobling kræver den sammensatte tildeling number *= 2.',
      },
    }),
    b.output({
      slug: 'ticket-counters',
      section: 'Operation and Assignment',
      code: 'int tickets = 20;\ntickets -= 6;\ntickets += 2;\ntickets /= 2;\nSystem.out.println(tickets);',
      options: ['8', '7', '10', '6'],
      answer: 0,
      explanation: {
        en: 'The operations run in order: 20 - 6 = 14, 14 + 2 = 16, and 16 / 2 = 8.',
        da: 'Operationerne udføres i rækkefølge: 20 - 6 = 14, 14 + 2 = 16 og 16 / 2 = 8.',
      },
    }),

    // Postfix `a++`
    b.output({
      slug: 'postfix-prints-old',
      section: 'Postfix `a++`',
      code: 'int a = 7;\nSystem.out.println(a++);\nSystem.out.println(a);',
      options: ['7\n8', '8\n8', '8\n7', '7\n7'],
      answer: 0,
      explanation: {
        en: 'Postfix has the old value 7 and updates a to 8 before the println call runs, so the first line prints the saved value 7 while a is already 8. The second println prints the new value 8.',
        da: 'Postfix har den gamle værdi 7 og opdaterer a til 8, før println-kaldet kører, så den første linje udskriver den gemte værdi 7, selv om a allerede er 8. Den anden println udskriver den nye værdi 8.',
      },
    }),
    b.single({
      slug: 'postfix-assignment',
      section: 'Postfix `a++`',
      prompt: {
        en: 'What are the values of a and b after this code runs?',
        da: 'Hvilke værdier har a og b, efter denne kode har kørt?',
      },
      code: 'int a = 5;\nint b = a++;',
      options: [
        { en: 'a is 6 and b is 5', da: 'a er 6, og b er 5' },
        { en: 'a is 5 and b is 6', da: 'a er 5, og b er 6' },
        { en: 'a is 6 and b is 6', da: 'a er 6, og b er 6' },
        { en: 'a is 5 and b is 5', da: 'a er 5, og b er 5' },
      ],
      answer: 0,
      explanation: {
        en: 'a++ returns the old value 5 and updates a to 6 before the assignment completes, so b receives 5 while a ends at 6.',
        da: 'a++ giver den gamle værdi 5 og opdaterer a til 6, før tildelingen afsluttes, så b modtager 5, mens a ender på 6.',
      },
    }),
    b.output({
      slug: 'postfix-decrement',
      section: 'Postfix `a++`',
      code: 'int lives = 3;\nSystem.out.println(lives--);\nSystem.out.println(lives);',
      options: ['3\n2', '2\n3', '2\n2', '3\n3'],
      answer: 0,
      explanation: {
        en: 'The postfix decrement lives-- has the current value 3 and decreases lives to 2 before the println call runs, so the first line prints 3 and the second prints 2.',
        da: 'lives-- er postfix: udtrykket har den aktuelle værdi 3 og mindsker lives til 2, før println-kaldet kører, så den første linje udskriver 3 og den anden udskriver 2.',
      },
    }),
    retire(b.matrix({
      slug: 'postfix-facts',
      section: 'Postfix `a++`',
      prompt: {
        en: 'Is each statement about postfix true or false?',
        da: 'Er hvert udsagn om postfix sandt eller falsk?',
      },
      rows: [
        [{ en: 'Postfix uses the value before it changes it.', da: 'Postfix bruger værdien, før den ændrer den.' }, 0],
        [{ en: 'a++ increases a by 1.', da: 'a++ øger a med 1.' }, 0],
        [{ en: 'System.out.println(a++) prints the new value of a.', da: 'System.out.println(a++) udskriver den nye værdi af a.' }, 1],
        [{ en: 'a-- decreases a by 1 after the old value has been used.', da: 'a-- mindsker a med 1, efter den gamle værdi er brugt.' }, 0],
        [{ en: 'a++ only changes a when its value is printed.', da: 'a++ ændrer kun a, når dens værdi bliver udskrevet.' }, 1],
      ],
      explanation: {
        en: 'Postfix yields the value as it was and then changes it by 1, in either direction. The change happens whether or not the value is printed, and a++ adds 1, not 2.',
        da: 'Postfix giver værdien, som den var, og ændrer den derefter med 1, i begge retninger. Ændringen sker, uanset om værdien bliver udskrevet, og a++ lægger 1 til, ikke 2.',
      },
    })),
    b.matrix({
      slug: 'postfix-facts-update-order',
      section: 'Postfix `a++`',
      prompt: {
        en: 'Is each statement about postfix true or false? Look at what the expression returns and when it changes the variable.',
        da: 'Er hvert udsagn om postfix sandt eller falsk? Se på, hvad udtrykket giver, og hvornår det ændrer variablen.',
      },
      rows: [
        [{ en: 'Postfix returns the value the variable had before the change.', da: 'Postfix giver den værdi, variablen havde før ændringen.' }, 0],
        [{ en: 'a++ increases a by 1.', da: 'a++ øger a med 1.' }, 0],
        [{ en: 'System.out.println(a++) prints the new value of a.', da: 'System.out.println(a++) udskriver den nye værdi af a.' }, 1],
        [
          {
            en: 'a-- returns the old value and decreases a by 1 before the enclosing call or assignment uses the value.',
            da: 'a-- giver den gamle værdi og mindsker a med 1, før det omsluttende metodekald eller tildeling bruger værdien.',
          },
          0,
        ],
        [{ en: 'a++ only changes a when its value is printed.', da: 'a++ ændrer kun a, når dens værdi bliver udskrevet.' }, 1],
      ],
      explanation: {
        en: 'Postfix returns the value the variable had before the change and updates the variable before the enclosing call or assignment consumes the result. The change happens whether or not the value is printed, and a++ adds 1, not 2.',
        da: 'Postfix giver den værdi, variablen havde før ændringen, og opdaterer variablen, før det omsluttende metodekald eller tildeling bruger resultatet. Ændringen sker, uanset om værdien bliver udskrevet, og a++ lægger 1 til, ikke 2.',
      },
    }),
    b.bug({
      slug: 'postfix-wrong-prefix-bug',
      section: 'Postfix `a++`',
      prompt: {
        en: 'The program should print 5 and then 6, but it prints 6 and 6. Mark the line with the bug.',
        da: 'Programmet skal udskrive 5 og derefter 6, men det udskriver 6 og 6. Markér linjen med fejlen.',
      },
      code: 'int a = 5;\nSystem.out.println(++a);\nSystem.out.println(a);',
      line: 2,
      explanation: {
        en: 'Line 2 uses prefix, so a is increased before it is printed. The first print needs postfix: System.out.println(a++);',
        da: 'Linje 2 bruger prefix, så a øges, før den udskrives. Den første udskrift kræver postfix: System.out.println(a++);',
      },
    }),
    b.typed({
      slug: 'postfix-print-typed',
      section: 'Postfix `a++`',
      prompt: {
        en: 'Write the System.out.println statement that prints the old value of a and increases a by 1.',
        da: 'Skriv System.out.println-sætningen, der udskriver den gamle værdi af a og øger a med 1.',
      },
      code: 'int a = 5;\n{{answer}}\nSystem.out.println(a);',
      expected: 'System.out.println(a++);',
      alternatives: ['System.out.println((a++));'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) throws Exception {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        int a = 5;\n        {{answer}}\n        System.setOut(original);\n        String printed = buffer.toString().trim();\n        if (!printed.equals("5")) throw new AssertionError("printed " + printed);\n        if (a != 6) throw new AssertionError("a is " + a);\n    }\n}',
      explanation: {
        en: 'a++ is postfix: the expression has the old value 5, and a is increased to 6 before the println call runs, so the call prints 5. Prefix would print 6 instead.',
        da: 'a++ er postfix: udtrykket har den gamle værdi 5, og a øges til 6, før println-kaldet kører, så kaldet udskriver 5. Prefix ville udskrive 6 i stedet.',
      },
    }),

    // Prefix `++a`
    b.output({
      slug: 'prefix-prints-new',
      section: 'Prefix `++a`',
      code: 'int a = 4;\nSystem.out.println(++a);\nSystem.out.println(a);',
      options: ['5\n5', '4\n5', '5\n4', '4\n4'],
      answer: 0,
      explanation: {
        en: 'Prefix increases a from 4 to 5 before the value is used, so both println calls print 5.',
        da: 'Prefix øger a fra 4 til 5, før værdien bruges, så begge println-kald udskriver 5.',
      },
    }),
    b.output({
      slug: 'prefix-decrement',
      section: 'Prefix `++a`',
      code: 'int count = 5;\nSystem.out.println(--count);\nSystem.out.println(count);',
      options: ['4\n4', '5\n4', '4\n5', '5\n5'],
      answer: 0,
      explanation: {
        en: 'The prefix decrement --count lowers count to 4 and then yields that new value, so both lines print 4.',
        da: '--count er prefix: count sænkes til 4, og derefter giver udtrykket den nye værdi, så begge linjer udskriver 4.',
      },
    }),
    b.multi({
      slug: 'prefix-then-print',
      section: 'Prefix `++a`',
      prompt: {
        en: 'Which statements increase a by 1 and then print the updated value of a? Select all that apply.',
        da: 'Hvilke sætninger øger a med 1 og udskriver derefter den opdaterede værdi af a? Vælg alle, der passer.',
      },
      options: [
        { en: 'System.out.println(++a);', da: 'System.out.println(++a);' },
        { en: 'a++; System.out.println(a);', da: 'a++; System.out.println(a);' },
        { en: 'System.out.println(a++);', da: 'System.out.println(a++);' },
        { en: 'System.out.println(a); a++;', da: 'System.out.println(a); a++;' },
        { en: '++a; System.out.println(a);', da: '++a; System.out.println(a);' },
      ],
      answers: [0, 1, 4],
      explanation: {
        en: 'All three increase a before it is printed: println(++a) increments inside the call, and the other two increment in one statement and print in the next. println(a++) prints the old value first, and printing before a++ prints it too early.',
        da: 'Alle tre øger a, før den udskrives: println(++a) øger inde i kaldet, og de to andre øger i én sætning og udskriver i den næste. println(a++) udskriver den gamle værdi først, og udskrift før a++ udskriver den for tidligt.',
      },
    }),
    b.bug({
      slug: 'prefix-decrement-bug',
      section: 'Prefix `++a`',
      prompt: {
        en: 'The program should print 4 and then 4, but it prints 5 and 4. Mark the line with the bug.',
        da: 'Programmet skal udskrive 4 og derefter 4, men det udskriver 5 og 4. Markér linjen med fejlen.',
      },
      code: 'int count = 5;\nSystem.out.println(count--);\nSystem.out.println(count);',
      line: 2,
      explanation: {
        en: 'count-- is postfix: the expression has the old value 5 and count is decreased to 4 before the println call runs, so line 2 prints 5. To decrease first and print 4, use --count.',
        da: 'count-- er postfix: udtrykket har den gamle værdi 5, og count mindskes til 4, før println-kaldet kører, så linje 2 udskriver 5. Brug --count for først at mindske og derefter udskrive 4.',
      },
    }),
    b.matrix({
      slug: 'prefix-facts',
      section: 'Prefix `++a`',
      prompt: {
        en: 'Is each statement about prefix true or false?',
        da: 'Er hvert udsagn om prefix sandt eller falsk?',
      },
      rows: [
        [{ en: 'Prefix changes the value before it is used.', da: 'Prefix ændrer værdien, før den bruges.' }, 0],
        [{ en: 'System.out.println(++a) prints the new value of a.', da: 'System.out.println(++a) udskriver den nye værdi af a.' }, 0],
        [{ en: 'int b = ++a; stores the increased value in b.', da: 'int b = ++a; gemmer den øgede værdi i b.' }, 0],
        [{ en: 'The expression ++a yields the value a had before the increment.', da: 'Udtrykket ++a giver den værdi, a havde før stigningen.' }, 1],
        [{ en: 'Prefix ++ only has an effect when the result is assigned to a variable.', da: 'Prefix ++ har kun virkning, når resultatet tildeles en variabel.' }, 1],
      ],
      explanation: {
        en: 'Prefix updates first and then yields the new value, whether it increments or decrements. The update happens even when the expression value is printed or thrown away, so ++a alone still increases a.',
        da: 'Prefix opdaterer først og giver derefter den nye værdi, uanset om den øger eller mindsker. Opdateringen sker, selv når udtrykkets værdi bliver udskrevet eller kasseret, så ++a alene øger stadig a.',
      },
    }),
    b.typed({
      slug: 'prefix-print-typed',
      section: 'Prefix `++a`',
      prompt: {
        en: 'Write the System.out.println statement that increases a by 1 and then prints the updated value.',
        da: 'Skriv System.out.println-sætningen, der øger a med 1 og derefter udskriver den opdaterede værdi.',
      },
      code: 'int a = 5;\n{{answer}}\nSystem.out.println(a);',
      expected: 'System.out.println(++a);',
      alternatives: ['System.out.println((++a));'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) throws Exception {\n        java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();\n        java.io.PrintStream original = System.out;\n        System.setOut(new java.io.PrintStream(buffer));\n        int a = 5;\n        {{answer}}\n        System.setOut(original);\n        String printed = buffer.toString().trim();\n        if (!printed.equals("6")) throw new AssertionError("printed " + printed);\n        if (a != 6) throw new AssertionError("a is " + a);\n    }\n}',
      explanation: {
        en: '++a is prefix: a becomes 6 first, and println then receives 6. With a++ the print would show 5.',
        da: '++a er prefix: a bliver først 6, og println modtager derefter 6. Med a++ ville udskriften vise 5.',
      },
    }),

    // Prefix vs Postfix
    b.output({
      slug: 'mixed-print-order',
      section: 'Prefix vs Postfix',
      code: 'int a = 3;\nint b = 3;\nSystem.out.println(a++);\nSystem.out.println(++b);\nSystem.out.println(a);\nSystem.out.println(b);',
      options: ['3\n4\n4\n4', '3\n4\n3\n4', '4\n4\n4\n4', '3\n3\n4\n4'],
      answer: 0,
      explanation: {
        en: 'a++ has the old value 3 and makes a 4 before the println call runs, so the first line prints 3; ++b makes b 4 and yields 4, so the second line prints 4. The last two lines therefore print 4 and 4.',
        da: 'a++ har den gamle værdi 3 og gør a til 4, før println-kaldet kører, så den første linje udskriver 3; ++b gør b til 4 og giver 4, så den anden linje udskriver 4. De sidste to linjer udskriver derfor 4 og 4.',
      },
    }),
    retire(b.match({
      slug: 'expression-orders',
      section: 'Prefix vs Postfix',
      prompt: {
        en: 'Match each expression to the order in which it uses and changes the value.',
        da: 'Match hvert udtryk med den rækkefølge, det bruger og ændrer værdien i.',
      },
      pairs: [
        [{ code: 'a++' }, { en: 'Use the value, then increase it by 1', da: 'Brug værdien, og øg den derefter med 1' }],
        [{ code: '++a' }, { en: 'Increase it by 1, then use the value', da: 'Øg den med 1, og brug derefter værdien' }],
        [{ code: 'a--' }, { en: 'Use the value, then decrease it by 1', da: 'Brug værdien, og mindsk den derefter med 1' }],
        [{ code: '--a' }, { en: 'Decrease it by 1, then use the value', da: 'Mindsk den med 1, og brug derefter værdien' }],
      ],
      explanation: {
        en: 'Postfix (a++ and a--) yields the old value before changing it. Prefix (++a and --a) changes the value first and then yields the new one.',
        da: 'Postfix (a++ og a--) giver den gamle værdi, før den ændres. Prefix (++a og --a) ændrer værdien først og giver derefter den nye.',
      },
    })),
    b.match({
      slug: 'expression-orders-return-and-update',
      section: 'Prefix vs Postfix',
      prompt: {
        en: 'Match each expression to what it returns and when it changes the variable.',
        da: 'Match hvert udtryk med, hvad det giver, og hvornår det ændrer variablen.',
      },
      pairs: [
        [
          { code: 'a++' },
          { en: 'Returns the old value and increases a by 1 before the call or assignment uses it', da: 'Giver den gamle værdi og øger a med 1, før kaldet eller tildelingen bruger den' },
        ],
        [{ code: '++a' }, { en: 'Increases a by 1 and returns the new value', da: 'Øger a med 1 og giver den nye værdi' }],
        [
          { code: 'a--' },
          { en: 'Returns the old value and decreases a by 1 before the call or assignment uses it', da: 'Giver den gamle værdi og mindsker a med 1, før kaldet eller tildelingen bruger den' },
        ],
        [{ code: '--a' }, { en: 'Decreases a by 1 and returns the new value', da: 'Mindsker a med 1 og giver den nye værdi' }],
      ],
      explanation: {
        en: 'Postfix (a++ and a--) returns the old value and updates the variable before the enclosing call or assignment consumes the result. Prefix (++a and --a) changes the value first and then returns the new one.',
        da: 'Postfix (a++ og a--) giver den gamle værdi og opdaterer variablen, før det omsluttende metodekald eller tildeling bruger resultatet. Prefix (++a og --a) ændrer værdien først og giver derefter den nye.',
      },
    }),
    b.typed({
      slug: 'standalone-increase-typed',
      section: 'Prefix vs Postfix',
      prompt: {
        en: 'Write one statement that increases a by 1 and prints nothing.',
        da: 'Skriv én sætning, der øger a med 1 og ikke udskriver noget.',
      },
      code: 'static int next(int start) {\n    int a = start;\n{{answer}}\n    return a;\n}',
      expected: 'a++;',
      alternatives: ['++a;', 'a += 1;', 'a = a + 1;', 'a = 1 + a;'],
      codeCheck:
        'public class Main {\n    static int next(int start) {\n        int a = start;\n        {{answer}}\n        return a;\n    }\n\n    public static void main(String[] args) {\n        if (next(5) != 6) throw new AssertionError("5 -> 6");\n        if (next(0) != 1) throw new AssertionError("0 -> 1");\n        if (next(-2) != -1) throw new AssertionError("-2 -> -1");\n    }\n}',
      explanation: {
        en: 'Used as a statement on its own, a++, ++a, a += 1 and a = a + 1 all add 1. The prefix/postfix order only matters when the expression value is used.',
        da: 'Brugt alene som en sætning lægger a++, ++a, a += 1 og a = a + 1 alle 1 til. Forskellen på prefix og postfix betyder kun noget, når udtrykkets værdi bruges.',
      },
    }),
    b.single({
      slug: 'standalone-no-difference',
      section: 'Prefix vs Postfix',
      prompt: {
        en: 'a starts at 5. What is a after these two statements have run?',
        da: 'a starter på 5. Hvad er a, efter disse to sætninger har kørt?',
      },
      code: 'a++;\n++a;',
      options: [
        { en: '7', da: '7' },
        { en: '6', da: '6' },
        { en: '5', da: '5' },
        { en: '8', da: '8' },
      ],
      answer: 0,
      explanation: {
        en: 'Used alone, each statement adds 1 regardless of prefix or postfix: 5 becomes 6, then 7. The order only matters when the expression value is used.',
        da: 'Brugt alene lægger hver sætning 1 til, uanset om den er prefix eller postfix: 5 bliver 6 og derefter 7. Rækkefølgen betyder kun noget, når udtrykkets værdi bruges.',
      },
    }),
    b.output({
      slug: 'chained-assignments',
      section: 'Prefix vs Postfix',
      code: 'int a = 5;\nint b = a++;\nint c = ++a;\nSystem.out.println(b);\nSystem.out.println(c);',
      options: ['5\n7', '5\n6', '6\n6', '5\n5'],
      answer: 0,
      explanation: {
        en: 'b receives the old value 5, and a is already 6 when the assignment completes. After that ++a raises a to 7 and gives c that new value, so the output is 5 and 7.',
        da: 'b modtager den gamle værdi 5, og a er allerede 6, når tildelingen afsluttes. Så øger ++a a til 7 og giver c den nye værdi, så udskriften er 5 og 7.',
      },
    }),
    b.tokens({
      slug: 'postfix-token-choice',
      section: 'Prefix vs Postfix',
      prompt: {
        en: 'Complete the code with the token that makes it print 6 5.',
        da: 'Udfyld koden med det token, der får den til at udskrive 6 5.',
      },
      code: 'int a = 5;\nint b = {{pick}};\nSystem.out.println(a + " " + b);',
      tokens: ['a++', '++a', 'a--', '--a'],
      answers: { pick: 0 },
      explanation: {
        en: 'a++ returns the old value 5 and increases a to 6 before the assignment completes, so b is 5 and the line prints 6 5. ++a would give b 6 and print 6 6.',
        da: 'a++ giver den gamle værdi 5 og øger a til 6, før tildelingen afsluttes, så b er 5, og linjen udskriver 6 5. ++a ville give b 6 og udskrive 6 6.',
      },
    }),
    b.categorise({
      slug: 'yield-before-or-after',
      section: 'Prefix vs Postfix',
      prompt: {
        en: 'Sort each expression by the value it yields.',
        da: 'Sortér hvert udtryk efter, hvilken værdi det giver.',
      },
      categories: [
        { en: 'Gives the value from before the change', da: 'Giver værdien fra før ændringen' },
        { en: 'Gives the value from after the change', da: 'Giver værdien fra efter ændringen' },
      ],
      items: [
        [{ en: 'a++', da: 'a++' }, 0],
        [{ en: 'a--', da: 'a--' }, 0],
        [{ en: '++a', da: '++a' }, 1],
        [{ en: '--a', da: '--a' }, 1],
      ],
      explanation: {
        en: 'The postfix forms a++ and a-- hand back the value from before the change, while the prefix forms ++a and --a hand back the value from after it.',
        da: 'a++ og a-- er postfix og giver værdien fra før ændringen, mens ++a og --a er prefix og giver værdien fra efter ændringen.',
      },
    }),
  ],
};
