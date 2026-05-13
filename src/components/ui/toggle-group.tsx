'use client'

import * as React from 'react'

import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const toggleGroupVariants = cva(
  'inline-flex items-center justify-center rounded-xl text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform] outline-none active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 data-[state=on]:shadow-sm focus-visible:ring-ring/50 focus-visible:ring-[3px]',
  {
    variants: {
      variant: {
        default:
          'border border-border bg-background/80 text-foreground hover:bg-accent hover:text-accent-foreground data-[state=on]:border-primary/20 data-[state=on]:bg-primary/8 data-[state=on]:text-foreground',
        outline:
          'border border-border bg-background text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground data-[state=on]:border-primary/25 data-[state=on]:bg-accent'
      },
      size: {
        default: 'min-h-11 px-4 py-3',
        sm: 'min-h-9 px-3 py-2',
        lg: 'min-h-12 px-5 py-4'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

function ToggleGroup({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleGroupVariants>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot='toggle-group'
      data-variant={variant}
      data-size={size}
      className={cn('flex flex-wrap gap-3', className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleGroupVariants>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot='toggle-group-item'
      data-variant={variant}
      data-size={size}
      className={cn(toggleGroupVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
