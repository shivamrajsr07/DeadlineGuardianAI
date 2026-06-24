const { db, FieldValue, firebaseAdminReady } = require('../config/firebase')

const memory = {
  tasks: [],
  schedules: [],
  analytics: [],
  chatHistory: [],
  notifications: [],
}

function now() {
  return firebaseAdminReady ? FieldValue.serverTimestamp() : new Date().toISOString()
}

async function list(collectionName, userId) {
  if (!firebaseAdminReady) return memory[collectionName].filter((item) => item.userId === userId)
  const snapshot = await db.collection(collectionName).where('userId', '==', userId).get()
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
}

async function create(collectionName, userId, payload) {
  const item = { ...payload, userId, createdAt: now(), updatedAt: now() }
  if (!firebaseAdminReady) {
    const stored = { ...item, id: crypto.randomUUID() }
    memory[collectionName].push(stored)
    return stored
  }
  const ref = await db.collection(collectionName).add(item)
  return { id: ref.id, ...item }
}

async function update(collectionName, id, userId, payload) {
  if (!firebaseAdminReady) {
    memory[collectionName] = memory[collectionName].map((item) =>
      item.id === id && item.userId === userId ? { ...item, ...payload, updatedAt: new Date().toISOString() } : item,
    )
    return memory[collectionName].find((item) => item.id === id)
  }
  await db.collection(collectionName).doc(id).update({ ...payload, updatedAt: now() })
  return { id, ...payload }
}

async function remove(collectionName, id, userId) {
  if (!firebaseAdminReady) {
    memory[collectionName] = memory[collectionName].filter((item) => !(item.id === id && item.userId === userId))
    return { id }
  }
  await db.collection(collectionName).doc(id).delete()
  return { id }
}

module.exports = { list, create, update, remove }
