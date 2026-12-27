import { createContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'

import { useAuth } from '@/contexts/auth'
import { type AuthLocationState } from '@/libs/return-location'
import { useMeQuery } from '@/services/auth/queries'

const PROFILE_SETUP_PATH = '/profile-setup'

// The setup route lives outside this gate and only requires a session.
export const ProfileBlockedContext = createContext(false)

/**
 * Global enforcement for the one-time Profile Setup flow. Authenticated
 * users without `isProfileInitialized` are steered into /profile-setup
 * from every page (including public ones). Keep public pages mounted
 * during session restoration and profile lookup. Only the auth guards
 * need to wait for the profile before deciding what to render.
 */
export function ProfileGate() {
  const { status } = useAuth()
  const location = useLocation()
  const me = useMeQuery({ enabled: status === 'authenticated' })

  const needsSetup = status === 'authenticated' && me.data?.profile.isProfileInitialized === false
  const blocked = status === 'authenticated' && (me.isPending || needsSetup)
  const from = (location.state as AuthLocationState | null)?.from

  return (
    <ProfileBlockedContext value={blocked}>
      <Outlet />
      {needsSetup && (
        <Navigate
          replace
          state={from ? { from } : undefined}
          to={PROFILE_SETUP_PATH}
        />
      )}
    </ProfileBlockedContext>
  )
}
