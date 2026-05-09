import { Navigate, useLocation } from 'react-router-dom'
import { useDashboard } from '../context/useDashboard.js'
import { LoadingScreen } from '../components/ui/Feedback.jsx'

export function ProtectedRoute({ children }) {
  const location = useLocation()
  const { currentUser, ready } = useDashboard()

  if (!ready) {
    return <LoadingScreen title="Loading dashboard" subtitle="Preparing your classroom analytics and session state." />
  }

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}