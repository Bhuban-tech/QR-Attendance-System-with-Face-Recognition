const rateLimit = require('express-rate-limit')

// Login/Register: max 10 attempts per 15 minutes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      10,
  message: {
    success: false,
    error:   'Too many attempts! Try again in 15 minutes.'
  }
})

// All API routes: max 100 requests per 15 minutes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      100,
  message: {
    success: false,
    error:   'Too many requests!'
  }
})

module.exports = { authLimiter, apiLimiter }