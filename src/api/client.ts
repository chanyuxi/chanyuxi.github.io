import type { ZodType } from 'zod'

import axios from 'axios'

import { parseRequest, unwrapResponse } from './contract'
import { ApiError, ApiErrorKind } from './error'
import { apiBaseUrl } from './url'

declare module 'axios' {
  interface AxiosRequestConfig {
    keepalive?: boolean
    requestSchema?: ZodType
    responseSchema?: ZodType
  }
}

export const apiClient = axios.create({
  baseURL: apiBaseUrl || undefined,
  timeout: 10_000,
  withCredentials: true,
})

apiClient.interceptors.request.use((config) => {
  if (config.requestSchema) {
    config.data = parseRequest(config.requestSchema, config.data)
  }

  if (config.keepalive) {
    // Only `fetch` supports `keepalive`.
    config.adapter = 'fetch'
    config.fetchOptions = { ...config.fetchOptions, keepalive: true }
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => {
    if (response.config.responseSchema) {
      response.data = unwrapResponse(
        response.data,
        response.config.responseSchema,
        response.status,
        response.headers['x-request-id'],
      )
    }

    return response
  },
  (error: unknown) => {
    if (error instanceof ApiError) throw error

    if (axios.isCancel(error)) {
      throw new ApiError('Request canceled', ApiErrorKind.Canceled, { cause: error })
    }

    if (axios.isAxiosError(error)) {
      if (error.response) {
        const { data, headers, status } = error.response

        throw ApiError.fromResponse(status, data, headers['x-request-id'], error)
      }

      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        throw new ApiError('Request timed out', ApiErrorKind.Timeout, { cause: error })
      }

      if (error.request || error.code === 'ERR_NETWORK') {
        throw new ApiError('Network request failed', ApiErrorKind.Network, { cause: error })
      }
    }

    throw new ApiError('Unexpected request error', ApiErrorKind.Unknown, { cause: error })
  },
)
