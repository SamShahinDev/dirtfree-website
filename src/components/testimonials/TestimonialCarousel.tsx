// src/components/testimonials/TestimonialCarousel.tsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, Calendar, MapPin } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/button';
import { Avatar } from '../ui/Avatar';

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  autoPlay?: boolean;
  showRating?: boolean;
}

interface Testimonial {
  id: string;
  customerName: string;
  customerLocation: string;
  serviceType: string;
  rating: number;
  quote: string;
  customerPhoto?: string;
  date: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
}

// Individual testimonial card component
const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, isActive }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <Card 
      className={`
        testimonial-card min-h-[400px] p-8 transition-all duration-500 ease-in-out
        ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
        relative overflow-hidden
      `}
      variant="elevated"
    >
      {/* Background decoration */}
      <div className="absolute top-4 right-4 opacity-10">
        <Quote size={48} className="text-primary-600" />
      </div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Rating stars */}
        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={20}
              className={`
                ${star <= testimonial.rating 
                  ? 'text-yellow-400 fill-current' 
                  : 'text-gray-300'
                }
                transition-colors duration-200
              `}
            />
          ))}
          <span className="ml-2 text-sm text-gray-600 font-medium">
            {testimonial.rating}/5
          </span>
        </div>

        {/* Quote */}
        <blockquote className="text-lg leading-relaxed text-gray-700 mb-6 flex-grow">
          "{testimonial.quote}"
        </blockquote>

        {/* Service type badge */}
        <div className="mb-6">
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
            {testimonial.serviceType}
          </span>
        </div>

        {/* Customer info */}
        <div className="flex items-center gap-4">
          <Avatar
            src={testimonial.customerPhoto}
            alt={testimonial.customerName}
            size="lg"
            fallback={testimonial.customerName.split(' ').map(n => n[0]).join('')}
          />
          
          <div className="flex-grow">
            <h4 className="font-semibold text-gray-900 mb-1">
              {testimonial.customerName}
            </h4>
            
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin size={14} />
                <span>{testimonial.customerLocation}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{formatDate(testimonial.date)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

// Main carousel component
export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  testimonials,
  autoPlay = true,
  showRating = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-advance functionality
  const startAutoPlay = useCallback(() => {
    if (!autoPlay || testimonials.length <= 1) return;
    
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
  }, [autoPlay, testimonials.length]);

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Initialize auto-play
  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }

    return stopAutoPlay;
  }, [isAutoPlaying, startAutoPlay, stopAutoPlay]);

  // Navigation functions
  const goToNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex(prev => prev === 0 ? testimonials.length - 1 : prev - 1);
  }, [testimonials.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Touch/swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious]);

  // Handle empty testimonials
  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No testimonials available</p>
      </div>
    );
  }

  return (
    <div className="testimonial-carousel w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          What Our Customers Say
        </h3>
        <p className="text-gray-600">
          Real experiences from satisfied customers
        </p>
      </div>

      {/* Carousel container */}
      <div 
        ref={containerRef}
        className="relative"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(autoPlay)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Testimonial cards */}
        <div className="relative min-h-[400px] overflow-hidden">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`
                absolute inset-0 transition-transform duration-500 ease-in-out
                ${index === currentIndex 
                  ? 'translate-x-0' 
                  : index < currentIndex 
                    ? '-translate-x-full' 
                    : 'translate-x-full'
                }
              `}
            >
              <TestimonialCard
                testimonial={testimonial}
                isActive={index === currentIndex}
              />
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        {testimonials.length > 1 && (
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </Button>
          </>
        )}
      </div>

      {/* Dots indicator */}
      {testimonials.length > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`
                w-3 h-3 rounded-full transition-all duration-200
                ${index === currentIndex 
                  ? 'bg-primary-600 scale-110' 
                  : 'bg-gray-300 hover:bg-gray-400'
                }
              `}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Auto-play controls */}
      {autoPlay && testimonials.length > 1 && (
        <div className="flex justify-center mt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-sm"
          >
            {isAutoPlaying ? 'Pause' : 'Play'} Auto-advance
          </Button>
        </div>
      )}

      {/* Summary stats */}
      {showRating && (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  className="text-yellow-400 fill-current"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">
              Average rating from {testimonials.length} customer{testimonials.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialCarousel;