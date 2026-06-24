const { asyncHandler } = require('../utils/asyncHandler')

exports.me = asyncHandler(async (req, res) => {
  res.json({ user: req.user })
})
