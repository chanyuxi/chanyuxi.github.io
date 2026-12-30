import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

interface ErrorStateProps {
  isFetching: boolean
  onRetry: () => void
}

export function ErrorState({ isFetching, onRetry }: ErrorStateProps) {
  const { t } = useTranslation()

  return (
    <div className="pt-6">
      <h1 className="font-serif text-3xl leading-tight tracking-section text-ink sm:text-4xl dark:text-stone-50">
        {t('profile.loadError')}
      </h1>
      <p className="mt-3 text-foreground">{t('common.connection')}</p>
      <Button
        className="mt-5"
        loading={isFetching}
        onClick={onRetry}
        variant="outline"
      >
        {t('common.retry')}
      </Button>
    </div>
  )
}
