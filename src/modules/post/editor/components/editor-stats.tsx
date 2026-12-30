import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Card, CardContent, CardHeader } from '@/components/ui/card'

import { getDocumentStats } from '../lib/document-stats'

interface EditorStatsProps {
  className?: string
  contentMd: string
}

export function EditorStats({ className, contentMd }: EditorStatsProps) {
  const { i18n, t } = useTranslation()
  const locale = i18n.language
  const [snapshot, setSnapshot] = useState(contentMd)
  const stats = useMemo(() => getDocumentStats(snapshot), [snapshot])

  useEffect(() => {
    const timer = window.setTimeout(() => setSnapshot(contentMd), 300)

    return () => window.clearTimeout(timer)
  }, [contentMd])

  const numberFormat = new Intl.NumberFormat(locale)
  const metrics = [
    { label: t('stats.words'), value: numberFormat.format(stats.words) },
    { label: t('stats.characters'), value: numberFormat.format(stats.characters) },
    { label: t('stats.images'), value: numberFormat.format(stats.images) },
    { label: t('stats.readingTime'), value: t('stats.minutes', { value: numberFormat.format(stats.readingMinutes) }) },
  ]

  return (
    <aside
      aria-label={t('stats.label')}
      className={className}
    >
      <Card>
        <CardHeader>
          <h2 className="text-base font-medium text-ink dark:text-stone-50">{t('stats.title')}</h2>
        </CardHeader>
        <CardContent>
          <dl className="space-y-4">
            {metrics.map(metric => (
              <div
                className="flex items-baseline justify-between gap-4"
                key={metric.label}
              >
                <dt className="text-sm text-foreground/80">{metric.label}</dt>
                <dd className="font-medium text-ink tabular-nums dark:text-stone-50">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 pt-4 text-xs leading-5 text-foreground/80">
            {t('stats.hint')}
          </p>
        </CardContent>
      </Card>
    </aside>
  )
}
