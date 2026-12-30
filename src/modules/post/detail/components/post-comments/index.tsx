import { useTranslation } from 'react-i18next'

import { useAuth } from '@/contexts/auth'

import { PostSignInLink } from '../post-sign-in-link'

import { CommentComposer } from './comment-composer'
import { CommentList } from './comment-list'

interface PostCommentsProps {
  commentCount: number
  postId: string
}

export function PostComments({ commentCount, postId }: PostCommentsProps) {
  const { t } = useTranslation()
  const { status } = useAuth()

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

      {status === 'authenticated' && (
        <div className="mt-5">
          <CommentComposer postId={postId} />
        </div>
      )}
      {status === 'anonymous' && (
        <p className="mt-5 rounded-sm border border-hairline bg-card px-4 py-3 text-sm leading-6 text-foreground">
          {t('comments.signInPrompt')}
          {' '}
          <PostSignInLink className="font-medium text-ink underline underline-offset-4 hover:text-foreground dark:text-stone-50">
            {t('comments.signIn')}
          </PostSignInLink>
        </p>
      )}

      <CommentList postId={postId} />
    </section>
  )
}
