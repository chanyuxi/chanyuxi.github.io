import { useTranslation } from 'react-i18next'

export function ErrorMessage({ message }: { message: string }) {
  const { t } = useTranslation()

  return t(message, {
    defaultValue: t('common.requestFailed'),
    nsSeparator: false,
  })
}
