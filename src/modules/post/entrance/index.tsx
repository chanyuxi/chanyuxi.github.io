import { MAX_POST_SEARCH_LENGTH } from '@chanyuxi/blog-contracts/posts'
import Search from '~icons/lucide/search'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { InfiniteScrollTrigger } from '@/components/common/infinite-scroll-trigger'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { usePostsInfiniteQuery } from '@/services/posts/queries'

import { PostArchive, PostArchiveSkeleton } from '../components/post-archive'

export default function PostEntrance() {
  const { t } = useTranslation()
  // Decision record: the public feed stays ordered by publish date (the
  // server default). Ranking or recommendation work is out of scope until
  // the list outgrows pagination.
  const [search, setSearch] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const normalizedSearch = search.trim().toLowerCase()
  const posts = usePostsInfiniteQuery(searchQuery)
  const items = posts.data?.pages.flatMap(page => page.items) ?? []
  const isDebouncing = normalizedSearch !== searchQuery
  const isWaiting = isDebouncing || posts.isPending
  const showListMessage = !isWaiting && items.length === 0
  let message = ''

  if (isWaiting) {
    message = normalizedSearch ? t('posts.searching') : t('posts.loading')
  }
  else if (showListMessage) {
    message = posts.isError
      ? t('posts.failed')
      : searchQuery ? t('posts.none') : t('posts.empty')
  }
  else if (searchQuery) {
    message = t(posts.hasNextPage ? 'posts.loaded' : 'posts.found', { count: items.length })
  }

  useEffect(() => {
    if (!isDebouncing) return

    const timer = window.setTimeout(() => {
      setSearchQuery(normalizedSearch)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [isDebouncing, normalizedSearch])

  function clearSearch() {
    setSearch('')
    setSearchQuery('')
    searchInput.current?.focus()
  }

  return (
    <section className="min-h-page section-spacing">
      <div className="base-container">
        <div className="min-w-0">
          <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <h1 className="font-serif text-4xl leading-tight tracking-section text-ink sm:text-5xl dark:text-stone-50">
              {t('posts.title')}
            </h1>

            <div
              aria-label={t('posts.title')}
              className="relative sm:w-68"
              role="search"
            >
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={t('posts.search')}
                autoComplete="off"
                maxLength={MAX_POST_SEARCH_LENGTH}
                onChange={event => setSearch(event.target.value)}
                placeholder={t('posts.search')}
                ref={searchInput}
                type="search"
                value={search}
                variant="search"
              />
              {search && (
                <Button
                  aria-label={t('posts.clearSearch')}
                  className="absolute inset-y-0 right-1.5 my-auto"
                  onClick={clearSearch}
                  shape="compact"
                  size="sm"
                  variant="ghost"
                >
                  {t('posts.clear')}
                </Button>
              )}
            </div>
          </header>

          <p
            className={showListMessage ? 'pt-6 text-sm text-foreground' : 'sr-only'}
            role="status"
          >
            {message}
          </p>

          {showListMessage && posts.isError && (
            <Button
              className="mt-4"
              onClick={() => posts.refetch()}
              variant="outline"
            >
              {t('common.retry')}
            </Button>
          )}

          {isWaiting && items.length === 0 && <PostArchiveSkeleton />}

          {items.length > 0 && (
            <>
              <PostArchive posts={items} />
              {!isDebouncing && (
                <InfiniteScrollTrigger
                  errorMessage={t('posts.moreFailed')}
                  hasNextPage={Boolean(posts.hasNextPage)}
                  isError={posts.isFetchNextPageError}
                  isFetching={posts.isFetchingNextPage}
                  onLoadMore={() => {
                    void posts.fetchNextPage()
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
