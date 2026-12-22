import en from '@/locales/en.json'

// Keep keys in pending notifications and form state so the UI can change language.
export function errorKey(error: unknown, fallback: keyof typeof en.errors) {
  if (!error || typeof error !== 'object') return fallback

  if ('code' in error && typeof error.code === 'string' && Object.hasOwn(en.errors, error.code)) {
    return error.code
  }

  return 'message' in error && typeof error.message === 'string' && error.message.trim()
    ? error.message
    : fallback
}
