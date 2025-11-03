const express = require('express');
const { Op } = require('sequelize');
const User = require('../models/User');
const Order = require('../models/Order');
const Package = require('../models/Package');
const Wishlist = require('../models/Wishlist');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get user statistics
// @route   GET /api/user/stats
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user's orders
    const orders = await Order.findAll({ 
      where: { user_id: userId } 
    });
    
    // Calculate statistics
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
    const completedOrders = orders.filter(order => order.orderStatus === 'completed').length;

    res.json({
      success: true,
      data: {
        totalOrders,
        totalSpent,
        completedOrders,
        pendingOrders: totalOrders - completedOrders
      }
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching user statistics'
    });
  }
});

// @desc    Add/Remove package from wishlist
// @route   PUT /api/user/wishlist
// @access  Private
router.put('/wishlist', protect, async (req, res) => {
  try {
    const { packageId, action } = req.body; // action: 'add' or 'remove'

    if (!packageId || !action) {
      return res.status(400).json({
        success: false,
        message: 'Package ID and action are required'
      });
    }

    const userId = req.user.id;

    if (action === 'add') {
      // Check if already in wishlist
      const existingWishlist = await Wishlist.findOne({
        where: { user_id: userId, package_id: packageId }
      });

      if (existingWishlist) {
        return res.status(400).json({
          success: false,
          message: 'Package already in wishlist'
        });
      }

      // Add to wishlist
      await Wishlist.create({
        user_id: userId,
        package_id: packageId
      });
    } else if (action === 'remove') {
      // Remove from wishlist
      await Wishlist.destroy({
        where: { user_id: userId, package_id: packageId }
      });
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid action. Use "add" or "remove"'
      });
    }

    // Get updated wishlist with package details
    const wishlistItems = await Wishlist.findAll({
      where: { user_id: userId },
      include: [{
        model: Package,
        as: 'package',
        attributes: ['id', 'name', 'price', 'images', 'description', 'category', 'location_city', 'location_country']
      }]
    });

    res.json({
      success: true,
      data: wishlistItems.map(item => item.package),
      message: `Package ${action === 'add' ? 'added to' : 'removed from'} wishlist successfully`
    });
  } catch (error) {
    console.error('Wishlist operation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating wishlist'
    });
  }
});

// @desc    Get user wishlist
// @route   GET /api/user/wishlist
// @access  Private
router.get('/wishlist', protect, async (req, res) => {
  try {
    const userId = req.user.id;

    const wishlistItems = await Wishlist.findAll({
      where: { user_id: userId },
      include: [{
        model: Package,
        as: 'package',
        attributes: ['id', 'name', 'price', 'images', 'description', 'category', 'location_city', 'location_country']
      }]
    });

    res.json({
      success: true,
      data: wishlistItems.map(item => item.package)
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching wishlist'
    });
  }
});

// @desc    Get all users (Admin only)
// @route   GET /api/user/all
// @access  Private/Admin
router.get('/all', protect, authorize('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    const whereClause = {};
    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows: users } = await User.findAndCountAll({
      where: whereClause,
      attributes: { exclude: ['password'] },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: users,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        totalUsers: count
      }
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching users'
    });
  }
});

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email, phone, address_street, address_city, address_state, address_zipCode, address_country } = req.body;

    // Check if email is being changed and if it already exists
    if (email && email !== req.user.email) {
      const existingUser = await User.findOne({
        where: { 
          email: email,
          id: { [Op.ne]: userId }
        }
      });
      
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email already exists'
        });
      }
    }

    // Update user profile
    const updatedUser = await User.update({
      name: name || req.user.name,
      email: email || req.user.email,
      phone: phone || req.user.phone,
      address_street: address_street || req.user.address_street,
      address_city: address_city || req.user.address_city,
      address_state: address_state || req.user.address_state,
      address_zipCode: address_zipCode || req.user.address_zipCode,
      address_country: address_country || req.user.address_country
    }, {
      where: { id: userId },
      returning: true
    });

    if (updatedUser[0] === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get updated user data
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating profile'
    });
  }
});

module.exports = router;