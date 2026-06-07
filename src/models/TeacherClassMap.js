const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const TeacherClassMap = sequelize.define('TeacherClassMap', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  teacher_id: { type: DataTypes.INTEGER, allowNull: false },
  class_id: { type: DataTypes.INTEGER, allowNull: false }
}, {
  tableName: 'teacher_class_map',
  timestamps: true,
  underscored: true
})

module.exports = TeacherClassMap
