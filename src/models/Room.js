const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Room = sequelize.define('Room', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  building: { type: DataTypes.STRING, allowNull: true }
}, {
  tableName: 'rooms',
  timestamps: true,
  underscored: true
})

module.exports = Room
