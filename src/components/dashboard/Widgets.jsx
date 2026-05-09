import { motion } from 'framer-motion'
import { Award, CalendarClock, ShieldAlert, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../ui/Controls.jsx'
import { ProgressBar } from '../ui/Feedback.jsx'
import { getInitials } from '../../utils/students.js'

function AnimatedCounter({ value, suffix = '', prefix = '' }) {
  return (
    <span>
      {prefix}
      <AnimatedCounterContent value={value} />
      {suffix}
    </span>
  )
}

function AnimatedCounterContent({ value }) {
  const numericValue = Number(value) || 0

  return (
    <motion.span initial={{ opacity: 0.2 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      {numericValue}
    </motion.span>
  )
}

export function StatCard({ title, value, icon: Icon, caption, tone = 'blue' }) {
  return (
    <motion.article
      className={`stat-card stat-card--${tone} card glass-card`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="stat-card__header">
        <span className="stat-card__icon">{Icon ? <Icon size={18} /> : null}</span>
        <Badge tone={tone}>{title}</Badge>
      </div>

      <div className="stat-card__value">
        <AnimatedCounter value={value} />
      </div>

      {caption ? <p className="stat-card__caption">{caption}</p> : null}
    </motion.article>
  )
}

export function InsightCard({ title, value, description, icon: Icon, tone = 'blue' }) {
  return (
    <article className={`insight-card insight-card--${tone} card glass-card`}>
      <div className="insight-card__header">
        <span className="insight-card__icon">{Icon ? <Icon size={18} /> : null}</span>
        <h3>{title}</h3>
      </div>
      <strong className="insight-card__value">
        <AnimatedCounter value={value} />
      </strong>
      {description ? <p>{description}</p> : null}
    </article>
  )
}

export function TopScorerCard({ student }) {
  if (!student) {
    return (
      <div className="top-scorer card glass-card">
        <div className="top-scorer__empty">
          <ShieldAlert size={20} />
          No student data yet
        </div>
      </div>
    )
  }

  return (
    <motion.article
      className="top-scorer card glass-card"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="top-scorer__header">
        <Badge tone="excellent">Top scorer</Badge>
        <span className="top-scorer__rank">
          <Award size={16} />
          #1
        </span>
      </div>

      <div className="top-scorer__profile">
        <div className="avatar avatar--lg">{getInitials(student.name)}</div>
        <div>
          <h3>{student.name}</h3>
          <p>
            {student.classSection} · {student.subject}
          </p>
        </div>
      </div>

      <div className="top-scorer__score">
        <strong>{student.score}</strong>
        <span>/100</span>
      </div>

      <ProgressBar value={student.score} label="Performance" />

      <div className="top-scorer__footer">
        <div>
          <span>Result</span>
          <strong>{student.result}</strong>
        </div>
        <div>
          <span>Grade</span>
          <strong>{student.grade}</strong>
        </div>
      </div>

      <Link className="btn btn--secondary btn--full" to={`/student/${student.id}`}>
        View profile
      </Link>
    </motion.article>
  )
}

export function ActivityList({ activities = [], onClear }) {
  function getActivityTitle(activity) {
    if (activity.title?.startsWith('Welcome back')) {
      return 'Signed in'
    }

    if (activity.title === 'Demo classroom loaded') {
      return 'Seed data loaded'
    }

    return activity.title
  }

  function getActivityDescription(activity) {
    if (activity.description === 'You signed in successfully.') {
      return 'Session opened.'
    }

    if (activity.description === 'The dashboard started with a realistic seed dataset.') {
      return 'Demo roster ready.'
    }

    return activity.description
  }

  return (
    <div className="activity-panel card glass-card">
      <div className="section-head">
        <div>
          <span className="eyebrow">Activity</span>
          <h2>Recent activity</h2>
        </div>

        {onClear ? (
          <button type="button" className="text-button" onClick={onClear}>
            Clear
          </button>
        ) : null}
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <article className={`activity-item activity-item--${activity.tone}`} key={activity.id}>
            <span className="activity-item__dot" />
            <div className="activity-item__content">
              <strong>{getActivityTitle(activity)}</strong>
              <p>{getActivityDescription(activity)}</p>
            </div>
            <time>{new Date(activity.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</time>
          </article>
        ))}
      </div>

      {!activities.length ? <p className="muted-text">No recent actions yet.</p> : null}
    </div>
  )
}

export function MiniInsightStrip({ insights }) {
  return (
    <div className="mini-insight-strip">
      <div className="mini-insight-card card glass-card">
        <CalendarClock size={18} />
        <div>
          <span>Average score</span>
          <strong>{insights.averageScore}</strong>
        </div>
      </div>
      <div className="mini-insight-card card glass-card">
        <TrendingUp size={18} />
        <div>
          <span>Pass rate</span>
          <strong>{insights.passRate}%</strong>
        </div>
      </div>
      <div className="mini-insight-card card glass-card">
        <Award size={18} />
        <div>
          <span>Excellent</span>
          <strong>{insights.totalExcellent}</strong>
        </div>
      </div>
    </div>
  )
}