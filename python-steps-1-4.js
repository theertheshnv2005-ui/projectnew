// Python Quiz Questions - All 10 Steps
const axios = require('axios');

const API_BASE = 'http://localhost:3005';

// Step 1: Python Basics & Variables
const pythonStep1 = {
    language: "Python",
    stepNumber: 1,
    name: "Python Basics & Variables",
    description: "Python fundamentals, variables, data types, and basic syntax",
    questions: [
        {
            question: "Who created the Python programming language?",
            options: { A: "Bjarne Stroustrup", B: "Guido van Rossum", C: "James Gosling", D: "Dennis Ritchie" },
            correctAnswer: "B",
            explanation: "Guido van Rossum created Python in 1991"
        },
        {
            question: "Which of the following is the correct extension of a Python file?",
            options: { A: ".python", B: ".pl", C: ".py", D: ".p" },
            correctAnswer: "C",
            explanation: "Python files use the .py extension"
        },
        {
            question: "Is Python case-sensitive when dealing with identifiers?",
            options: { A: "Yes", B: "No", C: "Depends on the OS", D: "Only for functions" },
            correctAnswer: "A",
            explanation: "Python is case-sensitive for all identifiers"
        },
        {
            question: "Which of the following is an invalid variable name?",
            options: { A: "_my_var", B: "my_var2", C: "2my_var", D: "myVar" },
            correctAnswer: "C",
            explanation: "Variable names cannot start with numbers"
        },
        {
            question: "What is the output of print(type(5.0))?",
            options: { A: "<class 'int'>", B: "<class 'float'>", C: "<class 'double'>", D: "<class 'number'>" },
            correctAnswer: "B",
            explanation: "5.0 is a float in Python"
        },
        {
            question: "Which keyword is used to create a function in Python?",
            options: { A: "function", B: "void", C: "def", D: "create" },
            correctAnswer: "C",
            explanation: "def keyword is used to define functions"
        },
        {
            question: "How do you insert comments in Python code?",
            options: { A: "//", B: "/* */", C: "#", D: "--" },
            correctAnswer: "C",
            explanation: "# is used for single-line comments in Python"
        },
        {
            question: "What is the correct way to create a variable x with the value 5?",
            options: { A: "int x = 5", B: "x = 5", C: "x := 5", D: "var x = 5" },
            correctAnswer: "B",
            explanation: "Python uses dynamic typing: x = 5"
        },
        {
            question: "Which of the following is used to take input from the user?",
            options: { A: "read()", B: "get()", C: "input()", D: "scan()" },
            correctAnswer: "C",
            explanation: "input() function is used to get user input"
        },
        {
            question: "What is the result of 3 ** 2?",
            options: { A: "6", B: "9", C: "27", D: "5" },
            correctAnswer: "B",
            explanation: "** is exponentiation operator, 3**2 = 9"
        },
        {
            question: "Which of these is NOT a core data type in Python?",
            options: { A: "List", B: "Dictionary", C: "Class", D: "Tuple" },
            correctAnswer: "C",
            explanation: "Class is a structure/template, not a core data type"
        },
        {
            question: "What does print(10 // 3) output?",
            options: { A: "3.33", B: "3", C: "4", D: "1" },
            correctAnswer: "B",
            explanation: "// is floor division operator"
        },
        {
            question: "Python is an _____ language.",
            options: { A: "Compiled", B: "Interpreted", C: "Low-level", D: "Assembly" },
            correctAnswer: "B",
            explanation: "Python is an interpreted language"
        },
        {
            question: "Which function is used to get the length of a string/list?",
            options: { A: "length()", B: "size()", C: "len()", D: "count()" },
            correctAnswer: "C",
            explanation: "len() function returns the length"
        },
        {
            question: "What is the maximum possible length of an identifier in Python?",
            options: { A: "31 characters", B: "63 characters", C: "79 characters", D: "None of these" },
            correctAnswer: "D",
            explanation: "Python identifiers can be of any length"
        },
        {
            question: "Which of the following is used to define a block of code in Python?",
            options: { A: "Curly braces", B: "Parentheses", C: "Indentation", D: "Quotation marks" },
            correctAnswer: "C",
            explanation: "Python uses indentation to define code blocks"
        },
        {
            question: "What is the output of bool(0)?",
            options: { A: "True", B: "False", C: "None", D: "Error" },
            correctAnswer: "B",
            explanation: "0 is falsy in Python, so bool(0) = False"
        },
        {
            question: "Which operator is used for matrix multiplication in Python 3.5+?",
            options: { A: "*", B: "**", C: "@", D: "%" },
            correctAnswer: "C",
            explanation: "@ operator is used for matrix multiplication"
        },
        {
            question: "x = '10', y = int(x). What is the type of y?",
            options: { A: "String", B: "Float", C: "Integer", D: "List" },
            correctAnswer: "C",
            explanation: "int() converts string to integer"
        },
        {
            question: "What is the purpose of pass in Python?",
            options: { A: "To skip an iteration", B: "A null statement that does nothing", C: "To exit a loop", D: "To return a value" },
            correctAnswer: "B",
            explanation: "pass is a null statement used as placeholder"
        }
    ]
};

