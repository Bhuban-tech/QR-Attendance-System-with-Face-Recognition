const {
  Attendance,
  User,
  Course,
  Enrollment,
  AttendanceSession,
  AuditEvent
} = require('../models')
const { successResponse, errorResponse, getTodayDate } = require('../utils/helpers')
const crypto = require('crypto')

const createAuditEvent = async ({ entityType, entityId, eventType, payload }) => {
  const previous = await AuditEvent.findOne({ order: [['id', 'DESC']] })
  const previousHash = previous ? previous.event_hash : null
  const eventHash = crypto
    .createHash('sha256')
    .update(JSON.stringify({ entityType, entityId, eventType, payload, previousHash }))
    .digest('hex')

  await AuditEvent.create({
    entity_type: entityType,
    entity_id: String(entityId),
    event_type: eventType,
    payload,
    event_hash: eventHash,
    previous_hash: previousHash
  })
}

const markAttendance = async (req, res) => {
  try {
    const { course_id, qr_code, face_descriptor } = req.body
    const student_id = req.user.id
    const today      = getTodayDate()

    if (!face_descriptor) {
      return errorResponse(req, res, 'Face descriptor is required for verification', 400, 'FACE_REQUIRED')
    }

    // Step 1: Verify face against enrolled user profile
    const user = await User.findByPk(student_id)
    if (!user || !user.face_descriptor) {
      return errorResponse(req, res, 'Face not enrolled for this user', 403, 'FACE_NOT_ENROLLED')
    }

    const enrolledDesc = typeof user.face_descriptor === 'string' 
      ? JSON.parse(user.face_descriptor) 
      : user.face_descriptor
      
    const liveDesc = typeof face_descriptor === 'string'
      ? JSON.parse(face_descriptor)
      : face_descriptor

    if (!Array.isArray(enrolledDesc) || !Array.isArray(liveDesc) || enrolledDesc.length !== liveDesc.length) {
      return errorResponse(req, res, 'Invalid face descriptor formats', 400, 'INVALID_FACE_FORMAT')
    }

    let sum = 0;
    for (let i = 0; i < enrolledDesc.length; i++) {
      sum += Math.pow(enrolledDesc[i] - liveDesc[i], 2);
    }
    const distance = Math.sqrt(sum);

    // Assuming a strict threshold of 0.5 for face match
    if (distance > 0.5) {
      return errorResponse(req, res, 'Face verification failed', 403, 'FACE_MISMATCH')
    }

    // Step 2: Check enrolled
    const enrollment = await Enrollment.findOne({
      where: { student_id, course_id }
    })
    if (!enrollment) {
      return errorResponse(req, res, 'You are not enrolled in this course!', 403, 'NOT_ENROLLED')
    }

    // Step 2: Check already marked today
    const existing = await Attendance.findOne({
      where: { student_id, course_id, attendance_date: today }
    })
    if (existing) {
      return errorResponse(req, res, 'Attendance already marked today!', 409, 'ALREADY_MARKED')
    }

    // Step 3: Save attendance
    const attendance = await Attendance.create({
      student_id,
      course_id,
      attendance_date: today,
      status:          'PRESENT',
      marked_at:       new Date()
    })

    await createAuditEvent({
      entityType: 'attendance',
      entityId: attendance.id,
      eventType: 'ATTENDANCE_MARKED',
      payload: { student_id, course_id, attendance_date: today }
    })

    return successResponse(req, res, attendance)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'ATTENDANCE_MARK_FAILED')
  }
}

// ─── GET TODAY ATTENDANCE ────────────────────────
const getTodayAttendance = async (req, res) => {
  try {
    const { course_id } = req.params
    const today         = getTodayDate()

    const attendance = await Attendance.findAll({
      where: { course_id, attendance_date: today },
      include: [{
        model:      User,
        as:         'student',
        attributes: ['id', 'full_name', 'email']
      }],
      order: [['marked_at', 'DESC']]
    })

    return successResponse(req, res, attendance)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_TODAY_ATTENDANCE_FAILED')
  }
}

// ─── GET STUDENT ATTENDANCE ──────────────────────
const getMyAttendance = async (req, res) => {
  try {
    const student_id = req.user.id

    const attendance = await Attendance.findAll({
      where: { student_id },
      include: [{
        model:      Course,
        as:         'course',
        attributes: ['id', 'course_name', 'course_code']
      }],
      order: [['attendance_date', 'DESC']]
    })

    return successResponse(req, res, attendance)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_MY_ATTENDANCE_FAILED')
  }
}

const markAttendanceForSession = async (req, res) => {
  try {
    const { sessionId, studentId, method, confidence } = req.body
    const session = await AttendanceSession.findByPk(sessionId)
    if (!session || session.status !== 'ACTIVE') {
      return errorResponse(req, res, 'Session is not active', 400, 'SESSION_NOT_ACTIVE')
    }

    const existing = await Attendance.findOne({
      where: { session_id: sessionId, student_id: studentId, attendance_date: getTodayDate() }
    })
    if (existing) {
      return errorResponse(req, res, 'Attendance already marked for this session', 409, 'DUPLICATE_ATTENDANCE')
    }

    const row = await Attendance.create({
      session_id: sessionId,
      student_id: studentId,
      course_id: session.class_id,
      attendance_date: getTodayDate(),
      method,
      confidence,
      status: 'PRESENT',
      marked_at: new Date()
    })

    await createAuditEvent({
      entityType: 'attendance_session',
      entityId: sessionId,
      eventType: 'ATTENDANCE_MARKED',
      payload: { studentId, method, confidence }
    })

    return successResponse(req, res, row, 201)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'MARK_ATTENDANCE_FAILED')
  }
}

const bulkMarkPresent = async (req, res) => {
  try {
    const { sessionId, reason } = req.body
    const session = await AttendanceSession.findByPk(sessionId)
    if (!session || session.status !== 'ACTIVE') {
      return errorResponse(req, res, 'Session is not active', 400, 'SESSION_NOT_ACTIVE')
    }

    const enrolled = await Enrollment.findAll({ where: { course_id: session.class_id } })
    const today = getTodayDate()
    const created = []

    for (const item of enrolled) {
      const exists = await Attendance.findOne({
        where: { session_id: sessionId, student_id: item.student_id, attendance_date: today }
      })
      if (!exists) {
        const row = await Attendance.create({
          session_id: sessionId,
          student_id: item.student_id,
          course_id: session.class_id,
          attendance_date: today,
          method: 'bulk',
          confidence: null,
          status: 'PRESENT',
          marked_at: new Date()
        })
        created.push(row)
      }
    }

    await createAuditEvent({
      entityType: 'attendance_session',
      entityId: sessionId,
      eventType: 'BULK_MARK_PRESENT',
      payload: { reason, markedCount: created.length }
    })

    return successResponse(req, res, { marked: created.length, reason })
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'BULK_MARK_FAILED')
  }
}

const getSessionAttendance = async (req, res) => {
  try {
    const { sessionId } = req.params
    const rows = await Attendance.findAll({
      where: { session_id: sessionId },
      include: [{ model: User, as: 'student', attributes: ['id', 'full_name', 'email'] }],
      order: [['marked_at', 'DESC']]
    })
    return successResponse(req, res, rows)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_SESSION_ATTENDANCE_FAILED')
  }
}

module.exports = {
  markAttendance,
  getTodayAttendance,
  getMyAttendance,
  markAttendanceForSession,
  bulkMarkPresent,
  getSessionAttendance
}