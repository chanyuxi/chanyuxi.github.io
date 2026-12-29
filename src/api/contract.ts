import type { ZodType } from 'zod'

import { ApiErrorCode, apiSuccessResponseSchema } from '@chanyuxi/blog-contracts/api'

import { ApiError, ApiErrorKind } from './error'

export function parseRequest<T>(schema: ZodType<T>, data: unknown) {
  const result = schema.safeParse(data)

  if (!result.success) {
    throw new ApiError('The API request has an invalid format', ApiErrorKind.Contract, {
      cause: result.error,
      code: ApiErrorCode.InvalidRequest,
      meta: {
        fields: result.error.issues.map(issue => ({
          code: issue.code,
          path: issue.path.join('.'),
        })),
      },
    })
  }

  return result.data
}

export function unwrapResponse<T>(
  payload: unknown,
  schema: ZodType<T>,
  status: number,
  requestId?: string,
) {
  const result = apiSuccessResponseSchema(schema).safeParse(payload)

  if (!result.success) {
    throw new ApiError('The API response has an invalid format', ApiErrorKind.Contract, {
      cause: result.error,
      requestId,
      status,
    })
  }

  return result.data.data
}
