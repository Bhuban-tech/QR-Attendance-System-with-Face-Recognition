const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const MlPredictionResult = sequelize.define('MlPredictionResult', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  run_id: { type: DataTypes.INTEGER, allowNull: false },
  student_id: { type: DataTypes.INTEGER, allowNull: false },
  risk_score: { type: DataTypes.DECIMAL(6, 5), allowNull: false },
  risk_band: { type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH'), allowNull: false },
  features: { type: DataTypes.JSON, allowNull: true }
}, {
  tableName: 'ml_prediction_results',
  timestamps: true,
  underscored: true
})

module.exports = MlPredictionResult
