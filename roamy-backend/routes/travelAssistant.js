const express = require('express');
const { body, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const { protect } = require('../middleware/auth');
const { photoUpload, handleUploadError } = require('../middleware/upload');
const TravelPlan = require('../models/TravelPlan');
const Expense = require('../models/Expense');
const Photo = require('../models/Photo');
const Reward = require('../models/Reward');
const chatbotService = require('../services/chatbotService');
const cryptoRewardsService = require('../services/cryptoRewardsService');

const router = express.Router();

// @desc    Get AI travel suggestions
// @route   POST /api/travel-assistant/suggestions
// @access  Private
router.post('/suggestions', protect, [
  body('destination').notEmpty().withMessage('Destination is required'),
  body('budget').isNumeric().withMessage('Budget must be a number'),
  body('interests').isArray().withMessage('Interests must be an array'),
  body('travelType').isIn(['solo', 'couple', 'family', 'group', 'business']).withMessage('Invalid travel type')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { destination, budget, interests, travelType, duration } = req.body;
    
    const suggestions = await chatbotService.generateTravelSuggestions({
      destination,
      budget,
      interests,
      travelType,
      duration
    });

    if (suggestions.success) {
      // Create travel plan
      const travelPlan = await TravelPlan.create({
        user_id: req.user.id,
        destination,
        budget,
        interests,
        travelType,
        startDate: req.body.startDate,
        endDate: req.body.endDate
      });

      res.json({
        success: true,
        data: {
          suggestions: suggestions.suggestions,
          travelPlan: travelPlan
        }
      });
    } else {
      res.status(500).json({
        success: false,
        message: suggestions.message
      });
    }
  } catch (error) {
    console.error('Travel suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while generating suggestions'
    });
  }
});

// @desc    Get weather information
// @route   GET /api/travel-assistant/weather/:location
// @access  Private
router.get('/weather/:location', protect, async (req, res) => {
  try {
    const { location } = req.params;
    const weather = await chatbotService.getWeatherInfo(location);
    
    res.json(weather);
  } catch (error) {
    console.error('Weather error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching weather'
    });
  }
});

// @desc    Add expense
// @route   POST /api/travel-assistant/expenses
// @access  Private
router.post('/expenses', protect, [
  body('amount').isNumeric().withMessage('Amount must be a number'),
  body('category').isIn(['accommodation', 'transportation', 'food', 'activities', 'shopping', 'emergency', 'other']).withMessage('Invalid category'),
  body('description').notEmpty().withMessage('Description is required'),
  body('date').isISO8601().withMessage('Invalid date format')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const expense = await Expense.create({
      user_id: req.user.id,
      travel_plan_id: req.body.travel_plan_id || null,
      amount: req.body.amount,
      currency: req.body.currency || 'USD',
      category: req.body.category,
      description: req.body.description,
      location: req.body.location || null,
      date: req.body.date,
      paymentMethod: req.body.paymentMethod || 'card',
      receipt: req.body.receipt || null,
      tags: req.body.tags ? (() => {
        try {
          return typeof req.body.tags === 'string' ? JSON.parse(req.body.tags) : req.body.tags;
        } catch (e) {
          return req.body.tags; // Return as string if JSON parsing fails
        }
      })() : null,
      isReimbursable: req.body.isReimbursable || false
    });

    // Award crypto reward for expense tracking
    const reward = await cryptoRewardsService.calculateReward(req.user.id, 'expense_tracking', {
      hasLocation: !!req.body.location,
      hasDescription: !!req.body.description
    });

    if (reward.amount > 0) {
      await Reward.create({
        user_id: req.user.id,
        type: 'expense_tracking',
        amount: reward.amount,
        tokenType: 'TRAVEL',
        description: reward.reason,
        sourceId: expense.id,
        sourceType: 'expense',
        status: 'approved'
      });
    }

    res.status(201).json({
      success: true,
      data: expense,
      reward: reward
    });
  } catch (error) {
    console.error('Add expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding expense'
    });
  }
});

