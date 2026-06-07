const express = require('express')
const router = express.Router()
const controller = require('../controllers/voiceController')
const { authenticate, authorize } = require('../middleware/auth')

router.post('/commands/execute', authenticate, authorize(['TEACHER', 'ADMIN']), controller.executeCommand)
router.get('/commands/supported', authenticate, controller.getSupportedCommands)

module.exports = router
