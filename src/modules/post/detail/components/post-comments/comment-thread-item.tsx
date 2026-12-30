import type { Comment, CommentThread } from '@chanyuxi/blog-contracts/interactions'
import type { ReactNode } from 'react'

import { useId, useState } from 'react'

import { CommentItem } from './comment-item'

interface CommentThreadItemProps {
  children?: ReactNode
  getDeleteHandler: (comment: Comment, removedCount?: number) => (() => void) | undefined
  onReply?: () => void
  thread: CommentThread
}

export function CommentThreadItem({ children, getDeleteHandler, onReply, thread }: CommentThreadItemProps) {
  const repliesId = useId()
  const [collapsed, setCollapsed] = useState(false)
  const { replies } = thread

  function startReply() {
    setCollapsed(false)
    onReply?.()
  }

  return (
    <li>
      <CommentItem
        comment={thread}
        onDelete={getDeleteHandler(thread, 1 + replies.length)}
        onReply={onReply ? startReply : undefined}
        replies={{
          collapsed,
          count: replies.length,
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
                comment={reply}
                onDelete={getDeleteHandler(reply)}
              />
            </li>
          ))}
        </ol>
      )}
      {children && (
        <div
          className="mt-3"
          hidden={collapsed}
        >
          {children}
        </div>
      )}
    </li>
  )
}
