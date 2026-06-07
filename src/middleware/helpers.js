// Reusable functions used everywhere

// Success response - same format every time
const successResponse = (res, data, message = 'Success') => {
  return res.json({
    success: true,
    message,
    data
  })
}

// Error response - same format every time
const errorResponse = (res, message, status = 400) => {
  return res.status(status).json({
    success: false,
    error: message
  })
}

// Get today date as YYYY-MM-DD
const getTodayDate = () => {
  return new Date().toISOString().split('T')[0]
}

module.exports = { successResponse, errorResponse, getTodayDate }