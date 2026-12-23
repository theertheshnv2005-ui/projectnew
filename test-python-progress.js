// Test Python Progress API
const axios = require('axios');

const API_BASE = 'http://localhost:3005';

async function testPythonProgress() {
    console.log('🧪 Testing Python Progress API...\n');
    
    const testUserId = 'test_python_user';
    
    try {
        // Test getting initial progress
        console.log('📊 Testing initial progress...');
        const initialProgress = await axios.get(`${API_BASE}/api/progress/${testUserId}/Python`);
        console.log('✅ Initial Progress:', initialProgress.data);
        
        // Test submitting a quiz
        console.log('\n✍️ Testing quiz submission...');
        const submissionResponse = await axios.post(`${API_BASE}/api/quiz/submit`, {
            userId: testUserId,
            language: 'Python',
            stepNumber: 1,
            answers: ['B', 'C', 'A', 'C', 'B', 'C', 'C', 'B', 'C', 'B', 'C', 'B', 'B', 'D', 'C', 'B', 'C', 'C', 'B', 'A']
        });
        
        console.log('✅ Quiz Submission Result:', {
            score: submissionResponse.data.score,
            totalQuestions: submissionResponse.data.totalQuestions,
            passed: submissionResponse.data.passed,
            nextStepUnlocked: submissionResponse.data.nextStepUnlocked,
            currentStep: submissionResponse.data.currentStep
        });
        
        // Test getting updated progress
        console.log('\n📈 Testing updated progress...');
        const updatedProgress = await axios.get(`${API_BASE}/api/progress/${testUserId}/Python`);
        console.log('✅ Updated Progress:', updatedProgress.data);
        
        return true;
    } catch (error) {
        console.log('❌ Error testing Python progress:', error.response?.data || error.message);
        return false;
    }
}

testPythonProgress();
