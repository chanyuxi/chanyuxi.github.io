import type { ProfileSetupRequest } from '@chanyuxi/blog-contracts/profiles'

import { meSchema, profileSetupRequestSchema } from '@chanyuxi/blog-contracts/profiles'

import { get, put } from '@/api'

export function requestCompleteProfileSetup(data: ProfileSetupRequest) {
  return put('/api/me/profile', data, {
    requestSchema: profileSetupRequestSchema,
    responseSchema: meSchema,
  })
}

export function requestMe(signal?: AbortSignal) {
  return get('/api/me', { responseSchema: meSchema, signal })
}
