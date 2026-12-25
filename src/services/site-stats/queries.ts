import { useQuery } from '@tanstack/react-query'

import { siteStatsQueryKeys } from './key'
import { recordSiteVisit } from './request'

export function useSiteStatsQuery() {
  return useQuery({
    queryFn: async ({ signal }) => {
      try {
        return await recordSiteVisit(signal)
      }
      catch {
        // The homepage renders zero counts when the statistics request fails.
        return null
      }
    },
    queryKey: siteStatsQueryKeys.summary(),
    refetchOnReconnect: false,
    retry: false,
    staleTime: 60_000,
  })
}
