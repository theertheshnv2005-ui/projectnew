// Test with different user ID to simulate actual user
const axios = require('axios');

const API_BASE = 'http://localhost:3005';

// Use a user ID that might match your actual logged-in user
const testUserId = '1234567890'; // Common MongoDB ID format

async function testWithDifferentUserId() {
    console.log('🧪 Testing with different user ID...\n');
    
    try {
        // Step 1: Check initial progress
        console.log('📊 1. Checking initial Java progress for user:', testUserId);
        try {
            const initialProgress = await axios.get(`${API_BASE}/api/progress/${testUserId}/Java`);
            console.log('Initial progress:', JSON.stringify(initialProgress.data, null, 2));
        } catch (error) {
            console.log('No initial progress found (expected for new user)');
        }
        
        // Step 2: Submit quiz with passing answers
        console.log('\n✅ 2. Submitting Java Step 1 quiz with passing answers...');
        
        // Get quiz data first
        const quizResponse = await axios.get(`${API_BASE}/api/quiz/get-step/Java/1`);
        const correctAnswers = quizResponse.data.questions.map(q => q.correctAnswer);
        
        const submitResponse = await axios.post(`${API_BASE}/api/quiz/submit`, {
            userId: testUserId,
            language: 'Java',
            stepNumber: 1,
            answers: correctAnswers
        });
        
        console.log('Quiz submission result:');
        console.log('- Score:', submitResponse.data.score, '/', submitResponse.data.totalQuestions);
        console.log('- Passed:', submitResponse.data.passed);
        console.log('- Next step unlocked:', submitResponse.data.nextStepUnlocked);
        console.log('- Current step after submission:', submitResponse.data.currentStep);
        
        // Step 3: Check updated progress
        console.log('\n📈 3. Checking updated Java progress...');
        const updatedProgress = await axios.get(`${API_BASE}/api/progress/${testUserId}/Java`);
        console.log('Updated progress:', JSON.stringify(updatedProgress.data, null, 2));
        
    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

testWithDifferentUserId();
