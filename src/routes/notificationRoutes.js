const express = require('express')
const router = express.Router()
const controller = require('../controllers/notificationController')
const { authenticate, authorize } = require('../middleware/auth')

router.post('/send', authenticate, authorize(['TEACHER', 'ADMIN']), controller.sendNotification)
router.post('/proactive-absence', authenticate, authorize(['TEACHER', 'ADMIN']), controller.proactiveAbsence)
router.post('/register-device-token', authenticate, controller.registerDeviceToken)

module.exports = router
