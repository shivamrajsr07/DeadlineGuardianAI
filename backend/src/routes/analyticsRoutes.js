const router = require('express').Router()
const { requireAuth } = require('../middleware/auth')
const { summary } = require('../controllers/analyticsController')

router.get('/', requireAuth, summary)

module.exports = router
