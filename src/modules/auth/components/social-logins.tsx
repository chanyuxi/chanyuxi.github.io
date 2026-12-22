import Github from '~icons/simple-icons/github'
import Google from '~icons/simple-icons/google'
import QQ from '~icons/simple-icons/qq'
import Wechat from '~icons/simple-icons/wechat'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { toast } from '@/libs/toast'
import { cn } from '@/libs/utils'

// Grayscale at rest; hovering a provider restores its brand color.
const providers = [
  { hover: 'hover:text-[#4285f4]', icon: Google, label: 'google' },
  { hover: 'hover:text-ink dark:hover:text-stone-100', icon: Github, label: 'github' },
  { hover: 'hover:text-[#12b7f5]', icon: QQ, label: 'qq' },
  { hover: 'hover:text-[#07c160]', icon: Wechat, label: 'wechat' },
] as const

// Third-party providers are not wired yet; the avatar-group-style stack only
// reserves a quiet spot under the primary action's lower-left corner.
export function SocialLogins() {
  const { t } = useTranslation()
  return (
    <div className="mt-3 flex -space-x-2">
      {providers.map(({ hover, icon: Icon, label }) => (
        <Button
          aria-label={t(`auth.${label}`)}
          className={cn('bg-muted ring-2 ring-background', hover)}
          key={label}
          onClick={() => toast('inDevelopment', { immediately: true })}
          size="icon-sm"
          type="button"
          variant="muted"
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </div>
  )
}
