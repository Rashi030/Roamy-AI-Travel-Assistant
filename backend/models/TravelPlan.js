const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TravelPlan = sequelize.define('TravelPlan', {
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
  destination: {
    type: DataTypes.STRING,
    allowNull: false
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false
  },
  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  budget: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  interests: {
    type: DataTypes.JSON,
    allowNull: false,
    comment: 'Array of user interests like adventure, culture, food, etc.'
  },
  travelType: {
    type: DataTypes.ENUM('solo', 'couple', 'family', 'group', 'business'),
    allowNull: false
  },
  accommodation: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Hotel preferences, budget range, etc.'
  },
  transportation: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Flight, train, bus preferences'
  },
  activities: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Suggested activities based on interests'
  },
  status: {
    type: DataTypes.ENUM('planning', 'confirmed', 'ongoing', 'completed', 'cancelled'),
    defaultValue: 'planning'
  },
  isPublic: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  tags: {
    type: DataTypes.JSON,
    allowNull: true
  }
}, {
  tableName: 'travel_plans',
  timestamps: true
});

module.exports = TravelPlan;

