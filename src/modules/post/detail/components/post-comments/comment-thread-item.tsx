import type { Comment, CommentThread } from '@chanyuxi/blog-contracts/interactions'

import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useRepliesQuery } from '@/services/interactions/queries'

import { Boosts } from '../boosts'

import { CommentItem } from './comment-item'

interface CommentThreadItemProps {
  canReply: boolean
  getDeleteHandler: (comment: Comment, removedCount?: number) => (() => void) | undefined
  postId: string
  thread: CommentThread
}

export function CommentThreadItem({ canReply, getDeleteHandler, postId, thread }: CommentThreadItemProps) {
  const repliesId = useId()
  const [collapsed, setCollapsed] = useState(false)
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const pages = useRepliesQuery(postId, thread.id, thread.repliesNextCursor, expanded)
  const replies = [...thread.replies, ...pages.data?.pages.flatMap(page => page.items) ?? []]

  return (
    <li>
      <CommentItem
        boosts={(
          <Boosts
            commentId={thread.id}
            postId={postId}
            preview={thread}
            viewerBoost={thread.viewerBoost}
          />
        )}
        canReply={canReply}
        comment={thread}
        onDelete={getDeleteHandler(thread, 1 + thread.replyCount)}
        onReply={() => setCollapsed(false)}
        postId={postId}
        replies={{
          collapsed,
          count: thread.replyCount,
          id: repliesId,
          onToggle: () => setCollapsed(value => !value),
        }}
      />
      {replies.length > 0 && (
        <ol
          className="-mx-3 mt-3 space-y-4 rounded-sm bg-secondary p-3 sm:-mx-4 sm:px-4"
          hidden={collapsed}
          id={repliesId}
        >
          {replies.map(reply => (
            <li key={reply.id}>
              <CommentItem
                canReply={canReply}
                comment={reply}
                onDelete={getDeleteHandler(reply)}
                postId={postId}
              />
            </li>
          ))}
          {thread.repliesNextCursor && (!pages.data || pages.hasNextPage) && (
            <li>
              <Button
                loading={pages.isFetching}
                onClick={() => {
                  if (!expanded) setExpanded(true)
                  else if (pages.data) void pages.fetchNextPage()
                  else void pages.refetch()
                }}
                size="sm"
                variant="ghost"
              >
                {pages.isError ? t('common.retry') : t('comments.moreReplies')}
              </Button>
            </li>
          )}
        </ol>
      )}
    </li>
  )
}
