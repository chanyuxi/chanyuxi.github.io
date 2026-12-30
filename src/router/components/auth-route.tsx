import type { NavigateProps } from 'react-router'

import LoaderCircle from '~icons/lucide/loader-circle'
import { use, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'

import { useAuth } from '@/contexts/auth'
import { getReturnTo } from '@/router/return-location'

import { ProfileBlockedContext } from './profile-gate'

export function AuthRedirect({ state, to }: Pick<NavigateProps, 'state' | 'to'>) {
  return (
    <>
      <AuthRouteLoading />
      <Navigate
        replace
        state={state}
        to={to}
      />
    </>
  )
}

export function AuthRouteLoading() {
  return (
    <section
      aria-live="polite"
      className="flex min-h-page items-center justify-center"
      role="status"
    >
      <LoaderCircle
        aria-hidden="true"
        className="size-5 text-muted-foreground motion-safe:animate-spin"
      />
    </section>
  )
}

export function PublicOnlyRoute() {
  const { status } = useAuth()
  const location = useLocation()
  const profileBlocked = use(ProfileBlockedContext)
  const [hasShownForm, setHasShownForm] = useState(false)

  // Keep an existing sign-in form mounted until navigation commits, but
  // never flash it when a signed-in visitor opens /auth directly.
  if (status === 'anonymous' && !hasShownForm) {
    setHasShownForm(true)
  }

  return (
    <>
      {hasShownForm ? <Outlet /> : <AuthRouteLoading />}
      {status === 'authenticated' && !profileBlocked && (
        <Navigate
          replace
          to={getReturnTo(location.state)}
        />
      )}
    </>
  )
}

export function RequireAuth() {
  const { status } = useAuth()
  const location = useLocation()
  const profileBlocked = use(ProfileBlockedContext)

  if (status === 'loading' || profileBlocked) {
    return <AuthRouteLoading />
  }

  if (status === 'anonymous') {
    return (
      <AuthRedirect
        state={{
          from: {
            hash: location.hash,
            pathname: location.pathname,
            search: location.search,
          },
        }}
        to="/auth"
      />
    )
  }

  return <Outlet />
}
