const { sequelize } = require('./config/database');
const User = require('./models/User');
const Package = require('./models/Package');
const Wishlist = require('./models/Wishlist');

async function testRunningServer() {
  try {
    console.log('🧪 Testing running server associations...');
    
    // Test without loading associations (like the running server might be doing)
    const userId = 1;
    
    try {
      const wishlistItems = await Wishlist.findAll({
        where: { user_id: userId },
        include: [{
          model: Package,
          as: 'package',
          attributes: ['id', 'name', 'price', 'images', 'description', 'category', 'location_city', 'location_country']
        }]
      });

      console.log('✅ Wishlist query successful!');
      console.log('Wishlist items:', wishlistItems.length);
      
    } catch (error) {
      console.log('❌ Wishlist query failed:', error.message);
      
      // Try to load associations and test again
      console.log('🔄 Loading associations...');
      
      const Order = require('./models/Order');
      const Payment = require('./models/Payment');
      const Reward = require('./models/Reward');
      const Expense = require('./models/Expense');
      const Photo = require('./models/Photo');
      const TravelPlan = require('./models/TravelPlan');
      const ActivityLog = require('./models/ActivityLog');
      
      const models = { User, Package, Order, Payment, Reward, Expense, Photo, TravelPlan, Wishlist, ActivityLog };
      
      if (User.associate) {
        User.associate(models);
      }
      if (Package.associate) {
        Package.associate(models);
      }
      if (Wishlist.associate) {
        Wishlist.associate(models);
      }
      
      console.log('✅ Associations loaded!');
      
      // Test again
      const wishlistItems2 = await Wishlist.findAll({
        where: { user_id: userId },
        include: [{
          model: Package,
          as: 'package',
          attributes: ['id', 'name', 'price', 'images', 'description', 'category', 'location_city', 'location_country']
        }]
      });

      console.log('✅ Wishlist query successful after loading associations!');
      console.log('Wishlist items:', wishlistItems2.length);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error testing running server:', error);
    process.exit(1);
  }
}

testRunningServer();

