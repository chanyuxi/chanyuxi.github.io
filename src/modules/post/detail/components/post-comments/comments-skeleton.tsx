import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'

export function CommentsSkeleton() {
  const { t } = useTranslation()

  return (
    <>
      <p
        className="sr-only"
        role="status"
      >
        {t('common.loadingMore')}
      </p>
      <div
        aria-hidden="true"
        className="mt-6 space-y-5"
      >
        {Array.from({ length: 2 }, (_, index) => (
          <div
            className="flex gap-3"
            key={index}
          >
            <Skeleton className="size-6 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
