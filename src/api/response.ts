import type { ZodType } from 'zod'

import { apiErrorResponseSchema, apiSuccessResponseSchema } from '@chanyuxi/blog-contracts/api'

import { ApiError, ApiErrorKind } from './error'

export function httpError(status: number, payload: unknown, requestId?: string) {
  const result = apiErrorResponseSchema.safeParse(payload)
  const body = result.success ? result.data : undefined

  return new ApiError(body?.error.message || 'Request failed', ApiErrorKind.Http, {
    code: body?.error.code,
    fields: body?.error.fields,
    requestId: body?.meta.requestId ?? requestId,
    status,
  })
}

export function unwrapResponse<T>(payload: unknown, schema: ZodType<T>, requestId?: string): T {
  const result = apiSuccessResponseSchema(schema).safeParse(payload)

  if (!result.success) {
    throw ApiError.contract('The API response has an invalid format', { requestId })
  }

  return result.data.data
}
