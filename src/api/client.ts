import axios from 'axios'

import { ApiError, ApiErrorKind } from './error'
import { httpError } from './response'
import { apiBaseUrl } from './url'

export const apiClient = axios.create({
  baseURL: apiBaseUrl || undefined,
  timeout: 10_000,
  withCredentials: true,
})

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  if (axios.isCancel(error) || !axios.isAxiosError(error)) throw error

  if (error.response) {
    const { data, headers, status } = error.response
    throw httpError(status, data, headers['x-request-id'])
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    throw new ApiError('Request timed out', ApiErrorKind.Timeout)
  }

  throw new ApiError('Network request failed', ApiErrorKind.Network)
})
