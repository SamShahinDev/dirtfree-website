'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Camera, ChevronDown, ArrowRight } from 'lucide-react'

interface GalleryItem {
  id: string
  beforeImage: string
  afterImage: string
  service: string
  location: string
  testimonial: string
  customer: string
  category: string
}

const galleryItems: GalleryItem[] = [
  {
    id: '1',
    beforeImage: '/images/gallery/carpet-before-1.jpg',
    afterImage: '/images/gallery/carpet-after-1.jpg',
    service: 'Carpet Cleaning',
    location: 'Katy',
    testimonial: 'Amazing results! My carpets look brand new. The team was professional and the dry time was exactly as promised.',
    customer: 'Sarah M.',
    category: 'carpet'
  },
  {
    id: '2',
    beforeImage: '/images/gallery/tile-before-1.jpg',
    afterImage: '/images/gallery/tile-after-1.jpg',
    service: 'Tile & Grout',
    location: 'Sugar Land',
    testimonial: 'I didn\'t think my tile could ever look this good again. The transformation is incredible and worth every penny!',
    customer: 'Michael R.',
    category: 'tile'
  },
  {
    id: '3',
    beforeImage: '/images/gallery/pet-before-1.jpg',
    afterImage: '/images/gallery/pet-after-1.jpg',
    service: 'Pet Stain Removal',
    location: 'Cypress',
    testimonial: 'The pet stains and odors are completely gone. I\'m so impressed with the results and highly recommend their service.',
    customer: 'Jennifer L.',
    category: 'pet-stains'
  },
  {
    id: '4',
    beforeImage: '/images/gallery/upholstery-before-1.jpg',
    afterImage: '/images/gallery/upholstery-after-1.jpg',
    service: 'Upholstery Cleaning',
    location: 'The Woodlands',
    testimonial: 'My couch looks and smells amazing! They removed years of dirt and stains I thought were permanent.',
    customer: 'David K.',
    category: 'upholstery'
  },
  {
    id: '5',
    beforeImage: '/images/gallery/carpet-before-2.jpg',
    afterImage: '/images/gallery/carpet-after-2.jpg',
    service: 'Deep Carpet Clean',
    location: 'Houston',
    testimonial: 'Outstanding work! The difference is night and day. My whole house smells fresh and clean.',
    customer: 'Linda P.',
    category: 'carpet'
  },
  {
    id: '6',
    beforeImage: '/images/gallery/tile-before-2.jpg',
    afterImage: '/images/gallery/tile-after-2.jpg',
    service: 'Tile Restoration',
    location: 'Pearland',
    testimonial: 'The grout looks white again! I thought I would need to replace the tile, but they made it look new.',
    customer: 'Robert T.',
    category: 'tile'
  }
]

function GalleryCard({ item }: { item: GalleryItem }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300">
      {/* Before/After Images */}
      <div className="grid grid-cols-2 gap-px bg-gray-200">
        {/* Before */}
        <div className="relative aspect-[3/4] bg-gray-100">
          {!imageError ? (
            <Image
              src={item.beforeImage}
              alt={`Before ${item.service}`}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="text-center p-6">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-500 font-medium">
                  Photo Coming Soon
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {item.service} Example
                </p>
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md">
            Before
          </div>
        </div>

        {/* After */}
        <div className="relative aspect-[3/4] bg-gray-100">
          {!imageError ? (
            <Image
              src={item.afterImage}
              alt={`After ${item.service}`}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="text-center p-6">
                <Camera className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                <p className="text-sm text-blue-600 font-medium">
                  Photo Coming Soon
                </p>
                <p className="text-xs text-blue-400 mt-1">
                  {item.service} Result
                </p>
              </div>
            </div>
          )}
          <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md">
            After
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5">
        {/* Service & Location */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className="text-sm font-semibold text-blue-600">{item.service}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-xs">{item.location}</span>
          </div>
        </div>

        {/* Testimonial - Full Text */}
        <blockquote className="border-l-3 border-blue-200 pl-4 mb-3">
          <p className="text-sm text-gray-700 leading-relaxed mb-2">
            &quot;{item.testimonial}&quot;
          </p>
          <footer className="text-sm font-semibold text-gray-900">
            - {item.customer}
          </footer>
        </blockquote>

        {/* View Details Link */}
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 mt-3 group">
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )
}

export function BeforeAfterGallery() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [showAll, setShowAll] = useState(false)

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'carpet', label: 'Carpet' },
    { id: 'tile', label: 'Tile' },
    { id: 'upholstery', label: 'Upholstery' },
    { id: 'pet-stains', label: 'Pet Stains' },
  ]

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter)

  const displayedItems = showAll ? filteredItems : filteredItems.slice(0, 6)

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            See The Dirt Free Difference
          </h2>
          <p className="text-lg text-gray-600">
            Real results from real Houston homes
          </p>
        </div>

        {/* Modern Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
                activeFilter === filter.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-600 hover:text-blue-600'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedItems.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        {/* Show More Button */}
        {!showAll && filteredItems.length > 6 && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors inline-flex items-center gap-2"
            >
              Show More Results
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
