// Python Steps 5-10 Questions

// Step 5: Functions & Modules
const pythonStep5 = {
    language: "Python",
    stepNumber: 5,
    name: "Functions & Modules",
    description: "Python functions, modules, lambda expressions, and code organization",
    questions: [
        {
            question: "What is the output of a function that doesn't have a return statement?",
            options: { A: "0", B: "None", C: "False", D: "Error" },
            correctAnswer: "B",
            explanation: "Functions without return return None by default"
        },
        {
            question: "How do you call a function my_func?",
            options: { A: "call my_func()", B: "my_func()", C: "run my_func()", D: "def my_func()" },
            correctAnswer: "B",
            explanation: "Functions are called with parentheses"
        },
        {
            question: "What is *args used for in function definitions?",
            options: { A: "Keyword arguments", B: "Variable number of positional arguments", C: "Required arguments", D: "Default arguments" },
            correctAnswer: "B",
            explanation: "*args allows variable number of positional arguments"
        },
        {
            question: "What is **kwargs used for?",
            options: { A: "List arguments", B: "Variable number of keyword arguments", C: "Pointers", D: "Constant arguments" },
            correctAnswer: "B",
            explanation: "**kwargs allows variable number of keyword arguments"
        },
        {
            question: "A function defined inside another function is called:",
            options: { A: "Recursive", B: "Inner/Nested function", C: "Module", D: "Method" },
            correctAnswer: "B",
            explanation: "Functions inside other functions are nested functions"
        },
        {
            question: "Which keyword is used to access a global variable inside a function?",
            options: { A: "global", B: "extern", C: "outer", D: "self" },
            correctAnswer: "A",
            explanation: "global keyword declares variable as global"
        },
        {
            question: "lambda functions are also known as:",
            options: { A: "Small functions", B: "Anonymous functions", C: "Inline functions", D: "Dynamic functions" },
            correctAnswer: "B",
            explanation: "Lambda functions are anonymous functions"
        },
        {
            question: "How do you import a module math?",
            options: { A: "include math", B: "import math", C: "using math", D: "require math" },
            correctAnswer: "B",
            explanation: "import statement is used to import modules"
        },
        {
            question: "from math import sqrt allows you to use:",
            options: { A: "math.sqrt()", B: "sqrt()", C: "math[sqrt]", D: "All of these" },
            correctAnswer: "B",
            explanation: "from...import allows direct use of imported function"
        },
        {
            question: "What is __name__ == '__main__' used for?",
            options: { A: "To check if a script is run directly", B: "To name the function", C: "To import main", D: "To find the file path" },
            correctAnswer: "A",
            explanation: "__name__ == '__main__' checks if script is executed directly"
        },
        {
            question: "Where does Python look for modules?",
            options: { A: "Current directory", B: "PYTHONPATH", C: "Standard libraries", D: "All of these" },
            correctAnswer: "D",
            explanation: "Python searches multiple locations for modules"
        },
        {
            question: "Which function is used to see all functions in a module?",
            options: { A: "help()", B: "dir()", C: "list()", D: "show()" },
            correctAnswer: "B",
            explanation: "dir() returns list of names in module"
        },
        {
            question: "What is a 'docstring'?",
            options: { A: "A string used for documentation", B: "A string of code", C: "A data type", D: "A variable name" },
            correctAnswer: "A",
            explanation: "Docstrings provide documentation for functions/classes"
        },
        {
            question: "Default arguments in a function are evaluated:",
            options: { A: "Every time it's called", B: "Once at definition time", C: "Never", D: "Only if missing" },
            correctAnswer: "B",
            explanation: "Default arguments are evaluated at function definition"
        },
        {
            question: "Can a function return multiple values?",
            options: { A: "No", B: "Yes, as a tuple", C: "Only in Python 2", D: "Only using yield" },
            correctAnswer: "B",
            explanation: "Functions can return multiple values as tuples"
        },
        {
            question: "What is recursion?",
            options: { A: "A loop", B: "A function calling itself", C: "An error", D: "Memory management" },
            correctAnswer: "B",
            explanation: "Recursion is when a function calls itself"
        },
        {
            question: "Which keyword is used to create a generator?",
            options: { A: "return", B: "yield", C: "produce", D: "gen" },
            correctAnswer: "B",
            explanation: "yield creates generator functions"
        },
        {
            question: "Function parameters are passed by:",
            options: { A: "Value", B: "Reference", C: "Assignment (Object Reference)", D: "Name" },
            correctAnswer: "C",
            explanation: "Python uses pass-by-assignment (object reference)"
        },
        {
            question: "What does map(func, list) do?",
            options: { A: "Sorts the list", B: "Filters the list", C: "Applies func to every item in the list", D: "Deletes the list" },
            correctAnswer: "C",
            explanation: "map() applies function to all items in iterable"
        },
        {
            question: "Which is the correct lambda syntax for squaring a number?",
            options: { A: "lambda x: x*x", B: "lambda x -> x*x", C: "x: x*x", D: "def x: x*x" },
            correctAnswer: "A",
            explanation: "Lambda syntax: lambda arguments: expression"
        }
    ]
};

