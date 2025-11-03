const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ActivityLog = sequelize.define('ActivityLog', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  admin_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  admin_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  affected_item_type: {
    type: DataTypes.ENUM('package', 'user', 'order', 'pricing', 'system'),
    allowNull: true
  },
  affected_item_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  affected_item_name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  old_values: {
    type: DataTypes.JSON,
    allowNull: true
  },
  new_values: {
    type: DataTypes.JSON,
    allowNull: true
  },
  ip_address: {
    type: DataTypes.STRING,
    allowNull: true
  },
  user_agent: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'activity_logs',
  timestamps: true,
  indexes: [
    {
      fields: ['admin_id']
    },
    {
      fields: ['action']
    },
    {
      fields: ['affected_item_type', 'affected_item_id']
    },
    {
      fields: ['created_at']
    }
  ]
});

// Define associations
ActivityLog.associate = (models) => {
  // Activity log belongs to an admin user
  ActivityLog.belongsTo(models.User, {
    foreignKey: 'admin_id',
    as: 'admin'
  });
};

module.exports = ActivityLog;