// @desc    Export user expenses as CSV
// @route   GET /api/travel-assistant/expenses/export
// @access  Private
router.get('/expenses/export', protect, async (req, res) => {
  try {
    const { page = 1, limit = 1000, category, startDate, endDate } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = { user_id: req.user.id };
    
    if (category && category !== 'all') {
      whereClause.category = category;
    }
    
    if (startDate && endDate) {
      whereClause.date = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const expenses = await Expense.findAll({
      where: whereClause,
      order: [['date', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    // Convert to CSV format
    const csvHeader = 'Date,Category,Description,Amount,Currency,Location,Payment Method,Receipt,Tags,Reimbursable\n';
    const csvRows = expenses.map(expense => {
      const tags = expense.tags ? (typeof expense.tags === 'string' ? expense.tags : JSON.stringify(expense.tags)) : '';
      return [
        expense.date.toISOString().split('T')[0],
        expense.category,
        `"${expense.description.replace(/"/g, '""')}"`,
        expense.amount,
        expense.currency,
        expense.location || '',
        expense.payment_method,
        expense.receipt || '',
        `"${tags.replace(/"/g, '""')}"`,
        expense.is_reimbursable ? 'Yes' : 'No'
      ].join(',');
    }).join('\n');

    const csvContent = csvHeader + csvRows;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="expenses_${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csvContent);
  } catch (error) {
    console.error('Export expenses error:', error);
    res.status(500).json({ success: false, message: 'Error exporting expenses' });
  }
});

// @desc    Get user expenses
// @route   GET /api/travel-assistant/expenses
// @access  Private
router.get('/expenses', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20, category, startDate, endDate } = req.query;
    const whereClause = { user_id: req.user.id };
    
    if (category) whereClause.category = category;
    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) whereClause.date[Op.gte] = new Date(startDate);
      if (endDate) whereClause.date[Op.lte] = new Date(endDate);
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    
    const { count, rows: expenses } = await Expense.findAndCountAll({
      where: whereClause,
      order: [['date', 'DESC']],
      offset: offset,
      limit: parseInt(limit)
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    res.json({
      success: true,
      data: expenses,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching expenses'
    });
  }
});

// @desc    Update expense
// @route   PUT /api/travel-assistant/expenses/:id
// @access  Private
router.put('/expenses/:id', protect, [
  body('amount').optional().isNumeric().withMessage('Amount must be a number'),
  body('category').optional().isIn(['accommodation', 'transportation', 'food', 'activities', 'shopping', 'emergency', 'other']).withMessage('Invalid category'),
  body('description').optional().notEmpty().withMessage('Description cannot be empty'),
  body('date').optional().isISO8601().withMessage('Invalid date format')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const expense = await Expense.findByPk(req.params.id);
    
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    if (expense.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this expense'
      });
    }

    const updateData = {};
    if (req.body.amount !== undefined) updateData.amount = req.body.amount;
    if (req.body.category) updateData.category = req.body.category;
    if (req.body.description) updateData.description = req.body.description;
    if (req.body.location !== undefined) updateData.location = req.body.location;
    if (req.body.date) updateData.date = req.body.date;
    if (req.body.paymentMethod) updateData.paymentMethod = req.body.paymentMethod;
    if (req.body.receipt !== undefined) updateData.receipt = req.body.receipt;
    if (req.body.tags !== undefined) updateData.tags = req.body.tags ? JSON.parse(req.body.tags) : null;
    if (req.body.isReimbursable !== undefined) updateData.isReimbursable = req.body.isReimbursable;

    await Expense.update(updateData, { where: { id: req.params.id } });
    
    const updatedExpense = await Expense.findByPk(req.params.id);

    res.json({
      success: true,
      data: updatedExpense,
      message: 'Expense updated successfully'
    });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating expense'
    });
  }
});

// @desc    Delete expense
// @route   DELETE /api/travel-assistant/expenses/:id
// @access  Private
router.delete('/expenses/:id', protect, async (req, res) => {
  try {
    const expense = await Expense.findByPk(req.params.id);
    
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    if (expense.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this expense'
      });
    }

    await expense.destroy();

    res.json({
      success: true,
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting expense'
    });
  }
});

