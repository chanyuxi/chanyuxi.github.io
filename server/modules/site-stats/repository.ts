import type { SiteStats } from '../../../shared/contracts/site-stats.js'

import { eq, sql } from 'drizzle-orm'

import { getDatabase } from '../../db/index.js'
import { posts, siteStats } from '../../db/schema/index.js'
import { SITE_STATS_ID } from '../../db/schema/site-stats.js'

export interface SiteStatsRepository {
  getStats: () => Promise<SiteStats>
  recordView: () => Promise<SiteStats>
}

export function createSiteStatsRepository(
  databaseProvider: typeof getDatabase = getDatabase,
): SiteStatsRepository {
  async function readContentCounts() {
    const database = databaseProvider()
    const [postRow, userRow] = await Promise.all([
      database
        .select({ count: sql<number>`count(*)::int` })
        .from(posts)
        .where(eq(posts.status, 'published')),
      database.execute<{ count: number }>(sql`select count(*)::int as count from neon_auth."user"`),
    ])

    return {
      posts: postRow[0]?.count ?? 0,
      users: userRow.rows[0]?.count ?? 0,
    }
  }

  return {
    async getStats() {
      const [viewRows, counts] = await Promise.all([
        databaseProvider()
          .select({ views: siteStats.views })
          .from(siteStats)
          .where(eq(siteStats.id, SITE_STATS_ID))
          .limit(1),
        readContentCounts(),
      ])

      return {
        ...counts,
        views: viewRows[0]?.views ?? 0,
      }
    },

    async recordView() {
      const [viewRow, counts] = await Promise.all([
        databaseProvider()
          .insert(siteStats)
          .values({ id: SITE_STATS_ID, views: 1 })
          .onConflictDoUpdate({
            set: { views: sql`${siteStats.views} + 1` },
            target: siteStats.id,
          })
          .returning({ views: siteStats.views }),
        readContentCounts(),
      ])

      return {
        ...counts,
        views: viewRow[0]?.views ?? 1,
      }
    },
  }
}
