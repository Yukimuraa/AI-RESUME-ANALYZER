import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
  const { register, login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '',
  })
  const [showPassword, setShowPassword]   = useState(false)
  const [showConfirm, setShowConfirm]     = useState(false)
  const [loading, setLoading]             = useState(false)
  const [errors, setErrors]               = useState({})
  const [apiError, setApiError]           = useState('')
  const [success, setSuccess]             = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
    if (apiError) setApiError('')
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())          e.name  = 'Full name is required.'
    if (!form.email.trim())         e.email = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.password)             e.password = 'Password is required.'
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.'
    if (!form.password_confirmation) e.password_confirmation = 'Please confirm your password.'
    else if (form.password !== form.password_confirmation)
      e.password_confirmation = 'Passwords do not match.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validate()
    if (Object.keys(validation).length > 0) { setErrors(validation); return }

    setLoading(true)
    setApiError('')
    setSuccess('')
    try {
      await register({
        name:                  form.name,
        email:                 form.email,
        password:              form.password,
        password_confirmation: form.password_confirmation,
      })

      // Auto-login after successful registration
      await login({ email: form.email, password: form.password })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      const status = err.response?.status
      if (status === 422) {
        const laravelErrors = err.response?.data?.errors || {}
        const mapped = {}
        Object.keys(laravelErrors).forEach((k) => {
          mapped[k] = laravelErrors[k][0]
        })
        setErrors(mapped)
        if (laravelErrors.email?.[0]) {
          // Surface duplicate email prominently
          setApiError(laravelErrors.email[0])
        }
      } else if (!err.response) {
        setApiError('Cannot connect to server. Please ensure MySQL and the Laravel backend (port 8000) are running.')
      } else {
        setApiError(err.response?.data?.message || 'Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <span className="auth-logo-icon">🤖</span>
          <span className="auth-logo-text">ResumeAI</span>
        </div>

        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">Start building your AI-powered resume today.</p>

        {apiError && (
          <div className="alert alert-error" role="alert">
            <span>⚠</span> {apiError}
          </div>
        )}
        {success && (
          <div className="alert alert-success" role="status">
            <span>✓</span> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate id="register-form">
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              className={`form-input ${errors.name ? 'input-error' : ''}`}
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              disabled={loading}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="reg-email" className="form-label">Email</label>
            <input
              id="reg-email"
              type="email"
              name="email"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={loading}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="reg-password" className="form-label">Password</label>
            <div className="input-with-toggle">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && <p className="field-error">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
            <div className="input-with-toggle">
              <input
                id="reg-confirm"
                type={showConfirm ? 'text' : 'password'}
                name="password_confirmation"
                className={`form-input ${errors.password_confirmation ? 'input-error' : ''}`}
                placeholder="Re-enter your password"
                value={form.password_confirmation}
                onChange={handleChange}
                autoComplete="new-password"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
                tabIndex={-1}
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password_confirmation && (
              <p className="field-error">{errors.password_confirmation}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            id="register-submit-btn"
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? (
              <><span className="btn-spinner" /> Creating account…</>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="auth-footer-text">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
