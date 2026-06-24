const router = require('express').Router()
const { requireAuth } = require('../middleware/auth')
const { validate } = require('../middleware/validate')
const { chat } = require('../controllers/chatController')

router.post('/', requireAuth, validate(['message']), chat)

module.exports = router