// Step 2: Operators & Control Flow
const pythonStep2 = {
    language: "Python",
    stepNumber: 2,
    name: "Operators & Control Flow",
    description: "Python operators, conditional statements, loops, and control flow mechanisms",
    questions: [
        {
            question: "Which operator is used for 'Logical AND'?",
            options: { A: "&&", B: "&", C: "and", D: "Both A & C" },
            correctAnswer: "C",
            explanation: "Python uses 'and' for logical AND"
        },
        {
            question: "What is the result of 10 % 3?",
            options: { A: "3", B: "1", C: "0", D: "0.33" },
            correctAnswer: "B",
            explanation: "% is modulus operator, 10 % 3 = 1"
        },
        {
            question: "The elif keyword is short for:",
            options: { A: "else if", B: "each if", C: "every if", D: "error if" },
            correctAnswer: "A",
            explanation: "elif stands for 'else if'"
        },
        {
            question: "Which loop is used to iterate over a sequence (list, tuple, string)?",
            options: { A: "while", B: "do-while", C: "for", D: "foreach" },
            correctAnswer: "C",
            explanation: "for loop is used to iterate over sequences"
        },
        {
            question: "How do you write 'not equal' in Python?",
            options: { A: "<>", B: "!=", C: "==", D: "not=" },
            correctAnswer: "B",
            explanation: "!= is the not equal operator"
        },
        {
            question: "What is the output of range(5) in Python 3?",
            options: { A: "[0, 1, 2, 3, 4]", B: "range(0, 5)", C: "[1, 2, 3, 4, 5]", D: "5" },
            correctAnswer: "B",
            explanation: "range(5) returns a range object in Python 3"
        },
        {
            question: "Which statement is used to stop a loop?",
            options: { A: "stop", B: "exit", C: "break", D: "return" },
            correctAnswer: "C",
            explanation: "break statement exits the loop"
        },
        {
            question: "What does continue do?",
            options: { A: "Stops the loop", B: "Skips the current iteration", C: "Restarts the loop", D: "Exits the program" },
            correctAnswer: "B",
            explanation: "continue skips the current iteration"
        },
        {
            question: "if x is y: checks for:",
            options: { A: "Value equality", B: "Identity (memory address)", C: "Logical truth", D: "Data type" },
            correctAnswer: "B",
            explanation: "is operator checks for object identity"
        },
        {
            question: "The else block in a for loop executes when:",
            options: { A: "The loop breaks", B: "The loop finishes normally", C: "There is an error", D: "Always" },
            correctAnswer: "B",
            explanation: "else block executes when loop completes without break"
        },
        {
            question: "What is the value of True + True?",
            options: { A: "1", B: "2", C: "True", D: "Error" },
            correctAnswer: "B",
            explanation: "True is 1, False is 0, so True + True = 2"
        },
        {
            question: "Which operator has the highest precedence?",
            options: { A: "+", B: "*", C: "**", D: "()" },
            correctAnswer: "D",
            explanation: "Parentheses have highest precedence"
        },
        {
            question: "x = 5; x += 3. What is x?",
            options: { A: "5", B: "3", C: "8", D: "15" },
            correctAnswer: "C",
            explanation: "+= is addition assignment, 5 + 3 = 8"
        },
        {
            question: "Which of the following is a membership operator?",
            options: { A: "is", B: "in", C: "with", D: "of" },
            correctAnswer: "B",
            explanation: "in is the membership operator"
        },
        {
            question: "What is the output of not(True and False)?",
            options: { A: "True", B: "False", C: "None", D: "0" },
            correctAnswer: "A",
            explanation: "True and False = False, not False = True"
        },
        {
            question: "How do you represent a multi-line string?",
            options: { A: "\" \"", B: "' '", C: "\"\"\" \"\"\"", D: "/ /" },
            correctAnswer: "C",
            explanation: "Triple quotes are used for multi-line strings"
        },
        {
            question: "What is the output of print(2 < 3 < 4)?",
            options: { A: "True", B: "False", C: "Error", D: "4" },
            correctAnswer: "A",
            explanation: "Chained comparison works in Python: 2<3<4 = True"
        },
        {
            question: "Which function generates a sequence of numbers?",
            options: { A: "sequence()", B: "numbers()", C: "range()", D: "list()" },
            correctAnswer: "C",
            explanation: "range() generates number sequences"
        },
        {
            question: "while loops are _____ controlled.",
            options: { A: "Entry", B: "Exit", C: "Logical", D: "Random" },
            correctAnswer: "A",
            explanation: "while loops are entry-controlled"
        },
        {
            question: "Which is the ternary operator equivalent in Python?",
            options: { A: "x ? y : z", B: "x if y else z", C: "if x then y else z", D: "y if x else z" },
            correctAnswer: "D",
            explanation: "Python ternary: value_if_true if condition else value_if_false"
        }
    ]
};

