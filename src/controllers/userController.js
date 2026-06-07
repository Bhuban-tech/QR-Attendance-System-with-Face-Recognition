const { User, Course } = require('../models')
const { successResponse, errorResponse } = require('../utils/helpers')

const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password_hash'] } })
    if (!user) return errorResponse(req, res, 'User not found', 404, 'USER_NOT_FOUND')
    return successResponse(req, res, user)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_ME_FAILED')
  }
}

const getTeacherClasses = async (req, res) => {
  try {
    const { id } = req.params
    const classes = await Course.findAll({ where: { teacher_id: id } })
    return successResponse(req, res, classes)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_TEACHER_CLASSES_FAILED')
  }
}

module.exports = { getMe, getTeacherClasses }
