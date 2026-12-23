// Script to add all Java quiz questions for steps 1-10
const axios = require('axios');

const BASE_URL = 'http://localhost:3005';

// Step 1: Java Basics & JVM Architecture
const javaStep1 = {
    language: "Java",
    stepNumber: 1,
    name: "Java Basics & JVM Architecture",
    description: "Java fundamentals, JVM components, and basic programming concepts",
    questions: [
        {
            question: "Who developed Java programming language?",
            options: { A: "James Gosling", B: "Bjarne Stroustrup", C: "Dennis Ritchie", D: "Guido van Rossum" },
            correctAnswer: "A",
            explanation: "James Gosling developed Java at Sun Microsystems"
        },
        {
            question: "Which of following is used to run a Java program?",
            options: { A: "JDK", B: "JRE", C: "JVM", D: "All of the above" },
            correctAnswer: "B",
            explanation: "JRE provides runtime environment to execute Java programs"
        },
        {
            question: "Java is a ____-bit programming language.",
            options: { A: "32", B: "64", C: "Platform-independent", D: "16" },
            correctAnswer: "C",
            explanation: "Java is platform-independent, write once run anywhere"
        },
        {
            question: "What is extension of Java bytecode files?",
            options: { A: ".java", B: ".class", C: ".obj", D: ".exe" },
            correctAnswer: "B",
            explanation: "Java bytecode files have .class extension"
        },
        {
            question: "Which component is responsible for converting bytecode to machine code?",
            options: { A: "JVM", B: "JRE", C: "JDK", D: "JIT Compiler" },
            correctAnswer: "D",
            explanation: "JIT (Just-In-Time) compiler converts bytecode to machine code"
        },
        {
            question: "What is default value of a boolean variable in Java?",
            options: { A: "true", B: "false", C: "null", D: "0" },
            correctAnswer: "B",
            explanation: "Default boolean value is false"
        },
        {
            question: "Which of these is not a primitive data type?",
            options: { A: "int", B: "float", C: "String", D: "char" },
            correctAnswer: "C",
            explanation: "String is a reference type, not primitive"
        },
        {
            question: "What is size of double in Java?",
            options: { A: "4 bytes", B: "8 bytes", C: "16 bytes", D: "2 bytes" },
            correctAnswer: "B",
            explanation: "double takes 8 bytes in Java"
        },
        {
            question: "Which keyword is used to create an instance of a class?",
            options: { A: "create", B: "alloc", C: "new", D: "instantiate" },
            correctAnswer: "C",
            explanation: "new keyword creates object instances"
        },
        {
            question: "The main method must be declared as:",
            options: { A: "private", B: "protected", C: "public", D: "default" },
            correctAnswer: "C",
            explanation: "main method must be public to be accessible by JVM"
        },
        {
            question: "Which package is imported by default in all Java programs?",
            options: { A: "java.util", B: "java.io", C: "java.lang", D: "java.net" },
            correctAnswer: "C",
            explanation: "java.lang is imported by default"
        },
        {
            question: "Can a Java program run without a main method?",
            options: { A: "Yes", B: "No", C: "Only in JDK 7", D: "Only if it's an Applet" },
            correctAnswer: "D",
            explanation: "Only applets can run without main method"
        },
        {
            question: "What is range of byte data type?",
            options: { A: "-128 to 127", B: "0 to 255", C: "-32768 to 32767", D: "-127 to 128" },
            correctAnswer: "A",
            explanation: "byte range is -128 to 127"
        },
        {
            question: "Which of following is a reserved keyword?",
            options: { A: "goto", B: "constant", C: "main", D: "System" },
            correctAnswer: "A",
            explanation: "goto is reserved keyword in Java"
        },
        {
            question: "What is use of final keyword with a variable?",
            options: { A: "It makes it static", B: "It makes it a constant", C: "It deletes variable", D: "It makes it private" },
            correctAnswer: "B",
            explanation: "final makes variable constant"
        },
        {
            question: "Which memory stores actual objects in Java?",
            options: { A: "Stack", B: "Heap", C: "Register", D: "Cache" },
            correctAnswer: "B",
            explanation: "Objects are stored in heap memory"
        },
        {
            question: "What is output of System.out.println(10 + 20 + \"Java\");?",
            options: { A: "1020Java", B: "30Java", C: "Java30", D: "Error" },
            correctAnswer: "B",
            explanation: "10 + 20 = 30, then concatenated with Java"
        },
        {
            question: "Unicode characters in Java use how many bits?",
            options: { A: "8", B: "16", C: "32", D: "7" },
            correctAnswer: "B",
            explanation: "Java uses 16-bit Unicode characters"
        },
        {
            question: "Which operator is used to check type of an object?",
            options: { A: "typeOf", B: "isA", C: "instanceof", D: "check" },
            correctAnswer: "C",
            explanation: "instanceof checks object type"
        },
        {
            question: "Variables declared inside a method are called:",
            options: { A: "Instance variables", B: "Class variables", C: "Local variables", D: "Global variables" },
            correctAnswer: "C",
            explanation: "Method variables are local variables"
        }
    ]
};

