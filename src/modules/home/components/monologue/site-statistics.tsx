import { useTranslation } from 'react-i18next'

import { useSiteStatsQuery } from '@/services/site-stats/queries'

export function SiteStatistics() {
  const { i18n } = useTranslation()
  const { data, isPending } = useSiteStatsQuery()
  const format = new Intl.NumberFormat(i18n.resolvedLanguage ?? i18n.language)
  const stats = [
    { label: 'POST', value: data?.posts ?? 0 },
    { label: 'VIEW', value: data?.views ?? 0 },
    { label: 'USER', value: data?.users ?? 0 },
  ]

  return (
    <dl
      aria-busy={isPending}
      aria-label="Site statistics"
      className="flex max-w-full items-stretch justify-end"
    >
      {stats.map(({ label, value }) => (
        <div
          className="flex min-h-13 min-w-0 flex-col items-end justify-center border-l border-border/80 px-2.5 first:border-l-0 first:pl-0 last:pr-0 min-[769px]:min-h-17 min-[769px]:px-7 sm:px-5"
          key={label}
        >
          <dt className="mt-2 mr-[-0.28em] font-serif text-[11px] leading-none tracking-[0.28em] text-playlist-snippet min-[769px]:text-xs">
            {label}
          </dt>
          <dd className="-order-1 font-serif text-[clamp(1.375rem,7vw,2.375rem)] leading-none text-ink tabular-nums min-[769px]:text-[2.5rem] xl:text-[2.75rem] dark:text-cream">
            {isPending
              ? (
                  <span
                    aria-hidden="true"
                    className="invisible"
                  >
                    0
                  </span>
                )
              : format.format(value)}
          </dd>
        </div>
      ))}
    </dl>
  )
}
