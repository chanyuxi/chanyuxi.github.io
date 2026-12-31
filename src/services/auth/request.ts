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
    readonly key:
      | 'auth.codeExpired'
      | 'auth.codeInvalid'
      | 'auth.emailNotVerified'
      | 'auth.rateLimited'
      | 'auth.resendFailed'
      | 'auth.sessionFailed'
      | 'auth.signInFailed'
      | 'auth.signUpFailed'
      | 'auth.verifyFailed',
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

  if (error?.code === 'EMAIL_NOT_VERIFIED') throw new AuthError('auth.emailNotVerified', error)

  if (error) throw new AuthError('auth.signInFailed', error)

  return requireSessionUser()
}

export async function requestSignOut() {
  const { authClient } = await import('@/libs/auth')
  const { error } = await authClient.signOut()

  if (error) throw error
}

export async function requestSignUp(credentials: SignUpCredentials) {
  const { authClient } = await import('@/libs/auth')
  const { error } = await authClient.signUp.email(credentials)

  if (error) throw new AuthError('auth.signUpFailed', error)
}

export async function requestVerificationCode(email: string) {
  const { authClient } = await import('@/libs/auth')
  const { error } = await authClient.sendVerificationEmail({ email })

  if (error?.status === 429) throw new AuthError('auth.rateLimited', error)

  if (error) throw new AuthError('auth.resendFailed', error)
}

export async function requestVerifyEmail(email: string, otp: string) {
  const { authClient } = await import('@/libs/auth')
  const { error } = await authClient.emailOtp.verifyEmail({ email, otp })

  if (error?.status === 429) throw new AuthError('auth.rateLimited', error)

  if (error?.code === 'INVALID_OTP') throw new AuthError('auth.codeInvalid', error)

  if (error?.code === 'OTP_EXPIRED' || error?.code === 'TOO_MANY_ATTEMPTS') {
    throw new AuthError('auth.codeExpired', error)
  }

  if (error) throw new AuthError('auth.verifyFailed', error)

  return requireSessionUser()
}

async function requireSessionUser() {
  const user = await requestSessionUser()

  if (!user) throw new AuthError('auth.sessionFailed')

  return user
}
