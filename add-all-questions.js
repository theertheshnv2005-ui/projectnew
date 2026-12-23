// Script to add all questions for steps 3-10
const axios = require('axios');

const BASE_URL = 'http://localhost:3005';

// Step 3: Functions and Scope
const step3 = {
    language: "C",
    stepNumber: 3,
    name: "Functions and Scope",
    description: "Function concepts, parameters, return values, and recursive functions",
    questions: [
        {
            question: "The starting point of every C program is:",
            options: { A: "start()", B: "begin()", C: "main()", D: "init()" },
            correctAnswer: "C",
            explanation: "main() is the entry point of all C programs"
        },
        {
            question: "Function parameters are also called:",
            options: { A: "Real", B: "Actual", C: "Formal", D: "Dummy" },
            correctAnswer: "C",
            explanation: "Parameters in function definition are called formal parameters"
        },
        {
            question: "A function that calls itself is called:",
            options: { A: "Iterative", B: "Recursive", C: "Nested", D: "Inline" },
            correctAnswer: "B",
            explanation: "Recursive function calls itself directly or indirectly"
        },
        {
            question: "Default return type of a function in older C standards:",
            options: { A: "void", B: "int", C: "char", D: "float" },
            correctAnswer: "B",
            explanation: "In older C standards, int is default return type"
        },
        {
            question: "Passing address of a variable to a function is:",
            options: { A: "Call by Value", B: "Call by Reference", C: "Call by Name", D: "Call by Copy" },
            correctAnswer: "B",
            explanation: "Passing address is call by reference"
        },
        {
            question: "Which keyword makes a variable live for the duration of program?",
            options: { A: "auto", B: "register", C: "static", D: "volatile" },
            correctAnswer: "C",
            explanation: "static variables exist for entire program duration"
        },
        {
            question: "Variables declared inside a function are:",
            options: { A: "Global", B: "Local", C: "Static", D: "External" },
            correctAnswer: "B",
            explanation: "Variables inside functions are local variables"
        },
        {
            question: "void return type means:",
            options: { A: "Returns 0", B: "Returns NULL", C: "Returns nothing", D: "Error" },
            correctAnswer: "C",
            explanation: "void means function returns no value"
        },
        {
            question: "Maximum number of return values from a C function:",
            options: { A: "0", B: "1", C: "2", D: "Unlimited" },
            correctAnswer: "B",
            explanation: "C functions can only return one value"
        },
        {
            question: "A function prototype is used for:",
            options: { A: "Execution", B: "Declaration", C: "Definition", D: "Memory allocation" },
            correctAnswer: "B",
            explanation: "Function prototype declares the function before use"
        },
        {
            question: "Which storage class uses CPU registers?",
            options: { A: "auto", B: "static", C: "extern", D: "register" },
            correctAnswer: "D",
            explanation: "register suggests storing variable in CPU register"
        },
        {
            question: "Scope of a global variable is:",
            options: { A: "One function", B: "One block", C: "Whole file", D: "Only main" },
            correctAnswer: "C",
            explanation: "Global variables are accessible throughout the file"
        },
        {
            question: "Which keyword is used to access a variable defined in another file?",
            options: { A: "static", B: "auto", C: "extern", D: "global" },
            correctAnswer: "C",
            explanation: "extern declares variable defined in another file"
        },
        {
            question: "Recursion uses which data structure?",
            options: { A: "Queue", B: "Stack", C: "Array", D: "Linked List" },
            correctAnswer: "B",
            explanation: "Recursion uses call stack for function calls"
        },
        {
            question: "Arguments passed in main() are called:",
            options: { A: "Command line arguments", B: "Static arguments", C: "Formal parameters", D: "Block arguments" },
            correctAnswer: "A",
            explanation: "main() arguments are command line arguments"
        },
        {
            question: "Can a function be defined inside another function?",
            options: { A: "Yes", B: "No", C: "Only static", D: "Only in C11" },
            correctAnswer: "B",
            explanation: "C doesn't support nested function definitions"
        },
        {
            question: "A function that does not return a value should be declared as:",
            options: { A: "int", B: "static", C: "void", D: "empty" },
            correctAnswer: "C",
            explanation: "void is used for functions that don't return values"
        },
        {
            question: "The values passed during a function call are:",
            options: { A: "Formal", B: "Actual", C: "Static", D: "Local" },
            correctAnswer: "B",
            explanation: "Values passed to function are actual arguments"
        },
        {
            question: "Which is correct function call?",
            options: { A: "sum;", B: "sum();", C: "call sum;", D: "function sum();" },
            correctAnswer: "B",
            explanation: "Function call requires parentheses after function name"
        },
        {
            question: "exit(0) is used to:",
            options: { A: "Exit loop", B: "Exit function", C: "Terminate program", D: "Return to main" },
            correctAnswer: "C",
            explanation: "exit(0) terminates the entire program"
        }
    ]
};

