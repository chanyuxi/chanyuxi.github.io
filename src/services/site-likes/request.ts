import {
  apiErrorResponseSchema,
} from '@shared/contracts/api'
import {
  incrementSiteLikesRequestSchema,
  siteLikesSchema,
} from '@shared/contracts/site-likes'
import { z } from 'zod'

import { ApiError, ApiErrorKind } from '@/api/error'

const SITE_LIKES_ENDPOINT = '/api/likes'
const siteLikesResponseSchema = z.object({ data: siteLikesSchema })

export async function incrementSiteLikes(increment: number) {
  const payload = incrementSiteLikesRequestSchema.safeParse({ increment })

  if (!payload.success) {
    throw ApiError.contract('The API request has an invalid format')
  }

  const response = await fetch(SITE_LIKES_ENDPOINT, {
    body: JSON.stringify(payload.data),
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    method: 'POST',
  })

  return parseSiteLikesResponse(response)
}

export async function requestSiteLikes(signal?: AbortSignal) {
  const response = await fetch(SITE_LIKES_ENDPOINT, { signal })

  return parseSiteLikesResponse(response)
}

async function parseSiteLikesResponse(response: Response) {
  const payload: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const error = apiErrorResponseSchema.safeParse(payload)

    throw new ApiError(
      error.success
        ? error.data.error.message
        : response.statusText || 'Request failed',
      ApiErrorKind.Http,
      response.status,
      error.success ? error.data.error.code : null,
    )
  }

  const result = siteLikesResponseSchema.safeParse(payload)

  if (!result.success) {
    throw ApiError.contract('The API response has an invalid format')
  }

  return result.data.data
}
