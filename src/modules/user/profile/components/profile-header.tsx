import type { Me } from '@chanyuxi/blog-contracts/profiles'

import { useTranslation } from 'react-i18next'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function ProfileHeader({ user }: { user: Me }) {
  const { t } = useTranslation()
  const displayName = user.profile.displayName?.trim() || user.name
  const initials = getInitials(displayName, user.email)

  return (
    <header className="flex items-start justify-between gap-4 sm:gap-6">
      <div className="min-w-0 flex-1 wrap-anywhere">
        <h1 className="font-serif text-4xl leading-tight tracking-section text-ink sm:text-5xl dark:text-stone-50">
          {displayName}
        </h1>
        <p className="mt-1 text-sm text-foreground/80">{user.email}</p>
        <p className="mt-4 max-w-[65ch] leading-7 whitespace-pre-line text-foreground">
          {user.profile.bio?.trim() || t('profile.noBio')}
        </p>
      </div>
      <Avatar
        aria-hidden="true"
        className="mt-1 sm:mt-2"
        size="lg"
      >
        {user.profile.avatarUrl && (
          <AvatarImage
            alt=""
            src={user.profile.avatarUrl}
          />
        )}
        <AvatarFallback className="font-medium text-secondary-foreground">{initials}</AvatarFallback>
      </Avatar>
    </header>
  )
}

function getInitials(name: string, email: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part.charAt(0))
    .join('')

  return (initials || email.charAt(0)).toUpperCase()
}
