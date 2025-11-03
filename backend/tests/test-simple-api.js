const axios = require('axios');

async function testSimpleAPI() {
  try {
    console.log('🧪 Testing simple API...');
    
    // Test a simple endpoint first
    const statsResponse = await axios.get('http://localhost:5000/api/user/stats', {
      headers: {
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkByb2FteS5jb20iLCJpYXQiOjE3MzAwMjc1MDAsImV4cCI6MTczMDE5NzUwMH0.test'
      }
    });
    
    console.log('✅ Stats API working!');
    console.log('Response:', statsResponse.data);
    
  } catch (error) {
    console.error('❌ Error testing simple API:', error.response?.data || error.message);
  }
}

testSimpleAPI();

