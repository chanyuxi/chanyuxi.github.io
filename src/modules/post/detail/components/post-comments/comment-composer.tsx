import type { Comment } from '@chanyuxi/blog-contracts/interactions'

import { MAX_COMMENT_BODY_LENGTH } from '@chanyuxi/blog-contracts/interactions'
import { useIsMutating } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ErrorMessage } from '@/components/common/error-message'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useCreateCommentMutation } from '@/services/interactions'
import { interactionMutationKeys } from '@/services/interactions/key'

import { getAuthorName } from '../../../utils'

import { resolveCommentError } from './utils'

interface CommentComposerProps {
  onClose?: () => void
  postId: string
  replyTo?: Comment
}

export function CommentComposer({ onClose, postId, replyTo }: CommentComposerProps) {
  const { t } = useTranslation()
  const [body, setBody] = useState('')
  const createComment = useCreateCommentMutation(postId)

  // Keep both forms disabled while either one is submitting for this post.
  const busy = useIsMutating({ mutationKey: interactionMutationKeys.createComment(postId) }) > 0
  const placeholder = replyTo ? t('comments.replyPlaceholder') : t('comments.placeholder')
  const text = body.trim()

  function submit() {
    if (!text || busy) return

    createComment.mutate({ body: text, parentId: replyTo?.id }, {
      onSuccess: () => {
        setBody('')
        onClose?.()
      },
    })
  }

  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      submit()
    }}
    >
      {replyTo && (
        <p className="mb-2 text-xs font-medium text-foreground/80">
          {t('comments.replyingTo', { name: getAuthorName(replyTo.author, t('posts.member')) })}
        </p>
      )}
      <Textarea
        aria-label={placeholder}
        autoFocus={Boolean(replyTo)}
        className="min-h-20"
        disabled={busy}
        maxLength={MAX_COMMENT_BODY_LENGTH}
        onChange={event => setBody(event.target.value)}
        placeholder={placeholder}
        rows={3}
        value={body}
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground tabular-nums">
          {body.length}
          /
          {MAX_COMMENT_BODY_LENGTH}
        </span>
        <div className="flex items-center gap-2">
          {onClose && (
            <Button
              disabled={busy}
              onClick={onClose}
              size="sm"
              type="button"
              variant="ghost"
            >
              {t('comments.cancel')}
            </Button>
          )}
          <Button
            disabled={!text}
            loading={busy}
            size="sm"
            type="submit"
          >
            {replyTo ? t('comments.replySubmit') : t('comments.submit')}
          </Button>
        </div>
      </div>
      {createComment.isError && (
        <Alert className="mt-3">
          <ErrorMessage message={resolveCommentError(createComment.error)} />
        </Alert>
      )}
    </form>
  )
}
