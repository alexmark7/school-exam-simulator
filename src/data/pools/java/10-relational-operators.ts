import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.10-relational-operators';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s03']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Operators
    b.single({
      slug: 'at-most-weight',
      section: 'Operators',
      prompt: {
        en: 'A parcel is allowed when its weight is at most 20 kg, including exactly 20 kg. weight is an int. Which condition matches the rule?',
        da: 'En pakke er tilladt, når dens vægt højst er 20 kg, også når den vejer præcis 20 kg. weight er en int. Hvilken betingelse passer på reglen?',
      },
      options: [
        { en: 'weight <= 20', da: 'weight <= 20' },
        { en: 'weight < 20', da: 'weight < 20' },
        { en: 'weight >= 20', da: 'weight >= 20' },
        { en: 'weight > 20', da: 'weight > 20' },
      ],
      answer: 0,
      explanation: {
        en: 'At most 20 kg includes parcels of exactly 20 kg, so the condition must be weight <= 20. The strict < would wrongly reject a parcel of exactly 20 kg, and >= accepts the weights that are too heavy.',
        da: 'Højst 20 kg omfatter også pakker på præcis 20 kg, så betingelsen skal være weight <= 20. Den strenge < ville fejlagtigt afvise en pakke på præcis 20 kg, og >= accepterer de vægte, der er for tunge.',
      },
    }),
    b.single({
      slug: 'boolean-not-int',
      section: 'Operators',
      prompt: {
        en: 'What happens when this line is compiled?',
        da: 'Hvad sker der, når denne linje kompileres?',
      },
      code: 'int points = 10 > 5;',
      options: [
        { en: 'It does not compile, because a comparison gives a boolean, not an int.', da: 'Den kan ikke kompilere, fordi en sammenligning giver en boolean og ikke en int.' },
        { en: 'points becomes 1, because true is stored as 1.', da: 'points bliver 1, fordi true gemmes som 1.' },
        { en: 'points becomes true, because the type is inferred.', da: 'points bliver true, fordi typen udledes automatisk.' },
        { en: 'It compiles and prints true.', da: 'Den kompilerer og udskriver true.' },
      ],
      answer: 0,
      explanation: {
        en: '10 > 5 gives the boolean true, and a boolean cannot be assigned to an int variable. Java does not turn true into 1.',
        da: '10 > 5 giver booleanen true, og en boolean kan ikke tildeles en int-variabel. Java gør ikke true til 1.',
      },
    }),
    b.single({
      slug: 'decimal-comparison',
      section: 'Operators',
      prompt: {
        en: 'price is 19.99 and budget is 20.0, both double. Which expression is true?',
        da: 'price er 19.99 og budget er 20.0, begge double. Hvilket udtryk er sandt?',
      },
      options: [
        { en: 'price < budget', da: 'price < budget' },
        { en: 'price > budget', da: 'price > budget' },
        { en: 'price >= budget', da: 'price >= budget' },
        { en: 'budget <= price', da: 'budget <= price' },
      ],
      answer: 0,
      explanation: {
        en: 'Relational operators also compare decimal types. 19.99 is less than 20.0, so price < budget is true. price > budget, price >= budget and budget <= price all require price to be at least as large as budget, which it is not.',
        da: 'Relationsoperatorer sammenligner også kommataltyper. 19.99 er mindre end 20.0, så price < budget er sand. price > budget, price >= budget og budget <= price kræver alle, at price mindst er lige så stor som budget, hvilket den ikke er.',
      },
    }),
    b.output({
      slug: 'values-at-comparison-time',
      section: 'Operators',
      prompt: {
        en: 'Note that stock changes between the two comparisons.',
        da: 'Bemærk, at stock ændres mellem de to sammenligninger.',
      },
      code: 'int stock = 3;\nboolean before = stock >= 5;\nstock = 7;\nboolean after = stock >= 5;\nSystem.out.println(before);\nSystem.out.println(after);',
      options: ['false\ntrue', 'true\ntrue', 'false\nfalse', 'true\nfalse'],
      answer: 0,
      explanation: {
        en: 'before is computed while stock is 3, so 3 >= 5 is false. After stock becomes 7, 7 >= 5 is true. A boolean stores the result at the moment the comparison runs; it does not follow the variable afterwards.',
        da: 'before beregnes, mens stock er 3, så 3 >= 5 er falsk. Efter stock bliver 7, er 7 >= 5 sand. En boolean gemmer resultatet i det øjeblik, sammenligningen kører; den følger ikke variablen bagefter.',
      },
    }),
    b.match({
      slug: 'operator-meanings',
      section: 'Operators',
      prompt: {
        en: 'Match each operator to its meaning.',
        da: 'Match hver operator med dens betydning.',
      },
      pairs: [
        [{ code: '>' }, { en: 'Strictly greater than', da: 'Strengt større end' }],
        [{ code: '<' }, { en: 'Strictly less than', da: 'Strengt mindre end' }],
        [{ code: '>=' }, { en: 'Greater than or equal to', da: 'Større end eller lig med' }],
        [{ code: '<=' }, { en: 'Less than or equal to', da: 'Mindre end eller lig med' }],
      ],
      explanation: {
        en: '> and < are strict: they are false when the values are equal. >= and <= also accept equality, which is why 10 >= 10 is true.',
        da: '> og < er strenge: de er falske, når værdierne er ens. >= og <= accepterer også lighed, og derfor er 10 >= 10 sand.',
      },
    }),
    b.matrix({
      slug: 'comparison-truths',
      section: 'Operators',
      prompt: {
        en: 'Is each comparison true or false?',
        da: 'Er hver sammenligning sand eller falsk?',
      },
      rows: [
        [{ en: 'int a = 7; int b = 7; a > b', da: 'int a = 7; int b = 7; a > b' }, 1],
        [{ en: 'int a = 7; int b = 7; a >= b', da: 'int a = 7; int b = 7; a >= b' }, 0],
        [{ en: 'double d = 3.5; d < 4.0', da: 'double d = 3.5; d < 4.0' }, 0],
        [{ en: 'int points = 10; points <= 4', da: 'int points = 10; points <= 4' }, 1],
        [{ en: 'int low = -2; int high = -1; low < high', da: 'int low = -2; int high = -1; low < high' }, 0],
      ],
      explanation: {
        en: '7 > 7 is false because the values are equal, while 7 >= 7 is true. 3.5 < 4.0 and -2 < -1 are decided by the usual number order, and 10 <= 4 is false because 10 is larger.',
        da: '7 > 7 er falsk, fordi værdierne er ens, mens 7 >= 7 er sand. 3.5 < 4.0 og -2 < -1 afgøres af den almindelige talrækkefølge, og 10 <= 4 er falsk, fordi 10 er større.',
      },
    }),
    b.output({
      slug: 'three-prints',
      section: 'Operators',
      code: 'int a = 5;\nint b = 10;\nSystem.out.println(a > b);\nSystem.out.println(a <= b);\nSystem.out.println(b >= 10);',
      options: ['false\ntrue\ntrue', 'true\ntrue\ntrue', 'false\nfalse\ntrue', 'false\ntrue\nfalse'],
      answer: 0,
      explanation: {
        en: 'a > b is false because 5 is not greater than 10. a <= b is true, and b >= 10 is true because b is exactly 10.',
        da: 'a > b er falsk, fordi 5 ikke er større end 10. a <= b er sand, og b >= 10 er sand, fordi b er præcis 10.',
      },
    }),
    b.bug({
      slug: 'strict-boundary',
      section: 'Operators',
      prompt: {
        en: 'isAdult(18) should return true, but it returns false. Mark the line with the bug.',
        da: 'isAdult(18) skal returnere true, men den returnerer false. Markér linjen med fejlen.',
      },
      code: 'static boolean isAdult(int age) {\n    boolean adult = age > 18;\n    return adult;\n}',
      line: 2,
      explanation: {
        en: 'Line 2 uses the strict >, so age 18 is not greater than 18 and the result is false. It must be age >= 18 to include the boundary.',
        da: 'Linje 2 bruger den strenge >, så alderen 18 er ikke større end 18, og resultatet bliver false. Der skal stå age >= 18 for at medtage grænsen.',
      },
    }),
    retire(b.typed({
      slug: 'declare-too-fast',
      section: 'Operators',
      prompt: {
        en: 'Declare a boolean variable named tooFast that is true when speed is greater than limit.',
        da: 'Deklarér en boolean-variabel med navnet tooFast, som er true, når speed er større end limit.',
      },
      code: 'static boolean checkSpeed(int speed, int limit) {\n{{answer}}\n    return tooFast;\n}',
      expected: 'boolean tooFast = speed > limit;',
      alternatives: ['boolean tooFast = limit < speed;'],
      codeCheck:
        'public class Main {\n    static boolean checkSpeed(int speed, int limit) {\n        {{answer}}\n        return tooFast;\n    }\n\n    public static void main(String[] args) {\n        if (!checkSpeed(60, 50)) throw new AssertionError("60 is over 50");\n        if (checkSpeed(50, 50)) throw new AssertionError("equal is not over");\n        if (checkSpeed(40, 50)) throw new AssertionError("40 is not over 50");\n    }\n}',
      explanation: {
        en: 'The declaration needs the type boolean, the name tooFast and the comparison speed > limit. The strict > keeps equal values from counting as too fast.',
        da: 'Deklarationen kræver typen boolean, navnet tooFast og sammenligningen speed > limit. Den strenge > gør, at ens værdier ikke tæller som for hurtige.',
      },
    })),
    b.typed({
      slug: 'declare-too-fast-strict-comparison',
      section: 'Operators',
      prompt: {
        en: 'Declare a boolean variable named tooFast that is true when speed is greater than limit. Use the explicit type boolean and one comparison with a strict operator (> or <), and leave the variable open for a new value.',
        da: 'Deklarér en boolean-variabel med navnet tooFast, som er true, når speed er større end limit. Brug den eksplicitte type boolean og én sammenligning med en streng operator (> eller <), og lad variablen være åben for en ny værdi.',
      },
      code: 'static boolean checkSpeed(int speed, int limit) {\n{{answer}}\n    return tooFast;\n}',
      expected: 'boolean tooFast = speed > limit;',
      alternatives: ['boolean tooFast = limit < speed;'],
      codeCheck:
        'public class Main {\n    static boolean checkSpeed(int speed, int limit) {\n        {{answer}}\n        boolean result = tooFast;\n        tooFast = false;\n        if (tooFast) throw new AssertionError("not a variable");\n        return result;\n    }\n\n    public static void main(String[] args) {\n        if (!checkSpeed(60, 50)) throw new AssertionError("60 is over 50");\n        if (checkSpeed(50, 50)) throw new AssertionError("equal is not over");\n        if (checkSpeed(40, 50)) throw new AssertionError("40 is not over 50");\n    }\n}',
      explanation: {
        en: 'The declaration needs the type boolean, the name tooFast and one strict comparison, such as speed > limit. The strict operator keeps equal values from counting as too fast. The variable is not final, because it must be possible to reassign it later.',
        da: 'Deklarationen kræver typen boolean, navnet tooFast og én streng sammenligning, som speed > limit. Den strenge operator gør, at ens værdier ikke tæller som for hurtige. Variablen er ikke final, fordi den skal kunne tildeles en ny værdi senere.',
      },
    }),
    retire(b.typed({
      slug: 'can-afford-direction',
      section: 'Operators',
      prompt: {
        en: 'Complete the return statement so canAfford returns true when the budget covers the price, including when they are equal. price and budget are both double.',
        da: 'Udfyld return-sætningen, så canAfford returnerer true, når budgettet dækker prisen, også når de er ens. price og budget er begge double.',
      },
      code: 'static boolean canAfford(double price, double budget) {\n    return {{answer}};\n}',
      expected: 'budget >= price',
      alternatives: ['price <= budget', '(budget >= price)'],
      codeCheck:
        'public class Main {\n    static boolean canAfford(double price, double budget) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!canAfford(80.0, 100.0)) throw new AssertionError("budget covers the price");\n        if (canAfford(100.0, 80.0)) throw new AssertionError("budget is too small");\n        if (!canAfford(75.5, 75.5)) throw new AssertionError("equal should pass");\n    }\n}',
      explanation: {
        en: 'The budget is the value that must be large enough, so it goes on the left: budget >= price. Reversing the operands would demand that the price be at least the budget, which is the opposite rule.',
        da: 'Budgettet er den værdi, der skal være stor nok, så det står til venstre: budget >= price. Bytter man om på operanderne, kræver man, at prisen mindst er lig budgettet, hvilket er den modsatte regel.',
      },
    })),
    b.typed({
      slug: 'can-afford-direction-one-comparison',
      section: 'Operators',
      prompt: {
        en: 'Complete the return statement so canAfford returns true when the budget covers the price, including when they are equal. price and budget are both double. Write one comparison with a relational operator.',
        da: 'Udfyld return-sætningen, så canAfford returnerer true, når budgettet dækker prisen, også når de er ens. price og budget er begge double. Skriv én sammenligning med en relationsoperator.',
      },
      code: 'static boolean canAfford(double price, double budget) {\n    return {{answer}};\n}',
      expected: 'budget >= price',
      alternatives: ['price <= budget', '(budget >= price)', '(price <= budget)'],
      codeCheck:
        'public class Main {\n    static boolean canAfford(double price, double budget) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (!canAfford(80.0, 100.0)) throw new AssertionError("budget covers the price");\n        if (canAfford(100.0, 80.0)) throw new AssertionError("budget is too small");\n        if (!canAfford(75.5, 75.5)) throw new AssertionError("equal should pass");\n    }\n}',
      explanation: {
        en: 'The budget is the value that must be large enough, so budget >= price states the rule, and price <= budget states the same rule in the other direction. Both directions are correct, because the comparison is symmetric, and both include the case where the two values are equal.',
        da: 'Budgettet er den værdi, der skal være stor nok, så budget >= price formulerer reglen, og price <= budget formulerer den samme regel i modsat retning. Begge retninger er korrekte, fordi sammenligningen er symmetrisk, og begge medtager det tilfælde, hvor de to værdier er ens.',
      },
    }),
    b.multi({
      slug: 'true-expressions',
      section: 'Operators',
      prompt: {
        en: 'Which expressions evaluate to true? Select all that apply.',
        da: 'Hvilke udtryk giver true? Vælg alle, der passer.',
      },
      options: [
        { en: '5 < 10', da: '5 < 10' },
        { en: '10 <= 10', da: '10 <= 10' },
        { en: '7 >= 8', da: '7 >= 8' },
        { en: '2.5 >= 2', da: '2.5 >= 2' },
        { en: '-3 > -2', da: '-3 > -2' },
      ],
      answers: [0, 1, 3],
      explanation: {
        en: '5 < 10, 10 <= 10 and 2.5 >= 2 are true. 7 >= 8 is false because 7 is smaller, and -3 > -2 is false because -3 lies further left on the number line.',
        da: '5 < 10, 10 <= 10 og 2.5 >= 2 er sande. 7 >= 8 er falsk, fordi 7 er mindre, og -3 > -2 er falsk, fordi -3 ligger længere til venstre på tallinjen.',
      },
    }),
    b.categorise({
      slug: 'equal-or-strict',
      section: 'Operators',
      prompt: {
        en: 'Sort each operator by whether the comparison it makes can give true when both values are equal.',
        da: 'Sortér hver operator efter, om den sammenligning, den laver, kan give true, når begge værdier er ens.',
      },
      categories: [
        { en: 'Can be true for equal values', da: 'Kan være sand for ens værdier' },
        { en: 'Never true for equal values', da: 'Aldrig sand for ens værdier' },
      ],
      items: [
        [{ en: '>=', da: '>=' }, 0],
        [{ en: '<=', da: '<=' }, 0],
        [{ en: '>', da: '>' }, 1],
        [{ en: '<', da: '<' }, 1],
      ],
      explanation: {
        en: '>= and <= include equality, so 10 >= 10 is true. The strict > and < require one value to be larger, so the comparison is false for equal values.',
        da: '>= og <= medtager lighed, så 10 >= 10 er sand. De strenge > og < kræver, at den ene værdi er større, så sammenligningen er falsk for ens værdier.',
      },
    }),
    b.matrix({
      slug: 'comparable-types',
      section: 'Operators',
      prompt: {
        en: 'Can a value of each type be used with a relational operator such as >?',
        da: 'Kan en værdi af hver type bruges med en relationsoperator som >?',
      },
      rows: [
        [{ en: 'float', da: 'float' }, 0],
        [{ en: 'short', da: 'short' }, 0],
        [{ en: 'byte', da: 'byte' }, 0],
        [{ en: 'boolean', da: 'boolean' }, 1],
        [{ en: 'String', da: 'String' }, 1],
      ],
      columns: [
        { en: 'Can be compared', da: 'Kan sammenlignes' },
        { en: 'Cannot be compared', da: 'Kan ikke sammenlignes' },
      ],
      explanation: {
        en: 'Relational operators compare all the listed numeric types: float, short, byte, int, double and long. char can also be compared, because it takes part in numeric promotion: \'B\' > \'A\' is true. boolean and String are not numeric, so expressions such as "a" < "b" or true > false do not compile.',
        da: 'Relationsoperatorer sammenligner alle de nævnte numeriske typer: float, short, byte, int, double og long. char kan også sammenlignes, fordi den deltager i numerisk konvertering: \'B\' > \'A\' er sand. boolean og String er ikke numeriske, så udtryk som "a" < "b" eller true > false kan ikke kompilere.',
      },
    }),
    b.tokens({
      slug: 'below-freezing',
      section: 'Operators',
      prompt: {
        en: 'Complete the statement so isFreezing is true only when temperature is below 0 degrees Celsius.',
        da: 'Udfyld sætningen, så isFreezing kun er true, når temperature er under 0 grader Celsius.',
      },
      code: 'int temperature = -3;\nboolean isFreezing = temperature {{op}} 0;',
      tokens: ['<', '<=', '>', '>='],
      answers: { op: 0 },
      explanation: {
        en: 'Below 0 means strictly less than 0, so the comparison is temperature < 0. The <= operator would also accept 0, which is not below freezing.',
        da: 'Under 0 betyder strengt mindre end 0, så sammenligningen er temperature < 0. Operatoren <= ville også acceptere 0, som ikke er under frysepunktet.',
      },
    }),
    b.bug({
      slug: 'wrong-direction',
      section: 'Operators',
      prompt: {
        en: 'isBelowLimit(3, 10) should return true, but it returns false. Mark the line with the bug.',
        da: 'isBelowLimit(3, 10) skal returnere true, men den returnerer false. Markér linjen med fejlen.',
      },
      code: 'static boolean isBelowLimit(int value, int limit) {\n    boolean below = value >= limit;\n    return below;\n}',
      line: 2,
      explanation: {
        en: 'Line 2 compares in the wrong direction: 3 >= 10 is false. It should be value < limit, which gives 3 < 10 and therefore true.',
        da: 'Linje 2 sammenligner i den forkerte retning: 3 >= 10 er falsk. Der skal stå value < limit, som giver 3 < 10 og dermed true.',
      },
    }),
  ],
};
