import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      navigate('/login')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo">🤖</span>
          <span className="navbar-name">ResumeAI</span>
        </Link>

        <div className="navbar-links">
          {isAuthenticated ? (
            <>
              <span className="navbar-greeting">Hi, {user?.name?.split(' ')[0]}</span>
              <Link to="/dashboard"       className="nav-link">Dashboard</Link>
              <Link to="/resume-builder"  className="nav-link">Resume Builder</Link>
              <Link to="/resumes"         className="nav-link">Uploaded Resumes</Link>
              <button
                className="nav-btn nav-btn-outline"
                onClick={handleLogout}
                disabled={loggingOut}
                id="logout-btn"
              >
                {loggingOut ? 'Signing out…' : 'Logout'}
              </button>
            </>
          ) : (
            <>
              <Link to="/"         className="nav-link">Home</Link>
              <Link to="/login"    className="nav-link">Login</Link>
              <Link to="/register" className="nav-btn nav-btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
