import type { Comment } from '@chanyuxi/blog-contracts/interactions'
import type { ComponentProps, ReactNode } from 'react'

import { useIsMutating } from '@tanstack/react-query'
import { createContext, use, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { createSheetHandle, Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useAuth } from '@/contexts/auth'
import { interactionMutationKeys } from '@/services/interactions/key'

import { CommentComposer } from './comment-composer'

const CommentComposerContext = createContext<ReturnType<typeof createSheetHandle<Comment>> | undefined>(undefined)

export function CommentComposerSheet({ children, className, postId }: { children: ReactNode, className?: string, postId: string }) {
  const { t } = useTranslation()
  const { status, user } = useAuth()
  const [handle] = useState(createSheetHandle<Comment>)
  const busy = useIsMutating({ mutationKey: interactionMutationKeys.createComment(postId) }) > 0

  return (
    <CommentComposerContext value={handle}>
      {children}
      {status === 'authenticated' && (
        <Sheet
          handle={handle}
          key={user?.id}
          onOpenChange={(next, event) => {
            if (!next && busy && event.reason !== 'imperative-action') event.cancel()
          }}
        >
          {({ payload }) => (
            <SheetContent
              className={className}
              showCloseButton={false}
              variant="floating"
              viewportClassName="base-container"
            >
              <SheetTitle>{t(payload ? 'comments.replySubmit' : 'comments.submit')}</SheetTitle>
              <CommentComposer
                busy={busy}
                key={payload?.id}
                onClose={() => handle.close()}
                postId={postId}
                replyTo={payload}
              />
            </SheetContent>
          )}
        </Sheet>
      )}
    </CommentComposerContext>
  )
}

export function CommentComposerTrigger(props: Omit<ComponentProps<typeof SheetTrigger<Comment>>, 'handle'>) {
  const handle = use(CommentComposerContext)

  return (
    <SheetTrigger
      handle={handle}
      {...props}
    />
  )
}
