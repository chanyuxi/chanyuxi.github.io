import type { SiteStats } from '../../../shared/contracts/site-stats.js'
import type { SiteStatsRepository } from './repository.js'

export interface SiteStatsService {
  getStats: () => Promise<SiteStats>
  recordView: () => Promise<SiteStats>
}

export function createSiteStatsService(
  repository: SiteStatsRepository,
): SiteStatsService {
  return {
    getStats: () => repository.getStats(),
    recordView: () => repository.recordView(),
  }
}
