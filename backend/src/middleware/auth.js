const { auth, firebaseAdminReady } = require('../config/firebase')

async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : ''
    if (!firebaseAdminReady || token === 'demo-token') {
      req.user = { uid: 'demo-user', email: 'demo@deadlineguardian.ai' }
      return next()
    }
    if (!token) return res.status(401).json({ message: 'Missing bearer token' })
    req.user = await auth.verifyIdToken(token)
    return next()
  } catch {
    return res.status(401).json({ message: 'Invalid authentication token' })
  }
}

module.exports = { requireAuth }
