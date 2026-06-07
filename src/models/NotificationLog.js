const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const NotificationLog = sequelize.define('NotificationLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  channel: { type: DataTypes.STRING, allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
  status: { type: DataTypes.ENUM('QUEUED', 'SENT', 'FAILED'), defaultValue: 'QUEUED' },
  metadata: { type: DataTypes.JSON, allowNull: true }
}, {
  tableName: 'notification_logs',
  timestamps: true,
  underscored: true
})

module.exports = NotificationLog
