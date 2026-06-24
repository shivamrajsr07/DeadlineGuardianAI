function validate(requiredFields = []) {
  return (req, res, next) => {
    const missing = requiredFields.filter((field) => req.body[field] === undefined || req.body[field] === '')
    if (missing.length) {
      return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` })
    }
    return next()
  }
}

module.exports = { validate }
