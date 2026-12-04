import { useEffect, useMemo, useState } from 'react'

import { Card, CardContent, CardHeader } from '@/components/ui/card'

import { getDocumentStats } from '../lib/document-stats'

interface EditorStatsProps {
  className?: string
  contentMd: string
}

const numberFormat = new Intl.NumberFormat('en')

export function EditorStats({ className, contentMd }: EditorStatsProps) {
  const [snapshot, setSnapshot] = useState(contentMd)
  const stats = useMemo(() => getDocumentStats(snapshot), [snapshot])

  useEffect(() => {
    const timer = window.setTimeout(() => setSnapshot(contentMd), 300)

    return () => window.clearTimeout(timer)
  }, [contentMd])

  const metrics = [
    { label: 'Words', value: numberFormat.format(stats.words) },
    { label: 'Characters', value: numberFormat.format(stats.characters) },
    { label: 'Images', value: numberFormat.format(stats.images) },
    { label: 'Reading time', value: `${numberFormat.format(stats.readingMinutes)} min` },
  ]

  return (
    <aside aria-label="Writing statistics" className={className}>
      <Card>
        <CardHeader>
          <h2 className="text-base font-medium text-ink dark:text-stone-50">Writing stats</h2>
        </CardHeader>
        <CardContent>
          <dl className="space-y-4">
            {metrics.map(metric => (
              <div className="flex items-baseline justify-between gap-4" key={metric.label}>
                <dt className="text-sm text-foreground/80">{metric.label}</dt>
                <dd className="font-medium text-ink tabular-nums dark:text-stone-50">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 border-t border-hairline pt-4 text-xs leading-5 text-foreground/80">
            Estimated from body text at 200 words per minute
          </p>
        </CardContent>
      </Card>
    </aside>
  )
}
