const express    = require('express')
const router     = express.Router()
const controller = require('../controllers/attendanceController')
const { authenticate, authorize } = require('../middleware/auth')

router.post('/mark-self',          authenticate, authorize(['STUDENT']), controller.markAttendance)
router.get('/today/:course_id', authenticate, authorize(['TEACHER']), controller.getTodayAttendance)
router.get('/my',             authenticate, authorize(['STUDENT']), controller.getMyAttendance)
router.post('/mark', authenticate, authorize(['TEACHER', 'ADMIN']), controller.markAttendanceForSession)
router.post('/bulk-mark-present', authenticate, authorize(['TEACHER', 'ADMIN']), controller.bulkMarkPresent)
router.get('/session/:sessionId', authenticate, authorize(['TEACHER', 'ADMIN']), controller.getSessionAttendance)

module.exports = router