import {
  incrementSiteLikesRequestSchema,
  siteLikesSchema,
  siteStatsSchema,
  siteViewsSchema,
} from '@chanyuxi/blog-contracts/site'

import { get, post } from '@/api'

const SITE_LIKES_ENDPOINT = '/api/site/likes'

export function requestIncrementSiteLikes(increment: number) {
  return post(SITE_LIKES_ENDPOINT, { increment }, {
    keepalive: true,
    requestSchema: incrementSiteLikesRequestSchema,
    responseSchema: siteLikesSchema,
  })
}

export function requestRecordSiteVisit() {
  return post('/api/site/views', undefined, { responseSchema: siteViewsSchema })
}

export function requestSiteLikes(signal?: AbortSignal) {
  return get(SITE_LIKES_ENDPOINT, { responseSchema: siteLikesSchema, signal })
}

export function requestSiteStats(signal?: AbortSignal) {
  return get('/api/site/stats', { responseSchema: siteStatsSchema, signal })
}
