// components/ui/book-now-button.tsx
import React from 'react'
import { CTAButton, CTAButtonProps } from './cta-button'
import { Calendar } from 'lucide-react'

export interface BookNowButtonProps extends Omit<CTAButtonProps, 'ctaType'> {
  serviceId?: string
  category?: string
  urgency?: 'emergency' | 'urgent' | 'standard'
}

const BookNowButton = React.forwardRef<HTMLButtonElement, BookNowButtonProps>(
  ({ 
    serviceId,
    category,
    urgency = 'standard',
    className,
    children,
    ...props 
  }, ref) => {
    const getVariantByUrgency = () => {
      switch (urgency) {
        case 'emergency':
          return 'destructive'
        case 'urgent':
          return 'default'
        case 'standard':
          return 'secondary'
        default:
          return 'default'
      }
    }

    const getText = () => {
      switch (urgency) {
        case 'emergency':
          return 'Emergency Service'
        case 'urgent':
          return 'Book Urgent Service'
        case 'standard':
          return 'Schedule Service'
        default:
          return 'Book Now'
      }
    }

    return (
      <CTAButton
        ref={ref}
        ctaType="book"
        variant={getVariantByUrgency()}
        priority={urgency === 'emergency' ? 'high' : 'medium'}
        trackingId={`book-${serviceId || 'general'}`}
        source="book-now-button"
        className={className}
        {...props}
      >
        {children || getText()}
      </CTAButton>
    )
  }
)
BookNowButton.displayName = "BookNowButton"

export { BookNowButton }