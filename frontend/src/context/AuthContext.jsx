import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import authService from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true) // true while checking auth on mount

  /**
   * Check auth state on app load.
   * Only makes the request if a token exists in localStorage.
   */
  const checkAuth = useCallback(async () => {
    if (!authService.hasToken()) {
      setLoading(false)
      return
    }
    try {
      const userData = await authService.getUser()
      setUser(userData)
    } catch {
      // 401 or network error — not authenticated
      authService.clearToken()
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Run once on mount
  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  /**
   * Register a new user. Does NOT auto-login — user must log in separately.
   */
  const register = async (data) => {
    const result = await authService.register(data)
    return result
  }

  /**
   * Login — sets user state from server response.
   */
  const login = async (data) => {
    const { user: userData, message } = await authService.login(data)
    setUser(userData)
    return { user: userData, message }
  }

  /**
   * Logout — clears user state and token.
   */
  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    checkAuth,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Hook to consume the AuthContext.
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return context
}

export default AuthContext
