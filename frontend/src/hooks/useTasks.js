import { useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db, firebaseReady } from '../lib/firebase'
import { demoTasks } from '../data/demoData'
import { useAuth } from '../context/AuthContext'

export function useTasks() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState(demoTasks)
  const [loading, setLoading] = useState(firebaseReady)

  useEffect(() => {
    if (!firebaseReady || !user) {
      setLoading(false)
      return undefined
    }
    const tasksQuery = query(
      collection(db, 'tasks'),
      where('userId', '==', user.uid),
      orderBy('deadline', 'asc'),
    )
    return onSnapshot(tasksQuery, (snapshot) => {
      setTasks(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
      setLoading(false)
    })
  }, [user])

  async function createTask(payload) {
    const task = {
      ...payload,
      userId: user?.uid || 'demo-user',
      progress: Number(payload.progress || 0),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    if (!firebaseReady) return setTasks((items) => [{ ...task, id: crypto.randomUUID() }, ...items])
    return addDoc(collection(db, 'tasks'), { ...task, createdAt: serverTimestamp() })
  }

  async function updateTask(id, payload) {
    if (!firebaseReady) {
      return setTasks((items) =>
        items.map((task) => (task.id === id ? { ...task, ...payload } : task)),
      )
    }
    return updateDoc(doc(db, 'tasks', id), { ...payload, updatedAt: serverTimestamp() })
  }

  async function removeTask(id) {
    if (!firebaseReady) return setTasks((items) => items.filter((task) => task.id !== id))
    return deleteDoc(doc(db, 'tasks', id))
  }

  const metrics = useMemo(() => {
    const total = tasks.length || 1
    const completed = tasks.filter((task) => task.status === 'completed').length
    const overdue = tasks.filter(
      (task) => task.status !== 'completed' && task.deadline && new Date(task.deadline) < new Date(),
    ).length
    const dueToday = tasks.filter((task) => {
      if (!task.deadline) return false
      return new Date(task.deadline).toDateString() === new Date().toDateString()
    }).length
    return {
      completed,
      overdue,
      dueToday,
      completionRate: Math.round((completed / total) * 100),
      productivityScore: Math.max(42, Math.round((completed / total) * 100 + 18 - overdue * 8)),
      focusHours: Math.round(tasks.reduce((sum, task) => sum + (task.estimatedMinutes || 45), 0) / 60),
    }
  }, [tasks])

  return { tasks, loading, metrics, createTask, updateTask, removeTask }
}
