import { emailOTPClient } from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'

import { apiBaseUrl } from '@/api/url'

export const authClient = createAuthClient({
  basePath: '/api/auth',
  baseURL: new URL(apiBaseUrl, window.location.origin).origin,
  fetchOptions: { credentials: 'include' },
  plugins: [emailOTPClient()],
})
