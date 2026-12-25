import { sql } from 'drizzle-orm'
import { bigint, check, pgTable, smallint } from 'drizzle-orm/pg-core'

export const SITE_STATS_ID = 1

export const siteStats = pgTable(
  'site_stats',
  {
    id: smallint('id').primaryKey(),
    views: bigint('views', { mode: 'number' }).default(0).notNull(),
  },
  table => [
    check('site_stats_singleton_check', sql`${table.id} = 1`),
    check('site_stats_views_nonnegative_check', sql`${table.views} >= 0`),
  ],
)
