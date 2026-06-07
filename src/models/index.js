const sequelize  = require('../config/database')
const User       = require('./User')
const Course     = require('./Course')
const Enrollment = require('./Enrollment')
const Attendance = require('./Attendance')
const Room = require('./Room')
const AttendanceSession = require('./AttendanceSession')
const SessionQrToken = require('./SessionQrToken')
const VoiceCommandLog = require('./VoiceCommandLog')
const MlPredictionRun = require('./MlPredictionRun')
const MlPredictionResult = require('./MlPredictionResult')
const AuditEvent = require('./AuditEvent')
const AuditAnchor = require('./AuditAnchor')
const NotificationLog = require('./NotificationLog')
const DeviceToken = require('./DeviceToken')
const TeacherClassMap = require('./TeacherClassMap')


User.hasMany(Course, {
  as:         'courses',
  foreignKey: 'teacher_id'
})
Course.belongsTo(User, {
  as:         'teacher',
  foreignKey: 'teacher_id'
})

// Student - Enrollments
User.hasMany(Enrollment, {
  as:         'enrollments',
  foreignKey: 'student_id'
})
Enrollment.belongsTo(User, {
  as:         'student',
  foreignKey: 'student_id'
})


Course.hasMany(Enrollment, {
  as:         'enrollments',
  foreignKey: 'course_id'
})
Enrollment.belongsTo(Course, {
  as:         'course',
  foreignKey: 'course_id'
})


User.hasMany(Attendance, {
  as:         'attendances',
  foreignKey: 'student_id'
})
Attendance.belongsTo(User, {
  as:         'student',
  foreignKey: 'student_id'
})


Course.hasMany(Attendance, {
  as:         'attendances',
  foreignKey: 'course_id'
})
Attendance.belongsTo(Course, {
  as:         'course',
  foreignKey: 'course_id'
})

Course.hasMany(AttendanceSession, {
  as: 'sessions',
  foreignKey: 'class_id'
})
AttendanceSession.belongsTo(Course, {
  as: 'class',
  foreignKey: 'class_id'
})

User.hasMany(AttendanceSession, {
  as: 'teachingSessions',
  foreignKey: 'teacher_id'
})
AttendanceSession.belongsTo(User, {
  as: 'teacher',
  foreignKey: 'teacher_id'
})

Room.hasMany(AttendanceSession, {
  as: 'sessions',
  foreignKey: 'room_id'
})
AttendanceSession.belongsTo(Room, {
  as: 'room',
  foreignKey: 'room_id'
})

AttendanceSession.hasMany(SessionQrToken, {
  as: 'qrTokens',
  foreignKey: 'session_id'
})
SessionQrToken.belongsTo(AttendanceSession, {
  as: 'session',
  foreignKey: 'session_id'
})

Attendance.belongsTo(AttendanceSession, {
  as: 'session',
  foreignKey: 'session_id'
})
AttendanceSession.hasMany(Attendance, {
  as: 'attendanceRecords',
  foreignKey: 'session_id'
})

MlPredictionRun.hasMany(MlPredictionResult, {
  as: 'results',
  foreignKey: 'run_id'
})
MlPredictionResult.belongsTo(MlPredictionRun, {
  as: 'run',
  foreignKey: 'run_id'
})

module.exports = {
  sequelize,
  User,
  Course,
  Enrollment,
  Attendance,
  Room,
  AttendanceSession,
  SessionQrToken,
  VoiceCommandLog,
  MlPredictionRun,
  MlPredictionResult,
  AuditEvent,
  AuditAnchor,
  NotificationLog,
  DeviceToken,
  TeacherClassMap
}