const router = require('express').Router()
const { requireAuth } = require('../middleware/auth')
const { me } = require('../controllers/authController')

router.get('/me', requireAuth, me)

module.exports = router
