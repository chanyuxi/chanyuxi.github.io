import type { Comment, CommentThread } from '@chanyuxi/blog-contracts/interactions'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { InfiniteScrollTrigger } from '@/components/common/infinite-scroll-trigger'
import { Button } from '@/components/ui/button'
import { useCommentsInfiniteQuery } from '@/services/interactions'

import { usePostPermissions } from '../../use-post-permissions'

import { CommentComposer } from './comment-composer'
import { CommentThreadItem } from './comment-thread-item'
import { CommentsSkeleton } from './comments-skeleton'
import { DeleteCommentDialog, type DeleteCommentTarget } from './delete-comment-dialog'

export function CommentList({ postId }: { postId: string }) {
  const { t } = useTranslation()
  const comments = useCommentsInfiniteQuery(postId)
  const threads = comments.data?.pages.flatMap(page => page.items) ?? []

  if (comments.isPending) return <CommentsSkeleton />

  if (threads.length === 0 && comments.isError) {
    return (
      <div className="mt-6">
        <p
          className="text-sm text-foreground"
          role="status"
        >
          {t('comments.loadFailed')}
        </p>
        <Button
          className="mt-3"
          loading={comments.isFetching}
          onClick={() => comments.refetch()}
          size="sm"
          variant="outline"
        >
          {t('common.retry')}
        </Button>
      </div>
    )
  }

  if (threads.length === 0) {
    return <p className="mt-6 text-sm text-foreground">{t('comments.empty')}</p>
  }

  return (
    <>
      <CommentThreads
        postId={postId}
        threads={threads}
      />
      <InfiniteScrollTrigger
        errorMessage={t('comments.moreFailed')}
        hasNextPage={comments.hasNextPage}
        isError={comments.isFetchNextPageError}
        isFetching={comments.isFetchingNextPage}
        onLoadMore={() => {
          void comments.fetchNextPage()
        }}
      />
    </>
  )
}

function CommentThreads({ postId, threads }: { postId: string, threads: CommentThread[] }) {
  const { canManage, canReply } = usePostPermissions()
  const [replyId, setReplyId] = useState<null | string>(null)
  const [deleteTarget, setDeleteTarget] = useState<DeleteCommentTarget | null>(null)

  function getDeleteHandler(comment: Comment, removedCount = 1) {
    if (!canManage(comment.author)) return undefined

    return () => setDeleteTarget({ commentId: comment.id, removedCount })
  }

  return (
    <>
      <ol className="mt-6 space-y-6">
        {threads.map(thread => (
          <CommentThreadItem
            getDeleteHandler={getDeleteHandler}
            key={thread.id}
            onReply={canReply ? () => setReplyId(thread.id) : undefined}
            thread={thread}
          >
            {canReply && replyId === thread.id && (
              <CommentComposer
                onClose={() => setReplyId(null)}
                postId={postId}
                replyTo={thread}
              />
            )}
          </CommentThreadItem>
        ))}
      </ol>
      <DeleteCommentDialog
        onClose={() => setDeleteTarget(null)}
        postId={postId}
        target={deleteTarget}
      />
    </>
  )
}
