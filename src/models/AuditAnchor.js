const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const AuditAnchor = sequelize.define('AuditAnchor', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  root_hash: { type: DataTypes.STRING, allowNull: false },
  tx_hash: { type: DataTypes.STRING, allowNull: false },
  chain_id: { type: DataTypes.STRING, allowNull: false }
}, {
  tableName: 'audit_anchors',
  timestamps: true,
  underscored: true
})

module.exports = AuditAnchor
