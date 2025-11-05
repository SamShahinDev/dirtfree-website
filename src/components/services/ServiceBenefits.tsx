// src/components/services/ServiceBenefits.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { ServiceBenefit } from '@/types/services';

interface ServiceBenefitsProps {
  benefits: ServiceBenefit[];
  serviceTitle: string;
  loading?: boolean;
}

interface BenefitCardProps {
  benefit: ServiceBenefit;
  index: number;
  isVisible: boolean;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ benefit, index, isVisible }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Card
      className={`
        relative overflow-hidden cursor-pointer
        transform transition-all duration-500 ease-out
        ${isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-8 opacity-0'
        }
        ${(isHovered || isFocused) 
          ? 'scale-105 shadow-xl -translate-y-2' 
          : 'scale-100 shadow-md translate-y-0'
        }
        hover:shadow-xl focus-within:shadow-xl
        border border-gray-200 hover:border-blue-300
        focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-200
        bg-white hover:bg-gray-50
        group
      `}
      style={{
        transitionDelay: `${index * 100}ms`,
      }}
      tabIndex={0}
      role="article"
      aria-labelledby={`benefit-title-${index}`}
      aria-describedby={`benefit-description-${index}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          // Could trigger additional action here
        }
      }}
    >
      {/* Decorative background element */}
      <div 
        className={`
          absolute top-0 right-0 w-24 h-24 
          bg-gradient-to-bl from-blue-50 to-transparent
          transform transition-all duration-300
          ${(isHovered || isFocused) ? 'scale-150' : 'scale-100'}
          opacity-60
        `}
      />
      
      <div className="relative p-6 sm:p-8">
        {/* Icon Container */}
        <div className="mb-6 flex justify-center sm:justify-start">
          <div 
            className={`
              flex items-center justify-center
              w-16 h-16 rounded-full
              bg-gradient-to-br from-blue-500 to-blue-600
              transform transition-all duration-300
              ${(isHovered || isFocused) 
                ? 'rotate-6 scale-110 shadow-lg' 
                : 'rotate-0 scale-100'
              }
              group-hover:shadow-blue-200
            `}
          >
            <Icon
              name={benefit.icon}
              size={32}
              className="text-white"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Content */}
        <div className="text-center sm:text-left">
          <h3 
            id={`benefit-title-${index}`}
            className={`
              text-lg sm:text-xl font-semibold text-gray-900 mb-3
              transform transition-all duration-300
              ${(isHovered || isFocused) ? 'text-blue-600' : 'text-gray-900'}
            `}
          >
            {benefit.title}
          </h3>
          
          <p 
            id={`benefit-description-${index}`}
            className="text-gray-600 leading-relaxed text-sm sm:text-base"
          >
            {benefit.description}
          </p>
        </div>

        {/* Hover indicator */}
        <div 
          className={`
            absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600
            transform transition-all duration-300 ease-out
            ${(isHovered || isFocused) ? 'w-full' : 'w-0'}
          `}
        />
      </div>
    </Card>
  );
};

const BenefitCardSkeleton: React.FC<{ index: number }> = ({ index }) => (
  <Card 
    className="p-6 sm:p-8 animate-pulse"
    style={{ animationDelay: `${index * 100}ms` }}
  >
    {/* Icon skeleton */}
    <div className="mb-6 flex justify-center sm:justify-start">
      <div className="w-16 h-16 rounded-full bg-gray-200" />
    </div>
    
    {/* Content skeleton */}
    <div className="text-center sm:text-left">
      <div className="h-6 bg-gray-200 rounded mb-3 w-3/4 mx-auto sm:mx-0" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="h-4 bg-gray-200 rounded w-4/6" />
      </div>
    </div>
  </Card>
);

const ServiceBenefits: React.FC<ServiceBenefitsProps> = ({
  benefits,
  serviceTitle,
  loading = false
}) => {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (loading || !benefits.length) return;

    // Initialize visibility state
    setVisibleCards(new Array(benefits.length).fill(false));

    // Set up intersection observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [benefits.length, loading]);

  useEffect(() => {
    if (!observerRef.current || loading) return;

    // Observe all card elements
    const cardElements = containerRef.current?.querySelectorAll('[data-index]');
    cardElements?.forEach(el => observerRef.current?.observe(el));

    return () => {
      cardElements?.forEach(el => observerRef.current?.unobserve(el));
    };
  }, [benefits, loading]);

  if (loading) {
    return (
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header skeleton */}
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-4" />
            <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
          </div>

          {/* Grid skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <BenefitCardSkeleton key={index} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!benefits.length) {
    return (
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-200 flex items-center justify-center">
              <Icon name="info" size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No Benefits Available
            </h3>
            <p className="text-gray-600">
              Benefits information for this service is currently unavailable.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      className="py-12 sm:py-16 lg:py-20 bg-gray-50"
      aria-labelledby="benefits-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 
            id="benefits-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
          >
            Why Choose {serviceTitle}?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the key advantages and benefits that make our {serviceTitle.toLowerCase()} 
            service the right choice for your business needs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {benefits.map((benefit, index) => (
            <div
              key={`${benefit.id}-${index}`}
              data-index={index}
              className="flex"
            >
              <BenefitCard
                benefit={benefit}
                index={index}
                isVisible={visibleCards[index] || false}
              />
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-12 lg:mt-16">
          <p className="text-gray-600 mb-4">
            Ready to experience these benefits for your business?
          </p>
          <button
            className="
              inline-flex items-center px-6 py-3 
              bg-blue-600 hover:bg-blue-700 
              text-white font-medium rounded-lg
              transform transition-all duration-200
              hover:scale-105 hover:shadow-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            onClick={() => {
              // Handle CTA click - could scroll to contact form, open modal, etc.
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <Icon name="arrow-right" size={20} className="mr-2" />
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceBenefits;