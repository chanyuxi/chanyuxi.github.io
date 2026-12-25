import { siteStatsSchema } from '@shared/contracts/site-stats'

import { request } from '@/api'

export function recordSiteVisit(signal?: AbortSignal) {
  return request({
    method: 'POST',
    responseSchema: siteStatsSchema,
    signal,
    url: '/api/stats',
  })
}
