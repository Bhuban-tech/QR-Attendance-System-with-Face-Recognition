const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const AttendanceSession = sequelize.define('AttendanceSession', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  teacher_id: { type: DataTypes.INTEGER, allowNull: false },
  class_id: { type: DataTypes.INTEGER, allowNull: false },
  room_id: { type: DataTypes.INTEGER, allowNull: false },
  starts_at: { type: DataTypes.DATE, allowNull: false },
  ends_at: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM('ACTIVE', 'STOPPED'), defaultValue: 'ACTIVE' }
}, {
  tableName: 'attendance_sessions',
  timestamps: true,
  underscored: true
})

module.exports = AttendanceSession
