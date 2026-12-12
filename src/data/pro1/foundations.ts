import { questionsFor, type TopicContent } from './questions';

const basics = questionsFor(
  's01',
  '01 Main Method',
  '02 Classes',
  '03 Commands',
  '04 Variables',
  '05 Naming',
  '12 Declaration and assignment',
);
const types = questionsFor(
  's02',
  '06 Numbers',
  '07 Casting',
  '08 Escape Characters',
  '09 Equality Operators',
  '13 String methods',
);
const conditions = questionsFor(
  's03',
  '10 Relational Operators',
  '11 Bitwise and Boolean Operators',
  '14 If statements',
  '15 Ternary Operator',
);
const switches = questionsFor('s04', '16 Enums', '17 Switch Cases');

export const foundations: TopicContent[] = [
  {
    id: 's01',
    title: '01 · Java basics',
    refresher:
      'In a traditional class-based Java application, the JVM starts at public static void main(String[] args). Declare a local variable with its type, then assign it a value before reading it. A local declared in a block is only in scope within that block.',
    refresherDa:
      'I et traditionelt klassebaseret Java-program starter JVM ved public static void main(String[] args). Angiv typen, når du deklarerer en lokal variabel, og tildel den en værdi, før du læser den. En variabel deklareret i en blok kan kun bruges i den blok.',
    mock: [
      basics.choice(
        'scope',
        'What happens when this code is compiled?',
        [
          'It prints 3',
          'It prints 0',
          'It compiles but throws an exception when printing',
          'It fails because seats is out of scope',
        ],
        4,
        'The variable seats was declared inside the if block and is not in scope after its closing brace.',
        'if (true) {\n    int seats = 3;\n}\nSystem.out.println(seats);',
      ),
      basics.choice(
        'declaration',
        'Which line declares and initializes a boolean local variable?',
        [
          'active = true;',
          'boolean active = true;',
          'Boolean active = "true";',
          'boolean = active;',
        ],
        2,
        'A declaration places the type before the variable name. true is a boolean literal.',
      ),
    ],
    practice: [
      basics.choice(
        'main',
        'Which is the traditional Java entry point?',
        [
          'public void main(String[] args)',
          'static int main(String[] args)',
          'public static void start()',
          'public static void main(String[] args)',
        ],
        4,
        'This traditional signature is public and static, returns void and accepts command-line arguments as a String array.',
      ),
      basics.choice(
        'local',
        'Why does this code fail to compile?',
        [
          'Local variables require final',
          'The variable is read before an assignment',
          'int cannot be printed',
          'println only works inside a constructor',
        ],
        2,
        'Java requires local variables to be definitely assigned before they are read.',
        'int attempts;\nSystem.out.println(attempts);',
      ),
      basics.choice(
        'naming',
        'Which pair follows the usual Java naming conventions for a class and one of its methods?',
        [
          'Class ticketReader, method ReadTicket',
          'Class TicketReader, method readTicket',
          'Class ticket_reader, method Read_Ticket',
          'Class TICKET_READER, method read_ticket',
        ],
        2,
        'Java class names normally use UpperCamelCase and method names use lowerCamelCase.',
      ),
    ],
  },
  {
    id: 's02',
    title: '02 · Types, operators and strings',
    refresher:
      'With two int operands, division discards the fractional part. Converting either operand to double before division keeps it. Use equals to compare String contents and length() to count a String’s UTF-16 code units.',
    refresherDa:
      'Når begge operander er af typen int, fjerner division brøkdelen. Konvertér mindst én operand til double før divisionen for at bevare brøkdelen. Brug equals til at sammenligne indholdet af strenge og length() til at tælle UTF-16-kodeenheder.',
    mock: [
      types.choice(
        'division',
        'What does this print?',
        ['2.0', '2.75', '3.0', '11.0'],
        1,
        'Integer division produces 2. Only then is the result widened to double.',
        'double average = 11 / 4;\nSystem.out.println(average);',
      ),
      types.choice(
        'string',
        'What does this print?',
        ['rket', 'ark', 'ar', 'ark e'],
        2,
        'substring(1, 4) includes indexes 1, 2 and 3. The end index is exclusive.',
        'System.out.println("market".substring(1, 4));',
      ),
    ],
    practice: [
      types.choice(
        'widen-first',
        'Which expression produces 2.5?',
        ['(double) (5 / 2)', '5 / 2', '5 / (double) 2', '(int) 2.5'],
        3,
        'Casting an operand before division makes the operation floating-point division.',
      ),
      types.choice(
        'content',
        'Which expression compares the contents of two non-null Strings a and b?',
        ['a.equals(b)', 'a == b', 'a.length() == b.length()', 'a = b'],
        1,
        'String.equals compares content. == tests whether both variables refer to the same object.',
      ),
      types.choice(
        'escape',
        'What does the string literal represent?',
        [
          'One backslash followed by the letter n',
          'A newline character',
          'A tab character',
          'An empty String',
        ],
        2,
        'The backslash and n in the literal form one newline escape sequence.',
        'String separator = "\\n";',
      ),
    ],
  },
  {
    id: 's03',
    title: '03 · Conditions and boolean logic',
    refresher:
      'An if/else-if chain takes the first true branch. && skips its right operand when the left is false. || skips its right operand when the left is true. A ternary expression chooses one of two values.',
    refresherDa:
      'En if/else if-kæde kører den første gren med en sand betingelse. && springer højre operand over, når venstre er falsk. || springer højre operand over, når venstre er sand. Et ternært udtryk vælger én af to værdier.',
    mock: [
      conditions.choice(
        'first-branch',
        'What is printed?',
        ['Free', 'StandardDiscount', 'Discount', 'Standard'],
        4,
        '16 is already at least 12, so the first branch runs and the later condition is skipped.',
        'int age = 16;\nif (age >= 12) System.out.print("Standard");\nelse if (age >= 16) System.out.print("Discount");\nelse System.out.print("Free");',
      ),
    ],
    practice: [
      conditions.choice(
        'short-circuit',
        'What happens when this condition is evaluated?',
        [
          'It evaluates to true',
          'It throws ArithmeticException',
          'It evaluates to false without dividing',
          'It fails to compile',
        ],
        3,
        'Since n != 0 is false, && skips the right operand.',
        'int n = 0;\nboolean allowed = n != 0 && 12 / n > 2;',
      ),
      conditions.complete(
        'ternary',
        'Return the larger of a and b using the ternary operator.',
        'return a > b {{first}} a {{second}} b;',
        [':', '&&', '?', '|'],
        { first: 3, second: 1 },
        'A ternary has the form condition ? valueWhenTrue : valueWhenFalse.',
      ),
      conditions.choice(
        'bit-mask',
        'What integer value is stored in masked?',
        ['0', '2', '5', '6'],
        2,
        'Bitwise AND keeps the bits set in both operands. Binary 0110 and 0011 have only the 0010 bit in common.',
        'int masked = 0b0110 & 0b0011;',
      ),
    ],
  },
  {
    id: 's04',
    title: '04 · Switch and enums',
    refresher:
      'An enum names a fixed set of constants. Arrow switch cases do not fall through. A switch expression must cover all possible inputs and yields a value.',
    refresherDa:
      'En enum definerer et fast sæt konstanter. En switch-gren med pil fortsætter ikke ind i næste gren. Et switch-udtryk skal dække alle mulige input og giver en værdi.',
    mock: [
      switches.choice(
        'arrow',
        'What value is assigned to hrs?',
        ['4', '0', '8', '12'],
        1,
        'The SAT arrow case supplies 4 and does not fall through to default.',
        'Day day = Day.SAT; // Day is an enum with SAT, SUN, MON\nint hrs = switch (day) {\n    case SAT -> 4;\n    case SUN -> 0;\n    default -> 8;\n};',
      ),
    ],
    practice: [
      switches.choice(
        'enum',
        'Given enum Size { SMALL, MEDIUM, LARGE }, which line assigns an enum constant?',
        [
          'Size size = "SMALL";',
          'Size size = new Size("SMALL");',
          'Size size = Size.SMALL;',
          'Size size = Size[0];',
        ],
        3,
        'Enum constants are named instances. Select one by using the enum type and the constant name.',
      ),
      switches.choice(
        'fallthrough',
        'What does this colon-style switch print?',
        ['AB', 'A', 'B', 'Nothing'],
        1,
        'Without a break after case 1, execution continues into case 2.',
        'int level = 1;\nswitch (level) {\n    case 1: System.out.print("A");\n    case 2: System.out.print("B"); break;\n}',
      ),
    ],
  },
];