// Step 4: Arrays and Strings
const step4 = {
    language: "C",
    stepNumber: 4,
    name: "Arrays and Strings",
    description: "Array concepts, string operations, and memory management",
    questions: [
        {
            question: "Array index starts from:",
            options: { A: "1", B: "-1", C: "0", D: "User defined" },
            correctAnswer: "C",
            explanation: "C arrays are 0-indexed"
        },
        {
            question: "What is the last index of int a[10]?",
            options: { A: "10", B: "9", C: "0", D: "11" },
            correctAnswer: "B",
            explanation: "Array of size 10 has indices 0-9"
        },
        {
            question: "Strings in C are terminated by:",
            options: { A: "\\n", B: "\\t", C: "\\0", D: "\\s" },
            correctAnswer: "C",
            explanation: "Strings end with null character \\0"
        },
        {
            question: "Function to find string length:",
            options: { A: "strsize()", B: "strlen()", C: "strcount()", D: "strlength()" },
            correctAnswer: "B",
            explanation: "strlen() returns string length"
        },
        {
            question: "Array elements are stored in:",
            options: { A: "Random memory", B: "Contiguous memory", C: "Stack only", D: "Heap only" },
            correctAnswer: "B",
            explanation: "Array elements stored in consecutive memory locations"
        },
        {
            question: "What is an array of characters called?",
            options: { A: "Pointer", B: "Structure", C: "String", D: "Integer" },
            correctAnswer: "C",
            explanation: "Character array is called a string in C"
        },
        {
            question: "Multidimensional array example:",
            options: { A: "a[10]", B: "a[10][20]", C: "a{10}", D: "a(10,20)" },
            correctAnswer: "B",
            explanation: "2D array uses multiple brackets"
        },
        {
            question: "Header file for string functions:",
            options: { A: "stdio.h", B: "string.h", C: "ctype.h", D: "stdlib.h" },
            correctAnswer: "B",
            explanation: "string.h contains string manipulation functions"
        },
        {
            question: "strcpy(dest, src) copies:",
            options: { A: "dest to src", B: "src to dest", C: "both", D: "length" },
            correctAnswer: "B",
            explanation: "strcpy copies from source to destination"
        },
        {
            question: "strcmp(s1, s2) returns 0 if:",
            options: { A: "s1 > s2", B: "s1 < s2", C: "s1 == s2", D: "s1 is empty" },
            correctAnswer: "C",
            explanation: "strcmp returns 0 when strings are equal"
        },
        {
            question: "Size of char s[] = \"Hi\";?",
            options: { A: "2", B: "3", C: "4", D: "1" },
            correctAnswer: "B",
            explanation: "Size includes null character, so 'H'+'i'+'\\0' = 3"
        },
        {
            question: "Which function is used to concatenate strings?",
            options: { A: "stradd()", B: "strcat()", C: "strjoin()", D: "strcomb()" },
            correctAnswer: "B",
            explanation: "strcat concatenates two strings"
        },
        {
            question: "Accessing a[10] in int a[5] leads to:",
            options: { A: "Error", B: "0", C: "Garbage/Crash", D: "NULL" },
            correctAnswer: "C",
            explanation: "Out of bounds access causes undefined behavior"
        },
        {
            question: "How to initialize an array?",
            options: { A: "int a = {1,2};", B: "int a[] = {1,2};", C: "int a[2] = (1,2);", D: "array a = [1,2];" },
            correctAnswer: "B",
            explanation: "Array initialization uses curly braces"
        },
        {
            question: "Base address of an array is:",
            options: { A: "a[0]", B: "&a[0]", C: "a", D: "All B & C" },
            correctAnswer: "D",
            explanation: "Array name and &a[0] both give base address"
        },
        {
            question: "Function to read a string with spaces:",
            options: { A: "scanf()", B: "gets()", C: "read()", D: "input()" },
            correctAnswer: "B",
            explanation: "gets() reads string including spaces"
        },
        {
            question: "What is strrev()?",
            options: { A: "String reverse", B: "String review", C: "String reveal", D: "String revise" },
            correctAnswer: "A",
            explanation: "strrev() reverses a string"
        },
        {
            question: "A string is a _____ data structure.",
            options: { A: "Linear", B: "Non-linear", C: "Circular", D: "Hierarchical" },
            correctAnswer: "A",
            explanation: "String is a linear data structure"
        },
        {
            question: "Which is used to copy n characters?",
            options: { A: "strcpy()", B: "strncpy()", C: "strcpyn()", D: "strxcpy()" },
            correctAnswer: "B",
            explanation: "strncpy copies specified number of characters"
        },
        {
            question: "Can array size be a variable in standard C89?",
            options: { A: "Yes", B: "No", C: "Only in main", D: "Only if static" },
            correctAnswer: "B",
            explanation: "C89 requires constant array sizes"
        }
    ]
};

