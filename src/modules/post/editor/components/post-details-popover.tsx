import type { PostStatus } from '@chanyuxi/blog-contracts/posts'

import {
  MAX_POST_DESCRIPTION_LENGTH,
} from '@chanyuxi/blog-contracts/posts'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'

interface PostDetailsPopoverProps {
  description: string
  id: string | undefined
  isNew: boolean
  onDescriptionChange: (value: string) => void
  onOpenChange: (open: boolean) => void
  onRequestDelete: () => void
  onTagsChange: (value: string) => void
  open: boolean
  status: PostStatus
  tags: string
}

/** The tags / description form, plus view and delete shortcuts. */
export function PostDetailsPopover({
  description,
  id,
  isNew,
  onDescriptionChange,
  onOpenChange,
  onRequestDelete,
  onTagsChange,
  open,
  status,
  tags,
}: PostDetailsPopoverProps) {
  const { t } = useTranslation()
  return (
    <Popover onOpenChange={onOpenChange} open={open}>
      <PopoverTrigger
        render={(
          <Button
            shape="compact"
            size="sm"
            variant="ghost"
          />
        )}
      >
        {t('editor.details')}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[min(26rem,calc(100vw-2.5rem))] gap-4 p-4"
        side="bottom"
        sideOffset={8}
      >
        <PopoverTitle className="sr-only">{t('editor.metadata')}</PopoverTitle>
        <div className="grid gap-3">
          <label className="grid gap-1.5">
            <span className="text-sm font-medium text-foreground">
              {t('editor.tags')}
            </span>
            <Input
              aria-label={t('editor.postTags')}
              autoComplete="off"
              onChange={event => onTagsChange(event.target.value)}
              placeholder={t('editor.separate')}
              value={tags}
            />
          </label>

          <label className="grid gap-1.5">
            <span className="flex items-baseline justify-between text-sm font-medium text-foreground">
              {t('editor.description')}
              <span className="font-normal text-muted-foreground tabular-nums">
                {`${description.length}/${MAX_POST_DESCRIPTION_LENGTH}`}
              </span>
            </span>
            <Textarea
              aria-label={t('editor.postDescription')}
              className="min-h-20"
              maxLength={MAX_POST_DESCRIPTION_LENGTH}
              onChange={event => onDescriptionChange(event.target.value)}
              placeholder={t('editor.summary')}
              value={description}
            />
          </label>
        </div>

        {(status === 'published' && id) || !isNew
          ? (
              <div className="flex flex-wrap justify-end gap-2 pt-3">
                {status === 'published' && id
                  ? (
                      <Link
                        className={buttonVariants({ shape: 'compact', size: 'sm', variant: 'ghost' })}
                        to={`/post/${id}`}
                      >
                        {t('editor.view')}
                      </Link>
                    )
                  : null}
                {!isNew
                  ? (
                      <Button
                        onClick={onRequestDelete}
                        shape="compact"
                        size="sm"
                        variant="destructive"
                      >
                        {t('editor.delete')}
                      </Button>
                    )
                  : null}
              </div>
            )
          : null}
      </PopoverContent>
    </Popover>
  )
}
