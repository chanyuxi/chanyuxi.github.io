import type { BoostPreview } from '@chanyuxi/blog-contracts/interactions'

import Heart from '~icons/lucide/heart'
import MessageCircle from '~icons/lucide/message-circle'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth'
import { usePostLikeQuery, useSetPostLikeMutation } from '@/services/interactions'

import { Boosts } from './boosts'
import { CommentComposerTrigger } from './post-comments/comment-composer-sheet'
import { PostSignInLink } from './post-sign-in-link'

interface PostActionsProps {
  commentCount: number
  likeCount: number
  postId: string
  preview: BoostPreview
}

export function PostActions({ commentCount, likeCount, postId, preview }: PostActionsProps) {
  const { t } = useTranslation()
  const { status } = useAuth()

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
      <LikeButton
        likeCount={likeCount}
        postId={postId}
      />
      <Boosts
        postId={postId}
        preview={preview}
      />

      <div className="flex items-center">
        {status === 'authenticated' && (
          <CommentComposerTrigger
            aria-label={t('comments.submit')}
            render={(
              <Button
                shape="full"
                size="icon-sm"
                variant="muted"
              />
            )}
            title={t('comments.submit')}
          >
            <MessageCircle aria-hidden="true" />
          </CommentComposerTrigger>
        )}
        <a
          className="inline-flex h-8 items-center gap-1.5 rounded-sm px-1 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground"
          href="#comments"
        >
          {status !== 'authenticated' && (
            <MessageCircle
              aria-hidden="true"
              className="size-3.5"
            />
          )}
          {t('comments.count', { count: commentCount })}
        </a>
      </div>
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
  const label = t(liked ? 'postLike.liked' : 'postLike.like')

  if (status === 'loading') return null

  if (status === 'anonymous') {
    return (
      <Button
        aria-label={`${label}, ${count}`}
        render={<PostSignInLink />}
        shape="full"
        size="icon-sm"
        title={label}
        variant="muted"
      >
        <Heart aria-hidden="true" />
      </Button>
    )
  }

  return (
    <Button
      aria-label={`${label}, ${count}`}
      aria-pressed={liked}
      disabled={likeQuery.isPending}
      loading={likeMutation.isPending}
      onClick={() => likeMutation.mutate({ liked: !liked })}
      shape="full"
      size="icon-sm"
      title={label}
      type="button"
      variant="muted"
    >
      {!likeMutation.isPending && (
        <Heart
          aria-hidden="true"
          className={liked ? 'fill-current' : undefined}
        />
      )}
    </Button>
  )
}