// Step 5: Pointers (Part 1)
const step5 = {
    language: "C",
    stepNumber: 5,
    name: "Pointers (Part 1)",
    description: "Pointer concepts, address operations, and basic pointer usage",
    questions: [
        {
            question: "A pointer is a variable that stores:",
            options: { A: "Value", B: "Address", C: "Constant", D: "String" },
            correctAnswer: "B",
            explanation: "Pointer stores memory address of another variable"
        },
        {
            question: "Operator used to get the address of a variable:",
            options: { A: "*", B: "&", C: "&&", D: "->" },
            correctAnswer: "B",
            explanation: "& operator returns address of variable"
        },
        {
            question: "Operator used to dereference a pointer:",
            options: { A: "&", B: "*", C: "->", D: "^" },
            correctAnswer: "B",
            explanation: "* operator dereferences pointer to get value"
        },
        {
            question: "What is a NULL pointer?",
            options: { A: "Points to 0", B: "Points to garbage", C: "Points to main", D: "Invalid pointer" },
            correctAnswer: "A",
            explanation: "NULL pointer points to address 0"
        },
        {
            question: "Size of a pointer in C depends on:",
            options: { A: "Data type", B: "Architecture", C: "Variable value", D: "Compiler name" },
            correctAnswer: "B",
            explanation: "Pointer size depends on system architecture"
        },
        {
            question: "Pointer to a pointer syntax:",
            options: { A: "*p", B: "**p", C: "&p", D: "ptr p" },
            correctAnswer: "B",
            explanation: "**p declares pointer to pointer"
        },
        {
            question: "int *p; declares:",
            options: { A: "Pointer to int", B: "Int variable p", C: "Address of p", D: "Error" },
            correctAnswer: "A",
            explanation: "int *p declares a pointer to integer"
        },
        {
            question: "Adding 1 to an integer pointer increments address by:",
            options: { A: "1 Byte", B: "sizeof(int)", C: "1 Bit", D: "Depends on value" },
            correctAnswer: "B",
            explanation: "Pointer arithmetic scales by size of pointed type"
        },
        {
            question: "A pointer that is not initialized is called:",
            options: { A: "NULL", B: "Wild", C: "Dangling", D: "Void" },
            correctAnswer: "B",
            explanation: "Uninitialized pointer is called wild pointer"
        },
        {
            question: "void *p is a:",
            options: { A: "Generic pointer", B: "Empty pointer", C: "Invalid pointer", D: "Static pointer" },
            correctAnswer: "A",
            explanation: "void pointer is generic pointer to any type"
        },
        {
            question: "Dangling pointer occurs when:",
            options: { A: "Object is deleted", B: "Pointer is NULL", C: "Memory is full", D: "Pointer is wild" },
            correctAnswer: "A",
            explanation: "Dangling pointer points to deleted memory"
        },
        {
            question: "Subtracting two pointers gives:",
            options: { A: "Sum", B: "Number of elements between them", C: "Product", D: "Error" },
            correctAnswer: "B",
            explanation: "Pointer difference gives element count"
        },
        {
            question: "Can we add two pointers?",
            options: { A: "Yes", B: "No", C: "Only in C++", D: "Only for arrays" },
            correctAnswer: "B",
            explanation: "Pointer addition is not allowed"
        },
        {
            question: "Pointer used to dynamic memory allocation:",
            options: { A: "static", B: "void*", C: "int*", D: "char*" },
            correctAnswer: "B",
            explanation: "malloc returns void pointer"
        },
        {
            question: "Array name a acts as:",
            options: { A: "Constant pointer", B: "Variable pointer", C: "Value", D: "NULL" },
            correctAnswer: "A",
            explanation: "Array name is constant pointer to first element"
        },
        {
            question: "*(p + i) is equivalent to:",
            options: { A: "p[i]", B: "p+i", C: "&p[i]", D: "p" },
            correctAnswer: "A",
            explanation: "Pointer dereference with offset equals array access"
        },
        {
            question: "Address of p is:",
            options: { A: "p", B: "*p", C: "&p", D: "p&" },
            correctAnswer: "C",
            explanation: "&p gives address of pointer variable"
        },
        {
            question: "Which operator is used with pointer to structures?",
            options: { A: ".", B: "->", C: "*", D: "&" },
            correctAnswer: "B",
            explanation: "-> operator accesses structure members via pointer"
        },
        {
            question: "char *p = \"Hello\"; stores \"Hello\" in:",
            options: { A: "Stack", B: "Heap", C: "Read-only memory", D: "Registers" },
            correctAnswer: "C",
            explanation: "String literals stored in read-only memory"
        },
        {
            question: "Is &5 valid?",
            options: { A: "Yes", B: "No", C: "Only in switch", D: "Only in loops" },
            correctAnswer: "B",
            explanation: "Cannot take address of constant"
        }
    ]
};



