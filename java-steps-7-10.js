// Java Steps 7-10 (continuation)
const javaStep7 = {
    language: "Java",
    stepNumber: 7,
    name: "Multithreading",
    description: "Java threading concepts, thread management, and concurrent programming",
    questions: [
        {
            question: "A thread in Java can be created by:",
            options: { A: "Extending Thread class", B: "Implementing Runnable interface", C: "Both A & B", D: "Using main method only" },
            correctAnswer: "C",
            explanation: "Thread can be created by extending Thread or implementing Runnable"
        },
        {
            question: "Which method is used to start a thread?",
            options: { A: "run()", B: "start()", C: "init()", D: "execute()" },
            correctAnswer: "B",
            explanation: "start() method begins thread execution"
        },
        {
            question: "What is state of a thread after start() is called?",
            options: { A: "Running", B: "Runnable", C: "Waiting", D: "New" },
            correctAnswer: "B",
            explanation: "Thread becomes Runnable after start()"
        },
        {
            question: "Which method causes a thread to pause for a specific time?",
            options: { A: "wait()", B: "sleep()", C: "stop()", D: "suspend()" },
            correctAnswer: "B",
            explanation: "sleep() pauses thread execution"
        },
        {
            question: "The synchronized keyword is used for:",
            options: { A: "Thread safety", B: "Faster execution", C: "Exception handling", D: "Memory management" },
            correctAnswer: "A",
            explanation: "synchronized provides thread safety"
        },
        {
            question: "Which method is used to force one thread to wait for another to finish?",
            options: { A: "wait()", B: "join()", C: "notify()", D: "yield()" },
            correctAnswer: "B",
            explanation: "join() waits for thread completion"
        },
        {
            question: "What is \"Deadlock\"?",
            options: { A: "Thread finishes early", B: "Threads waiting for each other indefinitely", C: "Fast execution", D: "Exception" },
            correctAnswer: "B",
            explanation: "Deadlock occurs when threads wait for each other"
        },
        {
            question: "Default priority of a thread?",
            options: { A: "1", B: "10", C: "5", D: "0" },
            correctAnswer: "C",
            explanation: "Default thread priority is 5"
        },
        {
            question: "Which method is used to wake up a single thread waiting on an object's monitor?",
            options: { A: "notify()", B: "notifyAll()", C: "wake()", D: "start()" },
            correctAnswer: "A",
            explanation: "notify() wakes up one waiting thread"
        },
        {
            question: "A \"Daemon\" thread is:",
            options: { A: "High priority thread", B: "Low priority background thread", C: "Main thread", D: "Thread that never stops" },
            correctAnswer: "B",
            explanation: "Daemon threads are background threads"
        },
        {
            question: "Where are wait() and notify() methods defined?",
            options: { A: "Thread class", B: "Object class", C: "Runnable interface", D: "System class" },
            correctAnswer: "B",
            explanation: "wait() and notify() are in Object class"
        },
        {
            question: "What happens when run() is called directly instead of start()?",
            options: { A: "New thread is created", B: "No new thread is created; runs on current thread", C: "Compilation error", D: "Exception" },
            correctAnswer: "B",
            explanation: "Direct run() doesn't create new thread"
        },
        {
            question: "Which state is NOT a thread state?",
            options: { A: "NEW", B: "RUNNING", C: "TERMINATED", D: "VOID" },
            correctAnswer: "D",
            explanation: "VOID is not a thread state"
        },
        {
            question: "What is a \"Thread Pool\"?",
            options: { A: "Group of worker threads", B: "Single thread", C: "Memory storage", D: "Class name" },
            correctAnswer: "A",
            explanation: "Thread pool manages multiple worker threads"
        },
        {
            question: "Which interface is used to return a result from a thread?",
            options: { A: "Runnable", B: "Callable", C: "Threadable", D: "Task" },
            correctAnswer: "B",
            explanation: "Callable returns result from thread"
        },
        {
            question: "yield() method suggests scheduler to:",
            options: { A: "Kill thread", B: "Pause and let other threads run", C: "Start thread", D: "Increase priority" },
            correctAnswer: "B",
            explanation: "yield() suggests thread to pause for others"
        },
        {
            question: "Can a thread be restarted after it has finished?",
            options: { A: "Yes", B: "No", C: "Only if it's a daemon", D: "Only if priority is 10" },
            correctAnswer: "B",
            explanation: "Finished threads cannot be restarted"
        },
        {
            question: "volatile keyword in multithreading ensures:",
            options: { A: "Visibility of changes to variables across threads", B: "Locking", C: "Faster speed", D: "Atomicity" },
            correctAnswer: "A",
            explanation: "volatile ensures visibility across threads"
        },
        {
            question: "Highest priority value in Java?",
            options: { A: "10", B: "1", C: "100", D: "5" },
            correctAnswer: "A",
            explanation: "Maximum thread priority is 10"
        },
        {
            question: "Which class is base for Executor framework?",
            options: { A: "Thread", B: "ExecutorService", C: "ThreadGroup", D: "Lock" },
            correctAnswer: "B",
            explanation: "ExecutorService manages thread execution"
        }
    ]
};

