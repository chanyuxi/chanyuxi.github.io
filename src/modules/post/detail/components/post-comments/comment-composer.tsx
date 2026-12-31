import type { Comment } from '@chanyuxi/blog-contracts/interactions'

import { MAX_COMMENT_BODY_LENGTH } from '@chanyuxi/blog-contracts/interactions'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ErrorMessage } from '@/components/common/error-message'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { SheetClose } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import { useCreateCommentMutation } from '@/services/interactions'

import { getAuthorName } from '../../../utils'

import { resolveCommentError } from './utils'

interface CommentComposerProps {
  busy: boolean
  onClose: () => void
  postId: string
  replyTo?: Comment
}

export function CommentComposer({ busy, onClose, postId, replyTo }: CommentComposerProps) {
  const { t } = useTranslation()
  const [body, setBody] = useState('')
  const createComment = useCreateCommentMutation(postId)

  const placeholder = replyTo ? t('comments.replyPlaceholder') : t('comments.placeholder')
  const text = body.trim()

  function submit() {
    if (!text || busy) return

    createComment.mutate({ body: text, replyToId: replyTo?.id }, {
      onSuccess: () => {
        setBody('')
        onClose()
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
          <SheetClose
            disabled={busy}
            render={(
              <Button
                size="sm"
                variant="ghost"
              />
            )}
          >
            {t('comments.cancel')}
          </SheetClose>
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