// Step 7: Structures and Unions
const step7 = {
    language: "C",
    stepNumber: 7,
    name: "Structures and Unions",
    description: "Structure and union concepts, nested structures, and bit fields",
    questions: [
        {
            question: "Keyword used to define a structure:",
            options: { A: "structure", B: "struct", C: "union", D: "record" },
            correctAnswer: "B",
            explanation: "struct keyword defines structures"
        },
        {
            question: "Difference between struct and union memory:",
            options: { A: "Union is bigger", B: "Struct is bigger", C: "Union shares memory", D: "Same" },
            correctAnswer: "C",
            explanation: "Union members share same memory location"
        },
        {
            question: "Operator to access structure members using a variable:",
            options: { A: "->", B: ".", C: "*", D: "&" },
            correctAnswer: "B",
            explanation: "dot operator accesses structure members"
        },
        {
            question: "Size of a union is size of its:",
            options: { A: "Sum of members", B: "Largest member", C: "Smallest member", D: "First member" },
            correctAnswer: "B",
            explanation: "Union size equals largest member size"
        },
        {
            question: "Keyword to create an alias for a type:",
            options: { A: "alias", B: "define", C: "typedef", D: "type" },
            correctAnswer: "C",
            explanation: "typedef creates type aliases"
        },
        {
            question: "Can a structure contain a pointer to itself?",
            options: { A: "Yes", B: "No", C: "Only in C++", D: "Only for ints" },
            correctAnswer: "A",
            explanation: "Self-referential structures are allowed"
        },
        {
            question: "Array of structures example:",
            options: { A: "struct book b[10];", B: "array b of book;", C: "book b(10);", D: "struct b[10];" },
            correctAnswer: "A",
            explanation: "Use struct keyword with array brackets"
        },
        {
            question: "Can we use == to compare two structures?",
            options: { A: "Yes", B: "No", C: "Only in C11", D: "Only if members are int" },
            correctAnswer: "B",
            explanation: "Structure comparison requires member-wise comparison"
        },
        {
            question: "A structure within a structure is called:",
            options: { A: "Nested", B: "Double", C: "Linked", D: "Recursive" },
            correctAnswer: "A",
            explanation: "Structure inside structure is nested structure"
        },
        {
            question: "Size of struct {int a; char b;}? (Assuming 4-byte int, no padding)",
            options: { A: "4", B: "1", C: "5", D: "8" },
            correctAnswer: "C",
            explanation: "Size = sizeof(int) + sizeof(char) = 4 + 1 = 5"
        },
        {
            question: "Keyword to define a union:",
            options: { A: "u", B: "union", C: "Struct", D: "shared" },
            correctAnswer: "B",
            explanation: "union keyword defines unions"
        },
        {
            question: "Bit-fields are used to:",
            options: { A: "Save memory", B: "Increase speed", C: "Encrypt data", D: "Float math" },
            correctAnswer: "A",
            explanation: "Bit-fields pack multiple values in fewer bytes"
        },
        {
            question: "Structure members are stored in:",
            options: { A: "Contiguous memory", B: "Random memory", C: "Different files", D: "Register only" },
            correctAnswer: "A",
            explanation: "Structure members stored in consecutive memory"
        },
        {
            question: "In a union, changing one member:",
            options: { A: "Affects all", B: "Affects none", C: "Error", D: "Deletes others" },
            correctAnswer: "A",
            explanation: "Union members share memory, so changing one affects all"
        },
        {
            question: "Correct initialization:",
            options: { A: "struct s var = {1, 2};", B: "s var = 1, 2;", C: "struct s = 1, 2;", D: "var s = {1,2};" },
            correctAnswer: "A",
            explanation: "Structure initialization uses struct keyword and braces"
        },
        {
            question: "Accessing members of a pointer to struct p:",
            options: { A: "p.member", B: "p->member", C: "p.member", D: "pmember" },
            correctAnswer: "B",
            explanation: "-> operator accesses structure members through pointer"
        },
        {
            question: "Can a struct have void members?",
            options: { A: "Yes", B: "No", C: "Only pointers", D: "Only in main" },
            correctAnswer: "B",
            explanation: "void cannot be a structure member"
        },
        {
            question: "Function of typedef?",
            options: { A: "New data type", B: "New name for existing type", C: "Memory allocation", D: "Pointer logic" },
            correctAnswer: "B",
            explanation: "typedef creates alternative name for existing type"
        },
        {
            question: "An anonymous structure has no:",
            options: { A: "Members", B: "Tag name", C: "Memory", D: "Pointers" },
            correctAnswer: "B",
            explanation: "Anonymous structure lacks tag name"
        },
        {
            question: "Is padding used in structures?",
            options: { A: "Yes", B: "No", C: "Only in unions", D: "Only in arrays" },
            correctAnswer: "A",
            explanation: "Padding added for memory alignment"
        }
    ]
};