// Step 6: Object-Oriented Programming (OOP)
const pythonStep6 = {
    language: "Python",
    stepNumber: 6,
    name: "Object-Oriented Programming (OOP)",
    description: "Python classes, objects, inheritance, polymorphism, and OOP concepts",
    questions: [
        {
            question: "Which keyword is used to create a class?",
            options: { A: "object", B: "struct", C: "class", D: "def" },
            correctAnswer: "C",
            explanation: "class keyword is used to define classes"
        },
        {
            question: "What is self in a class method?",
            options: { A: "A reserved keyword", B: "Refers to the current instance of the class", C: "Refers to the parent class", D: "A pointer to memory" },
            correctAnswer: "B",
            explanation: "self refers to the current instance"
        },
        {
            question: "Which method is the constructor in Python?",
            options: { A: "__init__()", B: "constructor()", C: "main()", D: "__new__()" },
            correctAnswer: "A",
            explanation: "__init__ is the constructor method"
        },
        {
            question: "How do you inherit class B from class A?",
            options: { A: "class B(A):", B: "class B inherit A:", C: "class B extends A:", D: "class B:A" },
            correctAnswer: "A",
            explanation: "Python inheritance: class Child(Parent):"
        },
        {
            question: "Which function is used to check if an object is an instance of a class?",
            options: { A: "type()", B: "isinstance()", C: "is()", D: "check()" },
            correctAnswer: "B",
            explanation: "isinstance() checks object type"
        },
        {
            question: "What is 'Method Overriding'?",
            options: { A: "Two methods with same name in same class", B: "Redefining a parent method in a child class", C: "Calling a method multiple times", D: "Deleting a method" },
            correctAnswer: "B",
            explanation: "Overriding redefines parent method in child class"
        },
        {
            question: "Which keyword is used to call the parent class method?",
            options: { A: "parent", B: "base", C: "super()", D: "upper" },
            correctAnswer: "C",
            explanation: "super() calls parent class methods"
        },
        {
            question: "Private attributes in Python usually start with:",
            options: { A: "__ (double underscore)", B: "#", C: "@", D: "*" },
            correctAnswer: "A",
            explanation: "Double underscore indicates private attributes"
        },
        {
            question: "What is Polymorphism?",
            options: { A: "Data hiding", B: "Multiple forms of a method/object", C: "Inheriting from multiple classes", D: "Deleting objects" },
            correctAnswer: "B",
            explanation: "Polymorphism allows multiple forms of methods"
        },
        {
            question: "Multiple inheritance is:",
            options: { A: "Not supported in Python", B: "Inheriting from more than one parent class", C: "Inheriting multiple times", D: "A bug" },
            correctAnswer: "B",
            explanation: "Python supports multiple inheritance"
        },
        {
            question: "What is an 'instance'?",
            options: { A: "A class blueprint", B: "A specific object created from a class", C: "A method", D: "A variable" },
            correctAnswer: "B",
            explanation: "Instance is an object created from class"
        },
        {
            question: "__str__() method is used for:",
            options: { A: "Converting to string", B: "Object's string representation", C: "Concatenation", D: "Sorting" },
            correctAnswer: "B",
            explanation: "__str__() returns string representation of object"
        },
        {
            question: "Which of the following is a 'Dunder' method?",
            options: { A: "init", B: "add", C: "self", D: "class" },
            correctAnswer: "B",
            explanation: "Dunder methods have double underscores like __add__"
        },
        {
            question: "What is Encapsulation?",
            options: { A: "Restricting access to data", B: "Reusing code", C: "Overloading methods", D: "Formatting strings" },
            correctAnswer: "A",
            explanation: "Encapsulation bundles data and methods"
        },
        {
            question: "Class variables are shared by:",
            options: { A: "No one", B: "All instances of the class", C: "Only the parent class", D: "Only the first instance" },
            correctAnswer: "B",
            explanation: "Class variables are shared by all instances"
        },
        {
            question: "How do you create an object obj of class MyClass?",
            options: { A: "obj = new MyClass()", B: "obj = MyClass()", C: "obj = MyClass.create()", D: "MyClass obj = MyClass()" },
            correctAnswer: "B",
            explanation: "Objects are created by calling class name"
        },
        {
            question: "What is MRO?",
            options: { A: "Method Registration Office", B: "Method Resolution Order", C: "Memory Reset Option", D: "Main Run Object" },
            correctAnswer: "B",
            explanation: "MRO determines method lookup order in inheritance"
        },
        {
            question: "Which decorator is used to define a class method?",
            options: { A: "@staticmethod", B: "@classmethod", C: "@property", D: "@init" },
            correctAnswer: "B",
            explanation: "@classmethod defines class methods"
        },
        {
            question: "What does @property do?",
            options: { A: "Makes a method behave like an attribute", B: "Protects the method", C: "Deletes the attribute", D: "Speeds up the class" },
            correctAnswer: "A",
            explanation: "@property allows method access like attribute"
        },
        {
            question: "Python supports Abstract Base Classes via which module?",
            options: { A: "math", B: "abc", C: "sys", D: "oop" },
            correctAnswer: "B",
            explanation: "abc module provides Abstract Base Classes"
        }
    ]
};

