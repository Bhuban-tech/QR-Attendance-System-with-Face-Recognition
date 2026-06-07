const { DataTypes } = require('sequelize')
const sequelize     = require('../config/database')
const bcrypt        = require('bcryptjs')          // ✅ correct

const User = sequelize.define('User', {

  id: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true
  },

  email: {
    type:      DataTypes.STRING,
    unique:    true,
    allowNull: false
  },

  password_hash: {
    type:      DataTypes.STRING,
    allowNull: false
  },

  full_name: {
    type:      DataTypes.STRING,
    allowNull: false
  },

  role: {
    type:         DataTypes.ENUM('STUDENT', 'TEACHER', 'PARENT', 'ADMIN'),
    defaultValue: 'STUDENT'
  },

  is_active: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true
  },

  face_descriptor: {
    type:      DataTypes.TEXT,
    allowNull: true
  }

}, {
  tableName:   'users',
  timestamps:  true,
  underscored: true
})

// ✅ Hash password before saving
User.beforeCreate(async (user) => {
  user.password_hash = await bcrypt.hash(user.password_hash, 10)
})

// ✅ Check password method
User.prototype.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password_hash)
}

module.exports = User