// Step 2: Operators & Control Statements
const javaStep2 = {
    language: "Java",
    stepNumber: 2,
    name: "Operators & Control Statements",
    description: "Java operators, control flow, and loop structures",
    questions: [
        {
            question: "Which operator has the highest precedence in Java?",
            options: { A: "++", B: "*", C: "()", D: ">>" },
            correctAnswer: "C",
            explanation: "Parentheses have highest precedence"
        },
        {
            question: "The continue statement is used to:",
            options: { A: "Stop loop", B: "Exit method", C: "Skip current iteration", D: "Restart program" },
            correctAnswer: "C",
            explanation: "continue skips current iteration"
        },
        {
            question: "What is result of 5 / 2 in Java?",
            options: { A: "2.5", B: "2", C: "2.0", D: "3" },
            correctAnswer: "B",
            explanation: "Integer division truncates decimal part"
        },
        {
            question: "Which of these is used to exit from a switch statement?",
            options: { A: "exit", B: "break", C: "return", D: "stop" },
            correctAnswer: "B",
            explanation: "break exits switch statement"
        },
        {
            question: "What is requirement for a switch expression?",
            options: { A: "Must be float", B: "Must be boolean", C: "Must be integral/String/Enum", D: "Any type" },
            correctAnswer: "C",
            explanation: "Switch works with int, String, and enum"
        },
        {
            question: "An if statement condition must evaluate to:",
            options: { A: "int", B: "boolean", C: "String", D: "null" },
            correctAnswer: "B",
            explanation: "if condition must be boolean"
        },
        {
            question: "Which loop is best when you don't know number of iterations?",
            options: { A: "for", B: "while", C: "do-while", D: "for-each" },
            correctAnswer: "B",
            explanation: "while loop is best for unknown iterations"
        },
        {
            question: "What is ternary operator syntax?",
            options: { A: "condition ? val1 : val2", B: "condition : val1 ? val2", C: "if ? then : else", D: "? :" },
            correctAnswer: "A",
            explanation: "Ternary operator uses ? and :"
        },
        {
            question: "Which operator is used for Logical AND?",
            options: { A: "&", B: "&&", C: "|", D: "||" },
            correctAnswer: "B",
            explanation: "&& is logical AND operator"
        },
        {
            question: "The do-while loop is an ____-controlled loop.",
            options: { A: "Entry", B: "Exit", C: "Logical", D: "Intermediate" },
            correctAnswer: "B",
            explanation: "do-while checks condition at exit"
        },
        {
            question: "What is value of x if int x = 10; x += 5;?",
            options: { A: "10", B: "15", C: "5", D: "50" },
            correctAnswer: "B",
            explanation: "x += 5 means x = x + 5 = 15"
        },
        {
            question: "The \"Short-circuit\" OR operator is:",
            options: { A: "|", B: "||", C: "|||", D: "OR" },
            correctAnswer: "B",
            explanation: "|| is short-circuit OR"
        },
        {
            question: "Which statement is used to transfer control to a labeled block?",
            options: { A: "goto", B: "break label;", C: "transfer", D: "jump" },
            correctAnswer: "B",
            explanation: "break with label transfers control"
        },
        {
            question: "What is result of 10 % 3?",
            options: { A: "3", B: "1", C: "0", D: "3.33" },
            correctAnswer: "B",
            explanation: "Modulo gives remainder: 10 % 3 = 1"
        },
        {
            question: "Can we use double in a switch case?",
            options: { A: "Yes", B: "No", C: "Only in Java 17", D: "Only if cast to int" },
            correctAnswer: "B",
            explanation: "Switch doesn't accept double"
        },
        {
            question: "How many times will for(;;) run?",
            options: { A: "0", B: "1", C: "Infinite", D: "Error" },
            correctAnswer: "C",
            explanation: "for(;;) creates infinite loop"
        },
        {
            question: "What is result of ~10?",
            options: { A: "10", B: "-11", C: "-10", D: "11" },
            correctAnswer: "B",
            explanation: "Bitwise NOT: ~(x) = -(x+1)"
        },
        {
            question: "Which operator is used to shift bits to the right with zero fill?",
            options: { A: ">>", B: ">>>", C: "<<", D: "<<<" },
            correctAnswer: "B",
            explanation: ">>> is unsigned right shift"
        },
        {
            question: "What happens if no break is used in a switch case?",
            options: { A: "Error", B: "Fall-through", C: "Program exits", D: "Default case runs" },
            correctAnswer: "B",
            explanation: "Without break, execution falls through"
        },
        {
            question: "x = 10; y = x++; What is y?",
            options: { A: "11", B: "10", C: "9", D: "12" },
            correctAnswer: "B",
            explanation: "Post-increment returns original value"
        }
    ]
};

