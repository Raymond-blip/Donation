'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#153D35] text-white hover:bg-[#1f5547] focus-visible:ring-[#153D35] shadow-sm hover:shadow-md active:scale-[0.98]',
        outline:
          'border-2 border-[#153D35] text-[#153D35] bg-transparent hover:bg-[#153D35] hover:text-white focus-visible:ring-[#153D35]',
        ghost:
          'text-[#153D35] hover:bg-[#E8EFE9] focus-visible:ring-[#153D35]',
        secondary:
          'bg-[#B8DCC9] text-[#153D35] hover:bg-[#a8ccb9] focus-visible:ring-[#153D35]',
        destructive:
          'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600',
        link: 'text-[#153D35] underline-offset-4 hover:underline focus-visible:ring-[#153D35] p-0 h-auto',
        white:
          'bg-white text-[#153D35] hover:bg-[#F8F8F4] shadow-sm hover:shadow-md focus-visible:ring-white active:scale-[0.98]',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        default: 'h-11 px-6',
        lg: 'h-13 px-8 text-base',
        xl: 'h-14 px-10 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
