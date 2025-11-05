'use client'

import Link from 'next/link'
import { MapPin, Clock, ChevronRight, Star, Zap, Users, ArrowRight, Search, Phone, HelpCircle, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ServiceArea {
  slug: string
  name: string
  travelTime: string
  customerCount: number
  popular: boolean
  featured?: boolean
  sameDay: boolean
}

const serviceAreas: ServiceArea[] = [
  {
    slug: 'houston',
    name: 'Houston',
    travelTime: '45 min',
    customerCount: 850,
    popular: true,
    featured: true,
    sameDay: true,
  },
  {
    slug: 'katy',
    name: 'Katy',
    travelTime: '30 min',
    customerCount: 420,
    popular: true,
    sameDay: true,
  },
  {
    slug: 'sugar-land',
    name: 'Sugar Land',
    travelTime: '35 min',
    customerCount: 310,
    popular: true,
    sameDay: true,
  },
  {
    slug: 'cypress',
    name: 'Cypress',
    travelTime: '40 min',
    customerCount: 280,
    popular: true,
    sameDay: true,
  },
  {
    slug: 'spring',
    name: 'Spring',
    travelTime: '50 min',
    customerCount: 190,
    popular: false,
    sameDay: true,
  },
  {
    slug: 'the-woodlands',
    name: 'The Woodlands',
    travelTime: '55 min',
    customerCount: 165,
    popular: false,
    sameDay: false,
  },
  {
    slug: 'tomball',
    name: 'Tomball',
    travelTime: '45 min',
    customerCount: 145,
    popular: false,
    sameDay: true,
  },
  {
    slug: 'pearland',
    name: 'Pearland',
    travelTime: '40 min',
    customerCount: 230,
    popular: false,
    sameDay: true,
  },
]

export function ServiceAreasSection() {
  const handleZipCheck = () => {
    // Scroll to the ZIP checker section
    const zipSection = document.getElementById('zip-checker')
    if (zipSection) {
      zipSection.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })

      // Focus the input field after scrolling
      setTimeout(() => {
        const input = zipSection.querySelector('input')
        if (input) {
          input.focus()
        }
      }, 500)
    }
  }

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Proudly Serving Greater Houston
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From Katy to Kingwood, Pearland to Cypress - professional carpet cleaning across 30+ communities
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: Interactive Map */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              {/* Map Header */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Our Service Coverage
                </h3>
                <p className="text-sm text-gray-600">
                  Interactive map showing our Houston service area
                </p>
              </div>

              {/* Google Maps Embed */}
              <div className="aspect-[4/3] bg-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d442396.6!2d-95.662!3d29.817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02def365053b!2sHouston%2C%20TX!5e0!3m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dirt Free Carpet Service Area Map"
                />
              </div>

              {/* Coverage Stats */}
              <div className="grid grid-cols-3 divide-x divide-gray-200 border-t border-gray-200">
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">30+</div>
                  <div className="text-xs text-gray-600">Areas Covered</div>
                </div>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">45 min</div>
                  <div className="text-xs text-gray-600">Avg Response</div>
                </div>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">Same Day</div>
                  <div className="text-xs text-gray-600">Most Areas</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Service Areas List */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Primary Service Areas
              </h3>
              <span className="text-sm text-gray-600">
                {serviceAreas.length} locations
              </span>
            </div>

            <div className="space-y-3">
              {serviceAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/service-areas/${area.slug}`}
                  className="group block bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md hover:border-blue-200 transition-all duration-200"
                >
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center group-hover:from-blue-100 group-hover:to-blue-200 transition-colors">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {area.name}
                        </h4>
                        {area.popular && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                            Popular
                          </span>
                        )}
                        {area.featured && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            <Star className="w-3 h-3 mr-1 fill-green-700" />
                            Top Rated
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Avg. {area.travelTime}</span>
                        </div>

                        {area.sameDay && (
                          <div className="flex items-center gap-1.5 text-green-600">
                            <Zap className="w-3.5 h-3.5" />
                            <span className="text-xs font-medium">Same-day available</span>
                          </div>
                        )}

                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5" />
                          <span className="text-xs">{area.customerCount}+ served</span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </Link>
              ))}
            </div>

            {/* View All Button */}
            <div className="mt-6">
              <Button asChild variant="outline" className="w-full border-2 hover:border-blue-600 hover:bg-blue-50">
                <Link href="/service-areas" className="inline-flex items-center justify-center gap-2">
                  View All Service Areas & Coverage Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom CTA - Enhanced Banner */}
        <div className="mt-16">
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-slate-800 rounded-2xl p-8 md:p-12">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-600/20 rounded-full blur-3xl"></div>

            {/* Content */}
            <div className="relative max-w-3xl mx-auto text-center">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>

              {/* Headline */}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Not Sure If We Serve Your Area?
              </h3>

              {/* Description */}
              <p className="text-lg text-blue-50 mb-8 max-w-2xl mx-auto">
                We&apos;re continuously expanding! Give us a call or check your ZIP code - we may be able to accommodate you even if your area isn&apos;t listed.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={handleZipCheck}
                  className="bg-white text-blue-700 hover:bg-blue-50 font-semibold shadow-lg"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Check Your ZIP Code
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm font-semibold"
                >
                  <a href="tel:7137302782">
                    <Phone className="w-5 h-5 mr-2" />
                    Call (713) 730-2782
                  </a>
                </Button>
              </div>

              {/* Trust signal */}
              <p className="mt-6 text-sm text-blue-100">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  We respond to all inquiries within 2 hours during business hours
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
