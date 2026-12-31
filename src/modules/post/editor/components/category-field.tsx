import type { useCategoriesQuery } from '@/services/posts/queries'
import type { Category, PostStatus } from '@chanyuxi/blog-contracts/posts'

import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

export interface CategoryFieldProps {
  busy?: boolean
  categories: ReturnType<typeof useCategoriesQuery>
  categoryId: null | string
  onCategoryChange: (id: null | string) => void
  savedCategory?: Category | null
  status: PostStatus
}

export function CategoryField({
  busy, categories, categoryId, onCategoryChange, savedCategory, status,
}: CategoryFieldProps) {
  const { t } = useTranslation()
  const unavailable = categoryId && !categories.data?.some(item => item.id === categoryId)
  const retired = unavailable && categories.isSuccess
  const published = status === 'published'

  return (
    <div className="grid gap-1.5">
      <label className="grid gap-1.5 text-sm font-medium">
        {t('editor.category')}
        <NativeSelect
          disabled={busy || categories.isPending}
          onChange={event => onCategoryChange(event.target.value || null)}
          value={categoryId ?? ''}
        >
          {!published && <NativeSelectOption value="">{t('editor.noCategory')}</NativeSelectOption>}
          {unavailable && (
            <NativeSelectOption
              disabled
              value={categoryId}
            >
              {savedCategory?.id === categoryId ? savedCategory.name : t('editor.unavailableCategory')}
            </NativeSelectOption>
          )}
          {categories.data?.map(item => (
            <NativeSelectOption
              key={item.id}
              value={item.id}
            >
              {item.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      {categories.isError
        ? (
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              {t('editor.categoryFailed')}
              <Button
                onClick={() => categories.refetch()}
                size="sm"
                type="button"
                variant="ghost"
              >
                {t('common.retry')}
              </Button>
            </div>
          )
        : retired && published && savedCategory?.id === categoryId
          ? (
              <p className="text-xs text-muted-foreground">{t('editor.retired')}</p>
            )
          : (!categoryId || retired) && (
              <p className="text-xs text-muted-foreground">{t('editor.categoryRequired')}</p>
            )}
    </div>
  )
}
