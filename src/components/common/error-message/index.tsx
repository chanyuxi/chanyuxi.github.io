import { useTranslation } from 'react-i18next'

export function ErrorMessage({ message }: { message: string }) {
  const { t } = useTranslation('errors')

  // Pass unknown provider text as data so it cannot act as a translation template.
  return t(message, {
    defaultValue: '{{message}}',
    keySeparator: false,
    message,
    nsSeparator: false,
  })
}
