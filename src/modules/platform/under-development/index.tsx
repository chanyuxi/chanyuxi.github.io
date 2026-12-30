import { useTranslation } from 'react-i18next'

import { StatusPage } from '../components/status-page'

export default function UnderDevelopment() {
  const { t } = useTranslation()

  return (
    <StatusPage
      description={t('status.wait')}
      title={t('status.developing')}
    />
  )
}
