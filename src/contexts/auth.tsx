import type { AuthSession } from '@/hooks/use-auth-session'
import type { SignInCredentials, SignUpCredentials } from '@/services/auth/request'

import { useQueryClient } from '@tanstack/react-query'
import {
  createContext,
  type PropsWithChildren,
  use,
  useCallback,
  useMemo,
  useState,
} from 'react'

import { useAuthSession } from '@/hooks/use-auth-session'
import { requestSignIn, requestSignOut, requestSignUp } from '@/services/auth/request'
import { meQueryKeys } from '@/services/me/key'

export { AuthError } from '@/services/auth/request'

interface AuthContextType extends AuthSession {
  isSigningOut: boolean
  signIn: (credentials: SignInCredentials) => Promise<void>
  signOut: () => Promise<void>
  signUp: (credentials: SignUpCredentials) => Promise<SignUpOutcome>
}

type SignUpOutcome = 'authenticated' | 'verification-pending'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient()
  const { session, setUser } = useAuthSession()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const signIn = useCallback(async (credentials: SignInCredentials) => {
    setUser(await requestSignIn(credentials))
  }, [setUser])

  const signUp = useCallback(async (
    credentials: SignUpCredentials,
  ): Promise<SignUpOutcome> => {
    const result = await requestSignUp(credentials)

    if (result === 'verification-pending') return result

    setUser(result)

    return 'authenticated'
  }, [setUser])

  const signOut = useCallback(async () => {
    setIsSigningOut(true)

    try {
      await requestSignOut()
      queryClient.removeQueries({ queryKey: meQueryKeys.all })
      setUser(null)
    }
    finally {
      setIsSigningOut(false)
    }
  }, [queryClient, setUser])

  const contextValue = useMemo<AuthContextType>(() => ({
    ...session,
    isSigningOut,
    signIn,
    signOut,
    signUp,
  }), [isSigningOut, session, signIn, signOut, signUp])

  return <AuthContext value={contextValue}>{children}</AuthContext>
}

export function useAuth() {
  const context = use(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
