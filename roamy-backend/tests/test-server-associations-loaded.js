const axios = require('axios');

async function testServerAssociationsLoaded() {
  try {
    console.log('🧪 Testing if server associations are loaded...');
    
    // Get fresh token
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@roamy.com',
      password: 'admin123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Fresh token received');
    
    // Test adding to wishlist first
    const addResponse = await axios.put('http://localhost:5000/api/user/wishlist', {
      packageId: 1, // Dubrovnik & Croatian Coast
      action: 'add'
    }, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Add to wishlist response:', addResponse.data);
    
    // Test getting wishlist
    const wishlistResponse = await axios.get('http://localhost:5000/api/user/wishlist', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Get wishlist response:', wishlistResponse.data);
    
  } catch (error) {
    console.error('❌ Error testing server associations:', error.response?.data || error.message);
  }
}

testServerAssociationsLoaded();

