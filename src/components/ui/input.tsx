import { Input as InputPrimitive } from '@base-ui/react/input'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/libs/utils'

const inputVariants = cva(
  'w-full min-w-0 text-foreground outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60',
  {
    defaultVariants: {
      variant: 'default',
    },
    variants: {
      variant: {
        default: 'h-11 rounded-sm border border-input bg-card px-3.5 py-2 text-base shadow-soft transition-all duration-300 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-soft focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:bg-muted aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:placeholder:text-stone-500 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        search: 'h-11 rounded-sm border border-input bg-card py-2 pr-16 pl-10 text-base transition-colors duration-300 placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground md:text-sm [&::-webkit-search-cancel-button]:hidden',
      },
    },
  },
)

function Input({
  className,
  type,
  variant,
  ...props
}: React.ComponentProps<'input'> & VariantProps<typeof inputVariants>) {
  return (
    <InputPrimitive
      className={cn(inputVariants({ className, variant }))}
      data-slot="input"
      type={type}
      {...props}
    />
  )
}

export { Input }
