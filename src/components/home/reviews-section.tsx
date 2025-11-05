'use client'

import { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, MapPin, Check, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Review {
  id: string
  name: string
  initials: string
  location: string
  rating: number
  text: string
  service: string
  date: string
  verified: boolean
}

const reviews: Review[] = [
  {
    id: '1',
    name: 'John D.',
    initials: 'JD',
    location: 'Katy, TX',
    rating: 5,
    text: 'Exceptional service from start to finish. The team arrived on time, explained the process, and my carpets look brand new. The truck-mounted system is incredibly powerful. Dry time was exactly as promised - 45 minutes!',
    service: 'Carpet Cleaning',
    date: 'Mar 14, 2025',
    verified: true
  },
  {
    id: '2',
    name: 'Sarah M.',
    initials: 'SM',
    location: 'Sugar Land, TX',
    rating: 5,
    text: 'I can\'t believe the difference! The pet stains I thought were permanent are completely gone. No odor at all. The technicians were professional and respectful of my home. Highly recommend!',
    service: 'Pet Stain Removal',
    date: 'Mar 11, 2025',
    verified: true
  },
  {
    id: '3',
    name: 'Michael R.',
    initials: 'MR',
    location: 'Cypress, TX',
    rating: 5,
    text: 'Outstanding work! My tile floors look like they did when we first moved in. The grout sealing was a great addition. Fair pricing and excellent customer service. Will definitely use again.',
    service: 'Tile & Grout Cleaning',
    date: 'Mar 9, 2025',
    verified: true
  },
  {
    id: '4',
    name: 'Jennifer L.',
    initials: 'JL',
    location: 'The Woodlands, TX',
    rating: 5,
    text: 'Professional, courteous, and thorough. They took extra care with our high-traffic areas and the results are amazing. Our carpets have never looked this good!',
    service: 'Carpet Deep Clean',
    date: 'Mar 7, 2025',
    verified: true
  },
  {
    id: '5',
    name: 'David K.',
    initials: 'DK',
    location: 'Pearland, TX',
    rating: 5,
    text: 'My couch looks and smells amazing! They removed years of dirt and stains I thought were permanent. The chemical-free process is perfect for our family with young kids.',
    service: 'Upholstery Cleaning',
    date: 'Mar 5, 2025',
    verified: true
  },
  {
    id: '6',
    name: 'Linda P.',
    initials: 'LP',
    location: 'Houston, TX',
    rating: 5,
    text: 'Outstanding work! The difference is night and day. My whole house smells fresh and clean. The team was respectful of our home and very professional.',
    service: 'Whole Home Cleaning',
    date: 'Mar 2, 2025',
    verified: true
  }
]

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-300 h-full flex flex-col">
      {/* Header with Avatar and Info */}
      <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
        {/* Avatar with gradient background */}
        <div className="relative flex-shrink-0">
          <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm sm:text-lg shadow-md">
            {review.initials}
          </div>
          {/* Verified badge */}
          {review.verified && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        {/* Name, Location, Rating */}
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-sm sm:text-base text-gray-900 mb-0.5 sm:mb-1">{review.name}</h4>
          <p className="text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2 flex items-center gap-1">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
            <span className="truncate">{review.location}</span>
          </p>
          {/* Star rating */}
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 sm:w-4 h-3 sm:h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
      </div>

      {/* Review Content */}
      <blockquote className="flex-1 mb-3 sm:mb-4">
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
          &quot;{review.text}&quot;
        </p>
      </blockquote>

      {/* Footer with Service and Date */}
      <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
          <span className="text-xs sm:text-sm font-medium text-blue-600 truncate">{review.service}</span>
        </div>
        <time className="text-xs text-gray-500 flex-shrink-0">{review.date}</time>
      </div>
    </div>
  )
}

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop')

  // Determine cards per page based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setScreenSize('mobile')
      } else if (window.innerWidth < 1024) {
        setScreenSize('tablet')
      } else {
        setScreenSize('desktop')
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const reviewsPerPage = screenSize === 'mobile' ? 1 : screenSize === 'tablet' ? 2 : 3
  const maxIndex = Math.max(0, reviews.length - reviewsPerPage)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, maxIndex])

  const handlePrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Integrated Rating */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            What Houston Homeowners Say
          </h2>

          {/* Rating Card - Integrated into header */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 lg:gap-8 bg-white rounded-xl border border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 shadow-sm w-full sm:w-auto max-w-full">
            <div className="text-center sm:border-r border-gray-200 sm:pr-6 lg:sm:pr-8 w-full sm:w-auto">
              <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">4.5</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 sm:w-5 h-4 sm:h-5 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-400 text-yellow-400 opacity-50'}`}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-gray-600">Based on 163 reviews</p>
            </div>

            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <Button asChild variant="outline" size="sm" className="border-2 w-full sm:w-auto">
                <a href="https://g.page/r/..." target="_blank" rel="noopener noreferrer">
                  <Star className="w-3.5 sm:w-4 h-3.5 sm:h-4 mr-2" />
                  Write a Review
                </a>
              </Button>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="w-4 h-4 rounded bg-gray-200"></div>
                <span>Google Reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="relative px-2 sm:px-4 md:px-8 lg:px-12">
          {/* Previous Button - Hidden on mobile, visible on tablet+ */}
          {screenSize !== 'mobile' && (
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="absolute left-0 lg:left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-blue-600 hover:text-blue-600 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Carousel Container */}
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / reviewsPerPage)}%)`,
              }}
            >
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="flex-shrink-0 px-2 sm:px-3"
                  style={{ width: `${100 / reviewsPerPage}%` }}
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          {/* Next Button - Hidden on mobile, visible on tablet+ */}
          {screenSize !== 'mobile' && (
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="absolute right-0 lg:right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-blue-600 hover:text-blue-600 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Carousel Dots - More prominent on mobile */}
        <div className={`flex justify-center gap-2 mt-6 sm:mt-8 ${screenSize === 'mobile' ? 'px-4' : ''}`}>
          {[...Array(maxIndex + 1)].map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAutoPlaying(false)
                setCurrentIndex(index)
              }}
              className={`rounded-full transition-all ${
                index === currentIndex
                  ? 'h-3 sm:h-2 w-8 bg-blue-600'
                  : 'h-3 sm:h-2 w-3 sm:w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Trust Signals */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">163</div>
            <div className="text-sm text-gray-600">Google Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">4.5★</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">95%</div>
            <div className="text-sm text-gray-600">5-Star Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">2,350+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
        </div>

        {/* View All Reviews Button */}
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50">
            <a href="/reviews" className="inline-flex items-center gap-2">
              View All Reviews
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
