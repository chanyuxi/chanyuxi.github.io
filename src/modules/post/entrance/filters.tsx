import type { PostFilters } from '@/services/posts/key'

import Hash from '~icons/lucide/hash'
import X from '~icons/lucide/x'
import { motion, useReducedMotion } from 'motion/react'
import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'

import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { useCategoriesQuery } from '@/services/posts/queries'

import { HashtagInput } from '../components/hashtag-input'

export function ArchiveFilters({ category, hashtag }: Pick<PostFilters, 'category' | 'hashtag'>) {
  const { t } = useTranslation()
  const categories = useCategoriesQuery()
  const indicator = useId()
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [params, setParams] = useSearchParams()

  function update(key: 'category' | 'hashtag', value?: string) {
    const next = new URLSearchParams(params)

    next.delete('cursor')

    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const choices = [
    { description: null, name: t('posts.allCategories'), slug: '' },
    ...(categories.data ?? []),
  ]
  const unknownCategory = category && !choices.some(item => item.slug === category)

  return (
    <nav aria-label={t('posts.categories')}>
      <div className="flex items-end gap-2 border-b-2 border-secondary sm:gap-4">
        <motion.div
          className="flex min-w-0 scrollbar-none items-end overflow-x-auto px-2"
          layoutScroll
        >
          {choices.map((item) => {
            const active = item.slug === (category ?? '')

            return (
              <Button
                aria-pressed={active}
                key={item.slug}
                onClick={() => update('category', item.slug)}
                size="tab"
                title={item.description ?? undefined}
                variant="tab"
              >
                {active && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 rounded-t-lg bg-secondary before:absolute before:right-full before:bottom-0 before:size-2 before:bg-[radial-gradient(circle_at_top_left,transparent_8px,var(--secondary)_8px)] after:absolute after:bottom-0 after:left-full after:size-2 after:bg-[radial-gradient(circle_at_top_right,transparent_8px,var(--secondary)_8px)]"
                    layoutId={indicator}
                    transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                {item.name}
              </Button>
            )
          })}
        </motion.div>
        {categories.isError && (
          <Button
            onClick={() => categories.refetch()}
            size="sm"
            variant="ghost"
          >
            {t('common.retry')}
          </Button>
        )}
        <Popover
          onOpenChange={setOpen}
          open={open}
        >
          <PopoverTrigger
            aria-label={t('topics.name')}
            render={(
              <Button
                className="ml-auto min-w-10 text-foreground/80"
                size="action"
                variant="quiet"
              />
            )}
          >
            <Hash aria-hidden="true" />
            <span className="hidden sm:inline">{t('topics.name')}</span>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="max-h-(--available-height) w-[min(22rem,calc(100vw-2rem))] overflow-y-auto p-4"
          >
            <PopoverTitle>{t('topics.name')}</PopoverTitle>
            <HashtagInput
              action={t('topics.filter')}
              onSelect={(name) => {
                update('hashtag', name)
                setOpen(false)
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      {(hashtag || unknownCategory) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-3">
          {unknownCategory && (
            <Button
              className="max-w-full"
              onClick={() => update('category')}
              size="sm"
              variant="secondary"
            >
              <span className="truncate">{category}</span>
              <X aria-hidden="true" />
            </Button>
          )}
          {hashtag && (
            <Button
              aria-label={t('topics.remove', { name: hashtag })}
              className="max-w-full text-blue-700 dark:text-blue-400"
              onClick={() => update('hashtag')}
              size="sm"
              variant="quiet"
            >
              <span className="truncate">
                #
                {hashtag}
              </span>
              <X aria-hidden="true" />
            </Button>
          )}
          {(category || params.has('search')) && (
            <Button
              onClick={() => setParams({})}
              size="sm"
              variant="muted"
            >
              {t('posts.clearFilters')}
            </Button>
          )}
        </div>
      )}
    </nav>
  )
}
