import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Home, Grid3x3, Armchair, Wind, Droplets, AlertCircle, Star } from 'lucide-react'

const services = [
  {
    title: 'Carpet Cleaning',
    slug: 'carpet-cleaning',
    image: '/images/services/carpet-cleaning.jpg',
    description: 'Deep clean with truck-powered equipment. 30-minute dry time.',
    price: 'Starting at $35/room',
    popular: true,
    icon: Home,
    accentColor: 'border-blue-500',
    badgeColor: 'bg-gradient-to-r from-yellow-400 to-orange-500',
  },
  {
    title: 'Tile & Grout Cleaning',
    slug: 'tile-grout',
    image: '/images/services/tile-grout.jpg',
    description: 'Restore your tile floors to like-new condition with our deep cleaning.',
    price: 'Starting at $0.75/sq ft',
    popular: false,
    icon: Grid3x3,
    accentColor: 'border-cyan-500',
    badgeColor: 'bg-blue-600',
  },
  {
    title: 'Upholstery Cleaning',
    slug: 'upholstery-cleaning',
    image: '/images/services/upholstery.jpg',
    description: 'Refresh furniture with safe, effective cleaning methods.',
    price: 'Starting at $75/piece',
    popular: false,
    icon: Armchair,
    accentColor: 'border-purple-500',
    badgeColor: 'bg-blue-600',
  },
  {
    title: 'Air Duct Cleaning',
    slug: 'air-duct',
    image: '/images/services/air-duct.jpg',
    description: 'Improve indoor air quality and HVAC efficiency.',
    price: 'Contact for pricing',
    popular: false,
    icon: Wind,
    accentColor: 'border-green-500',
    badgeColor: 'bg-blue-600',
  },
  {
    title: 'Pet Stain & Odor Removal',
    slug: 'pet-stain-removal',
    image: '/images/services/pet-stain.jpg',
    description: 'Eliminate pet stains and odors with enzyme treatment.',
    price: 'Starting at $50/area',
    popular: true,
    icon: Droplets,
    accentColor: 'border-orange-500',
    badgeColor: 'bg-gradient-to-r from-yellow-400 to-orange-500',
  },
  {
    title: 'Water Damage Restoration',
    slug: 'water-damage-restoration',
    image: '/images/services/water-damage.jpg',
    description: '24/7 emergency response for water damage situations.',
    price: 'Emergency call-out',
    popular: false,
    icon: AlertCircle,
    accentColor: 'border-red-500',
    badgeColor: 'bg-blue-600',
  },
]

export function FeaturedServices() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Our Professional Cleaning Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Comprehensive solutions for every cleaning need
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border-l-4 ${service.accentColor} hover:scale-105`}
              >
                {/* Image Container - Cleaner with less overlay */}
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Lighter Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-slate-900/20 to-transparent" />

                  {/* Popular Badge - Enhanced */}
                  {service.popular && (
                    <div className={`absolute top-4 right-4 ${service.badgeColor} text-gray-900 font-bold text-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2`}>
                      <Star className="w-4 h-4 fill-current" />
                      Most Popular
                    </div>
                  )}
                </div>

                {/* Content - No overlay, cleaner layout */}
                <div className="p-6 sm:p-7">
                  {/* Icon and Title Row */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0 group-hover:bg-gray-200 transition-colors">
                      <IconComponent className="w-6 h-6 text-gray-700" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 line-clamp-2 mt-1">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-700 mb-4 leading-relaxed line-clamp-2 min-h-[2.5rem]">
                    {service.description}
                  </p>

                  {/* Price - More Prominent */}
                  <div className="mb-5 pb-5 border-t border-gray-200">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">
                      Pricing
                    </p>
                    <p className="text-lg sm:text-xl font-bold text-blue-600">
                      {service.price}
                    </p>
                  </div>

                  {/* Learn More Button */}
                  <button className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-sm sm:text-base group/btn transition-colors">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Link>
            )
          })}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 md:mt-14">
          <Button asChild size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
            <Link href="/services">
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