// Step 3: Data Structures (Lists & Tuples)
const pythonStep3 = {
    language: "Python",
    stepNumber: 3,
    name: "Data Structures (Lists & Tuples)",
    description: "Python lists, tuples, and their operations and methods",
    questions: [
        {
            question: "Which of the following is mutable?",
            options: { A: "Tuple", B: "String", C: "List", D: "Integer" },
            correctAnswer: "C",
            explanation: "Lists are mutable, tuples and strings are immutable"
        },
        {
            question: "How do you add an element to the end of a list?",
            options: { A: "add()", B: "append()", C: "insert()", D: "push()" },
            correctAnswer: "B",
            explanation: "append() adds element to end of list"
        },
        {
            question: "What is the index of the first element?",
            options: { A: "1", B: "0", C: "-1", D: "User defined" },
            correctAnswer: "B",
            explanation: "Python uses 0-based indexing"
        },
        {
            question: "my_list[1:4] will return elements from index:",
            options: { A: "1 to 4", B: "1 to 3", C: "0 to 4", D: "2 to 4" },
            correctAnswer: "B",
            explanation: "Slicing is exclusive of end index: [1:4] = indices 1,2,3"
        },
        {
            question: "How do you define a tuple?",
            options: { A: "[]", B: "{}", C: "()", D: "<>" },
            correctAnswer: "C",
            explanation: "Parentheses are used to define tuples"
        },
        {
            question: "What is the output of [1, 2] * 2?",
            options: { A: "[2, 4]", B: "[1, 2, 1, 2]", C: "[1, 2, 2, 4]", D: "Error" },
            correctAnswer: "B",
            explanation: "* operator repeats the list"
        },
        {
            question: "Which method removes the last element of a list?",
            options: { A: "remove()", B: "delete()", C: "pop()", D: "clear()" },
            correctAnswer: "C",
            explanation: "pop() removes and returns last element"
        },
        {
            question: "Can a list contain different data types?",
            options: { A: "Yes", B: "No", C: "Only in Python 2", D: "Only if declared" },
            correctAnswer: "A",
            explanation: "Python lists can contain mixed data types"
        },
        {
            question: "How do you reverse a list L?",
            options: { A: "L.reverse()", B: "L[::-1]", C: "reversed(L)", D: "All of these" },
            correctAnswer: "D",
            explanation: "All three methods can reverse a list"
        },
        {
            question: "What is the difference between append() and extend()?",
            options: { A: "No difference", B: "append adds an item, extend adds a sequence", C: "extend is faster", D: "append is for tuples" },
            correctAnswer: "B",
            explanation: "append adds single item, extend adds all items from sequence"
        },
        {
            question: "t = (1,). What is the type of t?",
            options: { A: "Integer", B: "List", C: "Tuple", D: "Error" },
            correctAnswer: "C",
            explanation: "Comma after 1 makes it a tuple with one element"
        },
        {
            question: "Which function counts occurrences of an item in a list?",
            options: { A: "count()", B: "len()", C: "total()", D: "find()" },
            correctAnswer: "A",
            explanation: "count() returns number of occurrences"
        },
        {
            question: "How do you find the index of an element in a list?",
            options: { A: "find()", B: "search()", C: "index()", D: "locate()" },
            correctAnswer: "C",
            explanation: "index() returns first occurrence index"
        },
        {
            question: "L = [1, 2, 3]. What is L[-1]?",
            options: { A: "1", B: "3", C: "Error", D: "None" },
            correctAnswer: "B",
            explanation: "Negative index -1 refers to last element"
        },
        {
            question: "Which method sorts a list in place?",
            options: { A: "sorted()", B: "sort()", C: "arrange()", D: "order()" },
            correctAnswer: "B",
            explanation: "sort() sorts list in place, sorted() returns new sorted list"
        },
        {
            question: "Can you change an element in a tuple after creation?",
            options: { A: "Yes", B: "No", C: "Only if it's a list inside", D: "Only with update()" },
            correctAnswer: "B",
            explanation: "Tuples are immutable"
        },
        {
            question: "What is the output of len([1, [2, 3], 4])?",
            options: { A: "4", B: "3", C: "2", D: "5" },
            correctAnswer: "B",
            explanation: "List has 3 elements: 1, [2,3], and 4"
        },
        {
            question: "L = [1, 5, 8]. L.insert(1, 10). What is L?",
            options: { A: "[10, 1, 5, 8]", B: "[1, 10, 5, 8]", C: "[1, 5, 10, 8]", D: "[1, 5, 8, 10]" },
            correctAnswer: "B",
            explanation: "insert(index, element) inserts at specified position"
        },
        {
            question: "How do you delete a list entirely?",
            options: { A: "delete L", B: "del L", C: "remove L", D: "clear L" },
            correctAnswer: "B",
            explanation: "del L deletes the entire list object"
        },
        {
            question: "List comprehensions are used for:",
            options: { A: "Creating lists concisely", B: "Deleting lists", C: "Sorting tuples", D: "Printing lists" },
            correctAnswer: "A",
            explanation: "List comprehensions provide concise way to create lists"
        }
    ]
};

