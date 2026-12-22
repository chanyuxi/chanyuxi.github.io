import type { TFunction } from 'i18next'

import { useTranslation } from 'react-i18next'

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
          <div>
            <p className="section-eyebrow">
              {t('intro.experience')}
            </p>
            <h2 className="section-heading">
              {t('intro.work')}
            </h2>
          </div>

          <div>
            {getCareer(t).map(item => (
              <Collapsible
                key={item.companyKey}
              >
                <CollapsibleTrigger className="py-7">
                  <div className="grid gap-3 sm:grid-cols-experience-meta sm:gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
                    <p className="text-xs leading-7 whitespace-nowrap text-muted-foreground tabular-nums md:order-2 md:text-right">
                      {item.period}
                    </p>
                    <div className="md:order-1">
                      <h3 className="text-lg font-medium text-ink dark:text-stone-100">
                        {t(item.companyKey)}
                      </h3>
                      <p className="section-body mt-3 max-w-2xl">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="pb-7 sm:ml-52 md:ml-0">
                    <p className="section-eyebrow">
                      {t('intro.contributions')}
                    </p>
                    <ul className="mt-4 max-w-2xl space-y-3">
                      {item.contributions.map(contribution => (
                        <li
                          className="flex gap-3 text-sm leading-6 text-muted-foreground italic"
                          key={contribution}
                        >
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function getCareer(t: TFunction) {
  return [
    {
      companyKey: 'career.currentCompany',
      contributions: [
        t('career.fiat'),
        t('career.tools'),
      ],
      period: t('career.currentPeriod'),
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
      period: t('career.resumePeriod'),
      summary: t('career.resumeRole'),
    },
    {
      companyKey: 'career.bankCompany',
      contributions: [
        t('career.pages'),
        t('career.shared'),
        t('career.documents'),
      ],
      period: t('career.bankPeriod'),
      summary: t('career.bankRole'),
    },
  ] as const
}
