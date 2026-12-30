import type { PostSummary } from '@chanyuxi/blog-contracts/posts'

import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/libs/utils'

import { formatPostDate, getAuthorName } from '../utils'

const rowClass = 'grid -mx-3 gap-y-2 px-3 py-6 sm:py-7 lg:grid-cols-[minmax(0,1fr)_8rem] lg:gap-x-8'

export function PostArchive({
  posts,
  showStatus = false,
  truncateDescriptions = false,
}: {
  posts: PostSummary[]
  showStatus?: boolean
  truncateDescriptions?: boolean
}) {
  return (
    <ul role="list">
      {posts.map(post => (
        <li key={post.id}>
          <PostArchiveItem
            post={post}
            showStatus={showStatus}
            truncateDescription={truncateDescriptions}
          />
        </li>
      ))}
    </ul>
  )
}

export function PostArchiveSkeleton({ count = 3, showStatus = false }: { count?: number, showStatus?: boolean }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div
          className={rowClass}
          key={index}
        >
          <Skeleton className={cn('h-3 w-24 lg:col-start-2 lg:row-start-1 lg:mt-1 lg:justify-self-end', showStatus ? 'row-start-1' : 'row-start-3')} />
          <Skeleton className={cn('h-7 w-2/3 lg:col-start-1 lg:row-start-1', showStatus ? 'row-start-2' : 'row-start-1')} />
          <Skeleton className="h-4 w-full max-w-xl lg:col-start-1" />
          <Skeleton className="h-3 w-28 lg:col-start-1" />
        </div>
      ))}
    </div>
  )
}

function PostArchiveItem({
  post,
  showStatus,
  truncateDescription,
}: {
  post: PostSummary
  showStatus: boolean
  truncateDescription: boolean
}) {
  const { i18n, t } = useTranslation()
  const locale = i18n.language
  const titleId = useId()
  const statusId = `${titleId}-status`
  const isPublished = post.status === 'published'
  const date = post.publishedAt ?? post.createdAt
  const visibleTags = post.tags.slice(0, 3)
  const remainingTags = post.tags.length - visibleTags.length

  return (
    <Link
      aria-describedby={showStatus ? statusId : undefined}
      aria-labelledby={titleId}
      className={cn(
        rowClass,
        'group min-w-0 rounded-sm wrap-anywhere transition-colors duration-300 hover:bg-foreground/5 focus-visible:bg-foreground/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-muted-foreground motion-reduce:transition-none',
      )}
      to={isPublished ? `/post/${post.id}` : `/post/editor/${post.id}`}
    >
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <h2
          className="font-serif text-2xl leading-tight tracking-section text-ink sm:text-3xl dark:text-stone-50"
          id={titleId}
        >
          {post.title}
        </h2>
        {post.description && (
          <p className={cn(
            'mt-2 max-w-[65ch] text-sm leading-6 text-foreground sm:text-base sm:leading-7',
            truncateDescription && 'truncate',
          )}
          >
            {post.description}
          </p>
        )}
      </div>
      <div className={cn(
        'flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-foreground/80 lg:col-start-2 lg:row-start-1 lg:flex-col lg:items-end lg:pt-1 lg:text-right',
        showStatus && 'row-start-1',
      )}
      >
        {showStatus && (
          <span
            className={cn(
              'inline-flex items-center gap-2 font-medium',
              isPublished ? 'text-success' : 'text-warning',
            )}
            id={statusId}
          >
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-current"
            />
            {isPublished ? t('posts.published') : t('posts.draft')}
          </span>
        )}
        <time
          className="tabular-nums"
          dateTime={date}
        >
          {formatPostDate(date, locale)}
        </time>
        {!showStatus && <span>{getAuthorName(post.author, t('posts.member'))}</span>}
      </div>
      {visibleTags.length > 0 && (
        <p className="text-sm text-foreground/80 lg:col-start-1">
          {visibleTags.join(' · ')}
          {remainingTags > 0 && t('posts.moreTags', { count: remainingTags })}
        </p>
      )}
    </Link>
  )
}
