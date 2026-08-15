import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import authService from '../services/authService'

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)
  const [authTestResult, setAuthTestResult] = useState(null)
  const [testLoading, setTestLoading] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      navigate('/login', { replace: true })
    } finally {
      setLoggingOut(false)
    }
  }

  const runAuthTest = async () => {
    setTestLoading(true)
    setAuthTestResult(null)
    try {
      const data = await authService.authTest()
      setAuthTestResult({ success: true, data })
    } catch (err) {
      setAuthTestResult({
        success: false,
        message: err.response?.data?.message || 'Auth test failed',
      })
    } finally {
      setTestLoading(false)
    }
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        {/* Header */}
        <div className="dashboard-header">
          <div className="dashboard-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="dashboard-title">Welcome, {user?.name}!</h1>
            <p className="dashboard-subtitle">{user?.email}</p>
          </div>
        </div>

        {/* Success banner */}
        <div className="dashboard-banner">
          <span className="banner-icon">✅</span>
          <div>
            <strong>Stage 2 — Authentication is working successfully.</strong>
            <p>You are securely authenticated with Laravel Sanctum.</p>
          </div>
        </div>

        {/* Auth details */}
        <div className="dashboard-info-grid">
          <div className="info-chip">
            <span className="info-label">User ID</span>
            <span className="info-value">#{user?.id}</span>
          </div>
          <div className="info-chip">
            <span className="info-label">Auth Method</span>
            <span className="info-value">Sanctum Token</span>
          </div>
          <div className="info-chip">
            <span className="info-label">Status</span>
            <span className="info-value info-value-green">Authenticated</span>
          </div>
        </div>

        {/* Protected API test */}
        <div className="dashboard-section">
          <p className="section-label">PROTECTED API TEST</p>
          <button
            className="btn btn-secondary"
            onClick={runAuthTest}
            disabled={testLoading}
            id="auth-test-btn"
          >
            {testLoading ? <><span className="btn-spinner" /> Testing…</> : '🔐 Test GET /api/auth-test'}
          </button>

          {authTestResult && (
            <div className={`response-box ${authTestResult.success ? 'success' : 'error'}`} style={{ marginTop: '1rem' }}>
              <span className="response-icon">{authTestResult.success ? '✓' : '✗'}</span>
              <div className="response-content">
                <strong>{authTestResult.success ? 'Authenticated' : 'Failed'}</strong>
                <span className="detail">
                  {authTestResult.success
                    ? authTestResult.data.message
                    : authTestResult.message}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Access Cards */}
        <div className="dashboard-section" style={{ marginTop: '1.5rem' }}>
          <p className="section-label">QUICK ACTIONS</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
            <Link to="/resume-builder" className="dashboard-feature-card">
              <span className="feature-icon">✨</span>
              <div>
                <strong>ATS Resume Builder</strong>
                <p>Create resumes with ATS-friendly templates &amp; live preview</p>
              </div>
            </Link>
            <Link to="/resumes" className="dashboard-feature-card">
              <span className="feature-icon">📂</span>
              <div>
                <strong>Uploaded Resumes</strong>
                <p>Upload, manage, and extract text from your PDF resumes</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Actions */}
        <div className="dashboard-actions" style={{ marginTop: '2rem' }}>
          <button
            className="btn btn-danger"
            onClick={handleLogout}
            disabled={loggingOut}
            id="dashboard-logout-btn"
          >
            {loggingOut ? <><span className="btn-spinner" /> Signing out…</> : '← Logout'}
          </button>
          <Link to="/" className="btn btn-ghost">← Back to Home</Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
