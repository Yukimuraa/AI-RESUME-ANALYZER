import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * ProtectedRoute — wraps routes that require authentication.
 *
 * - While auth state is loading (checking localStorage token): shows spinner
 * - Unauthenticated: redirects to /login (preserving the intended destination)
 * - Authenticated: renders children
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="route-loading">
        <div className="route-spinner" />
      </div>
    )
  }

  if (!isAuthenticated) {
    // Save intended destination so we can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
