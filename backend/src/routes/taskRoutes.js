const router = require('express').Router()
const { requireAuth } = require('../middleware/auth')
const { validate } = require('../middleware/validate')
const controller = require('../controllers/taskController')

router.use(requireAuth)
router.get('/', controller.listTasks)
router.post('/', validate(['title', 'deadline']), controller.createTask)
router.patch('/:id', controller.updateTask)
router.delete('/:id', controller.deleteTask)
router.post('/breakdown', validate(['title']), controller.breakdownTask)

module.exports = router
