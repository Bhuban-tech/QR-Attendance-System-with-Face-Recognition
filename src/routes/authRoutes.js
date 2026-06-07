const express    = require('express')
const router     = express.Router()
const controller = require('../controllers/authController')
const { authenticate, authorize } = require('../middleware/auth')
const { authLimiter }             = require('../middleware/rateLimiter')

// Public routes
router.post('/register', authLimiter, controller.register)
router.post('/login',    authLimiter, controller.login)
router.post('/refresh',  authLimiter, controller.refresh)

// Protected routes
router.get('/profile',   authenticate, controller.getProfile)
router.get('/users',     authenticate, authorize(['ADMIN']), controller.getAllUsers)

module.exports = router