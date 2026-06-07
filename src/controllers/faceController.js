const { User } = require('../models')

exports.enrollFace = async (req, res, next) => {
  try {
    const { face_descriptor } = req.body
    
    if (!face_descriptor) {
      return res.status(400).json({ error: 'face_descriptor is required' })
    }

    // We expect face_descriptor to be a JSON string of the float array
    const descriptorString = typeof face_descriptor === 'string' 
      ? face_descriptor 
      : JSON.stringify(face_descriptor)

    // The user's ID is available on req.user from the authenticate middleware
    const userId = req.user.id

    const user = await User.findByPk(userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    user.face_descriptor = descriptorString
    await user.save()

    res.json({ message: 'Face successfully enrolled' })
  } catch (error) {
    next(error)
  }
}