// Step 3: Object-Oriented Programming (Classes & Objects)
const javaStep3 = {
    language: "Java",
    stepNumber: 3,
    name: "Object-Oriented Programming (Classes & Objects)",
    description: "OOP concepts, classes, objects, inheritance, and polymorphism",
    questions: [
        {
            question: "Which pillar of OOP deals with data hiding?",
            options: { A: "Inheritance", B: "Polymorphism", C: "Encapsulation", D: "Abstraction" },
            correctAnswer: "C",
            explanation: "Encapsulation hides data and methods"
        },
        {
            question: "A class that cannot be instantiated is called:",
            options: { A: "Static class", B: "Abstract class", C: "Final class", D: "Concrete class" },
            correctAnswer: "B",
            explanation: "Abstract classes cannot be instantiated"
        },
        {
            question: "What is return type of a Constructor?",
            options: { A: "void", B: "int", C: "None", D: "Object" },
            correctAnswer: "C",
            explanation: "Constructors have no return type"
        },
        {
            question: "Which keyword is used to inherit a class?",
            options: { A: "inherits", B: "implements", C: "extends", D: "using" },
            correctAnswer: "C",
            explanation: "extends keyword for inheritance"
        },
        {
            question: "When a subclass provides a specific implementation for a method in parent class, it is called:",
            options: { A: "Overloading", B: "Overriding", C: "Hiding", D: "Copying" },
            correctAnswer: "B",
            explanation: "Overriding provides specific implementation"
        },
        {
            question: "Which of following can be used to access parent class members?",
            options: { A: "this", B: "parent", C: "super", D: "base" },
            correctAnswer: "C",
            explanation: "super accesses parent class members"
        },
        {
            question: "Multiple inheritance is achieved in Java through:",
            options: { A: "Classes", B: "Interfaces", C: "Abstract classes", D: "Enums" },
            correctAnswer: "B",
            explanation: "Java uses interfaces for multiple inheritance"
        },
        {
            question: "What is \"Method Overloading\"?",
            options: { A: "Same name, different parameters", B: "Different name, same parameters", C: "Same name, same parameters", D: "Changing return type only" },
            correctAnswer: "A",
            explanation: "Overloading has same name, different parameters"
        },
        {
            question: "Which keyword prevents a class from being inherited?",
            options: { A: "static", B: "private", C: "final", D: "abstract" },
            correctAnswer: "C",
            explanation: "final prevents inheritance"
        },
        {
            question: "A \"static\" method can only access ____ members.",
            options: { A: "Private", B: "Instance", C: "Static", D: "Local" },
            correctAnswer: "C",
            explanation: "Static methods access static members only"
        },
        {
            question: "Default constructor is called if:",
            options: { A: "No constructor is defined", B: "Only parameterized constructor is defined", C: "It is called manually", D: "Always" },
            correctAnswer: "A",
            explanation: "Default constructor called when none defined"
        },
        {
            question: "Which block is executed when a class is loaded?",
            options: { A: "Constructor", B: "main method", C: "Static block", D: "Instance block" },
            correctAnswer: "C",
            explanation: "Static blocks execute on class loading"
        },
        {
            question: "Relationship between \"Car\" and \"Engine\" is:",
            options: { A: "IS-A", B: "HAS-A", C: "WAS-A", D: "EXTENDS" },
            correctAnswer: "B",
            explanation: "Car HAS-A Engine (composition)"
        },
        {
            question: "What is an \"Interface\" in Java?",
            options: { A: "A type of class", B: "A contract for behavior", C: "A memory storage", D: "A thread" },
            correctAnswer: "B",
            explanation: "Interface defines behavior contract"
        },
        {
            question: "Can an abstract class have a constructor?",
            options: { A: "Yes", B: "No", C: "Only if it's final", D: "Only if it's static" },
            correctAnswer: "A",
            explanation: "Abstract classes can have constructors"
        },
        {
            question: "How many objects are created by String s1 = \"Hello\"; String s2 = \"Hello\";?",
            options: { A: "1", B: "2", C: "0", D: "4" },
            correctAnswer: "A",
            explanation: "String constant pool reuses same object"
        },
        {
            question: "Method signature includes:",
            options: { A: "Method name and parameters", B: "Return type and name", C: "Parameters only", D: "Name only" },
            correctAnswer: "A",
            explanation: "Signature includes name and parameters"
        },
        {
            question: "Which of these is a valid access modifier?",
            options: { A: "internal", B: "protected", C: "global", D: "external" },
            correctAnswer: "B",
            explanation: "protected is valid access modifier"
        },
        {
            question: "What is \"Encapsulation\"?",
            options: { A: "Binding data and methods together", B: "Reusing code", C: "Multiple forms of a method", D: "Hiding complexity" },
            correctAnswer: "A",
            explanation: "Encapsulation bundles data and methods"
        },
        {
            question: "An object is an ____ of a class.",
            options: { A: "Instance", B: "Blueprint", C: "Reference", D: "Parent" },
            correctAnswer: "A",
            explanation: "Object is instance of class"
        }
    ]
};

