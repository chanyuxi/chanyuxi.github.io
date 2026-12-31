import type { AuthSession } from '@/hooks/use-auth-session'
import type { SignInCredentials } from '@/services/auth/request'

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
import { requestSignIn, requestSignOut, requestVerifyEmail } from '@/services/auth/request'
import { meQueryKeys } from '@/services/me/key'

export { AuthError } from '@/services/auth/request'

interface AuthContextType extends AuthSession {
  isSigningOut: boolean
  signIn: (credentials: SignInCredentials) => Promise<void>
  signOut: () => Promise<void>
  verifyEmail: (email: string, otp: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient()
  const { session, setUser } = useAuthSession()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const signIn = useCallback(async (credentials: SignInCredentials) => {
    setUser(await requestSignIn(credentials))
  }, [setUser])

  const verifyEmail = useCallback(async (email: string, otp: string) => {
    setUser(await requestVerifyEmail(email, otp))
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
    verifyEmail,
  }), [isSigningOut, session, signIn, signOut, verifyEmail])

  return <AuthContext value={contextValue}>{children}</AuthContext>
}

export function useAuth() {
  const context = use(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
