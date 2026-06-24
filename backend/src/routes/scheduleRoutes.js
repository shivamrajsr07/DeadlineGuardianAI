const router = require('express').Router()
const { requireAuth } = require('../middleware/auth')
const controller = require('../controllers/scheduleController')

router.use(requireAuth)
router.post('/', controller.createSchedule)
router.post('/recover', controller.recover)

module.exports = router
