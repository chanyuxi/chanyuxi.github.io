import { useLocation } from 'react-router'

import { AuthRedirect, AuthRouteLoading } from '@/router/components/auth-route'
import { getReturnTo } from '@/router/return-location'
import { useMeQuery } from '@/services/me/queries'

import { SetupForm } from './components/setup-form'

export default function ProfileSetupPage() {
  const location = useLocation()
  const me = useMeQuery()

  if (me.isPending) {
    return <AuthRouteLoading />
  }

  // Already-finished users (direct URL access, stale links) are sent back
  // to where they came from, defaulting to their profile page.
  if (me.data?.profile.isProfileInitialized) {
    return <AuthRedirect to={resolveReturnTo(location.state)} />
  }

  return (
    <section className="flex min-h-page items-center section-spacing">
      <div className="base-container">
        <div className="mx-auto w-full max-w-md">
          <SetupForm returnTo={resolveReturnTo(location.state)} />
        </div>
      </div>
    </section>
  )
}

// Users with no saved pre-login destination land on their profile page.
function resolveReturnTo(state: unknown) {
  const resolved = getReturnTo(state)

  return resolved === '/' ? '/user/profile' : resolved
}