const javaStep8 = {
    language: "Java",
    stepNumber: 8,
    name: "I/O Streams & File Handling",
    description: "Java I/O operations, file handling, and stream processing",
    questions: [
        {
            question: "Which package contains I/O classes?",
            options: { A: "java.util", B: "java.io", C: "java.nio", D: "Both B & C" },
            correctAnswer: "D",
            explanation: "I/O classes are in java.io and java.nio"
        },
        {
            question: "Which class is used to read text from a file efficiently?",
            options: { A: "FileReader", B: "BufferedReader", C: "FileInputStream", D: "Scanner" },
            correctAnswer: "B",
            explanation: "BufferedReader provides efficient text reading"
        },
        {
            question: "\"Stream\" in Java refers to:",
            options: { A: "Sequence of data", B: "Memory location", C: "Thread", D: "Variable" },
            correctAnswer: "A",
            explanation: "Stream is sequence of data"
        },
        {
            question: "Which stream is used for binary data?",
            options: { A: "Reader", B: "Writer", C: "InputStream", D: "String" },
            correctAnswer: "C",
            explanation: "InputStream handles binary data"
        },
        {
            question: "System.out is an instance of:",
            options: { A: "PrintStream", B: "OutputStream", C: "Writer", D: "Reader" },
            correctAnswer: "A",
            explanation: "System.out is PrintStream"
        },
        {
            question: "Which method is used to write data to a file?",
            options: { A: "read()", B: "write()", C: "input()", D: "save()" },
            correctAnswer: "B",
            explanation: "write() method writes to file"
        },
        {
            question: "What is Serialization?",
            options: { A: "Converting object to byte stream", B: "Converting byte stream to object", C: "Deleting an object", D: "Copy an object" },
            correctAnswer: "A",
            explanation: "Serialization converts object to bytes"
        },
        {
            question: "Which interface must a class implement to be serializable?",
            options: { A: "Serializable", B: "Externalizable", C: "ObjectStream", D: "DataStream" },
            correctAnswer: "A",
            explanation: "Serializable interface enables serialization"
        },
        {
            question: "Which keyword prevents a field from being serialized?",
            options: { A: "static", B: "transient", C: "volatile", D: "final" },
            correctAnswer: "B",
            explanation: "transient fields are not serialized"
        },
        {
            question: "File class is used to:",
            options: { A: "Read data", B: "Write data", C: "Represent file/directory paths", D: "Delete data only" },
            correctAnswer: "C",
            explanation: "File represents file and directory paths"
        },
        {
            question: "flush() method is used to:",
            options: { A: "Clear stream buffer", B: "Close file", C: "Delete data", D: "Start stream" },
            correctAnswer: "A",
            explanation: "flush() clears stream buffer"
        },
        {
            question: "Which class is used for random access to a file?",
            options: { A: "FileStream", B: "RandomAccessFile", C: "BufferedReader", D: "FileReader" },
            correctAnswer: "B",
            explanation: "RandomAccessFile allows random file access"
        },
        {
            question: "InputStreamReader acts as a bridge from:",
            options: { A: "Byte stream to Character stream", B: "Character to Byte", C: "File to Memory", D: "String to Int" },
            correctAnswer: "A",
            explanation: "InputStreamReader bridges byte to character streams"
        },
        {
            question: "Standard error stream is:",
            options: { A: "System.out", B: "System.in", C: "System.err", D: "System.fail" },
            correctAnswer: "C",
            explanation: "System.err is error stream"
        },
        {
            question: "Which method checks if a file exists?",
            options: { A: "isExist()", B: "exists()", C: "check()", D: "found()" },
            correctAnswer: "B",
            explanation: "exists() checks file existence"
        },
        {
            question: "How do you create a new directory?",
            options: { A: "createDir()", B: "mkdir()", C: "newDir()", D: "build()" },
            correctAnswer: "B",
            explanation: "mkdir() creates directory"
        },
        {
            question: "What is \"Deserialization\"?",
            options: { A: "Byte stream to Object", B: "Object to Byte stream", C: "Hiding data", D: "Encrypting data" },
            correctAnswer: "A",
            explanation: "Deserialization converts bytes to object"
        },
        {
            question: "Which stream is used to read data from a byte array?",
            options: { A: "ByteArrayInputStream", B: "FileInputStream", C: "DataInputStream", D: "ObjectInputStream" },
            correctAnswer: "A",
            explanation: "ByteArrayInputStream reads from byte array"
        },
        {
            question: "NIO stands for:",
            options: { A: "New Input Output", B: "Native I/O", C: "Network I/O", D: "Null I/O" },
            correctAnswer: "A",
            explanation: "NIO means New Input Output"
        },
        {
            question: "Which method returns length of a file?",
            options: { A: "length()", B: "size()", C: "total()", D: "capacity()" },
            correctAnswer: "A",
            explanation: "length() returns file size"
        }
    ]
};

