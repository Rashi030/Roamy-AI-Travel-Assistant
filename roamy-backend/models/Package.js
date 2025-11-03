const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Package = sequelize.define('Package', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      len: [1, 100],
      notEmpty: true
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      len: [1, 1000],
      notEmpty: true
    }
  },
  shortDescription: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  originalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: 0
    }
  },
  discount: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0,
      max: 100
    }
  },
  category: {
    type: DataTypes.ENUM('adventure', 'beach', 'mountain', 'city', 'cultural', 'wildlife', 'luxury', 'budget', 'family', 'honeymoon'),
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('tour', 'hotel', 'flight', 'package', 'activity'),
    allowNull: false
  },
  location_country: {
    type: DataTypes.STRING,
    allowNull: false
  },
  location_city: {
    type: DataTypes.STRING,
    allowNull: false
  },
  location_state: {
    type: DataTypes.STRING,
    allowNull: true
  },
  location_lat: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: true
  },
  location_lng: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: true
  },
  duration_days: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1
    }
  },
  duration_nights: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true
  },
  highlights: {
    type: DataTypes.JSON,
    allowNull: true
  },
  included: {
    type: DataTypes.JSON,
    allowNull: true
  },
  excluded: {
    type: DataTypes.JSON,
    allowNull: true
  },
  itinerary: {
    type: DataTypes.JSON,
    allowNull: true
  },
  ratings_average: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0,
    validate: {
      min: 0,
      max: 5
    }
  },
  ratings_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  reviews: {
    type: DataTypes.JSON,
    allowNull: true
  },
  maxGroupSize: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1
    }
  },
  minAge: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  difficulty: {
    type: DataTypes.ENUM('easy', 'moderate', 'challenging', 'expert'),
    allowNull: true
  },
  season: {
    type: DataTypes.JSON,
    allowNull: true
  },
  tags: {
    type: DataTypes.JSON,
    allowNull: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  isFeatured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  sold: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  tripPlan: {
    type: DataTypes.JSON,
    allowNull: true
  },
  createdBy: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'packages',
  timestamps: true
});

// Define associations
Package.associate = (models) => {
  // Package belongs to a user (creator)
  Package.belongsTo(models.User, {
    foreignKey: 'createdBy',
    as: 'creator'
  });

  // Package has many wishlist items
  Package.hasMany(models.Wishlist, {
    foreignKey: 'package_id',
    as: 'wishlistItems'
  });
};

module.exports = Package;

