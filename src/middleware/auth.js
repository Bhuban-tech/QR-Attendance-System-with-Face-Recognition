const jwt = require('jsonwebtoken')
const { errorResponse } = require('../utils/helpers')

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(req, res, 'Login required!', 401, 'AUTH_REQUIRED')
    }

   
    const token = authHeader.split(' ')[1]

   
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    
    req.user = decoded

    next() 

  } catch (error) {
    return errorResponse(req, res, 'Invalid or expired token!', 401, 'INVALID_OR_EXPIRED_TOKEN')
  }
}


const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return errorResponse(req, res, 'Access denied! You do not have permission.', 403, 'FORBIDDEN')
    }
    next()
  }
}

module.exports = { authenticate, authorize }