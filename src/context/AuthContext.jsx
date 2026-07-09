import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)
const STORAGE_KEY = 'noir-auth'

export function AuthProvider({ children }) {
  const [user,  setUser]  = useState(null)
  const [token, setToken] = useState(null)

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed?.user) { setUser(parsed.user); setToken(parsed.token ?? null) }
      }
    } catch { localStorage.removeItem(STORAGE_KEY) }
  }, [])

  function persist(userData, tokenValue) {
    setUser(userData)
    setToken(tokenValue)
    if (userData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: userData, token: tokenValue }))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  async function login(email, password) {
    if (!email || !password) throw new Error('Email and password are required.')
    try {
      // Try real API first
      const data = await authAPI.login(email, password)
      persist(data.user, data.token)
      return data.user
    } catch (err) {
      // Fallback: offline mock (backend not running yet)
      if (err.message?.includes('fetch') || err.message?.includes('Failed') || err.message?.includes('NetworkError')) {
        const userData = { name: email.split('@')[0], email }
        persist(userData, null)
        return userData
      }
      throw err
    }
  }

  async function signup(name, email, password) {
    if (!name || !email || !password) throw new Error('All fields are required.')
    try {
      const data = await authAPI.register(name, email, password)
      persist(data.user, data.token)
      return data.user
    } catch (err) {
      if (err.message?.includes('fetch') || err.message?.includes('Failed') || err.message?.includes('NetworkError')) {
        const userData = { name, email }
        persist(userData, null)
        return userData
      }
      throw err
    }
  }

  function logout() {
    persist(null, null)
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoggedIn: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
