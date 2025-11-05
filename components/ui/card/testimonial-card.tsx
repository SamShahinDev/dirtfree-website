// components/ui/card/testimonial-card.tsx
import React from 'react';
import Image from 'next/image';
import { Card } from './card';
import { Star, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TestimonialCardProps {
  customerName: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  image?: string;
  date?: string;
  className?: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  customerName,
  location,
  service,
  rating,
  quote,
  image,
  date,
  className,
}) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          'w-4 h-4',
          index < rating ? 'text-yellow-400 fill-current' : 'text-neutral-gray/30'
        )}
      />
    ));
  };

  return (
    <Card 
      variant="testimonial" 
      className={cn(
        'relative overflow-hidden',
        'before:content-["\\u201C"] before:absolute before:top-4 before:left-4',
        'before:text-4xl before:text-primary-blue/30 before:font-serif before:leading-none',
        className
      )}
    >
      <div className="relative z-10">
        {/* Quote */}
        <blockquote className="text-neutral-charcoal italic leading-relaxed mb-6 pl-6">
          "{quote}"
        </blockquote>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-4">
          {renderStars(rating)}
          <span className="ml-2 text-sm text-neutral-gray">
            {rating}.0 out of 5
          </span>
        </div>

        {/* Customer Info */}
        <div className="flex items-center space-x-4">
          {image && (
            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={image}
                alt={customerName}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h4 className="font-semibold text-neutral-charcoal">
              {customerName}
            </h4>
            <p className="text-sm text-neutral-gray">
              {location}
            </p>
            <p className="text-sm text-primary-blue font-medium">
              {service}
            </p>
          </div>
          {date && (
            <div className="text-xs text-neutral-gray">
              {new Date(date).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Decorative quote icon */}
        <div className="absolute bottom-4 right-4 opacity-10">
          <Quote className="w-8 h-8 text-primary-blue" />
        </div>
      </div>
    </Card>
  );
};