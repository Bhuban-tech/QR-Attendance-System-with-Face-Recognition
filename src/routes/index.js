const express = require('express')
const router  = express.Router()

router.use('/auth',       require('./authRoutes'))
router.use('/users',      require('./userRoutes'))
router.use('/teachers',   require('./teacherRoutes'))
router.use('/courses',    require('./courseRoutes'))
router.use('/sessions',   require('./sessionRoutes'))
router.use('/attendance', require('./attendanceRoutes'))
router.use('/voice',      require('./voiceRoutes'))
router.use('/ml',         require('./mlRoutes'))
router.use('/audit',      require('./auditRoutes'))
router.use('/notifications', require('./notificationRoutes'))
router.use('/face',          require('./faceRoutes'))

module.exports = router