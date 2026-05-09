import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MoonStar,
  PlusCircle,
  SunMedium,
  Users2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useDashboard } from '../../context/useDashboard.js'
import { Badge, Button, IconButton } from '../ui/Controls.jsx'

const navigationItems = [
  {
    label: 'Dashboard',
    to: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Add Student',
    to: '/students/add',
    icon: PlusCircle,
  },
  {
    label: 'Students',
    to: '/students',
    icon: Users2,
  },
  {
    label: 'Analytics',
    to: '/analytics',
    icon: BarChart3,
  },
]

export function AppShell() {
  const { currentUser, logout, theme, setTheme, insights } = useDashboard()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const pageTitle = useMemo(() => {
    if (location.pathname.startsWith('/students/add')) return 'Add Student'
    if (location.pathname.startsWith('/students')) return 'Student Management'
    if (location.pathname.startsWith('/student/')) return 'Student Details'
    if (location.pathname.startsWith('/analytics')) return 'Analytics'

    return 'Dashboard'
  }, [location.pathname])

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  function handleThemeToggle() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="app-shell">
      <AnimatePresence>
        {menuOpen ? <motion.div className="drawer-backdrop" onClick={() => setMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /> : null}
      </AnimatePresence>

      <motion.aside
        className={`sidebar card glass-card ${menuOpen ? 'sidebar--open' : ''}`}
        initial={false}
      >
        <div className="sidebar__brand">
          <span className="brand__mark">
            <GraduationCap size={20} />
          </span>
          <div>
            <strong>Smart Student</strong>
            <p>Dashboard</p>
          </div>
        </div>

        <nav className="sidebar__nav">
          {navigationItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `sidebar__nav-item ${isActive ? 'sidebar__nav-item--active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar__panel card card--soft">
          <span className="eyebrow">Current session</span>
          <strong>{currentUser?.name ?? 'Guest Admin'}</strong>
          <p>{currentUser?.email ?? 'No active login'}</p>
          <Badge tone="blue">{insights.totalStudents} students</Badge>
        </div>

        <div className="sidebar__footer">
          <Button variant="ghost" className="btn--full" onClick={handleThemeToggle}>
            {theme === 'dark' ? <SunMedium size={16} /> : <MoonStar size={16} />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
          <Button variant="secondary" className="btn--full" onClick={handleLogout}>
            <LogOut size={16} />
            Sign out
          </Button>
        </div>
      </motion.aside>

      <div className="app-shell__content">
        <header className="topbar card glass-card">
          <div className="topbar__left">
            <IconButton className="topbar__menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={18} />
            </IconButton>
            <div>
              <span className="eyebrow">{pageTitle}</span>
              <h1>{location.pathname === '/' ? 'Dashboard overview' : pageTitle}</h1>
            </div>
          </div>

          <div className="topbar__actions">
            <Button variant="ghost" size="sm" onClick={handleThemeToggle}>
              {theme === 'dark' ? <SunMedium size={16} /> : <MoonStar size={16} />}
              Theme
            </Button>
            <Link className="btn btn--primary btn--sm" to="/students/add" onClick={() => setMenuOpen(false)}>
              <PlusCircle size={16} />
              Add
            </Link>
          </div>
        </header>

        <main className="app-shell__main">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              className="route-frame"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}