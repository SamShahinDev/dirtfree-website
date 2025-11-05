'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Shield,
  Award,
  Users,
  Sparkles,
  Star,
  Heart,
  TrendingUp,
  Zap,
  ThumbsUp,
  Home,
  Building2,
  Droplets,
  Sofa,
  PawPrint,
  CloudRain,
  Wind,
  Package,
  Timer,
  BadgeCheck,
  Navigation,
  Calendar,
  DollarSign,
  Target,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Smartphone,
  Send,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HoustonServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Houston Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Houston",
            "description": "Houston carpet, tile, and upholstery cleaning service",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Houston",
              "addressRegion": "TX",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Houston",
              "sameAs": "https://en.wikipedia.org/wiki/Houston"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "850"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "29.7604",
              "longitude": "-95.3698"
            },
            "openingHours": ["Mo-Fr 08:00-18:00", "Su 10:00-16:00"],
            "paymentAccepted": "Cash, Credit Card, Check"
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-yellow-600" />
              <span>TOP RATED IN HOUSTON</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Houston&apos;s Trusted Carpet & Floor
              <span className="block text-yellow-300">Cleaning Experts</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Serving Houston and Surrounding Areas Since 1990 - We&apos;re Your Neighbors
            </p>

            {/* Houston-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10 max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Timer className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">45 min</div>
                <div className="text-xs text-blue-100">Avg Response</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-blue-100">Service Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">850+</div>
                <div className="text-xs text-blue-100">Houston Customers</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Award className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">35+</div>
                <div className="text-xs text-blue-100">Years in Houston</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Heart className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Nextdoor</div>
                <div className="text-xs text-blue-100">Favorite 2022</div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Houston Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Based in Greater Houston</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>We&apos;re Minutes Away from You</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>24/7 Emergency Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY CHOOSE DIRT FREE IN HOUSTON
          ============================================ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Houston Homeowners Choose Dirt Free Carpet
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re Not Just IN Houston - We ARE Houston
            </p>
          </div>

          <div className="mb-12 text-center max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              For over 35 years, we&apos;ve been cleaning homes and businesses throughout the Greater Houston area.
              We&apos;re not a national chain trying to service Houston from afar - we&apos;re your neighbors, living
              and working right here in the community.
            </p>
          </div>

          {/* What Makes Us Houston's #1 Choice */}
          <div className="space-y-12">
            {/* 45-Minute Response Time */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">45-Minute Average Response Time</h3>
                  <p className="text-blue-800">From Our Houston Base to Your Door</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-700 mb-4">
                  We&apos;re strategically located to reach all Houston areas quickly:
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Navigation className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-gray-900">Inner Loop</span>
                  </div>
                  <p className="text-gray-600 text-sm">20-30 minutes</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Navigation className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Memorial/Energy Corridor</span>
                  </div>
                  <p className="text-gray-600 text-sm">30-40 minutes</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Navigation className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Katy/West Houston</span>
                  </div>
                  <p className="text-gray-600 text-sm">35-45 minutes</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Navigation className="w-5 h-5 text-yellow-600" />
                    <span className="font-semibold text-gray-900">The Woodlands</span>
                  </div>
                  <p className="text-gray-600 text-sm">45-55 minutes</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Navigation className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Clear Lake/Webster</span>
                  </div>
                  <p className="text-gray-600 text-sm">40-50 minutes</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Navigation className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Pearland/South Houston</span>
                  </div>
                  <p className="text-gray-600 text-sm">35-45 minutes</p>
                </div>
              </div>

              <div className="bg-blue-600 text-white rounded-lg p-4">
                <p className="font-semibold mb-2">Why Speed Matters:</p>
                <p className="text-sm">
                  Fresh stains are easier to remove. Water damage needs immediate attention. We get to you FAST.
                </p>
              </div>
            </div>

            {/* Same-Day Service */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Same-Day Service Available</h3>
                  <p className="text-green-800">Houston Scheduling Flexibility</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Morning appointments available</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Afternoon time slots</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Weekend service (Saturday & Sunday)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">After-hours for commercial Houston clients</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Emergency water damage 24/7</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Call by 2 PM, cleaned today (based on availability)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Deep Houston Knowledge */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Deep Houston Knowledge</h3>
                  <p className="text-purple-800">We Understand Houston&apos;s Unique Challenges</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Houston Humidity */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Droplets className="w-8 h-8 text-blue-600" />
                    <h4 className="text-xl font-bold text-gray-900">Houston Humidity 💧</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Average 75% humidity year-round</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Creates perfect conditions for mold/mildew</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Carpets and upholstery retain moisture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Our equipment dries faster in humid conditions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>We prevent humidity-related mold growth</span>
                    </li>
                  </ul>
                </div>

                {/* Houston Flooding */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <CloudRain className="w-8 h-8 text-blue-600" />
                    <h4 className="text-xl font-bold text-gray-900">Houston Flooding 🌊</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Hurricane/tropical storm preparation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Fast water damage response</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>We&apos;ve restored hundreds of flooded Houston homes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Know Houston&apos;s flood-prone areas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Emergency service during weather events</span>
                    </li>
                  </ul>
                </div>

                {/* Gulf Coast Climate */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Wind className="w-8 h-8 text-blue-600" />
                    <h4 className="text-xl font-bold text-gray-900">Gulf Coast Climate ☀️</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Salt air from the coast</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Dust and allergens</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>High pollen counts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Year-round dirt tracked from outside</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Our chemical-free cleaning perfect for allergies</span>
                    </li>
                  </ul>
                </div>

                {/* Houston Red Clay */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="w-8 h-8 text-red-600" />
                    <h4 className="text-xl font-bold text-gray-900">Houston Red Clay 🟥</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Tracked in from yards and parks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Stains carpets and grout</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Requires specialized removal</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>We&apos;ve mastered Houston red clay removal</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Truck Powered Equipment */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <Zap className="w-8 h-8 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">TRUCK POWERED Equipment</h3>
                  <p className="text-gray-600">Industrial Strength for Houston Homes</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">
                Our truck-mounted equipment is specifically effective in Houston&apos;s humidity:
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-600 mb-2">10x</div>
                  <p className="text-sm text-gray-700">More powerful suction (pulls moisture out completely)</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-600 mb-2">Faster</div>
                  <p className="text-sm text-gray-700">Drying (critical in humid Houston)</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-600 mb-2">Pro</div>
                  <p className="text-sm text-gray-700">Professional-grade results</p>
                </div>
              </div>
            </div>

            {/* 850+ Houston Customers */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">850+ Houston Customers Served</h3>
                  <p className="text-orange-800">Your Houston Neighbors Trust Us</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  'Memorial area residents',
                  'Energy Corridor businesses',
                  'Inner Loop homeowners',
                  'West Houston families',
                  'Clear Lake communities',
                  'Montrose lofts and townhomes',
                  'Heights historic homes'
                ].map((area, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0" />
                    <span className="text-gray-700">{area}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-center text-lg font-semibold text-gray-900">
                We&apos;ve cleaned in YOUR Houston neighborhood - guaranteed.
              </p>
            </div>

            {/* Nextdoor Favorite */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-8 text-center">
              <Award className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">Nextdoor Neighborhood Favorite</h3>
              <p className="text-xl mb-4">Verified by Houston Neighbors</p>
              <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm flex items-start gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>Recommended by actual Houston residents</span>
                  </p>
                  <p className="text-sm flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>Not advertising - real neighbor endorsements</span>
                  </p>
                </div>
                <div>
                  <p className="text-sm flex items-start gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>Active on Houston-area Nextdoor communities</span>
                  </p>
                  <p className="text-sm flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>Serving neighborhoods you know</span>
                  </p>
                </div>
              </div>
              <Link
                href="/reviews"
                className="inline-block mt-6 bg-white text-green-600 px-6 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors"
              >
                See What Your Houston Neighbors Say
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 3: HOUSTON NEIGHBORHOODS WE SERVE
          ============================================ */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Serving Every Houston Neighborhood
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From Downtown to the suburbs, from Memorial to Clear Lake - we serve all of Houston
            </p>
          </div>

          {/* Neighborhoods by Area */}
          <div className="space-y-8">
            {/* Inner Loop Houston */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-green-600" />
                </div>
                INNER LOOP HOUSTON 🏙️
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Downtown Houston</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Theater District</li>
                    <li>• Market Square</li>
                    <li>• East Downtown (EaDo)</li>
                    <li>• Midtown</li>
                    <li>• Fourth Ward</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-green-600">Response Time: 20-30 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Museum District / Medical Center</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Museum District</li>
                    <li>• Texas Medical Center</li>
                    <li>• Hermann Park area</li>
                    <li>• Rice University area</li>
                    <li>• Third Ward</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-green-600">Response Time: 25-35 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Montrose / River Oaks</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Montrose</li>
                    <li>• River Oaks</li>
                    <li>• Upper Kirby</li>
                    <li>• Greenway Plaza</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-green-600">Response Time: 20-30 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">The Heights / Garden Oaks</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Heights (all sections)</li>
                    <li>• Garden Oaks</li>
                    <li>• Oak Forest</li>
                    <li>• Lazybrook-Timbergrove</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-green-600">Response Time: 25-35 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Galleria / Uptown</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Galleria area</li>
                    <li>• Uptown</li>
                    <li>• Greenway</li>
                    <li>• Tanglewood</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 30-40 minutes</p>
                </div>
              </div>
            </div>

            {/* West Houston */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                WEST HOUSTON 🌆
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Memorial / Spring Branch</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Memorial Villages</li>
                    <li>• Spring Branch</li>
                    <li>• Hedwig Village</li>
                    <li>• Bunker Hill Village</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 30-40 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Energy Corridor</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Energy Corridor</li>
                    <li>• Eldridge</li>
                    <li>• Westchase</li>
                    <li>• Wilcrest</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 35-45 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Katy / Cinco Ranch</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Katy (proper)</li>
                    <li>• Cinco Ranch</li>
                    <li>• Grand Lakes</li>
                    <li>• Seven Meadows</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 35-45 minutes</p>
                  <Link href="/service-areas/katy" className="text-blue-600 hover:text-blue-700 text-xs underline mt-2 inline-block">
                    See dedicated Katy page →
                  </Link>
                </div>
              </div>
            </div>

            {/* North Houston */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                NORTH HOUSTON ⬆️
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Spring / The Woodlands</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Spring</li>
                    <li>• Klein</li>
                    <li>• The Woodlands</li>
                    <li>• Shenandoah</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-yellow-600">Response Time: 45-55 minutes</p>
                  <Link href="/service-areas/the-woodlands" className="text-blue-600 hover:text-blue-700 text-xs underline mt-2 inline-block">
                    See dedicated Woodlands page →
                  </Link>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Humble / Kingwood</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Humble</li>
                    <li>• Kingwood</li>
                    <li>• Atascocita</li>
                    <li>• Fall Creek</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 40-50 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Cypress / Tomball</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Cypress</li>
                    <li>• Tomball</li>
                    <li>• Jersey Village</li>
                    <li>• Fairfield</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 40-50 minutes</p>
                  <Link href="/service-areas/cypress" className="text-blue-600 hover:text-blue-700 text-xs underline mt-2 inline-block">
                    See Cypress & Tomball pages →
                  </Link>
                </div>
              </div>
            </div>

            {/* South Houston */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                SOUTH HOUSTON ⬇️
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Pearland / Friendswood</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Pearland</li>
                    <li>• Friendswood</li>
                    <li>• Manvel</li>
                    <li>• Shadow Creek Ranch</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 35-45 minutes</p>
                  <Link href="/service-areas/pearland" className="text-blue-600 hover:text-blue-700 text-xs underline mt-2 inline-block">
                    See dedicated Pearland page →
                  </Link>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Sugar Land / Missouri City</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Sugar Land</li>
                    <li>• Missouri City</li>
                    <li>• Stafford</li>
                    <li>• Sienna</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 30-40 minutes</p>
                  <Link href="/service-areas/sugar-land" className="text-blue-600 hover:text-blue-700 text-xs underline mt-2 inline-block">
                    See dedicated Sugar Land page →
                  </Link>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Bellaire / Meyerland</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Bellaire</li>
                    <li>• West University Place</li>
                    <li>• Meyerland</li>
                    <li>• Braeswood</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-green-600">Response Time: 25-35 minutes</p>
                </div>
              </div>
            </div>

            {/* East Houston / Clear Lake */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                EAST HOUSTON / CLEAR LAKE ➡️
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Clear Lake / Webster</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Clear Lake</li>
                    <li>• Webster</li>
                    <li>• League City</li>
                    <li>• Kemah</li>
                    <li>• Nassau Bay</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 40-50 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Pasadena / Deer Park</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Pasadena</li>
                    <li>• Deer Park</li>
                    <li>• La Porte</li>
                    <li>• South Houston</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-blue-600">Response Time: 35-45 minutes</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Baytown / Channelview</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Baytown</li>
                    <li>• Channelview</li>
                    <li>• Highlands</li>
                    <li>• Crosby</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-yellow-600">Response Time: 45-55 minutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Don't See Your Neighborhood */}
          <div className="mt-12 bg-blue-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Don&apos;t See Your Houston Neighborhood?</h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              We serve the entire Greater Houston area! If you&apos;re within 50 miles of Houston, we service your area.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call to Confirm: (713) 730-2782
              </a>
              <a
                href="sms:7137302782"
                className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Your ZIP Code
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Continue with more sections in the next edit... */}

    </div>
  );
}