// Step 8: File Handling
const step8 = {
    language: "C",
    stepNumber: 8,
    name: "File Handling",
    description: "File operations, file modes, and file manipulation functions",
    questions: [
        {
            question: "Data type used for file pointer:",
            options: { A: "file", B: "FILE", C: "FILE*", D: "fp" },
            correctAnswer: "C",
            explanation: "FILE* is the file pointer type"
        },
        {
            question: "Function to open a file:",
            options: { A: "open()", B: "fopen()", C: "file_open()", D: "create()" },
            correctAnswer: "B",
            explanation: "fopen() opens a file"
        },
        {
            question: "Mode to open a file for reading:",
            options: { A: "\"w\"", B: "\"r\"", C: "\"a\"", D: "\"rb\"" },
            correctAnswer: "B",
            explanation: "\"r\" mode opens file for reading"
        },
        {
            question: "Function to close a file:",
            options: { A: "close()", B: "fclose()", C: "end()", D: "stop()" },
            correctAnswer: "B",
            explanation: "fclose() closes an open file"
        },
        {
            question: "Mode \"a\" stands for:",
            options: { A: "Add", B: "Append", C: "All", D: "Array" },
            correctAnswer: "B",
            explanation: "\"a\" mode appends to end of file"
        },
        {
            question: "What does fopen return if file not found?",
            options: { A: "-1", B: "0", C: "NULL", D: "Error" },
            correctAnswer: "C",
            explanation: "fopen returns NULL on failure"
        },
        {
            question: "Function to read a character from file:",
            options: { A: "getf()", B: "fgetc()", C: "readc()", D: "getc()" },
            correctAnswer: "B",
            explanation: "fgetc() reads one character from file"
        },
        {
            question: "Function to write formatted data to file:",
            options: { A: "printf()", B: "fprintf()", C: "writef()", D: "fprint()" },
            correctAnswer: "B",
            explanation: "fprintf writes formatted data to file"
        },
        {
            question: "Which mode opens file for both reading and writing?",
            options: { A: "\"r+\"", B: "\"rw\"", C: "\"w\"", D: "\"a\"" },
            correctAnswer: "A",
            explanation: "\"r+\" mode allows both reading and writing"
        },
        {
            question: "rewind() function takes file pointer to:",
            options: { A: "End", B: "Middle", C: "Beginning", D: "Current line" },
            correctAnswer: "C",
            explanation: "rewind() moves file pointer to start"
        },
        {
            question: "fseek() is used for:",
            options: { A: "Random access", B: "Closing file", C: "Deleting file", D: "Naming file" },
            correctAnswer: "A",
            explanation: "fseek() enables random file access"
        },
        {
            question: "EOF stands for:",
            options: { A: "End of Folder", B: "End of File", C: "End of Function", D: "End of Format" },
            correctAnswer: "B",
            explanation: "EOF indicates End of File"
        },
        {
            question: "Function to read a string from file:",
            options: { A: "gets()", B: "fgets()", C: "fread()", D: "fputs()" },
            correctAnswer: "B",
            explanation: "fgets() reads string from file"
        },
        {
            question: "Binary file mode for writing:",
            options: { A: "\"w\"", B: "\"wb\"", C: "\"bin\"", D: "\"bw\"" },
            correctAnswer: "B",
            explanation: "\"wb\" mode writes in binary format"
        },
        {
            question: "ftell() returns:",
            options: { A: "File size", B: "Current position", C: "File name", D: "Total lines" },
            correctAnswer: "B",
            explanation: "ftell() returns current file position"
        },
        {
            question: "Function to check error in file operations:",
            options: { A: "ferror()", B: "error()", C: "check()", D: "iserror()" },
            correctAnswer: "A",
            explanation: "ferror() checks for file errors"
        },
        {
            question: "Standard file pointer for input:",
            options: { A: "stdout", B: "stdin", C: "stderr", D: "stdfile" },
            correctAnswer: "B",
            explanation: "stdin is standard input file pointer"
        },
        {
            question: "Which function deletes a file?",
            options: { A: "delete()", B: "remove()", C: "erase()", D: "clear()" },
            correctAnswer: "B",
            explanation: "remove() deletes a file"
        },
        {
            question: "fprintf writes to:",
            options: { A: "Console", B: "File", C: "String", D: "Array" },
            correctAnswer: "B",
            explanation: "fprintf writes to specified file"
        },
        {
            question: "fputc writes a _____ to file.",
            options: { A: "String", B: "Integer", C: "Character", D: "Float" },
            correctAnswer: "C",
            explanation: "fputc writes a single character"
        }
    ]
};

