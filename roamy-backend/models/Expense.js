const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Expense = sequelize.define('Expense', {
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
  travel_plan_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'travel_plans',
      key: 'id'
    }
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  category: {
    type: DataTypes.ENUM('accommodation', 'transportation', 'food', 'activities', 'shopping', 'emergency', 'other'),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  paymentMethod: {
    type: DataTypes.ENUM('cash', 'card', 'digital_wallet', 'crypto', 'other'),
    allowNull: false
  },
  receipt: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'URL to receipt image'
  },
  tags: {
    type: DataTypes.JSON,
    allowNull: true
  },
  isReimbursable: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'expenses',
  timestamps: true
});

module.exports = Expense;

