// src/components/ui/TrustBadges.tsx
'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, ExternalLink, Info } from 'lucide-react'

interface TrustBadge {
  id: string
  name: string
  icon: string
  description: string
  link?: string
  verified?: boolean
}

interface TrustBadgesProps {
  badges: TrustBadge[]
  variant?: 'horizontal' | 'grid'
  size?: 'small' | 'medium' | 'large'
  className?: string
}

const TrustBadges: React.FC<TrustBadgesProps> = ({
  badges,
  variant = 'horizontal',
  size = 'medium',
  className = ''
}) => {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null)

  // Size configurations
  const sizeConfig = {
    small: {
      badge: 'h-12 min-w-[120px] px-3',
      icon: 'w-6 h-6',
      text: 'text-xs',
      description: 'text-xs'
    },
    medium: {
      badge: 'h-16 min-w-[140px] px-4',
      icon: 'w-8 h-8',
      text: 'text-sm',
      description: 'text-sm'
    },
    large: {
      badge: 'h-20 min-w-[160px] px-5',
      icon: 'w-10 h-10',
      text: 'text-base',
      description: 'text-sm'
    }
  }

  // Layout configurations
  const layoutConfig = {
    horizontal: 'flex flex-wrap gap-4',
    grid: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
  }

  const config = sizeConfig[size]

  const handleBadgeClick = (badge: TrustBadge) => {
    if (badge.link) {
      window.open(badge.link, '_blank', 'noopener,noreferrer')
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent, badge: TrustBadge) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleBadgeClick(badge)
    }
  }

  return (
    <div className={`trust-badges ${className}`}>
      <div className={`${layoutConfig[variant]} justify-center`}>
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            className={`
              trust-badge
              ${config.badge}
              relative bg-white border border-gray-200 rounded-lg
              flex items-center justify-center gap-2
              cursor-pointer transition-all duration-300
              hover:border-gray-300 hover:shadow-md
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
              ${badge.link ? 'hover:shadow-lg' : ''}
            `}
            style={{
              filter: hoveredBadge === null || hoveredBadge === badge.id 
                ? 'grayscale(0)' 
                : 'grayscale(100%)'
            }}
            whileHover={{ 
              scale: 1.05,
              filter: 'grayscale(0%)'
            }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setHoveredBadge(badge.id)}
            onHoverEnd={() => setHoveredBadge(null)}
            onClick={() => handleBadgeClick(badge)}
            onKeyDown={(e) => handleKeyDown(e, badge)}
            tabIndex={badge.link ? 0 : -1}
            role={badge.link ? "button" : "img"}
            aria-label={`${badge.name}: ${badge.description}${badge.verified ? ' (Verified)' : ''}`}
          >
            {/* Badge Icon */}
            <div className={`${config.icon} flex-shrink-0`}>
              <img
                src={badge.icon}
                alt={badge.name}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>

            {/* Badge Name (hidden on small sizes in horizontal layout) */}
            <span 
              className={`
                ${config.text} font-medium text-gray-700 text-center
                ${variant === 'horizontal' && size === 'small' ? 'sr-only' : ''}
              `}
            >
              {badge.name}
            </span>

            {/* Verified Indicator */}
            {badge.verified && (
              <motion.div
                className="absolute -top-1 -right-1"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <CheckCircle 
                  className="w-4 h-4 text-green-500 bg-white rounded-full"
                  aria-label="Verified"
                />
              </motion.div>
            )}

            {/* External Link Indicator */}
            {badge.link && (
              <ExternalLink 
                className="w-3 h-3 text-gray-400 flex-shrink-0"
                aria-hidden="true"
              />
            )}

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredBadge === badge.id && (
                <motion.div
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-20"
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg max-w-xs">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-400" />
                      <div>
                        <div className="font-medium text-sm">{badge.name}</div>
                        <div className={`${config.description} text-gray-300 mt-1`}>
                          {badge.description}
                        </div>
                        {badge.link && (
                          <div className="text-xs text-blue-400 mt-1">
                            Click to learn more
                          </div>
                        )}
                      </div>
                    </div>
                    {/* Tooltip Arrow */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                      <div className="border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Screen Reader Summary */}
      <div className="sr-only">
        Trust badges: {badges.length} certifications and guarantees displayed.
        {badges.filter(b => b.verified).length > 0 && 
          ` ${badges.filter(b => b.verified).length} verified badges.`
        }
        {badges.filter(b => b.link).length > 0 && 
          ` ${badges.filter(b => b.link).length} badges have additional information available.`
        }
      </div>
    </div>
  )
}

// Preset configurations for common use cases
export const TrustBadgePresets = {
  ecommerce: [
    {
      id: 'ssl-secure',
      name: 'SSL Secure',
      icon: '/icons/ssl-badge.svg',
      description: '256-bit SSL encryption protects your personal information',
      verified: true
    },
    {
      id: 'money-back',
      name: '30-Day Guarantee',
      icon: '/icons/money-back.svg',
      description: 'Full refund if you\'re not completely satisfied',
      verified: true
    },
    {
      id: 'bbb-rating',
      name: 'BBB A+ Rating',
      icon: '/icons/bbb-logo.svg',
      description: 'Accredited business with excellent customer service record',
      link: 'https://bbb.org/business-profile',
      verified: true
    }
  ],
  professional: [
    {
      id: 'iso-certified',
      name: 'ISO 27001',
      icon: '/icons/iso-27001.svg',
      description: 'Information security management system certified',
      link: 'https://iso.org/certification',
      verified: true
    },
    {
      id: 'gdpr-compliant',
      name: 'GDPR Compliant',
      icon: '/icons/gdpr-badge.svg',
      description: 'Full compliance with European data protection regulations',
      verified: true
    }
  ],
  security: [
    {
      id: 'verified-business',
      name: 'Verified Business',
      icon: '/icons/verified-badge.svg',
      description: 'Business identity verified by trusted third party',
      verified: true
    },
    {
      id: 'secure-payment',
      name: 'Secure Payments',
      icon: '/icons/secure-payment.svg',
      description: 'PCI DSS compliant payment processing',
      verified: true
    }
  ]
}

export default TrustBadges