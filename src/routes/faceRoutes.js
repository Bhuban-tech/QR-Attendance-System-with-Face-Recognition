const express = require('express')
const router = express.Router()
const controller = require('../controllers/faceController')
const { authenticate } = require('../middleware/auth')

router.post('/enroll', authenticate, controller.enrollFace)

module.exports = router
