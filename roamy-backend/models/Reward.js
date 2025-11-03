const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Reward = sequelize.define('Reward', {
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
  type: {
    type: DataTypes.ENUM('photo_upload', 'review_post', 'tip_share', 'engagement', 'game_completion', 'expense_tracking', 'admin_grant'),
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
    comment: 'Reward amount in crypto tokens'
  },
  tokenType: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'TRAVEL',
    comment: 'Type of crypto token'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  sourceId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'ID of the source (photo, review, etc.)'
  },
  sourceType: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Type of source (photo, review, tip, etc.)'
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'distributed', 'cancelled'),
    defaultValue: 'pending'
  },
  transactionHash: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Blockchain transaction hash'
  },
  distributedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'rewards',
  timestamps: true
});

module.exports = Reward;

