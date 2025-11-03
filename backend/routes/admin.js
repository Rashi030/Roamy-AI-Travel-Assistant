const express = require('express');
const { body, validationResult } = require('express-validator');
const { Op, sequelize } = require('sequelize');
const User = require('../models/User');
const Package = require('../models/Package');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const Reward = require('../models/Reward');
const { protect, authorize } = require('../middleware/auth');
const ActivityLogger = require('../services/activityLogger');

const router = express.Router();

// Apply admin middleware to all routes
router.use(protect);
router.use(authorize('admin'));

// Debug route to test authentication
router.get('/debug', (req, res) => {
  res.json({
    success: true,
    message: 'Admin authentication working',
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

// @desc    Create new user
// @route   POST /api/admin/users
// @access  Private/Admin
router.post('/users', [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('role').isIn(['user', 'admin', 'moderator']).withMessage('Invalid role')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, password, role, phone, address_street, address_city, address_state, address_zipCode, address_country, travel_points } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user',
      phone,
      address_street,
      address_city,
      address_state,
      address_zipCode,
      address_country,
      travel_points: travel_points || 0,
      isVerified: true
    });

    res.status(201).json({
      success: true,
      data: user,
      message: 'User created successfully'
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating user'
    });
  }
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }

    if (role && role !== 'All') {
      whereClause.role = role;
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows: users } = await User.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      offset: offset,
      limit: parseInt(limit),
      attributes: { exclude: ['password'] }
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    res.json({
      success: true,
      data: users,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching users'
    });
  }
});

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
router.put('/users/:id/role', [
  body('role').isIn(['user', 'moderator', 'admin']).withMessage('Invalid role')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { role } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const oldRole = user.role;
    await user.update({ role });

    // Log activity
    await ActivityLogger.logUserActivity(
      req.user.id,
      req.user.name,
      'Role Updated',
      { ...user.toJSON(), role },
      { role: oldRole },
      req
    );

    res.json({
      success: true,
      data: user,
      message: 'User role updated successfully'
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating user role'
    });
  }
});

// @desc    Add travel points to user
// @route   POST /api/admin/users/:id/points
// @access  Private/Admin
router.post('/users/:id/points', [
  body('points').isInt().withMessage('Points must be an integer'),
  body('reason').optional().isString().withMessage('Reason must be a string')
], async (req, res) => {
  try {
    console.log('🔍 Travel Points API called:', {
      userId: req.params.id,
      body: req.body,
      user: req.user ? { id: req.user.id, email: req.user.email } : 'No user'
    });

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Validation errors:', errors.array());
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { points, reason } = req.body;
    const user = await User.findByPk(req.params.id);
    
    console.log('👤 User found:', user ? { id: user.id, email: user.email, currentPoints: user.travel_points } : 'Not found');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const currentPoints = user.travel_points || 0;
    const newPoints = Math.max(0, currentPoints + points); // Ensure points don't go below 0
    
    console.log('💰 Points calculation:', {
      currentPoints,
      pointsToAdd: points,
      newPoints,
      action: points > 0 ? 'adding' : 'subtracting'
    });
    
    await user.update({ travel_points: newPoints });
    console.log('✅ Points updated successfully');

    // Create a reward record for the points
    const action = points > 0 ? 'added' : 'subtracted';
    const description = reason || `Admin ${action} ${Math.abs(points)} travel points`;
    
    await Reward.create({
      user_id: user.id,
      type: 'admin_grant',
      amount: Math.abs(points), // Store absolute value
      tokenType: 'TRAVEL',
      description: description,
      status: 'approved'
    });

    // Log activity
    await ActivityLogger.logUserActivity(
      req.user.id,
      req.user.name,
      'Travel Points Updated',
      user,
      { travel_points: currentPoints },
      req
    );

    console.log('🎉 Sending success response:', {
      success: true,
      newPoints,
      message: `${Math.abs(points)} travel points ${action} successfully`
    });

    res.json({
      success: true,
      data: { travel_points: newPoints },
      message: `${Math.abs(points)} travel points ${action} successfully`
    });
  } catch (error) {
    console.error('❌ Add travel points error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      userId: req.params.id,
      body: req.body
    });
    res.status(500).json({
      success: false,
      message: 'Server error while adding travel points',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent admin from deleting themselves
    if (user.id === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account'
      });
    }

    await user.destroy();

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting user'
    });
  }
});

// @desc    Get all packages
// @route   GET /api/admin/packages
// @access  Private/Admin
router.get('/packages', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, category, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
        { location_city: { [Op.like]: `%${search}%` } },
        { location_country: { [Op.like]: `%${search}%` } }
      ];
    }

    if (category && category !== 'All') {
      whereClause.category = category.toLowerCase();
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows: packages } = await Package.findAndCountAll({
      where: whereClause,
      order: [[sortBy, sortOrder.toUpperCase()]],
      offset: offset,
      limit: parseInt(limit)
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    res.json({
      success: true,
      data: packages,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get packages error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching packages'
    });
  }
});

