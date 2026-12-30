import { queryOptions, useQuery } from '@tanstack/react-query'

import { siteLikesQueryKeys, siteStatsQueryKeys } from './key'
import { useRecordSiteVisit } from './mutations'
import { requestSiteLikes, requestSiteStats } from './request'

export const siteStatsOptions = queryOptions({
  meta: { skipGlobalHandler: true },
  queryFn: ({ signal }) => requestSiteStats(signal),
  queryKey: siteStatsQueryKeys.summary(),
  refetchOnReconnect: false,
  retry: false,
  staleTime: 60_000,
})

export function useSiteLikesQuery() {
  return useQuery({
    queryFn: async ({ client, queryKey, signal }) => {
      // Share the homepage read. Revalidation only needs the likes counter.
      if (!client.getQueryData(queryKey)) {
        const summary = await client.fetchQuery(siteStatsOptions).catch(() => null)

        if (summary) return { likes: summary.likes }
      }

      return requestSiteLikes(signal)
    },
    queryKey: siteLikesQueryKeys.count(),
    staleTime: 60_000,
  })
}

export function useSiteStatsQuery() {
  const { data, isPending } = useQuery(siteStatsOptions)
  const visit = useRecordSiteVisit()

  // A cached public summary may predate the write, regardless of response order.
  const views = Math.max(data?.views ?? 0, visit?.views ?? 0)

  return { data: { ...data, views }, isPending }
}
