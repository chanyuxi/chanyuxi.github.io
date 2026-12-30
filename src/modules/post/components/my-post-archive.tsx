import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { InfiniteScrollTrigger } from '@/components/common/infinite-scroll-trigger'
import { Button, buttonVariants } from '@/components/ui/button'
import { useMyPostsInfiniteQuery } from '@/services/posts/queries'

import { PostArchive, PostArchiveSkeleton } from './post-archive'

export function MyPostArchive({
  showWriteAction = false,
  truncateDescriptions = false,
}: {
  showWriteAction?: boolean
  truncateDescriptions?: boolean
}) {
  const { t } = useTranslation()
  const posts = useMyPostsInfiniteQuery()
  const items = posts.data?.pages.flatMap(page => page.items) ?? []

  if (posts.isPending) {
    return (
      <>
        <p
          className="sr-only"
          role="status"
        >
          {t('posts.mineLoading')}
        </p>
        <PostArchiveSkeleton
          count={2}
          showStatus
        />
      </>
    )
  }

  if (items.length === 0) {
    return (
      <div className="space-y-4 py-6">
        <div role="status">
          <h2 className="font-serif text-xl text-ink dark:text-stone-50">
            {posts.isError ? t('posts.mineFailed') : t('posts.emptyTitle')}
          </h2>
          <p className="mt-2 text-sm text-foreground/80">
            {posts.isError ? t('common.connection') : t('posts.hint')}
          </p>
        </div>
        {posts.isError
          ? (
              <Button
                loading={posts.isFetching}
                onClick={() => posts.refetch()}
                size="sm"
                variant="outline"
              >
                {t('common.retry')}
              </Button>
            )
          : showWriteAction && (
            <Link
              className={buttonVariants({ size: 'sm', variant: 'outline' })}
              to="/post/editor"
            >
              {t('posts.first')}
            </Link>
          )}
      </div>
    )
  }

  return (
    <>
      <PostArchive
        posts={items}
        showStatus
        truncateDescriptions={truncateDescriptions}
      />
      <InfiniteScrollTrigger
        errorMessage={t('posts.moreFailed')}
        hasNextPage={Boolean(posts.hasNextPage)}
        isError={posts.isFetchNextPageError}
        isFetching={posts.isFetchingNextPage}
        onLoadMore={() => {
          void posts.fetchNextPage()
        }}
      />
    </>
  )
}
