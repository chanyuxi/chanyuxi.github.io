import type { CategoryFieldProps } from './category-field'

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

import { CategoryField } from './category-field'

interface PublishPostDialogProps extends CategoryFieldProps {
  isPublishing: boolean
  isSaving: boolean
  onOpenChange: (open: boolean) => void
  onPublish: () => void
  onSave: () => void
  open: boolean
}

export function PublishPostDialog({
  isPublishing,
  isSaving,
  onOpenChange,
  onPublish,
  onSave,
  open,
  status,
  ...categoryProps
}: PublishPostDialogProps) {
  const { t } = useTranslation()
  const published = status === 'published'
  const { categories, categoryId, savedCategory } = categoryProps
  const canPublish = (published && categoryId === savedCategory?.id)
    || categories.data?.some(item => item.id === categoryId)
  const publishLabel = published ? t('editor.update') : t('editor.publish')
  const saveLabel = published ? t('editor.save') : t('editor.saveDraft')

  return (
    <Dialog
      onOpenChange={(next) => { if (!isPublishing && !isSaving) onOpenChange(next) }}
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
        <div className="mt-4 px-6">
          <CategoryField
            {...categoryProps}
            busy={isPublishing || isSaving}
            status={status}
          />
        </div>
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
            disabled={isSaving || !canPublish}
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
