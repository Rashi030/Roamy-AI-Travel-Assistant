const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const GameScore = sequelize.define('GameScore', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  game_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'games',
      key: 'id'
    }
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  maxScore: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  timeSpent: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Time spent in seconds'
  },
  attempts: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  isCompleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  rewardEarned: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: true
  }
}, {
  tableName: 'game_scores',
  timestamps: true
});

module.exports = GameScore;

