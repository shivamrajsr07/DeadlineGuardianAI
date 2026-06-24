require('dotenv').config()
const express = require('express')
const cors = require('cors')
const routes = require('./routes')
const { errorHandler } = require('./middleware/error')

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }))
app.use(express.json({ limit: '1mb' }))

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'deadline-guardian-ai' })
})

app.use('/api', routes)
app.use(errorHandler)

module.exports = app