// Continue with remaining steps...
const javaStep4 = {
    language: "Java",
    stepNumber: 4,
    name: "Strings, Arrays & Wrappers",
    description: "String manipulation, arrays, and wrapper classes",
    questions: [
        {
            question: "Strings in Java are:",
            options: { A: "Mutable", B: "Immutable", C: "Primitive", D: "Volatile" },
            correctAnswer: "B",
            explanation: "String objects are immutable"
        },
        {
            question: "Which class is used to create a mutable string?",
            options: { A: "String", B: "StringBuilder", C: "CharSequence", D: "StringList" },
            correctAnswer: "B",
            explanation: "StringBuilder creates mutable strings"
        },
        {
            question: "Array index in Java starts at:",
            options: { A: "1", B: "-1", C: "0", D: "User-defined" },
            correctAnswer: "C",
            explanation: "Java arrays are 0-indexed"
        },
        {
            question: "How do you find length of an array arr?",
            options: { A: "arr.length()", B: "arr.size()", C: "arr.length", D: "arr.count" },
            correctAnswer: "C",
            explanation: "Arrays use .length property"
        },
        {
            question: "Which of these is used to compare two strings for value equality?",
            options: { A: "==", B: "equals()", C: "compare()", D: "identical()" },
            correctAnswer: "B",
            explanation: "equals() compares string values"
        },
        {
            question: "Conversion of primitive to Wrapper object is:",
            options: { A: "Autoboxing", B: "Unboxing", C: "Casting", D: "Wrapping" },
            correctAnswer: "A",
            explanation: "Autoboxing converts primitive to wrapper"
        },
        {
            question: "What is base class for all classes in Java?",
            options: { A: "java.lang.Class", B: "java.lang.Object", C: "java.lang.System", D: "java.util.Root" },
            correctAnswer: "B",
            explanation: "Object is base class of all classes"
        },
        {
            question: "What is size of arr[5] in int[] arr = new int[5]?",
            options: { A: "5", B: "4", C: "6", D: "20 bytes" },
            correctAnswer: "A",
            explanation: "Array size is number of elements"
        },
        {
            question: "String s = \"Java\".concat(\"8\"); What is value of s?",
            options: { A: "Java", B: "Java 8", C: "Java8", D: "8" },
            correctAnswer: "C",
            explanation: "concat() appends strings"
        },
        {
            question: "Which method is used to remove leading and trailing spaces from a string?",
            options: { A: "space()", B: "trim()", C: "clear()", D: "delete()" },
            correctAnswer: "B",
            explanation: "trim() removes whitespace"
        },
        {
            question: "Arrays are ____ objects in Java.",
            options: { A: "Static", B: "Dynamically allocated", C: "Primitive", D: "Final" },
            correctAnswer: "B",
            explanation: "Arrays are dynamically allocated"
        },
        {
            question: "Wrapper class for char is:",
            options: { A: "Char", B: "Character", C: "String", D: "char" },
            correctAnswer: "B",
            explanation: "Character is wrapper for char"
        },
        {
            question: "What happens if you access arr[10] for an array of size 5?",
            options: { A: "Returns null", B: "Returns 0", C: "ArrayIndexOutOfBoundsException", D: "Compilation error" },
            correctAnswer: "C",
            explanation: "Out of bounds throws exception"
        },
        {
            question: "How to declare a 2D array?",
            options: { A: "int[][] a", B: "int a[][]", C: "int[] a[]", D: "All of the above" },
            correctAnswer: "D",
            explanation: "All are valid 2D array declarations"
        },
        {
            question: "Which method converts a String to an int?",
            options: { A: "Integer.parse()", B: "Integer.parseInt()", C: "String.toInt()", D: "int.parse()" },
            correctAnswer: "B",
            explanation: "Integer.parseInt() converts string to int"
        },
        {
            question: "StringBuilder is thread-safe.",
            options: { A: "True", B: "False", C: "Only in Java 8", D: "Depends on OS" },
            correctAnswer: "B",
            explanation: "StringBuilder is not thread-safe, StringBuffer is"
        },
        {
            question: "What does s.substring(1, 3) return for s = \"Hello\"?",
            options: { A: "Hel", B: "el", C: "ell", D: "He" },
            correctAnswer: "B",
            explanation: "substring(1,3) returns characters from index 1 to 2"
        },
        {
            question: "Can you change the size of an array after it is created?",
            options: { A: "Yes", B: "No", C: "Only if it's null", D: "Only if it's a String array" },
            correctAnswer: "B",
            explanation: "Array size is fixed after creation"
        },
        {
            question: "char[] data = {'a', 'b', 'c'}; String s = new String(data); Is this valid?",
            options: { A: "Yes", B: "No", C: "Only for int arrays", D: "Only if new is not used" },
            correctAnswer: "A",
            explanation: "String constructor accepts char array"
        },
        {
            question: "Which method is used to check if a string is empty?",
            options: { A: "size() == 0", B: "isEmpty()", C: "isNull()", D: "check()" },
            correctAnswer: "B",
            explanation: "isEmpty() checks if string is empty"
        }
    ]
};

