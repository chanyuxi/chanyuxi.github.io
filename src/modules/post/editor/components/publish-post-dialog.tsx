import type { PostStatus } from '@chanyuxi/blog-contracts/posts'

import Save from '~icons/lucide/save'
import Send from '~icons/lucide/send'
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

interface PublishPostDialogProps {
  isPublishing: boolean
  isSaving: boolean
  onOpenChange: (open: boolean) => void
  onPublish: () => void
  onSave: () => void
  open: boolean
  status: PostStatus
}

export function PublishPostDialog({
  isPublishing,
  isSaving,
  onOpenChange,
  onPublish,
  onSave,
  open,
  status,
}: PublishPostDialogProps) {
  const { t } = useTranslation()
  const published = status === 'published'
  const publishLabel = published ? t('editor.update') : t('editor.publish')
  const saveLabel = published ? t('editor.save') : t('editor.saveDraft')

  return (
    <Dialog
      onOpenChange={onOpenChange}
      open={open}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{published ? t('editor.confirmUpdate') : t('editor.confirmPublish')}</DialogTitle>
          <DialogDescription>
            {published
              ? t('editor.updateHint')
              : t('editor.publishHint')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            disabled={isPublishing}
            loading={isSaving}
            onClick={onSave}
            variant="outline"
          >
            {!isSaving && <Save className="size-4" />}
            {saveLabel}
          </Button>
          <Button
            disabled={isSaving}
            loading={isPublishing}
            onClick={onPublish}
          >
            {!isPublishing && <Send className="size-4" />}
            {publishLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
