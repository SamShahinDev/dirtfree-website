// components/ui/cta-button.tsx
import React from 'react'
import { Button, ButtonProps } from './button'
import { ArrowRight, Calendar, Phone, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CTAButtonProps extends ButtonProps {
  trackingId?: string
  source?: string
  campaign?: string
  ctaType?: 'book' | 'call' | 'quote' | 'contact' | 'learn-more'
  showArrow?: boolean
  priority?: 'high' | 'medium' | 'low'
}

const ctaIcons = {
  book: Calendar,
  call: Phone,
  quote: MessageCircle,
  contact: MessageCircle,
  'learn-more': ArrowRight
}

const ctaTexts = {
  book: 'Book Now',
  call: 'Call Now',
  quote: 'Get Quote',
  contact: 'Contact Us',
  'learn-more': 'Learn More'
}

const CTAButton = React.forwardRef<HTMLButtonElement, CTAButtonProps>(
  ({ 
    trackingId,
    source,
    campaign,
    ctaType = 'book',
    showArrow = false,
    priority = 'medium',
    children,
    className,
    onClick,
    ...props 
  }, ref) => {
    const IconComponent = ctaIcons[ctaType]
    const defaultText = ctaTexts[ctaType]

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Track CTA analytics
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'cta_click', {
          cta_type: ctaType,
          tracking_id: trackingId,
          source: source,
          campaign: campaign,
          priority: priority,
          event_category: 'conversion'
        })
      }

      onClick?.(e)
    }

    const getVariantByPriority = () => {
      switch (priority) {
        case 'high':
          return 'default'
        case 'medium':
          return 'secondary'
        case 'low':
          return 'outline'
        default:
          return 'default'
      }
    }

    return (
      <Button
        ref={ref}
        variant={getVariantByPriority()}
        className={cn(
          "group font-semibold tracking-wide",
          priority === 'high' && "animate-pulse-gentle",
          className
        )}
        onClick={handleClick}
        icon={IconComponent ? <IconComponent className="h-4 w-4" /> : undefined}
        iconPosition="left"
        {...props}
      >
        {children || defaultText}
        {showArrow && (
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        )}
      </Button>
    )
  }
)
CTAButton.displayName = "CTAButton"

export { CTAButton }