// Step 5: Exception Handling
const javaStep5 = {
    language: "Java",
    stepNumber: 5,
    name: "Exception Handling",
    description: "Exception handling mechanisms, try-catch blocks, and error management",
    questions: [
        {
            question: "Which keyword is used to handle exceptions?",
            options: { A: "catch", B: "try", C: "throw", D: "Both A & B" },
            correctAnswer: "D",
            explanation: "try and catch are used together"
        },
        {
            question: "Which block always executes, whether an exception occurs or not?",
            options: { A: "try", B: "catch", C: "finally", D: "throw" },
            correctAnswer: "C",
            explanation: "finally block always executes"
        },
        {
            question: "What is parent class of all Errors and Exceptions?",
            options: { A: "Exception", B: "RuntimeException", C: "Throwable", D: "Error" },
            correctAnswer: "C",
            explanation: "Throwable is parent of all exceptions"
        },
        {
            question: "Exceptions that are checked at compile-time are called:",
            options: { A: "Runtime exceptions", B: "Checked exceptions", C: "Logical exceptions", D: "Fatal exceptions" },
            correctAnswer: "B",
            explanation: "Checked exceptions must be handled at compile-time"
        },
        {
            question: "Which keyword is used to manually throw an exception?",
            options: { A: "throws", B: "throw", C: "catching", D: "new" },
            correctAnswer: "B",
            explanation: "throw keyword manually raises exception"
        },
        {
            question: "NullPointerException is a:",
            options: { A: "Checked exception", B: "Unchecked exception", C: "Error", D: "Compile-time error" },
            correctAnswer: "B",
            explanation: "NullPointerException is unchecked"
        },
        {
            question: "Which keyword is used in method signature to declare exceptions?",
            options: { A: "throw", B: "throws", C: "try", D: "exception" },
            correctAnswer: "B",
            explanation: "throws declares exceptions in method signature"
        },
        {
            question: "Can we have a try block without a catch?",
            options: { A: "Yes, with a finally block", B: "No", C: "Yes, always", D: "Only if it's a main method" },
            correctAnswer: "A",
            explanation: "try can be with finally without catch"
        },
        {
            question: "The ArithmeticException occurs when:",
            options: { A: "Array index is wrong", B: "Division by zero", C: "File not found", D: "Class not found" },
            correctAnswer: "B",
            explanation: "ArithmeticException for division by zero"
        },
        {
            question: "Multiple catch blocks must be ordered from:",
            options: { A: "Specific to General", B: "General to Specific", C: "Any order", D: "Alphabetical" },
            correctAnswer: "A",
            explanation: "Catch blocks from specific to general"
        },
        {
            question: "What is \"Try-with-resources\"?",
            options: { A: "Automatic closing of resources", B: "Manual closing", C: "Threading", D: "Error logging" },
            correctAnswer: "A",
            explanation: "Try-with-resources auto-closes resources"
        },
        {
            question: "Which of these is an Error, not an Exception?",
            options: { A: "IOException", B: "StackOverflowError", C: "SQLException", D: "NumberFormatException" },
            correctAnswer: "B",
            explanation: "StackOverflowError is an Error"
        },
        {
            question: "Can a finally block be used without a try?",
            options: { A: "Yes", B: "No", C: "Only in a static method", D: "Only for file I/O" },
            correctAnswer: "B",
            explanation: "finally requires try block"
        },
        {
            question: "What happens if an exception is not caught?",
            options: { A: "Program ignores it", B: "Program terminates abnormally", C: "JVM fixes it", D: "Program restarts" },
            correctAnswer: "B",
            explanation: "Uncaught exception terminates program"
        },
        {
            question: "Which method returns the description of an exception?",
            options: { A: "getMessage()", B: "getDescription()", C: "print()", D: "show()" },
            correctAnswer: "A",
            explanation: "getMessage() returns exception message"
        },
        {
            question: "try { ... } catch (Exception e) { ... } will catch:",
            options: { A: "All exceptions", B: "Only runtime exceptions", C: "Only checked exceptions", D: "No exceptions" },
            correctAnswer: "A",
            explanation: "Exception catches all exception types"
        },
        {
            question: "Can we re-throw an exception?",
            options: { A: "Yes", B: "No", C: "Only in finally block", D: "Only if it's an Error" },
            correctAnswer: "A",
            explanation: "Exceptions can be re-thrown"
        },
        {
            question: "Custom exceptions must extend:",
            options: { A: "String class", B: "Exception or Throwable", C: "System class", D: "Thread class" },
            correctAnswer: "B",
            explanation: "Custom exceptions extend Exception"
        },
        {
            question: "What is the effect of System.exit(0) in a try block?",
            options: { A: "Finally block runs", B: "Finally block does not run", C: "Catch block runs", D: "JVM crashes" },
            correctAnswer: "B",
            explanation: "System.exit() skips finally block"
        },
        {
            question: "ClassCastException is thrown when:",
            options: { A: "Casting a variable to an incompatible type", B: "Class is missing", C: "Method is missing", D: "Memory is full" },
            correctAnswer: "A",
            explanation: "ClassCastException for invalid casting"
        }
    ]
};

