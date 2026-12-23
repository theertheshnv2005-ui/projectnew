// DSA in C Questions Dataset
const dsaCQuestions = {
    step1: {
        name: "Arrays & Pointers",
        description: "Fundamental concepts of arrays and pointers in C programming",
        questions: [
            {
                question: "What is the index of the last element in an array of size n?",
                options: {
                    A: "n",
                    B: "n+1", 
                    C: "n-1",
                    D: "1"
                },
                correct: "C"
            },
            {
                question: "Which function deallocates memory in C?",
                options: {
                    A: "delete()",
                    B: "remove()",
                    C: "free()",
                    D: "clear()"
                },
                correct: "C"
            },
            {
                question: "Array elements are stored in:",
                options: {
                    A: "Scattered memory",
                    B: "Contiguous memory",
                    C: "Random memory",
                    D: "Virtual memory"
                },
                correct: "B"
            },
            {
                question: "If ptr is an integer pointer, ptr++ increments the address by:",
                options: {
                    A: "1 byte",
                    B: "2 bytes",
                    C: "sizeof(int) bytes",
                    D: "1 bit"
                },
                correct: "C"
            },
            {
                question: "An array int a[10] is passed to a function. It is passed by:",
                options: {
                    A: "Value",
                    B: "Reference/Address",
                    C: "Copy",
                    D: "None"
                },
                correct: "B"
            },
            {
                question: "Which is a requirement for Binary Search on an array?",
                options: {
                    A: "Large size",
                    B: "Sorted data",
                    C: "Random data",
                    D: "Unique data"
                },
                correct: "B"
            },
            {
                question: "Time complexity to delete an element from the middle of an array?",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "A 2D array int m[3][4] has how many elements?",
                options: {
                    A: "7",
                    B: "12",
                    C: "10",
                    D: "4"
                },
                correct: "B"
            },
            {
                question: "What is *(a + i) equivalent to?",
                options: {
                    A: "a[i]",
                    B: "a+i",
                    C: "&a[i]",
                    D: "i"
                },
                correct: "A"
            },
            {
                question: "malloc() returns a pointer of type:",
                options: {
                    A: "int*",
                    B: "char*",
                    C: "void*",
                    D: "NULL"
                },
                correct: "C"
            },
            {
                question: "Which data structure is fixed in size at compile time?",
                options: {
                    A: "Linked List",
                    B: "Stack (Dynamic)",
                    C: "Static Array",
                    D: "Queue"
                },
                correct: "C"
            },
            {
                question: "A sparse matrix has:",
                options: {
                    A: "Many zero elements",
                    B: "No zero elements",
                    C: "Only one row",
                    D: "Only one column"
                },
                correct: "A"
            },
            {
                question: "realloc() is used to:",
                options: {
                    A: "Delete memory",
                    B: "Resize memory",
                    C: "Initialize memory",
                    D: "Allocate first time"
                },
                correct: "B"
            },
            {
                question: "Time complexity to find the max element in an unsorted array?",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "Base address of an array is:",
                options: {
                    A: "Address of first element",
                    B: "Address of last element",
                    C: "Middle address",
                    D: "NULL"
                },
                correct: "A"
            },
            {
                question: "Formula for A[i] in 1D array with base B and size S:",
                options: {
                    A: "$B + i$",
                    B: "$B + i \\times S$",
                    C: "$B + (i-1) \\times S$",
                    D: "$B \\times i$"
                },
                correct: "B"
            },
            {
                question: "In C, strings are:",
                options: {
                    A: "Character arrays",
                    B: "Objects",
                    C: "Integers",
                    D: "Structs"
                },
                correct: "A"
            },
            {
                question: "sizeof is a:",
                options: {
                    A: "Function",
                    B: "Operator",
                    C: "Variable",
                    D: "Macro"
                },
                correct: "B"
            },
            {
                question: "To store a list of names, which is best?",
                options: {
                    A: "1D int array",
                    B: "2D char array",
                    C: "Linked List of ints",
                    D: "Stack"
                },
                correct: "B"
            },
            {
                question: "Array overflow happens during:",
                options: {
                    A: "Compile time",
                    B: "Run time",
                    C: "Never",
                    D: "Only in C++"
                },
                correct: "B"
            }
        ]
    },
    step2: {
        name: "Singly Linked Lists",
        description: "Understanding singly linked lists and their operations",
        questions: [
            {
                question: "A node contains data and:",
                options: {
                    A: "Value",
                    B: "Next Pointer",
                    C: "Prev Pointer",
                    D: "Index"
                },
                correct: "B"
            },
            {
                question: "Head of a list points to:",
                options: {
                    A: "Last node",
                    B: "First node",
                    C: "Middle node",
                    D: "NULL"
                },
                correct: "B"
            },
            {
                question: "To traverse a list of $n$ nodes, time complexity is:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "In SLL, the last node's next part is:",
                options: {
                    A: "0",
                    B: "Head",
                    C: "NULL",
                    D: "-1"
                },
                correct: "C"
            },
            {
                question: "Advantage of Linked List over Array:",
                options: {
                    A: "Random access",
                    B: "Dynamic size",
                    C: "Less memory",
                    D: "Faster search"
                },
                correct: "B"
            },
            {
                question: "struct node { int d; struct node *n; }; is a:",
                options: {
                    A: "Union",
                    B: "Self-referential structure",
                    C: "Array",
                    D: "Typedef"
                },
                correct: "B"
            },
            {
                question: "To insert at the end of SLL (without tail pointer):",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(n \\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "How to check if SLL is empty?",
                options: {
                    A: "head == NULL",
                    B: "head->next == NULL",
                    C: "head == 0",
                    D: "node == NULL"
                },
                correct: "A"
            },
            {
                question: "Inserting a node after a given node p:",
                options: {
                    A: "p->next = new; new->next = p->next;",
                    B: "new->next = p->next; p->next = new;",
                    C: "p = new;",
                    D: "new = p;"
                },
                correct: "B"
            },
            {
                question: "SLL is which type of memory allocation?",
                options: {
                    A: "Static",
                    B: "Dynamic",
                    C: "Stack-based",
                    D: "Fixed"
                },
                correct: "B"
            },
            {
                question: "Search time in SLL (worst case):",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "To delete first node:",
                options: {
                    A: "head = head->next;",
                    B: "head = NULL;",
                    C: "free(head);",
                    D: "Both A & C (properly handled)"
                },
                correct: "D"
            },
            {
                question: "Memory for a new node is created using:",
                options: {
                    A: "malloc",
                    B: "create",
                    C: "new",
                    D: "alloc"
                },
                correct: "A"
            },
            {
                question: "Can you go back to the previous node in SLL?",
                options: {
                    A: "Yes",
                    B: "No",
                    C: "Only from head",
                    D: "Only from tail"
                },
                correct: "B"
            },
            {
                question: "Which is not a LL type?",
                options: {
                    A: "Singly",
                    B: "Doubly",
                    C: "Circular",
                    D: "Cubic"
                },
                correct: "D"
            },
            {
                question: "Space complexity for $n$ nodes:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(n^2)$",
                    D: "$O(\\log n)$"
                },
                correct: "B"
            },
            {
                question: "\"Internal fragmentation\" is common in:",
                options: {
                    A: "Arrays",
                    B: "Linked Lists",
                    C: "Both",
                    D: "Neither"
                },
                correct: "A"
            },
            {
                question: "A linked list is:",
                options: {
                    A: "Random Access",
                    B: "Sequential Access",
                    C: "Key Access",
                    D: "None"
                },
                correct: "B"
            },
            {
                question: "head->next->next refers to:",
                options: {
                    A: "1st node",
                    B: "2nd node",
                    C: "3rd node",
                    D: "NULL"
                },
                correct: "C"
            },
            {
                question: "Best case to insert in SLL:",
                options: {
                    A: "At end",
                    B: "At middle",
                    C: "At beginning",
                    D: "After search"
                },
                correct: "C"
            }
        ]
    },
    step3: {
        name: "Doubly & Circular Lists",
        description: "Advanced linked list structures and their applications",
        questions: [
            {
                question: "DLL node has:",
                options: {
                    A: "1 pointer",
                    B: "2 pointers",
                    C: "3 pointers",
                    D: "0"
                },
                correct: "B"
            },
            {
                question: "In DLL, p->next->prev is:",
                options: {
                    A: "p",
                    B: "p->next",
                    C: "NULL",
                    D: "head"
                },
                correct: "A"
            },
            {
                question: "Circular LL has:",
                options: {
                    A: "No NULL",
                    B: "Two heads",
                    C: "No nodes",
                    D: "Multiple tails"
                },
                correct: "A"
            },
            {
                question: "Complexity to insert at head of DLL:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "A"
            },
            {
                question: "Traversal in DLL is:",
                options: {
                    A: "Forward only",
                    B: "Backward only",
                    C: "Bidirectional",
                    D: "None"
                },
                correct: "C"
            },
            {
                question: "In Circular SLL, tail->next is:",
                options: {
                    A: "NULL",
                    B: "Head",
                    C: "Tail",
                    D: "Middle"
                },
                correct: "B"
            },
            {
                question: "To delete a node in DLL, you need its:",
                options: {
                    A: "Address only",
                    B: "Previous address",
                    C: "Next address",
                    D: "Head address"
                },
                correct: "A"
            },
            {
                question: "Josephus problem is an application of:",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Circular LL",
                    D: "Tree"
                },
                correct: "C"
            },
            {
                question: "Memory overhead in DLL vs SLL:",
                options: {
                    A: "More",
                    B: "Less",
                    C: "Same",
                    D: "Zero"
                },
                correct: "A"
            },
            {
                question: "To empty a Circular LL:",
                options: {
                    A: "head = NULL",
                    B: "Loop and free",
                    C: "Both",
                    D: "Delete tail"
                },
                correct: "B"
            },
            {
                question: "Which is used for \"Undo\" functionality?",
                options: {
                    A: "SLL",
                    B: "DLL",
                    C: "Stack",
                    D: "Circular"
                },
                correct: "B"
            },
            {
                question: "Finding the length of a circular list:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(n^2)$",
                    D: "$O(\\log n)$"
                },
                correct: "B"
            },
            {
                question: "In a DLL, head->prev is usually:",
                options: {
                    A: "NULL",
                    B: "Tail",
                    C: "0",
                    D: "Both A or C"
                },
                correct: "D"
            },
            {
                question: "Browser back/forward buttons use:",
                options: {
                    A: "SLL",
                    B: "DLL",
                    C: "Queue",
                    D: "Tree"
                },
                correct: "B"
            },
            {
                question: "Circular Queue is best implemented using:",
                options: {
                    A: "SLL",
                    B: "Circular LL",
                    C: "DLL",
                    D: "Array"
                },
                correct: "B"
            },
            {
                question: "Complexity of deleting tail in DLL (with tail pointer):",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "A"
            },
            {
                question: "\"Header node\" in a list is used for:",
                options: {
                    A: "Safety",
                    B: "Speed",
                    C: "Storage",
                    D: "Indexing"
                },
                correct: "A"
            },
            {
                question: "A DLL uses more ______ than SLL.",
                options: {
                    A: "Time",
                    B: "Space",
                    C: "Logic",
                    D: "CPU"
                },
                correct: "B"
            },
            {
                question: "Concatenating two SLLs takes:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(n^2)$",
                    D: "$O(\\log n)$"
                },
                correct: "B"
            },
            {
                question: "Doubly Circular LL combines:",
                options: {
                    A: "DLL + CLL",
                    B: "SLL + DLL",
                    C: "SLL + Stack",
                    D: "Queue + Tree"
                },
                correct: "A"
            }
        ]
    },
    step4: {
        name: "Stacks",
        description: "Stack data structure and its applications",
        questions: [
            {
                question: "Stack follows:",
                options: {
                    A: "FIFO",
                    B: "LIFO",
                    C: "FILO",
                    D: "Both B & C"
                },
                correct: "D"
            },
            {
                question: "Operation to remove element:",
                options: {
                    A: "Push",
                    B: "Pop",
                    C: "Peek",
                    D: "Enqueue"
                },
                correct: "B"
            },
            {
                question: "Stack Overflow occurs when:",
                options: {
                    A: "Stack is empty",
                    B: "Stack is full",
                    C: "Popping",
                    D: "Peeking"
                },
                correct: "B"
            },
            {
                question: "Converting Infix to Postfix uses:",
                options: {
                    A: "Queue",
                    B: "Tree",
                    C: "Stack",
                    D: "Hash"
                },
                correct: "C"
            },
            {
                question: "Postfix of A+B*C:",
                options: {
                    A: "ABC*+",
                    B: "AB+C*",
                    C: "+A*BC",
                    D: "ABC+*"
                },
                correct: "A"
            },
            {
                question: "top variable in an empty stack (array) is usually:",
                options: {
                    A: "0",
                    B: "1",
                    C: "-1",
                    D: "NULL"
                },
                correct: "C"
            },
            {
                question: "Time complexity of push():",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "A"
            },
            {
                question: "Recursive calls are managed by:",
                options: {
                    A: "System Stack",
                    B: "Heap",
                    C: "Queue",
                    D: "Register"
                },
                correct: "A"
            },
            {
                question: "Reverse a string using:",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Tree",
                    D: "List"
                },
                correct: "A"
            },
            {
                question: "Postfix expression is also called:",
                options: {
                    A: "Prefix",
                    B: "Reverse Polish",
                    C: "Infix",
                    D: "Polish"
                },
                correct: "B"
            },
            {
                question: "Evaluation of 8 2 / 5 +:",
                options: {
                    A: "9",
                    B: "5",
                    C: "10",
                    D: "4"
                },
                correct: "A"
            },
            {
                question: "Minimum stacks needed to implement a Queue:",
                options: {
                    A: "1",
                    B: "2",
                    C: "3",
                    D: "4"
                },
                correct: "B"
            },
            {
                question: "Function to see top element without removing:",
                options: {
                    A: "Pop",
                    B: "Peek/Top",
                    C: "View",
                    D: "Scan"
                },
                correct: "B"
            },
            {
                question: "Balanced parenthesis check uses:",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Array",
                    D: "Sort"
                },
                correct: "A"
            },
            {
                question: "Stack is a _____ data structure.",
                options: {
                    A: "Linear",
                    B: "Non-linear",
                    C: "Hierarchical",
                    D: "Tree"
                },
                correct: "A"
            },
            {
                question: "\"Pop\" on empty stack is:",
                options: {
                    A: "Underflow",
                    B: "Overflow",
                    C: "Normal",
                    D: "Error"
                },
                correct: "A"
            },
            {
                question: "Maximum value of top in stack size $N$:",
                options: {
                    A: "$N$",
                    B: "$N-1$",
                    C: "$N+1$",
                    D: "0"
                },
                correct: "B"
            },
            {
                question: "Infix of +AB:",
                options: {
                    A: "A+B",
                    B: "AB+",
                    C: "B+A",
                    D: "+BA"
                },
                correct: "A"
            },
            {
                question: "Applications of Stack:",
                options: {
                    A: "Recursion",
                    B: "Undo",
                    C: "Expression Parsing",
                    D: "All"
                },
                correct: "D"
            },
            {
                question: "Space complexity of Stack with $n$ elements:",
                options: {
                    A: "$O(n)$",
                    B: "$O(1)$",
                    C: "$O(n^2)$",
                    D: "$O(\\log n)$"
                },
                correct: "A"
            }
        ]
    },
    step5: {
        name: "Queues (Linear & Circular)",
        description: "Queue data structures and their implementations",
        questions: [
            {
                question: "Which principle does a Queue follow?",
                options: {
                    A: "LIFO",
                    B: "FIFO",
                    C: "LILO",
                    D: "Priority"
                },
                correct: "B"
            },
            {
                question: "Insertion in a queue is called:",
                options: {
                    A: "Push",
                    B: "Pop",
                    C: "Enqueue",
                    D: "Dequeue"
                },
                correct: "C"
            },
            {
                question: "Deletion in a queue happens at the:",
                options: {
                    A: "Rear",
                    B: "Front",
                    C: "Middle",
                    D: "Top"
                },
                correct: "B"
            },
            {
                question: "A queue where elements can be added/removed from both ends is:",
                options: {
                    A: "Priority Queue",
                    B: "Circular Queue",
                    C: "Deque",
                    D: "Stack"
                },
                correct: "C"
            },
            {
                question: "In a linear queue (array), what is the initial value of Front and Rear?",
                options: {
                    A: "0",
                    B: "1",
                    C: "-1",
                    D: "NULL"
                },
                correct: "C"
            },
            {
                question: "Condition for Queue Overflow in a linear array of size $N$:",
                options: {
                    A: "rear == front",
                    B: "rear == N-1",
                    C: "front == 0",
                    D: "rear == 0"
                },
                correct: "B"
            },
            {
                question: "In a Circular Queue, the next position after rear is calculated as:",
                options: {
                    A: "rear + 1",
                    B: "(rear + 1) % size",
                    C: "rear - 1",
                    D: "front + 1"
                },
                correct: "B"
            },
            {
                question: "Time complexity of Dequeue operation:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "A"
            },
            {
                question: "Which data structure is used in a CPU Task Scheduler?",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Tree",
                    D: "Linked List"
                },
                correct: "B"
            },
            {
                question: "A \"Priority Queue\" processes elements based on:",
                options: {
                    A: "Arrival time",
                    B: "Importance/Value",
                    C: "Size",
                    D: "Random"
                },
                correct: "B"
            },
            {
                question: "What happens if you dequeue from an empty queue?",
                options: {
                    A: "Overflow",
                    B: "Underflow",
                    C: "Success",
                    D: "Garbage value"
                },
                correct: "B"
            },
            {
                question: "In a Linked List implementation of a Queue, front points to:",
                options: {
                    A: "Last node",
                    B: "First node",
                    C: "NULL",
                    D: "Middle node"
                },
                correct: "B"
            },
            {
                question: "To implement a Queue using Stacks, how many stacks are minimum?",
                options: {
                    A: "1",
                    B: "2",
                    C: "3",
                    D: "4"
                },
                correct: "B"
            },
            {
                question: "A Circular Queue avoids which problem of Linear Queues?",
                options: {
                    A: "Overflow",
                    B: "Underflow",
                    C: "Memory wastage",
                    D: "Slow speed"
                },
                correct: "C"
            },
            {
                question: "Complexity of Enqueue in a Circular Queue:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(n \\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "A"
            },
            {
                question: "\"Front\" is used for:",
                options: {
                    A: "Insertion",
                    B: "Deletion",
                    C: "Peeking",
                    D: "Both B & C"
                },
                correct: "D"
            },
            {
                question: "In a queue of 5 elements, if Rear is 4, is it necessarily full?",
                options: {
                    A: "Yes",
                    B: "No (if elements were dequeued)",
                    C: "Only in Circular",
                    D: "None"
                },
                correct: "B"
            },
            {
                question: "Which is a non-linear data structure?",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Tree",
                    D: "Array"
                },
                correct: "C"
            },
            {
                question: "(rear + 1) % size == front is the condition for:",
                options: {
                    A: "Queue Empty",
                    B: "Queue Full",
                    C: "Stack Full",
                    D: "List Empty"
                },
                correct: "B"
            },
            {
                question: "Breadth-First Search (BFS) uses:",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Tree",
                    D: "String"
                },
                correct: "B"
            }
        ]
    },
    step6: {
        name: "Binary Trees & BST",
        description: "Binary trees and binary search trees",
        questions: [
            {
                question: "Maximum children a node in a Binary Tree can have:",
                options: {
                    A: "1",
                    B: "2",
                    C: "0",
                    D: "3"
                },
                correct: "B"
            },
            {
                question: "A node with no children is called:",
                options: {
                    A: "Root",
                    B: "Internal",
                    C: "Leaf",
                    D: "Parent"
                },
                correct: "C"
            },
            {
                question: "The top-most node of a tree:",
                options: {
                    A: "Leaf",
                    B: "Root",
                    C: "Stem",
                    D: "Branch"
                },
                correct: "B"
            },
            {
                question: "Level of the root node is usually:",
                options: {
                    A: "0",
                    B: "1",
                    C: "-1",
                    D: "Both A or B"
                },
                correct: "D"
            },
            {
                question: "Traversal: Left -> Root -> Right is:",
                options: {
                    A: "Pre-order",
                    B: "In-order",
                    C: "Post-order",
                    D: "Level-order"
                },
                correct: "B"
            },
            {
                question: "Traversal: Root -> Left -> Right is:",
                options: {
                    A: "Pre-order",
                    B: "In-order",
                    C: "Post-order",
                    D: "Level-order"
                },
                correct: "A"
            },
            {
                question: "In a BST, the right child is always:",
                options: {
                    A: "Smaller than root",
                    B: "Larger than root",
                    C: "Equal",
                    D: "Negative"
                },
                correct: "B"
            },
            {
                question: "Complexity to search in a balanced BST:",
                options: {
                    A: "$O(n)$",
                    B: "$O(\\log n)$",
                    C: "$O(1)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "In-order traversal of a BST always gives:",
                options: {
                    A: "Random order",
                    B: "Descending order",
                    C: "Ascending order",
                    D: "Reverse order"
                },
                correct: "C"
            },
            {
                question: "Maximum nodes at level $L$ of a binary tree:",
                options: {
                    A: "$2^L$",
                    B: "$2L$",
                    C: "$L^2$",
                    D: "$2^{L-1}$"
                },
                correct: "A"
            },
            {
                question: "A Full Binary Tree has:",
                options: {
                    A: "All nodes with 0 or 2 children",
                    B: "All nodes with 1 child",
                    C: "One leaf only",
                    D: "No root"
                },
                correct: "A"
            },
            {
                question: "Height of a tree with $N$ nodes in worst case (Skewed):",
                options: {
                    A: "$O(\\log n)$",
                    B: "$O(n)$",
                    C: "$O(1)$",
                    D: "$O(n \\log n)$"
                },
                correct: "B"
            },
            {
                question: "Which traversal is used to delete a tree?",
                options: {
                    A: "Pre-order",
                    B: "In-order",
                    C: "Post-order",
                    D: "None"
                },
                correct: "C"
            },
            {
                question: "A tree where the height difference of left/right subtrees is $\\le 1$:",
                options: {
                    A: "BST",
                    B: "AVL Tree",
                    C: "Binary Tree",
                    D: "Complete Tree"
                },
                correct: "B"
            },
            {
                question: "In C, a tree node is represented using:",
                options: {
                    A: "Array",
                    B: "Struct with 2 pointers",
                    C: "Union",
                    D: "Pointer to array"
                },
                correct: "B"
            },
            {
                question: "Total nodes in a Complete Binary Tree of height $h$:",
                options: {
                    A: "$2^h - 1$",
                    B: "$2^{h+1} - 1$",
                    C: "$2h$",
                    D: "$h^2$"
                },
                correct: "B"
            },
            {
                question: "Searching in a skewed BST (worst case):",
                options: {
                    A: "$O(\\log n)$",
                    B: "$O(n)$",
                    C: "$O(1)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "Number of edges in a tree with $n$ nodes:",
                options: {
                    A: "$n$",
                    B: "$n+1$",
                    C: "$n-1$",
                    D: "$2n$"
                },
                correct: "C"
            },
            {
                question: "Which is not a type of Tree?",
                options: {
                    A: "B-Tree",
                    B: "AVL",
                    C: "Red-Black",
                    D: "Stack-Tree"
                },
                correct: "D"
            },
            {
                question: "Path from Root to a node is:",
                options: {
                    A: "Cycle",
                    B: "Unique",
                    C: "Multiple",
                    D: "Loop"
                },
                correct: "B"
            }
        ]
    },
    step7: {
        name: "Sorting Algorithms",
        description: "Various sorting algorithms and their complexities",
        questions: [
            {
                question: "Which sort compares adjacent elements and swaps them?",
                options: {
                    A: "Selection",
                    B: "Insertion",
                    C: "Bubble",
                    D: "Merge"
                },
                correct: "C"
            },
            {
                question: "Average time complexity of Bubble Sort:",
                options: {
                    A: "$O(n)$",
                    B: "$O(n^2)$",
                    C: "$O(\\log n)$",
                    D: "$O(n \\log n)$"
                },
                correct: "B"
            },
            {
                question: "Which sort finds the minimum and places it at the start?",
                options: {
                    A: "Selection",
                    B: "Bubble",
                    C: "Quick",
                    D: "Heap"
                },
                correct: "A"
            },
            {
                question: "Quick Sort uses which strategy?",
                options: {
                    A: "Greedy",
                    B: "Divide & Conquer",
                    C: "Backtracking",
                    D: "Dynamic"
                },
                correct: "B"
            },
            {
                question: "Pivot element is used in:",
                options: {
                    A: "Merge Sort",
                    B: "Quick Sort",
                    C: "Insertion Sort",
                    D: "Bubble Sort"
                },
                correct: "B"
            },
            {
                question: "Complexity of Merge Sort in all cases:",
                options: {
                    A: "$O(n^2)$",
                    B: "$O(n \\log n)$",
                    C: "$O(n)$",
                    D: "$O(\\log n)$"
                },
                correct: "B"
            },
            {
                question: "Which sort is the fastest for small, nearly sorted arrays?",
                options: {
                    A: "Quick",
                    B: "Insertion",
                    C: "Selection",
                    D: "Bubble"
                },
                correct: "B"
            },
            {
                question: "Worst-case complexity of Quick Sort:",
                options: {
                    A: "$O(n \\log n)$",
                    B: "$O(n^2)$",
                    C: "$O(n)$",
                    D: "$O(n^3)$"
                },
                correct: "B"
            },
            {
                question: "Space complexity of Merge Sort:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "Which sort is \"Stable\"?",
                options: {
                    A: "Quick",
                    B: "Merge",
                    C: "Heap",
                    D: "Selection"
                },
                correct: "B"
            },
            {
                question: "How many passes in Bubble Sort for $n$ elements?",
                options: {
                    A: "$n$",
                    B: "$n-1$",
                    C: "$1$",
                    D: "$\\log n$"
                },
                correct: "B"
            },
            {
                question: "Heap Sort uses which data structure?",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Binary Heap",
                    D: "BST"
                },
                correct: "C"
            },
            {
                question: "Which sorting is internal (uses only RAM)?",
                options: {
                    A: "External Sort",
                    B: "Quick Sort",
                    C: "Tape Sort",
                    D: "Disk Sort"
                },
                correct: "B"
            },
            {
                question: "Worst case of Insertion Sort:",
                options: {
                    A: "Array is sorted",
                    B: "Array is reverse sorted",
                    C: "Array is random",
                    D: "All same"
                },
                correct: "B"
            },
            {
                question: "In Selection Sort, number of swaps is:",
                options: {
                    A: "$O(n)$",
                    B: "$O(n^2)$",
                    C: "$O(1)$",
                    D: "$O(\\log n)$"
                },
                correct: "A"
            },
            {
                question: "\"Divide and Conquer\" is NOT used in:",
                options: {
                    A: "Merge Sort",
                    B: "Quick Sort",
                    C: "Bubble Sort",
                    D: "Binary Search"
                },
                correct: "C"
            },
            {
                question: "Complexity of Heap Sort:",
                options: {
                    A: "$O(n^2)$",
                    B: "$O(n \\log n)$",
                    C: "$O(n)$",
                    D: "$O(1)$"
                },
                correct: "B"
            },
            {
                question: "Best case of Bubble Sort (optimized):",
                options: {
                    A: "$O(n)$",
                    B: "$O(n^2)$",
                    C: "$O(1)$",
                    D: "$O(\\log n)$"
                },
                correct: "A"
            },
            {
                question: "Sort that uses a \"Gap\" (Shell Sort):",
                options: {
                    A: "Quick",
                    B: "Shell",
                    C: "Radix",
                    D: "Bucket"
                },
                correct: "B"
            },
            {
                question: "Sorting based on digits/place value:",
                options: {
                    A: "Quick",
                    B: "Merge",
                    C: "Radix",
                    D: "Heap"
                },
                correct: "C"
            }
        ]
    },
    step8: {
        name: "Searching & Hashing",
        description: "Search algorithms and hashing techniques",
        questions: [
            {
                question: "Binary search requires:",
                options: {
                    A: "Unsorted data",
                    B: "Sorted data",
                    C: "Linked list",
                    D: "Stack"
                },
                correct: "B"
            },
            {
                question: "Worst case of Linear Search:",
                options: {
                    A: "$O(1)$",
                    B: "$O(\\log n)$",
                    C: "$O(n)$",
                    D: "$O(n^2)$"
                },
                correct: "C"
            },
            {
                question: "Midpoint formula in Binary Search:",
                options: {
                    A: "(low + high) / 2",
                    B: "low + high",
                    C: "high - low",
                    D: "low * high"
                },
                correct: "A"
            },
            {
                question: "Time complexity of Binary Search:",
                options: {
                    A: "$O(n)$",
                    B: "$O(\\log n)$",
                    C: "$O(n^2)$",
                    D: "$O(1)$"
                },
                correct: "B"
            },
            {
                question: "Searching an element in a Hash Table (Avg):",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "A"
            },
            {
                question: "What is a \"Collision\" in Hashing?",
                options: {
                    A: "Two keys same index",
                    B: "One key two indices",
                    C: "Table full",
                    D: "Key not found"
                },
                correct: "A"
            },
            {
                question: "Technique to resolve collisions:",
                options: {
                    A: "Linear Probing",
                    B: "Chaining",
                    C: "Double Hashing",
                    D: "All of above"
                },
                correct: "D"
            },
            {
                question: "h(k) = k % size is which hash function?",
                options: {
                    A: "Division method",
                    B: "Mid-square",
                    C: "Folding",
                    D: "Multiplication"
                },
                correct: "A"
            },
            {
                question: "Best case of Linear Search:",
                options: {
                    A: "$O(n)$",
                    B: "$O(1)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "Binary Search uses:",
                options: {
                    A: "Iteration",
                    B: "Recursion",
                    C: "Both A & B",
                    D: "None"
                },
                correct: "C"
            },
            {
                question: "Which is faster for 1 million sorted items?",
                options: {
                    A: "Linear Search",
                    B: "Binary Search",
                    C: "Bubble Sort",
                    D: "Selection Sort"
                },
                correct: "B"
            },
            {
                question: "\"Load Factor\" in Hashing is:",
                options: {
                    A: "n / m",
                    B: "n + m",
                    C: "n * m",
                    D: "m / n"
                },
                correct: "A"
            },
            {
                question: "Linear Probing is a type of:",
                options: {
                    A: "Open Addressing",
                    B: "Chaining",
                    C: "Sorting",
                    D: "Searching"
                },
                correct: "A"
            },
            {
                question: "Search time in a Linked List:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(\\log n)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "If target > arr[mid], new low becomes:",
                options: {
                    A: "mid",
                    B: "mid - 1",
                    C: "mid + 1",
                    D: "0"
                },
                correct: "C"
            },
            {
                question: "Hashing is used in:",
                options: {
                    A: "Databases",
                    B: "Compilers",
                    C: "Caching",
                    D: "All of above"
                },
                correct: "D"
            },
            {
                question: "A perfect hash function has:",
                options: {
                    A: "No collisions",
                    B: "Many collisions",
                    C: "One index",
                    D: "No keys"
                },
                correct: "A"
            },
            {
                question: "Binary search cannot be applied directly to:",
                options: {
                    A: "Sorted Array",
                    B: "Singly Linked List",
                    C: "Dynamic Array",
                    D: "Vector"
                },
                correct: "B"
            },
            {
                question: "Primary clustering occurs in:",
                options: {
                    A: "Chaining",
                    B: "Linear Probing",
                    C: "Quadratic Probing",
                    D: "BST"
                },
                correct: "B"
            },
            {
                question: "Interpolation Search is best for:",
                options: {
                    A: "Random data",
                    B: "Uniformly distributed sorted data",
                    C: "Strings",
                    D: "Unsorted data"
                },
                correct: "B"
            }
        ]
    },
    step9: {
        name: "Graphs",
        description: "Graph data structures and algorithms",
        questions: [
            {
                question: "A collection of vertices and edges:",
                options: {
                    A: "Tree",
                    B: "Graph",
                    C: "Heap",
                    D: "Stack"
                },
                correct: "B"
            },
            {
                question: "A graph with directions on edges:",
                options: {
                    A: "Undirected",
                    B: "Directed (Digraph)",
                    C: "Simple",
                    D: "Complete"
                },
                correct: "B"
            },
            {
                question: "Degree of a vertex is:",
                options: {
                    A: "Number of edges",
                    B: "Number of nodes",
                    C: "Weight",
                    D: "Value"
                },
                correct: "A"
            },
            {
                question: "Which algorithm finds the Shortest Path?",
                options: {
                    A: "Prim's",
                    B: "Dijkstra's",
                    C: "Kruskal's",
                    D: "DFS"
                },
                correct: "B"
            },
            {
                question: "BFS (Breadth-First Search) uses:",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "Heap",
                    D: "Array"
                },
                correct: "B"
            },
            {
                question: "DFS (Depth-First Search) uses:",
                options: {
                    A: "Stack",
                    B: "Queue",
                    C: "BST",
                    D: "List"
                },
                correct: "A"
            },
            {
                question: "Adjacency Matrix for $V$ vertices is of size:",
                options: {
                    A: "$V \\times 1$",
                    B: "$V \\times V$",
                    C: "$V-1$",
                    D: "$2V$"
                },
                correct: "B"
            },
            {
                question: "A graph is \"Connected\" if:",
                options: {
                    A: "All nodes have edges",
                    B: "Path exists between any two nodes",
                    C: "It is a tree",
                    D: "No cycles"
                },
                correct: "B"
            },
            {
                question: "Minimum Spanning Tree (MST) algorithms:",
                options: {
                    A: "Prim's & Kruskal's",
                    B: "Dijkstra's",
                    C: "Bellman-Ford",
                    D: "BFS"
                },
                correct: "A"
            },
            {
                question: "A cycle in a graph is:",
                options: {
                    A: "Path starting/ending at same node",
                    B: "A leaf",
                    C: "A root",
                    D: "A directed edge"
                },
                correct: "A"
            },
            {
                question: "Which is more space-efficient for sparse graphs?",
                options: {
                    A: "Adjacency Matrix",
                    B: "Adjacency List",
                    C: "Both",
                    D: "Array"
                },
                correct: "B"
            },
            {
                question: "Complexity of BFS (Adjacency List):",
                options: {
                    A: "$O(V+E)$",
                    B: "$O(V^2)$",
                    C: "$O(1)$",
                    D: "$O(\\log V)$"
                },
                correct: "A"
            },
            {
                question: "Topological Sort is for:",
                options: {
                    A: "Any graph",
                    B: "DAG (Directed Acyclic Graph)",
                    C: "Undirected",
                    D: "Trees"
                },
                correct: "B"
            },
            {
                question: "Maximum edges in undirected graph with $n$ nodes:",
                options: {
                    A: "$n(n-1)$",
                    B: "$n(n-1)/2$",
                    C: "$n^2$",
                    D: "$n-1$"
                },
                correct: "B"
            },
            {
                question: "A graph with no cycles is:",
                options: {
                    A: "Complete",
                    B: "Acyclic",
                    C: "Weighted",
                    D: "Loop"
                },
                correct: "B"
            },
            {
                question: "\"Handshaking Lemma\" relates:",
                options: {
                    A: "Vertices and Edges",
                    B: "Degrees and Edges",
                    C: "Paths and Cycles",
                    D: "Trees and Roots"
                },
                correct: "B"
            },
            {
                question: "Kruskal's algorithm uses:",
                options: {
                    A: "Greedy",
                    B: "Dynamic",
                    C: "Backtracking",
                    D: "Divide & Conquer"
                },
                correct: "A"
            },
            {
                question: "Complexity of Dijkstra's:",
                options: {
                    A: "$O(E \\log V)$",
                    B: "$O(V^2)$",
                    C: "$O(V+E)$",
                    D: "$O(E^2)$"
                },
                correct: "A"
            },
            {
                question: "An isolated vertex has degree:",
                options: {
                    A: "1",
                    B: "0",
                    C: "$n$",
                    D: "-1"
                },
                correct: "B"
            },
            {
                question: "Graph traversal used to find connected components:",
                options: {
                    A: "BFS only",
                    B: "DFS only",
                    C: "Both A & B",
                    D: "None"
                },
                correct: "C"
            }
        ]
    },
    step10: {
        name: "Algorithms & Complexity",
        description: "Algorithm analysis and complexity theory",
        questions: [
            {
                question: "Big-O notation describes:",
                options: {
                    A: "Best case",
                    B: "Worst case",
                    C: "Average case",
                    D: "Exact time"
                },
                correct: "B"
            },
            {
                question: "$O(1)$ means:",
                options: {
                    A: "Linear time",
                    B: "Constant time",
                    C: "Logarithmic time",
                    D: "Quadratic time"
                },
                correct: "B"
            },
            {
                question: "Space complexity refers to:",
                options: {
                    A: "Disk space",
                    B: "RAM/Memory used",
                    C: "CPU speed",
                    D: "Code length"
                },
                correct: "B"
            },
            {
                question: "Complexity of a single loop 0 to n:",
                options: {
                    A: "$O(1)$",
                    B: "$O(n)$",
                    C: "$O(n^2)$",
                    D: "$O(\\log n)$"
                },
                correct: "B"
            },
            {
                question: "\"Memoization\" is a key part of:",
                options: {
                    A: "Greedy",
                    B: "Dynamic Programming",
                    C: "Sorting",
                    D: "Searching"
                },
                correct: "B"
            },
            {
                question: "Best case of Quick Sort:",
                options: {
                    A: "$O(n^2)$",
                    B: "$O(n \\log n)$",
                    C: "$O(n)$",
                    D: "$O(1)$"
                },
                correct: "B"
            },
            {
                question: "Time-Space tradeoff means:",
                options: {
                    A: "More space = Less time",
                    B: "More time = More space",
                    C: "No relation",
                    D: "Code size"
                },
                correct: "A"
            },
            {
                question: "Recursive Fibonacci complexity (without DP):",
                options: {
                    A: "$O(n)$",
                    B: "$O(2^n)$",
                    C: "$O(\\log n)$",
                    D: "$O(1)$"
                },
                correct: "B"
            },
            {
                question: "Which is faster? $O(n)$ or $O(\\log n)$:",
                options: {
                    A: "$O(n)$",
                    B: "$O(\\log n)$",
                    C: "Same",
                    D: "Depends on $n$"
                },
                correct: "B"
            },
            {
                question: "The malloc() function is in which header?",
                options: {
                    A: "stdio.h",
                    B: "stdlib.h",
                    C: "conio.h",
                    D: "string.h"
                },
                correct: "B"
            },
            {
                question: "An algorithm is:",
                options: {
                    A: "Step-by-step procedure",
                    B: "A program",
                    C: "A computer",
                    D: "A data structure"
                },
                correct: "A"
            },
            {
                question: "\"Divide and Conquer\" involves:",
                options: {
                    A: "Divide, Conquer, Combine",
                    B: "Sort, Search",
                    C: "Input, Output",
                    D: "Loops"
                },
                correct: "A"
            },
            {
                question: "Worst case of Binary Search:",
                options: {
                    A: "$O(n)$",
                    B: "$O(\\log n)$",
                    C: "$O(1)$",
                    D: "$O(n^2)$"
                },
                correct: "B"
            },
            {
                question: "Which growth rate is the slowest?",
                options: {
                    A: "$O(n!)$",
                    B: "$O(2^n)$",
                    C: "$O(n^2)$",
                    D: "$O(n)$"
                },
                correct: "D"
            },
            {
                question: "8-Queens problem is solved using:",
                options: {
                    A: "Greedy",
                    B: "Backtracking",
                    C: "Sorting",
                    D: "Hashing"
                },
                correct: "B"
            },
            {
                question: "Knapsack problem (0/1) is solved by:",
                options: {
                    A: "Greedy",
                    B: "Dynamic Programming",
                    C: "BFS",
                    D: "DFS"
                },
                correct: "B"
            },
            {
                question: "Complexity of $O(3n^2 + 5n + 2)$ is:",
                options: {
                    A: "$O(n^2)$",
                    B: "$O(n)$",
                    C: "$O(1)$",
                    D: "$O(3n^2)$"
                },
                correct: "A"
            },
            {
                question: "Tower of Hanoi for $n$ disks takes:",
                options: {
                    A: "$2^n - 1$ steps",
                    B: "$n$ steps",
                    C: "$n^2$ steps",
                    D: "$\\log n$ steps"
                },
                correct: "A"
            },
            {
                question: "Master Theorem is used for:",
                options: {
                    A: "Recurrence relations",
                    B: "Sorting",
                    C: "Graphs",
                    D: "Hashing"
                },
                correct: "A"
            },
            {
                question: "If $n=1000$, $O(\\log n)$ (base 2) is approx:",
                options: {
                    A: "1000",
                    B: "10",
                    C: "100",
                    D: "500"
                },
                correct: "B"
            }
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = dsaCQuestions;
}
