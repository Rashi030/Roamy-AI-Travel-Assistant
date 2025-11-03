const { sequelize } = require('./config/database');
const User = require('./models/User');
const Package = require('./models/Package');
const Wishlist = require('./models/Wishlist');

async function testServerDB() {
  try {
    console.log('🧪 Testing server database connection...');
    
    // Test basic database connection
    await sequelize.authenticate();
    console.log('✅ Database connection successful!');
    
    // Test basic queries
    const userCount = await User.count();
    console.log(`✅ User count: ${userCount}`);
    
    const packageCount = await Package.count();
    console.log(`✅ Package count: ${packageCount}`);
    
    const wishlistCount = await Wishlist.count();
    console.log(`✅ Wishlist count: ${wishlistCount}`);
    
    // Test wishlist query without associations
    const wishlistItems = await Wishlist.findAll({
      where: { user_id: 1 }
    });
    
    console.log(`✅ Wishlist items (no associations): ${wishlistItems.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error testing server database:', error);
    process.exit(1);
  }
}

testServerDB();

