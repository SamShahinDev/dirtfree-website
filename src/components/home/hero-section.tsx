'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Phone, ArrowRight, Truck, Clock, Award, Star, Users, CheckCircle, Shield } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 pt-12 sm:pt-14 lg:pt-16">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(51 65 85) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12 lg:py-14">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start lg:items-center min-h-auto">

          {/* LEFT SIDE: Content */}
          <div className="relative z-10 space-y-4 sm:space-y-5 lg:space-y-4 text-center lg:text-left">
          {/* Announcement Badge */}
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-gray-200">
            <div className="relative flex items-center">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            </div>
            <span className="text-sm font-semibold text-gray-800">Available Today • Same-Day Service</span>
          </div>

          {/* Main Heading - Optimized for Mobile */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
            Houston&apos;s #1<br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              Carpet Cleaning
            </span>
            <span className="block text-lg sm:text-2xl md:text-3xl font-semibold text-gray-700 mt-2">
              Since 1989
            </span>
          </h1>

          {/* Icon-Enhanced Subtitle - Enhanced for Mobile */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-3 sm:gap-4 lg:gap-3 pt-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm sm:text-base md:text-lg text-gray-700 font-bold">Truck-Powered Deep Clean</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-400"></div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm sm:text-base md:text-lg text-gray-700 font-bold">30-Min to 2-Hr Dry Time</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-400"></div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm sm:text-base md:text-lg text-gray-700 font-bold">36 Years of Excellence</span>
            </div>
          </div>

          {/* Social Proof Stats Card - Enhanced for Mobile */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 sm:p-5 lg:p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-3 sm:gap-4 lg:gap-3">
              {/* Star Rating */}
              <div className="flex flex-col items-center sm:items-start gap-1.5">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-2xl lg:text-2xl font-bold text-gray-900">4.9/5</div>
                  <span className="text-xs text-gray-600">(500+ Reviews)</span>
                </div>
              </div>
              <div className="hidden sm:block w-px h-12 lg:h-10 bg-blue-200"></div>
              {/* Customer Count */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-base sm:text-lg lg:text-base font-bold text-gray-900">2,350+</div>
                  <div className="text-xs text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons - Phone is PRIMARY */}
          <div className="flex flex-col w-full sm:flex-row lg:justify-start justify-center items-center lg:items-start gap-3 pt-2">
            {/* PRIMARY CTA: Call Now Button - Green for conversion psychology */}
            <a
              href="tel:7137302782"
              className="w-full sm:flex-1 flex items-center justify-center gap-2 sm:gap-3 bg-green-600 text-white px-6 py-4 rounded-lg hover:bg-green-700 transition-all font-bold text-lg sm:text-xl shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              <Phone className="w-6 h-6 flex-shrink-0" />
              <span className="whitespace-nowrap">(713) 730-2782</span>
            </a>

            {/* SECONDARY CTA: Quote Button */}
            <Button asChild className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white text-lg h-14 px-6 shadow-lg hover:shadow-xl transition-all font-semibold">
              <Link href="/contact" className="flex items-center justify-center gap-2">
                <span>Get Free Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Enhanced Trust Badges - Card Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 lg:gap-2 pt-4 lg:pt-3 w-full lg:w-auto">
            {/* 36 Years in Business */}
            <div className="flex flex-col items-center gap-2 bg-white px-4 sm:px-5 lg:px-3 py-4 sm:py-5 lg:py-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 lg:w-9 lg:h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 text-green-600" />
              </div>
              <div className="text-center">
                <div className="font-bold text-xs sm:text-sm lg:text-xs text-gray-900">36 Years</div>
                <div className="text-xs text-gray-600">in Business</div>
              </div>
            </div>

            {/* BBB Accredited */}
            <div className="flex flex-col items-center gap-2 bg-white px-4 sm:px-5 lg:px-3 py-4 sm:py-5 lg:py-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 lg:w-9 lg:h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 text-blue-600" />
              </div>
              <div className="text-center">
                <div className="font-bold text-xs sm:text-sm lg:text-xs text-gray-900">BBB</div>
                <div className="text-xs text-gray-600">Accredited</div>
              </div>
            </div>

            {/* Fully Insured */}
            <div className="flex flex-col items-center gap-2 bg-white px-4 sm:px-5 lg:px-3 py-4 sm:py-5 lg:py-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 lg:w-9 lg:h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 text-blue-600" />
              </div>
              <div className="text-center">
                <div className="font-bold text-xs sm:text-sm lg:text-xs text-gray-900">Fully</div>
                <div className="text-xs text-gray-600">Insured</div>
              </div>
            </div>

            {/* 100% Satisfaction Guarantee */}
            <div className="flex flex-col items-center gap-2 bg-white px-4 sm:px-5 lg:px-3 py-4 sm:py-5 lg:py-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 lg:w-9 lg:h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 text-green-600" />
              </div>
              <div className="text-center">
                <div className="font-bold text-xs sm:text-sm lg:text-xs text-gray-900">100%</div>
                <div className="text-xs text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
          </div>

          {/* RIGHT SIDE: Professional Equipment Display (Desktop Only) */}
          <div className="relative hidden lg:flex items-start justify-center mt-0">
            {/* Decorative elements behind truck display - smaller */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-300/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-8 left-0 w-56 h-56 bg-slate-300/20 rounded-full blur-3xl pointer-events-none"></div>

            {/* Equipment Display Card - Enhanced for visual prominence */}
            <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl shadow-xl p-7 sm:p-8 max-w-md border border-blue-200">
              <div className="text-center space-y-5 sm:space-y-6">
                {/* Truck Icon - Enhanced and More Prominent */}
                <div className="relative inline-flex">
                  <div className="absolute inset-0 bg-blue-500/25 rounded-full blur-3xl"></div>
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <Truck className="w-18 h-18 sm:w-20 sm:h-20 text-blue-600" />
                  </div>
                </div>

                {/* Title - More Prominent */}
                <div>
                  <h3 className="text-2xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 mb-3">
                    Professional Truck-Powered Equipment
                  </h3>
                  <p className="text-base sm:text-base text-gray-700 leading-relaxed">
                    10x more cleaning power than portable equipment with superior results
                  </p>
                </div>

                {/* Stats Grid - Impressive */}
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  <div className="bg-white rounded-xl p-4 sm:p-5 text-center shadow-md border border-blue-100 hover:shadow-lg transition-shadow">
                    <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-2">10x</div>
                    <div className="text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wide">More Power</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 sm:p-5 text-center shadow-md border border-blue-100 hover:shadow-lg transition-shadow">
                    <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-2">200°F</div>
                    <div className="text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wide">Hot Water</div>
                  </div>
                </div>

                {/* Additional features - Enhanced */}
                <div className="flex flex-col gap-3 sm:gap-3.5">
                  <div className="flex items-center gap-3 text-gray-800">
                    <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base">High-pressure extraction system</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-800">
                    <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base">Professional-grade cleaning solutions</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-800">
                    <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base">Faster dry times guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Mobile: Enhanced Equipment Info */}
        <div className="lg:hidden mt-12">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 border border-blue-200">
            <div className="space-y-4">
              {/* Icon and Title */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md flex-shrink-0">
                  <Truck className="w-10 h-10 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1 text-xl sm:text-2xl">
                    Truck-Powered Equipment
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 font-semibold">
                    10x More Cleaning Power
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
                Our state-of-the-art truck-mounted systems deliver superior cleaning results with faster dry times and deeper stain removal than portable equipment.
              </p>

              {/* Key Features Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white rounded-lg p-3 shadow-sm text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">10x</div>
                  <div className="text-xs sm:text-sm font-bold text-gray-700">More Power</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">200°F</div>
                  <div className="text-xs sm:text-sm font-bold text-gray-700">Hot Water</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
