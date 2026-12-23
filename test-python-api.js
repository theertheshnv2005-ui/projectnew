// Test Python Step API
const axios = require('axios');

const API_BASE = 'http://localhost:3005';

async function testPythonStep1() {
    console.log('🧪 Testing Python Step 1 API...\n');
    
    try {
        // Test getting Python Step 1
        const response = await axios.get(`${API_BASE}/api/quiz/get-step/Python/1`);
        const stepData = response.data;
        
        console.log('✅ Python Step 1 API Working!');
        console.log('📚 Dataset Name:', stepData.name);
        console.log('📝 Description:', stepData.description);
        console.log('📊 Total Questions:', stepData.totalQuestions);
        console.log('🎯 First Question:', stepData.questions[0].question);
        console.log('✅ Correct Answer:', stepData.questions[0].correctAnswer);
        console.log('📖 Explanation:', stepData.questions[0].explanation);
        
        return true;
    } catch (error) {
        console.log('❌ Error testing Python Step 1:', error.response?.data || error.message);
        return false;
    }
}

testPythonStep1();
