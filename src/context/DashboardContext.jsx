import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { v4 as uuidv4 } from 'uuid'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { DashboardContext } from './dashboardContext.js'
import {
  buildStudentInsights,
  createStudent,
  isValidScore,
  LEGACY_DEMO_STUDENT_ROLL_NUMBERS,
  normalizeStudentInput,
  normalizeValue,
  seedStudents,
  seedUsers,
} from '../utils/students.js'

const legacyDemoRollNumbers = new Set(LEGACY_DEMO_STUDENT_ROLL_NUMBERS.map((rollNumber) => normalizeValue(rollNumber)))

function createActivity(title, description, tone = 'info') {
  return {
    id: uuidv4(),
    title,
    description,
    tone,
    createdAt: new Date().toISOString(),
  }
}

export function DashboardProvider({ children }) {
  const [students, setStudents] = useLocalStorage('sst-students', seedStudents)
  const [users, setUsers] = useLocalStorage('sst-users', seedUsers)
  const [currentUser, setCurrentUser] = useLocalStorage('sst-current-user', null)
  const [theme, setTheme] = useLocalStorage('sst-theme', 'dark')
  const [activities, setActivities] = useLocalStorage('sst-activities', () => [
    createActivity('Seed data loaded', 'Demo roster ready.', 'info'),
  ])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setReady(true)
    }, 280)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const filteredStudents = students.filter(
      (student) => !legacyDemoRollNumbers.has(normalizeValue(student.rollNumber)),
    )

    if (filteredStudents.length !== students.length) {
      setStudents(filteredStudents)
    }
  }, [setStudents, students])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const insights = useMemo(() => buildStudentInsights(students), [students])

  function pushActivity(title, description, tone = 'info') {
    setActivities((previous) => [createActivity(title, description, tone), ...previous].slice(0, 12))
  }

  function login({ email, password }) {
    const normalizedEmail = normalizeValue(email)
    const account = users.find(
      (user) => normalizeValue(user.email) === normalizedEmail && user.password === password,
    )

    if (!account) {
      throw new Error('Invalid email or password.')
    }

    const session = {
      id: account.id,
      name: account.name,
      email: account.email,
    }

    setCurrentUser(session)
    pushActivity('Signed in', `${account.name} opened the dashboard.`, 'success')
    toast.success(`Welcome back, ${account.name}`)

    return session
  }

  function signup({ name, email, password }) {
    const cleanedName = String(name ?? '').trim()
    const cleanedEmail = String(email ?? '').trim().toLowerCase()

    if (!cleanedName || !cleanedEmail || !password) {
      throw new Error('Please fill in every authentication field.')
    }

    if (users.some((user) => normalizeValue(user.email) === normalizeValue(cleanedEmail))) {
      throw new Error('An account with this email already exists.')
    }

    const account = {
      id: uuidv4(),
      name: cleanedName,
      email: cleanedEmail,
      password,
      createdAt: new Date().toISOString(),
    }

    setUsers((previous) => [...previous, account])
    setCurrentUser({ id: account.id, name: account.name, email: account.email })
    pushActivity('Account created', `${account.name} joined the dashboard.`, 'success')
    toast.success('Account created successfully.')

    return account
  }

  function logout() {
    setCurrentUser(null)
    pushActivity('Signed out', 'Session cleared.', 'warning')
    toast.success('You have been signed out.')
  }

  function addStudent(payload) {
    const normalizedStudent = normalizeStudentInput(payload)

    if (!normalizedStudent.name || !normalizedStudent.rollNumber || !normalizedStudent.classSection || !normalizedStudent.subject) {
      throw new Error('Please fill in all student fields.')
    }

    if (!isValidScore(normalizedStudent.score)) {
      throw new Error('Score must be between 0 and 100.')
    }

    if (students.some((student) => normalizeValue(student.rollNumber) === normalizeValue(normalizedStudent.rollNumber))) {
      throw new Error('Roll number must be unique.')
    }

    const student = createStudent(normalizedStudent)

    setStudents((previous) => [student, ...previous])
    pushActivity('Student added', `${student.name} saved.`, student.score > 80 ? 'success' : 'info')
    toast.success(`${student.name} has been added.`)

    return student
  }

  function updateStudent(studentId, payload) {
    const normalizedStudent = normalizeStudentInput(payload)

    if (!normalizedStudent.name || !normalizedStudent.rollNumber || !normalizedStudent.classSection || !normalizedStudent.subject) {
      throw new Error('Please fill in all student fields.')
    }

    if (!isValidScore(normalizedStudent.score)) {
      throw new Error('Score must be between 0 and 100.')
    }

    if (
      students.some(
        (student) =>
          student.id !== studentId &&
          normalizeValue(student.rollNumber) === normalizeValue(normalizedStudent.rollNumber),
      )
    ) {
      throw new Error('Roll number must be unique.')
    }

    let updatedStudent = null

    setStudents((previous) =>
      previous.map((student) => {
        if (student.id !== studentId) {
          return student
        }

        updatedStudent = {
          ...student,
          ...normalizedStudent,
          updatedAt: new Date().toISOString(),
        }

        return updatedStudent
      }),
    )

    if (!updatedStudent) {
      throw new Error('Student record not found.')
    }

    pushActivity(
      'Student updated',
      `${updatedStudent.name} changed.`,
      updatedStudent.score > 80 ? 'success' : 'info',
    )
    toast.success(`${updatedStudent.name} has been updated.`)

    return updatedStudent
  }

  function deleteStudent(studentId) {
    const targetStudent = students.find((student) => student.id === studentId)

    if (!targetStudent) {
      throw new Error('Student record not found.')
    }

    setStudents((previous) => previous.filter((student) => student.id !== studentId))
    pushActivity('Student deleted', `${targetStudent.name} removed.`, 'warning')
    toast.success(`${targetStudent.name} has been removed.`)
  }

  function clearActivities() {
    setActivities([])
  }

  const value = {
    students,
    users,
    currentUser,
    theme,
    setTheme,
    activities,
    ready,
    insights,
    login,
    signup,
    logout,
    addStudent,
    updateStudent,
    deleteStudent,
    clearActivities,
  }

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}