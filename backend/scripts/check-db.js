const { sequelize } = require('./config/database');
const User = require('./models/User');
const Package = require('./models/Package');
const Wishlist = require('./models/Wishlist');

async function checkDatabase() {
  try {
    console.log('🔍 Checking database...');
    
    // Check users
    const users = await User.findAll();
    console.log(`Users count: ${users.length}`);
    users.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - Role: ${user.role}`);
    });
    
    // Check packages
    const packages = await Package.findAll();
    console.log(`\nPackages count: ${packages.length}`);
    packages.forEach(pkg => {
      console.log(`- ${pkg.name} - Price: $${pkg.price}`);
    });
    
    // Check wishlists
    const wishlists = await Wishlist.findAll();
    console.log(`\nWishlists count: ${wishlists.length}`);
    wishlists.forEach(wishlist => {
      console.log(`- User ID: ${wishlist.user_id}, Package ID: ${wishlist.package_id}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error checking database:', error);
    process.exit(1);
  }
}

checkDatabase();

