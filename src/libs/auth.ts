import { createAuthClient } from 'better-auth/react'

import { apiBaseUrl } from '@/api/url'

export const authClient = createAuthClient({
  ...(apiBaseUrl ? { baseURL: apiBaseUrl } : {}),
  fetchOptions: { credentials: 'include' },
})
