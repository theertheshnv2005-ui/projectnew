// Script to add Step 6: Pointers (Advanced) and Memory Allocation
const axios = require('axios');

const BASE_URL = 'http://localhost:3005';

const step6 = {
    language: "C",
    stepNumber: 6,
    name: "Pointers (Advanced) and Memory Allocation",
    description: "Advanced pointer concepts, memory allocation functions, and dynamic memory management",
    questions: [
        {
            question: "malloc() stands for:",
            options: { A: "Memory allocation", B: "Main allocation", C: "Map allocation", D: "Member allocation" },
            correctAnswer: "A",
            explanation: "malloc allocates memory dynamically"
        },
        {
            question: "Function that allocates and clears memory (sets to 0):",
            options: { A: "malloc()", B: "calloc()", C: "realloc()", D: "free()" },
            correctAnswer: "B",
            explanation: "calloc allocates and initializes memory to zero"
        },
        {
            question: "Function to resize allocated memory:",
            options: { A: "malloc()", B: "setsize()", C: "realloc()", D: "resize()" },
            correctAnswer: "C",
            explanation: "realloc changes the size of allocated memory"
        },
        {
            question: "Which function releases allocated memory?",
            options: { A: "delete()", B: "remove()", C: "free()", D: "clear()" },
            correctAnswer: "C",
            explanation: "free() releases dynamically allocated memory"
        },
        {
            question: "Memory allocated by malloc is in:",
            options: { A: "Stack", B: "Heap", C: "Data segment", D: "Code segment" },
            correctAnswer: "B",
            explanation: "malloc allocates memory from heap"
        },
        {
            question: "What does malloc() return on failure?",
            options: { A: "0", B: "NULL", C: "Garbage", D: "-1" },
            correctAnswer: "B",
            explanation: "malloc returns NULL when allocation fails"
        },
        {
            question: "calloc(n, size) parameters are:",
            options: { A: "Number of items and size each", B: "Total size", C: "Name and size", D: "Pointer and size" },
            correctAnswer: "A",
            explanation: "calloc takes count and size of each item"
        },
        {
            question: "What is a memory leak?",
            options: { A: "RAM physical damage", B: "Unreleased dynamic memory", C: "Pointer to NULL", D: "Stack overflow" },
            correctAnswer: "B",
            explanation: "Memory leak occurs when allocated memory is not freed"
        },
        {
            question: "Function to allocate memory during runtime:",
            options: { A: "Static", B: "Dynamic", C: "Automatic", D: "Local" },
            correctAnswer: "B",
            explanation: "Dynamic allocation happens during program execution"
        },
        {
            question: "Dereferencing a void* requires:",
            options: { A: "free()", B: "malloc()", C: "Typecasting", D: "realloc()" },
            correctAnswer: "C",
            explanation: "void* must be cast to specific type before dereferencing"
        },
        {
            question: "free(p) requires p to be:",
            options: { A: "Pointer to stack", B: "Pointer to heap", C: "NULL only", D: "Any variable" },
            correctAnswer: "B",
            explanation: "free() only works with heap-allocated memory"
        },
        {
            question: "Where are malloc, calloc defined?",
            options: { A: "stdio.h", B: "string.h", C: "stdlib.h", D: "math.h" },
            correctAnswer: "C",
            explanation: "Memory allocation functions are in stdlib.h"
        },
        {
            question: "Can realloc move memory to a new location?",
            options: { A: "Yes", B: "No", C: "Only for chars", D: "Only if memory is full" },
            correctAnswer: "A",
            explanation: "realloc may move memory to new location"
        },
        {
            question: "What is the return type of malloc?",
            options: { A: "int*", B: "char*", C: "void*", D: "double*" },
            correctAnswer: "C",
            explanation: "malloc returns void pointer to allocated memory"
        },
        {
            question: "Total size in malloc is passed as:",
            options: { A: "Single argument", B: "Two arguments", C: "Bytes only", D: "A & C both" },
            correctAnswer: "D",
            explanation: "malloc takes single argument: total bytes needed"
        },
        {
            question: "Segment where local variables reside:",
            options: { A: "Heap", B: "Stack", C: "BSS", D: "Text" },
            correctAnswer: "B",
            explanation: "Local variables are stored in stack segment"
        },
        {
            question: "If p = malloc(10); p = NULL; what happened?",
            options: { A: "Memory freed", B: "Memory leak", C: "Correct code", D: "Syntax error" },
            correctAnswer: "B",
            explanation: "Allocated memory is lost - this is a memory leak"
        },
        {
            question: "realloc(ptr, 0) is equivalent to:",
            options: { A: "malloc", B: "free", C: "calloc", D: "No change" },
            correctAnswer: "B",
            explanation: "realloc with size 0 frees the memory"
        },
        {
            question: "calloc is generally _____ than malloc.",
            options: { A: "Faster", B: "Slower", C: "Same speed", D: "More memory efficient" },
            correctAnswer: "B",
            explanation: "calloc is slower due to initialization overhead"
        },
        {
            question: "sizeof a pointer on a 64-bit system is typically:",
            options: { A: "4 Bytes", B: "8 Bytes", C: "2 Bytes", D: "16 Bytes" },
            correctAnswer: "B",
            explanation: "Pointers are 8 bytes on 64-bit systems"
        }
       
    ]
};

// Function to add Step 6 questions
async function addStep6Questions() {
    try {
        console.log('Adding Step 6: Pointers (Advanced) and Memory Allocation...');
        
        const response = await axios.post(`${BASE_URL}/api/quiz/add-questions`, step6);
        
        if (response.status === 201) {
            console.log(`✅ Successfully added ${response.data.totalQuestions} questions for Step 6`);
            console.log(`   Message: ${response.data.message}`);
        } else {
            console.log(`❌ Failed to add questions for Step 6`);
            console.log(`   Error: ${response.data?.message || 'Unknown error'}`);
        }
    } catch (error) {
        console.log('❌ Error adding Step 6:', error.message);
    }
}

// Run the function
addStep6Questions().catch(console.error);
