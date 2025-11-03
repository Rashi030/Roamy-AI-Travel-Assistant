const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Wishlist = sequelize.define('Wishlist', {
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
  package_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'packages',
      key: 'id'
    }
  }
}, {
  tableName: 'wishlists',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'package_id']
    }
  ]
});

// Define associations
Wishlist.associate = (models) => {
  // Wishlist belongs to a user
  Wishlist.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user'
  });

  // Wishlist belongs to a package
  Wishlist.belongsTo(models.Package, {
    foreignKey: 'package_id',
    as: 'package'
  });
};

module.exports = Wishlist;
