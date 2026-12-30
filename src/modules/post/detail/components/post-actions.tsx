import Heart from '~icons/lucide/heart'
import MessageCircle from '~icons/lucide/message-circle'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth'
import { cn } from '@/libs/utils'
import { usePostLikeQuery, useSetPostLikeMutation } from '@/services/interactions'

import { PostSignInLink } from './post-sign-in-link'

interface PostActionsProps {
  commentCount: number
  likeCount: number
  postId: string
}

export function PostActions({ commentCount, likeCount, postId }: PostActionsProps) {
  const { t } = useTranslation()

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
      <LikeButton
        likeCount={likeCount}
        postId={postId}
      />
      <a
        className="inline-flex h-8 items-center gap-1.5 rounded-sm px-1 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground dark:hover:text-stone-50"
        href="#comments"
      >
        <MessageCircle
          aria-hidden="true"
          className="size-3.5"
        />
        {t('comments.count', { count: commentCount })}
      </a>
    </div>
  )
}

function LikeButton({ likeCount, postId }: Pick<PostActionsProps, 'likeCount' | 'postId'>) {
  const { t } = useTranslation()
  const { status } = useAuth()
  const likeQuery = usePostLikeQuery(postId, status === 'authenticated')
  const likeMutation = useSetPostLikeMutation(postId)
  const count = likeQuery.data?.likeCount ?? likeCount
  const liked = likeQuery.data?.liked === true

  if (status === 'loading') return null

  if (status === 'anonymous') {
    return (
      <Button
        render={<PostSignInLink />}
        shape="full"
        size="sm"
        variant="outline"
      >
        <Heart
          aria-hidden="true"
          className="size-3.5"
        />
        {t('postLike.like')}
        <span className="tabular-nums">{count}</span>
      </Button>
    )
  }

  return (
    <Button
      aria-pressed={liked}
      disabled={likeQuery.isPending}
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
}
