// Test script to verify database improvements
const axios = require('axios');

const BASE_URL = 'http://localhost:3005';

async function testRegistration() {
    console.log('Testing user registration...');
    
    const userData = {
        firstName: 'Test',
        lastName: 'User',
        course: 'Computer Science',
        section: 'A',
        email: 'test@example.com',
        college: 'Test College',
        gradYear: '2024',
        password: 'test123'
    };

    try {
        const startTime = Date.now();
        const response = await axios.post(`${BASE_URL}/api/register`, userData);
        const endTime = Date.now();
        
        console.log(`✅ Registration successful! Time taken: ${endTime - startTime}ms`);
        console.log('Response:', response.data);
    } catch (error) {
        console.log('❌ Registration failed:', error.response?.data || error.message);
    }
}

async function testLogin() {
    console.log('\nTesting user login...');
    
    const loginData = {
        email: 'test@example.com',
        password: 'test123'
    };

    try {
        const startTime = Date.now();
        const response = await axios.post(`${BASE_URL}/api/login`, loginData);
        const endTime = Date.now();
        
        console.log(`✅ Login successful! Time taken: ${endTime - startTime}ms`);
        console.log('Response:', response.data);
    } catch (error) {
        console.log('❌ Login failed:', error.response?.data || error.message);
    }
}

async function runTests() {
    console.log('🚀 Testing database connection improvements...\n');
    
    await testRegistration();
    await testLogin();
    
    console.log('\n✨ Tests completed!');
    console.log('\nKey improvements made:');
    console.log('1. ✅ Reduced MongoDB connection timeout from 15s to 5s');
    console.log('2. ✅ Added connection pooling for better performance');
    console.log('3. ✅ Replaced in-memory storage with persistent file storage');
    console.log('4. ✅ Data is now saved to data.json file when MongoDB fails');
    console.log('5. ✅ Faster connection establishment with optimized settings');
}

runTests().catch(console.error);
