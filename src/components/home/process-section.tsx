import { Calendar, FileText, Sparkles, Home, CheckCircle2 } from 'lucide-react'

const processSteps = [
  {
    number: 1,
    icon: Calendar,
    title: 'Book Online or Call',
    description: 'Quick & easy scheduling. Choose your preferred date and time, or call us for same-day service.',
    features: [
      'Online booking 24/7',
      'Flexible scheduling',
      'Same-day available'
    ]
  },
  {
    number: 2,
    icon: FileText,
    title: 'Free Quote',
    description: 'Transparent, no-pressure pricing. We provide upfront estimates with no hidden fees.',
    features: [
      'Free in-home quotes',
      'No obligation',
      'Clear pricing'
    ]
  },
  {
    number: 3,
    icon: Sparkles,
    title: 'Deep Clean & Inspect',
    description: 'Truck-powered equipment technology delivers superior results. We inspect to ensure your satisfaction.',
    features: [
      'Truck-mounted power',
      'Professional technicians',
      'Quality inspection'
    ]
  },
  {
    number: 4,
    icon: Home,
    title: 'Enjoy Clean Home',
    description: '30-minute to 2-hour dry time means you can get back on your carpets the same day.',
    features: [
      'Fast dry time',
      'No residue',
      '100% satisfaction'
    ]
  }
]

export function ProcessSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Simple Process, Exceptional Results
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From booking to beautiful carpets in 4 easy steps
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="group relative bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                {step.number}
              </div>

              {/* Icon Container */}
              <div className="relative w-14 h-14 mb-5">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl group-hover:from-blue-100 group-hover:to-blue-200 transition-colors"></div>
                <div className="relative w-full h-full flex items-center justify-center">
                  <step.icon className="w-7 h-7 text-blue-600" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {step.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2">
                {step.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
