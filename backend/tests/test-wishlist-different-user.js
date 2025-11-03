const axios = require('axios');

async function testWishlistDifferentUser() {
  try {
    console.log('🧪 Testing wishlist with different user...');
    
    // First, let's login with a different user
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'test@roamy.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Login successful, token received');
    
    // Test getting wishlist
    const wishlistResponse = await axios.get('http://localhost:5000/api/user/wishlist', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Get wishlist successful!');
    console.log('Wishlist data:', wishlistResponse.data);
    
    // Test adding to wishlist
    const addResponse = await axios.put('http://localhost:5000/api/user/wishlist', {
      packageId: 1, // Dubrovnik & Croatian Coast
      action: 'add'
    }, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Add to wishlist successful!');
    console.log('Response:', addResponse.data);
    
  } catch (error) {
    console.error('❌ Error testing wishlist:', error.response?.data || error.message);
  }
}

testWishlistDifferentUser();

