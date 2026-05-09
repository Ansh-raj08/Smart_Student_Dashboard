import { Link } from 'react-router-dom'
import { BarChart3, Download, GraduationCap, Users2 } from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { studentsToCsv, downloadCsv } from '../utils/csv.js'
import { Button, Badge } from '../components/ui/Controls.jsx'
import { ActivityList, StatCard, TopScorerCard } from '../components/dashboard/Widgets.jsx'
import { EmptyState } from '../components/ui/Feedback.jsx'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const pieColors = ['#14b8a6', '#ef4444']
const barColor = '#2563eb'

export function DashboardPage() {
  const { currentUser, activities, clearActivities, insights, students } = useDashboard()

  function handleExportAll() {
    downloadCsv('smart-student-dashboard-all-students.csv', studentsToCsv(students))
  }

  if (!insights.totalStudents) {
    return (
      <EmptyState
        title="Your roster is empty"
        action={
          <Link className="btn btn--primary" to="/students/add">
            Add first student
          </Link>
        }
      />
    )
  }

  return (
    <section className="page-stack">
      <section className="hero-banner card glass-card">
        <div className="hero-banner__copy">
          <span className="eyebrow">Smart Student Dashboard</span>
          <h1>
            Welcome back,
            <br />
            {currentUser?.name ?? 'Admin'}
          </h1>

          <div className="hero-banner__actions">
            <Link className="btn btn--primary" to="/students/add">
              <GraduationCap size={16} />
              Add student
            </Link>
            <Button variant="secondary" onClick={handleExportAll}>
              <Download size={16} />
              Export CSV
            </Button>
          </div>
        </div>

        <TopScorerCard student={insights.topStudent} />
      </section>

      <div className="stat-grid">
        <StatCard title="Total students" value={insights.totalStudents} icon={Users2} tone="blue" />
        <StatCard title="Passed" value={insights.totalPassed} icon={BarChart3} tone="green" />
        <StatCard title="Failed" value={insights.totalFailed} icon={BarChart3} tone="red" />
        <StatCard title="Excellent" value={insights.totalExcellent} icon={GraduationCap} tone="amber" />
      </div>

      <section className="chart-grid">
        <article className="chart-panel card glass-card">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Pass vs fail</span>
              <h2>Result split</h2>
            </div>
            <Badge tone="success">Pie chart</Badge>
          </div>

          <div className="chart-panel__body chart-panel__body--centered">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={insights.passFailChart}
                  cx="50%"
                  cy="50%"
                  innerRadius={72}
                  outerRadius={102}
                  dataKey="value"
                  paddingAngle={4}
                >
                  {insights.passFailChart.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="chart-panel card glass-card">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Score distribution</span>
              <h2>Marks spread</h2>
            </div>
            <Badge tone="blue">Bar chart</Badge>
          </div>

          <div className="chart-panel__body">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={insights.scoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill={barColor} radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="content-grid content-grid--single">
        <ActivityList activities={activities} onClear={clearActivities} />
      </section>
    </section>
  )
}