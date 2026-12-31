import type { ComponentProps } from 'react'

import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/libs/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none',
  {
    defaultVariants: {
      variant: 'default',
    },
    variants: {
      variant: {
        category: 'border-transparent bg-secondary text-secondary-foreground data-[category=chat]:bg-warning/10 data-[category=chat]:text-warning data-[category=news]:bg-info/10 data-[category=news]:text-info data-[category=tech]:bg-success/10 data-[category=tech]:text-success',
        current: 'border-transparent bg-success/10 text-success',
        default: 'border-transparent bg-primary text-primary-foreground',
        destructive: 'border-transparent bg-destructive text-white',
        internship: 'border-transparent bg-info/10 text-info',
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
