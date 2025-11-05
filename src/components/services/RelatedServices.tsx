// src/components/services/RelatedServices.tsx
import React from 'react'
import { Card } from '../common/Card'
import { useServiceNavigation } from '../../hooks/useServiceNavigation'
import { formatCurrency } from '../../utils/formatters'
import './RelatedServices.scss'

interface RelatedService {
  id: string
  name: string
  slug: string
  description: string
  image: string
  price: number
  duration: number
  category: string
  popularity: number
  bundleDiscount?: number
  isPromoted?: boolean
}

interface RelatedServicesProps {
  currentService: string
  relatedServices: RelatedService[]
  maxDisplay?: number
}

interface RelatedServiceCardProps {
  service: RelatedService
  priority: 'primary' | 'secondary'
  onServiceClick: (slug: string) => void
}

const RelatedServiceCard: React.FC<RelatedServiceCardProps> = ({
  service,
  priority,
  onServiceClick
}) => {
  const cardSize = priority === 'primary' ? 'large' : 'medium'
  
  const handleClick = () => {
    onServiceClick(service.slug)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  return (
    <Card
      size={cardSize}
      variant={service.isPromoted ? 'highlighted' : 'default'}
      className={`related-service-card related-service-card--${priority}`}
      onClick={handleClick}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="button"
      aria-label={`Book ${service.name} service`}
    >
      <div className="related-service-card__image-container">
        <img
          src={service.image}
          alt={service.name}
          className="related-service-card__image"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = '/images/service-placeholder.jpg'
          }}
        />
        {service.bundleDiscount && (
          <div className="related-service-card__badge">
            {service.bundleDiscount}% off when bundled
          </div>
        )}
        {service.isPromoted && (
          <div className="related-service-card__promoted-badge">
            Popular Choice
          </div>
        )}
      </div>

      <div className="related-service-card__content">
        <h3 className="related-service-card__title">{service.name}</h3>
        <p className="related-service-card__description">
          {service.description}
        </p>

        <div className="related-service-card__details">
          <div className="related-service-card__pricing">
            {service.bundleDiscount ? (
              <div className="related-service-card__bundle-pricing">
                <span className="related-service-card__original-price">
                  {formatCurrency(service.price)}
                </span>
                <span className="related-service-card__bundle-price">
                  {formatCurrency(service.price * (1 - service.bundleDiscount / 100))}
                </span>
              </div>
            ) : (
              <span className="related-service-card__price">
                {formatCurrency(service.price)}
              </span>
            )}
          </div>
          
          <div className="related-service-card__duration">
            {service.duration} min
          </div>
        </div>

        <button
          className="related-service-card__cta"
          onClick={(e) => {
            e.stopPropagation()
            handleClick()
          }}
          aria-label={`Learn more about ${service.name}`}
        >
          Learn More
        </button>
      </div>
    </Card>
  )
}

export const RelatedServices: React.FC<RelatedServicesProps> = ({
  currentService,
  relatedServices,
  maxDisplay = 6
}) => {
  const { navigateToService } = useServiceNavigation()

  // Smart algorithm to sort and prioritize related services
  const getSmartRelatedServices = (): RelatedService[] => {
    if (!relatedServices.length) return []

    // Score each service based on multiple factors
    const scoredServices = relatedServices.map(service => {
      let score = 0

      // Base popularity score (0-40 points)
      score += Math.min(service.popularity * 4, 40)

      // Category relevance bonus (0-30 points)
      const currentServiceData = relatedServices.find(s => s.slug === currentService)
      if (currentServiceData && service.category === currentServiceData.category) {
        score += 30
      }

      // Bundle discount bonus (0-20 points)
      if (service.bundleDiscount) {
        score += 20
      }

      // Promoted service bonus (0-10 points)
      if (service.isPromoted) {
        score += 10
      }

      return { ...service, score }
    })

    // Sort by score and return top results
    return scoredServices
      .sort((a, b) => b.score - a.score)
      .slice(0, maxDisplay)
  }

  const smartRelatedServices = getSmartRelatedServices()

  // Assign priorities based on position and score
  const getServicePriority = (index: number, service: RelatedService & { score: number }): 'primary' | 'secondary' => {
    if (index < 2 && service.score > 60) return 'primary'
    return 'secondary'
  }

  const handleServiceClick = (slug: string) => {
    navigateToService(slug)
  }

  if (!smartRelatedServices.length) {
    return null
  }

  const hasBundle = smartRelatedServices.some(service => service.bundleDiscount)

  return (
    <section className="related-services" aria-labelledby="related-services-title">
      <div className="related-services__header">
        <h2 id="related-services-title" className="related-services__title">
          Customers Also Book
        </h2>
        {hasBundle && (
          <p className="related-services__subtitle">
            Save more when you bundle services together
          </p>
        )}
      </div>

      <div className="related-services__grid">
        {smartRelatedServices.map((service, index) => (
          <RelatedServiceCard
            key={service.id}
            service={service}
            priority={getServicePriority(index, service as RelatedService & { score: number })}
            onServiceClick={handleServiceClick}
          />
        ))}
      </div>

      <div className="related-services__footer">
        <p className="related-services__help-text">
          Need help choosing? Our stylists can recommend the perfect combination for you.
        </p>
        <button 
          className="related-services__consultation-btn"
          onClick={() => navigateToService('consultation')}
        >
          Book Free Consultation
        </button>
      </div>
    </section>
  )
}

export default RelatedServices