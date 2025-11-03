const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config({ path: './config.env' });

const { sequelize, testConnection } = require('./config/database');
const User = require('./models/User');
const Package = require('./models/Package');
const Order = require('./models/Order');
const Payment = require('./models/Payment');
const Reward = require('./models/Reward');
const Expense = require('./models/Expense');
const Photo = require('./models/Photo');
const TravelPlan = require('./models/TravelPlan');
const Wishlist = require('./models/Wishlist');
const ActivityLog = require('./models/ActivityLog');

const authRoutes = require('./routes/auth');
const packageRoutes = require('./routes/packages');
const orderRoutes = require('./routes/orders');
const paymentRoutes = require('./routes/payments');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');
const travelAssistantRoutes = require('./routes/travelAssistant');
const gamesRoutes = require('./routes/games');
const activityLogRoutes = require('./routes/activityLogs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Database connection and sync
const initializeDatabase = async () => {
  try {
    await testConnection();
    // Sync all models
    await User.sync();
    await Package.sync();
    await Order.sync();
    await Payment.sync();
    await Reward.sync();
    await Expense.sync();
    await Photo.sync();
    await TravelPlan.sync();
    await Wishlist.sync();
    await ActivityLog.sync();
    
    // Load model associations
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
    
    console.log('✅ All model associations loaded successfully');
    console.log('Database synchronized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
  }
};

initializeDatabase();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/travel-assistant', travelAssistantRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/admin/activity-logs', activityLogRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Roamy Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

