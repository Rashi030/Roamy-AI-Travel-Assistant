const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      len: [2, 50],
      notEmpty: true
    }
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
      notEmpty: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [6, 255],
      notEmpty: true
    }
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user'
  },
  avatar_public_id: {
    type: DataTypes.STRING,
    defaultValue: ''
  },
  avatar_url: {
    type: DataTypes.STRING,
    defaultValue: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  address_street: {
    type: DataTypes.STRING,
    allowNull: true
  },
  address_city: {
    type: DataTypes.STRING,
    allowNull: true
  },
  address_state: {
    type: DataTypes.STRING,
    allowNull: true
  },
  address_zipCode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  address_country: {
    type: DataTypes.STRING,
    allowNull: true
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  resetPasswordToken: {
    type: DataTypes.STRING,
    allowNull: true
  },
  resetPasswordExpire: {
    type: DataTypes.DATE,
    allowNull: true
  },
  travel_points: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false
  }
}, {
  tableName: 'users',
  timestamps: true,
  hooks: {
    beforeCreate: async (user) => {
      if (user.password) {
        user.password = await bcrypt.hash(user.password, 12);
      }
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 12);
      }
    }
  }
});

// Compare password method
User.prototype.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Define associations
User.associate = (models) => {
  // User has many orders
  User.hasMany(models.Order, {
    foreignKey: 'user_id',
    as: 'orders'
  });

  // User has many wishlist items
  User.hasMany(models.Wishlist, {
    foreignKey: 'user_id',
    as: 'wishlist'
  });

  // User has many activity logs (as admin)
  User.hasMany(models.ActivityLog, {
    foreignKey: 'admin_id',
    as: 'activityLogs'
  });
};

module.exports = User;