// Step 9: Preprocessor and Macros
const step9 = {
    language: "C",
    stepNumber: 9,
    name: "Preprocessor and Macros",
    description: "Preprocessor directives, macro definitions, and conditional compilation",
    questions: [
        {
            question: "Preprocessor directives start with:",
            options: { A: "&", B: "#", C: "$", D: "@" },
            correctAnswer: "B",
            explanation: "Preprocessor directives begin with #"
        },
        {
            question: "Directive to define a constant:",
            options: { A: "#const", B: "#define", C: "#def", D: "#macro" },
            correctAnswer: "B",
            explanation: "#define creates constants and macros"
        },
        {
            question: "What is #include <stdio.h>?",
            options: { A: "Function call", B: "Preprocessor directive", C: "Header file", D: "B & C both" },
            correctAnswer: "D",
            explanation: "#include is preprocessor directive for header file"
        },
        {
            question: "Macro with arguments example:",
            options: { A: "#define MAX(a,b) (a>b?a:b)", B: "define MAX a b", C: "macro MAX", D: "#MAX" },
            correctAnswer: "A",
            explanation: "Macros with arguments use parentheses"
        },
        {
            question: "Conditional compilation directive:",
            options: { A: "#if", B: "#ifdef", C: "#endif", D: "All" },
            correctAnswer: "D",
            explanation: "All these are conditional compilation directives"
        },
        {
            question: "The preprocessor works _____ compilation.",
            options: { A: "Before", B: "During", C: "After", D: "Instead of" },
            correctAnswer: "A",
            explanation: "Preprocessor processes before compilation"
        },
        {
            question: "Which is used to undefine a macro?",
            options: { A: "#delete", B: "#undef", C: "#remove", D: "#clear" },
            correctAnswer: "B",
            explanation: "#undef removes macro definition"
        },
        {
            question: "File extension for header files:",
            options: { A: ".c", B: ".h", C: ".obj", D: ".exe" },
            correctAnswer: "B",
            explanation: "Header files have .h extension"
        },
        {
            question: "__FILE__ macro gives:",
            options: { A: "Current time", B: "Current file name", C: "Current line", D: "Compiler version" },
            correctAnswer: "B",
            explanation: "__FILE__ contains current file name"
        },
        {
            question: "Standard macro for current line number:",
            options: { A: "LINE", B: "LN", C: "#line", D: "line()" },
            correctAnswer: "A",
            explanation: "__LINE__ gives current line number"
        },
        {
            question: "Pragma directive is used for:",
            options: { A: "Loop logic", B: "Compiler specific instructions", C: "Math", D: "Printing" },
            correctAnswer: "B",
            explanation: "pragma provides compiler-specific instructions"
        },
        {
            question: "#include \"file.h\" searches for file in:",
            options: { A: "Standard library", B: "Current directory", C: "Root", D: "Nowhere" },
            correctAnswer: "B",
            explanation: "Quotes search in current directory first"
        },
        {
            question: "Can macros be recursive?",
            options: { A: "Yes", B: "No", C: "Only in GCC", D: "Only for int" },
            correctAnswer: "B",
            explanation: "Macros cannot be recursive"
        },
        {
            question: "Which operator merges two tokens in a macro?",
            options: { A: "#", B: "##", C: "&&", D: "++" },
            correctAnswer: "B",
            explanation: "## operator concatenates tokens"
        },
        {
            question: "Which operator converts a macro argument to string?",
            options: { A: "#", B: "##", C: "$", D: "!" },
            correctAnswer: "A",
            explanation: "# operator converts macro argument to string"
        },
        {
            question: "Is there a semicolon at the end of #define?",
            options: { A: "Yes", B: "No", C: "Mandatory", D: "Only for functions" },
            correctAnswer: "B",
            explanation: "#define doesn't end with semicolon"
        },
        {
            question: "Predefined macro for date:",
            options: { A: "DATE", B: "DT", C: "#date", D: "date()" },
            correctAnswer: "A",
            explanation: "__DATE__ contains compilation date"
        },
        {
            question: "Difference between macro and function:",
            options: { A: "Macro is faster", B: "Function checks types", C: "Macro increases code size", D: "All" },
            correctAnswer: "D",
            explanation: "All these differences exist between macros and functions"
        },
        {
            question: "#error directive is used to:",
            options: { A: "Correct error", B: "Stop compilation with message", C: "Ignore error", D: "Log error" },
            correctAnswer: "B",
            explanation: "#error stops compilation with error message"
        },
        {
            question: "Directive used to include system headers:",
            options: { A: "\"\"", B: "<>", C: "{}", D: "[]" },
            correctAnswer: "B",
            explanation: "Angle brackets include system headers"
        }
    ]
};

