const router = require('express').Router()

router.use('/auth', require('./authRoutes'))
router.use('/tasks', require('./taskRoutes'))
router.use('/schedule', require('./scheduleRoutes'))
router.use('/analytics', require('./analyticsRoutes'))
router.use('/chat', require('./chatRoutes'))

module.exports = router
