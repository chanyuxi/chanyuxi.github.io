import type { PostSummary } from '@chanyuxi/blog-contracts/posts'

import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'

import { PostTopics } from '../../components/post-topics'
import { formatPostDate, getAuthorName } from '../../utils'

export function PostHeader({ post }: { post: PostSummary }) {
  const { i18n, t } = useTranslation()
  const date = post.publishedAt ?? post.createdAt

  return (
    <>
      <Helmet>
        <title>{`${post.title} | CHANYUXI`}</title>
        <meta
          content={post.description ?? post.title}
          name="description"
        />
      </Helmet>
      <header className="wrap-anywhere">
        <h1 className="font-serif text-3xl leading-tight tracking-section text-balance text-ink sm:text-5xl dark:text-stone-50">
          {post.title}
        </h1>
        {post.description && (
          <p className="mt-3 text-base leading-7 text-foreground sm:text-lg">
            {post.description}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/80">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-medium text-foreground">{getAuthorName(post.author, t('posts.member'))}</span>
            <time
              className="tabular-nums"
              dateTime={date}
            >
              {formatPostDate(date, i18n.language)}
            </time>
          </p>
          <PostTopics post={post} />
        </div>
      </header>
    </>
  )
}
