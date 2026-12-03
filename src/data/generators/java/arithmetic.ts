import type { Rng } from '../../../core/random';
import type { QuestionGenerator } from '../../../domain/types';
import { revisedTemplate, template } from '../template';

/**
 * Java families for arithmetic and small decisions:
 * - int-arith (note 06 Numbers)
 * - casting (note 07 Casting)
 * - inc-dec (note 22 Incrementing and Decrementing)
 * - ternary-boolean (note 15 Ternary Operator)
 *
 * Every shown snippet is a set of statements that runs inside `main` with
 * `java.util.*` imported (Java 17 only). The answer is derived from the
 * generated values in TypeScript, independently of the snippet's text.
 */

const JAVA = 'java' as const;

const WHAT_IS_PRINTED = {
  en: 'What is printed?',
  da: 'Hvad bliver udskrevet?',
};

function pickDistractors(answer: string, candidates: readonly string[]): string[] {
  const unique = [...new Set(candidates)].filter(
    (candidate) => candidate !== answer && candidate.trim() !== '',
  );
  if (unique.length < 3) {
    throw new Error(
      `Not enough distinct distractors for answer "${answer}": ${candidates.join(' | ')}`,
    );
  }
  return unique.slice(0, 3);
}

/**
 * Two ternaries over one condition, printed on one line. The distractors are
 * the outputs a learner gets by believing the condition is false for one or
 * both of them, so every wrong option is a concrete branch misreading.
 */
function comboQuestion(condition: boolean, first: readonly [string, string], second: readonly [string, string]) {
  const side = (flip: boolean, pair: readonly [string, string]) =>
    (flip ? !condition : condition) ? pair[0] : pair[1];
  const line = (flipFirst: boolean, flipSecond: boolean) =>
    `${side(flipFirst, first)} ${side(flipSecond, second)}`;
  return {
    answer: line(false, false),
    candidates: [line(true, false), line(false, true), line(true, true)],
  };
}