// Step 4: Dictionaries & Sets
const pythonStep4 = {
    language: "Python",
    stepNumber: 4,
    name: "Dictionaries & Sets",
    description: "Python dictionaries, sets, and their operations and methods",
    questions: [
        {
            question: "Which of the following represents a Dictionary?",
            options: { A: "[]", B: "()", C: "{}", D: "set()" },
            correctAnswer: "C",
            explanation: "Curly braces {} create dictionaries (or sets with values only)"
        },
        {
            question: "Dictionary keys must be:",
            options: { A: "Mutable", B: "Immutable", C: "Integers only", D: "Strings only" },
            correctAnswer: "B",
            explanation: "Dictionary keys must be immutable (hashable)"
        },
        {
            question: "How do you access the value for key 'name' in d?",
            options: { A: "d('name')", B: "d['name']", C: "d.name", D: "d{'name'}" },
            correctAnswer: "B",
            explanation: "Square brackets are used to access dictionary values"
        },
        {
            question: "Which method returns all keys in a dictionary?",
            options: { A: "all_keys()", B: "get_keys()", C: "keys()", D: "list()" },
            correctAnswer: "C",
            explanation: "keys() method returns dictionary keys"
        },
        {
            question: "How do you add a new key-value pair to a dictionary?",
            options: { A: "d.add('k', 'v')", B: "d['k'] = 'v'", C: "d.update('k', 'v')", D: "d.append('k', 'v')" },
            correctAnswer: "B",
            explanation: "Assignment syntax adds new key-value pairs"
        },
        {
            question: "A Set is a collection that is:",
            options: { A: "Ordered and indexed", B: "Unordered and unindexed", C: "Ordered and unindexed", D: "Mutable and indexed" },
            correctAnswer: "B",
            explanation: "Sets are unordered and unindexed collections"
        },
        {
            question: "Do Sets allow duplicate elements?",
            options: { A: "Yes", B: "No", C: "Only if they are strings", D: "Only in Python 2" },
            correctAnswer: "B",
            explanation: "Sets automatically remove duplicates"
        },
        {
            question: "How do you create an empty set?",
            options: { A: "{}", B: "set()", C: "[]", D: "empty_set()" },
            correctAnswer: "B",
            explanation: "{} creates empty dictionary, set() creates empty set"
        },
        {
            question: "Which method adds an element to a set?",
            options: { A: "append()", B: "add()", C: "insert()", D: "push()" },
            correctAnswer: "B",
            explanation: "add() method adds element to set"
        },
        {
            question: "What is the output of {1, 2, 2, 3}?",
            options: { A: "{1, 2, 2, 3}", B: "{1, 2, 3}", C: "[1, 2, 3]", D: "Error" },
            correctAnswer: "B",
            explanation: "Sets remove duplicate elements"
        },
        {
            question: "Which operation finds common elements between two sets?",
            options: { A: "union()", B: "intersection()", C: "difference()", D: "symmetric_difference()" },
            correctAnswer: "B",
            explanation: "intersection() finds common elements"
        },
        {
            question: "Which method removes an item from a dictionary?",
            options: { A: "remove()", B: "pop()", C: "delete()", D: "discard()" },
            correctAnswer: "B",
            explanation: "pop() removes and returns item with specified key"
        },
        {
            question: "d.get('age', 25) will return 25 if:",
            options: { A: "'age' exists", B: "'age' does not exist", C: "Always", D: "If value is 0" },
            correctAnswer: "B",
            explanation: "get() returns default value if key not found"
        },
        {
            question: "Can a dictionary have duplicate keys?",
            options: { A: "Yes", B: "No", C: "Keys are updated to the last value", D: "Both B & C" },
            correctAnswer: "D",
            explanation: "Duplicate keys not allowed, last value overwrites previous"
        },
        {
            question: "Which of these is a valid set?",
            options: { A: "{1, [2, 3]}", B: "{1, (2, 3)}", C: "{1, {2:3}}", D: "{1, {2, 3}}" },
            correctAnswer: "B",
            explanation: "Set elements must be hashable/immutable"
        },
        {
            question: "How do you join two sets?",
            options: { A: "add()", B: "update()", C: "union()", D: "Both B & C" },
            correctAnswer: "D",
            explanation: "Both update() and union() can join sets"
        },
        {
            question: "What does pop() do on a set?",
            options: { A: "Removes the last item", B: "Removes a random item", C: "Removes the first item", D: "Error" },
            correctAnswer: "B",
            explanation: "pop() removes and returns arbitrary element from set"
        },
        {
            question: "d = {'a': 1, 'b': 2}. What is len(d)?",
            options: { A: "4", B: "2", C: "1", D: "Error" },
            correctAnswer: "B",
            explanation: "Dictionary has 2 key-value pairs"
        },
        {
            question: "items() method in dictionary returns:",
            options: { A: "Keys only", B: "Values only", C: "List of key-value tuples", D: "Number of items" },
            correctAnswer: "C",
            explanation: "items() returns view of key-value pairs"
        },
        {
            question: "To remove all items from a dictionary:",
            options: { A: "del d", B: "d.clear()", C: "d.remove_all()", D: "d.empty()" },
            correctAnswer: "B",
            explanation: "clear() removes all items from dictionary"
        }
    ]
};

// Steps 5-10 will be added in separate file to keep this manageable
module.exports = {
    pythonStep1,
    pythonStep2,
    pythonStep3,
    pythonStep4
};
