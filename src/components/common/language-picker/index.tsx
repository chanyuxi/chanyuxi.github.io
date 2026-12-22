import Check from '~icons/lucide/check'
import Globe from '~icons/lucide/globe'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useMatch } from 'react-router'

import MenuItem from '@/components/common/menu-item'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { supportedLanguages } from '@/libs/i18n'

const triggers = {
  footer: <Button className="min-h-8 gap-1.5 text-xs" variant="quiet" />,
  header: <Button size="icon-sm" variant="ghost" />,
  menu: <Button size="menu" variant="menu-item" />,
}

export default function LanguagePicker({ placement }: { placement: keyof typeof triggers }) {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const isPoetry = useMatch('/poetries/*')
  if (isPoetry) return null

  const label = t('nav.switchLanguage')
  const current = i18n.resolvedLanguage

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-label={`${label} · ${t('nav.language')}`}
        render={triggers[placement]}
        title={label}
      >
        <Globe aria-hidden="true" className={placement === 'footer' ? 'size-3.5' : 'size-4'} />
        {placement !== 'header' && t('nav.language')}
      </PopoverTrigger>
      <PopoverContent
        align={placement === 'menu' ? 'start' : 'center'}
        side={placement === 'footer' ? 'top' : 'bottom'}
        sideOffset={6}
        variant="compact"
      >
        <PopoverTitle className="sr-only">{label}</PopoverTitle>
        {supportedLanguages.map(lng => (
          <MenuItem
            aria-pressed={lng === current}
            key={lng}
            lang={lng}
            onClick={() => {
              if (lng !== current) void i18n.changeLanguage(lng)
              setOpen(false)
            }}
          >
            {t('nav.language', { lng })}
            {lng === current && <Check aria-hidden="true" className="ml-auto size-4" />}
          </MenuItem>
        ))}
      </PopoverContent>
    </Popover>
  )
}