function intArith(rng: Rng) {
  if (rng.int(5) === 0) {
    const a = 9 + 2 * rng.int(12);
    const b = rng.pick([2, 4, 8]);
    const answer = String(a / b);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `a is a double, so b is promoted to double before division. The result is ${answer}; dividing two int values would discard the fractional part.`,
        da: `a er en double, så b bliver konverteret til double inden divisionen. Resultatet er ${answer}; med to int-værdier ville decimaldelen blive fjernet.`,
      },
      answer,
      distractors: [`${Math.floor(a / b)}.0`, `${a % b}.0`, `${a * b}.0`],
      code: `double a = ${a}.0;\nint b = ${b};\nSystem.out.println(a / b);`,
    };
  }

  const operator = rng.pick(['+', '-', '*', '/', '%']);
  const b = operator === '/' || operator === '%' ? rng.pick([2, 5]) : 2 + rng.int(8);
  let a = 12 + rng.int(28);
  while (a % b === 0) a = 12 + rng.int(28);
  const quotient = Math.floor(a / b);
  const remainder = a % b;
  const named = rng.int(2) === 1;

  let answer: string;
  let candidates: string[];
  let explanation: { en: string; da: string };
  switch (operator) {
    case '+': {
      const sum = a + b;
      answer = String(sum);
      candidates = [String(a - b), String(a * b), String(quotient)];
      explanation = {
        en: `a holds ${a} and b holds ${b}, and + adds the two int values: ${a} + ${b} = ${sum}.`,
        da: `a indeholder ${a} og b indeholder ${b}, og + lægger de to int-værdier sammen: ${a} + ${b} = ${sum}.`,
      };
      break;
    }
    case '-': {
      const difference = a - b;
      answer = String(difference);
      candidates = [String(a + b), String(b - a), String(quotient)];
      explanation = {
        en: `a holds ${a} and b holds ${b}, so a - b is ${a} - ${b} = ${difference}. With the operands swapped, ${b} - ${a} would be ${b - a}.`,
        da: `a indeholder ${a} og b indeholder ${b}, så a - b er ${a} - ${b} = ${difference}. Byttes operanderne om, ville ${b} - ${a} give ${b - a}.`,
      };
      break;
    }
    case '*': {
      const product = a * b;
      answer = String(product);
      candidates = [String(a + b), String(product - b), String(product + b)];
      explanation = {
        en: `* multiplies the two int values: ${a} * ${b} = ${product}. Multiplying as repeated addition, one ${b} too few gives ${product - b} and one too many gives ${product + b}.`,
        da: `* ganger de to int-værdier: ${a} * ${b} = ${product}. Regner man det ud som gentagen addition, giver én ${b} for lidt ${product - b} og én for meget ${product + b}.`,
      };
      break;
    }
    case '/': {
      answer = String(quotient);
      candidates = [
        `${(a / b).toFixed(1)}`,
        String(remainder),
        String(quotient + 1),
        String(quotient - 1),
      ];
      explanation = {
        en: `Both a and b are int, so Java removes the decimal part: ${a} / ${b} is ${quotient}, and the remainder ${remainder} is thrown away. That is integer division.`,
        da: `Både a og b er int, så Java fjerner decimaldelen: ${a} / ${b} giver ${quotient}, og resten ${remainder} smides væk. Det kaldes heltalsdivision.`,
      };
      break;
    }
    default: {
      answer = String(remainder);
      candidates = [
        String(quotient),
        `${(a / b).toFixed(1)}`,
        String(b - remainder),
        String(remainder + 1),
        String(remainder - 1),
      ];
      explanation = {
        en: `% gives the remainder after integer division: ${a} divided by ${b} is ${quotient} with ${remainder} left over, so ${a} % ${b} is ${remainder}. The quotient itself would be ${quotient}.`,
        da: `% giver resten efter heltalsdivision: ${a} divideret med ${b} er ${quotient} med ${remainder} til overs, så ${a} % ${b} er ${remainder}. Kvotienten selv ville være ${quotient}.`,
      };
      break;
    }
  }

  const resultNames: Record<string, string> = {
    '+': 'sum',
    '-': 'difference',
    '*': 'product',
    '/': 'quotient',
    '%': 'remainder',
  };
  const resultName = resultNames[operator] ?? 'result';
  const code = named
    ? `int a = ${a};
int b = ${b};
int ${resultName} = a ${operator} b;
System.out.println(${resultName});`
    : `int a = ${a};
int b = ${b};
System.out.println(a ${operator} b);`;

  return {
    prompt: WHAT_IS_PRINTED,
    explanation,
    answer,
    distractors: pickDistractors(answer, candidates),
    code,
  };
}

function casting(rng: Rng, revised: boolean) {
  const shape = rng.int(4);
  if (shape === 3) {
    const count = 5 + 2 * rng.int(16);
    const exact = `${count / 2}`;
    const roundedDown = `${Math.floor(count / 2)}.0`;
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `Assigning count to widened automatically converts the int to double. The first division therefore gives ${exact}. In the second assignment the division happens with two int operands, so the fractional part is lost before the result is converted to double.`,
        da: `Når count tildeles widened, bliver værdien automatisk konverteret fra int til double. Den første division giver derfor ${exact}. I den anden tildeling sker divisionen med to int-værdier, så decimaldelen forsvinder, før resultatet konverteres til double.`,
      },
      answer: `${exact}\n${roundedDown}`,
      distractors: [`${roundedDown}\n${exact}`, `${exact}\n${exact}`, `${roundedDown}\n${roundedDown}`],
      code: `int count = ${count};\ndouble widened = count;\ndouble afterDivision = count / 2;\nSystem.out.println(widened / 2);\nSystem.out.println(afterDivision);`,
    };
  }

  if (shape === 0) {
    const value = rng.pick([21.7, 5.9, 12.6, 99.5, 3.8, 45.9, 7.5, 33.6, 16.5]);
    const name = rng.pick(['price', 'temperature', 'height', 'weight', 'measurement']);
    const whole = Math.trunc(value);
    const answer = String(whole);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `The cast (int) truncates toward zero: it drops the decimal part, so ${value} becomes ${whole}. It does not round — rounding ${value} would give ${whole + 1}.`,
        da: `Casten (int) trunkerer mod nul: decimaldelen droppes, så ${value} bliver til ${whole}. Den runder ikke — afrunding af ${value} ville give ${whole + 1}.`,
      },
      answer,
      distractors: pickDistractors(answer, [String(whole + 1), String(value), `${whole}.0`]),
      code: `double ${name} = ${value};
int whole = (int) ${name};
System.out.println(whole);`,
    };
  }
  if (shape === 1) {
    const value = rng.pick([-5.7, -3.5, -45.9, -12.8, -0.5, -9.9]);
    const name = rng.pick(['balance', 'position', 'temperature', 'weight', 'measurement']);
    const whole = Math.trunc(value);
    const answer = String(whole);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: revised ? {
        en: `The (int) cast drops the fractional part, so ${value} becomes ${whole}. Math.floor(${value}) instead moves down to ${whole - 1}.`,
        da: `Typekonverteringen med (int) fjerner decimaldelen, så ${value} bliver til ${whole}. Math.floor(${value}) runder i stedet ned til ${whole - 1}.`,
      } : {
        en: `The cast (int) truncates toward zero: ${value} becomes ${whole}, not ${whole - 1}. Rounding would give ${whole - 1}, but the cast only drops the decimal part.`,
        da: `Casten (int) trunkerer mod nul: ${value} bliver til ${whole} og ikke ${whole - 1}. Afrunding ville give ${whole - 1}, men casten dropper kun decimaldelen.`,
      },
      answer,
      distractors: pickDistractors(answer, [String(whole - 1), String(value), `${whole}.0`]),
      code: `double ${name} = ${value};
int whole = (int) ${name};
System.out.println(whole);`,
    };
  }
  const divisor = rng.pick([4, 8]);
  let sum = 9 + rng.int(32);
  while (sum % divisor < divisor / 2) sum = 9 + rng.int(32);
  const average = sum / divisor;
  const whole = Math.trunc(average);
  const answer = String(whole);
  return {
    prompt: WHAT_IS_PRINTED,
    explanation: {
      en: `${sum} / ${divisor}.0 is ${average}, and the cast (int) truncates that to ${whole}. The decimal part is dropped; rounding to the nearest whole number would give ${whole + 1}.`,
      da: `${sum} / ${divisor}.0 er ${average}, og casten (int) trunkerer den til ${whole}. Decimaldelen droppes; afrunding ville give ${whole + 1}.`,
    },
    answer,
    distractors: pickDistractors(answer, [String(average), String(whole + 1), `${whole}.0`]),
    code: `int sum = ${sum};
double average = sum / ${divisor}.0;
int whole = (int) average;
System.out.println(whole);`,
  };
}

