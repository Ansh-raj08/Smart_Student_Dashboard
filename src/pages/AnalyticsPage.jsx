import {
  Award,
  BookOpen,
  Crown,
  PieChart as PieChartIcon,
  Target,
  Trophy,
} from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { Badge } from '../components/ui/Controls.jsx'
import { EmptyState } from '../components/ui/Feedback.jsx'
import { InsightCard } from '../components/dashboard/Widgets.jsx'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'

const palette = ['#14b8a6', '#ef4444', '#2563eb', '#f59e0b', '#7c3aed']

export function AnalyticsPage() {
  const { insights } = useDashboard()

  if (!insights.totalStudents) {
    return (
      <EmptyState
        icon={PieChartIcon}
        title="Analytics need data"
        description="Add students first so the charts can display pass, fail, excellent, and score distribution insights."
      />
    )
  }

  return (
    <section className="page-stack">
      <div className="page-header card glass-card">
        <div>
          <span className="eyebrow">Analytics</span>
          <h1>Performance overview and leaderboard</h1>
        </div>

        <div className="page-header__actions">
          <Badge tone="blue">Average {insights.averageScore}</Badge>
          <Badge tone="success">Pass rate {insights.passRate}%</Badge>
        </div>
      </div>

      <div className="stat-grid stat-grid--compact">
        <InsightCard title="Total students" value={insights.totalStudents} icon={BookOpen} tone="blue" />
        <InsightCard title="Passed" value={insights.totalPassed} icon={Trophy} tone="green" />
        <InsightCard title="Failed" value={insights.totalFailed} icon={Target} tone="red" />
        <InsightCard title="Excellent" value={insights.totalExcellent} icon={Award} tone="amber" />
      </div>

      <section className="chart-grid chart-grid--analytics">
        <article className="chart-panel card glass-card">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Pass vs fail</span>
              <h2>Pie chart insight</h2>
            </div>
            <Badge tone="success">Distribution</Badge>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={insights.passFailChart} cx="50%" cy="50%" innerRadius={75} outerRadius={110} dataKey="value" paddingAngle={5}>
                {insights.passFailChart.map((entry, index) => (
                  <Cell key={entry.name} fill={palette[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </article>

        <article className="chart-panel card glass-card">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Score spread</span>
              <h2>Distribution by bucket</h2>
            </div>
            <Badge tone="blue">Marks</Badge>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={insights.scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>

        <article className="chart-panel card glass-card">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Excellent students</span>
              <h2>Top scorers chart</h2>
            </div>
            <Badge tone="amber">Leaderboard</Badge>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart layout="vertical" data={insights.excellentChart}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={100} />
              <Tooltip />
              <Bar dataKey="score" fill="#f59e0b" radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>

        <article className="card glass-card leaderboard-panel">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Leaderboard</span>
              <h2>Top performers</h2>
            </div>
            <Badge tone="excellent">Top 5</Badge>
          </div>

          <div className="leaderboard-list">
            {insights.topPerformers.map((student, index) => (
              <article className="leaderboard-item" key={student.id}>
                <div className="leaderboard-item__rank">
                  <Crown size={16} />
                  {index + 1}
                </div>
                <div className="leaderboard-item__body">
                  <strong>{student.name}</strong>
                  <p>
                    {student.classSection} · {student.subject}
                  </p>
                </div>
                <Badge tone={student.isExcellent ? 'excellent' : 'success'}>{student.score}</Badge>
              </article>
            ))}
          </div>
        </article>

        <article className="card glass-card leaderboard-panel">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Class performance</span>
              <h2>Average by section</h2>
            </div>
            <Badge tone="blue">Groups</Badge>
          </div>

          <div className="leaderboard-list">
            {insights.classPerformance.map((section) => (
              <article className="leaderboard-item leaderboard-item--plain" key={section.classSection}>
                <div className="leaderboard-item__body">
                  <strong>{section.classSection}</strong>
                  <p>{section.count} students</p>
                </div>
                <Badge tone="blue">{section.averageScore}</Badge>
              </article>
            ))}
          </div>
        </article>

        <article className="card glass-card leaderboard-panel">
          <div className="chart-panel__header">
            <div>
              <span className="eyebrow">Subject performance</span>
              <h2>Average by subject</h2>
            </div>
            <Badge tone="success">Subjects</Badge>
          </div>

          <div className="leaderboard-list">
            {insights.subjectPerformance.slice(0, 5).map((subject) => (
              <article className="leaderboard-item leaderboard-item--plain" key={subject.subject}>
                <div className="leaderboard-item__body">
                  <strong>{subject.subject}</strong>
                  <p>{subject.count} entries</p>
                </div>
                <Badge tone={subject.averageScore >= 80 ? 'excellent' : 'blue'}>{subject.averageScore}</Badge>
              </article>
            ))}
          </div>
        </article>
      </section>
    </section>
  )
}