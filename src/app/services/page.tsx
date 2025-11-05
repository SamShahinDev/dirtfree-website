import { Metadata } from 'next'
import Link from 'next/link'
import { 
  Home, 
  Building2, 
  Sparkles, 
  ArrowRight, 
  Star,
  CheckCircle,
  TrendingUp
} from 'lucide-react'

// TypeScript Interfaces
interface ServicesPageProps {}

interface ServiceCategory {
  name: string
  description: string
  services: ServiceOverview[]
  icon: string
  id: string
}

interface ServiceOverview {
  slug: string
  name: string
  description: string
  icon: string
  startingPrice: string
  popular?: boolean
  features: string[]
}

// Service Data
const serviceCategories: ServiceCategory[] = [
  {
    id: 'residential',
    name: 'Residential Services',
    description: 'Professional cleaning services for your home and family',
    icon: 'Home',
    services: [
      {
        slug: 'house-cleaning',
        name: 'Regular House Cleaning',
        description: 'Weekly, bi-weekly, or monthly cleaning to keep your home spotless',
        icon: 'Home',
        startingPrice: '$89',
        popular: true,
        features: ['All rooms cleaned', 'Eco-friendly products', 'Insured staff']
      },
      {
        slug: 'deep-cleaning',
        name: 'Deep Cleaning',
        description: 'Comprehensive one-time cleaning for move-ins, move-outs, or seasonal refresh',
        icon: 'Sparkles',
        startingPrice: '$149',
        features: ['Inside appliances', 'Baseboards & windows', 'Cabinet interiors']
      },
      {
        slug: 'move-cleaning',
        name: 'Move-In/Out Cleaning',
        description: 'Thorough cleaning for property transitions and fresh starts',
        icon: 'TrendingUp',
        startingPrice: '$179',
        features: ['Empty home cleaning', 'Deposit guarantee', 'Same-day service']
      }
    ]
  },
  {
    id: 'commercial',
    name: 'Commercial Services',
    description: 'Reliable cleaning solutions for businesses and offices',
    icon: 'Building2',
    services: [
      {
        slug: 'office-cleaning',
        name: 'Office Cleaning',
        description: 'Daily, weekly, or custom cleaning schedules for professional environments',
        icon: 'Building2',
        startingPrice: '$45',
        popular: true,
        features: ['Flexible scheduling', 'Professional staff', 'Supply management']
      },
      {
        slug: 'retail-cleaning',
        name: 'Retail Space Cleaning',
        description: 'Maintain a welcoming environment for your customers',
        icon: 'CheckCircle',
        startingPrice: '$65',
        features: ['Off-hours cleaning', 'Display care', 'Floor maintenance']
      },
      {
        slug: 'medical-cleaning',
        name: 'Medical Facility Cleaning',
        description: 'Specialized sanitization for healthcare environments',
        icon: 'Star',
        startingPrice: '$95',
        features: ['Medical-grade disinfection', 'OSHA compliance', 'Biohazard handling']
      }
    ]
  },
  {
    id: 'specialty',
    name: 'Specialty Services',
    description: 'Specialized cleaning for unique needs and situations',
    icon: 'Sparkles',
    services: [
      {
        slug: 'post-construction',
        name: 'Post-Construction Cleanup',
        description: 'Professional cleanup after renovation or construction projects',
        icon: 'Building2',
        startingPrice: '$199',
        features: ['Debris removal', 'Dust elimination', 'Safety compliance']
      },
      {
        slug: 'carpet-cleaning',
        name: 'Carpet & Upholstery',
        description: 'Deep cleaning and stain removal for carpets and furniture',
        icon: 'Home',
        startingPrice: '$79',
        popular: true,
        features: ['Steam cleaning', 'Stain treatment', 'Fast drying']
      },
      {
        slug: 'window-cleaning',
        name: 'Window Cleaning',
        description: 'Interior and exterior window cleaning for crystal-clear views',
        icon: 'Sparkles',
        startingPrice: '$49',
        features: ['Inside & outside', 'Screen cleaning', 'Streak-free finish']
      }
    ]
  }
]

// Icon mapping component
const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  const icons = {
    Home: Home,
    Building2: Building2,
    Sparkles: Sparkles,
    CheckCircle: CheckCircle,
    Star: Star,
    TrendingUp: TrendingUp
  }
  
  const Icon = icons[name as keyof typeof icons] || Home
  return <Icon className={className} />
}

