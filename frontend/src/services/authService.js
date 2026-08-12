import api from './api'

const authService = {
  /**
   * Register a new user.
   * @param {{ name: string, email: string, password: string, password_confirmation: string }} data
   */
  async register(data) {
    const response = await api.post('/register', data)
    return response.data
  },

  /**
   * Login — stores returned token in localStorage.
   * @param {{ email: string, password: string }} data
   */
  async login(data) {
    const response = await api.post('/login', data)
    const { token, user, message } = response.data

    // Store the token (not the password)
    if (token) {
      localStorage.setItem('auth_token', token)
    }

    return { user, message }
  },

  /**
   * Logout — deletes token server-side and removes from localStorage.
   */
  async logout() {
    try {
      await api.post('/logout')
    } finally {
      localStorage.removeItem('auth_token')
    }
  },

  /**
   * Get the currently authenticated user.
   */
  async getUser() {
    const response = await api.get('/user')
    return response.data
  },

  /**
   * Stage 2 protected test endpoint.
   */
  async authTest() {
    const response = await api.get('/auth-test')
    return response.data
  },

  /**
   * Check if a token exists in localStorage (does not verify with server).
   */
  hasToken() {
    return !!localStorage.getItem('auth_token')
  },

  /**
   * Clear the token from localStorage.
   */
  clearToken() {
    localStorage.removeItem('auth_token')
  },
}

export default authService
