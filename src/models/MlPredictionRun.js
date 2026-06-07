const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const MlPredictionRun = sequelize.define('MlPredictionRun', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  class_id: { type: DataTypes.INTEGER, allowNull: false },
  run_date: { type: DataTypes.DATEONLY, allowNull: false },
  include_features: { type: DataTypes.BOOLEAN, defaultValue: false },
  status: { type: DataTypes.ENUM('SUCCESS', 'FAILED'), allowNull: false },
  error_message: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'ml_prediction_runs',
  timestamps: true,
  underscored: true
})

module.exports = MlPredictionRun
