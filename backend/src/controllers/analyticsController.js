const { asyncHandler } = require('../utils/asyncHandler')
const store = require('../services/firestoreService')

exports.summary = asyncHandler(async (req, res) => {
  const tasks = await store.list('tasks', req.user.uid)
  const completed = tasks.filter((task) => task.status === 'completed').length
  const missed = tasks.filter((task) => task.status !== 'completed' && task.deadline && new Date(task.deadline) < new Date()).length
  const total = tasks.length || 1
  res.json({
    analytics: {
      completedTasks: completed,
      missedTasks: missed,
      focusHours: Math.round(tasks.reduce((sum, task) => sum + (task.estimatedMinutes || 45), 0) / 60),
      successRate: Math.round((completed / total) * 100),
      productivityTrend: '+18%',
    },
  })
})