// @desc    Create package
// @route   POST /api/admin/packages
// @access  Private/Admin
router.post('/packages', [
  body('name').notEmpty().withMessage('Package name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isIn(['adventure', 'beach', 'mountain', 'city', 'cultural', 'wildlife', 'luxury', 'budget', 'family', 'honeymoon']).withMessage('Invalid category'),
  body('type').isIn(['tour', 'hotel', 'flight', 'package', 'activity']).withMessage('Invalid type'),
  body('location_country').notEmpty().withMessage('Country is required'),
  body('location_city').notEmpty().withMessage('City is required')
], async (req, res) => {
  try {
    console.log('📦 Package creation request:', req.body);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Validation errors:', errors.array());
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const packageData = {
      ...req.body,
      createdBy: req.user.id
    };

    console.log('📦 Package data to create:', packageData);

    const newPackage = await Package.create(packageData);
    console.log('✅ Package created successfully:', newPackage.id);

    // Log activity
    await ActivityLogger.logPackageActivity(
      req.user.id,
      req.user.name,
      'created',
      newPackage,
      null,
      req
    );

    res.status(201).json({
      success: true,
      data: newPackage,
      message: 'Package created successfully'
    });
  } catch (error) {
    console.error('Create package error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating package'
    });
  }
});

// @desc    Update package
// @route   PUT /api/admin/packages/:id
// @access  Private/Admin
router.put('/packages/:id', async (req, res) => {
  try {
    const packageData = await Package.findByPk(req.params.id);

    if (!packageData) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    const oldData = packageData.toJSON();
    await packageData.update(req.body);

    // Log activity
    await ActivityLogger.logPackageActivity(
      req.user.id,
      req.user.name,
      'updated',
      packageData,
      oldData,
      req
    );

    res.json({
      success: true,
      data: packageData,
      message: 'Package updated successfully'
    });
  } catch (error) {
    console.error('Update package error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating package'
    });
  }
});

// @desc    Delete package
// @route   DELETE /api/admin/packages/:id
// @access  Private/Admin
router.delete('/packages/:id', async (req, res) => {
  try {
    const packageData = await Package.findByPk(req.params.id);

    if (!packageData) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    // Log activity before deletion
    await ActivityLogger.logPackageActivity(
      req.user.id,
      req.user.name,
      'deleted',
      packageData,
      null,
      req
    );

    await packageData.destroy();

    res.json({
      success: true,
      message: 'Package deleted successfully'
    });
  } catch (error) {
    console.error('Delete package error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting package'
    });
  }
});

// @desc    Apply global discount
// @route   POST /api/admin/packages/global-discount
// @access  Private/Admin
router.post('/packages/global-discount', [
  body('discount').isFloat({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { discount } = req.body;

    // Update all packages with the global discount
    await Package.update(
      { discount: discount },
      { where: {} }
    );

    // Log activity
    await ActivityLogger.logPricingActivity(
      req.user.id,
      req.user.name,
      'Global Discount Applied',
      `Applied ${discount}% global discount to all packages`,
      { newValues: { discount } },
      req
    );

    res.json({
      success: true,
      message: `Global discount of ${discount}% applied to all packages`
    });
  } catch (error) {
    console.error('Apply global discount error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while applying global discount'
    });
  }
});

// @desc    Apply price multiplier
// @route   POST /api/admin/packages/price-multiplier
// @access  Private/Admin
router.post('/packages/price-multiplier', [
  body('multiplier').isFloat({ min: 0.1 }).withMessage('Multiplier must be greater than 0.1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { multiplier } = req.body;

    // Update all packages with the price multiplier
    await Package.update(
      { price: { [Op.col]: 'price' } * multiplier },
      { where: {} }
    );

    res.json({
      success: true,
      message: `Price multiplier of ${multiplier}x applied to all packages`
    });
  } catch (error) {
    console.error('Apply price multiplier error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while applying price multiplier'
    });
  }
});

