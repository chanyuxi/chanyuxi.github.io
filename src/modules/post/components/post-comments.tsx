import type { Comment, CommentThread } from '@chanyuxi/blog-contracts/interactions'
import type { PostAuthor } from '@chanyuxi/blog-contracts/posts'
import type { ReactNode } from 'react'

import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { MAX_COMMENT_BODY_LENGTH } from '@chanyuxi/blog-contracts/interactions'
import ChevronDown from '~icons/lucide/chevron-down'
import ChevronUp from '~icons/lucide/chevron-up'
import Reply from '~icons/lucide/reply'
import Trash2 from '~icons/lucide/trash-2'
import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'

import { ApiError } from '@/api'
import { ErrorMessage } from '@/components/common/error-message'
import { InfiniteScrollTrigger } from '@/components/common/infinite-scroll-trigger'
import { Alert } from '@/components/ui/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/contexts/auth'
import { toast } from '@/libs/toast'
import {
  useCommentsInfiniteQuery,
  useCreateCommentMutation,
  useDeleteCommentMutation,
} from '@/services/interactions'
import { useMe } from '@/services/me/queries'

import { formatPostDate } from '../utils'

interface PostCommentsProps {
  commentCount: number
  postId: string
}

export function PostComments({ commentCount, postId }: PostCommentsProps) {
  const { t } = useTranslation()
  const { status, user } = useAuth()
  const me = useMe()
  const location = useLocation()
  const comments = useCommentsInfiniteQuery(postId)
  const createMutation = useCreateCommentMutation(postId)
  const deleteMutation = useDeleteCommentMutation(postId)
  const [body, setBody] = useState('')
  const [createError, setCreateError] = useState<null | string>(null)
  const [replyTarget, setReplyTarget] = useState<null | string>(null)
  const [replyBody, setReplyBody] = useState('')
  const [replyError, setReplyError] = useState<null | string>(null)
  const [pendingDelete, setPendingDelete] = useState<{
    commentId: string
    removedCount: number
  } | null>(null)

  const items = comments.data?.pages.flatMap(page => page.items) ?? []
  const authenticated = status === 'authenticated'
  const loginState = {
    from: {
      hash: location.hash,
      pathname: location.pathname,
      search: location.search,
    },
  }

  function canDeleteComment(comment: Comment) {
    return authenticated
      && (comment.author.id === user?.id || me.isAdmin || me.isOwner)
  }

  function submitComment() {
    const text = body.trim()
    if (!text) return

    setCreateError(null)
    createMutation.mutate({ body: text }, {
      onError: error => setCreateError(resolveCommentError(error, 'comments.createFailed')),
      onSuccess: () => setBody(''),
    })
  }

  function submitReply() {
    const parentId = replyTarget
    const text = replyBody.trim()
    if (!parentId || !text) return

    setReplyError(null)
    createMutation.mutate({ body: text, parentId }, {
      onError: error => setReplyError(resolveCommentError(error, 'comments.createFailed')),
      onSuccess: () => {
        setReplyBody('')
        setReplyTarget(null)
      },
    })
  }

  function confirmDelete() {
    const target = pendingDelete
    if (!target) return

    deleteMutation.mutate(target, {
      onError: () => {
        setPendingDelete(null)
        toast('comments.deleteFailed', { immediately: true })
      },
      onSuccess: () => setPendingDelete(null),
    })
  }

  return (
    <section
      aria-labelledby="post-comments-heading"
      className="mt-10 scroll-mt-24 border-t border-hairline pt-8"
      id="comments"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2
          className="font-serif text-2xl leading-tight tracking-section text-ink dark:text-stone-50"
          id="post-comments-heading"
        >
          {t('comments.title')}
        </h2>
        <span className="text-sm text-muted-foreground tabular-nums">
          {t('comments.count', { count: commentCount })}
        </span>
      </div>

      {authenticated
        ? (
            <div className="mt-5">
              <CommentComposer
                busy={createMutation.isPending}
                error={createError}
                onChange={setBody}
                onSubmit={submitComment}
                placeholder={t('comments.placeholder')}
                submitLabel={t('comments.submit')}
                value={body}
              />
            </div>
          )
        : status === 'anonymous' && (
          <p className="mt-5 rounded-sm border border-hairline bg-card px-4 py-3 text-sm leading-6 text-foreground">
            {t('comments.signInPrompt')}
            {' '}
            <Link
              className="font-medium text-ink underline underline-offset-4 hover:text-foreground dark:text-stone-50"
              state={loginState}
              to="/auth"
            >
              {t('comments.signIn')}
            </Link>
          </p>
        )}

      {comments.isPending && <CommentsSkeleton />}

      {!comments.isPending && comments.isError && items.length === 0 && (
        <div className="mt-6">
          <p className="text-sm text-foreground" role="status">{t('comments.loadFailed')}</p>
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
      )}

      {!comments.isPending && !comments.isError && items.length === 0 && (
        <p className="mt-6 text-sm text-foreground">{t('comments.empty')}</p>
      )}

      {items.length > 0 && (
        <>
          <ol className="mt-6 space-y-6">
            {items.map(thread => (
              <CommentThreadItem
                canDelete={canDeleteComment}
                key={thread.id}
                onDelete={(comment, removedCount) =>
                  setPendingDelete({ commentId: comment.id, removedCount })}
                onReply={authenticated
                  ? () => {
                      setReplyTarget(thread.id)
                      setReplyBody('')
                      setReplyError(null)
                    }
                  : undefined}
                replyComposer={replyTarget === thread.id
                  ? (
                      <CommentComposer
                        autoFocus
                        busy={createMutation.isPending}
                        error={replyError}
                        label={t('comments.replyingTo', {
                          name: getAuthorName(thread.author, t('posts.member')),
                        })}
                        onCancel={() => {
                          setReplyTarget(null)
                          setReplyBody('')
                          setReplyError(null)
                        }}
                        onChange={setReplyBody}
                        onSubmit={submitReply}
                        placeholder={t('comments.replyPlaceholder')}
                        submitLabel={t('comments.replySubmit')}
                        value={replyBody}
                      />
                    )
                  : null}
                thread={thread}
              />
            ))}
          </ol>
          <InfiniteScrollTrigger
            errorMessage={t('comments.moreFailed')}
            hasNextPage={Boolean(comments.hasNextPage)}
            isError={comments.isFetchNextPageError}
            isFetching={comments.isFetchingNextPage}
            onLoadMore={() => {
              void comments.fetchNextPage()
            }}
          />
        </>
      )}

      <Dialog
        onOpenChange={(open) => {
          if (!open && !deleteMutation.isPending) setPendingDelete(null)
        }}
        open={Boolean(pendingDelete)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('comments.deleteTitle')}</DialogTitle>
            <DialogDescription>{t('comments.deleteHint')}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              disabled={deleteMutation.isPending}
              onClick={() => setPendingDelete(null)}
              variant="outline"
            >
              {t('common.cancel')}
            </Button>
            <Button
              loading={deleteMutation.isPending}
              onClick={confirmDelete}
              variant="destructive"
            >
              {t('comments.delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

function CommentComposer({
  autoFocus = false,
  busy,
  error,
  label,
  onCancel,
  onChange,
  onSubmit,
  placeholder,
  submitLabel,
  value,
}: {
  autoFocus?: boolean
  busy: boolean
  error: null | string
  label?: string
  onCancel?: () => void
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder: string
  submitLabel: string
  value: string
}) {
  const { t } = useTranslation()

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      {label && <p className="mb-2 text-xs font-medium text-foreground/80">{label}</p>}
      <Textarea
        aria-label={placeholder}
        autoFocus={autoFocus}
        className="min-h-20"
        disabled={busy}
        maxLength={MAX_COMMENT_BODY_LENGTH}
        onChange={event => onChange(event.target.value)}
        placeholder={placeholder}
        rows={3}
        value={value}
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground tabular-nums">
          {value.length}
          /
          {MAX_COMMENT_BODY_LENGTH}
        </span>
        <div className="flex items-center gap-2">
          {onCancel && (
            <Button
              disabled={busy}
              onClick={onCancel}
              size="sm"
              type="button"
              variant="ghost"
            >
              {t('comments.cancel')}
            </Button>
          )}
          <Button
            disabled={!value.trim()}
            loading={busy}
            size="sm"
            type="submit"
          >
            {submitLabel}
          </Button>
        </div>
      </div>
      {error && (
        <Alert className="mt-3">
          <ErrorMessage message={error} />
        </Alert>
      )}
    </form>
  )
}

function CommentItem({
  canDelete,
  comment,
  onDelete,
  onReply,
  onToggleReplies,
  repliesCollapsed,
  repliesControlId,
  replyCount,
}: {
  canDelete: boolean
  comment: Comment
  onDelete: () => void
  onReply?: () => void
  onToggleReplies?: () => void
  repliesCollapsed?: boolean
  repliesControlId?: string
  replyCount?: number
}) {
  const { i18n, t } = useTranslation()
  const name = getAuthorName(comment.author, t('posts.member'))
  const actionClass = 'inline-flex min-h-7 cursor-pointer items-center gap-1 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground dark:hover:text-stone-50'

  return (
    <article className="flex gap-3">
      <Avatar aria-hidden="true" className="mt-0.5" size="sm">
        {comment.author.avatarUrl && <AvatarImage alt="" src={comment.author.avatarUrl} />}
        <AvatarFallback className="text-xs font-medium text-secondary-foreground">
          {name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 wrap-anywhere">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-medium text-ink dark:text-stone-50">{name}</span>
          <time className="text-xs text-muted-foreground tabular-nums" dateTime={comment.createdAt}>
            {formatPostDate(comment.createdAt, i18n.language)}
          </time>
        </div>
        <p className="mt-1 text-sm leading-6 whitespace-pre-line text-foreground">{comment.body}</p>
        {(onReply || canDelete || onToggleReplies) && (
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
            {onReply && (
              <button className={actionClass} onClick={onReply} type="button">
                <Reply aria-hidden="true" className="size-3.5" />
                {t('comments.reply')}
              </button>
            )}
            {onToggleReplies && (
              <button
                aria-controls={repliesControlId}
                aria-expanded={!repliesCollapsed}
                className={actionClass}
                onClick={onToggleReplies}
                type="button"
              >
                {repliesCollapsed
                  ? <ChevronDown aria-hidden="true" className="size-3.5" />
                  : <ChevronUp aria-hidden="true" className="size-3.5" />}
                {repliesCollapsed
                  ? t('comments.expandReplies', { count: replyCount ?? 0 })
                  : t('comments.collapseReplies')}
              </button>
            )}
            {canDelete && (
              <button
                className={`${actionClass} hover:text-destructive dark:hover:text-destructive`}
                onClick={onDelete}
                type="button"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                {t('comments.delete')}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function CommentsSkeleton() {
  const { t } = useTranslation()
  return (
    <>
      <p className="sr-only" role="status">{t('common.loadingMore')}</p>
      <div aria-hidden="true" className="mt-6 space-y-5">
        {Array.from({ length: 2 }, (_, index) => (
          <div className="flex gap-3" key={index}>
            <Skeleton className="size-6 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function CommentThreadItem({
  canDelete,
  onDelete,
  onReply,
  replyComposer,
  thread,
}: {
  canDelete: (comment: Comment) => boolean
  onDelete: (comment: Comment, removedCount: number) => void
  onReply?: () => void
  replyComposer: ReactNode
  thread: CommentThread
}) {
  const repliesId = useId()
  const [repliesCollapsed, setRepliesCollapsed] = useState(false)
  const hasReplies = thread.replies.length > 0

  return (
    <li>
      <CommentItem
        canDelete={canDelete(thread)}
        comment={thread}
        onDelete={() => onDelete(thread, 1 + thread.replies.length)}
        onReply={onReply
          ? () => {
              setRepliesCollapsed(false)
              onReply()
            }
          : undefined}
        onToggleReplies={hasReplies
          ? () => setRepliesCollapsed(collapsed => !collapsed)
          : undefined}
        repliesCollapsed={repliesCollapsed}
        repliesControlId={hasReplies ? repliesId : undefined}
        replyCount={thread.replies.length}
      />
      {hasReplies && !repliesCollapsed && (
        <ol
          className="-mx-3 mt-3 space-y-4 rounded-sm bg-secondary p-3 sm:-mx-4 sm:px-4"
          id={repliesId}
        >
          {thread.replies.map(reply => (
            <li key={reply.id}>
              <CommentItem
                canDelete={canDelete(reply)}
                comment={reply}
                onDelete={() => onDelete(reply, 1)}
              />
            </li>
          ))}
        </ol>
      )}
      {replyComposer && !repliesCollapsed && <div className="mt-3">{replyComposer}</div>}
    </li>
  )
}

function getAuthorName(author: PostAuthor, fallback: string) {
  return author.displayName?.trim() || fallback
}

function resolveCommentError(error: unknown, fallback: string) {
  if (
    error instanceof ApiError
    && error.code === ApiErrorCode.InvalidRequest
    && error.meta.fields?.some(field => field.path === 'parentId')
  ) {
    return 'comments.parentMissing'
  }

  return fallback
}
