import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'java.05-naming';
const b = poolBuilder('pro1', noteId, ['pro1.s01']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Class Names
    b.single({
      slug: 'class-name-bank-account',
      section: 'Class Names',
      prompt: {
        en: 'You are writing a class for a bank account in a Java program. Which name follows the convention for class names?',
        da: 'Du skal skrive en klasse til en bankkonto i et Java-program. Hvilket navn følger konventionen for klassenavne?',
      },
      options: [
        { en: 'bankAccount', da: 'bankAccount' },
        { en: 'BankAccount', da: 'BankAccount' },
        { en: 'Bank_Account', da: 'Bank_Account' },
        { en: 'bankaccount', da: 'bankaccount' },
      ],
      answer: 1,
      explanation: {
        en: 'Class names use PascalCase: every word starts with a capital letter, and there are no spaces or underscores. bankAccount is camelCase — the style used for variables and methods.',
        da: 'Klassenavne bruger PascalCase: hvert ord starter med et stort bogstav, og der er hverken mellemrum eller understreger. bankAccount er camelCase — stilen, der bruges til variabler og metoder.',
      },
    }),
    b.single({
      slug: 'class-file-name',
      section: 'Class Names',
      prompt: {
        en: 'A Java file contains this class. What should the file be called?',
        da: 'En Java-fil indeholder denne klasse. Hvad skal filen hedde?',
      },
      code: 'public class InvoicePrinter {\n    void printTotal() {\n        System.out.println("Total: 199 kr");\n    }\n}',
      options: [
        { en: 'InvoicePrinter.java', da: 'InvoicePrinter.java' },
        { en: 'invoicePrinter.java', da: 'invoicePrinter.java' },
        { en: 'Invoice_Printer.java', da: 'Invoice_Printer.java' },
        { en: 'invoice_printer.java', da: 'invoice_printer.java' },
      ],
      answer: 0,
      explanation: {
        en: 'The file is named after the class: MyClass.java holds public class MyClass. The class name keeps its PascalCase, so the file name does too.',
        da: 'Filen opkaldes efter klassen: MyClass.java indeholder public class MyClass. Klassenavnet beholder sin PascalCase, og det gør filnavnet derfor også.',
      },
    }),
    b.categorise({
      slug: 'class-names-sort',
      section: 'Class Names',
      prompt: {
        en: 'Sort each name into the right box. Which names follow the convention for class names?',
        da: 'Sortér hvert navn i den rigtige boks. Hvilke navne følger konventionen for klassenavne?',
      },
      categories: [
        { en: 'Follows the convention', da: 'Følger konventionen' },
        { en: 'Does not follow the convention', da: 'Følger ikke konventionen' },
      ],
      items: [
        [{ en: 'CustomerRegister', da: 'CustomerRegister' }, 0],
        [{ en: 'orderManager', da: 'orderManager' }, 1],
        [{ en: 'Car_Park', da: 'Car_Park' }, 1],
        [{ en: 'GameBoard', da: 'GameBoard' }, 0],
        [{ en: 'myApp', da: 'myApp' }, 1],
        [{ en: 'StudentList', da: 'StudentList' }, 0],
      ],
      explanation: {
        en: 'Class names use PascalCase: every word starts with a capital letter, with no underscores. orderManager and myApp are camelCase — the style used for variables and methods — and Car_Park contains an underscore.',
        da: 'Klassenavne bruger PascalCase: hvert ord starter med et stort bogstav, og der er ingen understreger. orderManager og myApp er camelCase — stilen for variabler og metoder — og Car_Park indeholder en understreg.',
      },
    }),

    // Variable Names
    b.multi({
      slug: 'variable-names-valid',
      section: 'Variable Names',
      prompt: {
        en: 'Which of these variable names follow the convention for variable names? Select all that apply.',
        da: 'Hvilke af disse variabelnavne følger konventionen for variabelnavne? Vælg alle, der passer.',
      },
      options: [
        { en: 'totalPrice', da: 'totalPrice' },
        { en: 'invoiceDate', da: 'invoiceDate' },
        { en: 'TotalPrice', da: 'TotalPrice' },
        { en: 'total_price', da: 'total_price' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Variable names use camelCase: the first word starts with a lowercase letter, each following word with a capital letter, and there are no underscores. TotalPrice is PascalCase — the class style — and total_price uses an underscore.',
        da: 'Variabelnavne bruger camelCase: første ord starter med et lille bogstav, hvert følgende ord med et stort, og der er ingen understreger. TotalPrice er PascalCase — klassestilen — og total_price bruger en understreg.',
      },
    }),
    b.typed({
      slug: 'declare-student-count',
      section: 'Variable Names',
      prompt: {
        en: 'The program should print how many students are registered. Write the missing declaration on the marked line: an int variable named studentCount with the value 24.',
        da: 'Programmet skal udskrive, hvor mange elever der er tilmeldt. Skriv den manglende erklæring på den markerede linje: en int-variabel, der hedder studentCount, med værdien 24.',
      },
      code: 'public class Register {\n    public static void main(String[] args) {\n        {{answer}}\n        System.out.println("Students: " + studentCount);\n    }\n}',
      expected: 'int studentCount = 24;',
      alternatives: ['var studentCount = 24;'],
      codeCheck:
        'public class Main {\n    public static void main(String[] args) {\n        {{answer}}\n        if (studentCount != 24) throw new AssertionError("wrong value");\n        System.out.println("ok");\n    }\n}',
      explanation: {
        en: 'The declaration gives the variable the camelCase name studentCount and the value 24, so the println below can use it. Spelling it StudentCount would not compile, because the rest of the program spells the name with a lowercase s.',
        da: 'Erklæringen giver variablen camelCase-navnet studentCount og værdien 24, så println nedenunder kan bruge den. Staver man navnet StudentCount med stort S, kan resten af programmet, der bruger studentCount, ikke kompilere.',
      },
    }),
    b.output({
      slug: 'variable-case-two-names',
      section: 'Variable Names',
      code: 'int totalGuests = 12;\nint totalguests = 4;\nSystem.out.print(totalGuests + totalguests);',
      prompt: {
        en: 'The two variable names differ only in their use of capital letters.',
        da: 'De to variabelnavne adskiller sig kun i brugen af store og små bogstaver.',
      },
      options: ['16', '8', '12', '4'],
      answer: 0,
      explanation: {
        en: 'Names are case-sensitive: totalGuests and totalguests are two different variables holding 12 and 4, so the sum is 16. Counting on them being one name gives 8 — and written with the same name twice, the code would not compile.',
        da: 'Navne skelner mellem store og små bogstaver: totalGuests og totalguests er to forskellige variabler med henholdsvis 12 og 4, så summen er 16. Regner man med, at det er samme navn, får man 8 — og stod samme navn to gange, kunne koden slet ikke kompilere.',
      },
    }),
    b.bug({
      slug: 'variable-pascalcase-bug',
      section: 'Variable Names',
      prompt: {
        en: "The team's coding style says variable names use camelCase. The program compiles and runs, but one line breaks the convention for variable names. Mark the line with the bug.",
        da: 'Teamets kodestil siger, at variabelnavne skal bruge camelCase. Programmet kompilerer og kører, men én linje bryder konventionen for variabelnavne. Markér linjen med fejlen.',
      },
      code: 'public class Order {\n    public static void main(String[] args) {\n        int itemCount = 3;\n        double TotalPrice = 49.5;\n        System.out.println(itemCount + " items ordered");\n    }\n}',
      line: 4,
      explanation: {
        en: 'Line 4 declares TotalPrice in PascalCase — the style reserved for class names. Variables must use camelCase, so the name should be totalPrice.',
        da: 'Linje 4 erklærer TotalPrice i PascalCase — den stil, der er reserveret til klassenavne. Variabler skal bruge camelCase, så navnet skulle være totalPrice.',
      },
    }),

    // Package Names
    b.single({
      slug: 'package-declaration',
      section: 'Package Names',
      prompt: {
        en: 'Which package declaration follows the convention for package names?',
        da: 'Hvilken package-erklæring følger konventionen for pakkenavne?',
      },
      options: [
        { en: 'package com.example.myapp;', da: 'package com.example.myapp;' },
        { en: 'package Com.Example.MyApp;', da: 'package Com.Example.MyApp;' },
        { en: 'package com.Example.myApp;', da: 'package com.Example.myApp;' },
        { en: 'package com_example.myapp;', da: 'package com_example.myapp;' },
      ],
      answer: 0,
      explanation: {
        en: 'Package names are written in all lowercase with dots between the parts: com.example.myapp. Capital letters or underscores break the convention.',
        da: 'Pakkenavne skrives udelukkende med små bogstaver og med punkter mellem delene: com.example.myapp. Store bogstaver eller understreger bryder konventionen.',
      },
    }),
    b.tokens({
      slug: 'package-name-token',
      section: 'Package Names',
      prompt: {
        en: 'Fill in the package name so the declaration follows the convention.',
        da: 'Udfyld pakkenavnet, så erklæringen følger konventionen.',
      },
      code: 'package {{pkg}};\n\npublic class App {\n}',
      tokens: ['com.example.myapp', 'com.Example.myapp', 'com.example.myApp', 'Com.example.myapp'],
      answers: { pkg: 0 },
      explanation: {
        en: 'Package names consist only of lowercase letters with dots between the parts: com.example.myapp. A single capital letter anywhere breaks the convention.',
        da: 'Pakkenavne består kun af små bogstaver med punkter mellem delene: com.example.myapp. Ét stort bogstav bryder konventionen.',
      },
    }),

    // Method Names
    b.single({
      slug: 'method-name-choice',
      section: 'Method Names',
      prompt: {
        en: 'You are writing a method that prints an invoice total. Which name follows the convention for method names?',
        da: 'Du skal skrive en metode, der udskriver en fakturas total. Hvilket navn følger konventionen for metodenavne?',
      },
      options: [
        { en: 'printInvoiceTotal', da: 'printInvoiceTotal' },
        { en: 'PrintInvoiceTotal', da: 'PrintInvoiceTotal' },
        { en: 'print_invoice_total', da: 'print_invoice_total' },
        { en: 'Print_Invoice_Total', da: 'Print_Invoice_Total' },
      ],
      answer: 0,
      explanation: {
        en: 'Method names use camelCase, the same style as variable names: printInvoiceTotal. PascalCase belongs to classes, and underscores are not used.',
        da: 'Metodenavne bruger camelCase, samme stil som variabelnavne: printInvoiceTotal. PascalCase hører til klasserne, og understreger bruges ikke.',
      },
    }),
    b.typed({
      slug: 'method-name-words',
      section: 'Method Names',
      prompt: {
        en: "The method below prints 'Hello, World!'. Write its name between void and ( ): combine the words print, hello and world into one name that follows the convention for method names.",
        da: "Metoden nedenfor udskriver 'Hello, World!'. Skriv dens navn mellem void og ( ): sammensæt ordene print, hello og world til ét navn, der følger konventionen for metodenavne.",
      },
      code: 'public class Greeter {\n    static void {{answer}}() {\n        System.out.println("Hello, World!");\n    }\n}',
      expected: 'printHelloWorld',
      codeCheck:
        'public class Main {\n    static void {{answer}}() {\n        System.out.println("Hello, World!");\n    }\n\n    public static void main(String[] args) {\n        printHelloWorld();\n    }\n}',
      explanation: {
        en: 'The first word starts with a lowercase letter and each following word with a capital letter: printHelloWorld. The call printHelloWorld() in main only works when the header spells the name the same way.',
        da: 'Første ord starter med et lille bogstav, og hvert følgende ord med et stort: printHelloWorld. Kaldet printHelloWorld() i main virker kun, når metodehovedet staver navnet på samme måde.',
      },
    }),
    b.bug({
      slug: 'method-snake-case-bug',
      section: 'Method Names',
      prompt: {
        en: 'This class compiles, but one method name breaks the convention for method names. Mark the line with the bug.',
        da: 'Denne klasse kompilerer, men ét metodenavn bryder konventionen for metodenavne. Markér linjen med fejlen.',
      },
      code: 'public class Messenger {\n    void send_message() {\n        System.out.println("Message sent");\n    }\n\n    void run() {\n        System.out.println("Ready");\n    }\n}',
      line: 2,
      explanation: {
        en: 'Line 2 names the method send_message with an underscore. Method names use camelCase with no underscores: sendMessage.',
        da: 'Linje 2 navngiver metoden send_message med en understreg. Metodenavne bruger camelCase uden understreger: sendMessage.',
      },
    }),
  ],
};
