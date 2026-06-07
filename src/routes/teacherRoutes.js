const express = require('express')
const router = express.Router()
const controller = require('../controllers/userController')
const { authenticate, authorize } = require('../middleware/auth')

router.get('/:id/classes', authenticate, authorize(['TEACHER', 'ADMIN', 'PARENT']), controller.getTeacherClasses)

module.exports = router
