import type { ApiErrorCode, ApiErrorResponse } from '@chanyuxi/blog-contracts/api'

import { apiErrorResponseSchema } from '@chanyuxi/blog-contracts/api'

export const ApiErrorKind = {
  Canceled: 'canceled',
  Contract: 'contract',
  Http: 'http',
  Network: 'network',
  Stream: 'stream',
  Timeout: 'timeout',
  Unknown: 'unknown',
} as const

export type ApiErrorKind = (typeof ApiErrorKind)[keyof typeof ApiErrorKind]

export type ApiErrorMeta = Pick<ApiErrorResponse['error'], 'fields'>

type ErrorDetails = {
  cause?: unknown
  code?: ApiErrorCode | null
  meta?: ApiErrorMeta
  requestId?: string
  status?: number
}

export class ApiError extends Error {
  readonly code: ApiErrorCode | null
  readonly kind: ApiErrorKind
  readonly meta: ApiErrorMeta
  readonly requestId: null | string
  readonly status: null | number

  constructor(
    message: string,
    kind: ApiErrorKind,
    details: ErrorDetails = {},
  ) {
    super(message, { cause: details.cause })
    this.name = 'ApiError'
    this.code = details.code ?? null
    this.kind = kind
    this.meta = details.meta ?? {}
    this.requestId = details.requestId ?? null
    this.status = details.status ?? null
  }

  static fromResponse(status: number, payload: unknown, requestId?: string, cause?: unknown) {
    const result = apiErrorResponseSchema.safeParse(payload)
    const body = result.success ? result.data : undefined

    return new ApiError(body?.error.message || 'Request failed', ApiErrorKind.Http, {
      cause: cause ?? result.error,
      code: body?.error.code,
      meta: { fields: body?.error.fields },
      requestId: body?.meta.requestId ?? requestId,
      status,
    })
  }
}
