const crypto = require('crypto')
const { AttendanceSession, SessionQrToken, Course, Room } = require('../models')
const { successResponse, errorResponse } = require('../utils/helpers')

const MAX_ACTIVE_SESSIONS = 5

const generateQrToken = () => crypto.randomBytes(24).toString('hex')

const startSession = async (req, res) => {
  try {
    const { classId, roomId, startsAt, endsAt } = req.body
    const teacherId = req.user.id

    const [klass, room] = await Promise.all([
      Course.findByPk(classId),
      Room.findByPk(roomId)
    ])
    if (!klass || !room) {
      return errorResponse(req, res, 'Invalid classId or roomId', 400, 'INVALID_CLASS_OR_ROOM')
    }

    const activeCount = await AttendanceSession.count({
      where: { teacher_id: teacherId, status: 'ACTIVE' }
    })
    if (activeCount >= MAX_ACTIVE_SESSIONS) {
      return errorResponse(req, res, 'Teacher already has 5 active sessions', 409, 'MAX_ACTIVE_SESSIONS_REACHED')
    }

    const session = await AttendanceSession.create({
      teacher_id: teacherId,
      class_id: classId,
      room_id: roomId,
      starts_at: startsAt,
      ends_at: endsAt,
      status: 'ACTIVE'
    })

    const token = await SessionQrToken.create({
      session_id: session.id,
      token: generateQrToken(),
      version: 1,
      expires_at: new Date(Date.now() + 30000)
    })

    return successResponse(req, res, { session, qr: token }, 201)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'START_SESSION_FAILED')
  }
}

const stopSession = async (req, res) => {
  try {
    const { sessionId } = req.params
    const session = await AttendanceSession.findByPk(sessionId)
    if (!session) {
      return errorResponse(req, res, 'Session not found', 404, 'SESSION_NOT_FOUND')
    }
    session.status = 'STOPPED'
    await session.save()
    return successResponse(req, res, session)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'STOP_SESSION_FAILED')
  }
}

const getActiveSessions = async (req, res) => {
  try {
    const teacherId = req.query.teacherId || req.user.id
    const sessions = await AttendanceSession.findAll({
      where: { teacher_id: teacherId, status: 'ACTIVE' },
      include: [{ model: Course, as: 'class' }, { model: Room, as: 'room' }],
      order: [['starts_at', 'DESC']]
    })
    return successResponse(req, res, sessions)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_ACTIVE_SESSIONS_FAILED')
  }
}

const rotateQr = async (req, res) => {
  try {
    const { sessionId } = req.params
    const session = await AttendanceSession.findByPk(sessionId)
    if (!session || session.status !== 'ACTIVE') {
      return errorResponse(req, res, 'Session is not active', 400, 'SESSION_NOT_ACTIVE')
    }

    const latest = await SessionQrToken.findOne({
      where: { session_id: sessionId },
      order: [['version', 'DESC']]
    })

    const newToken = await SessionQrToken.create({
      session_id: sessionId,
      token: generateQrToken(),
      version: latest ? latest.version + 1 : 1,
      expires_at: new Date(Date.now() + 30000)
    })

    return successResponse(req, res, newToken)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'ROTATE_QR_FAILED')
  }
}

const getCurrentQr = async (req, res) => {
  try {
    const { sessionId } = req.params
    const token = await SessionQrToken.findOne({
      where: { session_id: sessionId },
      order: [['version', 'DESC']]
    })
    if (!token) {
      return errorResponse(req, res, 'QR token not found', 404, 'QR_NOT_FOUND')
    }
    return successResponse(req, res, token)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_QR_FAILED')
  }
}

module.exports = { startSession, stopSession, getActiveSessions, rotateQr, getCurrentQr }
