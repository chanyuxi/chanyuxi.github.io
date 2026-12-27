import type { ZodType } from 'zod'

import { ApiError } from './error'

export interface ApiBodyConfig<TResponse, TData> extends ApiRequestConfig<TResponse> {
  keepalive?: boolean
  requestSchema: ZodType<TData>
}

export interface ApiRequestConfig<TResponse> {
  responseSchema: ZodType<TResponse>
  signal?: AbortSignal
}

export function parseRequest<T>(schema: ZodType<T>, data: unknown) {
  const result = schema.safeParse(data)

  if (!result.success) {
    throw ApiError.contract('The API request has an invalid format', {
      fields: result.error.issues.map(issue => ({
        code: issue.code,
        path: issue.path.join('.'),
      })),
    })
  }

  return result.data
}
