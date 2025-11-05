// components/ui/call-button.tsx
import React from 'react'
import { Button, ButtonProps } from './button'
import { Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CallButtonProps extends Omit<ButtonProps, 'children'> {
  phoneNumber: string
  trackCall?: boolean
  displayNumber?: string
  showIcon?: boolean
}

const CallButton = React.forwardRef<HTMLButtonElement, CallButtonProps>(
  ({ 
    phoneNumber, 
    trackCall = true,
    displayNumber,
    showIcon = true,
    className,
    onClick,
    ...props 
  }, ref) => {
    const handleCall = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (trackCall && typeof window !== 'undefined') {
        // Track call analytics
        if (window.gtag) {
          window.gtag('event', 'click_to_call', {
            phone_number: phoneNumber,
            event_category: 'engagement'
          })
        }
      }
      
      onClick?.(e)
    }

    return (
      <Button
        ref={ref}
        className={cn("font-semibold", className)}
        onClick={handleCall}
        asChild
        {...props}
      >
        <a href={`tel:${phoneNumber}`}>
          {showIcon && <Phone className="h-4 w-4" />}
          {displayNumber || phoneNumber}
        </a>
      </Button>
    )
  }
)
CallButton.displayName = "CallButton"

export { CallButton }