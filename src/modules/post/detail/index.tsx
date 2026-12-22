import { PostErrorCode } from '@shared/contracts/posts'
import ArrowLeft from '~icons/lucide/arrow-left'
import PenLine from '~icons/lucide/pen-line'
import { type ReactNode, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { ApiError } from '@/api'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/contexts/auth'
import { useMeQuery } from '@/services/auth/queries'
import { usePostQuery } from '@/services/posts/queries'

import { PostContent } from '../components/post-content'
import { formatPostDate } from '../utils'

const postActionClass = 'inline-flex min-h-10 items-center gap-2 text-sm text-foreground/80 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-muted-foreground'

export default function PostDetail() {
  const { i18n, t } = useTranslation()
  const locale = i18n.language
  const { slug = '' } = useParams<{ slug: string }>()
  const postQuery = usePostQuery(slug)
  const { status, user } = useAuth()
  // TODO: 建议封装位 useMe 并提供 isOwner、isAdmin
  const me = useMeQuery({ enabled: status === 'authenticated' })
  const post = postQuery.data

  // Synchronize document information
  useEffect(() => {
    if (!post) return

    document.title = `${post.title} | CHANYUXI`
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute('content', post.description ?? post.title)
  }, [post, locale])

  const { isError, isPending } = postQuery
  const canEdit = post && !isError && status === 'authenticated'
    && (user?.id === post.author.id
      || me.data?.profile.role === 'admin'
      || me.data?.profile.role === 'owner')
  let content: ReactNode

  if (isPending) {
    content = <PostDetailLoading />
  }
  else if (isError || !post) {
    const isMissing = postQuery.error instanceof ApiError
      && postQuery.error.code === PostErrorCode.NotFound

    content = (
      <div className="border-t border-hairline pt-6">
        <h1 className="font-serif text-3xl leading-tight tracking-section text-ink sm:text-4xl dark:text-stone-50">
          {isMissing ? t('posts.notFound') : t('posts.loadFailed')}
        </h1>
        <p className="mt-3 text-foreground">
          {isMissing
            ? t('posts.missing')
            : t('common.connection')}
        </p>
        {!isMissing && (
          <Button className="mt-5" onClick={() => postQuery.refetch()} variant="outline">
            {t('common.retry')}
          </Button>
        )}
      </div>
    )
  }
  else {
    const date = post.publishedAt ?? post.createdAt

    content = (
      <>
        <header className="border-b border-hairline pb-6 wrap-anywhere sm:pb-8">
          <h1 className="font-serif text-3xl leading-tight tracking-section text-balance text-ink sm:text-5xl dark:text-stone-50">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-4 text-base leading-7 text-foreground sm:text-lg">
              {post.description}
            </p>
          )}
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-foreground/80">
            <span className="font-medium text-foreground">{post.author.displayName?.trim() || t('posts.member')}</span>
            <time className="tabular-nums" dateTime={date}>{formatPostDate(date, locale)}</time>
          </p>
          {post.tags.length > 0 && (
            <p className="mt-2 text-sm text-foreground/80">{post.tags.join(' · ')}</p>
          )}
        </header>

        <PostContent className="mt-7 sm:mt-8" content={post.content} />
      </>
    )
  }

  return (
    <section className="min-h-page section-spacing">
      <div className="base-container">
        <div className="max-w-[70ch] min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 sm:mb-5">
            <Link className={postActionClass} to="/post">
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t('posts.all')}
            </Link>
            {canEdit && (
              <Link className={postActionClass} to={`/post/editor/${post.id}`}>
                <PenLine aria-hidden="true" className="size-4" />
                {t('posts.edit')}
              </Link>
            )}
          </div>
          {content}
        </div>
      </div>
    </section>
  )
}

function PostDetailLoading() {
  const { t } = useTranslation()
  return (
    <>
      <p className="sr-only" role="status">{t('posts.postLoading')}</p>
      <div aria-hidden="true">
        <div className="border-b border-hairline pb-6 sm:pb-8">
          <Skeleton className="h-9 w-3/4 sm:h-12" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-3/4" />
          <Skeleton className="mt-5 h-4 w-48" />
        </div>
        <div className="mt-7 space-y-4 sm:mt-8">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    </>
  )
}
