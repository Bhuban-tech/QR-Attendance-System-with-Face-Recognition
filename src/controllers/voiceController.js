const { VoiceCommandLog, AttendanceSession, Attendance, Enrollment } = require('../models')
const { successResponse, errorResponse } = require('../utils/helpers')

const supported = [
  'Start attendance for <course>',
  'Who is absent today?',
  'Mark everyone present'
]

const executeCommand = async (req, res) => {
  const { teacherId, transcript, locale } = req.body
  const normalized = (transcript || '').toLowerCase()
  let action = 'UNKNOWN'
  let status = 'SUCCESS'
  let result = {}

  try {
    if (normalized.includes('start attendance')) {
      action = 'START_SESSION'
      result = { hint: 'Use /api/sessions/start with resolved classId and roomId' }
    } else if (normalized.includes('absent')) {
      action = 'LIST_ABSENTEES'
      const active = await AttendanceSession.findOne({
        where: { teacher_id: teacherId, status: 'ACTIVE' },
        order: [['created_at', 'DESC']]
      })
      if (!active) return errorResponse(req, res, 'No active session for teacher', 400, 'NO_ACTIVE_SESSION')
      const enrolled = await Enrollment.findAll({ where: { course_id: active.class_id } })
      const marked = await Attendance.findAll({ where: { session_id: active.id } })
      const markedIds = new Set(marked.map((m) => m.student_id))
      result = { absentees: enrolled.filter((e) => !markedIds.has(e.student_id)).map((e) => e.student_id) }
    } else if (normalized.includes('mark everyone present')) {
      action = 'BULK_MARK_PRESENT'
      result = { hint: 'Use /api/attendance/bulk-mark-present for active session' }
    } else {
      status = 'FAILED'
      return errorResponse(req, res, 'Unsupported command', 400, 'UNSUPPORTED_COMMAND')
    }

    await VoiceCommandLog.create({
      teacher_id: teacherId,
      transcript,
      locale,
      action,
      status,
      details: result
    })
    return successResponse(req, res, { action, result })
  } catch (error) {
    await VoiceCommandLog.create({
      teacher_id: teacherId,
      transcript,
      locale,
      action,
      status: 'FAILED',
      details: { error: error.message }
    })
    return errorResponse(req, res, error.message, 500, 'VOICE_COMMAND_FAILED')
  }
}

const getSupportedCommands = async (req, res) => successResponse(req, res, supported)

module.exports = { executeCommand, getSupportedCommands }
