import { Link } from 'react-router-dom'
import { FolderPlus, Shuffle, ClipboardList } from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { StudentDirectory } from '../components/students/StudentDirectory.jsx'
import { StatCard } from '../components/dashboard/Widgets.jsx'
import { EmptyState } from '../components/ui/Feedback.jsx'

export function StudentsPage() {
  const { insights } = useDashboard()

  if (!insights.totalStudents) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="No records found"
        description="Start by adding a student record, then use filters, edit mode, pagination, and CSV export."
        action={
          <Link className="btn btn--primary" to="/students/add">
            <FolderPlus size={16} />
            Add student
          </Link>
        }
      />
    )
  }

  return (
    <section className="page-stack">
      <div className="page-header card glass-card">
        <div>
          <span className="eyebrow">Student management</span>
          <h1>Search, sort, edit, and export the roster</h1>
        </div>

        <div className="page-header__actions">
          <Link className="btn btn--secondary" to="/students/add">
            <FolderPlus size={16} />
            Add student
          </Link>
          <Link className="btn btn--ghost" to="/analytics">
            <Shuffle size={16} />
            Open analytics
          </Link>
        </div>
      </div>

      <div className="stat-grid stat-grid--compact">
        <StatCard title="Pass" value={insights.totalPassed} tone="green" />
        <StatCard title="Fail" value={insights.totalFailed} tone="red" />
        <StatCard title="Excellent" value={insights.totalExcellent} tone="amber" />
        <StatCard title="Average" value={insights.averageScore} tone="blue" />
      </div>

      <StudentDirectory />
    </section>
  )
}