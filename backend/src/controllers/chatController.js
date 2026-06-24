const { asyncHandler } = require('../utils/asyncHandler')
const store = require('../services/firestoreService')
const { assistantReply } = require('../services/agentService')

exports.chat = asyncHandler(async (req, res) => {
  const reply = await assistantReply(req.body)
  await store.create('chatHistory', req.user.uid, {
    message: req.body.message,
    reply,
    history: req.body.history || [],
  })
  res.json({ reply })
})
