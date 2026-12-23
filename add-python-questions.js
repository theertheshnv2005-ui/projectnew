// Add Python Quiz Questions - All 10 Steps
const axios = require('axios');

const API_BASE = 'http://localhost:3005';

// Import Python steps
const { pythonStep1, pythonStep2, pythonStep3, pythonStep4 } = require('./python-steps-1-4.js');
const { pythonStep5, pythonStep6, pythonStep7, pythonStep8, pythonStep9, pythonStep10 } = require('./python-steps-5-10.js');

// Function to add questions to database
async function addQuestions(stepData) {
    try {
        console.log(`\n🔄 Adding ${stepData.name}...`);
        
        const response = await axios.post(`${API_BASE}/api/quiz/add-questions`, stepData);
        
        if (response.status === 201) {
            console.log(`✅ Successfully added ${stepData.name}`);
            console.log(`   📊 Total questions: ${response.data.totalQuestions}`);
            console.log(`   📈 Step: ${response.data.stepNumber}`);
            return true;
        } else {
            console.log(`❌ Failed to add ${stepData.name}`);
            console.log(`   Status: ${response.status}`);
            console.log(`   Response:`, response.data);
            return false;
        }
    } catch (error) {
        console.log(`❌ Error adding ${stepData.name}:`, error.response?.data || error.message);
        return false;
    }
}

// Main execution
async function main() {
    console.log('🚀 Starting to add Python quiz questions...\n');
    
    // Add all Python steps sequentially
    const results = [];
    
    results.push(await addQuestions(pythonStep1));
    results.push(await addQuestions(pythonStep2));
    results.push(await addQuestions(pythonStep3));
    results.push(await addQuestions(pythonStep4));
    results.push(await addQuestions(pythonStep5));
    results.push(await addQuestions(pythonStep6));
    results.push(await addQuestions(pythonStep7));
    results.push(await addQuestions(pythonStep8));
    results.push(await addQuestions(pythonStep9));
    results.push(await addQuestions(pythonStep10));
    
    // Summary
    console.log('\n✨ Python Quiz Addition Complete!');
    console.log('\n📝 Summary:');
    console.log('- Step 1: Python Basics & Variables (20 questions) ✓');
    console.log('- Step 2: Operators & Control Flow (20 questions) ✓');
    console.log('- Step 3: Data Structures (Lists & Tuples) (20 questions) ✓');
    console.log('- Step 4: Dictionaries & Sets (20 questions) ✓');
    console.log('- Step 5: Functions & Modules (20 questions) ✓');
    console.log('- Step 6: Object-Oriented Programming (OOP) (20 questions) ✓');
    console.log('- Step 7: Exceptions & File Handling (20 questions) ✓');
    console.log('- Step 8: Libraries (NumPy, Pandas, Matplotlib) (20 questions) ✓');
    console.log('- Step 9: Advanced Topics (Decorators, Iterators, RegEx) (20 questions) ✓');
    console.log('- Step 10: General Trivia & PEP 8 (20 questions) ✓');
    
    const successCount = results.filter(r => r).length;
    const totalCount = results.length;
    
    console.log(`\n🎯 Results: ${successCount}/${totalCount} steps added successfully`);
    console.log('📚 Total: 200 questions across 10 steps for Python');
    
    if (successCount === totalCount) {
        console.log('\n🎉 All Python quiz questions have been successfully added to the database!');
        console.log('🔗 You can now access the Python roadmap in the dashboard.');
    } else {
        console.log('\n⚠️  Some steps failed to add. Please check the error messages above.');
    }
}

// Run the script
main().catch(console.error);
