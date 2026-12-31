import type { CategoryFieldProps } from './category-field'

import {
  MAX_POST_DESCRIPTION_LENGTH,
  MAX_POST_HASHTAGS,
} from '@chanyuxi/blog-contracts/posts'
import X from '~icons/lucide/x'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Button, buttonVariants } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'

import { HashtagInput } from '../../components/hashtag-input'

import { CategoryField } from './category-field'

interface PostDetailsPopoverProps extends CategoryFieldProps {
  description: string
  hashtags: string[]
  id: string | undefined
  isNew: boolean
  onDescriptionChange: (value: string) => void
  onHashtagsChange: (value: string[]) => void
  onOpenChange: (open: boolean) => void
  onRequestDelete: () => void
  open: boolean
}

export function PostDetailsPopover({
  description,
  hashtags,
  id,
  isNew,
  onDescriptionChange,
  onHashtagsChange,
  onOpenChange,
  onRequestDelete,
  open,
  status,
  ...categoryProps
}: PostDetailsPopoverProps) {
  const { t } = useTranslation()

  return (
    <Popover
      onOpenChange={onOpenChange}
      open={open}
    >
      <PopoverTrigger render={(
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
        className="max-h-[min(80dvh,var(--available-height))] w-[min(26rem,calc(100vw-2.5rem))] gap-4 overflow-y-auto p-4"
        side="bottom"
        sideOffset={8}
      >
        <PopoverTitle className="sr-only">{t('editor.metadata')}</PopoverTitle>
        <div className="grid gap-3">
          <CategoryField
            {...categoryProps}
            status={status}
          />
          <div className="grid min-w-0 gap-2">
            <p className="flex items-baseline justify-between text-sm font-medium">
              {t('topics.title')}
              <span className="font-normal text-muted-foreground tabular-nums">
                {hashtags.length}
                /
                {MAX_POST_HASHTAGS}
              </span>
            </p>
            {hashtags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {hashtags.map(name => (
                  <Button
                    aria-label={t('topics.remove', { name })}
                    className="max-w-full"
                    key={name}
                    onClick={() => onHashtagsChange(hashtags.filter(item => item !== name))}
                    shape="full"
                    size="sm"
                    type="button"
                    variant="secondary"
                  >
                    <span className="truncate">
                      #
                      {name}
                    </span>
                    <X aria-hidden="true" />
                  </Button>
                ))}
              </div>
            )}
            {hashtags.length < MAX_POST_HASHTAGS && (
              <HashtagInput
                action={t('topics.add')}
                exclude={hashtags}
                onSelect={name => onHashtagsChange([...hashtags, name])}
              />
            )}
          </div>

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