// Step 7: Exceptions & File Handling
const pythonStep7 = {
    language: "Python",
    stepNumber: 7,
    name: "Exceptions & File Handling",
    description: "Python exception handling, file operations, and error management",
    questions: [
        {
            question: "Which block handles errors in Python?",
            options: { A: "try-catch", B: "try-except", C: "if-error", D: "handle-except" },
            correctAnswer: "B",
            explanation: "Python uses try-except for error handling"
        },
        {
            question: "The finally block executes:",
            options: { A: "Only if an error occurs", B: "Only if no error occurs", C: "Always", D: "Never" },
            correctAnswer: "C",
            explanation: "finally block always executes"
        },
        {
            question: "How do you raise a custom exception?",
            options: { A: "throw Exception", B: "raise Exception", C: "error Exception", D: "catch Exception" },
            correctAnswer: "B",
            explanation: "raise keyword is used to raise exceptions"
        },
        {
            question: "Which block runs if no exception occurs?",
            options: { A: "else", B: "then", C: "finally", D: "except" },
            correctAnswer: "A",
            explanation: "else block runs if no exception in try"
        },
        {
            question: "Function used to open a file:",
            options: { A: "file_open()", B: "open()", C: "read()", D: "start()" },
            correctAnswer: "B",
            explanation: "open() function opens files"
        },
        {
            question: "What does mode 'a' do in open()?",
            options: { A: "Always open", B: "Append to file", C: "Access file", D: "Abort operation" },
            correctAnswer: "B",
            explanation: "'a' mode opens file for appending"
        },
        {
            question: "Which method is used to read all lines into a list?",
            options: { A: "read()", B: "readline()", C: "readlines()", D: "list_read()" },
            correctAnswer: "C",
            explanation: "readlines() returns list of all lines"
        },
        {
            question: "What is the purpose of the with statement in file handling?",
            options: { A: "To speed up reading", B: "To automatically close the file", C: "To read multiple files", D: "To encrypt the file" },
            correctAnswer: "B",
            explanation: "with statement automatically closes files"
        },
        {
            question: "f.write() takes which data type?",
            options: { A: "Integer", B: "List", C: "String", D: "Dictionary" },
            correctAnswer: "C",
            explanation: "write() method requires string input"
        },
        {
            question: "Standard error for 'index out of range':",
            options: { A: "ValueError", B: "IndexError", C: "KeyError", D: "TypeError" },
            correctAnswer: "B",
            explanation: "IndexError for invalid index access"
        },
        {
            question: "Standard error for 'key not found in dictionary':",
            options: { A: "IndexError", B: "KeyError", C: "NameError", D: "LookupError" },
            correctAnswer: "B",
            explanation: "KeyError for missing dictionary keys"
        },
        {
            question: "How do you close an open file f?",
            options: { A: "f.stop()", B: "f.close()", C: "close(f)", D: "del f" },
            correctAnswer: "B",
            explanation: "close() method closes the file"
        },
        {
            question: "Which method moves the file pointer to a specific position?",
            options: { A: "tell()", B: "move()", C: "seek()", D: "point()" },
            correctAnswer: "C",
            explanation: "seek() moves file pointer to position"
        },
        {
            question: "f.tell() returns:",
            options: { A: "File name", B: "Current position of file pointer", C: "Total characters", D: "File size" },
            correctAnswer: "B",
            explanation: "tell() returns current file pointer position"
        },
        {
            question: "Standard error for 'variable not defined':",
            options: { A: "TypeError", B: "NameError", C: "ValueError", D: "LogicError" },
            correctAnswer: "B",
            explanation: "NameError for undefined variables"
        },
        {
            question: "Mode 'rb' is used for:",
            options: { A: "Reading binary", B: "Reading basic", C: "Rewriting binary", D: "Real binary" },
            correctAnswer: "A",
            explanation: "'rb' mode reads binary files"
        },
        {
            question: "Which module is used for file/directory paths?",
            options: { A: "path", B: "os", C: "sys", D: "io" },
            correctAnswer: "B",
            explanation: "os module handles file paths"
        },
        {
            question: "AssertionError is raised by which keyword?",
            options: { A: "except", B: "try", C: "assert", D: "check" },
            correctAnswer: "C",
            explanation: "assert raises AssertionError if condition false"
        },
        {
            question: "Can you have multiple except blocks?",
            options: { A: "Yes", B: "No", C: "Only for same error types", D: "Only in Python 3" },
            correctAnswer: "A",
            explanation: "Multiple except blocks handle different exceptions"
        },
        {
            question: "f.flush() does what?",
            options: { A: "Deletes file", B: "Clears memory buffer to disk", C: "Closes file", D: "Reads file" },
            correctAnswer: "B",
            explanation: "flush() writes buffer to disk"
        }
    ]
};

