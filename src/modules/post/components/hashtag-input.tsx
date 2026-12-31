import { cleanHashtag, countCodePoints, hashtagKey, hashtagSchema, MAX_POST_HASHTAG_LENGTH } from '@chanyuxi/blog-contracts/posts'
import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useHashtagsQuery } from '@/services/posts/queries'

interface HashtagInputProps {
  action: string
  exclude?: string[]
  onSelect: (name: string) => void
}

export function HashtagInput({ action, exclude, onSelect }: HashtagInputProps) {
  const { t } = useTranslation()
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const ref = useRef<HTMLInputElement>(null)
  const hint = useId()
  const parsed = hashtagSchema.safeParse(input)
  const name = parsed.data ?? ''
  const existing = new Set(exclude?.map(hashtagKey))
  const duplicate = existing.has(hashtagKey(name))
  const invalid = Boolean(input.trim()) && !parsed.success
  const query = useHashtagsQuery(search)
  const suggestions = search === name ? query.data?.filter(item => !existing.has(hashtagKey(item.name))) : []

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(name), 250)

    return () => window.clearTimeout(timer)
  }, [name])

  function select(value: string) {
    if (!value || existing.has(hashtagKey(value))) return
    onSelect(value)
    setInput('')
    ref.current?.focus()
  }

  return (
    <form
      className="grid min-w-0 gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        select(name)
      }}
    >
      <div className="flex items-center gap-2">
        <Input
          aria-describedby={hint}
          aria-invalid={invalid || duplicate}
          aria-label={t('topics.name')}
          autoComplete="off"
          onChange={event => setInput(event.target.value)}
          placeholder={t('topics.placeholder')}
          ref={ref}
          value={input}
        />
        <Button
          disabled={!name || duplicate}
          type="submit"
          variant="outline"
        >
          {action}
        </Button>
      </div>
      <p
        className="text-xs text-muted-foreground"
        id={hint}
        role="status"
      >
        {duplicate
          ? t('topics.duplicate')
          : invalid
            ? t('topics.invalid', { max: MAX_POST_HASHTAG_LENGTH })
            : t('topics.remaining', { count: MAX_POST_HASHTAG_LENGTH - countCodePoints(cleanHashtag(input)) })}
      </p>
      {suggestions && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map(item => (
            <Button
              className="max-w-full"
              key={item.name}
              onClick={() => select(item.name)}
              shape="full"
              size="sm"
              type="button"
              variant="secondary"
            >
              <span className="truncate">
                #
                {item.name}
              </span>
            </Button>
          ))}
        </div>
      )}
      {name && search === name && query.isError && <p className="text-xs text-muted-foreground">{t('topics.failed')}</p>}
    </form>
  )
}