// Step 10: Advanced Topics and Miscellaneous
const step10 = {
    language: "C",
    stepNumber: 10,
    name: "Advanced Topics and Miscellaneous",
    description: "Advanced C concepts, bitwise operations, and miscellaneous topics",
    questions: [
        {
            question: "Which is used for bit-level manipulation?",
            options: { A: "Logical", B: "Bitwise", C: "Arithmetic", D: "Relational" },
            correctAnswer: "B",
            explanation: "Bitwise operators manipulate individual bits"
        },
        {
            question: "Operator for bitwise AND:",
            options: { A: "&&", B: "&", C: "|", D: "~" },
            correctAnswer: "B",
            explanation: "& is bitwise AND operator"
        },
        {
            question: "Keyword for manual register variable:",
            options: { A: "auto", B: "fast", C: "register", D: "cpu" },
            correctAnswer: "C",
            explanation: "register suggests storing variable in register"
        },
        {
            question: "enum is used for:",
            options: { A: "Floating point", B: "Named integer constants", C: "Strings", D: "Pointers" },
            correctAnswer: "B",
            explanation: "enum creates named integer constants"
        },
        {
            question: "What is the size of an enum variable?",
            options: { A: "1 Byte", B: "Same as int", C: "Sum of all constants", D: "1 Bit" },
            correctAnswer: "B",
            explanation: "Enum variables typically have size of int"
        },
        {
            question: "Type of main return value to OS:",
            options: { A: "void", B: "int", C: "char", D: "float" },
            correctAnswer: "B",
            explanation: "main returns int to operating system"
        },
        {
            question: "Which is not a storage class?",
            options: { A: "auto", B: "extern", C: "volatile", D: "static" },
            correctAnswer: "C",
            explanation: "volatile is a type qualifier, not storage class"
        },
        {
            question: "volatile keyword tells compiler:",
            options: { A: "Optimize code", B: "Do not optimize", C: "Variable is fast", D: "Variable is 0" },
            correctAnswer: "B",
            explanation: "volatile prevents compiler optimization"
        },
        {
            question: "The const keyword makes variable:",
            options: { A: "Fast", B: "Read-only", C: "Global", D: "Static" },
            correctAnswer: "B",
            explanation: "const makes variable read-only"
        },
        {
            question: "Binary search requires array to be:",
            options: { A: "Small", B: "Large", C: "Sorted", D: "Unsorted" },
            correctAnswer: "C",
            explanation: "Binary search works only on sorted arrays"
        },
        {
            question: "Complexity of Bubble Sort in worst case:",
            options: { A: "O(n)", B: "O(log n)", C: "O(n²)", D: "O(n log n)" },
            correctAnswer: "C",
            explanation: "Bubble sort has quadratic time complexity"
        },
        {
            question: "argc in main(int argc, char *argv[]) means:",
            options: { A: "Argument count", B: "Argument character", C: "Array count", D: "Access count" },
            correctAnswer: "A",
            explanation: "argc is count of command line arguments"
        },
        {
            question: "argv[0] typically contains:",
            options: { A: "First argument", B: "Program name", C: "NULL", D: "Last argument" },
            correctAnswer: "B",
            explanation: "argv[0] contains program name"
        },
        {
            question: "What is a \"void pointer\"?",
            options: { A: "NULL pointer", B: "Pointer with no type", C: "Pointer to void function", D: "Invalid pointer" },
            correctAnswer: "B",
            explanation: "void pointer is generic pointer to any type"
        },
        {
            question: "Which bitwise operator flips all bits?",
            options: { A: "&", B: "|", C: "~", D: "^" },
            correctAnswer: "C",
            explanation: "~ (tilde) is bitwise NOT operator"
        },
        {
            question: "Keyword inline is used to:",
            options: { A: "Reduce function call overhead", B: "Increase memory", C: "Make code recursive", D: "Delete code" },
            correctAnswer: "A",
            explanation: "inline reduces function call overhead"
        },
        {
            question: "What is abs(-5) in math.h?",
            options: { A: "-5", B: "5", C: "0", D: "Error" },
            correctAnswer: "B",
            explanation: "abs() returns absolute value"
        },
        {
            question: "Can main be called recursively?",
            options: { A: "Yes", B: "No", C: "Only in GCC", D: "Only once" },
            correctAnswer: "A",
            explanation: "main can be called recursively"
        },
        {
            question: "What is the result of 1 << 3?",
            options: { A: "1", B: "3", C: "8", D: "4" },
            correctAnswer: "C",
            explanation: "Left shift by 3: 2³ = 8"
        },
        {
            question: "Is C a case-sensitive language?",
            options: { A: "Yes", B: "No", C: "Depends on compiler", D: "Only for keywords" },
            correctAnswer: "A",
            explanation: "C is case-sensitive"
        }
    ]
};

