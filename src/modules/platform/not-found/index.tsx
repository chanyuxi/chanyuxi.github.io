import { useTranslation } from 'react-i18next'

import { StatusPage } from '../components/status-page'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <StatusPage
      description={t('status.broken')}
      label="404"
      title={t('status.missing')}
    />
  )
}
