import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

function Home() {
  const { isAuthenticated, user } = useAuth()
  const [backendStatus, setBackendStatus]   = useState(null)
  const [backendMessage, setBackendMessage] = useState('')

  const checkBackend = async () => {
    setBackendStatus('loading')
    setBackendMessage('')
    try {
      const res = await fetch(`${API_URL}/health`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setBackendStatus('success')
      setBackendMessage(data.message || 'Laravel API is running')
    } catch (err) {
      setBackendStatus('error')
      setBackendMessage(err.message || 'Connection refused')
    }
  }

  return (
    <div className="app-wrapper">
      <div className="main-card">
        {/* Logo */}
        <div className="logo-row">
          <div className="logo-icon">🤖</div>
          <span className="logo-text">ResumeAI</span>
        </div>

        <div className="stage-badge">Stage 1 Complete — Stage 2 Active</div>

        <p className="headline">
          <strong>Full-Stack AI Resume Analyzer,<br />
          Job Matcher &amp; ATS Resume Builder</strong>
        </p>

        {isAuthenticated ? (
          <div className="running-status">
            <span className="dot" />
            Logged in as {user?.name} —{' '}
            <Link to="/dashboard" style={{ color: 'inherit', textDecoration: 'underline' }}>
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="running-status">
            <span className="dot" />
            Frontend is running successfully.
          </div>
        )}

        <div className="divider" />

        {/* Stage 1 connectivity test — preserved */}
        <p className="section-title">Stage 1 — Connectivity Test</p>

        <button
          id="check-backend-btn"
          className="check-btn"
          onClick={checkBackend}
          disabled={backendStatus === 'loading'}
        >
          {backendStatus === 'loading' ? (
            <><span className="spinner" /> Checking Backend…</>
          ) : (
            <>🔌 Check Backend</>
          )}
        </button>

        {backendStatus === 'success' && (
          <div className="response-box success" id="backend-response">
            <span className="response-icon">✓</span>
            <div className="response-content">
              <strong>Backend Status</strong>
              <span className="detail">✓ Laravel API is running — {backendMessage}</span>
            </div>
          </div>
        )}

        {backendStatus === 'error' && (
          <div className="response-box error" id="backend-response">
            <span className="response-icon">✗</span>
            <div className="response-content">
              <strong>Backend Status</strong>
              <span className="detail">✗ Unable to connect to Laravel API — {backendMessage}</span>
            </div>
          </div>
        )}

        {/* Stack Info */}
        <div className="stack-grid">
          <div className="stack-chip">
            <div className="chip-label">Frontend</div>
            <div className="chip-value">React + Vite</div>
            <div className="chip-port">:5200</div>
          </div>
          <div className="stack-chip">
            <div className="chip-label">Backend</div>
            <div className="chip-value">Laravel PHP</div>
            <div className="chip-port">:8000</div>
          </div>
          <div className="stack-chip">
            <div className="chip-label">AI Service</div>
            <div className="chip-value">Python FastAPI</div>
            <div className="chip-port">:8001</div>
          </div>
        </div>

        {/* Quick links for Stage 2 */}
        {!isAuthenticated && (
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <Link to="/login" className="check-btn" style={{ textDecoration: 'none', padding: '0.65rem 1.5rem', fontSize: '0.9rem' }}>
              🔑 Login
            </Link>
            <Link to="/register" className="check-btn" style={{ textDecoration: 'none', padding: '0.65rem 1.5rem', fontSize: '0.9rem', background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))' }}>
              ✨ Register
            </Link>
          </div>
        )}

        <div className="footer">
          ResumeAI &mdash; Stage 2 Authentication &mdash; {new Date().getFullYear()}
        </div>
      </div>
    </div>
  )
}

export default Home