function incDec(rng: Rng, revised: boolean) {
  const shape = rng.int(6);
  const n = shape === 4 ? 3 + rng.int(10) : shape === 5 ? 2 + rng.int(9) : 2 + rng.int(11);

  if (shape === 0) {
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: revised ? {
        en: `a++ increases a to ${n + 1} but yields the old value ${n} as the argument to println. The second call reads the updated value.`,
        da: `a++ øger a til ${n + 1}, men giver den gamle værdi ${n} som argument til println. Det andet kald læser den opdaterede værdi.`,
      } : {
        en: `a++ is postfix: the old value ${n} is printed first, and afterwards a holds ${n + 1}. The second println therefore prints ${n + 1}.`,
        da: `a++ er postfix: den gamle værdi ${n} udskrives først, og derefter indeholder a ${n + 1}. Den anden udskrivning viser derfor ${n + 1}.`,
      },
      answer: `${n}\n${n + 1}`,
      distractors: pickDistractors(`${n}\n${n + 1}`, [`${n + 1}\n${n + 1}`, `${n + 1}\n${n}`, `${n}\n${n}`]),
      code: `int a = ${n};
System.out.println(a++);
System.out.println(a);`,
    };
  }
  if (shape === 1) {
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `++a is prefix: a is increased to ${n + 1} before the value is used, so both printlns print ${n + 1}.`,
        da: `++a er prefix: a bliver øget til ${n + 1}, før værdien bruges, så begge udskrivninger viser ${n + 1}.`,
      },
      answer: `${n + 1}\n${n + 1}`,
      distractors: pickDistractors(`${n + 1}\n${n + 1}`, [`${n}\n${n}`, `${n}\n${n + 1}`, `${n + 1}\n${n}`]),
      code: `int a = ${n};
System.out.println(++a);
System.out.println(a);`,
    };
  }
  if (shape === 2) {
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `b = a++ stores the old value: b holds ${n}, while a itself becomes ${n + 1}. The println therefore shows "${n} ${n + 1}".`,
        da: `b = a++ gemmer den gamle værdi: b indeholder ${n}, mens a selv bliver ${n + 1}. Udskrivningen viser derfor "${n} ${n + 1}".`,
      },
      answer: `${n} ${n + 1}`,
      distractors: pickDistractors(`${n} ${n + 1}`, [`${n + 1} ${n + 1}`, `${n + 1} ${n}`, `${n} ${n}`]),
      code: `int a = ${n};
int b = a++;
System.out.println(b + " " + a);`,
    };
  }
  if (shape === 3) {
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: {
        en: `b = ++a increases a to ${n + 1} first, so both b and a hold ${n + 1} when the line is printed.`,
        da: `b = ++a øger a til ${n + 1} først, så både b og a indeholder ${n + 1}, når linjen udskrives.`,
      },
      answer: `${n + 1} ${n + 1}`,
      distractors: pickDistractors(`${n + 1} ${n + 1}`, [`${n} ${n + 1}`, `${n + 1} ${n}`, `${n} ${n}`]),
      code: `int a = ${n};
int b = ++a;
System.out.println(b + " " + a);`,
    };
  }
  if (shape === 4) {
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: revised ? {
        en: `a-- decreases a to ${n - 1} but yields ${n} for the first println. Then --a decreases a to ${n - 2} and yields that updated value for the second println.`,
        da: `a-- sænker a til ${n - 1}, men giver ${n} til det første println-kald. Derefter sænker --a a til ${n - 2} og giver den nye værdi til det andet kald.`,
      } : {
        en: `a-- prints the old value ${n} and lowers a to ${n - 1}. Then --a lowers a to ${n - 2} before printing it, so the output is ${n} and ${n - 2}.`,
        da: `a-- udskriver den gamle værdi ${n} og sænker a til ${n - 1}. Derefter sænker --a a til ${n - 2}, før den udskrives, så der udskrives ${n} og ${n - 2}.`,
      },
      answer: `${n}\n${n - 2}`,
      distractors: pickDistractors(`${n}\n${n - 2}`, [`${n - 1}\n${n - 2}`, `${n}\n${n - 1}`, `${n}\n${n}`]),
      code: `int a = ${n};
System.out.println(a--);
System.out.println(--a);`,
    };
  }
  return {
    prompt: WHAT_IS_PRINTED,
    explanation: revised ? {
      en: `The two separate increments make count ${n + 2}. Evaluating count++ for println raises it to ${n + 3} and passes the old value ${n + 2} to println.`,
      da: `De to separate inkrementer øger count til ${n + 2}. Når Java beregner count++ som argument til println, stiger count til ${n + 3}, og println modtager den gamle værdi ${n + 2}.`,
    } : {
      en: `The first two statements raise count to ${n + 2}. println(count++) prints the old value ${n + 2} and raises count to ${n + 3} afterwards.`,
      da: `De to første sætninger øger count til ${n + 2}. println(count++) udskriver den gamle værdi ${n + 2} og øger derefter count til ${n + 3}.`,
    },
    answer: String(n + 2),
    distractors: pickDistractors(String(n + 2), [String(n + 3), String(n + 1), String(n)]),
    code: `int count = ${n};
count++;
count++;
System.out.println(count++);`,
  };
}

