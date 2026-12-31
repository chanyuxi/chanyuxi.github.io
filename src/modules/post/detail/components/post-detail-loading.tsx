import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'

export function PostDetailLoading() {
  const { t } = useTranslation()

  return (
    <>
      <p
        className="sr-only"
        role="status"
      >
        {t('posts.postLoading')}
      </p>
      <div aria-hidden="true">
        <div className="space-y-3">
          <Skeleton className="h-9 w-3/4 sm:h-12" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-3/4" />
          <Skeleton className="mt-5 h-4 w-48" />
        </div>
        <div className="mt-8 space-y-4 sm:mt-10">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    </>
  )
}
