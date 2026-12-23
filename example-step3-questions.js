// Example: How to add questions for Step 3
// This shows you the format for providing questions

const step3Questions = {
    language: "C",
    stepNumber: 3,
    name: "Functions and Recursion",
    description: "Function concepts, parameters, return values, and recursive functions",
    questions: [
        {
            question: "What is the default return type of a function in C if no return type is specified?",
            options: {
                A: "int",
                B: "void",
                C: "float",
                D: "Error - return type is mandatory"
            },
            correctAnswer: "A",
            explanation: "In older C versions, int is the default return type if not specified"
        },
        {
            question: "Which of the following is true about function parameters?",
            options: {
                A: "Parameters are passed by value by default",
                B: "Parameters are passed by reference by default",
                C: "Parameters can only be passed by reference",
                D: "Parameters are optional in C functions"
            },
            correctAnswer: "A",
            explanation: "C uses pass-by-value by default for all parameters"
        },
        {
            question: "What is recursion?",
            options: {
                A: "A function that calls itself",
                B: "A function that calls another function",
                C: "A loop structure",
                D: "A conditional statement"
            },
            correctAnswer: "A",
            explanation: "Recursion is when a function calls itself directly or indirectly"
        },
        {
            question: "Which header file is required for malloc() function?",
            options: {
                A: "stdio.h",
                B: "stdlib.h",
                C: "string.h",
                D: "math.h"
            },
            correctAnswer: "B",
            explanation: "stdlib.h contains memory allocation functions like malloc()"
        },
        {
            question: "What does the 'static' keyword do when used with a local variable?",
            options: {
                A: "Makes the variable constant",
                B: "Preserves the variable's value between function calls",
                C: "Makes the variable global",
                D: "Initializes the variable to zero"
            },
            correctAnswer: "B",
            explanation: "Static local variables retain their value between function calls"
        }
        // Add more questions as needed...
    ]
};

// Example of how to send this to your API:
// POST to http://localhost:3005/api/quiz/add-questions
// Content-Type: application/json
// Body: step3Questions

console.log('Example questions for Step 3:');
console.log(JSON.stringify(step3Questions, null, 2));
console.log('\nTo add these questions, send a POST request to:');
console.log('http://localhost:3005/api/quiz/add-questions');
console.log('With the above JSON as the request body');
