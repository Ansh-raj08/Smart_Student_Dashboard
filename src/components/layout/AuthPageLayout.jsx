import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AuthPageLayout({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkTo,
  helperText,
}) {
  return (
    <motion.main
      className="auth-layout"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
    >
      <section className="auth-layout__hero card glass-card">
        <div className="brand brand--hero">
          <span className="brand__mark">
            <GraduationCap size={20} />
          </span>
          <div>
            <strong>Smart Student Dashboard</strong>
            <p>Student records and analytics</p>
          </div>
        </div>

        <div className="auth-layout__copy">
          <span className="eyebrow">Dashboard Access</span>
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </section>

      <section className="auth-layout__panel card glass-card">
        {children}

        {helperText ? <p className="auth-layout__helper">{helperText}</p> : null}

        {footerLinkText ? (
          <p className="auth-layout__footer">
            {footerText ? <>{footerText} </> : null}
            <Link to={footerLinkTo}>{footerLinkText}</Link>
          </p>
        ) : null}
      </section>
    </motion.main>
  )
}