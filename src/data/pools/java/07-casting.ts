import { poolBuilder } from '../builders';
import type { Question } from '../../../domain/types';
import type { NotePool } from '../types';

const noteId = 'java.07-casting';
const retire = (question: Question): Question => ({ ...question, retired: true });
const b = poolBuilder('pro1', noteId, ['pro1.s02']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Widening primitive conversions
    b.output({
      slug: 'widen-auto-double',
      section: 'Widening primitive conversions',
      code: 'int boxes = 7;\ndouble weight = boxes;\nSystem.out.println(boxes);\nSystem.out.println(weight);',
      options: ['7\n7.0', '7.0\n7.0', '7\n7', '7.0\n7'],
      answer: 0,
      explanation: {
        en: 'Assigning an int to a double converts automatically: weight holds 7.0, and println shows the double with a decimal point, while boxes still prints as 7.',
        da: 'Tildelingen af en int til en double konverterer automatisk: weight indeholder 7.0, og println viser double-tallet med et decimaltegn, mens boxes stadig udskrives som 7.',
      },
    }),
    b.single({
      slug: 'double-cast-optional',
      section: 'Widening primitive conversions',
      prompt: {
        en: 'myInt is an int variable. What is true about the statement in the code?',
        da: 'myInt er en int-variabel. Hvad passer på sætningen i koden?',
      },
      code: 'int myInt = 5;\ndouble d = (double) myInt;',
      options: [
        {
          en: 'It compiles, but the cast is unnecessary — Java converts an int to a double automatically.',
          da: 'Den kompilerer, men casten er unødvendig — Java konverterer automatisk fra int til double.',
        },
        {
          en: 'It does not compile, because an int may not be cast to a double.',
          da: 'Den kan ikke kompilere, fordi en int ikke må castes til en double.',
        },
        {
          en: 'The cast is required, or the code will not compile.',
          da: 'Casten er påkrævet, ellers kan koden ikke kompilere.',
        },
        {
          en: 'It makes myInt itself into a double.',
          da: 'Den gør myInt selv om til en double.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'An explicit (double) cast on an int is possible but unnecessary: the widening conversion happens automatically, and myInt stays an int.',
        da: 'En eksplicit (double)-cast på en int er mulig, men unødvendig: widening-konverteringen sker automatisk, og myInt forbliver en int.',
      },
    }),
    b.matrix({
      slug: 'widening-facts',
      section: 'Widening primitive conversions',
      prompt: {
        en: 'Is each statement about widening conversions true or false?',
        da: 'Er hvert udsagn om widening-konverteringer sandt eller falsk?',
      },
      rows: [
        [
          { en: 'Every int value is represented exactly by a double.', da: 'Hver int-værdi kan repræsenteres præcist som en double.' },
          0,
        ],
        [
          { en: 'A very large long may lose precision when it is converted to a double.', da: 'En meget stor long kan miste præcision, når den konverteres til en double.' },
          0,
        ],
        [
          { en: 'A widening conversion always preserves the value exactly.', da: 'En widening-konvertering bevarer altid værdien præcist.' },
          1,
        ],
        [
          { en: 'After double d = myInt; the variable myInt has become a double.', da: 'Efter sætningen double d = myInt; er variablen myInt blevet til en double.' },
          1,
        ],
      ],
      explanation: {
        en: 'int to double is exact, but widening is not always: 9_007_199_254_740_993L converts to the double 9_007_199_254_740_992.0, because a double can only hold values that are far enough apart at that size. The issue is the spacing between the representable values, not the range of double. The conversion produces a new double value; myInt keeps the type int.',
        da: 'int til double er præcis, men widening er ikke altid: 9_007_199_254_740_993L konverteres til double-tallet 9_007_199_254_740_992.0, fordi en double kun kan gemme værdier, der ligger langt nok fra hinanden ved den størrelse. Det handler om afstanden mellem de repræsenterbare værdier, ikke om doubles interval. Konverteringen laver en ny double-værdi; myInt beholder typen int.',
      },
    }),
    b.categorise({
      slug: 'widen-or-narrow',
      section: 'Widening primitive conversions',
      prompt: {
        en: 'Sort each conversion. Widening can happen automatically; narrowing needs an explicit cast.',
        da: 'Sortér hver konvertering. Widening kan ske automatisk; narrowing kræver en eksplicit cast.',
      },
      categories: [
        { en: 'Widening (automatic)', da: 'Widening (automatisk)' },
        { en: 'Narrowing (explicit cast)', da: 'Narrowing (eksplicit cast)' },
      ],
      items: [
        [{ en: 'int → double', da: 'int → double' }, 0],
        [{ en: 'double → int', da: 'double → int' }, 1],
        [{ en: 'long → double', da: 'long → double' }, 0],
        [{ en: 'long → int', da: 'long → int' }, 1],
      ],
      explanation: {
        en: 'Widening conversions, such as int → double and long → double, happen automatically. Narrowing conversions, such as double → int and long → int, need an explicit cast because information can be lost.',
        da: 'Widening-konverteringer, som int → double og long → double, sker automatisk. Narrowing-konverteringer, som double → int og long → int, kræver en eksplicit cast, fordi information kan gå tabt.',
      },
    }),
    retire(b.annotate({
      slug: 'widening-parts',
      section: 'Widening primitive conversions',
      prompt: {
        en: 'Label each marked part of the code.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden.',
      },
      code: 'int myInt = 5;\ndouble myDouble = myInt;\nSystem.out.println(myDouble);',
      targets: [
        { text: 'int myInt = 5', label: 'the declaration' },
        { text: 'double myDouble = myInt', label: 'the assignment' },
        { text: 'println(myDouble)', label: 'the print statement' },
      ],
      annotations: [
        { en: 'Declares a variable that holds whole numbers', da: 'Erklærer en variabel, der kan indeholde heltal' },
        { en: 'Converts the int to a double automatically — no cast needed', da: 'Konverterer automatisk int til en double — uden cast' },
        { en: 'Prints the value as 5.0, with a decimal point', da: 'Udskriver værdien som 5.0 med et decimaltegn' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'myInt holds a whole number, the assignment widens it to a double without any cast, and println shows the double as 5.0.',
        da: 'myInt indeholder et heltal, tildelingen udvider den til en double uden cast, og println viser double-tallet som 5.0.',
      },
    })),
    b.annotate({
      slug: 'widening-parts-declaration-and-value',
      section: 'Widening primitive conversions',
      prompt: {
        en: 'Label each marked part of the code. The second mark covers the declaration and the initialization together, and the third covers a call.',
        da: 'Sæt den rigtige forklaring på hver markeret del af koden. Det andet mærke dækker deklarationen og initialiseringen sammen, og det tredje dækker et kald.',
      },
      code: 'int myInt = 5;\ndouble myDouble = myInt;\nSystem.out.println(myDouble);',
      targets: [
        { text: 'int myInt = 5', label: 'the declaration' },
        { text: 'double myDouble = myInt', label: 'the declaration and initialization' },
        { text: 'println(myDouble)', label: 'the print call' },
      ],
      annotations: [
        { en: 'Declares a variable that holds whole numbers', da: 'Erklærer en variabel, der kan indeholde heltal' },
        { en: 'Converts the value of myInt to a double automatically — no cast needed', da: 'Konverterer automatisk værdien af myInt til en double — uden cast' },
        { en: 'Prints the value as 5.0, with a decimal point', da: 'Udskriver værdien som 5.0 med et decimaltegn' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'myInt holds a whole number, the declaration and initialization convert the value of myInt to a double without any cast, and the print call shows the double as 5.0. The variable myInt keeps the type int.',
        da: 'myInt indeholder et heltal, deklarationen og initialiseringen konverterer værdien af myInt til en double uden cast, og udskriftskaldet viser double-tallet som 5.0. Variablen myInt beholder typen int.',
      },
    }),

    // Narrowing primitive conversions
    b.output({
      slug: 'truncate-price',
      section: 'Narrowing primitive conversions',
      code: 'double price = 19.99;\nint whole = (int) price;\nSystem.out.println(whole);',
      options: ['19', '20', '19.99', '19.0'],
      answer: 0,
      explanation: {
        en: 'The cast (int) truncates toward zero: the fraction is removed, so 19.99 becomes 19. It does not round (that would give 20), and whole is an int, so nothing like 19.0 is printed.',
        da: 'Casten (int) trunkerer mod nul: brøkdelen fjernes, så 19.99 bliver til 19. Den runder ikke (det ville give 20), og whole er en int, så der udskrives ikke noget i stil med 19.0.',
      },
    }),
    b.single({
      slug: 'narrowing-needs-cast',
      section: 'Narrowing primitive conversions',
      prompt: {
        en: 'What happens when this code is compiled?',
        da: 'Hvad sker der, når koden kompileres?',
      },
      code: 'double temperature = 21.7;\nint reading = temperature;\nSystem.out.println(reading);',
      options: [
        {
          en: 'It does not compile: a double only becomes an int through an explicit cast.',
          da: 'Den kompilerer ikke: en double bliver kun til en int med en eksplicit cast.',
        },
        {
          en: 'It compiles and prints 21, because Java drops the fraction automatically.',
          da: 'Den kompilerer og udskriver 21, fordi Java dropper decimalen automatisk.',
        },
        {
          en: 'It compiles and prints 22, because Java rounds automatically.',
          da: 'Den kompilerer og udskriver 22, fordi Java runder automatisk.',
        },
        {
          en: 'It compiles, and reading gets the value 21.7.',
          da: 'Den kompilerer, og reading får værdien 21.7.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'double to int is a narrowing conversion: information can be lost, so Java refuses to do it silently. The cast (int) is required — with it, 21.7 would become 21.',
        da: 'double til int er en narrowing-konvertering: information kan gå tabt, så Java nægter at gøre det i stilhed. Casten (int) er påkrævet — med den bliver 21.7 til 21.',
      },
    }),
    b.typed({
      slug: 'cast-to-int',
      section: 'Narrowing primitive conversions',
      prompt: {
        en: 'wholePart must return the integer part of measurement, truncated toward zero. Write the expression that converts measurement to an int with an explicit cast.',
        da: 'wholePart skal returnere heltalsdelen af measurement, trunkeret mod nul. Skriv udtrykket, der konverterer measurement til en int med en eksplicit cast.',
      },
      code: 'static int wholePart(double measurement) {\n    return {{answer}};\n}',
      expected: '(int) measurement',
      alternatives: ['(int)(measurement)', '((int) measurement)'],
      codeCheck:
        'public class Main {\n    static int wholePart(double measurement) {\n        return {{answer}};\n    }\n\n    public static void main(String[] args) {\n        if (wholePart(7.9) != 7) throw new AssertionError("positive value");\n        if (wholePart(-2.9) != -2) throw new AssertionError("negative value");\n        if (wholePart(4.0) != 4) throw new AssertionError("whole number");\n    }\n}',
      explanation: {
        en: 'The cast (int) measurement truncates toward zero: 7.9 becomes 7 and -2.9 becomes -2. These examples assume finite values whose integer part is inside the int range; a value outside that range is saturated to the nearest limit, and NaN becomes 0. Rounding to the nearest integer would give -3 for -2.9.',
        da: 'Casten (int) measurement trunkerer mod nul: 7.9 bliver til 7, og -2.9 bliver til -2. Eksemplerne antager endelige værdier, hvis heltalsdel ligger inden for int-intervallet; en værdi uden for intervallet mættes til nærmeste grænse, og NaN bliver 0. Afrunding til nærmeste heltal ville give -3 for -2.9.',
      },
    }),
    b.match({
      slug: 'truncation-values',
      section: 'Narrowing primitive conversions',
      prompt: {
        en: 'Match each expression to the value it gives.',
        da: 'Match hvert udtryk med den værdi, det giver.',
      },
      pairs: [
        [{ code: '(int) 5.7' }, { en: '5', da: '5' }],
        [{ code: '(int) -5.7' }, { en: '-5', da: '-5' }],
        [{ code: '(int) 0.5' }, { en: '0', da: '0' }],
        [{ code: '(int) 100.9' }, { en: '100', da: '100' }],
      ],
      explanation: {
        en: 'Casting a double to an int truncates toward zero, so the fraction is removed in both directions: -5.7 gives -5 (not -6), and 0.5 gives 0 (not 1). These examples assume finite values whose integer part is inside the int range; a value outside that range is saturated to the nearest limit, and NaN becomes 0.',
        da: 'Caster man en double til en int, trunkerer den mod nul, så brøkdelen fjernes i begge retninger: -5.7 giver -5 (ikke -6), og 0.5 giver 0 (ikke 1). Eksemplerne antager endelige værdier, hvis heltalsdel ligger inden for int-intervallet; en værdi uden for intervallet mættes til nærmeste grænse, og NaN bliver 0.',
      },
    }),
    b.single({
      slug: 'cast-not-validation',
      section: 'Narrowing primitive conversions',
      prompt: {
        en: "A sensor delivers temperatures as double values that can lie far outside the int range, for example 1.0E30. A colleague writes (int) temperature to make the value 'safe'. Why is that not a real check?",
        da: "En sensor leverer temperaturer som double-værdier, der kan ligge langt uden for int-intervallet, for eksempel 1.0E30. En kollega skriver (int) temperature for at gøre værdien 'sikker'. Hvorfor er det ikke en rigtig kontrol?",
      },
      options: [
        {
          en: 'The cast never fails or complains: even a value far outside the int range is converted, so a broken value slips through.',
          da: 'Casten fejler aldrig og klager aldrig: selv en værdi langt uden for int-intervallet bliver konverteret, så en fejlværdi glider igennem.',
        },
        {
          en: 'The cast throws an exception when the value is out of range, and nothing catches it.',
          da: 'Casten kaster en undtagelse, når værdien ligger uden for intervallet, og ingenting fanger den.',
        },
        {
          en: 'The compiler rejects the code whenever the double could be out of range.',
          da: 'Compileren afviser koden, når double-tallet kan ligge uden for intervallet.',
        },
        {
          en: 'The cast rounds to the nearest int, so the result is off by one.',
          da: 'Casten runder til nærmeste int, så resultatet rammer ved siden af.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'A double to int cast always succeeds, however extreme the value: 1.0E30 becomes Integer.MAX_VALUE. Casting is not a safe way to validate. Compare the value with the limits and check that it is finite, because NaN passes a two-sided comparison against the limits.',
        da: 'En cast fra double til int lykkes altid, uanset hvor ekstrem værdien er: 1.0E30 bliver Integer.MAX_VALUE. At caste er ikke en sikker måde at validere på. Sammenlign værdien med grænserne, og tjek at den er endelig, fordi NaN passerer en tosidig sammenligning med grænserne.',
      },
    }),
    b.bug({
      slug: 'cast-placement',
      section: 'Narrowing primitive conversions',
      prompt: {
        en: 'share(7, 2) should return 3.5, the total shared out per person. It returns 3.0. Mark the line with the bug.',
        da: 'share(7, 2) skal returnere 3.5, totalen fordelt pr. person. Den returnerer 3.0. Markér linjen med fejlen.',
      },
      code: 'static double share(int total, int people) {\n    return (double) (total / people);\n}',
      line: 2,
      explanation: {
        en: 'total / people is integer division and is already truncated to 3 before the cast turns it into 3.0. Cast the int first — (double) total / people — so the division happens in double.',
        da: 'total / people er heltalsdivision og er allerede trunkeret til 3, før casten gør den til 3.0. Cast først — (double) total / people — så divisionen sker som double.',
      },
    }),
    b.categorise({
      slug: 'compile-or-lose',
      section: 'Narrowing primitive conversions',
      prompt: {
        en: 'Each line tries to convert between double and int. Sort them: does the line compile, and does it lose information?',
        da: 'Hver linje forsøger at konvertere mellem double og int. Sortér dem: kompilerer linjen, og mister den information?',
      },
      categories: [
        { en: 'Does not compile', da: 'Kompilerer ikke' },
        { en: 'Compiles and loses information', da: 'Kompilerer og mister information' },
        { en: 'Compiles without losing information', da: 'Kompilerer uden at miste information' },
      ],
      items: [
        [{ en: 'int a = 2.9;', da: 'int a = 2.9;' }, 0],
        [{ en: 'int b = (int) 2.9;', da: 'int b = (int) 2.9;' }, 1],
        [{ en: 'int c = (int) 2.0;', da: 'int c = (int) 2.0;' }, 2],
        [{ en: 'double d = 2;', da: 'double d = 2;' }, 2],
        [{ en: 'int e = (int) -2.9;', da: 'int e = (int) -2.9;' }, 1],
      ],
      explanation: {
        en: 'Assigning a double to an int without a cast does not compile. (int) 2.9 and (int) -2.9 truncate toward zero and drop the fraction; 2.0 is exact, and widening 2 to a double loses nothing.',
        da: 'Tildeler man en double til en int uden cast, kompilerer det ikke. (int) 2.9 og (int) -2.9 trunkerer mod nul og dropper decimalen; 2.0 er præcis, og widening af 2 til en double mister intet.',
      },
    }),

    // Object casting
    b.output({
      slug: 'upcast-keeps-type',
      section: 'Object casting',
      code: 'class Animal { }\nclass Dog extends Animal { }\n\nAnimal animal = new Dog();\nSystem.out.println(animal instanceof Dog);\nSystem.out.println(animal instanceof Animal);',
      run: 'class Animal { }\nclass Dog extends Animal { }\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal animal = new Dog();\n        System.out.println(animal instanceof Dog);\n        System.out.println(animal instanceof Animal);\n    }\n}',
      options: ['true\ntrue', 'true\nfalse', 'false\ntrue', 'false\nfalse'],
      answer: 0,
      explanation: {
        en: 'Upcasting to Animal is automatic and does not change the object: it is still a Dog, so both instanceof checks are true.',
        da: 'Upcasting til Animal sker automatisk og ændrer ikke objektet: det er stadig en Dog, så begge instanceof-tjek giver true.',
      },
    }),
    b.single({
      slug: 'downcast-wrong-object',
      section: 'Object casting',
      prompt: {
        en: 'What happens when this code runs?',
        da: 'Hvad sker der, når koden køres?',
      },
      code: 'class Animal { }\nclass Dog extends Animal {\n    void fetch() { System.out.println("Woof"); }\n}\n\nAnimal animal = new Animal();\nDog d = (Dog) animal;\nd.fetch();',
      options: [
        {
          en: 'It compiles, but throws ClassCastException when it runs.',
          da: 'Den kompilerer, men kaster ClassCastException, når den køres.',
        },
        {
          en: 'It does not compile, because the cast is not allowed.',
          da: 'Den kan ikke kompilere, fordi casten ikke er tilladt.',
        },
        {
          en: 'It runs normally: the cast turns the Animal object into a Dog.',
          da: 'Den kører normalt: casten gør Animal-objektet om til en Dog.',
        },
        {
          en: 'It compiles, but fetch() is skipped and nothing is printed.',
          da: 'Den kompilerer, men fetch() springes over, og der udskrives intet.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The compiler accepts the cast because an Animal variable could hold a Dog. At runtime the object really is only an Animal, so the downcast fails with ClassCastException.',
        da: 'Compileren accepterer casten, fordi en Animal-variabel godt kan indeholde en Dog. Ved kørsel er objektet imidlertid kun et Animal, så downcasten fejler med ClassCastException.',
      },
    }),
    b.typed({
      slug: 'downcast-expression',
      section: 'Object casting',
      prompt: {
        en: 'makeItFetch receives an Animal that is actually a Dog. Write the downcast expression that gives d the type Dog, so fetch() can be called.',
        da: 'makeItFetch modtager et Animal, der i virkeligheden er en Dog. Skriv downcast-udtrykket, der giver d typen Dog, så fetch() kan kaldes.',
      },
      code: 'class Animal { }\nclass Dog extends Animal {\n    void fetch() { }\n}\n\nstatic void makeItFetch(Animal animal) {\n    Dog d = {{answer}};\n    d.fetch();\n}',
      expected: '(Dog) animal',
      alternatives: ['((Dog) animal)'],
      codeCheck:
        'class Animal { }\nclass Dog extends Animal {\n    boolean fetched = false;\n    void fetch() { fetched = true; }\n}\n\npublic class Main {\n    static void makeItFetch(Animal animal) {\n        Dog d = {{answer}};\n        d.fetch();\n    }\n\n    public static void main(String[] args) {\n        Dog rex = new Dog();\n        makeItFetch(rex);\n        if (!rex.fetched) throw new AssertionError("fetch did not run");\n        try {\n            makeItFetch(new Animal());\n            throw new AssertionError("cast should have failed");\n        } catch (ClassCastException e) {\n            // expected\n        }\n    }\n}',
      explanation: {
        en: 'Downcasting needs the explicit cast (Dog) animal. It works here because the object really is a Dog; for a plain Animal the same cast would throw ClassCastException.',
        da: 'Downcasting kræver den eksplicitte cast (Dog) animal. Den virker her, fordi objektet i virkeligheden er en Dog; for et almindeligt Animal ville samme cast kaste ClassCastException.',
      },
    }),
    b.match({
      slug: 'casting-roles',
      section: 'Object casting',
      prompt: {
        en: 'Match each piece of code to its role. Animal is the superclass of Dog.',
        da: 'Match hvert stykke kode med dets rolle. Animal er superklassen for Dog.',
      },
      pairs: [
        [{ code: 'Animal a = new Dog();' }, { en: 'Upcasting: happens automatically', da: 'Upcasting: sker automatisk' }],
        [{ code: 'Dog d = (Dog) a;' }, { en: 'Downcasting: needs an explicit cast', da: 'Downcasting: kræver en eksplicit cast' }],
        [{ code: 'a instanceof Dog' }, { en: 'Checks whether the object is a Dog before casting', da: 'Tjekker, om objektet er en Dog, før der castes' }],
      ],
      explanation: {
        en: 'A subclass object can be stored in a superclass variable automatically; going back to the subclass type needs the cast, and instanceof checks compatibility first. The variable a stores a reference to the object, so the cast gives the reference the type Dog without changing the object.',
        da: 'Et subklasse-objekt kan gemmes i en superklasse-variabel automatisk; tilbage til subklasse-typen kræver casten, og instanceof tjekker først, om typen passer. Variablen a gemmer en reference til objektet, så casten giver referencen typen Dog uden at ændre objektet.',
      },
    }),
    b.single({
      slug: 'object-unchanged',
      section: 'Object casting',
      prompt: {
        en: 'After these lines, what is true of the Dog object?',
        da: 'Efter disse linjer, hvad gælder så om Dog-objektet?',
      },
      code: 'class Animal { }\nclass Dog extends Animal { }\n\nDog dog = new Dog();\nAnimal animal = dog;',
      options: [
        {
          en: 'It is unchanged: animal is just another way to access the same object.',
          da: 'Det er uændret: animal er bare endnu en måde at tilgå det samme objekt på.',
        },
        {
          en: 'It has been converted into a plain Animal object.',
          da: 'Det er blevet konverteret til et almindeligt Animal-objekt.',
        },
        {
          en: 'It has been copied, so the program now has two objects.',
          da: 'Det er blevet kopieret, så programmet nu har to objekter.',
        },
        {
          en: 'It has lost its Dog methods permanently.',
          da: 'Det har permanent mistet sine Dog-metoder.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'Upcasting only changes the type through which the object is accessed, never the object itself. Through dog the methods of Dog are still fully available.',
        da: 'Upcasting ændrer kun den type, hvorigennem objektet tilgås, aldrig objektet selv. Gennem dog er Dogs metoder stadig fuldt tilgængelige.',
      },
    }),
    b.bug({
      slug: 'missing-instanceof',
      section: 'Object casting',
      prompt: {
        en: 'handle should fetch only when the animal really is a Dog and do nothing for any other animal. As written, it throws ClassCastException for other animals. Mark the line with the bug.',
        da: 'handle skal kun få dyret til at hente, når det i virkeligheden er en Dog, og gøre intet ved andre dyr. Som koden er nu, kaster den ClassCastException for andre dyr. Markér linjen med fejlen.',
      },
      code: 'class Animal { }\nclass Dog extends Animal {\n    void fetch() { System.out.println("Fetching"); }\n}\n\nstatic void handle(Animal animal) {\n    Dog dog = (Dog) animal;\n    dog.fetch();\n}',
      line: 7,
      explanation: {
        en: 'Line 7 casts before checking anything, so a non-Dog animal throws a ClassCastException there. Check first with instanceof: if (animal instanceof Dog) { Dog dog = (Dog) animal; ... }.',
        da: 'Linje 7 caster, før der tjekkes noget, så et dyr, der ikke er en Dog, udløser en ClassCastException dér. Tjek først med instanceof: if (animal instanceof Dog) { Dog dog = (Dog) animal; ... }.',
      },
    }),
    b.multi({
      slug: 'safe-lines',
      section: 'Object casting',
      prompt: {
        en: 'Which lines compile and can run without risking a ClassCastException at runtime? Select all that apply.',
        da: 'Hvilke linjer kan kompilere og køre uden risiko for en ClassCastException ved kørsel? Vælg alle, der passer.',
      },
      code: 'class Animal { }\nclass Dog extends Animal { }\nclass Cat extends Animal { }\n\nAnimal animal = new Dog();',
      options: [
        { en: 'Animal a = animal;', da: 'Animal a = animal;' },
        { en: 'Dog d = (Dog) animal;', da: 'Dog d = (Dog) animal;' },
        { en: 'Cat c = (Cat) animal;', da: 'Cat c = (Cat) animal;' },
        { en: 'Cat c = animal;', da: 'Cat c = animal;' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'animal really holds a Dog, so the explicit downcast to Dog works. The line Animal a = animal; copies the reference between two variables that are already typed Animal, so it is not an upcast. The cast to Cat compiles but throws a ClassCastException at runtime, and Cat c = animal; does not even compile, because a downcast must be explicit.',
        da: 'animal indeholder i virkeligheden en Dog, så den eksplicitte downcast til Dog virker. Linjen Animal a = animal; kopierer referencen mellem to variabler, der allerede er typet Animal, så den er ikke en upcast. Casten til Cat kompilerer, men kaster en ClassCastException ved kørsel, og Cat c = animal; kompilerer ikke engang, fordi en downcast skal være eksplicit.',
      },
    }),
  ],
};
