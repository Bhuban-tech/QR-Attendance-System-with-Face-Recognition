const { NotificationLog, DeviceToken } = require('../models')
const { successResponse, errorResponse } = require('../utils/helpers')

const sendNotification = async (req, res) => {
  try {
    const { userId, channel, message, metadata } = req.body
    const row = await NotificationLog.create({
      user_id: userId || null,
      channel,
      message,
      status: 'SENT',
      metadata: metadata || {}
    })
    return successResponse(req, res, row, 201)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'NOTIFICATION_SEND_FAILED')
  }
}

const proactiveAbsence = async (req, res) => {
  return successResponse(req, res, { queued: true, ...req.body })
}

const registerDeviceToken = async (req, res) => {
  try {
    const { userId, provider, token } = req.body
    const row = await DeviceToken.create({
      user_id: userId,
      provider: provider || 'FCM',
      device_token: token
    })
    return successResponse(req, res, row, 201)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'DEVICE_TOKEN_REGISTER_FAILED')
  }
}

module.exports = { sendNotification, proactiveAbsence, registerDeviceToken }
