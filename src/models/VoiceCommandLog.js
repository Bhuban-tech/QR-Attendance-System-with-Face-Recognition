const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const VoiceCommandLog = sequelize.define('VoiceCommandLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  teacher_id: { type: DataTypes.INTEGER, allowNull: false },
  transcript: { type: DataTypes.TEXT, allowNull: false },
  locale: { type: DataTypes.STRING, allowNull: true },
  action: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.ENUM('SUCCESS', 'FAILED'), allowNull: false },
  details: { type: DataTypes.JSON, allowNull: true }
}, {
  tableName: 'voice_command_logs',
  timestamps: true,
  underscored: true
})

module.exports = VoiceCommandLog
