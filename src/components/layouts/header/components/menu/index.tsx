import MenuIcon from '~icons/lucide/menu'
import { lazy, Suspense, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'

interface MenuProps {
  items: { name: string, path: string }[]
}

const MobileMenu = lazy(() => import('./mobile-menu'))

export default function Menu({ items }: MenuProps) {
  const { t } = useTranslation()
  const [mobileMenuRequested, setMobileMenuRequested] = useState(false)

  return (
    <nav className="relative mr-0 lg:mr-2">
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
        </div>

        {mobileMenuRequested
          ? (
              <Suspense fallback={(
                <Button
                  aria-busy="true"
                  aria-haspopup="dialog"
                  aria-label={t('nav.loading')}
                  className="lg:hidden"
                  disabled
                  shape="full"
                  size="icon"
                  variant="ghost"
                >
                  <MenuIcon
                    aria-hidden="true"
                    className="size-4"
                  />
                </Button>
              )}
              >
                <MobileMenu items={items} />
              </Suspense>
            )
          : (
              <Button
                aria-haspopup="dialog"
                aria-label={t('nav.menu')}
                className="lg:hidden"
                onClick={() => setMobileMenuRequested(true)}
                shape="full"
                size="icon"
                variant="ghost"
              >
                <MenuIcon
                  aria-hidden="true"
                  className="size-4"
                />
              </Button>
            )}
      </div>
    </nav>
  )
}
