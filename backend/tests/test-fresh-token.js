const axios = require('axios');

async function testFreshToken() {
  try {
    console.log('🧪 Testing with fresh token...');
    
    // Get fresh token
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@roamy.com',
      password: 'admin123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Fresh token received');
    
    // Test stats API
    const statsResponse = await axios.get('http://localhost:5000/api/user/stats', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Stats API working!');
    console.log('Response:', statsResponse.data);
    
    // Test wishlist API
    const wishlistResponse = await axios.get('http://localhost:5000/api/user/wishlist', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Wishlist API working!');
    console.log('Response:', wishlistResponse.data);
    
  } catch (error) {
    console.error('❌ Error testing with fresh token:', error.response?.data || error.message);
  }
}

testFreshToken();

