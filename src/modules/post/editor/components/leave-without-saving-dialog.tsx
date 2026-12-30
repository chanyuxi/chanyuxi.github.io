import type { useBlocker } from 'react-router'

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

interface LeaveWithoutSavingDialogProps {
  blocker: ReturnType<typeof useBlocker>
}

/** Confirmation shown when a navigation would discard unsaved edits. */
export function LeaveWithoutSavingDialog({ blocker }: LeaveWithoutSavingDialogProps) {
  const { t } = useTranslation()

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && blocker.state === 'blocked') blocker.reset()
      }}
      open={blocker.state === 'blocked'}
    >
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{t('editor.leave')}</DialogTitle>
          <DialogDescription>
            {t('editor.leaveHint')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            onClick={() => {
              if (blocker.state === 'blocked') blocker.reset()
            }}
            variant="outline"
          >
            {t('editor.keep')}
          </Button>
          <Button
            onClick={() => {
              if (blocker.state === 'blocked') blocker.proceed()
            }}
            variant="destructive"
          >
            {t('editor.discard')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
