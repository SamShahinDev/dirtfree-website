import { Button } from '@/components/ui/button'
import { Phone, ArrowRight, CheckCircle, Zap, ThumbsUp, Award, BadgeCheck, Shield } from 'lucide-react'
import Link from 'next/link'

export function FinalCTASection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100"></div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-slate-200/40 rounded-full blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Trust Badge - Subtle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-2 shadow-sm">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className="text-sm font-semibold text-gray-900">36 Years of Excellence</span>
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Ready for Cleaner, Healthier Carpets?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join 2,350+ happy Houston customers. Book your appointment in 60 seconds.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          {/* Primary */}
          <Button
            asChild
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-9 py-[22px] h-auto rounded-xl shadow-sm hover:shadow-md transition-all text-[15px]"
          >
            <Link href="/quote" className="inline-flex items-center">
              Get Free Quote
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>

          {/* Secondary */}
          <Button
            asChild
            variant="outline"
            className="border-2 border-gray-200 hover:border-gray-300 text-gray-900 hover:bg-gray-50 font-semibold px-9 py-[22px] h-auto rounded-xl transition-all text-[15px]"
          >
            <a href="tel:7137302782" className="inline-flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              (713) 730-2782
            </a>
          </Button>
        </div>

        {/* Features Grid - Refined */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 mb-1">Online Booking</div>
                <div className="text-sm text-gray-600">Available 24/7</div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 mb-1">Same-Day Service</div>
                <div className="text-sm text-gray-600">Most areas</div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <ThumbsUp className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 mb-1">No Pressure</div>
                <div className="text-sm text-gray-600">Free quotes</div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 mb-1">100% Guarantee</div>
                <div className="text-sm text-gray-600">Satisfaction promised</div>
              </div>
            </div>
          </div>

        </div>

        {/* Trust Badges - More Prominent */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-gray-200">
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium">Licensed, Insured & BBB Accredited</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-gray-300"></div>
          <div className="flex items-center gap-2 text-gray-700">
            <BadgeCheck className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium">IICRC Certified Technicians</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-gray-300"></div>
          <div className="flex items-center gap-2 text-gray-700">
            <Shield className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium">Family Owned Since 1989</span>
          </div>
        </div>

      </div>
    </section>
  )
}
