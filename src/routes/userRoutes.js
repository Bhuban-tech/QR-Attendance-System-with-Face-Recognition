const express = require('express')
const router = express.Router()
const controller = require('../controllers/userController')
const { authenticate } = require('../middleware/auth')

router.get('/me', authenticate, controller.getMe)

module.exports = router
