import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpDown,
  Grid2x2,
  LayoutList,
  Search,
  Trash2,
  PencilLine,
  Download,
  Users,
} from 'lucide-react'
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js'
import { useDashboard } from '../../context/useDashboard.js'
import { downloadCsv, studentsToCsv } from '../../utils/csv.js'
import { normalizeValue } from '../../utils/students.js'
import { Badge, Button, Input, Select } from '../ui/Controls.jsx'
import { ConfirmDialog, EmptyState, Modal, Pagination } from '../ui/Feedback.jsx'
import { StudentForm } from './StudentForm.jsx'

const PAGE_SIZE = 6

const filterOptions = [
  { label: 'All students', value: 'all' },
  { label: 'Pass', value: 'pass' },
  { label: 'Fail', value: 'fail' },
  { label: 'Excellent', value: 'excellent' },
]

const sortOptions = [
  { label: 'Highest score', value: 'score_desc' },
  { label: 'Lowest score', value: 'score_asc' },
  { label: 'Name A-Z', value: 'name_asc' },
  { label: 'Recently added', value: 'recent_desc' },
]

export function StudentDirectory() {
  const { students, deleteStudent, updateStudent, insights } = useDashboard()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterValue, setFilterValue] = useState('all')
  const [sortValue, setSortValue] = useState('score_desc')
  const [viewMode, setViewMode] = useState('table')
  const [page, setPage] = useState(1)
  const [editingStudent, setEditingStudent] = useState(null)
  const [deletingStudent, setDeletingStudent] = useState(null)

  const debouncedSearch = useDebouncedValue(searchTerm, 220)
  const rosterStudents = insights.enrichedStudents

  const filteredStudents = useMemo(() => {
    const normalizedSearch = normalizeValue(debouncedSearch)

    const results = rosterStudents.filter((student) => {
      const matchesSearch =
        !normalizedSearch ||
        [student.name, student.rollNumber, student.classSection, student.subject].some((field) =>
          normalizeValue(field).includes(normalizedSearch),
        )

      const matchesFilter =
        filterValue === 'all' ||
        (filterValue === 'pass' && student.score >= 33) ||
        (filterValue === 'fail' && student.score < 33) ||
        (filterValue === 'excellent' && student.score > 80)

      return matchesSearch && matchesFilter
    })

    results.sort((left, right) => {
      if (sortValue === 'score_asc') return left.score - right.score
      if (sortValue === 'name_asc') return left.name.localeCompare(right.name)
      if (sortValue === 'recent_desc') return new Date(right.createdAt) - new Date(left.createdAt)

      return right.score - left.score
    })

    return results
  }, [rosterStudents, debouncedSearch, filterValue, sortValue])

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE))
  const visibleStudents = filteredStudents.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearchChange(value) {
    setSearchTerm(value)
    setPage(1)
  }

  function handleFilterChange(value) {
    setFilterValue(value)
    setPage(1)
  }

  function handleSortChange(value) {
    setSortValue(value)
    setPage(1)
  }

  function handleViewChange(value) {
    setViewMode(value)
    setPage(1)
  }

  function handleExport() {
    downloadCsv(`smart-student-dashboard-${Date.now()}.csv`, studentsToCsv(filteredStudents))
  }

  function handleUpdateStudent(values) {
    updateStudent(editingStudent.id, values)
    setEditingStudent(null)
  }

  function handleDeleteStudent() {
    deleteStudent(deletingStudent.id)
    setDeletingStudent(null)
  }

  return (
    <section className="directory-stack">
      <div className="directory-summary">
        <article className="card glass-card directory-summary__card">
          <Users size={18} />
          <div>
            <span>Total roster</span>
            <strong>{insights.totalStudents}</strong>
          </div>
        </article>
        <article className="card glass-card directory-summary__card">
          <TrendingMetric label="Pass" value={insights.totalPassed} />
        </article>
        <article className="card glass-card directory-summary__card">
          <TrendingMetric label="Fail" value={insights.totalFailed} />
        </article>
        <article className="card glass-card directory-summary__card">
          <TrendingMetric label="Excellent" value={insights.totalExcellent} />
        </article>
      </div>

      <div className="toolbar card glass-card">
        <div className="toolbar__search">
          <Input
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search by name, roll, class, or subject"
            label="Search students"
            inputClassName="input--search"
          />
          <Search className="toolbar__search-icon" size={16} />
        </div>

        <div className="toolbar__filters">
          <Select
            label="Filter"
            options={filterOptions}
            value={filterValue}
            onChange={(event) => handleFilterChange(event.target.value)}
          />
          <Select
            label="Sort"
            options={sortOptions}
            value={sortValue}
            onChange={(event) => handleSortChange(event.target.value)}
          />
        </div>

        <div className="toolbar__actions">
          <div className="view-toggle">
            <Button variant={viewMode === 'table' ? 'primary' : 'ghost'} size="sm" onClick={() => handleViewChange('table')}>
              <LayoutList size={16} />
              Table
            </Button>
            <Button variant={viewMode === 'cards' ? 'primary' : 'ghost'} size="sm" onClick={() => handleViewChange('cards')}>
              <Grid2x2 size={16} />
              Cards
            </Button>
          </div>

          <Button variant="secondary" size="sm" onClick={handleExport}>
            <Download size={16} />
            Export CSV
          </Button>
        </div>
      </div>

      {!visibleStudents.length ? (
        <EmptyState
          icon={Search}
          title="No matching students"
          description="Try another search term or clear the filters to bring the roster back into view."
          action={
            <Button variant="secondary" onClick={() => {
              setSearchTerm('')
              setFilterValue('all')
              setSortValue('score_desc')
              setPage(1)
            }}>
              Reset filters
            </Button>
          }
        />
      ) : viewMode === 'table' ? (
        <div className="table-card card glass-card">
          <div className="table-card__top">
            <strong>Student table</strong>
            <span>{filteredStudents.length} records</span>
          </div>
          <div className="table-wrap">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll</th>
                  <th>Class</th>
                  <th>Subject</th>
                  <th>Score</th>
                  <th>Result</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-mini">
                        <div className="avatar">{student.name.slice(0, 1)}</div>
                        <div>
                          <strong>{student.name}</strong>
                          <span>{student.grade} Grade</span>
                        </div>
                      </div>
                    </td>
                    <td>{student.rollNumber}</td>
                    <td>{student.classSection}</td>
                    <td>{student.subject}</td>
                    <td>{student.score}</td>
                    <td>
                      <Badge tone={student.isFail ? 'danger' : student.isExcellent ? 'excellent' : 'success'}>
                        {student.result}
                      </Badge>
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link className="icon-btn icon-btn--soft" to={`/student/${student.id}`}>
                          <ArrowUpDown size={16} />
                        </Link>
                        <button className="icon-btn" type="button" onClick={() => setEditingStudent(student)}>
                          <PencilLine size={16} />
                        </button>
                        <button className="icon-btn icon-btn--danger" type="button" onClick={() => setDeletingStudent(student)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="student-grid">
          {visibleStudents.map((student) => (
            <article className="student-card card glass-card" key={student.id}>
              <div className="student-card__header">
                <div className="student-card__identity">
                  <div className="avatar avatar--lg">{student.name.slice(0, 1)}</div>
                  <div>
                    <h3>{student.name}</h3>
                    <p>{student.rollNumber}</p>
                  </div>
                </div>
                <Badge tone={student.isFail ? 'danger' : student.isExcellent ? 'excellent' : 'success'}>
                  {student.result}
                </Badge>
              </div>

              <div className="student-card__meta">
                <div>
                  <span>Class</span>
                  <strong>{student.classSection}</strong>
                </div>
                <div>
                  <span>Subject</span>
                  <strong>{student.subject}</strong>
                </div>
                <div>
                  <span>Grade</span>
                  <strong>{student.grade}</strong>
                </div>
                <div>
                  <span>Score</span>
                  <strong>{student.score}</strong>
                </div>
              </div>

              <div className="student-card__actions">
                <Link className="btn btn--secondary btn--sm" to={`/student/${student.id}`}>
                  View
                </Link>
                <Button variant="ghost" size="sm" onClick={() => setEditingStudent(student)}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setDeletingStudent(student)}>
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      <Modal
        open={Boolean(editingStudent)}
        title="Edit student"
        description="Update the record and keep the roll number unique."
        onClose={() => setEditingStudent(null)}
        size="lg"
      >
        {editingStudent ? (
          <StudentForm
            key={editingStudent.id}
            initialValues={editingStudent}
            existingRollNumbers={students.map((student) => student.rollNumber)}
            submitLabel="Update student"
            onCancel={() => setEditingStudent(null)}
            onSubmit={handleUpdateStudent}
          />
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingStudent)}
        title={`Delete ${deletingStudent?.name ?? 'student'}?`}
        description="This action will remove the student from the roster permanently."
        confirmLabel="Delete"
        onConfirm={handleDeleteStudent}
        onClose={() => setDeletingStudent(null)}
      />
    </section>
  )
}

function TrendingMetric({ label, value }) {
  return (
    <div className="trend-metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}