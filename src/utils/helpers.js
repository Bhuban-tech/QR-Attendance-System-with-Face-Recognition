const buildMeta = (req) => ({
  requestId: req.requestId || 'unknown',
  timestamp: new Date().toISOString()
})

const successResponse = (req, res, data = null, status = 200) => {
  return res.status(status).json({
    success: true,
    data,
    error: null,
    meta: buildMeta(req)
  })
}

const errorResponse = (req, res, message, status = 400, code = 'BAD_REQUEST') => {
  return res.status(status).json({
    success: false,
    data: null,
    error: {
      code,
      message
    },
    meta: buildMeta(req)
  })
}

const getTodayDate = () => new Date().toISOString().split('T')[0]

module.exports = { successResponse, errorResponse, getTodayDate, buildMeta }