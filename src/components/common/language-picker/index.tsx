import Globe from '~icons/lucide/globe'
import { useTranslation } from 'react-i18next'
import { useMatch } from 'react-router'

import { Button } from '@/components/ui/button'
import { supportedLanguages } from '@/libs/i18n'

const triggers = {
  footer: { className: 'h-auto rounded-sm! text-xs', variant: 'quiet' },
  header: { size: 'icon-sm', variant: 'ghost' },
  menu: { size: 'menu', variant: 'menu-item' },
} as const

export default function LanguagePicker({ placement }: { placement: keyof typeof triggers }) {
  const { i18n, t } = useTranslation()

  const isPoetry = useMatch('/poetries/*')
  if (isPoetry) return null

  const current = i18n.resolvedLanguage
  const nextLanguage = supportedLanguages.find(lng => lng !== current)
  const englishName = current === 'zh' ? 'Chinese' : 'English'
  const language = placement === 'footer' ? englishName : t('nav.language')
  const label = placement === 'footer' ? 'Choose language' : t('nav.switchLanguage')

  return (
    <Button
      {...triggers[placement]}
      aria-label={`${label} · ${language}`}
      onClick={() => {
        if (nextLanguage) i18n.changeLanguage(nextLanguage)
      }}
      title={label}
    >
      {placement === 'menu' && <Globe aria-hidden="true" className="size-4" />}
      {placement !== 'header' && language}
    </Button>
  )
}
