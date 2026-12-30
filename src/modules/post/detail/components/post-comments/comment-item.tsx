import type { Comment } from '@chanyuxi/blog-contracts/interactions'

import ChevronDown from '~icons/lucide/chevron-down'
import ChevronUp from '~icons/lucide/chevron-up'
import Reply from '~icons/lucide/reply'
import Trash2 from '~icons/lucide/trash-2'
import { useTranslation } from 'react-i18next'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

import { formatPostDate, getAuthorName } from '../../../utils'

const actionClass = 'inline-flex min-h-7 cursor-pointer items-center gap-1 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground dark:hover:text-stone-50'

interface CommentActionsProps {
  onDelete?: () => void
  onReply?: () => void
  replies?: {
    collapsed: boolean
    count: number
    id: string
    onToggle: () => void
  }
}

interface CommentItemProps extends CommentActionsProps {
  comment: Comment
}

export function CommentItem({ comment, ...actions }: CommentItemProps) {
  const { i18n, t } = useTranslation()
  const name = getAuthorName(comment.author, t('posts.member'))

  return (
    <article className="flex gap-3">
      <Avatar
        aria-hidden="true"
        className="mt-0.5"
        size="sm"
      >
        {comment.author.avatarUrl && (
          <AvatarImage
            alt=""
            src={comment.author.avatarUrl}
          />
        )}
        <AvatarFallback className="text-xs font-medium text-secondary-foreground">
          {name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 wrap-anywhere">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-medium text-ink dark:text-stone-50">{name}</span>
          <time
            className="text-xs text-muted-foreground tabular-nums"
            dateTime={comment.createdAt}
          >
            {formatPostDate(comment.createdAt, i18n.language)}
          </time>
        </div>
        <p className="mt-1 text-sm leading-6 whitespace-pre-line text-foreground">{comment.body}</p>
        <CommentActions {...actions} />
      </div>
    </article>
  )
}

function CommentActions({ onDelete, onReply, replies }: CommentActionsProps) {
  const { t } = useTranslation()
  const hasReplies = replies && replies.count > 0

  if (!onReply && !onDelete && !hasReplies) return null

  const Chevron = replies?.collapsed ? ChevronDown : ChevronUp

  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
      {onReply && (
        <button
          className={actionClass}
          onClick={onReply}
          type="button"
        >
          <Reply
            aria-hidden="true"
            className="size-3.5"
          />
          {t('comments.reply')}
        </button>
      )}
      {hasReplies && (
        <button
          aria-controls={replies.id}
          aria-expanded={!replies.collapsed}
          className={actionClass}
          onClick={replies.onToggle}
          type="button"
        >
          <Chevron
            aria-hidden="true"
            className="size-3.5"
          />
          {replies.collapsed
            ? t('comments.expandReplies', { count: replies.count })
            : t('comments.collapseReplies')}
        </button>
      )}
      {onDelete && (
        <button
          className={`${actionClass} hover:text-destructive dark:hover:text-destructive`}
          onClick={onDelete}
          type="button"
        >
          <Trash2
            aria-hidden="true"
            className="size-3.5"
          />
          {t('comments.delete')}
        </button>
      )}
    </div>
  )
}
