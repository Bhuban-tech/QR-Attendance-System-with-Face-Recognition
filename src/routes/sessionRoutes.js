const express = require('express')
const router = express.Router()
const controller = require('../controllers/sessionController')
const { authenticate, authorize } = require('../middleware/auth')

router.post('/start', authenticate, authorize(['TEACHER', 'ADMIN']), controller.startSession)
router.post('/:sessionId/stop', authenticate, authorize(['TEACHER', 'ADMIN']), controller.stopSession)
router.get('/active', authenticate, authorize(['TEACHER', 'ADMIN']), controller.getActiveSessions)
router.post('/:sessionId/rotate-qr', authenticate, authorize(['TEACHER', 'ADMIN']), controller.rotateQr)
router.get('/:sessionId/qr', authenticate, authorize(['TEACHER', 'ADMIN']), controller.getCurrentQr)

module.exports = router
