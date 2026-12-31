import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import { AuthError, useAuth } from '@/contexts/auth'
import { requestVerificationCode } from '@/services/auth/request'

interface VerificationFormProps {
  email: string
  onBack: () => void
}

export function VerificationForm({ email, onBack }: VerificationFormProps) {
  const { t } = useTranslation()
  const { status, verifyEmail } = useAuth()
  const input = useRef<HTMLInputElement>(null)
  const [code, setCode] = useState('')
  const [pending, setPending] = useState<'resend' | 'verify'>()
  const [error, setError] = useState<string>()
  const [resent, setResent] = useState(false)
  const busy = Boolean(pending) || status === 'authenticated'

  useEffect(() => {
    input.current?.focus()
  }, [])

  async function resend() {
    setPending('resend')
    setError(undefined)
    setResent(false)

    try {
      await requestVerificationCode(email)
      setCode('')
      setResent(true)
      input.current?.focus()
    }
    catch (error) {
      setError(error instanceof AuthError ? error.key : 'auth.authUnavailable')
    }
    finally {
      setPending(undefined)
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (busy || code.length !== 6) return

    setPending('verify')
    setError(undefined)
    setResent(false)

    try {
      await verifyEmail(email, code)
    }
    catch (error) {
      setError(error instanceof AuthError ? error.key : 'auth.authUnavailable')
      input.current?.select()
    }
    finally {
      setPending(undefined)
    }
  }

  return (
    <form onSubmit={submit}>
      <p
        className="mb-5 text-sm leading-6 wrap-anywhere text-muted-foreground"
        id="auth-code-hint"
      >
        {t('auth.codeHint', { email })}
      </p>
      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor="auth-code">{t('auth.code')}</FieldLabel>
        <InputOTP
          aria-describedby={error ? 'auth-code-hint auth-code-error' : 'auth-code-hint'}
          aria-invalid={Boolean(error)}
          autoComplete="one-time-code"
          id="auth-code"
          inputMode="numeric"
          maxLength={6}
          name="otp"
          onChange={(value) => {
            setCode(value)
            setError(undefined)
          }}
          pasteTransformer={value => value.replace(/[\s-]/g, '')}
          pattern={REGEXP_ONLY_DIGITS}
          readOnly={busy}
          ref={input}
          required
          value={code}
        >
          <InputOTPGroup>
            {[0, 1, 2].map(index => (
              <InputOTPSlot
                aria-invalid={Boolean(error)}
                index={index}
                key={index}
              />
            ))}
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            {[3, 4, 5].map(index => (
              <InputOTPSlot
                aria-invalid={Boolean(error)}
                index={index}
                key={index}
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <FieldError
          errors={[{ message: error }]}
          id="auth-code-error"
        />
        {resent && (
          <p
            className="text-sm text-muted-foreground"
            role="status"
          >
            {t('auth.codeResent')}
          </p>
        )}
      </Field>

      <Button
        className="mt-6 w-full"
        disabled={busy || code.length !== 6}
        loading={pending === 'verify'}
        size="lg"
        type="submit"
      >
        {t('auth.confirmCode')}
      </Button>
      <div className="mt-4 flex flex-wrap justify-between gap-4">
        <Button
          disabled={busy}
          onClick={onBack}
          type="button"
          variant="quiet"
        >
          {t('auth.back')}
        </Button>
        <Button
          disabled={busy}
          loading={pending === 'resend'}
          onClick={resend}
          type="button"
          variant="quiet"
        >
          {t('auth.resend')}
        </Button>
      </div>
    </form>
  )
}
