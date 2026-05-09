import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { AuthPageLayout } from '../components/layout/AuthPageLayout.jsx'
import { Badge, Button, Input } from '../components/ui/Controls.jsx'

const initialState = {
  email: 'admin@smartstudent.dev',
  password: 'Student@123',
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useDashboard()
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})

  const redirectTo = location.state?.from?.pathname || '/'

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

    if (!form.email.trim()) nextErrors.email = 'Email is required.'
    if (!form.password.trim()) nextErrors.password = 'Password is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    try {
      login(form)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setErrors({ form: error.message })
    }
  }

  return (
    <AuthPageLayout
      title="Sign in"
      footerLinkText="Create one"
      footerLinkTo="/signup"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form__header">
          <Badge tone="blue">Login</Badge>
          <h2>Welcome back</h2>
        </div>

        {errors.form ? <div className="form-alert form-alert--error">{errors.form}</div> : null}

        <Input
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="you@example.com"
          error={errors.email}
        />

        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => updateField('password', event.target.value)}
          placeholder="Enter your password"
          error={errors.password}
        />

        <Button type="submit" variant="primary" className="btn--full">
          <Mail size={16} />
          Sign in
        </Button>
      </form>
    </AuthPageLayout>
  )
}