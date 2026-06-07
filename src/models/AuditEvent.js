const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const AuditEvent = sequelize.define('AuditEvent', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  entity_type: { type: DataTypes.STRING, allowNull: false },
  entity_id: { type: DataTypes.STRING, allowNull: false },
  event_type: { type: DataTypes.STRING, allowNull: false },
  payload: { type: DataTypes.JSON, allowNull: false },
  event_hash: { type: DataTypes.STRING, allowNull: false },
  previous_hash: { type: DataTypes.STRING, allowNull: true }
}, {
  tableName: 'audit_events',
  timestamps: true,
  underscored: true
})

module.exports = AuditEvent
