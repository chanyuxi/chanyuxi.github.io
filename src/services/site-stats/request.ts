import {
  incrementSiteLikesRequestSchema,
  siteLikesSchema,
  siteStatsSchema,
  siteViewsSchema,
} from '@chanyuxi/blog-contracts/site'

import { get, post } from '@/api'

export function requestIncrementSiteLikes(increment: number) {
  return post('/site/likes', { increment }, {
    keepalive: true,
    requestSchema: incrementSiteLikesRequestSchema,
    responseSchema: siteLikesSchema,
  })
}

export function requestRecordSiteVisit() {
  return post('/site/views', undefined, { responseSchema: siteViewsSchema })
}

export function requestSiteLikes(signal?: AbortSignal) {
  return get('/site/likes', { responseSchema: siteLikesSchema, signal })
}

export function requestSiteStats(signal?: AbortSignal) {
  return get('/site/stats', { responseSchema: siteStatsSchema, signal })
}
