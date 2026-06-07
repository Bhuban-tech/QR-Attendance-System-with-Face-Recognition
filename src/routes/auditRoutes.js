const express = require('express')
const router = express.Router()
const controller = require('../controllers/auditController')
const { authenticate, authorize } = require('../middleware/auth')

router.post('/events', authenticate, authorize(['TEACHER', 'ADMIN']), controller.createEvent)
router.post('/anchor', authenticate, authorize(['ADMIN']), controller.anchorEvents)
router.get('/events/:entityType/:entityId', authenticate, authorize(['TEACHER', 'ADMIN']), controller.getEventsByEntity)
router.get('/tx/:txHash/verify', authenticate, authorize(['TEACHER', 'ADMIN']), controller.verifyTx)

module.exports = router
