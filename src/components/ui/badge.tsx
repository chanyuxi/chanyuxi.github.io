import type { ComponentProps } from 'react'

import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/libs/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none',
  {
    defaultVariants: {
      variant: 'default',
    },
    variants: {
      variant: {
        current: 'border-transparent bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300',
        default: 'border-transparent bg-primary text-primary-foreground',
        destructive: 'border-transparent bg-destructive text-white',
        footer: 'min-h-8 border-transparent bg-secondary px-2 font-normal whitespace-nowrap hover:bg-hairline sm:px-3 dark:hover:bg-stone-700',
        internship: 'border-transparent bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-300',
        outline: 'text-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        skill: 'border-transparent bg-skill-badge text-skill-badge-foreground shadow-2xs',
      },
    },
  },
)

function Badge({
  className,
  variant,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      className={cn(badgeVariants({ className, variant }))}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
