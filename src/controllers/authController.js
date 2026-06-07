const jwt      = require('jsonwebtoken')
const { User } = require('../models')
const {
  successResponse,
  errorResponse
} = require('../utils/helpers')

// ─── REGISTER ────────────────────────────────────
const register = async (req, res) => {
  try {
    const { email, password, full_name, role } = req.body

    // Check all fields are filled
    if (!email || !password || !full_name) {
      return errorResponse(req, res, 'All fields are required!', 400, 'VALIDATION_ERROR')
    }

    
    const existing = await User.findOne({ where: { email } })
    if (existing) {
      return errorResponse(req, res, 'Email already registered!', 409, 'EMAIL_ALREADY_EXISTS')
    }

    // Create user
    const user = await User.create({
      email,
      password_hash: password,
      full_name,
      role: role || 'STUDENT'
    })

    return successResponse(req, res, {
      id:        user.id,
      email:     user.email,
      full_name: user.full_name,
      role:      user.role
    }, 201)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'REGISTER_FAILED')
  }
}

// ─── LOGIN ───────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Check fields
    if (!email || !password) {
      return errorResponse(req, res, 'Email and password required!', 400, 'VALIDATION_ERROR')
    }

    // Find user
    const user = await User.findOne({ where: { email } })
    if (!user) {
      return errorResponse(req, res, 'Invalid email or password!', 401, 'INVALID_CREDENTIALS')
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return errorResponse(req, res, 'Invalid email or password!', 401, 'INVALID_CREDENTIALS')
    }

    // Generate token
    const token = jwt.sign(
      {
        id:    user.id,
        email: user.email,
        role:  user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    )

    const refreshToken = jwt.sign(
      { id: user.id, role: user.role, tokenType: 'refresh' },
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
    )

    return successResponse(req, res, {
      accessToken: token,
      refreshToken,
      user: {
        id:        user.id,
        email:     user.email,
        full_name: user.full_name,
        role:      user.role
      }
    })

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'LOGIN_FAILED')
  }
}

// ─── GET PROFILE ─────────────────────────────────
const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password_hash'] }
    })

    if (!user) {
      return errorResponse(req, res, 'User not found!', 404, 'USER_NOT_FOUND')
    }

    return successResponse(req, res, user)

  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_PROFILE_FAILED')
  }
}

// ─── GET ALL USERS (Admin only) ──────────────────
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password_hash'] }
    })
    return successResponse(req, res, users)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_USERS_FAILED')
  }
}

const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body
    if (!refreshToken) return errorResponse(req, res, 'refreshToken is required', 400, 'VALIDATION_ERROR')

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET)
    if (decoded.tokenType !== 'refresh') {
      return errorResponse(req, res, 'Invalid token type', 401, 'INVALID_REFRESH_TOKEN')
    }

    const user = await User.findByPk(decoded.id)
    if (!user) return errorResponse(req, res, 'User not found', 404, 'USER_NOT_FOUND')

    const accessToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    )

    return successResponse(req, res, { accessToken })
  } catch (error) {
    return errorResponse(req, res, error.message, 401, 'REFRESH_FAILED')
  }
}

module.exports = { register, login, refresh, getProfile, getAllUsers }