const { sequelize } = require('./config/database');
const User = require('./models/User');
const Package = require('./models/Package');
const Wishlist = require('./models/Wishlist');
const Order = require('./models/Order');
const Payment = require('./models/Payment');
const Reward = require('./models/Reward');
const Expense = require('./models/Expense');
const Photo = require('./models/Photo');
const TravelPlan = require('./models/TravelPlan');
const ActivityLog = require('./models/ActivityLog');

async function testServerError() {
  try {
    console.log('🧪 Testing server error...');
    
    // Load model associations exactly like in server.js
    const models = { User, Package, Order, Payment, Reward, Expense, Photo, TravelPlan, Wishlist, ActivityLog };
    
    // Set up associations in correct order
    if (User.associate) {
      User.associate(models);
    }
    if (Package.associate) {
      Package.associate(models);
    }
    if (Order.associate) {
      Order.associate(models);
    }
    if (Payment.associate) {
      Payment.associate(models);
    }
    if (Reward.associate) {
      Reward.associate(models);
    }
    if (Expense.associate) {
      Expense.associate(models);
    }
    if (Photo.associate) {
      Photo.associate(models);
    }
    if (TravelPlan.associate) {
      TravelPlan.associate(models);
    }
    if (Wishlist.associate) {
      Wishlist.associate(models);
    }
    if (ActivityLog.associate) {
      ActivityLog.associate(models);
    }
    
    console.log('✅ Associations loaded successfully!');
    
    // Test the exact same query as the API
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
      
      const response = {
        success: true,
        data: wishlistItems.map(item => item.package)
      };
      
      console.log('✅ API response format:', response);
      
    } catch (error) {
      console.error('❌ Wishlist query failed:', error.message);
      console.error('❌ Full error:', error);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error testing server error:', error);
    process.exit(1);
  }
}

testServerError();