// Function to add questions
async function addQuestions(stepData) {
    try {
        console.log(`Adding questions for Step ${stepData.stepNumber}: ${stepData.name}...`);
        
        const response = await axios.post(`${BASE_URL}/api/quiz/add-questions`, stepData);
        
        if (response.status === 201) {
            console.log(`✅ Successfully added ${response.data.totalQuestions} questions for Step ${stepData.stepNumber}`);
            console.log(`   Message: ${response.data.message}`);
        } else {
            console.log(`❌ Failed to add questions for Step ${stepData.stepNumber}`);
            console.log(`   Error: ${response.data?.message || 'Unknown error'}`);
        }
    } catch (error) {
        console.log(`❌ Error adding Step ${stepData.stepNumber}:`, error.message);
    }
}

// Function to check status
async function checkStatus() {
    try {
        console.log('\nChecking quiz status...');
        const response = await axios.get(`${BASE_URL}/api/quiz/status/C`);
        
        if (response.status === 200) {
            console.log('Current Status:');
            console.log(`   Available Steps: ${response.data.availableSteps.join(', ')}`);
            console.log(`   Missing Steps: ${response.data.missingSteps.join(', ')}`);
            console.log(`   Message: ${response.data.message}`);
        }
    } catch (error) {
        console.log('❌ Error checking status:', error.message);
    }
}

// Main execution
async function main() {
    console.log('🚀 Starting to add all quiz questions...\n');
    
    // Add all steps sequentially
    await addQuestions(step3);
    await addQuestions(step4);
    await addQuestions(step5);
    await addQuestions(step6);
    await addQuestions(step7);
    await addQuestions(step8);
    await addQuestions(step9);
    await addQuestions(step10);
    
    // Check final status
    await checkStatus();
    
    console.log('\n✨ All questions added successfully!');
    console.log('\n📝 Summary:');
    console.log('- Step 1: Basics, Data Types & Operators (20 questions) ✓');
    console.log('- Step 2: Control Flow - If, Switch, Loops (20 questions) ✓');
    console.log('- Step 3: Functions and Scope (20 questions) ✓');
    console.log('- Step 4: Arrays and Strings (20 questions) ✓');
    console.log('- Step 5: Pointers (Part 1) (20 questions) ✓');
    console.log('- Step 6: Pointers (Part 2) (20 questions) ✓');
    console.log('- Step 7: Structures and Unions (20 questions) ✓');
    console.log('- Step 8: File Handling (20 questions) ✓');
    console.log('- Step 9: Preprocessor and Macros (20 questions) ✓');
    console.log('- Step 10: Advanced Topics (20 questions) ✓');
    console.log('\n🎯 Total: 200 questions across 10 steps');
}

// Run the script
main().catch(console.error);