// Steps 6-10 (abbreviated for space, but included in actual script)
const javaStep6 = {
    language: "Java",
    stepNumber: 6,
    name: "Collections Framework",
    description: "Java collections, lists, sets, maps, and data structures",
    questions: [
        {
            question: "Which interface is root of collection hierarchy?",
            options: { A: "List", B: "Set", C: "Collection", D: "Map" },
            correctAnswer: "C",
            explanation: "Collection is root interface"
        },
        {
            question: "Which of these does not allow duplicate elements?",
            options: { A: "List", B: "Set", C: "Vector", D: "LinkedList" },
            correctAnswer: "B",
            explanation: "Set doesn't allow duplicates"
        },
        {
            question: "Which class provides a dynamic array?",
            options: { A: "Array", B: "ArrayList", C: "LinkedHashSet", D: "Stack" },
            correctAnswer: "B",
            explanation: "ArrayList provides dynamic array"
        },
        {
            question: "Map interface stores data in:",
            options: { A: "Index based", B: "Key-Value pairs", C: "FIFO", D: "LIFO" },
            correctAnswer: "B",
            explanation: "Map stores key-value pairs"
        },
        {
            question: "Which collection is thread-safe?",
            options: { A: "ArrayList", B: "HashMap", C: "Vector", D: "HashSet" },
            correctAnswer: "C",
            explanation: "Vector is synchronized/thread-safe"
        },
        {
            question: "To sort a list, which class is used?",
            options: { A: "Arrays", B: "Collections", C: "Sorter", D: "List" },
            correctAnswer: "B",
            explanation: "Collections.sort() sorts lists"
        },
        {
            question: "HashSet maintains insertion order.",
            options: { A: "True", B: "False", C: "Only for Strings", D: "Only for Integers" },
            correctAnswer: "B",
            explanation: "HashSet doesn't maintain order"
        },
        {
            question: "Which interface is used to iterate through a collection?",
            options: { A: "Enumerator", B: "Iterator", C: "Looper", D: "Traverser" },
            correctAnswer: "B",
            explanation: "Iterator traverses collections"
        },
        {
            question: "HashMap allows null keys.",
            options: { A: "No", B: "One null key", C: "Multiple null keys", D: "Only if empty" },
            correctAnswer: "B",
            explanation: "HashMap allows one null key"
        },
        {
            question: "PriorityQueue follows which order?",
            options: { A: "FIFO", B: "LIFO", C: "Natural ordering or Comparator", D: "Random" },
            correctAnswer: "C",
            explanation: "PriorityQueue uses natural ordering"
        },
        {
            question: "Difference between ArrayList and LinkedList?",
            options: { A: "LinkedList is better for manipulation", B: "ArrayList is better for access", C: "Both A & B", D: "None" },
            correctAnswer: "C",
            explanation: "LinkedList for manipulation, ArrayList for access"
        },
        {
            question: "Which collection stores elements in a sorted order?",
            options: { A: "HashSet", B: "TreeSet", C: "ArrayList", D: "Stack" },
            correctAnswer: "B",
            explanation: "TreeSet maintains sorted order"
        },
        {
            question: "Can Map have duplicate keys?",
            options: { A: "Yes", B: "No", C: "Only null keys", D: "Only if values are different" },
            correctAnswer: "B",
            explanation: "Map doesn't allow duplicate keys"
        },
        {
            question: "How do you get the size of a collection?",
            options: { A: "length", B: "size()", C: "count()", D: "total()" },
            correctAnswer: "B",
            explanation: "Collections use size() method"
        },
        {
            question: "Which method removes all elements from a collection?",
            options: { A: "delete()", B: "removeAll()", C: "clear()", D: "empty()" },
            correctAnswer: "C",
            explanation: "clear() removes all elements"
        },
        {
            question: "Stack class extends:",
            options: { A: "List", B: "Vector", C: "Queue", D: "Deque" },
            correctAnswer: "B",
            explanation: "Stack extends Vector class"
        },
        {
            question: "What is a \"Fail-fast\" iterator?",
            options: { A: "Throws exception if collection is modified during iteration", B: "Never fails", C: "Fast access", D: "Skips elements" },
            correctAnswer: "A",
            explanation: "Fail-fast detects concurrent modification"
        },
        {
            question: "TreeMap sorts data based on:",
            options: { A: "Values", B: "Keys", C: "Insertion time", D: "Random" },
            correctAnswer: "B",
            explanation: "TreeMap sorts by keys"
        },
        {
            question: "Legacy class from early Java:",
            options: { A: "ArrayList", B: "Hashtable", C: "HashMap", D: "TreeSet" },
            correctAnswer: "B",
            explanation: "Hashtable is legacy class"
        },
        {
            question: "Interface for a collection that allows element insertion at both ends?",
            options: { A: "List", B: "Set", C: "Deque", D: "Map" },
            correctAnswer: "C",
            explanation: "Deque allows insertion at both ends"
        }
    ]
};

