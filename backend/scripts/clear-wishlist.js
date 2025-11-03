const { sequelize } = require('./config/database');
const Wishlist = require('./models/Wishlist');

async function clearWishlist() {
  try {
    console.log('🧹 Clearing wishlist...');
    
    await Wishlist.destroy({ where: {} });
    
    console.log('✅ Wishlist cleared successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error clearing wishlist:', error);
    process.exit(1);
  }
}

clearWishlist();

