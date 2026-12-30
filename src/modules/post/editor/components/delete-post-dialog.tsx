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

interface DeletePostDialogProps {
  isDeleting: boolean
  onDelete: () => void
  onOpenChange: (open: boolean) => void
  open: boolean
}

export function DeletePostDialog({
  isDeleting,
  onDelete,
  onOpenChange,
  open,
}: DeletePostDialogProps) {
  const { t } = useTranslation()

  return (
    <Dialog
      onOpenChange={onOpenChange}
      open={open}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('editor.confirmDelete')}</DialogTitle>
          <DialogDescription>
            {t('editor.deleteWarning')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
          >
            {t('common.cancel')}
          </Button>
          <Button
            loading={isDeleting}
            onClick={onDelete}
            variant="destructive"
          >
            {t('editor.delete')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
