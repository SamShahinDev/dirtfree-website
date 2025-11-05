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
  Shield,
  Award,
  Users,
  Sparkles,
  Star,
  Heart,
  Home,
  Building2,
  Droplets,
  Sofa,
  PawPrint,
  CloudRain,
  Wind,
  Package,
  Timer,
  Navigation,
  Calendar,
  Target,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Send,
  ArrowRight,
  BadgeCheck,
  Zap,
  DollarSign,
  GraduationCap,
  DollarSignIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SpringServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How fast can you get to my Spring home?",
      answer: "Average 50 minutes from our Houston base to most Spring neighborhoods. Klein/Champions: 45-50 min. Old Town Spring: 50 min. Rayford area: 50-55 min. We know I-45 and all Spring routes well. Same-day service often available - call by 2 PM for best availability."
    },
    {
      question: "Do you serve both Klein ISD and Spring ISD areas?",
      answer: "Absolutely! We serve all Spring neighborhoods regardless of school district. Klein, Kleinwood, Champions, Northgate (Klein ISD) and Old Town Spring, Bammel, Greater Inwood, Northbrook (Spring ISD) - plus all other Spring areas. We've served 190+ Spring families across all neighborhoods."
    },
    {
      question: "Is your cleaning really safe for kids and pets?",
      answer: "Yes - completely chemical-free! Our proprietary 'Super Water' technology uses no harsh chemicals or soaps. Perfect for Klein and Spring ISD families with kids and pets. No toxic fumes, no residue, no chemical smell. Kids and pets can return to carpets immediately after cleaning. Safe enough to drink (proven on TV)."
    },
    {
      question: "How much does carpet cleaning cost in Spring?",
      answer: "We offer a 3-rooms-for-$99 special (restrictions apply). Standard pricing: $35-$65 per room based on size and condition. Average Spring home (1,800-2,500 sq ft): $200-$375 for whole-house carpet cleaning. Free quotes always available - no obligation. Call for exact pricing: (713) 730-2782."
    },
    {
      question: "Can you remove pet stains and odors?",
      answer: "Yes - with a guarantee! Many Spring families have pets. We specialize in pet stain and odor removal with guaranteed results. If we can't eliminate the odor completely, you don't pay. Our enzyme treatment breaks down biological matter and our chemical-free process is safe for pets."
    },
    {
      question: "Do you offer same-day service in Spring?",
      answer: "Yes! Same-day service is often available in Spring. Call by 2 PM for best same-day availability (based on our schedule). With our 50-minute average response time, we can usually accommodate urgent requests. Weekend appointments also available. Call to check: (713) 730-2782."
    },
    {
      question: "What Spring ZIP codes do you service?",
      answer: "All Spring ZIP codes: 77373 (Klein area), 77379 (Old Town Spring), 77388 (North Spring), 77389 (East Spring), 77090 (Bammel). We also serve adjacent areas including Tomball, The Woodlands border, Humble, and Conroe. If you're in the Spring area, we service you!"
    },
    {
      question: "Can you handle older homes in established Spring neighborhoods?",
      answer: "Absolutely! We have extensive experience with older Spring homes (1970s-90s era) in Old Town Spring, Bammel, and established neighborhoods. We can restore older carpets, clean original tile and grout, and handle character home needs. Often we can restore existing flooring instead of costly replacement."
    },
    {
      question: "Do you work weekends for busy families?",
      answer: "Yes! We understand Spring families are busy with work, school, kids' activities, and commutes. We offer Saturday service and select Sunday appointments throughout Spring. Flexible scheduling to work around your family's needs. Call to arrange convenient timing: (713) 730-2782."
    },
    {
      question: "How long do carpets take to dry?",
      answer: "Our TRUCK POWERED equipment extracts so much moisture that even in Houston-area humidity, carpets typically dry in 4-6 hours. You can walk on carpets immediately with protective covers. Much faster than portable machines (which can take 24+ hours). Perfect for Spring families who need to get back to normal quickly."
    },
    {
      question: "Do you handle water damage emergencies in Spring?",
      answer: "Yes - 24/7! Call our emergency line anytime: (713) 730-2782. We respond to Spring water emergencies (burst pipes, appliance leaks, storm damage) with 50-minute average response. Available holidays and weekends. Professional water extraction and drying."
    },
    {
      question: "Are your prices fair for the quality?",
      answer: "Yes - we offer the best value in Spring. We're not the cheapest (quality equipment and service cost more) but we're very fairly priced for professional results. Transparent pricing with no hidden fees. Many Spring families tell us we're the best value - quality work at reasonable rates. Special offers available."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Spring Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Spring TX",
            "description": "Spring carpet, tile, and upholstery cleaning",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Spring",
              "addressRegion": "TX",
              "postalCode": "77373",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Spring",
              "sameAs": "https://en.wikipedia.org/wiki/Spring,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "190"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-700 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-cyan-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Home className="w-4 h-4" />
              <span>SPRING COMMUNITY CHOICE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Spring&apos;s Trusted<br />
              <span className="block text-cyan-300">Carpet & Floor Cleaning Service</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-cyan-100">
              Serving 190+ Spring Families - Quality Service at Fair Prices
            </p>

            {/* Spring-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Timer className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                <div className="text-2xl font-bold">50 min</div>
                <div className="text-xs text-cyan-100">Avg Response</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-cyan-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                <div className="text-2xl font-bold">190+</div>
                <div className="text-xs text-cyan-100">Spring Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <GraduationCap className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                <div className="text-2xl font-bold">Klein ISD</div>
                <div className="text-xs text-cyan-100">& Spring ISD</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Heart className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                <div className="text-2xl font-bold">Chemical</div>
                <div className="text-xs text-cyan-100">Free</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <PawPrint className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                <div className="text-2xl font-bold">Pet</div>
                <div className="text-xs text-cyan-100">Friendly</div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-cyan-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-cyan-300 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-cyan-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-cyan-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-300" />
                <span>Family-Owned Since 1990</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-300" />
                <span>Chemical-Free Safe for Families</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-300" />
                <span>Professional Results, Fair Prices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY SPRING FAMILIES CHOOSE US
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />
              <span>TRUSTED BY 190+ SPRING FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Spring Homeowners
              <span className="block text-blue-700">Trust Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Spring isn&apos;t just another Houston suburb - it&apos;s a thriving community north of Houston known for excellent schools, strong neighborhoods, and family-oriented living.
            </p>
          </div>

          {/* Understanding Spring */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-cyan-200 mb-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                <Home className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Understanding Spring&apos;s Community</h3>
                <p className="text-gray-700 text-lg mb-4">
                  From established homes in older Spring neighborhoods to newer developments bordering The Woodlands, Spring families take pride in their homes and community. We&apos;ve been serving Spring families since 1990, and we understand what matters to you.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-700" />
                  Klein ISD & Spring ISD
                </h4>
                <p className="text-gray-700">
                  We serve both school districts with pride. From Klein&apos;s excellent schools to Spring ISD neighborhoods, we understand the importance of safe, chemical-free cleaning for families with children.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-blue-700" />
                  Quality at Fair Prices
                </h4>
                <p className="text-gray-700">
                  Spring families appreciate quality work at reasonable rates. We&apos;re not the cheapest, but we offer the best value - professional results with transparent, honest pricing.
                </p>
              </div>
            </div>
          </div>

          {/* Key Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* 50-Min Response */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Timer className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">50-Minute Response Time</h3>
              <p className="text-gray-600 mb-4">
                Quick service from our Houston base to all Spring neighborhoods. Klein/Champions: 45-50 min. Old Town Spring: 50 min. Rayford: 50-55 min. Same-day service often available.
              </p>
              <p className="text-blue-700 font-semibold">
                Fast enough for convenience, equipped for quality.
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Safe for Klein & Spring ISD Families</h3>
              <p className="text-gray-600 mb-4">
                Our chemical-free &quot;Super Water&quot; technology means no harsh chemicals, safe for children and pets, allergy-friendly, and no harsh smells. Kids can play on carpets right after cleaning.
              </p>
              <p className="text-blue-700 font-semibold">
                Peace of mind for your family home.
              </p>
            </div>

            {/* Fair Value */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fair Pricing for Hardworking Families</h3>
              <p className="text-gray-600 mb-4">
                Transparent pricing with no hidden fees. Professional results, not cheap shortcuts. Quality work at honest prices. Special offers like 3 rooms for $99. No pressure, honest assessments.
              </p>
              <p className="text-blue-700 font-semibold">
                Best value for your Spring home.
              </p>
            </div>

            {/* All Neighborhoods */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">All Spring Neighborhoods</h3>
              <p className="text-gray-600 mb-4">
                From older established Spring to newer developments. Klein area, Champions, Old Town Spring, Bammel, Cypresswood, Rayford - we serve every Spring neighborhood with the same professional service.
              </p>
              <p className="text-blue-700 font-semibold">
                No matter which Spring neighborhood you call home.
              </p>
            </div>

            {/* Professional Equipment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">TRUCK POWERED Equipment</h3>
              <p className="text-gray-600 mb-4">
                Real professional service with equipment 10x more powerful than portable machines. Faster drying in Houston humidity. Deeper clean, better results. Professional-grade, not consumer equipment.
              </p>
              <p className="text-blue-700 font-semibold">
                Quality equipment for quality results.
              </p>
            </div>

            {/* 190+ Happy Customers */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">190+ Happy Spring Customers</h3>
              <p className="text-gray-600 mb-4">
                Klein area homeowners, Spring ISD neighborhoods, Champions families, Cypresswood residents, Old Town Spring area, Bammel communities, Northgate neighborhoods - throughout all of Spring.
              </p>
              <p className="text-blue-700 font-semibold">
                Your Spring neighbors trust us.
              </p>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 border-2 border-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-cyan-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 3: SPRING NEIGHBORHOODS WE SERVE
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>COMPLETE SPRING COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving Every
              <span className="block text-blue-700">Spring Neighborhood</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From Old Town Spring&apos;s historic charm to newer developments near The Woodlands - we serve all Spring neighborhoods
            </p>
          </div>

          {/* Klein ISD Neighborhoods */}
          <div className="mb-12">
            <div className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white rounded-xl p-6 mb-8">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-8 h-8" />
                <div>
                  <h3 className="text-2xl font-bold">Klein ISD Neighborhoods</h3>
                  <p className="text-cyan-100">Excellent Schools & Family Communities</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* Klein / Kleinwood */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border-2 border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-white fill-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Klein / Kleinwood</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Heart of Klein ISD. Excellent Klein schools, established neighborhoods, family-oriented community, mix of home ages
                    </p>
                    <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold mb-2">
                      <Timer className="w-4 h-4" />
                      <span>45-50 min response</span>
                    </div>
                    <p className="text-xs text-gray-500">Popular: Carpet cleaning, pet stain removal</p>
                  </div>
                </div>
              </div>

              {/* Champions / Champions Forest */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border-2 border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Champions / Champions Forest</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Upscale Spring area. Larger homes, golf course community, excellent Klein schools, professional families
                    </p>
                    <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold mb-2">
                      <Timer className="w-4 h-4" />
                      <span>45-50 min response</span>
                    </div>
                    <p className="text-xs text-gray-500">Popular: Natural stone care, complete home packages</p>
                  </div>
                </div>
              </div>

              {/* Northgate / Northgate Forest */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Northgate / Northgate Forest</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Popular family area. Great Klein schools, mix of home sizes, family-friendly amenities, established community
                    </p>
                    <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold mb-2">
                      <Timer className="w-4 h-4" />
                      <span>45-50 min response</span>
                    </div>
                    <p className="text-xs text-gray-500">Popular: Carpet, tile & grout, pet stain removal</p>
                  </div>
                </div>
              </div>

              {/* Cypresswood */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Cypresswood</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Newer Klein area. Modern homes, great schools, family focus, newer developments, growing area
                    </p>
                    <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold mb-2">
                      <Timer className="w-4 h-4" />
                      <span>50-55 min response</span>
                    </div>
                    <p className="text-xs text-gray-500">Popular: New home carpet, tile, air duct cleaning</p>
                  </div>
                </div>
              </div>

              {/* Klein Collins Area */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Klein Collins Area</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      North Klein ISD. Klein Collins High School area, family neighborhoods, mix of home styles, community oriented
                    </p>
                    <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold">
                      <Timer className="w-4 h-4" />
                      <span>50 min response</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Spring ISD Neighborhoods */}
          <div className="mb-12">
            <div className="bg-gradient-to-r from-teal-700 to-cyan-600 text-white rounded-xl p-6 mb-8">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-8 h-8" />
                <div>
                  <h3 className="text-2xl font-bold">Spring ISD Neighborhoods</h3>
                  <p className="text-cyan-100">Diverse Communities & Strong Schools</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* Old Town Spring */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Old Town Spring</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Historic Spring. Original community, charming historic area, mix of older and updated homes, community character
                    </p>
                    <div className="flex items-center gap-2 text-teal-700 text-sm font-semibold mb-2">
                      <Timer className="w-4 h-4" />
                      <span>50 min response</span>
                    </div>
                    <p className="text-xs text-gray-500">Popular: Carpet restoration, character home care</p>
                  </div>
                </div>
              </div>

              {/* Bammel / Greater Inwood */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Greater Inwood / Bammel</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Established Spring area. Mature neighborhoods, mix of home ages, working families, good value homes
                    </p>
                    <div className="flex items-center gap-2 text-teal-700 text-sm font-semibold mb-2">
                      <Timer className="w-4 h-4" />
                      <span>50 min response</span>
                    </div>
                    <p className="text-xs text-gray-500">Popular: Carpet, pet stain, tile & grout</p>
                  </div>
                </div>
              </div>

              {/* Northbrook */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Northbrook</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Spring ISD community. Family neighborhoods, diverse housing, Spring High School area, established community
                    </p>
                    <div className="flex items-center gap-2 text-teal-700 text-sm font-semibold">
                      <Timer className="w-4 h-4" />
                      <span>50 min response</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dekaney Area */}
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-6 border border-cyan-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Dekaney Area</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      North Spring. Dekaney High School area, newer developments, growing community, family focus
                    </p>
                    <div className="flex items-center gap-2 text-teal-700 text-sm font-semibold">
                      <Timer className="w-4 h-4" />
                      <span>50-55 min response</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Other Spring Areas */}
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-8 border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Spring Areas</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Rayford / 2920 Area</h4>
                <p className="text-sm text-gray-600">North Spring. Rapid growth, new construction, near Woodlands border (50-55 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Spring / I-45 Area</h4>
                <p className="text-sm text-gray-600">Convenient highway access, mix of neighborhoods, easy commute location (50 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Louetta Area</h4>
                <p className="text-sm text-gray-600">East Spring, family neighborhoods, mix of home types (50 min)</p>
              </div>
            </div>
          </div>

          {/* Adjacent Areas */}
          <div className="text-center bg-cyan-50 rounded-xl p-8 border border-cyan-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Adjacent Areas We Serve:</h3>
            <div className="flex flex-wrap justify-center gap-4 text-gray-700 mb-4">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-700" /> Tomball (west)</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-700" /> The Woodlands (north)</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-700" /> Humble (east)</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-700" /> Conroe (north)</span>
            </div>
            <p className="text-gray-600">
              <strong>Don&apos;t see your Spring neighborhood?</strong> We serve ALL of Spring and surrounding North Houston areas!
            </p>
            <div className="mt-6">
              <a href="tel:7137302782" className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors">
                <Phone className="w-5 h-5" />
                Call to Confirm: (713) 730-2782
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: SPRING ZIP CODES
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-cyan-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Navigation className="w-4 h-4" />
              <span>COMPLETE ZIP CODE COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Spring ZIP Codes
              <span className="block text-blue-700">We Service</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional carpet and floor cleaning for all Spring-area ZIP codes
            </p>
          </div>

          {/* Primary Spring ZIP Codes */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

            {/* 77373 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-cyan-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77373</h3>
                  <p className="text-sm text-blue-700 font-semibold">Klein Area - Klein ISD</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Klein / Kleinwood
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Champions / Northgate
                </li>
              </ul>
            </div>

            {/* 77379 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-cyan-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77379</h3>
                  <p className="text-sm text-teal-700 font-semibold">Central Spring - Spring ISD</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Old Town Spring
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Central Spring areas
                </li>
              </ul>
            </div>

            {/* 77388 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-cyan-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77388</h3>
                  <p className="text-sm text-blue-700 font-semibold">North Spring</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Rayford area
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Northern developments
                </li>
              </ul>
            </div>

            {/* 77389 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-cyan-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77389</h3>
                  <p className="text-sm text-teal-700 font-semibold">East Spring</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Louetta area
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Spring ISD areas
                </li>
              </ul>
            </div>

            {/* 77090 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-cyan-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77090</h3>
                  <p className="text-sm text-teal-700 font-semibold">South Spring - Spring ISD</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Bammel
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Greater Inwood
                </li>
              </ul>
            </div>

          </div>

          {/* Adjacent ZIP Codes */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Adjacent North Houston ZIP Codes:</h3>
            <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-700">
              <span className="bg-white px-4 py-2 rounded-lg border border-gray-200">77338 - Humble</span>
              <span className="bg-white px-4 py-2 rounded-lg border border-gray-200">77339 - Humble area</span>
              <span className="bg-white px-4 py-2 rounded-lg border border-gray-200">77377 - Tomball</span>
              <span className="bg-white px-4 py-2 rounded-lg border border-gray-200">77380-77382 - The Woodlands</span>
              <span className="bg-white px-4 py-2 rounded-lg border border-gray-200">77386 - Conroe</span>
            </div>
          </div>

          <div className="text-center bg-cyan-100 rounded-xl p-6">
            <p className="text-gray-800 mb-4">
              <strong>Not sure of your ZIP code?</strong> We serve ALL of Spring and surrounding areas!
            </p>
            <a href="tel:7137302782" className="text-blue-700 font-bold hover:underline text-lg">
              Call to Confirm: (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: SPRING SERVICES
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>COMPLETE CLEANING SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Complete Cleaning Services
              <span className="block text-blue-700">for Spring Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything your Spring family needs - professional quality at fair prices
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Residential Carpet */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">MOST POPULAR</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Residential Carpet Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Perfect for Spring family homes. Chemical-free Super Water safe for Klein & Spring ISD kids. TRUCK POWERED equipment. Fast 4-6 hour drying. Deep cleaning for high-traffic areas.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                <p className="text-green-800 font-bold text-sm">Special: 3 Rooms for $99</p>
                <p className="text-green-700 text-xs">(restrictions apply)</p>
              </div>
              <Link href="/services/carpet-cleaning" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pet Stain & Odor */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center">
                  <PawPrint className="w-7 h-7 text-white" />
                </div>
                <span className="bg-purple-400 text-white px-3 py-1 rounded-full text-xs font-bold">POPULAR</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pet Stain & Odor Removal</h3>
              <p className="text-gray-600 mb-4">
                Spring is pet-friendly! Guaranteed odor removal or it&apos;s free. Safe chemical-free enzyme treatment. Pets return immediately. Puppy training accidents, dog & cat urine, all handled.
              </p>
              <Link href="/services/pet-stain-removal" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Tile & Grout */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tile & Grout Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Essential for Spring homes with tile. Kitchen tile cleaning, bathroom tile & grout, entryway restoration. Professional sealing available. Restore original color.
              </p>
              <Link href="/services/tile-grout" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Upholstery */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Sofa className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Upholstery Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Keep Spring furniture fresh. Family living means furniture gets used. Sofa & sectional cleaning, dining chairs, recliners. Chemical-free safe for kids and pets. Fast drying.
              </p>
              <Link href="/services/upholstery-cleaning" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Water Damage */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-red-300 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center">
                  <CloudRain className="w-7 h-7 text-white" />
                </div>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">24/7 EMERGENCY</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Water Damage Restoration</h3>
              <p className="text-gray-600 mb-4">
                24/7 emergency service for Spring. Burst pipes, storm damage, appliance leaks, AC overflow. Fast 50-minute response. Professional extraction and drying.
              </p>
              <p className="text-red-600 font-bold mb-4">CALL NOW: (713) 730-2782</p>
              <Link href="/services/water-damage-restoration" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Air Duct */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Wind className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Air Duct Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Important for Spring homes. Houston-area allergens and humidity. Mold and mildew removal, allergen reduction, better air quality for families. Recommended every 2-3 years.
              </p>
              <Link href="/services/air-duct" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Natural Stone */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Natural Stone Cleaning</h3>
              <p className="text-gray-600 mb-4">
                For upscale Spring homes (Champions, etc.). Expert marble, travertine, and granite cleaning. Patented 6-step restoration process. Free assessment for luxury homes.
              </p>
              <Link href="/services/natural-stone-cleaning" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Area Rugs */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Package className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Area Rug Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Professional rug care for Spring homes. Oriental and Persian rugs, modern designer rugs. On-site or off-site cleaning. Expert care for all rug types.
              </p>
              <Link href="/services/area-rug-cleaning" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Commercial */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Commercial Services</h3>
              <p className="text-gray-600 mb-4">
                Spring business cleaning. Office carpet, medical offices, retail spaces. After-hours scheduling available. Regular maintenance. Spring / Louetta, I-45 corridor business areas.
              </p>
              <Link href="/services/commercial-cleaning" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 6: PROBLEMS WE SOLVE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>SPRING-SPECIFIC SOLUTIONS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Problems Spring Families
              <span className="block text-blue-700">Bring to Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the specific challenges facing Spring homeowners
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* High-Traffic Family Homes */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">High-Traffic Family Homes</h3>
                  <p className="text-gray-600 mb-3">
                    Spring families with kids create wear patterns - entryways, living rooms, hallways showing heavy use. School-age kids, sports equipment, daily living creating carpet challenges.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → Our TRUCK POWERED equipment handles heavy soil. Chemical-free safe for Klein & Spring ISD kids. Restore high-traffic areas.
                  </p>
                </div>
              </div>
            </div>

            {/* Pet Accidents & Odors */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <PawPrint className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Pet Accidents & Odors</h3>
                  <p className="text-gray-600 mb-3">
                    Many Spring families have pets. Dog urine spots, cat accidents, lingering pet odors, puppy training challenges. Past problems customers tried to fix themselves made worse.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → Guaranteed odor removal or it&apos;s free. Enzyme treatment breaks down biological matter. Chemical-free safe for pets. Success where others failed.
                  </p>
                </div>
              </div>
            </div>

            {/* Older Home Character */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Older Home Character Restoration</h3>
                  <p className="text-gray-600 mb-3">
                    Established Spring neighborhoods (Old Town Spring, Bammel, older Klein areas) have homes from 1970s-1990s era. Original carpets showing age, tile grout darkened over years, wondering if replacement is only option.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → We can often restore instead of replace. Save thousands compared to new carpet. Restore tile to original color. Extend life of existing flooring.
                  </p>
                </div>
              </div>
            </div>

            {/* New Construction Needs */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">New Construction Post-Move-In</h3>
                  <p className="text-gray-600 mb-3">
                    New Spring developments (Rayford area, Cypresswood, northern areas) need post-construction cleaning. Builder dust and debris, new home odors, move-in mess, want fresh start.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → Post-construction deep cleaning. Remove all builder residue. Fresh chemical-free clean. Start new home fresh.
                  </p>
                </div>
              </div>
            </div>

            {/* Budget-Conscious Quality */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Budget-Conscious Quality Concerns</h3>
                  <p className="text-gray-600 mb-3">
                    Spring families want professional results but are price-aware. Heard horror stories about cheap services. Don&apos;t want cheapest, want best value. Transparent pricing important.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → Honest pricing, no hidden fees. Professional equipment & service (not cheap shortcuts). Special offers (3 rooms $99). Best value for Spring homes.
                  </p>
                </div>
              </div>
            </div>

            {/* Houston Climate Issues */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CloudRain className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Houston Area Climate Challenges</h3>
                  <p className="text-gray-600 mb-3">
                    Spring&apos;s Houston-area humidity creates mold/mildew risk, slow-drying carpets in summer, allergen buildup in Spring weather, AC condensation issues. Climate affects indoor air quality.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → TRUCK POWERED fast drying (4-6 hours even in humidity). Air duct cleaning removes allergens. Mold prevention treatment. Professional equipment designed for Houston climate.
                  </p>
                </div>
              </div>
            </div>

            {/* Commuter Family Life */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Busy Commuter Family Schedules</h3>
                  <p className="text-gray-600 mb-3">
                    Many Spring families commute to Houston. Busy work schedules, kids in sports/activities, weekends packed, need weekend/evening service. Limited time for home maintenance.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → Saturday service available. Select Sunday appointments. Fast 4-6 hour drying lets you get back to normal. Same-day service often available. Flexible scheduling for Spring families.
                  </p>
                </div>
              </div>
            </div>

            {/* School Season Preparation */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Klein & Spring ISD School Season Prep</h3>
                  <p className="text-gray-600 mb-3">
                    Back-to-school home refresh, summer mess cleanup, post-holiday deep clean, preparing for hosting Klein/Spring ISD events. Want home fresh for school year start.
                  </p>
                  <p className="text-blue-700 font-semibold">
                    → Chemical-free safe for school-age kids. Complete home packages available. Quick turnaround. Fresh start for Klein & Spring ISD families each season.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 7: TESTIMONIALS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-current" />
              <span>4.8 STARS FROM 190+ SPRING CUSTOMERS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Your Spring Neighbors
              <span className="block text-blue-700">Are Saying</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real reviews from real Spring families across Klein ISD and Spring ISD neighborhoods
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Klein Area Family */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic">
                &quot;Absolutely worth the drive from their Houston base! Our Klein area home had years of traffic wear and pet stains. The chemical-free cleaning was important for our two kids in Klein schools. Carpets look amazing and dried in about 5 hours. Fair price for professional quality.&quot;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">Jennifer M.</p>
                <p className="text-sm text-blue-700">Klein / Kleinwood Area</p>
                <p className="text-xs text-gray-500 mt-1">Klein ISD family, 2 kids, 1 dog</p>
              </div>
            </div>

            {/* Champions Professional */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic">
                &quot;We have a large Champions home with natural stone and carpet throughout. Dirt Free handled everything - carpets, stone restoration, grout cleaning. Professional equipment you can tell is commercial-grade. Not the cheapest quote we got, but the best value. Results speak for themselves.&quot;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">David & Sarah L.</p>
                <p className="text-sm text-blue-700">Champions Forest</p>
                <p className="text-xs text-gray-500 mt-1">4,200 sq ft home, complete service</p>
              </div>
            </div>

            {/* Old Town Spring Character Home */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic">
                &quot;Our Old Town Spring home from 1985 had original carpets we thought needed replacing. Dirt Free said they could restore them - and they did! Saved us thousands. The technician was honest about what could be saved vs replaced. Family business you can trust.&quot;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">Michael R.</p>
                <p className="text-sm text-teal-700">Old Town Spring</p>
                <p className="text-xs text-gray-500 mt-1">1985 home, carpet restoration</p>
              </div>
            </div>

            {/* Spring ISD Pet Owner */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic">
                &quot;We have 3 dogs and a cat. Previous carpet cleaning didn&apos;t get rid of odors. Dirt Free GUARANTEED the odor removal or free - and they delivered! No pet smells, no chemical smells. Our Spring ISD kids and pets were back in rooms immediately. Worth every penny.&quot;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">Lisa K.</p>
                <p className="text-sm text-teal-700">Bammel / Greater Inwood</p>
                <p className="text-xs text-gray-500 mt-1">Spring ISD family, pet odor removal</p>
              </div>
            </div>

            {/* Busy Commuter Family */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic">
                &quot;As working parents who commute to Houston, we needed weekend service. They came on Saturday, finished in one day, carpets were dry by evening. Kids were playing on them by bedtime. Fast, professional, and understood our busy Spring family schedule. Highly recommend!&quot;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">Carlos & Maria G.</p>
                <p className="text-sm text-blue-700">Cypresswood</p>
                <p className="text-xs text-gray-500 mt-1">Saturday service, whole house</p>
              </div>
            </div>

            {/* Value-Conscious Homeowner */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic">
                &quot;Honest pricing with no surprises. They explained everything upfront - what I needed vs what I didn&apos;t. Took the 3-rooms-for-$99 special then added more rooms at fair rates. Quality work at prices that work for Spring families. This is what honest business looks like.&quot;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">Robert T.</p>
                <p className="text-sm text-blue-700">Northgate Forest</p>
                <p className="text-xs text-gray-500 mt-1">Klein ISD, value-conscious customer</p>
              </div>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-700 mb-6 text-lg">
              <strong>Ready to join 190+ happy Spring customers?</strong>
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call Now: (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: RESPONSE TIME DETAIL
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-cyan-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Timer className="w-4 h-4" />
              <span>FAST SERVICE FROM HOUSTON BASE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              50-Minute Average
              <span className="block text-blue-700">Response to Spring</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick enough for convenience, equipped for professional quality
            </p>
          </div>

          {/* Response Time Breakdown */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border-2 border-cyan-200 mb-12">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Timer className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">50 min</h3>
                <p className="text-gray-600">Average Response Time</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Same-Day</h3>
                <p className="text-gray-600">Often Available</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">24/7</h3>
                <p className="text-gray-600">Emergency Service</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Response Times by Spring Area:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Klein / Kleinwood / Champions</p>
                    <p className="text-sm text-gray-600">45-50 minutes via I-45 & Beltway 8</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-teal-700 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Old Town Spring / Bammel</p>
                    <p className="text-sm text-gray-600">50 minutes via I-45 North</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Northgate / Cypresswood</p>
                    <p className="text-sm text-gray-600">45-55 minutes depending on location</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Rayford / 2920 Area</p>
                    <p className="text-sm text-gray-600">50-55 minutes (northern Spring)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Why Response Time Matters */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Clock className="w-6 h-6 text-blue-700" />
                Same-Day Service Available
              </h3>
              <p className="text-gray-700 mb-4">
                With our 50-minute response time, same-day service is often available for Spring customers. Call by 2 PM for best same-day availability.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Morning call = afternoon service often possible</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Weekend appointments available for busy families</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Flexible scheduling around Spring family needs</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-cyan-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Navigation className="w-6 h-6 text-blue-700" />
                We Know Spring Routes
              </h3>
              <p className="text-gray-700 mb-4">
                35+ years serving North Houston means we know the best routes to every Spring neighborhood. I-45, Beltway 8, Hardy Toll, Spring-Cypress - we know them all.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Traffic-aware routing for reliable arrival times</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Familiar with all Spring neighborhoods and access points</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Call/text updates if traffic affects arrival</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 9: PRICING
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>TRANSPARENT, FAIR PRICING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Honest Pricing for
              <span className="block text-blue-700">Spring Families</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional quality at fair rates - no hidden fees, no pressure tactics
            </p>
          </div>

          {/* Special Offer */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-10 shadow-2xl mb-12 text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>SPRING SPECIAL OFFER</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
              3 Rooms for $99
            </h3>
            <p className="text-xl text-green-100 mb-6">
              Perfect starter package for Spring homes
            </p>
            <p className="text-white mb-8">
              *Restrictions apply. Standard-size rooms, pre-vacuum required, stairs extra. Cannot combine with other offers. Ask for details.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call to Book: (713) 730-2782
            </a>
          </div>

          {/* Standard Pricing */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">

            {/* Carpet Cleaning Pricing */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Carpet Cleaning</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Standard Room (up to 200 sq ft)</span>
                  <span className="text-xl font-bold text-blue-700">$35-45</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Large Room (200-300 sq ft)</span>
                  <span className="text-xl font-bold text-blue-700">$45-55</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Extra Large Room (300+ sq ft)</span>
                  <span className="text-xl font-bold text-blue-700">$55-65</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Hall/Stairway</span>
                  <span className="text-xl font-bold text-blue-700">$15-25</span>
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-gray-700">
                  <strong>Typical Spring Home (1,800-2,500 sq ft):</strong><br />
                  Whole-house carpet cleaning: <span className="text-blue-700 font-bold text-lg">$200-$375</span>
                </p>
              </div>
            </div>

            {/* Other Services Pricing */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Other Services</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Tile & Grout (per sq ft)</span>
                  <span className="text-xl font-bold text-blue-700">$0.75-1.25</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Upholstery (sofa/loveseat)</span>
                  <span className="text-xl font-bold text-blue-700">$95-175</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Pet Treatment (per room)</span>
                  <span className="text-xl font-bold text-blue-700">$25-50</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Water Damage (varies)</span>
                  <span className="text-xl font-bold text-blue-700">Call</span>
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-sm text-green-800 font-semibold">
                  Free quotes always available - no obligation. Call for exact pricing: (713) 730-2782
                </p>
              </div>
            </div>

          </div>

          {/* What's Included */}
          <div className="bg-gray-50 rounded-2xl p-10 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">What&apos;s Included in Every Service</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">TRUCK POWERED Equipment</p>
                  <p className="text-sm text-gray-600">10x more powerful than portable machines</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Chemical-Free Safe</p>
                  <p className="text-sm text-gray-600">Super Water technology, no harsh chemicals</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Fast 4-6 Hour Drying</p>
                  <p className="text-sm text-gray-600">Even in Houston-area humidity</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Free Pre-Inspection</p>
                  <p className="text-sm text-gray-600">Honest assessment, no pressure</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 10: FAQ
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <HelpCircle className="w-4 h-4" />
              <span>SPRING QUESTIONS ANSWERED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked
              <span className="block text-blue-700">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Questions from Spring families - answered honestly
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-cyan-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-cyan-50 transition-colors"
                >
                  <span className="text-lg font-bold text-gray-900 pr-8">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="mt-12 text-center bg-cyan-100 rounded-xl p-8 border border-cyan-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
            <p className="text-gray-700 mb-6">
              Call us at <a href="tel:7137302782" className="text-blue-700 font-bold hover:underline">(713) 730-2782</a> - we&apos;re happy to answer any Spring-specific questions you have!
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 11: WHY SPRING TRUSTS US
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <BadgeCheck className="w-4 h-4" />
              <span>TRUSTED BY 190+ SPRING FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Spring Families
              <span className="block text-blue-700">Choose Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              More than professional cleaning - we understand what matters to Spring homeowners
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* 190+ Spring Customers */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-cyan-200 text-center">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">190+</h3>
              <p className="text-lg text-gray-700 font-semibold mb-2">Spring Customers</p>
              <p className="text-gray-600">
                Klein ISD, Spring ISD, Champions, Old Town Spring, Cypresswood, Bammel - throughout all Spring neighborhoods
              </p>
            </div>

            {/* 35+ Years Experience */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-cyan-200 text-center">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">35+ Years</h3>
              <p className="text-lg text-gray-700 font-semibold mb-2">Professional Service</p>
              <p className="text-gray-600">
                Family-owned since 1990. Three generations of Houston-area carpet cleaning excellence
              </p>
            </div>

            {/* 4.8-Star Rating */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-cyan-200 text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-white fill-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">4.8 Stars</h3>
              <p className="text-lg text-gray-700 font-semibold mb-2">Customer Rating</p>
              <p className="text-gray-600">
                Consistently high ratings from satisfied Spring customers across all neighborhoods
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Chemical-Free Safe</h3>
              <p className="text-gray-600">
                Super Water technology proven safe for Klein & Spring ISD families. No harsh chemicals, safe for kids and pets
              </p>
            </div>

            {/* Fair Value */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 text-center">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Best Value</h3>
              <p className="text-gray-600">
                Not the cheapest, but the best value. Professional quality at fair, transparent prices Spring families appreciate
              </p>
            </div>

            {/* Understanding Spring */}
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 shadow-lg border border-cyan-200 text-center">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Understanding Spring</h3>
              <p className="text-gray-600">
                We know both Klein ISD and Spring ISD areas. We understand Spring family needs, values, and community pride
              </p>
            </div>

          </div>

          {/* Klein & Spring ISD Callout */}
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-10 shadow-2xl text-white text-center">
            <GraduationCap className="w-16 h-16 mx-auto mb-6 text-cyan-200" />
            <h3 className="text-3xl font-bold mb-4">Proud to Serve Both Klein ISD & Spring ISD Families</h3>
            <p className="text-xl text-cyan-100 mb-8 max-w-3xl mx-auto">
              From Klein&apos;s excellent schools to Spring ISD communities, we understand what Spring families value: quality education, safe neighborhoods, and service providers who respect your home and family.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-cyan-50 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-cyan-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-cyan-300 transition-colors shadow-lg"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 12: FINAL CTA
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Main CTA */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready for Professional
              <span className="block text-blue-700">Carpet & Floor Cleaning?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
              Join 190+ happy Spring families who trust Dirt Free Carpet for professional quality at fair prices
            </p>

            {/* Contact Options */}
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">

              {/* Phone */}
              <a
                href="tel:7137302782"
                className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <Phone className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Call Now</h3>
                <p className="text-2xl font-bold mb-2">(713) 730-2782</p>
                <p className="text-cyan-100 text-sm">
                  Talk to a real person<br />Mon-Sat: 8am-6pm
                </p>
              </a>

              {/* Text */}
              <a
                href="sms:7137302782"
                className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <MessageSquare className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Text Us</h3>
                <p className="text-2xl font-bold mb-2">(713) 730-2782</p>
                <p className="text-purple-100 text-sm">
                  Quick questions?<br />Text anytime
                </p>
              </a>

              {/* Email */}
              <Link
                href="/contact"
                className="bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <Mail className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Get Free Quote</h3>
                <p className="text-xl font-bold mb-2">Email or Form</p>
                <p className="text-green-100 text-sm">
                  Detailed quote request<br />Photos welcome
                </p>
              </Link>

            </div>

            {/* Quick Facts */}
            <div className="flex flex-wrap justify-center gap-6 text-gray-700 mb-12">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-blue-700" />
                <span className="font-semibold">50-Min Response to Spring</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-blue-700" />
                <span className="font-semibold">Same-Day Often Available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-blue-700" />
                <span className="font-semibold">Free Quotes</span>
              </div>
            </div>
          </div>

          {/* Complete Services List */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-cyan-200 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Complete Services for Spring Homes & Businesses</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Residential Carpet Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Commercial Carpet Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <Droplets className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Tile & Grout Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <Sofa className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Upholstery Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <PawPrint className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Pet Stain & Odor Removal</span>
              </div>
              <div className="flex items-center gap-3">
                <CloudRain className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Water Damage Restoration</span>
              </div>
              <div className="flex items-center gap-3">
                <Wind className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Air Duct Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Area Rug Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <span className="text-gray-700">Natural Stone Cleaning</span>
              </div>
            </div>
          </div>

          {/* Spring Neighborhoods */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-10 border border-cyan-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Serving Every Spring Neighborhood</h3>

            {/* Klein ISD Areas */}
            <div className="mb-8">
              <h4 className="text-lg font-bold text-blue-700 mb-4 flex items-center justify-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Klein ISD Areas
              </h4>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Klein / Kleinwood</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Champions / Champions Forest</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Northgate / Northgate Forest</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Cypresswood</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Klein Collins Area</span>
              </div>
            </div>

            {/* Spring ISD Areas */}
            <div className="mb-8">
              <h4 className="text-lg font-bold text-teal-700 mb-4 flex items-center justify-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Spring ISD Areas
              </h4>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Old Town Spring</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Bammel / Greater Inwood</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Northbrook</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Dekaney Area</span>
              </div>
            </div>

            {/* Other Areas */}
            <div>
              <h4 className="text-lg font-bold text-gray-700 mb-4 flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" />
                Other Spring Areas
              </h4>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Rayford / 2920</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Spring / I-45</span>
                <span className="bg-white px-4 py-2 rounded-lg text-gray-700 border border-cyan-200">Louetta Area</span>
              </div>
            </div>

            <p className="text-center text-gray-600 mt-8">
              <strong>All Spring ZIP Codes:</strong> 77373, 77379, 77388, 77389, 77090 + Adjacent Areas
            </p>
          </div>

          {/* Final Call to Action */}
          <div className="text-center mt-16">
            <p className="text-2xl text-gray-800 mb-8 font-semibold">
              Ready to experience the Dirt Free Carpet difference?
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-12 py-6 rounded-xl font-bold text-2xl hover:from-blue-700 hover:to-cyan-700 transition-all shadow-2xl hover:shadow-3xl"
            >
              <Phone className="w-8 h-8" />
              Call Now: (713) 730-2782
            </a>
            <p className="text-gray-600 mt-6">
              Serving Spring families with professional quality at fair prices since 1990
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
