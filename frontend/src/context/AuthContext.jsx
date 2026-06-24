import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, firebaseReady } from '../lib/firebase'

const AuthContext = createContext(null)

const demoUser = {
  uid: 'demo-user',
  displayName: 'Shivam',
  email: 'demo@deadlineguardian.ai',
  getIdToken: async () => 'demo-token',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(firebaseReady ? null : demoUser)
  const [loading, setLoading] = useState(firebaseReady)

  useEffect(() => {
    if (!firebaseReady) return undefined
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
  }, [])

  async function login(email, password) {
    if (!firebaseReady) return setUser({ ...demoUser, email })
    const credential = await signInWithEmailAndPassword(auth, email, password)
    return credential.user
  }

  async function register(name, email, password) {
    if (!firebaseReady) return setUser({ ...demoUser, displayName: name, email })
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName: name })
    return credential.user
  }

  async function logout() {
    if (!firebaseReady) return setUser(null)
    return signOut(auth)
  }

  const value = useMemo(
    () => ({ user, loading, login, register, logout, firebaseReady }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
