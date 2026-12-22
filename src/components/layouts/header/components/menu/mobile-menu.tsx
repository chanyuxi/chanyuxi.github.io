import MenuIcon from '~icons/lucide/menu'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import LanguagePicker from '@/components/common/language-picker'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

interface MobileMenuProps {
  items: { name: string, path: string }[]
  showLanguage: boolean
}

export default function MobileMenu({ items, showLanguage }: MobileMenuProps) {
  const { t } = useTranslation()
  return (
    <Sheet defaultOpen>
      <SheetTrigger
        render={(
          <Button
            aria-label={t('nav.menu')}
            className="lg:hidden"
            size="icon"
            variant="outline"
          />
        )}
      >
        <MenuIcon aria-hidden="true" className="size-4.5" />
      </SheetTrigger>

      <SheetContent className="w-72">
        <SheetHeader className="border-b border-hairline px-5 py-6">
          <SheetTitle className="text-sm font-semibold tracking-navigation">
            CHANYUXI
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-1 p-3">
          {items.map(item => (
            <SheetClose
              key={item.path}
              render={(
                <Link
                  className={buttonVariants({
                    className: 'capitalize',
                    size: 'menu',
                    variant: 'menu-item',
                  })}
                  to={item.path}
                />
              )}
            >
              {item.name}
            </SheetClose>
          ))}
          {showLanguage && <LanguagePicker placement="menu" />}
        </div>
      </SheetContent>
    </Sheet>
  )
}