const javaStep9 = {
    language: "Java",
    stepNumber: 9,
    name: "Java 8+ Features",
    description: "Modern Java features including lambdas, streams, and functional programming",
    questions: [
        {
            question: "Lambda expressions were introduced in:",
            options: { A: "Java 7", B: "Java 8", C: "Java 9", D: "Java 11" },
            correctAnswer: "B",
            explanation: "Lambdas introduced in Java 8"
        },
        {
            question: "What is a \"Functional Interface\"?",
            options: { A: "Interface with many methods", B: "Interface with exactly one abstract method", C: "Interface with no methods", D: "Abstract class" },
            correctAnswer: "B",
            explanation: "Functional interface has one abstract method"
        },
        {
            question: "Which annotation is used for functional interfaces?",
            options: { A: "@Override", B: "@FunctionalInterface", C: "@Interface", D: "@Lambda" },
            correctAnswer: "B",
            explanation: "@FunctionalInterface marks functional interfaces"
        },
        {
            question: "\"Stream API\" is used for:",
            options: { A: "I/O", B: "Processing collections of objects", C: "Multi-threading only", D: "Exception handling" },
            correctAnswer: "B",
            explanation: "Stream API processes collections"
        },
        {
            question: "Which method is used to filter data in a Stream?",
            options: { A: "map()", B: "filter()", C: "collect()", D: "reduce()" },
            correctAnswer: "B",
            explanation: "filter() removes unwanted elements"
        },
        {
            question: "Optional class is used to:",
            options: { A: "Handle null values", B: "Speed up code", C: "Create threads", D: "Replace if-else" },
            correctAnswer: "A",
            explanation: "Optional handles null values"
        },
        {
            question: "What is syntax for a method reference?",
            options: { A: "Class::method", B: "Class.method", C: "Class->method", D: "method::Class" },
            correctAnswer: "A",
            explanation: "Method reference uses :: operator"
        },
        {
            question: "default methods in interfaces allow:",
            options: { A: "Interfaces to have implementation code", B: "Interfaces to be private", C: "Methods to be static only", D: "Interfaces to be instantiated" },
            correctAnswer: "A",
            explanation: "Default methods provide implementation"
        },
        {
            question: "Which method converts a stream back into a collection?",
            options: { A: "toList()", B: "collect()", C: "gather()", D: "finish()" },
            correctAnswer: "B",
            explanation: "collect() converts stream to collection"
        },
        {
            question: "LocalDate and LocalTime belong to which package?",
            options: { A: "java.util", B: "java.time", C: "java.sql", D: "java.io" },
            correctAnswer: "B",
            explanation: "Date-time classes are in java.time"
        },
        {
            question: "Parallel streams are used for:",
            options: { A: "Sequential processing", B: "Concurrent processing on multiple cores", C: "Writing to files", D: "Debugging" },
            correctAnswer: "B",
            explanation: "Parallel streams use multiple cores"
        },
        {
            question: "Which method is used to transform data in a stream?",
            options: { A: "filter()", B: "map()", C: "distinct()", D: "limit()" },
            correctAnswer: "B",
            explanation: "map() transforms stream elements"
        },
        {
            question: "\"Var\" keyword for local variables was introduced in:",
            options: { A: "Java 8", B: "Java 10", C: "Java 11", D: "Java 17" },
            correctAnswer: "B",
            explanation: "var keyword introduced in Java 10"
        },
        {
            question: "What is a \"Record\" in Java (Java 14+)?",
            options: { A: "A class for immutable data", B: "A database connection", C: "A log file", D: "A thread" },
            correctAnswer: "A",
            explanation: "Record creates immutable data classes"
        },
        {
            question: "Which operator is used in Lambda expressions?",
            options: { A: "->", B: "::", C: "=>", D: "." },
            correctAnswer: "A",
            explanation: "-> separates lambda parameters from body"
        },
        {
            question: "forEach method is available in:",
            options: { A: "Iterable interface", B: "Stream interface", C: "Both A & B", D: "Only ArrayList" },
            correctAnswer: "C",
            explanation: "forEach is in both Iterable and Stream"
        },
        {
            question: "What is return type of stream.count()?",
            options: { A: "int", B: "long", C: "void", D: "float" },
            correctAnswer: "B",
            explanation: "count() returns long value"
        },
        {
            question: "Can an interface have static methods in Java 8?",
            options: { A: "Yes", B: "No", C: "Only if they are private", D: "Only in main method" },
            correctAnswer: "A",
            explanation: "Java 8 allows static methods in interfaces"
        },
        {
            question: "StringJoiner class is used to:",
            options: { A: "Split strings", B: "Join strings with a delimiter", C: "Compare strings", D: "Reverse strings" },
            correctAnswer: "B",
            explanation: "StringJoiner joins strings with delimiter"
        },
        {
            question: "\"Sealed classes\" (Java 17) are used to:",
            options: { A: "Restrict which classes can extend them", B: "Make them faster", C: "Delete them", D: "Make them private" },
            correctAnswer: "A",
            explanation: "Sealed classes restrict inheritance"
        }
    ]
};

