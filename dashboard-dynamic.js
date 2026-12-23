// Dynamic Dashboard Script - Loads dataset names from API
const API_BASE = 'http://localhost:3005';

// Function to load quiz data from API
async function loadQuizData(language, stepNumber) {
    try {
        const response = await fetch(`${API_BASE}/api/quiz/status/${language}`);
        const data = await response.json();
        
        if (data.availableSteps && data.availableSteps.includes(stepNumber)) {
            // Load the specific quiz step
            const quizResponse = await fetch(`${API_BASE}/api/quiz/get-step/${language}/${stepNumber}`);
            const quizData = await quizResponse.json();
            return quizData;
        }
        return null;
    } catch (error) {
        console.error('Error loading quiz data:', error);
        return null;
    }
}

// Function to update dashboard with dynamic dataset names
function updateDashboardWithDynamicNames() {
    // Update step names array based on selected language
    const stepNames = {
        'C': [
            "Basics, Data Types & Operators",
            "Control Flow (If, Switch, Loops)",
            "Functions and Scope",
            "Arrays and Strings",
            "Pointers (Part 1)",
            "Pointers (Advanced) and Memory Allocation",
            "Structures and Unions",
            "File Handling",
            "Preprocessor and Macros",
            "Advanced Topics and Miscellaneous"
        ],
        'Java': [
            "Java Basics & JVM Architecture",
            "Operators & Control Statements",
            "Object-Oriented Programming (Classes & Objects)",
            "Strings, Arrays & Wrappers",
            "Exception Handling",
            "Collections Framework",
            "Multithreading",
            "I/O Streams & File Handling",
            "Java 8+ Features",
            "JDBC & Advanced Concepts"
        ],
        'Python': [
            "Python Basics & Syntax",
            "Data Types & Variables",
            "Control Flow & Loops",
            "Functions & Modules",
            "Lists & Tuples",
            "Dictionaries & Sets",
            "File Handling & I/O",
            "Object-Oriented Programming",
            "Exception Handling",
            "Advanced Python Features",
            "Web Development with Django",
            "Data Science & NumPy",
            "Machine Learning & AI"
        ],
        'DSA_C': [
            "Arrays & Pointers",
            "Singly Linked Lists",
            "Doubly & Circular Lists",
            "Stacks",
            "Queues (Linear & Circular)",
            "Binary Trees & BST",
            "Sorting Algorithms",
            "Searching & Hashing",
            "Graphs",
            "Algorithms & Complexity"
        ]
    };
    
    // Update all step name references in the dashboard
    const currentLanguage = localStorage.getItem('selectedLanguage') || 'C';
    const currentStepNames = stepNames[currentLanguage] || stepNames['C'];
    
    // Update step display elements
    document.querySelectorAll('.step-content h4').forEach((element, index) => {
        if (element && currentStepNames[index]) {
            element.textContent = `Step ${index + 1}: ${currentStepNames[index]}`;
        }
    });
    
    // Update navigation titles
    const languageTitles = {
        'C': 'C Programming',
        'Java': 'Java Programming',
        'Python': 'Python Programming',
        'DSA_C': 'DSA in C'
    };
    
    // Update page title
    const pageTitle = document.querySelector('title');
    if (pageTitle) {
        pageTitle.textContent = `PlacementPrep - ${languageTitles[currentLanguage] || 'Student'} Dashboard`;
    }
    
    // Update navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const text = item.textContent;
        if (text.includes('Roadmap')) {
            item.textContent = text.replace('Roadmap', `${languageTitles[currentLanguage] || 'Programming'} Roadmap`);
        }
    });
    
    // Update quiz loading function
    window.loadQuizData = loadQuizData;
}

// Function to start quiz with dynamic dataset name
async function startQuiz(language, stepNumber) {
    const quizData = await loadQuizData(language, stepNumber);
    if (quizData) {
        // Store current quiz data
        localStorage.setItem('currentQuiz', JSON.stringify(quizData));
        localStorage.setItem('currentLanguage', language);
        localStorage.setItem('currentStep', stepNumber);
        
        // Update UI
        updateDashboardWithDynamicNames();
        
        // Switch to quiz view
        switchView('quiz');
        
        // Render quiz
        renderQuiz();
    } else {
        alert('Quiz data not available for this step');
    }
}

// Initialize dynamic dashboard
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardWithDynamicNames();
});

// Export functions for use in HTML
window.updateDashboardWithDynamicNames = updateDashboardWithDynamicNames;
window.startQuiz = startQuiz;
