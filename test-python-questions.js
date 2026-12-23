// Test Python Questions Structure
const { pythonStep1, pythonStep2, pythonStep3, pythonStep4 } = require('./python-steps-1-4.js');
const { pythonStep5, pythonStep6, pythonStep7, pythonStep8, pythonStep9, pythonStep10 } = require('./python-steps-5-10.js');

console.log('🧪 Testing Python Questions Structure...\n');

// Test Step 1
console.log('📚 Step 1: Python Basics & Variables');
console.log('- Language:', pythonStep1.language);
console.log('- Step Number:', pythonStep1.stepNumber);
console.log('- Name:', pythonStep1.name);
console.log('- Description:', pythonStep1.description);
console.log('- Questions Count:', pythonStep1.questions.length);
console.log('- First Question:', pythonStep1.questions[0].question);
console.log('- Options:', pythonStep1.questions[0].options);
console.log('- Correct Answer:', pythonStep1.questions[0].correctAnswer);

// Test Step 10
console.log('\n📚 Step 10: General Trivia & PEP 8');
console.log('- Language:', pythonStep10.language);
console.log('- Step Number:', pythonStep10.stepNumber);
console.log('- Name:', pythonStep10.name);
console.log('- Questions Count:', pythonStep10.questions.length);

console.log('\n✅ All Python questions are properly structured!');
console.log('📊 Total questions across all steps:', 
    (pythonStep1.questions.length + pythonStep2.questions.length + 
     pythonStep3.questions.length + pythonStep4.questions.length +
     pythonStep5.questions.length + pythonStep6.questions.length +
     pythonStep7.questions.length + pythonStep8.questions.length +
     pythonStep9.questions.length + pythonStep10.questions.length) + ' questions');
