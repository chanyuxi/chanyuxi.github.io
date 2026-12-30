import type { AxiosRequestConfig } from 'axios'
import type { ZodType } from 'zod'

import { apiClient } from './client'

export interface ApiRequestConfig<TResponse, TRequest = undefined> {
  keepalive?: boolean
  requestSchema?: ZodType<TRequest>
  responseSchema: ZodType<TResponse>
  signal?: AbortSignal
}

interface GetConfig<T> extends ApiRequestConfig<T> {
  params?: Record<string, number | string | undefined>
}

export function del<T>(url: string, config: ApiRequestConfig<T>) {
  return request<T>({ ...config, method: 'DELETE', url })
}

export function get<T>(url: string, config: GetConfig<T>) {
  return request<T>({ ...config, method: 'GET', url })
}

export function patch<T, D>(url: string, data: D, config: ApiRequestConfig<T, D>) {
  return request<T>({ ...config, data, method: 'PATCH', url })
}

export function post<T, D>(url: string, data: D, config: ApiRequestConfig<T, D>) {
  return request<T>({ ...config, data, method: 'POST', url })
}

export function put<T, D>(url: string, data: D, config: ApiRequestConfig<T, D>) {
  return request<T>({ ...config, data, method: 'PUT', url })
}

function request<T>(config: AxiosRequestConfig): Promise<T> {
  return apiClient.request<T>(config).then(response => response.data)
}
