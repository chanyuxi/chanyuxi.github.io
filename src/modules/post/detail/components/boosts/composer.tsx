import type { Boost } from '@chanyuxi/blog-contracts/interactions'

import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { BOOST_QUICK_PHRASES, boostBodySchema, countCodePoints, MAX_BOOST_BODY_LENGTH } from '@chanyuxi/blog-contracts/interactions'
import { useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ApiError } from '@/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PopoverTitle } from '@/components/ui/popover'

interface BoostComposerProps {
  busy: boolean
  error: Error | null
  mine?: Boost | null
  onSave: (body: string) => void
  onWithdraw: () => void
}

export function BoostComposer({ busy, error, mine, onSave, onWithdraw }: BoostComposerProps) {
  const { t } = useTranslation()
  const phrases: readonly string[] = BOOST_QUICK_PHRASES.length ? BOOST_QUICK_PHRASES : [t('boosts.saved'), t('boosts.learned'), '+1']
  const [body, setBody] = useState(mine?.body ?? '')
  const ref = useRef<HTMLInputElement>(null)
  const hint = useId()
  const parsed = boostBodySchema.safeParse(body)
  const remaining = MAX_BOOST_BODY_LENGTH - countCodePoints(body.trim())
  const invalid = !!body && !parsed.success
  const rateLimited = error instanceof ApiError && error.code === ApiErrorCode.RateLimited

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault()

        if (parsed.success && !busy && parsed.data !== mine?.body) onSave(parsed.data)
      }}
    >
      <div className="flex items-baseline justify-between gap-2">
        <PopoverTitle>{mine ? t('boosts.edit') : t('boosts.action')}</PopoverTitle>
        <span
          aria-live="polite"
          className="text-xs text-muted-foreground tabular-nums"
          id={hint}
        >
          {t('topics.remaining', { count: remaining })}
        </span>
      </div>
      <Input
        aria-describedby={hint}
        aria-invalid={invalid}
        aria-label={t('boosts.placeholder')}
        autoComplete="off"
        disabled={busy}
        onChange={event => setBody(event.target.value)}
        placeholder={t('boosts.placeholder')}
        ref={ref}
        value={body}
      />
      <div className="flex flex-wrap gap-1.5">
        {phrases.map(phrase => (
          <Button
            disabled={busy}
            key={phrase}
            onClick={() => {
              setBody(phrase)
              ref.current?.focus()
            }}
            shape="full"
            size="sm"
            type="button"
            variant="secondary"
          >
            {phrase}
          </Button>
        ))}
      </div>
      {(invalid || error) && (
        <p
          className="text-xs text-destructive"
          role="alert"
        >
          {invalid ? t('boosts.invalid', { max: MAX_BOOST_BODY_LENGTH }) : t(rateLimited ? 'boosts.rateLimit' : 'common.requestFailed')}
        </p>
      )}
      <div className="flex items-center justify-end gap-2">
        {mine && (
          <Button
            className="mr-auto"
            disabled={busy}
            onClick={onWithdraw}
            size="sm"
            type="button"
            variant="destructive"
          >
            {t('boosts.withdraw')}
          </Button>
        )}
        <Button
          disabled={!parsed.success || parsed.data === mine?.body}
          loading={busy}
          shape="full"
          size="sm"
          type="submit"
        >
          {mine ? t('boosts.save') : t('boosts.action')}
        </Button>
      </div>
    </form>
  )
}
