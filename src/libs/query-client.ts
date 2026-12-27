import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

import { ApiError, ApiErrorKind } from '@/api/error'
import { errorKey } from '@/libs/error-key'
import { toast } from '@/libs/toast'

function retryQuery(failures: number, error: unknown) {
  if (failures > 0 || !(error instanceof ApiError)) return false

  return error.kind === ApiErrorKind.Network
    || error.kind === ApiErrorKind.Timeout
    || (error.kind === ApiErrorKind.Http && (error.status ?? 0) >= 500)
}

function showRequestError(error: unknown) {
  const message = errorKey(error, 'requestFailed')

  toast(message)
}

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false,
    },
    queries: {
      refetchOnWindowFocus: false,
      retry: retryQuery,
    },
  },
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (!mutation.meta?.silent) showRequestError(error)
    },
  }),
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (!query.meta?.silent) showRequestError(error)
    },
  }),
})
