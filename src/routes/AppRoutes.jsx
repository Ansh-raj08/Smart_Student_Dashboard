import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useDashboard } from '../context/useDashboard.js'
import { LoadingScreen } from '../components/ui/Feedback.jsx'
import { ProtectedRoute } from './ProtectedRoute.jsx'

function lazyNamed(importer, exportName) {
  return lazy(() => importer().then((module) => ({ default: module[exportName] })))
}

const AppShell = lazyNamed(() => import('../components/layout/AppShell.jsx'), 'AppShell')
const AddStudentPage = lazyNamed(() => import('../pages/AddStudentPage.jsx'), 'AddStudentPage')
const AnalyticsPage = lazyNamed(() => import('../pages/AnalyticsPage.jsx'), 'AnalyticsPage')
const DashboardPage = lazyNamed(() => import('../pages/DashboardPage.jsx'), 'DashboardPage')
const LoginPage = lazyNamed(() => import('../pages/LoginPage.jsx'), 'LoginPage')
const NotFoundPage = lazyNamed(() => import('../pages/NotFoundPage.jsx'), 'NotFoundPage')
const SignupPage = lazyNamed(() => import('../pages/SignupPage.jsx'), 'SignupPage')
const StudentDetailsPage = lazyNamed(() => import('../pages/StudentDetailsPage.jsx'), 'StudentDetailsPage')
const StudentsPage = lazyNamed(() => import('../pages/StudentsPage.jsx'), 'StudentsPage')

function PublicRoute({ children }) {
  const { currentUser, ready } = useDashboard()

  if (!ready) {
    return <LoadingScreen title="Loading session" subtitle="Checking your saved login and classroom data." />
  }

  if (currentUser) {
    return <Navigate to="/" replace />
  }

  return children
}

export function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<LoadingScreen title="Loading page" subtitle="Fetching the selected dashboard view." />}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <SignupPage />
              </PublicRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="students/add" element={<AddStudentPage />} />
            <Route path="student/:id" element={<StudentDetailsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}