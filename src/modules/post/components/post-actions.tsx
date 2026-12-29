import Heart from '~icons/lucide/heart'
import MessageCircle from '~icons/lucide/message-circle'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth'
import { cn } from '@/libs/utils'
import { usePostLikeQuery, useSetPostLikeMutation } from '@/services/interactions'

interface PostActionsProps {
  commentCount: number
  likeCount: number
  postId: string
}

export function PostActions({ commentCount, likeCount, postId }: PostActionsProps) {
  const { t } = useTranslation()
  const location = useLocation()
  const { status } = useAuth()
  const authenticated = status === 'authenticated'
  const likeQuery = usePostLikeQuery(postId, authenticated)
  const likeMutation = useSetPostLikeMutation(postId)
  const liked = authenticated && likeQuery.data?.liked === true
  const count = likeQuery.data?.likeCount ?? likeCount
  const likePending = authenticated && likeQuery.isPending
  const loginState = {
    from: {
      hash: location.hash,
      pathname: location.pathname,
      search: location.search,
    },
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
      {authenticated
        ? (
            <Button
              aria-pressed={liked}
              className="gap-1.5"
              disabled={likePending || likeMutation.isPending}
              loading={likeMutation.isPending}
              onClick={() => likeMutation.mutate({ liked: !liked })}
              shape="full"
              size="sm"
              type="button"
              variant="outline"
            >
              {!likeMutation.isPending && (
                <Heart
                  aria-hidden="true"
                  className={cn('size-3.5', liked && 'fill-current')}
                />
              )}
              {liked ? t('postLike.liked') : t('postLike.like')}
              <span className="tabular-nums">{count}</span>
            </Button>
          )
        : status === 'anonymous' && (
          <Button
            className="gap-1.5"
            render={<Link state={loginState} to="/auth" />}
            shape="full"
            size="sm"
            variant="outline"
          >
            <Heart aria-hidden="true" className="size-3.5" />
            {t('postLike.like')}
            <span className="tabular-nums">{count}</span>
          </Button>
        )}

      <a
        className="inline-flex h-8 items-center gap-1.5 rounded-sm px-1 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground dark:hover:text-stone-50"
        href="#comments"
      >
        <MessageCircle aria-hidden="true" className="size-3.5" />
        {t('comments.count', { count: commentCount })}
      </a>
    </div>
  )
}
