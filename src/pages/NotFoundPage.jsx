import { Link } from 'react-router-dom'
import { Frown, Home } from 'lucide-react'
import { EmptyState } from '../components/ui/Feedback.jsx'

export function NotFoundPage() {
  return (
    <section className="page-stack page-stack--center">
      <EmptyState
        icon={Frown}
        title="Page not found"
        description="The route does not exist or was mistyped. Use the dashboard navigation to continue."
        action={
          <Link className="btn btn--primary" to="/">
            <Home size={16} />
            Go home
          </Link>
        }
      />
    </section>
  )
}