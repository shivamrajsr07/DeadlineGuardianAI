const { asyncHandler } = require('../utils/asyncHandler')
const store = require('../services/firestoreService')
const agents = require('../services/agentService')

exports.listTasks = asyncHandler(async (req, res) => {
  res.json({ tasks: await store.list('tasks', req.user.uid) })
})

exports.createTask = asyncHandler(async (req, res) => {
  const priority = await agents.prioritizeTask(req.body)
  const task = await store.create('tasks', req.user.uid, { ...req.body, priority: priority.priority || req.body.priority })
  res.status(201).json({ task, priority })
})

exports.updateTask = asyncHandler(async (req, res) => {
  res.json({ task: await store.update('tasks', req.params.id, req.user.uid, req.body) })
})

exports.deleteTask = asyncHandler(async (req, res) => {
  res.json({ deleted: await store.remove('tasks', req.params.id, req.user.uid) })
})

exports.breakdownTask = asyncHandler(async (req, res) => {
  res.json({ breakdown: await agents.breakdownTask(req.body.title) })
})
