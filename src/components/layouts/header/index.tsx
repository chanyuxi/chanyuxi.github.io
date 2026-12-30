import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import LanguagePicker from '@/components/common/language-picker'
import ThemeToggle from '@/components/common/theme-toggle'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth'

import Menu from './components/menu'

const AvatarControl = lazy(() => import('./components/avatar-control'))

export default function Header() {
  const { t } = useTranslation()
  const items = [
    { name: t('nav.intro'), path: '/introduction' },
    { name: t('nav.product'), path: '/product' },
    { name: t('nav.post'), path: '/post' },
    { name: 'AI', path: '/ai' },
    { name: t('nav.life'), path: '/life' },
  ]

  return (
    <header className="sticky top-0 z-10 w-full border-b border-hairline bg-canvas/85 backdrop-blur-xl transition-colors duration-300 dark:bg-dark-surface/85">
      <div className="base-container">
        <div className="flex min-h-18 items-center">
          <Button
            className="font-semibold tracking-navigation text-ink dark:text-stone-50"
            render={<Link to="/" />}
            variant="nav"
          >
            CHANYUXI
          </Button>

          <div className="ml-auto flex items-center gap-4">
            <Menu items={items} />
            <div className="flex items-center gap-0.5">
              <LanguagePicker placement="header" />
              <ThemeToggle />
              <AccountControl />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

// The account slot: a quiet sign-in entry for anonymous visitors that swaps
// in the avatar popover once authenticated.
function AccountControl() {
  const { t } = useTranslation()
  const { status } = useAuth()

  // The deferred session check renders nothing to avoid a sign-in flicker.
  if (status === 'loading') {
    return null
  }

  if (status === 'authenticated') {
    return (
      <Suspense fallback={null}>
        <AvatarControl />
      </Suspense>
    )
  }

  return (
    <Button
      render={<Link to="/auth" />}
      variant="outline"
    >
      {t('nav.login')}
    </Button>
  )
}