// @desc    Upload travel photos
// @route   POST /api/travel-assistant/photos
// @access  Private
router.post('/photos', protect, photoUpload.array('photos', 10), handleUploadError, async (req, res) => {
  try {
    const { location, caption, tags, travel_plan_id, isPublic } = req.body;
    const uploadedPhotos = [];

    // Process each uploaded file
    for (const file of req.files) {
      const photo = await Photo.create({
        user_id: req.user.id,
        travel_plan_id: travel_plan_id || null,
        filename: file.filename,
        originalName: file.originalname,
        url: `/uploads/photos/${req.user.email.replace(/[^a-zA-Z0-9]/g, '_')}/${file.filename}`,
        size: file.size,
        mimeType: file.mimetype,
        location: location || null,
        caption: caption || null,
        tags: tags ? JSON.parse(tags) : null,
        isPublic: isPublic === 'true' || false
      });

      // Award crypto reward for photo upload
      const reward = await cryptoRewardsService.calculateReward(req.user.id, 'photo_upload', {
        hasLocation: !!location,
        hasDescription: !!caption,
        isPublic: photo.isPublic
      });

      if (reward.amount > 0) {
        await Reward.create({
          user_id: req.user.id,
          type: 'photo_upload',
          amount: reward.amount,
          tokenType: 'TRAVEL',
          description: reward.reason,
          sourceId: photo.id,
          sourceType: 'photo',
          status: 'approved'
        });
      }

      uploadedPhotos.push({
        ...photo.toJSON(),
        reward: reward
      });
    }

    res.status(201).json({
      success: true,
      data: uploadedPhotos,
      message: `${uploadedPhotos.length} photo(s) uploaded successfully`
    });
  } catch (error) {
    console.error('Photo upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while uploading photos'
    });
  }
});

// @desc    Get user photos
// @route   GET /api/travel-assistant/photos
// @access  Private
router.get('/photos', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20, isPublic } = req.query;
    const whereClause = { user_id: req.user.id };
    
    if (isPublic !== undefined) {
      whereClause.isPublic = isPublic === 'true';
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    
    const { count, rows: photos } = await Photo.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      offset: offset,
      limit: parseInt(limit)
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    res.json({
      success: true,
      data: photos,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get photos error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching photos'
    });
  }
});

// @desc    Delete photo
// @route   DELETE /api/travel-assistant/photos/:id
// @access  Private
router.delete('/photos/:id', protect, async (req, res) => {
  try {
    const photo = await Photo.findByPk(req.params.id);
    
    if (!photo) {
      return res.status(404).json({
        success: false,
        message: 'Photo not found'
      });
    }

    if (photo.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this photo'
      });
    }

    // Delete photo file from filesystem
    const fs = require('fs');
    const path = require('path');
    const photoPath = path.join(__dirname, '..', 'uploads', 'photos', req.user.email.replace(/[^a-zA-Z0-9]/g, '_'), photo.filename);
    
    if (fs.existsSync(photoPath)) {
      fs.unlinkSync(photoPath);
    }

    await photo.destroy();

    res.json({
      success: true,
      message: 'Photo deleted successfully'
    });
  } catch (error) {
    console.error('Delete photo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting photo'
    });
  }
});

// @desc    Get user's crypto balance
// @route   GET /api/travel-assistant/balance
// @access  Private
router.get('/balance', protect, async (req, res) => {
  try {
    const balance = await cryptoRewardsService.getUserBalance(req.user.id);
    res.json(balance);
  } catch (error) {
    console.error('Balance error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching balance'
    });
  }
});

// @desc    Get reward history
// @route   GET /api/travel-assistant/rewards
// @access  Private
router.get('/rewards', protect, async (req, res) => {
  try {
    const rewards = await Reward.findAll({
      where: { user_id: req.user.id },
      order: [['createdAt', 'DESC']],
      limit: 20
    });

    res.json({
      success: true,
      data: rewards
    });
  } catch (error) {
    console.error('Rewards error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching rewards'
    });
  }
});

module.exports = router;




