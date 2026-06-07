const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const SessionQrToken = sequelize.define('SessionQrToken', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  session_id: { type: DataTypes.INTEGER, allowNull: false },
  token: { type: DataTypes.STRING, allowNull: false },
  version: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  expires_at: { type: DataTypes.DATE, allowNull: false }
}, {
  tableName: 'session_qr_tokens',
  timestamps: true,
  underscored: true
})

module.exports = SessionQrToken
