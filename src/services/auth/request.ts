import type { VerifiedUser } from '@chanyuxi/blog-contracts/auth'

export interface SignInCredentials {
  email: string
  password: string
}

export interface SignUpCredentials extends SignInCredentials {
  name: string
}

export class AuthError extends Error {
  constructor(
    readonly key: 'auth.sessionFailed' | 'auth.signInFailed' | 'auth.signUpFailed',
    cause?: unknown,
  ) {
    super(key, { cause })
    this.name = 'AuthError'
  }
}

export async function requestSessionUser(): Promise<null | VerifiedUser> {
  const { authClient } = await import('@/libs/auth')
  const { data, error } = await authClient.getSession()

  if (error) throw new AuthError('auth.sessionFailed', error)

  if (!data) return null

  const { email, id, name } = data.user

  return { email, id, name }
}

export async function requestSignIn(credentials: SignInCredentials) {
  const { authClient } = await import('@/libs/auth')
  const { error } = await authClient.signIn.email(credentials)

  if (error) throw new AuthError('auth.signInFailed', error)

  return requireSessionUser()
}

export async function requestSignOut() {
  const { authClient } = await import('@/libs/auth')
  const { error } = await authClient.signOut()

  if (error) throw error
}

export async function requestSignUp(
  credentials: SignUpCredentials,
): Promise<'verification-pending' | VerifiedUser> {
  const { authClient } = await import('@/libs/auth')
  const { data, error } = await authClient.signUp.email(credentials)

  if (error) throw new AuthError('auth.signUpFailed', error)

  if (data?.token === null) return 'verification-pending'

  return requireSessionUser()
}

async function requireSessionUser() {
  const user = await requestSessionUser()

  if (!user) throw new AuthError('auth.sessionFailed')

  return user
}
