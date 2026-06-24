const { asyncHandler } = require('../utils/asyncHandler')
const store = require('../services/firestoreService')
const { smartSchedule, recoverMissedTasks } = require('../services/agentService')

exports.createSchedule = asyncHandler(async (req, res) => {
  const plan = await smartSchedule(req.body)
  const schedule = await store.create('schedules', req.user.uid, { ...req.body, plan })
  res.status(201).json({ schedule, plan })
})

exports.recover = asyncHandler(async (req, res) => {
  const recovery = await recoverMissedTasks(req.body.tasks || [])
  const notification = await store.create('notifications', req.user.uid, {
    type: 'recovery',
    title: 'Recovery plan generated',
    body: `${recovery.missedCount || 0} missed tasks detected and reprioritized.`,
    read: false,
  })
  res.json({ recovery, notification })
})
