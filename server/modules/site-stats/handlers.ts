import type { SiteStatsService } from './service.js'

import { defineApiHandler, successResponse } from '../../core/http.js'

export function createSiteStatsHandlers(service: SiteStatsService) {
  const GET = defineApiHandler(
    'site-stats.read',
    async () => successResponse(await service.getStats()),
  )

  const POST = defineApiHandler(
    'site-stats.record-view',
    async () => successResponse(await service.recordView()),
  )

  return { GET, POST }
}
