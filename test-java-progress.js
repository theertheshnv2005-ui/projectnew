// Test Java Progress Unlock Flow
const axios = require('axios');

const API_BASE = 'http://localhost:3005';

// Test user ID (you can change this to match your actual user)
const testUserId = 'test_user_123';

async function testJavaProgressUnlock() {
    console.log('🧪 Testing Java Progress Unlock Flow...\n');
    
    try {
        // Step 1: Check initial progress
        console.log('📊 1. Checking initial Java progress...');
        try {
            const initialProgress = await axios.get(`${API_BASE}/api/progress/${testUserId}/Java`);
            console.log('Initial progress:', JSON.stringify(initialProgress.data, null, 2));
        } catch (error) {
            console.log('No initial progress found (expected for new user)');
        }
        
        // Step 2: Get Java Step 1 quiz data
        console.log('\n📚 2. Getting Java Step 1 quiz data...');
        const quizResponse = await axios.get(`${API_BASE}/api/quiz/get-step/Java/1`);
        const quizData = quizResponse.data;
        console.log('Quiz name:', quizData.name);
        console.log('Total questions:', quizData.totalQuestions);
        
        // Step 3: Submit quiz with passing answers (all correct)
        console.log('\n✅ 3. Submitting quiz with passing answers...');
        const correctAnswers = quizData.questions.map(q => q.correctAnswer);
        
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
        
        // Step 4: Check updated progress
        console.log('\n📈 4. Checking updated Java progress...');
        const updatedProgress = await axios.get(`${API_BASE}/api/progress/${testUserId}/Java`);
        console.log('Updated progress:', JSON.stringify(updatedProgress.data, null, 2));
        
        // Step 5: Verify Step 2 should be unlocked
        console.log('\n🔓 5. Verifying Step 2 unlock status...');
        if (updatedProgress.data.currentStep === 2) {
            console.log('✅ SUCCESS: Step 2 is now unlocked! Current step:', updatedProgress.data.currentStep);
        } else {
            console.log('❌ ISSUE: Step 2 is not unlocked. Current step:', updatedProgress.data.currentStep);
        }
        
        // Step 6: Test Step 2 quiz availability
        console.log('\n📖 6. Testing Step 2 quiz availability...');
        try {
            const step2Quiz = await axios.get(`${API_BASE}/api/quiz/get-step/Java/2`);
            console.log('✅ Step 2 quiz available:', step2Quiz.data.name);
        } catch (error) {
            console.log('❌ Step 2 quiz not available:', error.message);
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

// Run the test
testJavaProgressUnlock();