function ternaryBoolean(rng: Rng) {
  const shape = rng.int(5);
  if (shape === 0) {
    const age = rng.pick([15, 16, 17, 18, 19, 21, 25, 34]);
    const adult = age >= 18;
    const { answer, candidates } = comboQuestion(adult, ['Adult', 'Minor'], ['Allowed', 'Denied']);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: adult
        ? {
            en: `age >= 18 is true for ${age}, so both ternaries take the value right after the ?: "Adult" and "Allowed". The value after the colon is only used when the condition is false.`,
            da: `age >= 18 er sand for ${age}, så begge ternary-operatorer tager værdien lige efter spørgsmålstegnet: "Adult" og "Allowed". Værdien efter kolonet bruges kun, når betingelsen er falsk.`,
          }
        : {
            en: `age >= 18 is false for ${age}, so both ternaries take the value after the colon: "Minor" and "Denied". The value right after the ? is only used when the condition is true.`,
            da: `age >= 18 er falsk for ${age}, så begge ternary-operatorer tager værdien efter kolonet: "Minor" og "Denied". Værdien lige efter spørgsmålstegnet bruges kun, når betingelsen er sand.`,
          },
      answer,
      distractors: pickDistractors(answer, candidates),
      code: `int age = ${age};
String check = age >= 18 ? "Adult" : "Minor";
String access = age >= 18 ? "Allowed" : "Denied";
System.out.println(check + " " + access);`,
    };
  }
  if (shape === 1) {
    const number = rng.pick([4, 7, 10, 13, 22, 31, 48, 55]);
    const even = number % 2 === 0;
    const { answer, candidates } = comboQuestion(even, ['Even', 'Odd'], [String(number), String(number + 1)]);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: even
        ? {
            en: `number % 2 == 0 is true for ${number}: kind becomes "Even" and adjusted becomes number, i.e. ${number}. The value after the colon would only be used for an odd number.`,
            da: `number % 2 == 0 er sandt for ${number}: kind bliver "Even", og adjusted bliver number, altså ${number}. Værdien efter kolonet ville kun blive brugt ved et ulige tal.`,
          }
        : {
            en: `${number} % 2 is 1, so the condition number % 2 == 0 is false: kind becomes "Odd" and adjusted becomes number + 1 = ${number + 1}.`,
            da: `${number} % 2 er 1, så betingelsen number % 2 == 0 er falsk: kind bliver "Odd", og adjusted bliver number + 1 = ${number + 1}.`,
          },
      answer,
      distractors: pickDistractors(answer, candidates),
      code: `int number = ${number};
String kind = number % 2 == 0 ? "Even" : "Odd";
int adjusted = number % 2 == 0 ? number : number + 1;
System.out.println(kind + " " + adjusted);`,
    };
  }
  if (shape === 2) {
    const a = 3 + rng.int(28);
    let b = 1 + rng.int(29);
    while (b === a) b = 1 + rng.int(29);
    const aWins = a > b;
    const { answer, candidates } = comboQuestion(
      aWins,
      [String(a), String(b)],
      [String(a - b), String(b - a)],
    );
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: aWins
        ? {
            en: `a is ${a} and b is ${b}, so a > b is true: larger becomes ${a} and gap becomes a - b = ${a - b}. If the condition were false, larger would be b and gap would be b - a.`,
            da: `a er ${a} og b er ${b}, så a > b er sand: larger bliver ${a}, og gap bliver a - b = ${a - b}. Var betingelsen falsk, ville larger være b, og gap ville være b - a.`,
          }
        : {
            en: `a is ${a} and b is ${b}, so a > b is false: larger becomes ${b} and gap becomes b - a = ${b - a}. The ternary only uses the value after the ? when the condition is true.`,
            da: `a er ${a} og b er ${b}, så a > b er falsk: larger bliver ${b}, og gap bliver b - a = ${b - a}. Ternary-operatoren bruger kun værdien efter spørgsmålstegnet, når betingelsen er sand.`,
          },
      answer,
      distractors: pickDistractors(answer, candidates),
      code: `int a = ${a};
int b = ${b};
int larger = a > b ? a : b;
int gap = a > b ? a - b : b - a;
System.out.println(larger + " " + gap);`,
    };
  }
  if (shape === 3) {
    const day = 1 + rng.int(7);
    const weekend = day >= 6;
    const { answer, candidates } = comboQuestion(weekend, ['Rest', 'Study'], ['0', '6']);
    return {
      prompt: WHAT_IS_PRINTED,
      explanation: weekend
        ? {
            en: `day is ${day}, so day >= 6 is true and isWeekend holds true. Both ternaries therefore take the value right after the ?: "Rest" and 0.`,
            da: `day er ${day}, så day >= 6 er sand, og isWeekend indeholder true. Begge ternary-operatorer tager derfor værdien lige efter spørgsmålstegnet: "Rest" og 0.`,
          }
        : {
            en: `day is ${day}, so day >= 6 is false and isWeekend holds false. Both ternaries therefore take the value after the colon: "Study" and 6. A boolean variable can stand alone as a condition.`,
            da: `day er ${day}, så day >= 6 er falsk, og isWeekend indeholder false. Begge ternary-operatorer tager derfor værdien efter kolonet: "Study" og 6. En boolean-variabel kan stå alene som betingelse.`,
          },
      answer,
      distractors: pickDistractors(answer, candidates),
      code: `int day = ${day};
boolean isWeekend = day >= 6;
String plan = isWeekend ? "Rest" : "Study";
int hours = isWeekend ? 0 : 6;
System.out.println(plan + " " + hours);`,
    };
  }
  const price = rng.pick([45, 60, 85, 99, 100, 101, 120, 150]);
  const high = price > 100;
  const { answer, candidates } = comboQuestion(
    high,
    ['20', '10'],
    [String(price - 20), String(price - 10)],
  );
  return {
    prompt: WHAT_IS_PRINTED,
    explanation: high
      ? {
          en: `price is ${price}, so price > 100 is true: the discount is 20 and total becomes ${price} - 20 = ${price - 20}. At a price of exactly 100 the condition is false, and the discount would be 10.`,
          da: `price er ${price}, så price > 100 er sand: rabatten er 20, og total bliver ${price} - 20 = ${price - 20}. Ved en pris på præcis 100 er betingelsen falsk, og rabatten ville være 10.`,
        }
      : {
          en: `price is ${price}, so price > 100 is false: the discount is 10 and total becomes ${price} - 10 = ${price - 10}. The condition is strict, so a price of exactly 100 would still give a discount of 10.`,
          da: `price er ${price}, så price > 100 er falsk: rabatten er 10, og total bliver ${price} - 10 = ${price - 10}. Betingelsen er streng, så en pris på præcis 100 ville stadig give 10 i rabat.`,
        },
    answer,
    distractors: pickDistractors(answer, candidates),
    code: `int price = ${price};
int discount = price > 100 ? 20 : 10;
int total = price > 100 ? price - 20 : price - 10;
System.out.println(discount + " " + total);`,
  };
}

export const generators: QuestionGenerator[] = [
  template('int-arith', 'java.06-numbers', 'Arithmetic Operators', JAVA, intArith),
  ...revisedTemplate('casting', 'java.07-casting', 'Narrowing primitive conversions', JAVA, casting),
  ...revisedTemplate('inc-dec', 'java.22-incrementing-and-decrementing', 'Prefix vs Postfix', JAVA, incDec),
  template('ternary-boolean', 'java.15-ternary-operator', 'When to Use It', JAVA, ternaryBoolean),
];