// @desc    Bulk update prices
// @route   POST /api/admin/packages/bulk-update-prices
// @access  Private/Admin
router.post('/packages/bulk-update-prices', [
  body('packageIds').isArray().withMessage('Package IDs must be an array'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { packageIds, price } = req.body;

    await Package.update(
      { price: price },
      { where: { id: { [Op.in]: packageIds } } }
    );

    res.json({
      success: true,
      message: `Prices updated for ${packageIds.length} packages`
    });
  } catch (error) {
    console.error('Bulk update prices error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating prices'
    });
  }
});

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private/Admin
router.get('/orders', async (req, res) => {
  try {
    const { page = 1, limit = 20, status, startDate, endDate } = req.query;
    const whereClause = {};

    if (status) {
      whereClause.orderStatus = status;
    }

    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) whereClause.createdAt[Op.gte] = new Date(startDate);
      if (endDate) whereClause.createdAt[Op.lte] = new Date(endDate);
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows: orders } = await Order.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      offset: offset,
      limit: parseInt(limit),
      include: [
        { model: User, as: 'user', attributes: ['name', 'email'] },
        { model: Package, as: 'packages', attributes: ['name', 'price'] }
      ]
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    res.json({
      success: true,
      data: orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching orders'
    });
  }
});

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
router.get('/dashboard', async (req, res) => {
  try {
    // Get basic counts
    const totalUsers = await User.count();
    const totalPackages = await Package.count();
    const totalOrders = await Order.count();

    // Calculate revenue
    const orders = await Order.findAll({
      where: { orderStatus: 'completed' },
      attributes: ['totalPrice']
    });

    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);

    // Monthly revenue
    const currentMonth = new Date();
    currentMonth.setDate(1);
    const monthlyOrders = await Order.findAll({
      where: {
        orderStatus: 'completed',
        createdAt: { [Op.gte]: currentMonth }
      },
      attributes: ['totalPrice']
    });

    const monthlyRevenue = monthlyOrders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);

    // Top packages (by order count)
    const packageOrders = await Order.findAll({
      attributes: ['orderItems'],
      where: { orderStatus: 'completed' }
    });

    const packageCounts = {};
    packageOrders.forEach(order => {
      if (order.orderItems) {
        order.orderItems.forEach(item => {
          packageCounts[item.packageId] = (packageCounts[item.packageId] || 0) + item.quantity;
        });
      }
    });

    const topPackageIds = Object.entries(packageCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([id]) => id);

    const topPackages = await Package.findAll({
      where: { id: { [Op.in]: topPackageIds } },
      attributes: ['id', 'name', 'price', 'location']
    });

    // Recent users
    const recentUsers = await User.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5,
      attributes: ['id', 'name', 'email', 'createdAt', 'role']
    });

    // Recent orders
    const recentOrders = await Order.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5,
      include: [
        { model: User, as: 'user', attributes: ['name', 'email'] }
      ]
    });

    res.json({
      success: true,
      data: {
        totalUsers,
          totalPackages,
          totalOrders,
        totalRevenue,
        monthlyRevenue,
        topPackages: topPackages.map(pkg => ({
          ...pkg.toJSON(),
          orderCount: packageCounts[pkg.id] || 0
        })),
        recentUsers,
        recentOrders
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics'
    });
  }
});

// @desc    Export packages data
// @route   GET /api/admin/packages/export
// @access  Private/Admin
router.get('/packages/export', async (req, res) => {
  try {
    const { format = 'json', category } = req.query;
    const whereClause = {};

    if (category && category !== 'All') {
      whereClause.category = category.toLowerCase();
    }

    const packages = await Package.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });

    if (format === 'csv') {
      // Convert to CSV format
      const csvHeader = 'ID,Name,Description,Price,Original Price,Discount,Category,City,Country,Duration Days,Duration Nights,Rating,Max Group Size,Difficulty,Is Featured,Is Active,Created At\n';
      
      const csvData = packages.map(pkg => {
        return [
          pkg.id,
          `"${pkg.name}"`,
          `"${pkg.description?.replace(/"/g, '""') || ''}"`,
          pkg.price,
          pkg.originalPrice || '',
          pkg.discount || 0,
          pkg.category,
          `"${pkg.location_city}"`,
          `"${pkg.location_country}"`,
          pkg.duration_days || '',
          pkg.duration_nights || '',
          pkg.ratings_average || 0,
          pkg.maxGroupSize || '',
          pkg.difficulty || '',
          pkg.isFeatured ? 'Yes' : 'No',
          pkg.isActive ? 'Yes' : 'No',
          pkg.createdAt
        ].join(',');
      }).join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=packages.csv');
      res.send(csvHeader + csvData);
    } else {
      // JSON format
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename=packages.json');
      res.json({
        success: true,
        data: packages,
        exportedAt: new Date().toISOString(),
        totalPackages: packages.length
      });
    }
  } catch (error) {
    console.error('Export packages error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while exporting packages'
    });
  }
});

// @desc    Get package statistics
// @route   GET /api/admin/packages/stats
// @access  Private/Admin
router.get('/packages/stats', async (req, res) => {
  try {
    const totalPackages = await Package.count();
    const activePackages = await Package.count({ where: { isActive: true } });
    const featuredPackages = await Package.count({ where: { isFeatured: true } });
    
    const categoryStats = await Package.findAll({
      attributes: [
        'category',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['category'],
      raw: true
    });

    const priceStats = await Package.findAll({
      attributes: [
        [sequelize.fn('AVG', sequelize.col('price')), 'avgPrice'],
        [sequelize.fn('MIN', sequelize.col('price')), 'minPrice'],
        [sequelize.fn('MAX', sequelize.col('price')), 'maxPrice']
      ],
      raw: true
    });

    res.json({
      success: true,
      data: {
        totalPackages,
        activePackages,
        featuredPackages,
        categoryStats,
        priceStats: priceStats[0]
      }
    });
  } catch (error) {
    console.error('Get package stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching package statistics'
    });
  }
});

module.exports = router;