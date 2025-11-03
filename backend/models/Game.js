const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Game = sequelize.define('Game', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('quiz', 'memory', 'puzzle', 'trivia', 'scavenger_hunt'),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  rules: {
    type: DataTypes.JSON,
    allowNull: false
  },
  difficulty: {
    type: DataTypes.ENUM('easy', 'medium', 'hard'),
    allowNull: false
  },
  rewardAmount: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
    comment: 'Reward in crypto tokens'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  maxAttempts: {
    type: DataTypes.INTEGER,
    defaultValue: 3
  },
  timeLimit: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Time limit in seconds'
  }
}, {
  tableName: 'games',
  timestamps: true
});

module.exports = Game;