// Step 8: Libraries (NumPy, Pandas, Matplotlib)
const pythonStep8 = {
    language: "Python",
    stepNumber: 8,
    name: "Libraries (NumPy, Pandas, Matplotlib)",
    description: "Python data science libraries: NumPy, Pandas, Matplotlib for data analysis and visualization",
    questions: [
        {
            question: "Which library is used for high-performance numerical arrays?",
            options: { A: "Pandas", B: "NumPy", C: "Math", D: "SciPy" },
            correctAnswer: "B",
            explanation: "NumPy provides high-performance numerical arrays"
        },
        {
            question: "What is the main object in NumPy?",
            options: { A: "list", B: "ndarray", C: "matrix", D: "series" },
            correctAnswer: "B",
            explanation: "ndarray is NumPy's main array object"
        },
        {
            question: "Library used for data manipulation and 'DataFrames'?",
            options: { A: "NumPy", B: "Pandas", C: "Matplotlib", D: "Requests" },
            correctAnswer: "B",
            explanation: "Pandas provides DataFrames for data manipulation"
        },
        {
            question: "How do you import Pandas?",
            options: { A: "import pandas as pd", B: "using pandas", C: "import pd", D: "include pandas" },
            correctAnswer: "A",
            explanation: "Standard convention: import pandas as pd"
        },
        {
            question: "Main library for 2D plotting?",
            options: { A: "NumPy", B: "Pandas", C: "Matplotlib", D: "Pyplot" },
            correctAnswer: "C",
            explanation: "Matplotlib is main plotting library"
        },
        {
            question: "In Pandas, a single column of a DataFrame is a:",
            options: { A: "List", B: "Series", C: "Array", D: "Row" },
            correctAnswer: "B",
            explanation: "Series is single column in Pandas DataFrame"
        },
        {
            question: "Which NumPy function creates an array of zeros?",
            options: { A: "zero()", B: "zeros()", C: "empty()", D: "nulls()" },
            correctAnswer: "B",
            explanation: "zeros() creates array of zeros"
        },
        {
            question: "In Pandas, df.head() shows:",
            options: { A: "Last 5 rows", B: "First 5 rows", C: "Column names", D: "Summary stats" },
            correctAnswer: "B",
            explanation: "head() displays first few rows (default 5)"
        },
        {
            question: "Which Matplotlib function is used to show the plot?",
            options: { A: "display()", B: "plot()", C: "show()", D: "draw()" },
            correctAnswer: "C",
            explanation: "show() displays the plot"
        },
        {
            question: "NumPy reshape() is used to:",
            options: { A: "Change array size", B: "Change array dimensions", C: "Delete array", D: "Sort array" },
            correctAnswer: "B",
            explanation: "reshape() changes array dimensions"
        },
        {
            question: "df.describe() in Pandas gives:",
            options: { A: "Data types", B: "Statistical summary", C: "First 10 rows", D: "Missing values" },
            correctAnswer: "B",
            explanation: "describe() provides statistical summary"
        },
        {
            question: "Which library is used for Machine Learning?",
            options: { A: "Scikit-learn", B: "Pandas", C: "Matplotlib", D: "Flask" },
            correctAnswer: "A",
            explanation: "Scikit-learn is main ML library"
        },
        {
            question: "In NumPy, axis=0 refers to:",
            options: { A: "Rows", B: "Columns", C: "Depth", D: "Diagonal" },
            correctAnswer: "A",
            explanation: "axis=0 operates along rows (downwards)"
        },
        {
            question: "How do you read a CSV file in Pandas?",
            options: { A: "read_file()", B: "read_csv()", C: "open_csv()", D: "load_csv()" },
            correctAnswer: "B",
            explanation: "read_csv() reads CSV files"
        },
        {
            question: "Matplotlib plt.scatter() creates a:",
            options: { A: "Line plot", B: "Bar chart", C: "Scatter plot", D: "Histogram" },
            correctAnswer: "C",
            explanation: "scatter() creates scatter plots"
        },
        {
            question: "NumPy linspace() generates:",
            options: { A: "Random numbers", B: "Evenly spaced numbers over an interval", C: "Integers only", D: "Primes" },
            correctAnswer: "B",
            explanation: "linspace() generates evenly spaced numbers"
        },
        {
            question: "df.iloc[0] in Pandas accesses data by:",
            options: { A: "Label", B: "Integer position", C: "Boolean", D: "Column name" },
            correctAnswer: "B",
            explanation: "iloc[] uses integer position indexing"
        },
        {
            question: "Which library is used for Web Scraping?",
            options: { A: "BeautifulSoup", B: "Django", C: "NumPy", D: "PyTorch" },
            correctAnswer: "A",
            explanation: "BeautifulSoup is used for web scraping"
        },
        {
            question: "np.dot(a, b) performs:",
            options: { A: "Addition", B: "Dot product", C: "Division", D: "Power" },
            correctAnswer: "B",
            explanation: "dot() performs dot product of arrays"
        },
        {
            question: "Which command installs a library?",
            options: { A: "install lib", B: "pip install lib", C: "get lib", D: "python add lib" },
            correctAnswer: "B",
            explanation: "pip install installs Python packages"
        }
    ]
};

