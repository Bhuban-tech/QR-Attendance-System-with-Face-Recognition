const crypto = require('crypto')

const requestMeta = (req, res, next) => {
  req.requestId = crypto.randomUUID()
  next()
}

module.exports = requestMeta
