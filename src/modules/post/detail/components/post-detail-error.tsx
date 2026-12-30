import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { useTranslation } from 'react-i18next'

import { ApiError } from '@/api'
import { Button } from '@/components/ui/button'

interface PostDetailErrorProps {
  error: unknown
  onRetry: () => void
}

export function PostDetailError({ error, onRetry }: PostDetailErrorProps) {
  const { t } = useTranslation()
  const isMissing = error instanceof ApiError
    && (error.code === ApiErrorCode.NotFound || error.code === ApiErrorCode.InvalidRequest)

  return (
    <div className="pt-6">
      <h1 className="font-serif text-3xl leading-tight tracking-section text-ink sm:text-4xl dark:text-stone-50">
        {isMissing ? t('posts.notFound') : t('posts.loadFailed')}
      </h1>
      <p className="mt-3 text-foreground">
        {isMissing ? t('posts.missing') : t('common.connection')}
      </p>
      {!isMissing && (
        <Button
          className="mt-5"
          onClick={onRetry}
          variant="outline"
        >
          {t('common.retry')}
        </Button>
      )}
    </div>
  )
}
