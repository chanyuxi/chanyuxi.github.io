import type { TFunction } from 'i18next'

import ChevronDown from '~icons/lucide/chevron-down'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

export function ExperienceSection() {
  const { t } = useTranslation()

  return (
    <section
      className="scroll-mt-18 section-spacing"
      id="experience"
    >
      <div className="base-container">
        <div className="grid gap-8">
          <h2 className="font-serif text-3xl font-normal tracking-section sm:text-4xl">
            {t('intro.experience')}
          </h2>

          <div>
            {getCareer(t).map(item => (
              <article className="py-6" key={item.companyKey}>
                <header className="grid gap-1">
                  <h3 className="text-lg font-medium text-ink dark:text-stone-100">
                    {t(item.companyKey)}
                    {item.status && (
                      <Badge className="ms-2 align-middle" variant={item.status}>
                        {t(item.status === 'current' ? 'career.currentStatus' : 'career.internship')}
                      </Badge>
                    )}
                  </h3>
                  {item.period && (
                    <p className="text-sm text-muted-foreground tabular-nums">
                      {item.period}
                    </p>
                  )}
                </header>
                <p className="section-body mt-3 max-w-3xl">
                  {item.summary}
                </p>
                <Collapsible className="mt-5">
                  <CollapsibleTrigger className="group flex items-center gap-2 text-sm font-medium text-ink dark:text-stone-100">
                    {t('intro.contributions')}
                    <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground transition-transform duration-300 group-aria-expanded:rotate-180 motion-reduce:transition-none" />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <ul className="mt-4 max-w-2xl space-y-3 text-sm leading-6 text-muted-foreground">
                      {item.contributions.map(contribution => (
                        <li key={contribution}>{contribution}</li>
                      ))}
                    </ul>
                  </CollapsibleContent>
                </Collapsible>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// TODO: 收到 src\modules\introduction\config.ts 统一管理
function getCareer(t: TFunction) {
  return [
    {
      companyKey: 'career.currentCompany',
      contributions: [
        t('career.fiat'),
        t('career.p2mi'),
        t('career.paylabs'),
      ],
      period: null,
      status: 'current',
      summary: t('career.currentRole'),
    },
    {
      companyKey: 'career.resumeCompany',
      contributions: [
        t('career.resume'),
        t('career.docs'),
        t('career.plugin'),
        t('career.crossPlatform'),
      ],
      period: '2023.03 - 2025.11',
      status: null,
      summary: t('career.resumeRole'),
    },
    {
      companyKey: 'career.bankCompany',
      contributions: [
        t('career.pages'),
        t('career.shared'),
        t('career.documents'),
      ],
      period: '2022.10 - 2023.02',
      status: 'internship',
      summary: t('career.bankRole'),
    },
  ] as const
}
