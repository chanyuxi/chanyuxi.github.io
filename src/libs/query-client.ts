import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

import { ApiError, ApiErrorKind } from '@/api/error'
import { toast } from '@/libs/toast'

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: { skipGlobalHandler?: boolean }
    queryMeta: { skipGlobalHandler?: boolean }
  }
}

function retryQuery(failures: number, error: unknown) {
  if (failures > 0 || !(error instanceof ApiError)) return false

  return error.kind === ApiErrorKind.Network
    || error.kind === ApiErrorKind.Timeout
    || (error.kind === ApiErrorKind.Http && error.status !== null && error.status >= 500)
}

function showRequestError(error: unknown) {
  if (error instanceof ApiError) {
    if (error.kind === ApiErrorKind.Canceled) return

    if (error.kind === ApiErrorKind.Network || error.kind === ApiErrorKind.Timeout) {
      toast('common.connection')

      return
    }
  }

  toast('common.requestFailed')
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
      if (!mutation.meta?.skipGlobalHandler) showRequestError(error)
    },
  }),
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (!query.meta?.skipGlobalHandler) showRequestError(error)
    },
  }),
})
