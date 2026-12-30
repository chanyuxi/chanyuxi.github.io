import { HomeSection } from '../home-section'

import { monologueQuotes } from './content'
import { MonologueLinks } from './links'
import { MonologueQuote } from './quote'
import { SiteStatistics } from './site-statistics'

export function Monologue() {
  return (
    <HomeSection
      headingId="monologue-heading"
      title="风继续吹"
    >
      <div className="flex min-w-0 flex-col items-end text-right">
        <SiteStatistics />

        <MonologueQuote
          {...monologueQuotes.biography}
          className="mt-5 min-[769px]:mt-6"
        />

        <MonologueLinks />

        <MonologueQuote
          {...monologueQuotes.film}
          className="mt-5 min-[769px]:mt-6"
        />
      </div>
    </HomeSection>
  )
}
