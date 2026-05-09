import { Link, useParams } from 'react-router-dom'
import { Award, BookOpen, CalendarClock, GraduationCap, IdCard, LineChart, Users2 } from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { Badge } from '../components/ui/Controls.jsx'
import { EmptyState, ProgressBar } from '../components/ui/Feedback.jsx'
import { formatDateTime } from '../utils/students.js'

export function StudentDetailsPage() {
  const { id } = useParams()
  const { insights } = useDashboard()
  const student = insights.enrichedStudents.find((record) => record.id === id)

  if (!student) {
    return (
      <EmptyState
        icon={Users2}
        title="Student not found"
        action={
          <Link className="btn btn--primary" to="/students">
            Back to roster
          </Link>
        }
      />
    )
  }

  return (
    <section className="page-stack">
      <div className="page-header card glass-card">
        <div>
          <span className="eyebrow">Student profile</span>
          <h1>{student.name}</h1>
          <p>
            {student.rollNumber} · {student.classSection} · {student.subject}
          </p>
        </div>

        <div className="page-header__actions">
          <Badge tone={student.isFail ? 'danger' : student.isExcellent ? 'excellent' : 'success'}>
            {student.result}
          </Badge>
          <Badge tone="blue">Grade {student.grade}</Badge>
        </div>
      </div>

      <div className="detail-grid">
        <article className="card glass-card detail-card detail-card--hero">
          <div className="detail-hero">
            <div className="avatar avatar--xl">{student.name.slice(0, 1)}</div>
            <div>
              <h2>{student.name}</h2>
              <p>{student.performanceLabel}</p>
            </div>
          </div>

          <div className="detail-metrics">
            <div>
              <span>
                <IdCard size={14} /> Roll
              </span>
              <strong>{student.rollNumber}</strong>
            </div>
            <div>
              <span>
                <BookOpen size={14} /> Subject
              </span>
              <strong>{student.subject}</strong>
            </div>
            <div>
              <span>
                <GraduationCap size={14} /> Grade
              </span>
              <strong>{student.grade}</strong>
            </div>
            <div>
              <span>
                <CalendarClock size={14} /> Updated
              </span>
              <strong>{formatDateTime(student.updatedAt)}</strong>
            </div>
          </div>

          <div className="detail-score">
            <div className="detail-score__row">
              <strong>Score</strong>
              <span>{student.score}/100</span>
            </div>
            <ProgressBar value={student.score} label="Performance level" />
          </div>

          <div className="detail-remark card card--soft">
            <strong>Remark</strong>
            <p>{student.remark}</p>
          </div>
        </article>

        <article className="card glass-card detail-card">
          <div className="section-head section-head--compact">
            <div>
              <span className="eyebrow">Summary</span>
              <h2>Result snapshot</h2>
            </div>
          </div>

          <div className="detail-summary-list">
            <SummaryRow icon={LineChart} title="Result" value={student.result} />
            <SummaryRow icon={Award} title="Performance" value={student.performanceLabel} />
            <SummaryRow icon={Users2} title="Status" value={student.isExcellent ? 'Top performer' : student.isFail ? 'Needs support' : 'On track'} />
          </div>

          <Link className="btn btn--primary btn--full" to="/students">
            Back to management
          </Link>
        </article>
      </div>
    </section>
  )
}

function SummaryRow({ icon: Icon, title, value }) {
  return (
    <div className="summary-row">
      <span>
        <Icon size={16} />
        {title}
      </span>
      <strong>{value}</strong>
    </div>
  )
}