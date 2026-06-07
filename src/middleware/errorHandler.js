const { errorResponse } = require('../utils/helpers')

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message)

  // Database validation error
  if (err.name === 'SequelizeValidationError') {
    return errorResponse(req, res, err.errors[0].message, 400, 'DB_VALIDATION_ERROR')
  }

  // Duplicate entry error (email already exists)
  if (err.name === 'SequelizeUniqueConstraintError') {
    return errorResponse(req, res, 'Already exists!', 400, 'DB_UNIQUE_CONSTRAINT')
  }

  // JWT error
  if (err.name === 'JsonWebTokenError') {
    return errorResponse(req, res, 'Invalid token!', 401, 'INVALID_TOKEN')
  }

  return errorResponse(req, res, err.message || 'Something went wrong!', err.status || 500, 'INTERNAL_ERROR')
}

module.exports = errorHandler