// Step 9: Advanced Topics (Decorators, Iterators, RegEx)
const pythonStep9 = {
    language: "Python",
    stepNumber: 9,
    name: "Advanced Topics (Decorators, Iterators, RegEx)",
    description: "Advanced Python concepts: decorators, iterators, generators, regular expressions, and functional programming",
    questions: [
        {
            question: "What is a Decorator?",
            options: { A: "A function that modifies another function", B: "A class attribute", C: "A library", D: "A syntax error" },
            correctAnswer: "A",
            explanation: "Decorators modify or enhance functions"
        },
        {
            question: "Which symbol is used for decorators?",
            options: { A: "#", B: "@", C: "$", D: "&" },
            correctAnswer: "B",
            explanation: "@ symbol is used for decorators"
        },
        {
            question: "What is an 'Iterator'?",
            options: { A: "A loop", B: "An object that can be iterated upon", C: "A function", D: "A list" },
            correctAnswer: "B",
            explanation: "Iterator is object that implements iteration protocol"
        },
        {
            question: "Which method is used to get the next item from an iterator?",
            options: { A: "next()", B: "get()", C: "forward()", D: "push()" },
            correctAnswer: "A",
            explanation: "next() returns next item from iterator"
        },
        {
            question: "RegEx stands for:",
            options: { A: "Regular Expressions", B: "Register Example", C: "Regular Execution", D: "Real Exponents" },
            correctAnswer: "A",
            explanation: "RegEx stands for Regular Expressions"
        },
        {
            question: "Which module is used for RegEx in Python?",
            options: { A: "regex", B: "re", C: "exp", D: "sys" },
            correctAnswer: "B",
            explanation: "re module provides regular expression operations"
        },
        {
            question: "In RegEx, . matches:",
            options: { A: "Only a dot", B: "Any character except newline", C: "End of string", D: "Start of string" },
            correctAnswer: "B",
            explanation: ". matches any character except newline"
        },
        {
            question: "What is a Closure?",
            options: { A: "Closing a file", B: "An inner function that remembers the environment", C: "A final class", D: "A break statement" },
            correctAnswer: "B",
            explanation: "Closure is function that remembers outer scope"
        },
        {
            question: "The * in RegEx means:",
            options: { A: "0 or more occurrences", B: "1 or more occurrences", C: "Exactly one", D: "Zero" },
            correctAnswer: "A",
            explanation: "* means zero or more occurrences"
        },
        {
            question: "Which function is used to find all matches in RegEx?",
            options: { A: "find()", B: "match()", C: "findall()", D: "search()" },
            correctAnswer: "C",
            explanation: "findall() returns all matches as list"
        },
        {
            question: "List comprehensions are faster than for loops.",
            options: { A: "True", B: "False", C: "Only for strings", D: "Only in Python 2" },
            correctAnswer: "A",
            explanation: "List comprehensions are generally faster"
        },
        {
            question: "__next__ and __iter__ define the:",
            options: { A: "Class", B: "Decorator", C: "Iterator protocol", D: "Generator" },
            correctAnswer: "C",
            explanation: "__iter__ and __next__ implement iterator protocol"
        },
        {
            question: "What is 'Duck Typing'?",
            options: { A: "Type is determined by behavior, not class", B: "Typing really fast", C: "Converting to string", D: "A bug" },
            correctAnswer: "A",
            explanation: "Duck typing: if it walks like duck, quacks like duck"
        },
        {
            question: "functools.wraps is used to:",
            options: { A: "Wrap a gift", B: "Preserve metadata of a decorated function", C: "Delete a function", D: "Speed up loops" },
            correctAnswer: "B",
            explanation: "wraps preserves function metadata in decorators"
        },
        {
            question: "In RegEx, ^ matches:",
            options: { A: "End of string", B: "Start of string", C: "Middle of string", D: "Any digit" },
            correctAnswer: "B",
            explanation: "^ matches start of string"
        },
        {
            question: "What is a 'Generator Expression'?",
            options: { A: "A list comprehension with parentheses ()", B: "A function", C: "A regex", D: "A class" },
            correctAnswer: "A",
            explanation: "Generator expressions use parentheses like list comprehensions"
        },
        {
            question: "Deep copy vs Shallow copy:",
            options: { A: "Shallow copies nested objects", B: "Deep copies nested objects", C: "They are the same", D: "Deep copy is faster" },
            correctAnswer: "B",
            explanation: "Deep copy copies nested objects, shallow copy references them"
        },
        {
            question: "Which module is used for 'Deep copy'?",
            options: { A: "sys", B: "copy", C: "os", D: "deep" },
            correctAnswer: "B",
            explanation: "copy module provides deepcopy() function"
        },
        {
            question: "What does re.search() return?",
            options: { A: "A string", B: "A boolean", C: "A match object or None", D: "A list" },
            correctAnswer: "C",
            explanation: "search() returns match object or None"
        },
        {
            question: "filter(func, iterable) returns items where func is:",
            options: { A: "False", B: "True", C: "0", D: "None" },
            correctAnswer: "B",
            explanation: "filter() returns items where function returns True"
        }
    ]
};

