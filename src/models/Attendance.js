const { DataTypes } = require('sequelize')
const sequelize     = require('../config/database')

const Attendance = sequelize.define('Attendance', {

  id: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true
  },

  attendance_date: {
    type:         DataTypes.DATEONLY,
    allowNull:    false,
    defaultValue: DataTypes.NOW
  },

  status: {
    type:         DataTypes.ENUM('PRESENT', 'ABSENT', 'LATE'),
    defaultValue: 'PRESENT'
  },

  marked_at: {
    type:         DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  method: {
    type: DataTypes.STRING,
    allowNull: true
  },
  confidence: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true
  },

  face_match_score: {
    type: DataTypes.DECIMAL(5, 2)
  }

}, {
  tableName:   'attendance',
  timestamps:  false,
  underscored: true
})

module.exports = Attendance