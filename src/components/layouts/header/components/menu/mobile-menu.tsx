import MenuIcon from '~icons/lucide/menu'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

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
}

export default function MobileMenu({ items }: MobileMenuProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  // Open after mount so the drawer plays its enter animation on lazy load.
  useEffect(() => {
    // eslint-disable-next-line @eslint-react/hooks-extra/no-direct-set-state-in-use-effect
    setOpen(true)
  }, [])

  return (
    <Sheet
      onOpenChange={setOpen}
      open={open}
    >
      <SheetTrigger render={(
        <Button
          aria-label={t('nav.menu')}
          className="lg:hidden"
          shape="full"
          size="icon"
          variant="ghost"
        />
      )}
      >
        <MenuIcon
          aria-hidden="true"
          className="size-4"
        />
      </SheetTrigger>

      <SheetContent className="w-72">
        <SheetHeader className="px-5 py-6">
          <SheetTitle className="text-sm font-semibold tracking-navigation">
            CHANYUXI
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-1 p-3">
          {items.map(item => (
            <SheetClose
              key={item.path}
              nativeButton={false}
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
        </div>
      </SheetContent>
    </Sheet>
  )
}
