const express = require('express');
const { body, validationResult, query } = require('express-validator');
const { Op } = require('sequelize');
const Package = require('../models/Package');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all packages with filtering and pagination
// @route   GET /api/packages
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('category').optional().isIn(['adventure', 'beach', 'mountain', 'city', 'cultural', 'wildlife', 'luxury', 'budget', 'family', 'honeymoon']),
  query('type').optional().isIn(['tour', 'hotel', 'flight', 'package', 'activity']),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('location').optional().isString(),
  query('search').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const {
      page = 1,
      limit = 12,
      category,
      type,
      minPrice,
      maxPrice,
      location,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };
    
    if (category) filter.category = category;
    if (type) filter.type = type;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) filter.price[Op.lte] = parseFloat(maxPrice);
    }
    if (location) {
      filter[Op.or] = [
        { location_city: { [Op.like]: `%${location}%` } },
        { location_country: { [Op.like]: `%${location}%` } }
      ];
    }
    if (search) {
      filter[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
        { location_city: { [Op.like]: `%${search}%` } },
        { location_country: { [Op.like]: `%${search}%` } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const packages = await Package.findAll({
      where: filter,
      order: [[sortBy, sortOrder.toUpperCase()]],
      limit: parseInt(limit),
      offset: skip
    });

    const total = await Package.count({ where: filter });
    const totalPages = Math.ceil(total / parseInt(limit));

    res.json({
      success: true,
      data: packages,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: total,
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

// @desc    Get single package by ID
// @route   GET /api/packages/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const package = await Package.findByPk(req.params.id);

    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    res.json({
      success: true,
      data: package
    });
  } catch (error) {
    console.error('Get package error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching package'
    });
  }
});

// @desc    Create new package
// @route   POST /api/packages
// @access  Private/Admin
router.post('/', protect, authorize('admin'), [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('description').isLength({ min: 10, max: 1000 }).withMessage('Description must be between 10 and 1000 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isIn(['adventure', 'beach', 'mountain', 'city', 'cultural', 'wildlife', 'luxury', 'budget', 'family', 'honeymoon']),
  body('type').isIn(['tour', 'hotel', 'flight', 'package', 'activity']),
  body('location.country').notEmpty().withMessage('Country is required'),
  body('location.city').notEmpty().withMessage('City is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const package = await Package.create(req.body);

    res.status(201).json({
      success: true,
      data: package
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
// @route   PUT /api/packages/:id
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const package = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    res.json({
      success: true,
      data: package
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
// @route   DELETE /api/packages/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const package = await Package.findByIdAndDelete(req.params.id);

    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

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

// @desc    Add review to package
// @route   POST /api/packages/:id/reviews
// @access  Private
router.post('/:id/reviews', protect, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { rating, comment } = req.body;
    const package = await Package.findById(req.params.id);

    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    // Check if user already reviewed
    const alreadyReviewed = package.reviews.find(
      review => review.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: 'Package already reviewed'
      });
    }

    const review = {
      user: req.user._id,
      rating: Number(rating),
      comment
    };

    package.reviews.push(review);

    // Calculate average rating
    const totalRating = package.reviews.reduce((acc, item) => item.rating + acc, 0);
    package.ratings.average = totalRating / package.reviews.length;
    package.ratings.count = package.reviews.length;

    await package.save();

    // Award crypto reward for review post
    try {
      const Reward = require('../models/Reward');
      const cryptoRewardsService = require('../services/cryptoRewardsService');
      
      const reward = await cryptoRewardsService.calculateReward(req.user._id || req.user.id, 'review_post', {
        hasDescription: !!comment
      });

      if (reward.amount > 0) {
        await Reward.create({
          user_id: req.user._id || req.user.id,
          type: 'review_post',
          amount: reward.amount,
          tokenType: 'TRAVEL',
          description: reward.reason,
          sourceId: package.id,
          sourceType: 'review',
          status: 'approved'
        });
      }
    } catch (rewardError) {
      console.error('Error creating reward record:', rewardError);
      // Continue even if reward record creation fails
    }

    res.status(201).json({
      success: true,
      message: 'Review added successfully'
    });
  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding review'
    });
  }
});

// @desc    Get featured packages
// @route   GET /api/packages/featured
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const featuredPackages = await Package.findAll({
      where: { 
        isFeatured: true, 
        isActive: true 
      },
      limit: 6
    });

    res.json({
      success: true,
      data: featuredPackages
    });
  } catch (error) {
    console.error('Get featured packages error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching featured packages'
    });
  }
});

module.exports = router;

