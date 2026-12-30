import type { VerifiedUser } from '@chanyuxi/blog-contracts/auth'

import { useQueryClient } from '@tanstack/react-query'
import {
  createContext,
  type PropsWithChildren,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { meQueryKeys } from '@/services/me/key'

interface AuthContextType {
  isSigningOut: boolean
  signIn: (credentials: SignInCredentials) => Promise<void>
  signOut: () => Promise<void>
  signUp: (credentials: SignUpCredentials) => Promise<SignUpOutcome>
  status: AuthStatus
  user: null | VerifiedUser
}

type AuthStatus = 'anonymous' | 'authenticated' | 'loading'

interface SignInCredentials {
  email: string
  password: string
}

interface SignUpCredentials {
  email: string
  name: string
  password: string
}

// Returned when sign-up succeeds but the service issues no session, which
// happens when email verification is enforced for new accounts.
type SignUpOutcome = 'authenticated' | 'verification-pending'

export class AuthError extends Error {
  constructor(
    readonly key: 'auth.sessionFailed' | 'auth.signInFailed' | 'auth.signUpFailed',
    cause?: unknown,
  ) {
    super(key, { cause })
    this.name = 'AuthError'
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [status, setStatus] = useState<AuthStatus>('loading')
  const [user, setUser] = useState<null | VerifiedUser>(null)

  useEffect(() => {
    let active = true

    const cancelSessionLoad = scheduleIdleTask(() => {
      loadSessionUser()
        .then((sessionUser) => {
          if (!active) return

          setUser(sessionUser)
          setStatus(sessionUser ? 'authenticated' : 'anonymous')
        })
        .catch(() => {
          if (!active) return

          setUser(null)
          setStatus('anonymous')
        })
    })

    return () => {
      active = false
      cancelSessionLoad()
    }
  }, [])

  const signIn = useCallback(async (credentials: SignInCredentials) => {
    const { authClient } = await import('@/libs/auth')
    const { error } = await authClient.signIn.email(credentials)

    if (error) {
      throw new AuthError('auth.signInFailed', error)
    }

    const sessionUser = await loadSessionUser()

    if (!sessionUser) {
      throw new AuthError('auth.sessionFailed')
    }

    setUser(sessionUser)
    setStatus('authenticated')
  }, [])

  const signUp = useCallback(async (
    credentials: SignUpCredentials,
  ): Promise<SignUpOutcome> => {
    const { authClient } = await import('@/libs/auth')
    const { error } = await authClient.signUp.email(credentials)

    if (error) {
      throw new AuthError('auth.signUpFailed', error)
    }

    // Email verification may be enforced, in which case no session is issued.
    const sessionUser = await loadSessionUser()

    if (!sessionUser) {
      return 'verification-pending'
    }

    setUser(sessionUser)
    setStatus('authenticated')

    return 'authenticated'
  }, [])

  const signOut = useCallback(async () => {
    setIsSigningOut(true)

    try {
      const { authClient } = await import('@/libs/auth')

      const { error } = await authClient.signOut()

      if (error) throw error
      queryClient.removeQueries({ queryKey: meQueryKeys.all })
      setUser(null)
      setStatus('anonymous')
    }
    finally {
      setIsSigningOut(false)
    }
  }, [queryClient])

  const contextValue = useMemo<AuthContextType>(() => ({
    isSigningOut,
    signIn,
    signOut,
    signUp,
    status,
    user,
  }), [isSigningOut, signIn, signOut, signUp, status, user])

  return <AuthContext value={contextValue}>{children}</AuthContext>
}

export function useAuth() {
  const context = use(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}

async function loadSessionUser(): Promise<null | VerifiedUser> {
  const { authClient } = await import('@/libs/auth')
  const { data, error } = await authClient.getSession()

  if (error) throw new AuthError('auth.sessionFailed', error)

  return data
    ? {
        email: data.user.email,
        id: data.user.id,
        name: data.user.name,
      }
    : null
}

function scheduleIdleTask(task: () => void) {
  const idleWindow = window as unknown as {
    cancelIdleCallback?: Window['cancelIdleCallback']
    requestIdleCallback?: Window['requestIdleCallback']
  }

  if (idleWindow.requestIdleCallback && idleWindow.cancelIdleCallback) {
    const callbackId = idleWindow.requestIdleCallback(task, { timeout: 1_000 })

    return () => idleWindow.cancelIdleCallback?.(callbackId)
  }

  const timeoutId = window.setTimeout(task, 250)

  return () => window.clearTimeout(timeoutId)
}
