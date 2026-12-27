import type { ApiErrorResponse } from '@chanyuxi/blog-contracts/api'

export const ApiErrorKind = {
  Contract: 'contract',
  Http: 'http',
  Network: 'network',
  Stream: 'stream',
  Timeout: 'timeout',
} as const

export type ApiErrorKind = (typeof ApiErrorKind)[keyof typeof ApiErrorKind]

type ErrorDetails = {
  requestId?: string
  status?: number
} & Partial<Pick<ApiErrorResponse['error'], 'code' | 'fields'>>

export class ApiError extends Error {
  readonly code: null | string
  readonly fields: ApiErrorResponse['error']['fields']
  readonly requestId: null | string
  readonly status: null | number

  constructor(
    message: string,
    readonly kind: ApiErrorKind,
    details: ErrorDetails = {},
  ) {
    super(message)
    this.name = 'ApiError'
    this.code = details.code ?? null
    this.fields = details.fields
    this.requestId = details.requestId ?? null
    this.status = details.status ?? null
  }

  static contract(message: string, details?: ErrorDetails) {
    return new ApiError(message, ApiErrorKind.Contract, details)
  }
}
