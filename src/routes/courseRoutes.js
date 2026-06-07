const express    = require('express')
const router     = express.Router()
const controller = require('../controllers/courseController')
const { authenticate, authorize } = require('../middleware/auth')

router.get('/',         authenticate, controller.getAllCourses)
router.get('/my',       authenticate, authorize(['TEACHER']), controller.getMyCourses)
router.post('/create',  authenticate, authorize(['TEACHER', 'ADMIN']), controller.createCourse)
router.post('/enroll',  authenticate, authorize(['TEACHER', 'ADMIN']), controller.enrollStudent)

module.exports = router