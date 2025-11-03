const axios = require('axios');

async function testAddToWishlist() {
  try {
    console.log('🧪 Testing add to wishlist API...');
    
    // First, let's login to get a valid token
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@roamy.com',
      password: 'admin123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Login successful, token received');
    
    // Test adding to wishlist
    const addResponse = await axios.put('http://localhost:5000/api/user/wishlist', {
      packageId: 2, // Swiss Alps Adventure
      action: 'add'
    }, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Add to wishlist successful!');
    console.log('Response:', addResponse.data);
    
    // Test getting wishlist
    const wishlistResponse = await axios.get('http://localhost:5000/api/user/wishlist', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Get wishlist successful!');
    console.log('Wishlist data:', wishlistResponse.data);
    
  } catch (error) {
    console.error('❌ Error testing wishlist:', error.response?.data || error.message);
  }
}

testAddToWishlist();
