import Power from '~icons/lucide/power'
import Settings from '~icons/lucide/settings'
import UserRound from '~icons/lucide/user-round'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import MenuItem from '@/components/common/menu-item'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useAuth } from '@/contexts/auth'
import { toast } from '@/libs/toast'
import { useMeQuery } from '@/services/me/queries'

export default function AvatarControl() {
  const { t } = useTranslation()
  const { isSigningOut, signOut, status, user } = useAuth()
  const [open, setOpen] = useState(false)

  // Identity claims come from the session context, but the avatar URL and bio
  // only exist in the cached me entry the profile gate fetches.
  const me = useMeQuery({ enabled: status === 'authenticated' })
  const profile = me.data?.profile
  const avatarUrl = profile?.avatarUrl
  const displayName = profile?.displayName?.trim() || user?.name.trim() || user?.email || ''
  const bio = profile?.bio?.trim() || t('profile.noBio')

  const handleSignOut = async () => {
    try {
      await signOut()
    }
    catch {
      toast('auth.signOutFailed', { immediately: true })
    }
  }

  if (status !== 'authenticated' || !user) {
    return null
  }

  return (
    <Popover
      onOpenChange={setOpen}
      open={open}
    >
      <PopoverTrigger
        aria-label={t('nav.account')}
        className="rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
      >
        <Avatar size="default">
          {avatarUrl && (
            <AvatarImage
              alt=""
              src={avatarUrl}
            />
          )}
          <AvatarFallback className="bg-secondary/70 font-medium text-secondary-foreground backdrop-blur-md dark:bg-secondary/50">
            {(displayName || user.email).charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        positionMethod="fixed"
        sideOffset={24}
        variant="profile"
      >
        <PopoverTitle className="sr-only">{t('nav.account')}</PopoverTitle>

        <div className="p-5 pb-4">
          <div className="flex items-start gap-4">
            <Avatar size="2xl">
              {avatarUrl && (
                <AvatarImage
                  alt=""
                  src={avatarUrl}
                />
              )}
              <AvatarFallback className="bg-secondary/80 text-lg font-medium text-secondary-foreground dark:bg-secondary/50">
                {(displayName || user.email).charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1 pt-0.5">
              <p className="truncate font-serif text-xl leading-tight tracking-section text-ink dark:text-stone-50">
                {displayName}
              </p>
              <p className="mt-1.5 truncate text-xs text-muted-foreground dark:text-stone-400">
                {user.email}
              </p>
            </div>
          </div>

          <p className="mt-4 line-clamp-4 text-sm leading-6 whitespace-pre-line text-foreground/80">
            {bio}
          </p>
        </div>

        <div className="bg-secondary/40 p-2 dark:bg-white/3">
          <div className="grid grid-cols-[1fr_1px_1fr_1px_1fr] items-center">
            <MenuItem
              icon={<UserRound aria-hidden="true" />}
              onClick={() => setOpen(false)}
              render={<Link to="/user/profile" />}
              shape="none"
              size="tile"
            >
              {t('nav.profile')}
            </MenuItem>
            <span
              aria-hidden="true"
              className="h-6 w-px bg-hairline"
            />
            <MenuItem
              disabled
              icon={<Settings aria-hidden="true" />}
              shape="none"
              size="tile"
            >
              {t('nav.settings')}
            </MenuItem>
            <span
              aria-hidden="true"
              className="h-6 w-px bg-hairline"
            />
            <MenuItem
              destructive
              disabled={isSigningOut}
              icon={isSigningOut ? undefined : <Power aria-hidden="true" />}
              loading={isSigningOut}
              onClick={handleSignOut}
              shape="none"
              size="tile"
            >
              {t('nav.logout')}
            </MenuItem>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
