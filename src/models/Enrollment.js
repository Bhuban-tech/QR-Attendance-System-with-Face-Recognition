const { DataTypes } = require('sequelize')
const sequelize     = require('../config/database')

// This connects Students to Courses
// Like a joining table
const Enrollment = sequelize.define('Enrollment', {

  id: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true
  },

  enrolled_at: {
    type:         DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName:   'enrollments',
  timestamps:  false,
  underscored: true
})

module.exports = Enrollment