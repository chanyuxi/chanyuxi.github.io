import { z } from 'zod'

export const siteStatsSchema = z.object({
  posts: z.number().int().nonnegative(),
  users: z.number().int().nonnegative(),
  views: z.number().int().nonnegative(),
})

export type SiteStats = z.infer<typeof siteStatsSchema>
