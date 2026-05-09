import { Link, useNavigate } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { StudentForm } from '../components/students/StudentForm.jsx'
import { EmptyState } from '../components/ui/Feedback.jsx'
import { Badge } from '../components/ui/Controls.jsx'

export function AddStudentPage() {
  const navigate = useNavigate()
  const { addStudent, students } = useDashboard()

  function handleCreateStudent(values) {
    const createdStudent = addStudent(values)
    navigate(`/student/${createdStudent.id}`)
  }

  return (
    <section className="page-stack">
      <div className="page-header card glass-card">
        <div>
          <span className="eyebrow">Student entry</span>
          <h1>Register a new student record</h1>
        </div>
        <div className="page-header__actions">
          <Badge tone="blue">Unique roll number required</Badge>
          <Link className="btn btn--secondary" to="/students">
            <ClipboardList size={16} />
            View roster
          </Link>
        </div>
      </div>

      {!students.length ? (
        <EmptyState
          icon={ClipboardList}
          title="No students in storage"
          action={
            <Link className="btn btn--primary" to="/students">
              Open student manager
            </Link>
          }
        />
      ) : null}

      <StudentForm onSubmit={handleCreateStudent} submitLabel="Add student" existingRollNumbers={students.map((student) => student.rollNumber)} />
    </section>
  )
}