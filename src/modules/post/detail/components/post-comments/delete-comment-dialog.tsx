import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from '@/libs/toast'
import { useDeleteCommentMutation } from '@/services/interactions'

export interface DeleteCommentTarget {
  commentId: string
  removedCount: number
}

interface DeleteCommentDialogProps {
  onClose: () => void
  postId: string
  target: DeleteCommentTarget | null
}

export function DeleteCommentDialog({ onClose, postId, target }: DeleteCommentDialogProps) {
  const { t } = useTranslation()
  const { isPending, mutate } = useDeleteCommentMutation(postId)

  function confirmDelete() {
    if (!target || isPending) return

    mutate(target, {
      onError: () => toast('comments.deleteFailed', { immediately: true }),
      onSettled: onClose,
    })
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !isPending) onClose()
      }}
      open={Boolean(target)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('comments.deleteTitle')}</DialogTitle>
          <DialogDescription>{t('comments.deleteHint')}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            disabled={isPending}
            onClick={onClose}
            variant="outline"
          >
            {t('common.cancel')}
          </Button>
          <Button
            loading={isPending}
            onClick={confirmDelete}
            variant="destructive"
          >
            {t('comments.delete')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
