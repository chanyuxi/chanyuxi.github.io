import { createSiteStatsHandlers } from '../server/modules/site-stats/handlers.js'
import { createSiteStatsRepository } from '../server/modules/site-stats/repository.js'
import { createSiteStatsService } from '../server/modules/site-stats/service.js'

const repository = createSiteStatsRepository()
const service = createSiteStatsService(repository)
const handlers = createSiteStatsHandlers(service)

export const GET = handlers.GET
export const POST = handlers.POST
