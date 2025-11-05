// src/components/services/ServicePricing.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/button';
import './ServicePricing.css';

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  unit: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: string[];
  limitations?: string[];
  isPopular?: boolean;
  badge?: string;
  ctaText?: string;
}

export interface ServicePricingProps {
  pricing: PricingTier[];
  serviceSlug: string;
  onSelectPackage: (tier: PricingTier) => void;
}

export interface PricingCardProps {
  tier: PricingTier;
  isPopular: boolean;
  onSelect: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ tier, isPopular, onSelect }) => {
  const formatPrice = (price: number) => {
    if (price === 0) return 'Free';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <Card 
      className={`pricing-card ${isPopular ? 'pricing-card--popular' : ''}`}
      hover
    >
      {isPopular && (
        <div className="pricing-card__badge">
          <span className="pricing-card__badge-text">
            {tier.badge || 'Most Popular'}
          </span>
        </div>
      )}

      <div className="pricing-card__header">
        <h3 className="pricing-card__title">{tier.name}</h3>
        <div className="pricing-card__price">
          <span className="pricing-card__price-amount">
            {formatPrice(tier.price)}
          </span>
          <span className="pricing-card__price-unit">
            {tier.unit}
            {tier.period && <span className="pricing-card__price-period">/{tier.period}</span>}
          </span>
        </div>
        <p className="pricing-card__description">{tier.description}</p>
      </div>

      <div className="pricing-card__content">
        <div className="pricing-card__features">
          <h4 className="pricing-card__features-title">What's included:</h4>
          <ul className="pricing-card__features-list">
            {tier.features.map((feature, index) => (
              <li 
                key={index} 
                className={`pricing-card__feature ${
                  tier.highlighted?.includes(feature) ? 'pricing-card__feature--highlighted' : ''
                }`}
              >
                <svg
                  className="pricing-card__feature-icon"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {tier.limitations && tier.limitations.length > 0 && (
            <>
              <h4 className="pricing-card__limitations-title">Limitations:</h4>
              <ul className="pricing-card__limitations-list">
                {tier.limitations.map((limitation, index) => (
                  <li key={index} className="pricing-card__limitation">
                    <svg
                      className="pricing-card__limitation-icon"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{limitation}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="pricing-card__footer">
        <Button
          variant={isPopular ? 'primary' : 'outline'}
          size="lg"
          fullWidth
          onClick={onSelect}
          className="pricing-card__cta"
        >
          {tier.ctaText || 'Get Started'}
        </Button>
      </div>
    </Card>
  );
};

export const ServicePricing: React.FC<ServicePricingProps> = ({
  pricing,
  serviceSlug,
  onSelectPackage
}) => {
  // Find if any tier is marked as popular, otherwise mark the middle one
  const hasPopular = pricing.some(tier => tier.isPopular);
  const middleIndex = Math.floor(pricing.length / 2);

  const handleSelectPackage = (tier: PricingTier) => {
    onSelectPackage(tier);
  };

  if (!pricing || pricing.length === 0) {
    return (
      <div className="service-pricing service-pricing--empty">
        <p className="service-pricing__empty-message">
          No pricing information available at the moment.
        </p>
      </div>
    );
  }

  return (
    <section className="service-pricing" data-service={serviceSlug}>
      <div className="service-pricing__container">
        <div className="service-pricing__header">
          <h2 className="service-pricing__title">Choose Your Package</h2>
          <p className="service-pricing__subtitle">
            Select the perfect plan for your needs. All packages include our standard quality guarantee.
          </p>
        </div>

        <div className={`service-pricing__grid service-pricing__grid--${pricing.length}-col`}>
          {pricing.map((tier, index) => {
            const isPopular = tier.isPopular || (!hasPopular && index === middleIndex);
            
            return (
              <PricingCard
                key={tier.id}
                tier={tier}
                isPopular={isPopular}
                onSelect={() => handleSelectPackage(tier)}
              />
            );
          })}
        </div>

        <div className="service-pricing__footer">
          <p className="service-pricing__note">
            All prices are estimates. Final pricing may vary based on specific requirements.
            <br />
            <Button variant="link" size="sm">
              Contact us for custom pricing
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicePricing;