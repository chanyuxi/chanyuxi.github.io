import MenuIcon from '~icons/lucide/menu'
import { lazy, Suspense, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import LanguagePicker from '@/components/common/language-picker'
import { Button } from '@/components/ui/button'
import { useIsFooterHidden } from '@/router/components/route-metadata'

interface MenuProps {
  items: { name: string, path: string }[]
}

const MobileMenu = lazy(() => import('./mobile-menu'))

export default function Menu({ items }: MenuProps) {
  const { t } = useTranslation()
  const showLanguage = useIsFooterHidden()
  const [mobileMenuRequested, setMobileMenuRequested] = useState(false)

  return (
    <nav className="relative mr-0 lg:mr-4">
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-6 lg:flex">
          {items.map(item => (
            <Button
              className="capitalize"
              key={item.path}
              render={<Link to={item.path} />}
              variant="nav"
            >
              {item.name}
            </Button>
          ))}
          {showLanguage && <LanguagePicker placement="header" />}
        </div>

        {mobileMenuRequested
          ? (
              <Suspense
                fallback={(
                  <Button
                    aria-busy="true"
                    aria-haspopup="dialog"
                    aria-label={t('nav.loading')}
                    className="lg:hidden"
                    disabled
                    size="icon"
                    variant="outline"
                  >
                    <MenuIcon aria-hidden="true" className="size-4.5" />
                  </Button>
                )}
              >
                <MobileMenu items={items} showLanguage={showLanguage} />
              </Suspense>
            )
          : (
              <Button
                aria-haspopup="dialog"
                aria-label={t('nav.menu')}
                className="lg:hidden"
                onClick={() => setMobileMenuRequested(true)}
                size="icon"
                variant="outline"
              >
                <MenuIcon aria-hidden="true" className="size-4.5" />
              </Button>
            )}
      </div>
    </nav>
  )
}