// SEO Metadata
export const metadata: Metadata = {
  title: 'Professional Cleaning Services | Residential & Commercial | CleanPro',
  description: 'Comprehensive cleaning services for homes and businesses. House cleaning, office cleaning, deep cleaning, and specialty services. Get your free quote today!',
  keywords: 'cleaning services, house cleaning, office cleaning, residential cleaning, commercial cleaning, deep cleaning, move out cleaning',
  openGraph: {
    title: 'Professional Cleaning Services | CleanPro',
    description: 'Trusted cleaning services for residential and commercial properties. Professional, reliable, and affordable.',
    type: 'website',
  },
  alternates: {
    canonical: '/services'
  }
}

export default function ServicesPage({}: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Professional Cleaning
              <span className="text-blue-600 block">Services</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              From residential homes to commercial spaces, we provide comprehensive 
              cleaning solutions tailored to your specific needs
            </p>
            
            {/* Quick Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {serviceCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="inline-flex items-center px-6 py-3 bg-white rounded-full 
                           shadow-md hover:shadow-lg transition-all duration-300 
                           border-2 border-transparent hover:border-blue-200
                           text-gray-700 hover:text-blue-600"
                >
                  <IconComponent 
                    name={category.icon} 
                    className="w-5 h-5 mr-2" 
                  />
                  {category.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {serviceCategories.map((category, categoryIndex) => (
            <div 
              key={category.id}
              id={category.id}
              className="mb-24 scroll-mt-32"
            >
              {/* Category Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 
                              bg-blue-600 text-white rounded-full mb-6">
                  <IconComponent 
                    name={category.icon} 
                    className="w-8 h-8" 
                  />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  {category.name}
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  {category.description}
                </p>
              </div>

              {/* Service Cards */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.services.map((service) => (
                  <div 
                    key={service.slug}
                    className="bg-white rounded-2xl shadow-xl hover:shadow-2xl 
                             transition-all duration-300 overflow-hidden group
                             border border-gray-100 hover:border-blue-200"
                  >
                    {/* Card Header */}
                    <div className="p-8 pb-4">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center 
                                        justify-center mr-4 group-hover:bg-blue-600 
                                        transition-colors duration-300">
                            <IconComponent 
                              name={service.icon} 
                              className="w-6 h-6 text-blue-600 group-hover:text-white 
                                       transition-colors duration-300" 
                            />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {service.name}
                            </h3>
                            {service.popular && (
                              <span className="inline-flex items-center px-3 py-1 
                                             rounded-full text-xs font-medium 
                                             bg-yellow-100 text-yellow-800">
                                <Star className="w-3 h-3 mr-1" />
                                Most Popular
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Footer */}
                    <div className="px-8 pb-8">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <span className="text-sm text-gray-500">Starting from</span>
                          <div className="text-3xl font-bold text-gray-900">
                            {service.startingPrice}
                            <span className="text-lg text-gray-500 font-normal">/visit</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Link 
                          href={`/services/${service.slug}`}
                          className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl 
                                   font-semibold text-center hover:bg-blue-700 
                                   transition-colors duration-300 group/btn"
                        >
                          <span className="flex items-center justify-center">
                            Learn More
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 
                                                 transition-transform duration-300" />
                          </span>
                        </Link>
                        <Link
                          href="/quote"
                          className="px-6 py-3 border-2 border-blue-600 text-blue-600 
                                   rounded-xl font-semibold hover:bg-blue-50 
                                   transition-colors duration-300"
                        >
                          Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get a free, no-obligation quote for any of our services. 
            We'll customize a cleaning plan that fits your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/quote"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 
                       rounded-xl font-bold hover:bg-gray-50 transition-colors 
                       duration-300 group"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 
                                   transition-transform duration-300" />
            </Link>
            <Link 
              href="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white 
                       text-white rounded-xl font-bold hover:bg-white hover:text-blue-600 
                       transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Professional Cleaning Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": "CleanPro Cleaning Services"
            },
            "serviceType": "Cleaning Service",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Cleaning Services",
              "itemListElement": serviceCategories.flatMap(category => 
                category.services.map(service => ({
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": service.name,
                    "description": service.description
                  }
                }))
              )
            }
          })
        }}
      />
    </div>
  )
}