// Step 10: General Trivia & PEP 8
const pythonStep10 = {
    language: "Python",
    stepNumber: 10,
    name: "General Trivia & PEP 8",
    description: "Python programming best practices, PEP 8 style guide, and general Python trivia",
    questions: [
        {
            question: "What is the Zen of Python?",
            options: { A: "A set of coding principles", B: "A library", C: "A game", D: "A compiler" },
            correctAnswer: "A",
            explanation: "Zen of Python contains 19 guiding principles"
        },
        {
            question: "How do you see the Zen of Python?",
            options: { A: "import zen", B: "import this", C: "print(zen)", D: "help(python)" },
            correctAnswer: "B",
            explanation: "import this displays Zen of Python"
        },
        {
            question: "What is PEP 8?",
            options: { A: "A Python version", B: "Style guide for Python code", C: "An error code", D: "A mathematical formula" },
            correctAnswer: "B",
            explanation: "PEP 8 is Python's style guide"
        },
        {
            question: "Recommended indentation in PEP 8?",
            options: { A: "2 spaces", B: "4 spaces", C: "1 tab", D: "8 spaces" },
            correctAnswer: "B",
            explanation: "PEP 8 recommends 4 spaces indentation"
        },
        {
            question: "Which of the following is 'Pythonic'?",
            options: { A: "Readable and simple code", B: "Complex code", C: "Code with many comments", D: "Code written in C" },
            correctAnswer: "A",
            explanation: "Pythonic code is readable and simple"
        },
        {
            question: "Maximum line length recommended by PEP 8?",
            options: { A: "120", B: "79", C: "100", D: "50" },
            correctAnswer: "B",
            explanation: "PEP 8 recommends 79 characters max line length"
        },
        {
            question: "What is a 'Virtual Environment'?",
            options: { A: "A VR game", B: "An isolated space for project dependencies", C: "A backup of the OS", D: "A cloud server" },
            correctAnswer: "B",
            explanation: "Virtual environment isolates project dependencies"
        },
        {
            question: "Tool used to create virtual environments?",
            options: { A: "pip", B: "venv", C: "virtual", D: "env" },
            correctAnswer: "B",
            explanation: "venv module creates virtual environments"
        },
        {
            question: "What is the 'Global Interpreter Lock' (GIL)?",
            options: { A: "A security feature", B: "A mechanism that allows only one thread to execute at a time", C: "A loop", D: "A file lock" },
            correctAnswer: "B",
            explanation: "GIL allows only one thread to execute Python bytecode"
        },
        {
            question: "Which version of Python reached 'End of Life' in 2020?",
            options: { A: "3.0", B: "2.7", C: "3.8", D: "1.0" },
            correctAnswer: "B",
            explanation: "Python 2.7 reached end of life in 2020"
        },
        {
            question: "Naming convention for classes in Python?",
            options: { A: "snake_case", B: "PascalCase (CamelCase)", C: "lowercase", D: "UPPERCASE" },
            correctAnswer: "B",
            explanation: "Classes use PascalCase/CamelCase naming"
        },
        {
            question: "Naming convention for functions/variables?",
            options: { A: "PascalCase", B: "snake_case", C: "CamelCase", D: "None" },
            correctAnswer: "B",
            explanation: "Functions and variables use snake_case"
        },
        {
            question: "Python was named after:",
            options: { A: "A snake", B: "Monty Python's Flying Circus", C: "A mountain", D: "Its creator" },
            correctAnswer: "B",
            explanation: "Python named after Monty Python's Flying Circus"
        },
        {
            question: "Is Python an Object-Oriented or Functional language?",
            options: { A: "Object-Oriented", B: "Functional", C: "Multi-paradigm", D: "Procedural" },
            correctAnswer: "C",
            explanation: "Python is a multi-paradigm language"
        },
        {
            question: "What is pip?",
            options: { A: "An IDE", B: "A package manager", C: "A compiler", D: "A data type" },
            correctAnswer: "B",
            explanation: "pip is Python's package installer"
        },
        {
            question: "PyPy is:",
            options: { A: "A library", B: "An alternative Python implementation", C: "A game", D: "A tutorial" },
            correctAnswer: "B",
            explanation: "PyPy is alternative Python implementation with JIT"
        },
        {
            question: "Which function is used for debugging/printing variables?",
            options: { A: "log()", B: "debug()", C: "print()", D: "trace()" },
            correctAnswer: "C",
            explanation: "print() is commonly used for debugging"
        },
        {
            question: "'Read-Eval-Print Loop' is known as:",
            options: { A: "REPL", B: "Loop", C: "Python Shell", D: "Both A & C" },
            correctAnswer: "D",
            explanation: "REPL and Python Shell refer to interactive interpreter"
        },
        {
            question: "Python 3 introduced which type of strings?",
            options: { A: "ASCII", B: "Unicode", C: "Binary", D: "Bitwise" },
            correctAnswer: "B",
            explanation: "Python 3 uses Unicode strings by default"
        },
        {
            question: "The official home of Python packages is:",
            options: { A: "GitHub", B: "PyPI", C: "Google", D: "Python.org" },
            correctAnswer: "B",
            explanation: "PyPI (Python Package Index) is official package repository"
        }
    ]
};

module.exports = {
    pythonStep5,
    pythonStep6,
    pythonStep7,
    pythonStep8,
    pythonStep9,
    pythonStep10
};