const javaStep10 = {
    language: "Java",
    stepNumber: 10,
    name: "JDBC & Advanced Concepts",
    description: "Database connectivity, advanced Java features, and enterprise concepts",
    questions: [
        {
            question: "JDBC stands for:",
            options: { A: "Java Data Base Connectivity", B: "Java Direct Binary Connection", C: "Joint Database Connection", D: "Java Data Build" },
            correctAnswer: "A",
            explanation: "JDBC means Java Database Connectivity"
        },
        {
            question: "Which package contains JDBC classes?",
            options: { A: "java.db", B: "java.sql", C: "java.net", D: "java.util" },
            correctAnswer: "B",
            explanation: "JDBC classes are in java.sql package"
        },
        {
            question: "Which interface is used to execute parameterized SQL queries?",
            options: { A: "Statement", B: "PreparedStatement", C: "CallableStatement", D: "Connection" },
            correctAnswer: "B",
            explanation: "PreparedStatement executes parameterized queries"
        },
        {
            question: "Which method is used to establish a database connection?",
            options: { A: "DriverManager.getConnection()", B: "Connection.open()", C: "DB.connect()", D: "get.Conn()" },
            correctAnswer: "A",
            explanation: "DriverManager.getConnection() creates connection"
        },
        {
            question: "ResultSet is used to:",
            options: { A: "Store results of a query", B: "Execute a query", C: "Connect to DB", D: "Handle exceptions" },
            correctAnswer: "A",
            explanation: "ResultSet stores query results"
        },
        {
            question: "Which method executes a SELECT query?",
            options: { A: "executeUpdate()", B: "executeQuery()", C: "executeSelect()", D: "run()" },
            correctAnswer: "B",
            explanation: "executeQuery() executes SELECT queries"
        },
        {
            question: "executeUpdate() returns:",
            options: { A: "ResultSet", B: "Number of rows affected (int)", C: "boolean", D: "void" },
            correctAnswer: "B",
            explanation: "executeUpdate() returns affected row count"
        },
        {
            question: "Which interface is used to call stored procedures?",
            options: { A: "PreparedStatement", B: "CallableStatement", C: "ProcedureStatement", D: "Statement" },
            correctAnswer: "B",
            explanation: "CallableStatement calls stored procedures"
        },
        {
            question: "What is a \"Connection Pool\"?",
            options: { A: "A single connection", B: "A cache of database connections", C: "A database name", D: "An error" },
            correctAnswer: "B",
            explanation: "Connection pool caches database connections"
        },
        {
            question: "The first step in JDBC is to:",
            options: { A: "Open connection", B: "Load driver", C: "Create statement", D: "Execute query" },
            correctAnswer: "B",
            explanation: "First step is loading JDBC driver"
        },
        {
            question: "Which of these is NOT a JDBC driver type?",
            options: { A: "Native-API", B: "Network Protocol", C: "Thin driver", D: "Web driver" },
            correctAnswer: "D",
            explanation: "Web driver is not a JDBC driver type"
        },
        {
            question: "Class.forName() is used to:",
            options: { A: "Create an object", B: "Load a class/driver", C: "Delete a class", D: "Print a class" },
            correctAnswer: "B",
            explanation: "Class.forName() loads JDBC driver"
        },
        {
            question: "Which method closes a JDBC connection?",
            options: { A: "stop()", B: "finish()", C: "close()", D: "disconnect()" },
            correctAnswer: "C",
            explanation: "close() closes database connection"
        },
        {
            question: "What is Reflection API?",
            options: { A: "Ability to inspect/modify classes at runtime", B: "Ability to draw graphics", C: "Threading", D: "I/O" },
            correctAnswer: "A",
            explanation: "Reflection inspects classes at runtime"
        },
        {
            question: "What is a \"Generic\" in Java?",
            options: { A: "A way to create type-safe collections", B: "A common method", C: "A basic thread", D: "A default class" },
            correctAnswer: "A",
            explanation: "Generics provide type safety"
        },
        {
            question: "Enum in Java is a:",
            options: { A: "Set of constants", B: "Loop", C: "Data type for strings", D: "Class for files" },
            correctAnswer: "A",
            explanation: "Enum defines set of constants"
        },
        {
            question: "Can an Enum have a constructor?",
            options: { A: "Yes", B: "No", C: "Only in interfaces", D: "Only if it's public" },
            correctAnswer: "A",
            explanation: "Enums can have constructors"
        },
        {
            question: "What is purpose of native keyword?",
            options: { A: "To call C/C++ code", B: "To speed up Java", C: "To secure code", D: "To make code local" },
            correctAnswer: "A",
            explanation: "native calls C/C++ code"
        },
        {
            question: "What is \"Type Erasure\" in Generics?",
            options: { A: "Deleting types at runtime", B: "Adding types", C: "Changing types", D: "Hiding code" },
            correctAnswer: "A",
            explanation: "Type erasure removes generic info at runtime"
        },
        {
            question: "@Deprecated annotation indicates:",
            options: { A: "New method", B: "Method should no longer be used", C: "Private method", D: "Static method" },
            correctAnswer: "B",
            explanation: "@Deprecated marks outdated methods"
        }
    ]
};

// Export for use in main script
module.exports = {
    javaStep7,
    javaStep8,
    javaStep9,
    javaStep10
};
