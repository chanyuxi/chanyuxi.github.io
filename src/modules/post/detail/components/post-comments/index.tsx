import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth'

import { PostSignInLink } from '../post-sign-in-link'

import { CommentComposerTrigger } from './comment-composer-sheet'
import { CommentList } from './comment-list'

export function PostComments({ postId }: { postId: string }) {
  const { t } = useTranslation()
  const { status } = useAuth()

  return (
    <section
      aria-labelledby="post-comments-heading"
      className="mt-10 scroll-mt-24 border-t border-hairline pt-8"
      id="comments"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          className="font-serif text-2xl leading-tight tracking-section text-ink dark:text-stone-50"
          id="post-comments-heading"
        >
          {t('comments.title')}
        </h2>
        {status === 'authenticated' && (
          <CommentComposerTrigger render={(
            <Button
              size="sm"
              variant="secondary"
            />
          )}
          >
            {t('comments.submit')}
          </CommentComposerTrigger>
        )}
      </div>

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
