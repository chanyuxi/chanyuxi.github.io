import type { VerifiedUser } from '@chanyuxi/blog-contracts/auth'

import { useCallback, useEffect, useState } from 'react'

import { requestSessionUser } from '@/services/auth/request'

export interface AuthSession {
  status: 'anonymous' | 'authenticated' | 'loading'
  user: null | VerifiedUser
}

export function useAuthSession() {
  const [session, setSession] = useState<AuthSession>({ status: 'loading', user: null })

  const setUser = useCallback((user: null | VerifiedUser) => {
    setSession({ status: user ? 'authenticated' : 'anonymous', user })
  }, [])

  useEffect(() => {
    if (session.status !== 'loading') return

    let active = true
    const cancel = scheduleIdleTask(async () => {
      const user = await requestSessionUser().catch(() => null)

      if (active) setUser(user)
    })

    return () => {
      active = false
      cancel()
    }
  }, [session.status, setUser])

  return { session, setUser }
}

function scheduleIdleTask(task: () => void) {
  if (typeof window.requestIdleCallback === 'function' && typeof window.cancelIdleCallback === 'function') {
    const id = window.requestIdleCallback(task, { timeout: 1_000 })

    return () => window.cancelIdleCallback(id)
  }

  const id = window.setTimeout(task, 250)

  return () => window.clearTimeout(id)
}
