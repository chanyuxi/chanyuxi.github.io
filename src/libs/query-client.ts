import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

import { errorKey } from '@/libs/error-key'
import { toast } from '@/libs/toast'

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
      retry: 1,
    },
  },
  mutationCache: new MutationCache({
    onError: showRequestError,
  }),
  queryCache: new QueryCache({
    onError: showRequestError,
  }),
})
