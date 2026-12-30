import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { PostArchiveSkeleton } from '@/modules/post/components/post-archive'

export function LoadingState() {
  const { t } = useTranslation()

  return (
    <>
      <p
        className="sr-only"
        role="status"
      >
        {t('profile.loading')}
      </p>
      <div aria-hidden="true">
        <div className="flex items-start justify-between gap-4 sm:gap-6">
          <div className="min-w-0 flex-1">
            <Skeleton className="h-11 w-48 max-w-full sm:h-15" />
            <Skeleton className="mt-1 h-5 w-56 max-w-full" />
            <Skeleton className="mt-4 h-7 w-72 max-w-full" />
          </div>
          <Skeleton className="mt-1 size-10 shrink-0 rounded-full sm:mt-2" />
        </div>
        <div className="mt-8 flex h-11 items-center gap-6 sm:mt-10">
          <Skeleton className="h-4 w-9" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-18" />
        </div>
        <PostArchiveSkeleton
          count={2}
          showStatus
        />
      </div>
    </>
  )
}
