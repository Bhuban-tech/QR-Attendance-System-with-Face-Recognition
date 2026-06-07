const { DataTypes } = require('sequelize')
const sequelize     = require('../config/database')

const Course = sequelize.define('Course', {

  id: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true
  },

  course_code: {
    type:      DataTypes.STRING,
    unique:    true,
    allowNull: false
  },

  course_name: {
    type:      DataTypes.STRING,
    allowNull: false
  },

  semester: {
    type: DataTypes.INTEGER
  },

  is_active: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true
  }

}, {
  tableName:   'courses',
  timestamps:  true,
  underscored: true
})

module.exports = Course