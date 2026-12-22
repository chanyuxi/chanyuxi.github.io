import type { PostStatus } from '@shared/constants/posts'

import {
  MAX_POST_DESCRIPTION_LENGTH,
  POST_SLUG_MAX_LENGTH,
} from '@shared/constants/posts'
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
  isNew: boolean
  onDescriptionChange: (value: string) => void
  onOpenChange: (open: boolean) => void
  onRequestDelete: () => void
  onSlugChange: (value: string) => void
  onTagsChange: (value: string) => void
  open: boolean
  slug: string
  status: PostStatus
  tags: string
}

/** The slug / tags / description form, plus view and delete shortcuts. */
export function PostDetailsPopover({
  description,
  isNew,
  onDescriptionChange,
  onOpenChange,
  onRequestDelete,
  onSlugChange,
  onTagsChange,
  open,
  slug,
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
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className="text-sm font-medium text-foreground">
              {t('editor.slug')}
            </span>
            <Input
              aria-label={t('editor.postSlug')}
              autoComplete="off"
              maxLength={POST_SLUG_MAX_LENGTH}
              onChange={event => onSlugChange(event.target.value)}
              placeholder="my-post"
              value={slug}
            />
          </label>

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

          <label className="grid gap-1.5 sm:col-span-2">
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

        {(status === 'published' && slug) || !isNew
          ? (
              <div className="flex flex-wrap justify-end gap-2 border-t border-hairline pt-3">
                {status === 'published' && slug
                  ? (
                      <Link
                        className={buttonVariants({ shape: 'compact', size: 'sm', variant: 'ghost' })}
                        to={`/post/${slug}`}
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
