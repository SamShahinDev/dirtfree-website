// components/ui/icon-button.tsx
import React from 'react'
import { Button, ButtonProps } from './button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'
import { cn } from '@/lib/utils'

export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  icon: React.ReactNode
  'aria-label': string
  tooltip?: string
  tooltipSide?: 'top' | 'right' | 'bottom' | 'left'
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, tooltip, tooltipSide = 'top', className, ...props }, ref) => {
    const button = (
      <Button
        ref={ref}
        size="icon"
        className={cn("shrink-0", className)}
        {...props}
      >
        {icon}
      </Button>
    )

    if (tooltip) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              {button}
            </TooltipTrigger>
            <TooltipContent side={tooltipSide}>
              {tooltip}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )
    }

    return button
  }
)
IconButton.displayName = "IconButton"

export { IconButton }