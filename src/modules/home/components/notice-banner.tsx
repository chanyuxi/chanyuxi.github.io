import { cn } from 'cn'
import { useTranslation } from 'react-i18next'

// A scrolling announcement strip at the top of the home hero. The yellow band is
// full-bleed, the copy clips at the shared content container edges with soft
// fades on both sides, and consecutive runs are separated by two-thirds of the
// container width.
export default function NoticeBanner() {
  const { t } = useTranslation()
  const message = t('notice.message')

  return (
    <div
      aria-label={t('notice.label')}
      className="group flex h-8 items-center bg-notice/75 text-notice-foreground"
      role="region"
    >
      <div className="base-container">
        <div className="@container overflow-hidden mask-[linear-gradient(to_right,transparent,black_3rem,black_calc(100%-3rem),transparent)] motion-reduce:overflow-x-auto">
          <div className="flex min-w-max animate-notice-marquee group-hover:paused motion-reduce:animate-none">
            {[0, 1].map(copy => (
              <div
                aria-hidden={copy === 1 || undefined}
                className={cn('flex shrink-0 items-center', copy === 1 && 'motion-reduce:hidden')}
                key={copy}
              >
                <span className="text-xs font-medium tracking-wide whitespace-nowrap">{message}</span>
                <span
                  aria-hidden="true"
                  className="w-[calc(100cqi*2/3)] shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
