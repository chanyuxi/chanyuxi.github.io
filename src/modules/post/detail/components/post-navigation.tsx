import type { PostSummary } from '@chanyuxi/blog-contracts/posts'

import ArrowLeft from '~icons/lucide/arrow-left'
import PenLine from '~icons/lucide/pen-line'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { usePostPermissions } from '../use-post-permissions'

const linkClass = 'inline-flex min-h-10 items-center gap-2 text-sm text-foreground/80 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-muted-foreground'

export function PostNavigation({ post }: { post?: PostSummary }) {
  const { t } = useTranslation()
  const { canManage } = usePostPermissions()

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 sm:mb-5">
      <Link
        className={linkClass}
        to="/post"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4"
        />
        {t('posts.all')}
      </Link>
      {post && canManage(post.author) && (
        <Link
          className={linkClass}
          to={`/post/editor/${post.id}`}
        >
          <PenLine
            aria-hidden="true"
            className="size-4"
          />
          {t('posts.edit')}
        </Link>
      )}
    </div>
  )
}
