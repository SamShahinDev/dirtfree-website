import { Truck, Clock, Droplets, Award, Shield, CalendarCheck } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Truck-Powered Deep Clean',
    description: 'Diesel-powered equipment 10x stronger than portable units. Reaches deep into carpet fibers bottom to top, removing what others leave behind.',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: Clock,
    title: '30-Minute to 2-Hour Dry Time',
    description: 'Back on your carpets the same day. No 8-hour wait like competitors. Advanced extraction technology gets carpets cleaner and drier faster.',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    icon: Droplets,
    title: 'Chemical-Free Super Water',
    description: 'Safe for kids, pets, and environment. Molecular restructured water technology cleans deep without harsh chemicals or residue.',
    bgColor: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
  },
  {
    icon: Award,
    title: '36 Years in Houston',
    description: 'Family-owned since 1989. 2,350+ satisfied customers. Local team who knows Houston homes and the unique challenges of Texas climate.',
    bgColor: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    icon: Shield,
    title: 'Satisfaction Guaranteed',
    description: 'Not happy? We re-clean free. Licensed, bonded, and insured. Professional IICRC certified technicians you can trust in your home.',
    bgColor: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    icon: CalendarCheck,
    title: 'Same-Day Service Available',
    description: 'Book online 24/7 or call for emergency water damage response. Flexible scheduling including evenings to work with your schedule.',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Why Houston Trusts Dirt Free Carpet
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            36 years of superior cleaning with our proprietary truck-powered technology
          </p>

          {/* Stat Highlights */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1">36</div>
              <div className="text-xs sm:text-sm text-gray-600 font-semibold">Years in Business</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1">2,350+</div>
              <div className="text-xs sm:text-sm text-gray-600 font-semibold">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1">4.9★</div>
              <div className="text-xs sm:text-sm text-gray-600 font-semibold">Customer Rating</div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group bg-white p-7 sm:p-8 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl hover:border-blue-200 hover:scale-105 transition-all duration-300"
            >
              {/* Icon Container - Larger and Colorful */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 mb-6 rounded-xl flex items-center justify-center shadow-sm">
                {/* Colored background */}
                <div className={`absolute inset-0 ${benefit.bgColor} rounded-xl group-hover:scale-110 transition-transform duration-300`}></div>
                {/* Icon */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <benefit.icon className={`w-8 h-8 sm:w-9 sm:h-9 ${benefit.iconColor}`} />
                </div>
              </div>

              {/* Title - Larger and Bolder */}
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                {benefit.title}
              </h3>

              {/* Description - Better Readability */}
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed line-clamp-3">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA - Enhanced Button Style */}
        <div className="text-center mt-12 md:mt-14">
          <a
            href="/about"
            className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 sm:px-10 sm:py-4 rounded-lg hover:bg-blue-700 hover:shadow-lg transition-all duration-300 font-bold text-base sm:text-lg group shadow-md"
          >
            Learn About Our Process
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
