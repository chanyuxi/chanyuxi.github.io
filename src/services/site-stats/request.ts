import {
  incrementSiteLikesRequestSchema,
  siteLikesSchema,
  siteStatsSchema,
  siteViewsSchema,
} from '@chanyuxi/blog-contracts/site'

import { get, post } from '@/api'

export function requestIncrementSiteLikes(increment: number) {
  return post('/api/site/likes', { increment }, {
    keepalive: true,
    requestSchema: incrementSiteLikesRequestSchema,
    responseSchema: siteLikesSchema,
  })
}

export function requestRecordSiteVisit() {
  return post('/api/site/views', undefined, { responseSchema: siteViewsSchema })
}

export function requestSiteLikes(signal?: AbortSignal) {
  return get('/api/site/likes', { responseSchema: siteLikesSchema, signal })
}

export function requestSiteStats(signal?: AbortSignal) {
  return get('/api/site/stats', { responseSchema: siteStatsSchema, signal })
}
