import type { ApiBodyConfig, ApiRequestConfig } from './schema'

import { apiClient } from './client'
import { unwrapResponse } from './response'
import { parseRequest } from './schema'

interface GetConfig<T> extends ApiRequestConfig<T> {
  params?: Record<string, number | string | undefined>
}

export function del<T>(url: string, config: ApiRequestConfig<T>) {
  return request('DELETE', url, config)
}

export function get<T>(url: string, config: GetConfig<T>) {
  return request('GET', url, config)
}

export function patch<T, D>(url: string, data: D, config: ApiBodyConfig<T, D>) {
  return request('PATCH', url, config, data)
}

export function post<T>(url: string, data: undefined, config: ApiRequestConfig<T>): Promise<T>
export function post<T, D>(url: string, data: D, config: ApiBodyConfig<T, D>): Promise<T>
export function post<T, D>(url: string, data: D, config: ApiBodyConfig<T, D> | ApiRequestConfig<T>) {
  return request('POST', url, config, data)
}

export function put<T, D>(url: string, data: D, config: ApiBodyConfig<T, D>) {
  return request('PUT', url, config, data)
}

async function request<T, D>(
  method: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT',
  url: string,
  config: GetConfig<T> & Partial<ApiBodyConfig<T, D>>,
  data?: D,
) {
  const { keepalive, params, requestSchema, responseSchema, signal } = config
  const response = await apiClient.request<unknown>({
    data: requestSchema ? parseRequest(requestSchema, data) : undefined,
    method,
    params,
    signal,
    url,
    // The fetch adapter lets a pending like finish during page unload.
    ...(keepalive && { adapter: 'fetch', fetchOptions: { keepalive: true } }),
  })

  return unwrapResponse(response.data, responseSchema, response.headers['x-request-id'])
}
