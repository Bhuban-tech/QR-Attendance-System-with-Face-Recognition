const { Course, User, Enrollment } = require('../models')
const { successResponse, errorResponse } = require('../utils/helpers')

// ─── CREATE COURSE ───────────────────────────────
const createCourse = async (req, res) => {
  try {
    const { course_code, course_name, semester } = req.body
    const teacher_id = req.user.id   // from JWT token

    // Check fields
    if (!course_code || !course_name) {
      return errorResponse(req, res, 'Course code and name required!', 400, 'VALIDATION_ERROR')
    }

    // Check course code exists
    const existing = await Course.findOne({ where: { course_code } })
    if (existing) {
      return errorResponse(req, res, 'Course code already exists!', 409, 'COURSE_EXISTS')
    }

    const course = await Course.create({
      course_code,
      course_name,
      semester,
      teacher_id
    })

    return successResponse(req, res, course, 201)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'CREATE_COURSE_FAILED')
  }
}

// ─── GET ALL COURSES ─────────────────────────────
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: [{
        model:      User,
        as:         'teacher',
        attributes: ['id', 'full_name', 'email']
      }]
    })
    return successResponse(req, res, courses)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_COURSES_FAILED')
  }
}

// ─── GET MY COURSES (Teacher) ────────────────────
const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      where: { teacher_id: req.user.id }
    })
    return successResponse(req, res, courses)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_MY_COURSES_FAILED')
  }
}

// ─── ENROLL STUDENT ──────────────────────────────
const enrollStudent = async (req, res) => {
  try {
    const { student_id, course_id } = req.body

    // Check already enrolled
    const existing = await Enrollment.findOne({
      where: { student_id, course_id }
    })
    if (existing) {
      return errorResponse(req, res, 'Student already enrolled!', 409, 'ALREADY_ENROLLED')
    }

    const enrollment = await Enrollment.create({
      student_id,
      course_id
    })

    return successResponse(req, res, enrollment, 201)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'ENROLL_STUDENT_FAILED')
  }
}

module.exports = {
  createCourse,
  getAllCourses,
  getMyCourses,
  enrollStudent
}