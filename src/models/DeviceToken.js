const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const DeviceToken = sequelize.define('DeviceToken', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  provider: { type: DataTypes.STRING, allowNull: false, defaultValue: 'FCM' },
  device_token: { type: DataTypes.TEXT, allowNull: false }
}, {
  tableName: 'device_tokens',
  timestamps: true,
  underscored: true
})

module.exports = DeviceToken
