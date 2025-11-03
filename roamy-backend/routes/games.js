const express = require('express');
const User = require('../models/User');
const Reward = require('../models/Reward');
const cryptoRewardsService = require('../services/cryptoRewardsService');
const { sequelize } = require('../config/database-sqlite');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Test route to verify games routes are loaded
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Games routes are working!',
    route: '/api/games'
  });
});

// @desc    Add travel points to user
// @route   POST /api/games/add-points
// @access  Private
router.post('/add-points', protect, async (req, res) => {
  try {
    console.log('Received request to /api/games/add-points');
    const { points, game_type } = req.body;

    if (!points || points <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid points value'
      });
    }

    // Find user
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'name', 'travel_points']
    });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if travel_points column exists, if not add it to the model
    if (user.travel_points === undefined) {
      console.log('travel_points column not found, attempting to add...');
      // If the column doesn't exist, we'll try to handle it gracefully
      try {
        await sequelize.query(`
          ALTER TABLE users ADD COLUMN travel_points INTEGER DEFAULT 0;
        `);
      } catch (alterError) {
        // Column might already exist or alter failed
        console.log('Could not add travel_points column:', alterError.message);
      }
    }

    // Update travel points
    const currentPoints = user.travel_points || 0;
    const newPoints = currentPoints + points;
    
    await User.update(
      { travel_points: newPoints },
      { where: { id: req.user.id } }
    );

    // Create reward record
    try {
      const rewardDescription = `Completed ${game_type || 'a game'} - Earned ${points} TRAVEL points`;
      await Reward.create({
        user_id: req.user.id,
        type: 'game_completion',
        amount: points,
        tokenType: 'TRAVEL',
        description: rewardDescription,
        status: 'approved'
      });
    } catch (rewardError) {
      console.error('Error creating reward record:', rewardError);
      // Continue even if reward record creation fails
    }

    res.json({
      success: true,
      message: `You earned ${points} travel points!`,
      points: newPoints,
      earned: points,
      game_type: game_type || 'unknown'
    });
  } catch (error) {
    console.error('Add points error:', error);
    console.error('Error details:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Server error while adding points',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Get user's travel points
// @route   GET /api/games/points
// @access  Private
router.get('/points', protect, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'name', 'travel_points']
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      points: user.travel_points || 0,
      user: user.name
    });
  } catch (error) {
    console.error('Get points error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching points'
    });
  }
});

module.exports = router;