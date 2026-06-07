const express = require('express')
const router = express.Router()
const controller = require('../controllers/mlController')
const { authenticate, authorize } = require('../middleware/auth')

router.post('/predictions/next-day', authenticate, authorize(['TEACHER', 'ADMIN']), controller.nextDayPrediction)
router.post('/predictions/alerts/send', authenticate, authorize(['TEACHER', 'ADMIN']), controller.sendAlerts)
router.post('/models/retrain', authenticate, authorize(['ADMIN']), controller.retrainModel)
router.get('/models/status', authenticate, controller.modelStatus)

module.exports = router
