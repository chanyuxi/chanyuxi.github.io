import Moon from '~icons/lucide/moon'
import Sun from '~icons/lucide/sun'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/theme'

interface ThemeToggleProps {
  className?: string
}

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      aria-label={theme === 'light' ? t('common.dark') : t('common.light')}
      className={className}
      onClick={toggleTheme}
      shape="full"
      size="icon-sm"
      variant="ghost"
    >
      {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  )
}