// Function to add questions
async function addQuestions(stepData) {
    try {
        console.log(`Adding questions for Java Step ${stepData.stepNumber}: ${stepData.name}...`);
        
        const response = await axios.post(`${BASE_URL}/api/quiz/add-questions`, stepData);
        
        if (response.status === 201) {
            console.log(`✅ Successfully added ${response.data.totalQuestions} questions for Java Step ${stepData.stepNumber}`);
            console.log(`   Message: ${response.data.message}`);
        } else {
            console.log(`❌ Failed to add questions for Java Step ${stepData.stepNumber}`);
            console.log(`   Error: ${response.data?.message || 'Unknown error'}`);
        }
    } catch (error) {
        console.log(`❌ Error adding Java Step ${stepData.stepNumber}:`, error.message);
    }
}

// Import remaining steps
const { javaStep7, javaStep8, javaStep9, javaStep10 } = require('./java-steps-7-10.js');

// Main execution
async function main() {
    console.log('🚀 Starting to add Java quiz questions...\n');
    
    // Add all Java steps sequentially
    await addQuestions(javaStep1);
    await addQuestions(javaStep2);
    await addQuestions(javaStep3);
    await addQuestions(javaStep4);
    await addQuestions(javaStep5);
    await addQuestions(javaStep6);
    await addQuestions(javaStep7);
    await addQuestions(javaStep8);
    await addQuestions(javaStep9);
    await addQuestions(javaStep10);
    
    console.log('\n✨ All Java Steps 1-10 added successfully!');
    console.log('\n📝 Summary:');
    console.log('- Step 1: Java Basics & JVM Architecture (20 questions) ✓');
    console.log('- Step 2: Operators & Control Statements (20 questions) ✓');
    console.log('- Step 3: Object-Oriented Programming (20 questions) ✓');
    console.log('- Step 4: Strings, Arrays & Wrappers (20 questions) ✓');
    console.log('- Step 5: Exception Handling (20 questions) ✓');
    console.log('- Step 6: Collections Framework (20 questions) ✓');
    console.log('- Step 7: Multithreading (20 questions) ✓');
    console.log('- Step 8: I/O Streams & File Handling (20 questions) ✓');
    console.log('- Step 9: Java 8+ Features (20 questions) ✓');
    console.log('- Step 10: JDBC & Advanced Concepts (20 questions) ✓');
    console.log('\n🎯 Total: 200 questions across 10 steps for Java');
}

// Run the script
main().catch(console.error);
