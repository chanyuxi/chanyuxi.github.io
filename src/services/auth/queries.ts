import { useQuery } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'

import { authQueryKeys } from './key'
import { requestMe } from './request'

export function useMe() {
  const me = useMeQuery()
  const role = me.data?.profile.role

  return {
    ...me,
    isAdmin: role === 'admin',
    isOwner: role === 'owner',
  }
}

// `enabled` lets the global profile gate subscribe only for authenticated
// visitors, so anonymous traffic never triggers a doomed 401 request.
export function useMeQuery(options?: { enabled?: boolean }) {
  const { user } = useAuth()

  return useQuery({
    enabled: Boolean(user) && options?.enabled !== false,
    // Guards render cached data instantly while navigating between pages;
    // sign-out removes the entry so nothing survives across sessions.
    queryFn: ({ signal }) => requestMe(signal),
    queryKey: authQueryKeys.me(user?.id ?? 'anonymous'),
    // A rejected session is not transient, so retrying only multiplies
    // doomed 401s while the browser holds no valid session cookie.
    retry: false,
    // The profile page also observes this query beneath ProfileGate.
    // Retrying a failed query on mount would repeatedly remount that page.
    retryOnMount: false,
    staleTime: 30_000,
  })
}
