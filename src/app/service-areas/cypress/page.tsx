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
  Hammer
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CypressServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How fast can you get to Cypress?",
      answer: "Average 40 minutes from our Houston base to most Cypress neighborhoods. Fairfield/southern Cypress: 35-40 min. Towne Lake/Blackhorse Ranch: 40 min. Bridgeland/northern areas: 40-45 min. Fast enough for same-day service, professional enough for quality results with TRUCK POWERED equipment. That's why 280+ Cypress families choose us!"
    },
    {
      question: "Do you serve all Cypress neighborhoods?",
      answer: "Yes! All Cypress communities: Bridgeland (all villages), Towne Lake, Fairfield, Coles Crossing, Copper Lakes, Blackhorse Ranch, Cypress Creek Lakes, Longwood, and all Cypress areas. We've served 280+ Cypress customers. All Cypress ZIP codes: 77433, 77429, 77095, 77065, 77084."
    },
    {
      question: "Is your cleaning safe for Cy-Fair ISD students?",
      answer: "Absolutely! Our chemical-free 'Super Water' technology uses zero harsh chemicals or soaps. Perfect for Cypress families with Cy-Fair students and pets. No toxic fumes, no chemical residue, no harsh smells. Kids can play on carpets immediately after cleaning. Safe enough to drink (proven on TV). Cy-Fair families trust us!"
    },
    {
      question: "Can you clean new construction in Bridgeland and Coles Crossing?",
      answer: "Yes - that's one of our specialties! Cypress is growing rapidly and we clean new construction daily. Remove all construction dust, deep clean builder-grade carpets, prepare entire home before move-in. Experience with all Cypress builders. Pre-move-in packages available. Start your new Cypress home fresh!"
    },
    {
      question: "Do you offer same-day service in Cypress?",
      answer: "Yes! Same-day service often available. Call by 2 PM for best same-day availability (based on our schedule). Our 40-minute response time makes same-day service very achievable. Weekend appointments also available. Flexible scheduling for busy Cy-Fair families!"
    },
    {
      question: "How much does carpet cleaning cost in Cypress?",
      answer: "We offer a 3-rooms-for-$99 special (restrictions apply). Standard pricing: $35-$65 per room based on size and condition. Average Cypress home (2,000-2,800 sq ft): $225-$400 for whole-house carpet cleaning. Free quotes always available. Call: (713) 730-2782."
    },
    {
      question: "Can you remove pet stains and odors?",
      answer: "Yes - with a guarantee! Many Cypress families have dogs (Bridgeland trails, Cypress parks). We specialize in pet stain and odor removal with guaranteed results. If we can't eliminate odor completely, you don't pay. Enzyme treatment breaks down biological matter. Chemical-free process safe for pets."
    },
    {
      question: "Do you work weekends for busy Cy-Fair families?",
      answer: "Yes! We understand Cypress families are busy - work, Cy-Fair schools, kids' activities, commutes to Houston. Saturday service and select Sunday appointments available. Flexible scheduling. Work around your family's schedule!"
    },
    {
      question: "How long do carpets take to dry?",
      answer: "Our TRUCK POWERED equipment extracts so much moisture that even in Houston-area humidity, carpets typically dry in 4-6 hours (vs. 24+ hours with weaker equipment). Walk on carpets immediately with protective covers. Perfect for Cypress families who need quick turnaround!"
    },
    {
      question: "Do you handle water damage emergencies in Cypress?",
      answer: "Yes - 24/7! Emergency line: (713) 730-2782. We respond to Cypress water emergencies (burst pipes, appliance leaks, storm damage) with 40-minute average response. Available holidays and weekends. Professional water extraction and structural drying!"
    },
    {
      question: "Why do so many Bridgeland families use you?",
      answer: "Bridgeland is one of our most popular areas! We've served hundreds of Bridgeland families. Fast 40-minute response, chemical-free safe for families, professional results, fair pricing, and reliable service. In master-planned communities, word spreads fast. When neighbors see great results, they recommend us. Same with Towne Lake and all Cypress!"
    },
    {
      question: "Can you handle air duct cleaning in new construction areas?",
      answer: "Absolutely! With Cypress's rapid growth, construction dust is everywhere. Air duct cleaning removes accumulated construction dust, allergens, and debris from your HVAC system. Highly recommended for new Cypress homes and areas near active construction. Improves air quality significantly!"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Cypress Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Cypress TX",
            "description": "Cypress carpet, tile, and upholstery cleaning",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Cypress",
              "addressRegion": "TX",
              "postalCode": "77433",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Cypress",
              "sameAs": "https://en.wikipedia.org/wiki/Cypress,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "280"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-700 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>POPULAR IN CYPRESS - 280+ CUSTOMERS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Cypress&apos;s Trusted<br />
              <span className="block text-yellow-300">Carpet & Floor Cleaning</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-emerald-100">
              Serving 280+ Cypress Families - Cy-Fair ISD&apos;s Choice for Clean Homes
            </p>

            {/* Cypress-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Clock className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">40 min</div>
                <div className="text-xs text-emerald-100">Response Time</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-emerald-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">280+</div>
                <div className="text-xs text-emerald-100">Cypress Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <GraduationCap className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Cy-Fair</div>
                <div className="text-xs text-emerald-100">ISD Trusted</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Heart className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Chemical</div>
                <div className="text-xs text-emerald-100">Free</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <PawPrint className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Pet</div>
                <div className="text-xs text-emerald-100">Friendly</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Hammer className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">New Build</div>
                <div className="text-xs text-emerald-100">Specialists</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <BadgeCheck className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Nextdoor</div>
                <div className="text-xs text-emerald-100">Favorite</div>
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
                className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Cypress Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-emerald-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>40-Minute Response to Cypress</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>280+ Cypress Families Served</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Chemical-Free Safe for Cy-Fair Kids</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY CYPRESS CHOOSES DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-emerald-700" />
              <span>280+ CYPRESS CUSTOMERS - POPULAR CHOICE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Cypress Families
              <span className="block text-emerald-700">Trust Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding Cypress&apos;s rapidly-growing community - from established neighborhoods to brand-new Bridgeland and Coles Crossing
            </p>
          </div>

          {/* Cypress Context */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-emerald-200 mb-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center flex-shrink-0">
                <Home className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Understanding Cypress&apos;s Community</h3>
                <p className="text-gray-700 text-lg mb-4">
                  Cypress is one of Houston&apos;s most exciting growth stories. From established neighborhoods to brand-new master-planned communities like Bridgeland and Towne Lake, Cypress families choose to live here for outstanding Cy-Fair ISD schools, safe neighborhoods, and family-focused living.
                </p>
                <p className="text-emerald-700 font-bold text-xl">
                  280+ Cypress families trust us with their homes - and growing every day.
                </p>
              </div>
            </div>
          </div>

          {/* What Makes Us Cypress's Choice */}
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Makes Us Cypress&apos;s Choice</h3>

          {/* Key Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">

            {/* 40-Minute Response */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-xl border-2 border-cyan-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-2">
                    <Zap className="w-3 h-3" />
                    <span>RELIABLE SERVICE</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">40-MINUTE RESPONSE TIME</h4>
                </div>
              </div>

              <p className="text-gray-800 font-bold mb-4 text-lg">Fast Service to Your Cypress Neighborhood:</p>
              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">From our Houston base to your Cypress home:</p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Bridgeland:</strong> 40-45 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Towne Lake:</strong> 40 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Fairfield:</strong> 35-40 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Cypress area / FM 1960:</strong> 40 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Copper Lakes:</strong> 40-45 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Blackhorse Ranch:</strong> 40 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Coles Crossing:</strong> 40-45 minutes</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-800 font-bold mb-3">Why 40 Minutes Works:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Same-day service easily achievable</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Fast enough for convenience</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Professional enough for quality results</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Flexible scheduling for busy Cy-Fair families</span>
                </li>
              </ul>

              <p className="text-lg font-bold text-emerald-700 bg-white rounded-lg p-4">
                Professional service when you need it.
              </p>
            </div>

            {/* 280+ Customers */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 shadow-xl border-2 border-emerald-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-2">
                    <Star className="w-3 h-3 fill-current" />
                    <span>POPULAR CHOICE</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">280+ CYPRESS CUSTOMERS</h4>
                </div>
              </div>

              <p className="text-gray-800 font-bold mb-4 text-lg">Cypress&apos;s Trusted Choice:</p>
              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">Growing number of Cypress families choose us:</p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span><strong>Bridgeland families</strong> trust us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span><strong>Towne Lake</strong> homeowners recommend us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span><strong>Fairfield</strong> residents rely on us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span><strong>Cy-Fair ISD families</strong> choose us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Throughout <strong>all of Cypress</strong> - popular choice</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-800 font-bold mb-3">Why 280+ Cypress families trust us:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Consistent quality results</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Chemical-free safe for families</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Professional TRUCK POWERED equipment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>Fair, transparent pricing</span>
                </li>
              </ul>

              <p className="text-lg font-bold text-emerald-700 bg-white rounded-lg p-4">
                Your Cypress neighbors are choosing us - there&apos;s a reason.
              </p>
            </div>

          </div>

          {/* Additional Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

            {/* Cy-Fair ISD Focused */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CY-FAIR ISD FAMILY FOCUSED</h3>
              <p className="text-gray-600 mb-4">
                Cy-Fair ISD is one of Texas&apos;s largest and best districts. Chemical-free safe for students, work around school schedules, fast drying so kids can play immediately.
              </p>
              <p className="text-emerald-700 font-semibold">
                From Bridgeland to Fairfield - Cy-Fair families trust us.
              </p>
            </div>

            {/* Same-Day Service */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SAME-DAY SERVICE FOR CYPRESS</h3>
              <p className="text-gray-600 mb-4">
                40 Minutes = Great Flexibility. Call by 2 PM - often cleaned today. Morning call = afternoon service possible. No waiting days for service.
              </p>
              <p className="text-emerald-700 font-semibold">
                That&apos;s the Cypress advantage.
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CHEMICAL-FREE = CYPRESS FAMILY SAFE</h3>
              <p className="text-gray-600 mb-4">
                Super Water technology. Safe for Cy-Fair students and Cypress pets. No harsh smells. Environmentally responsible. Play on carpets immediately.
              </p>
              <p className="text-emerald-700 font-semibold">
                280+ Cypress families choose chemical-free.
              </p>
            </div>

            {/* Professional Equipment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">TRUCK POWERED PROFESSIONAL</h3>
              <p className="text-gray-600 mb-4">
                10x more powerful than portable units. Faster drying in Houston humidity. Deeper clean, professional results. Worth every penny.
              </p>
              <p className="text-emerald-700 font-semibold">
                Cypress homes deserve professional equipment.
              </p>
            </div>

            {/* Master-Planned Specialist */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CYPRESS MASTER-PLANNED SPECIALIST</h3>
              <p className="text-gray-600 mb-4">
                Bridgeland (award-winning), Towne Lake, Fairfield, Coles Crossing - we&apos;ve cleaned hundreds of Cypress master-planned homes.
              </p>
              <p className="text-emerald-700 font-semibold">
                We know Cypress communities.
              </p>
            </div>

            {/* New Construction Experts */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Hammer className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">NEW CONSTRUCTION EXPERTS</h3>
              <p className="text-gray-600 mb-4">
                Cypress is building! New home cleaning specialists. Construction dust removal experts. Pre-move-in services. Fresh start in your new Cypress home.
              </p>
              <p className="text-emerald-700 font-semibold">
                New to Cypress? We&apos;ll make your home move-in ready.
              </p>
            </div>

          </div>

          {/* Nextdoor Favorite Badge */}
          <div className="mt-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-10 text-white text-center shadow-2xl">
            <BadgeCheck className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Nextdoor Neighborhood Favorite</h3>
            <p className="text-xl text-green-100 mb-6">
              Verified by your Cypress neighbors. Recommended throughout Bridgeland, Towne Lake, and all Cypress communities. Real neighbor endorsements.
            </p>
            <p className="text-lg font-bold">
              Your Cypress neighbors already trust us.
            </p>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 border-2 border-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Cypress Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 3: CYPRESS NEIGHBORHOODS WE SERVE
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>COMPLETE CYPRESS COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving Every
              <span className="block text-emerald-700">Cypress Neighborhood</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From established Fairfield to the newest Coles Crossing - we serve all of Cypress
            </p>
          </div>

          {/* Major Master-Planned Communities Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-xl p-6 mb-8">
            <h3 className="text-2xl font-bold text-center">Major Cypress Master-Planned Communities</h3>
          </div>

          {/* Bridgeland - VERY POPULAR */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-xl border-2 border-cyan-400 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-white fill-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-2xl font-bold text-gray-900">Bridgeland</h3>
                  <span className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    VERY POPULAR
                  </span>
                </div>
                <p className="text-gray-800 font-bold mb-3">Award-Winning Cypress Community</p>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>11,000+ homes planned</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Multiple villages and neighborhoods</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>One of America&apos;s best-selling master plans</span>
                    </li>
                  </ul>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Lakeland Village, Parkland Village</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Resort-style amenities</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Excellent Cy-Fair schools</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <p className="text-gray-800 font-bold mb-2">Why So Popular:</p>
                  <p className="text-gray-700">We&apos;ve served hundreds of Bridgeland families! Know all villages and sections. Experience with Bridgeland home styles. Trusted by your neighbors.</p>
                </div>
                <p className="text-gray-700 mb-2"><strong>Services Popular in Bridgeland:</strong> New home carpet cleaning (constant growth), Tile & grout sealing, Pet stain removal, Natural stone care (upscale homes)</p>
                <p className="text-emerald-700 font-bold">Response Time: 40-45 minutes</p>
              </div>
            </div>
          </div>

          {/* Other Major Communities Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">

            {/* Towne Lake */}
            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-6 shadow-lg border-2 border-emerald-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Towne Lake</h3>
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">⭐⭐ ESTABLISHED FAVORITE</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Premier Cypress Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• 2,000+ homes, Beautiful amenities and lake</li>
                    <li>• Mix of home styles, Strong Cy-Fair schools</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet cleaning, Upholstery, Tile & grout, Pet stain removal</p>
                  <p className="text-emerald-700 font-bold text-sm">Response: 40 minutes</p>
                </div>
              </div>
            </div>

            {/* Fairfield */}
            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-6 shadow-lg border-2 border-emerald-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Fairfield</h3>
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">⭐ MATURE COMMUNITY</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Established Cypress Master Plan</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• 5,000+ homes (1990s-2000s)</li>
                    <li>• Golf course, Mix of original and updated homes</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet restoration, Tile & grout deep cleaning, Natural stone</p>
                  <p className="text-emerald-700 font-bold text-sm">Response: 35-40 minutes</p>
                </div>
              </div>
            </div>

            {/* Coles Crossing */}
            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-6 shadow-lg border border-emerald-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-700 rounded-lg flex items-center justify-center">
                  <Hammer className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Coles Crossing</h3>
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">NEWEST</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Cypress&apos;s Latest Development</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Brand new master plan, Modern home designs</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> New construction cleaning, Builder-grade carpet, Pre-move-in</p>
                  <p className="text-emerald-700 font-bold text-sm">Response: 40-45 minutes</p>
                </div>
              </div>
            </div>

            {/* Copper Lakes */}
            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-6 shadow-lg border border-emerald-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-700 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Copper Lakes</h3>
                  <p className="text-gray-700 font-semibold mb-2">Golf Course Cypress Living</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Golf course community, Upscale homes</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet, upholstery, Natural stone restoration</p>
                  <p className="text-emerald-700 font-bold text-sm">Response: 40-45 minutes</p>
                </div>
              </div>
            </div>

            {/* Blackhorse Ranch */}
            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-6 shadow-lg border border-emerald-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-700 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Blackhorse Ranch</h3>
                  <p className="text-gray-700 font-semibold mb-2">Family-Oriented Cypress</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Family-focused, Good amenities, Cy-Fair schools</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet cleaning, Pet stain removal, Tile & grout</p>
                  <p className="text-emerald-700 font-bold text-sm">Response: 40 minutes</p>
                </div>
              </div>
            </div>

            {/* Cypress Creek Lakes */}
            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-6 shadow-lg border border-emerald-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-700 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Cypress Creek Lakes</h3>
                  <p className="text-gray-700 font-semibold mb-2">Established Cypress Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Family-friendly, Good schools</li>
                  </ul>
                  <p className="text-emerald-700 font-bold text-sm">Response: 40 minutes</p>
                </div>
              </div>
            </div>

          </div>

          {/* Other Cypress Neighborhoods */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Cypress Neighborhoods</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Longwood</h4>
                <p className="text-sm text-gray-600">Older established Cypress, Character homes (35-40 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Cypress Mill</h4>
                <p className="text-sm text-gray-600">Established neighborhood, Family homes (40 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Stone Gate</h4>
                <p className="text-sm text-gray-600">Family community, Mix of homes (40 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Cypress Point</h4>
                <p className="text-sm text-gray-600">Established area, Family-oriented (40 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Matzke Estates</h4>
                <p className="text-sm text-gray-600">Rural Cypress feel, Larger lots (40-45 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Cypress Area / FM 1960</h4>
                <p className="text-sm text-gray-600">Central Cypress location (40 min)</p>
              </div>
            </div>
          </div>

          {/* Don't See Your Neighborhood */}
          <div className="text-center bg-emerald-100 rounded-xl p-8 border border-emerald-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Don&apos;t See Your Cypress Neighborhood?</h3>
            <p className="text-gray-700 mb-4">
              We serve <strong>ALL</strong> of Cypress and surrounding northwest Houston areas! Jersey Village, Tomball, Spring - If you live in the Cypress area, we service you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:7137302782" className="inline-flex items-center gap-2 bg-emerald-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-800 transition-colors">
                <Phone className="w-5 h-5" />
                Call to Confirm: (713) 730-2782
              </a>
              <a href="sms:7137302782" className="inline-flex items-center gap-2 bg-white text-emerald-700 border-2 border-emerald-700 px-6 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                <MessageSquare className="w-5 h-5" />
                Text Your Community
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: CYPRESS ZIP CODES
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Navigation className="w-4 h-4" />
              <span>ALL CYPRESS ZIP CODES SERVED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving All
              <span className="block text-emerald-700">Cypress ZIP Codes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage across all Cypress postal codes - 40-minute response
            </p>
          </div>

          {/* Primary Cypress ZIP Codes */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Primary Cypress ZIP Codes</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-emerald-300">
                <div className="text-3xl font-bold text-emerald-700 mb-2">77433</div>
                <p className="font-bold text-gray-900 mb-2">Northwest Cypress</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• <strong>Bridgeland</strong> (all villages)</li>
                  <li>• <strong>Coles Crossing</strong> (newest development)</li>
                  <li>• Northern Cypress areas</li>
                  <li>• Response: <strong>40-45 minutes</strong></li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-emerald-300">
                <div className="text-3xl font-bold text-emerald-700 mb-2">77429</div>
                <p className="font-bold text-gray-900 mb-2">North Central Cypress</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• <strong>Towne Lake</strong> (established favorite)</li>
                  <li>• <strong>Copper Lakes</strong> (golf course)</li>
                  <li>• Cypress Creek Lakes</li>
                  <li>• Response: <strong>40 minutes</strong></li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-emerald-300">
                <div className="text-3xl font-bold text-emerald-700 mb-2">77095</div>
                <p className="font-bold text-gray-900 mb-2">South Cypress</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• <strong>Fairfield</strong> (mature community)</li>
                  <li>• <strong>Blackhorse Ranch</strong></li>
                  <li>• Southern Cypress neighborhoods</li>
                  <li>• Response: <strong>35-40 minutes</strong></li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-200">
                <div className="text-3xl font-bold text-emerald-700 mb-2">77065</div>
                <p className="font-bold text-gray-900 mb-2">East Cypress</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Eastern Cypress areas</li>
                  <li>• Near Jersey Village border</li>
                  <li>• Response: <strong>40 minutes</strong></li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-200">
                <div className="text-3xl font-bold text-emerald-700 mb-2">77084</div>
                <p className="font-bold text-gray-900 mb-2">West Cypress</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Western Cypress neighborhoods</li>
                  <li>• Near Katy border</li>
                  <li>• Response: <strong>40 minutes</strong></li>
                </ul>
              </div>

            </div>
          </div>

          {/* Adjacent Areas Also Served */}
          <div className="bg-gradient-to-br from-gray-50 to-emerald-50 rounded-xl p-8 border border-emerald-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Adjacent Areas Also Served</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-emerald-700">77377</div>
                <p className="text-sm text-gray-600">Tomball</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-700">77388</div>
                <p className="text-sm text-gray-600">Spring</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-700">77064</div>
                <p className="text-sm text-gray-600">Jersey Village</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-700">77070</div>
                <p className="text-sm text-gray-600">NW Houston</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: CYPRESS SERVICES
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>COMPLETE CYPRESS SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional Cleaning
              <span className="block text-emerald-700">For Every Cypress Need</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From carpet to tile to upholstery - serving 280+ Cypress families
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Residential Carpet - MOST POPULAR */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 shadow-xl border-2 border-emerald-400">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-emerald-700 rounded-full flex items-center justify-center">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold mb-1">
                    <Star className="w-3 h-3 fill-current" />
                    MOST POPULAR
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">Residential Carpet Cleaning</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Most requested service in Cypress! Deep carpet cleaning for Cy-Fair family homes. 3 rooms for $99 special. Chemical-free safe for students and pets.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>3 Rooms for $99 (restrictions apply)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>TRUCK POWERED equipment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>4-6 hour dry time</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Safe for Cy-Fair students</span>
                </li>
              </ul>
              <Button asChild className="w-full bg-emerald-700 hover:bg-emerald-800">
                <Link href="/services/carpet-cleaning">Learn More</Link>
              </Button>
            </div>

            {/* New Construction Cleaning - POPULAR */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-xl border-2 border-cyan-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-cyan-600 rounded-full flex items-center justify-center">
                  <Hammer className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold mb-1">
                    <Star className="w-3 h-3 fill-current" />
                    POPULAR
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">New Construction Cleaning</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Cypress is growing! Bridgeland, Coles Crossing new homes. Remove ALL construction dust. Deep clean builder-grade carpets. Pre-move-in packages. Fresh start!
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Construction dust removal</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Builder-grade carpet deep cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Pre-move-in whole home service</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Experience with all Cypress builders</span>
                </li>
              </ul>
              <Button asChild className="w-full bg-cyan-600 hover:bg-cyan-700">
                <a href="tel:7137302782">Get New Home Quote</a>
              </Button>
            </div>

            {/* Tile & Grout - POPULAR */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Droplets className="w-7 h-7 text-emerald-700" />
                </div>
                <div>
                  <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold mb-1">POPULAR</span>
                  <h3 className="text-xl font-bold text-gray-900">Tile & Grout Cleaning</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Many Cypress homes have tile floors! Deep tile & grout cleaning. Professional sealing. Houston humidity protection. Kitchen, bathrooms, entryways sparkle!
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Deep grout line cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Professional sealing available</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>$0.75-$1.50 per sq ft</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50">
                <Link href="/services/tile-grout">Learn More</Link>
              </Button>
            </div>

            {/* Pet Stain & Odor - POPULAR */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                  <PawPrint className="w-7 h-7 text-emerald-700" />
                </div>
                <div>
                  <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold mb-1">POPULAR</span>
                  <h3 className="text-xl font-bold text-gray-900">Pet Stain & Odor Removal</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Cypress is dog-friendly! Bridgeland trails, Cypress parks. GUARANTEED pet stain and odor removal. If we can&apos;t eliminate odor 100%, you don&apos;t pay!
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>100% odor removal guarantee</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Enzyme treatment breaks down biologicals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Chemical-free safe for pets</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50">
                <Link href="/services/pet-stain-removal">Learn More</Link>
              </Button>
            </div>

            {/* Upholstery */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Sofa className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Upholstery Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Cy-Fair family living = furniture gets used! Sofas, chairs, sectionals deep cleaned. Chemical-free safe for families. Fabric protection available.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>All fabric types</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Stain protection available</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50">
                <Link href="/services/upholstery-cleaning">Learn More</Link>
              </Button>
            </div>

            {/* Water Damage - 24/7 EMERGENCY */}
            <div className="bg-red-50 rounded-xl p-8 shadow-lg border-2 border-red-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center">
                  <CloudRain className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold mb-1">24/7 EMERGENCY</span>
                  <h3 className="text-xl font-bold text-gray-900">Water Damage Restoration</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Cypress water emergencies? 40-minute response! Burst pipes, appliance leaks, storm damage. Professional water extraction and structural drying. Available holidays!
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span>24/7 emergency line</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span>40-minute Cypress response</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span>Professional extraction equipment</span>
                </li>
              </ul>
              <Button asChild className="w-full bg-red-600 hover:bg-red-700">
                <a href="tel:7137302782">Emergency: (713) 730-2782</a>
              </Button>
            </div>

            {/* Natural Stone - PREMIUM */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-8 shadow-lg border-2 border-amber-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="bg-amber-600 text-white px-2 py-1 rounded-full text-xs font-bold mb-1">PREMIUM</span>
                  <h3 className="text-xl font-bold text-gray-900">Natural Stone Cleaning</h3>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Upscale Cypress homes (Copper Lakes, Bridgeland) have natural stone. Marble, travertine, granite restoration. Professional sealing. Free assessment!
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  <span>All stone types (marble, travertine, etc.)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  <span>Restoration and sealing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  <span>$2-$8 per sq ft (free assessment)</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-amber-600 text-amber-600 hover:bg-amber-50">
                <Link href="/services/natural-stone-cleaning">Learn More</Link>
              </Button>
            </div>

            {/* Air Duct Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Wind className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Air Duct Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Houston allergens + construction dust from Cypress growth = dirty ducts! Professional HVAC cleaning. Improve air quality. Highly recommended for new Cypress homes!
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Remove construction dust</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Improve air quality</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50">
                <Link href="/services/air-duct">Learn More</Link>
              </Button>
            </div>

            {/* Area Rug Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Package className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Area Rug Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Upscale Cypress homes have beautiful area rugs. Professional rug cleaning. Persian, Oriental, synthetic. Pickup and delivery available.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>All rug types</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Pickup/delivery available</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50">
                <Link href="/services/area-rug-cleaning">Learn More</Link>
              </Button>
            </div>

            {/* Commercial Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Building2 className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Commercial Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Cypress businesses along FM 1960 and Highway 290 corridors. Professional commercial carpet, tile, upholstery cleaning. Evening and weekend scheduling available.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>After-hours scheduling</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>All commercial services</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="w-full border-emerald-700 text-emerald-700 hover:bg-emerald-50">
                <Link href="/services/commercial-cleaning">Learn More</Link>
              </Button>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-lg text-gray-600 mb-6">Need a custom service combination for your Cypress home?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-emerald-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-emerald-700 border-2 border-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Custom Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 6: PROBLEMS WE SOLVE FOR CYPRESS
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>CYPRESS-SPECIFIC CHALLENGES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cypress Cleaning Challenges
              <span className="block text-emerald-700">We Solve Daily</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the unique needs of Cypress&apos;s rapidly-growing community
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Construction Dust */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-cyan-300">
              <Hammer className="w-12 h-12 text-cyan-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Constant Construction = Construction Dust</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Cypress is GROWING! Bridgeland, Coles Crossing, new construction everywhere. Construction dust coats everything - carpets, air ducts, surfaces.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: Expert construction dust removal. Deep carpet cleaning. Air duct cleaning for new homes. Fresh start!
              </p>
            </div>

            {/* Cy-Fair ISD Families */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-emerald-300">
              <GraduationCap className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">High-Traffic Cy-Fair ISD Families</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Cypress families = Cy-Fair ISD students + sports + activities. Carpets take a beating. Need SAFE, chemical-free cleaning.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: Chemical-free Super Water safe for students. Flexible scheduling around school. Fast drying. 280+ Cy-Fair families trust us!
              </p>
            </div>

            {/* Dog-Friendly Cypress */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-emerald-300">
              <PawPrint className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dog-Friendly Cypress</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Bridgeland trails, Cypress parks, dog-loving families = pet accidents, muddy paws, odors. Standard cleaning doesn&apos;t work.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: GUARANTEED pet odor removal. Enzyme treatments. Chemical-free safe for pets. If we can&apos;t eliminate odor 100%, you don&apos;t pay!
              </p>
            </div>

            {/* Master-Planned Standards */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <Award className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Master-Planned Community Standards</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Bridgeland (award-winning), Towne Lake, Fairfield homeowners have HIGH STANDARDS. Expect professional results.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: TRUCK POWERED professional equipment. Experience with ALL Cypress master plans. Results that meet community standards!
              </p>
            </div>

            {/* Luxury Homes */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <Sparkles className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Luxury Home Features</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Upscale Cypress homes (Copper Lakes, Bridgeland) have natural stone, expensive rugs, delicate upholstery. Need experts!
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: Natural stone restoration specialists. Persian/Oriental rug experts. Careful treatment of luxury materials!
              </p>
            </div>

            {/* Houston Climate */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <CloudRain className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Houston-Area Climate</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Houston humidity = mold concerns, long drying times, allergens. Standard equipment leaves carpets wet 24+ hours!
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: TRUCK POWERED equipment extracts maximum moisture. 4-6 hour dry time even in Houston humidity! Mold prevention built-in!
              </p>
            </div>

            {/* Commuters */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <Navigation className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Northwest Houston Commuters</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Many Cypress families commute to Energy Corridor, downtown Houston. Need weekend service, flexible scheduling.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: Saturday service and select Sundays. Flexible scheduling. 40-minute response = same-day service possible!
              </p>
            </div>

            {/* Diverse Community */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <Users className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Cypress Community</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Cypress is wonderfully diverse. Different cultural expectations, different flooring types, varied needs.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: Respectful, professional service for ALL Cypress families. Experience with all flooring types. Fair pricing always!
              </p>
            </div>

            {/* School Year Cycles */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <Calendar className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">School Year Cycles</h3>
              <p className="text-gray-700 mb-4">
                <strong>The Challenge:</strong> Cy-Fair ISD families = seasonal demand. Back-to-school cleaning rush, summer deep cleans, holiday prep.
              </p>
              <p className="text-emerald-700 font-bold">
                ✓ Our Solution: We understand Cy-Fair calendar! Book ahead for busy seasons. Reliable service throughout the school year!
              </p>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="bg-emerald-100 rounded-xl p-8 border border-emerald-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                See Your Cypress Challenge Here?
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                We&apos;ve solved these problems for 280+ Cypress families. We can solve yours too.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center gap-2 bg-emerald-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-800 transition-colors shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Call: (713) 730-2782
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-emerald-700 border-2 border-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  Email Us
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 7: CYPRESS TESTIMONIALS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-emerald-700" />
              <span>280+ HAPPY CYPRESS CUSTOMERS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Cypress
              <span className="block text-emerald-700">Neighbors Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real reviews from real Cypress families - Bridgeland, Towne Lake, Fairfield, and beyond
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Bridgeland New Construction */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-lg border border-cyan-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg italic">
                &quot;Just moved into our new Bridgeland home and the builder-grade carpet was covered in construction dust. They completely transformed our carpets before we moved furniture in! Fast 45-minute response from Houston, chemical-free safe for our kids, and the carpets looked BRAND NEW. Worth every penny. Welcome to Bridgeland service!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center">
                  <Hammer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Jennifer M.</div>
                  <div className="text-sm text-gray-600">Bridgeland (Lakeland Village) - New Construction</div>
                </div>
              </div>
            </div>

            {/* Towne Lake Family */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg italic">
                &quot;Three kids in Cy-Fair ISD = HIGH TRAFFIC carpets! They cleaned our whole Towne Lake house and the results were amazing. The chemical-free cleaning is so important to us - no harsh smells, kids played on carpets right after. Plus they got out a pet stain we thought was permanent. 40 minutes from Houston? Worth the wait for this quality!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-700 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Michael & Sarah T.</div>
                  <div className="text-sm text-gray-600">Towne Lake - Cy-Fair ISD Family</div>
                </div>
              </div>
            </div>

            {/* Fairfield Established Home */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg italic">
                &quot;Our Fairfield home is 20+ years old and the carpets had seen better days. I honestly thought we&apos;d need to replace them. He brought them back to life! TRUCK POWERED equipment made a huge difference vs the small companies we&apos;d tried before. Fair pricing, honest service, and our Southern Cypress location meant only 35 minutes. Highly recommend!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-700 rounded-full flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">David R.</div>
                  <div className="text-sm text-gray-600">Fairfield - Established Home</div>
                </div>
              </div>
            </div>

            {/* Copper Lakes Luxury */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-8 shadow-lg border border-amber-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg italic">
                &quot;We have travertine floors and expensive area rugs throughout our Copper Lakes home. Needed someone we could TRUST with our luxury surfaces. They were incredibly professional, careful, and knowledgeable. The natural stone looks amazing and the rugs came back perfect. Premium service for our premium home!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Patricia L.</div>
                  <div className="text-sm text-gray-600">Copper Lakes - Luxury Home</div>
                </div>
              </div>
            </div>

            {/* Cypress Pet Owner */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg italic">
                &quot;Our dog had multiple accidents on our carpets and the odor was TERRIBLE. Other companies tried and failed. His guarantee said if he couldn&apos;t eliminate the odor 100%, we wouldn&apos;t pay. Well, he DID eliminate it 100%! ZERO odor now. The enzyme treatment worked miracles. Blackhorse Ranch neighbors - call this guy!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-700 rounded-full flex items-center justify-center">
                  <PawPrint className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Amanda K.</div>
                  <div className="text-sm text-gray-600">Blackhorse Ranch - Pet Owner</div>
                </div>
              </div>
            </div>

            {/* Busy Cypress Family */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg italic">
                &quot;Both my wife and I commute to Houston for work, three kids in Cy-Fair schools. We called at 10 AM on Saturday and he was at our Cypress home by 1 PM! SAME-DAY service with that 40-minute response time. Professional, fast, and our carpets were dry by dinner. Perfect for busy families!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-700 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Robert & Lisa H.</div>
                  <div className="text-sm text-gray-600">Cypress / FM 1960 - Busy Cy-Fair Family</div>
                </div>
              </div>
            </div>

          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center bg-emerald-700 text-white rounded-2xl p-10">
            <h3 className="text-3xl font-bold mb-4">Join 280+ Happy Cypress Families</h3>
            <p className="text-xl text-emerald-100 mb-8">
              Your Cypress neighbors trust us. You can too.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: RESPONSE TIME DETAIL
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Clock className="w-4 h-4" />
              <span>40-MINUTE RELIABLE RESPONSE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Understanding Our
              <span className="block text-emerald-700">40-Minute Cypress Response</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fast enough for convenience, professional enough for quality
            </p>
          </div>

          {/* Main Response Time Explanation */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-10 shadow-xl border-2 border-cyan-300 mb-12">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-cyan-600 rounded-full flex items-center justify-center">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Why 40 Minutes Works for Cypress</h3>
                <p className="text-lg text-gray-700 mb-6">
                  From our Houston base to your Cypress home averages 40 minutes. Not the absolute fastest (that would require a Cypress office), but the BEST BALANCE of speed and quality for professional service.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3 text-lg">What 40 Minutes Means:</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                        <span>Same-day service easily achievable</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                        <span>Morning call = afternoon service possible</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                        <span>Flexible scheduling for your busy life</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                        <span>Emergency water damage response under 1 hour</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3 text-lg">Why Not 15 Minutes?</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-cyan-600 mt-0.5" />
                        <span>Would require Cypress office = higher prices</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-cyan-600 mt-0.5" />
                        <span>Smaller equipment for fast travel = weaker results</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-cyan-600 mt-0.5" />
                        <span>We bring TRUCK POWERED professional equipment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-cyan-600 mt-0.5" />
                        <span>40 minutes is the sweet spot: fast + quality</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Response Time by Cypress Community */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Response Time by Cypress Community</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-emerald-50 rounded-lg p-6">
                <div className="font-bold text-emerald-700 text-xl mb-2">35-40 Minutes</div>
                <p className="text-gray-900 font-semibold mb-2">Fastest Cypress Areas:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Fairfield (southern Cypress)</li>
                  <li>• Longwood</li>
                  <li>• Southern Cypress neighborhoods</li>
                  <li>• Eastern Cypress / FM 1960</li>
                </ul>
              </div>
              <div className="bg-cyan-50 rounded-lg p-6">
                <div className="font-bold text-cyan-700 text-xl mb-2">40 Minutes</div>
                <p className="text-gray-900 font-semibold mb-2">Standard Cypress Response:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Towne Lake</li>
                  <li>• Blackhorse Ranch</li>
                  <li>• Cypress Creek Lakes</li>
                  <li>• Most central Cypress</li>
                </ul>
              </div>
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="font-bold text-blue-700 text-xl mb-2">40-45 Minutes</div>
                <p className="text-gray-900 font-semibold mb-2">Northern Cypress:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Bridgeland (all villages)</li>
                  <li>• Coles Crossing</li>
                  <li>• Copper Lakes</li>
                  <li>• Northwestern Cypress</li>
                </ul>
              </div>
            </div>
          </div>

          {/* The Quality Difference */}
          <div className="bg-gradient-to-br from-emerald-700 to-teal-700 text-white rounded-2xl p-10 shadow-xl">
            <div className="text-center mb-8">
              <Zap className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-4">The Quality Difference</h3>
              <p className="text-xl text-emerald-100">
                40 minutes lets us bring TRUCK POWERED professional equipment that 10x outperforms portable units
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">10x</div>
                <div className="text-emerald-100">More Suction Power Than Portable Units</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">4-6 hrs</div>
                <div className="text-emerald-100">Dry Time (vs 24+ hours for weak equipment)</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">280+</div>
                <div className="text-emerald-100">Cypress Families Trust This Approach</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 9: CYPRESS PRICING
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>TRANSPARENT CYPRESS PRICING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Fair Pricing
              <span className="block text-emerald-700">For Cypress Families</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No hidden fees. No travel charges. Transparent pricing for all Cypress neighborhoods.
            </p>
          </div>

          {/* Special Offer */}
          <div className="bg-gradient-to-br from-yellow-400 to-orange-400 text-gray-900 rounded-2xl p-10 shadow-xl mb-12 text-center">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-current" />
              <span>LIMITED TIME CYPRESS OFFER</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-4">3 Rooms for $99</h3>
            <p className="text-xl mb-6">
              Popular with Cy-Fair ISD families! Get started with professional carpet cleaning.
            </p>
            <p className="text-sm font-bold">
              *Restrictions apply. Standard-sized rooms. Additional services and rooms extra. Call for details: (713) 730-2782
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">

            {/* Residential Carpet Pricing */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 shadow-lg border-2 border-emerald-300">
              <Home className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Residential Carpet Cleaning</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-gray-900">Per Room:</span>
                    <span className="text-xl font-bold text-emerald-700">$35-$65</span>
                  </div>
                  <p className="text-sm text-gray-600">Based on room size and condition</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-gray-900 mb-2">Average Cypress Home:</div>
                  <p className="text-gray-700 mb-2">2,000-2,800 sq ft typical</p>
                  <div className="text-xl font-bold text-emerald-700">$225-$400</div>
                  <p className="text-sm text-gray-600">Whole house carpet cleaning</p>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>TRUCK POWERED equipment included</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Chemical-free Super Water</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>No travel charges to Cypress</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* New Construction Cleaning */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-lg border-2 border-cyan-300">
              <Hammer className="w-12 h-12 text-cyan-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">New Construction Cleaning</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-gray-900 mb-2">Custom Quote Required</div>
                  <p className="text-gray-700 mb-2">Popular in Bridgeland & Coles Crossing</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-gray-900 mb-2">Package Includes:</div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                      <span>Construction dust removal (all rooms)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                      <span>Deep clean builder-grade carpet</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                      <span>Tile & grout cleaning (if needed)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                      <span>Pre-move-in whole home service</span>
                    </li>
                  </ul>
                </div>
                <Button asChild className="w-full bg-cyan-600 hover:bg-cyan-700">
                  <a href="tel:7137302782">Get New Home Quote</a>
                </Button>
              </div>
            </div>

            {/* Tile & Grout */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <Droplets className="w-12 h-12 text-emerald-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tile & Grout Cleaning</h3>
              <div className="space-y-4">
                <div className="bg-emerald-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-gray-900">Per Square Foot:</span>
                    <span className="text-xl font-bold text-emerald-700">$0.75-$1.50</span>
                  </div>
                  <p className="text-sm text-gray-600">Deep cleaning + professional sealing available</p>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Deep grout line extraction</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Professional sealing (extra)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Houston humidity protection</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Natural Stone */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-8 shadow-lg border border-amber-200">
              <Sparkles className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Natural Stone Cleaning</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-gray-900">Per Square Foot:</span>
                    <span className="text-xl font-bold text-amber-700">$2-$8</span>
                  </div>
                  <p className="text-sm text-gray-600">Varies by stone type and condition</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-amber-700 mb-2">FREE Assessment</p>
                  <p className="text-sm text-gray-700">For upscale Cypress homes with marble, travertine, granite</p>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600" />
                    <span>Popular in Copper Lakes, Bridgeland</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600" />
                    <span>Restoration and sealing</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>

          {/* Other Services */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Services - Custom Quotes</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <Sofa className="w-10 h-10 text-emerald-700 mx-auto mb-2" />
                <div className="font-bold text-gray-900">Upholstery</div>
                <p className="text-sm text-gray-600">Per piece pricing</p>
              </div>
              <div>
                <PawPrint className="w-10 h-10 text-emerald-700 mx-auto mb-2" />
                <div className="font-bold text-gray-900">Pet Treatment</div>
                <p className="text-sm text-gray-600">Added to cleaning</p>
              </div>
              <div>
                <CloudRain className="w-10 h-10 text-emerald-700 mx-auto mb-2" />
                <div className="font-bold text-gray-900">Water Damage</div>
                <p className="text-sm text-gray-600">Emergency pricing</p>
              </div>
              <div>
                <Wind className="w-10 h-10 text-emerald-700 mx-auto mb-2" />
                <div className="font-bold text-gray-900">Air Duct</div>
                <p className="text-sm text-gray-600">Whole home service</p>
              </div>
            </div>
          </div>

          {/* Pricing Guarantee */}
          <div className="bg-emerald-100 rounded-xl p-8 border border-emerald-200 text-center">
            <Shield className="w-16 h-16 text-emerald-700 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Pricing Promise to Cypress</h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div>
                <div className="font-bold text-gray-900 mb-2">No Hidden Fees</div>
                <p className="text-sm text-gray-700">Quote is what you pay</p>
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-2">No Travel Charges</div>
                <p className="text-sm text-gray-700">Free service to all Cypress</p>
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-2">Fair & Transparent</div>
                <p className="text-sm text-gray-700">280+ families trust our pricing</p>
              </div>
            </div>
            <div className="mt-8">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-emerald-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Get Free Cypress Quote: (713) 730-2782
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 10: CYPRESS FAQ
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <HelpCircle className="w-4 h-4" />
              <span>CYPRESS FAQ</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked
              <span className="block text-emerald-700">Cypress Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Common questions from Cypress families - answered
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-emerald-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-emerald-50 transition-colors"
                >
                  <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-emerald-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-emerald-700 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <div className="pt-4 border-t border-emerald-100">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions CTA */}
          <div className="mt-16 text-center bg-emerald-700 text-white rounded-2xl p-10">
            <h3 className="text-2xl font-bold mb-4">Still Have Cypress Questions?</h3>
            <p className="text-emerald-100 mb-8 text-lg">
              We&apos;re here to help! Call, text, or email - whatever works for you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <a
                href="sms:7137302782"
                className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Us
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 11: WHY CYPRESS TRUSTS US
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-current" />
              <span>280+ CYPRESS FAMILIES TRUST US</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Cypress
              <span className="block text-emerald-700">Trusts Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From Bridgeland to Fairfield - here&apos;s why Cypress chooses us
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* 280+ Customers - POPULAR */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 shadow-xl border-2 border-emerald-400">
              <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Star className="w-3 h-3 fill-current" />
                POPULAR
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">280+ Cypress Customers</h3>
              <p className="text-gray-700">
                Strong presence throughout Bridgeland, Towne Lake, Fairfield, and all Cypress. Popular choice for a reason - consistent quality and reliability!
              </p>
            </div>

            {/* 40-Minute Response - RELIABLE */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-xl border-2 border-cyan-400">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-1 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Zap className="w-3 h-3" />
                RELIABLE
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">40-Minute Response Time</h3>
              <p className="text-gray-700">
                Fast enough for same-day service, professional enough for quality results. The sweet spot between speed and excellence. Cypress families appreciate the balance!
              </p>
            </div>

            {/* Cy-Fair ISD Focused */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-emerald-200">
              <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cy-Fair ISD Family Focused</h3>
              <p className="text-gray-700">
                Chemical-free safe for students. Flexible scheduling around school. We understand Cy-Fair families&apos; priorities. Trusted throughout the district!
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Chemical-Free Safe</h3>
              <p className="text-gray-700">
                Super Water technology with ZERO harsh chemicals. Safe for Cy-Fair students, Cypress pets, entire family. No toxic fumes. Play on carpets immediately!
              </p>
            </div>

            {/* Professional Equipment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">TRUCK POWERED Professional</h3>
              <p className="text-gray-700">
                10x more powerful than portable units. Faster drying in Houston humidity. Deeper clean. Worth the 40-minute drive to bring this equipment!
              </p>
            </div>

            {/* New Construction Specialists */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-lg border-2 border-cyan-200">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mb-4">
                <Hammer className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Star className="w-3 h-3 fill-current" />
                POPULAR
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">New Construction Specialists</h3>
              <p className="text-gray-700">
                Cypress is growing! Expert in Bridgeland & Coles Crossing new homes. Construction dust removal. Pre-move-in packages. Fresh start in your new Cypress home!
              </p>
            </div>

            {/* Master-Planned Experts */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Master-Planned Community Experts</h3>
              <p className="text-gray-700">
                Experience with ALL Cypress master plans. Bridgeland (hundreds served), Towne Lake, Fairfield, Coles Crossing. We know your community standards!
              </p>
            </div>

            {/* Fair Pricing */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <DollarSign className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fair, Transparent Pricing</h3>
              <p className="text-gray-700">
                3 Rooms for $99 special. No hidden fees. No travel charges to Cypress. Quote is what you pay. 280+ families trust our pricing!
              </p>
            </div>

            {/* 35+ Years Experience */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">35+ Years Serving Area</h3>
              <p className="text-gray-700">
                Decades of experience. Family-owned and operated. Not a franchise. Direct relationship with you. Trusted throughout Greater Houston!
              </p>
            </div>

            {/* Satisfaction Guaranteed */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Satisfaction Guaranteed</h3>
              <p className="text-gray-700">
                Pet odor removal 100% guaranteed or you don&apos;t pay. Quality workmanship. Professional results. Your satisfaction is our reputation!
              </p>
            </div>

          </div>

          {/* Nextdoor Badge */}
          <div className="mt-16 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl p-10 text-center shadow-2xl">
            <BadgeCheck className="w-20 h-20 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">Nextdoor Neighborhood Favorite</h3>
            <p className="text-xl text-green-100 mb-6">
              Verified and recommended by your Cypress neighbors throughout Bridgeland, Towne Lake, Fairfield, and all Cypress communities.
            </p>
            <p className="text-lg font-bold">
              Real neighbor endorsements. Real Cypress results.
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 12: FINAL CTA
          ============================================ */}
      <section className="py-20 bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>READY TO JOIN 280+ HAPPY CYPRESS FAMILIES?</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Get Your Cypress Home
              <span className="block text-yellow-300">Professionally Cleaned Today</span>
            </h2>
            <p className="text-2xl text-emerald-100 mb-4">
              40-Minute Response • Chemical-Free Safe • TRUCK POWERED Professional
            </p>
            <p className="text-xl text-emerald-200">
              Serving Bridgeland, Towne Lake, Fairfield, Coles Crossing, and All Cypress Communities
            </p>
          </div>

          {/* Contact Methods Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">

            {/* Call */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center hover:bg-white/20 transition-colors">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Call Now</h3>
              <a
                href="tel:7137302782"
                className="text-3xl font-bold text-yellow-300 hover:text-yellow-200 transition-colors block mb-2"
              >
                (713) 730-2782
              </a>
              <p className="text-emerald-100">Fastest way to book</p>
            </div>

            {/* Text */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center hover:bg-white/20 transition-colors">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Text Us</h3>
              <a
                href="sms:7137302782"
                className="text-3xl font-bold text-yellow-300 hover:text-yellow-200 transition-colors block mb-2"
              >
                (713) 730-2782
              </a>
              <p className="text-emerald-100">Quick questions? Text!</p>
            </div>

            {/* Email */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center hover:bg-white/20 transition-colors">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Email</h3>
              <a
                href="mailto:dirtfreecarpet@ymail.com"
                className="text-lg font-bold text-yellow-300 hover:text-yellow-200 transition-colors block mb-2 break-all"
              >
                dirtfreecarpet@ymail.com
              </a>
              <p className="text-emerald-100">Detailed inquiries welcome</p>
            </div>

          </div>

          {/* Emergency Water Damage */}
          <div className="bg-red-600 rounded-2xl p-8 mb-12 text-center">
            <CloudRain className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-3">Cypress Water Emergency?</h3>
            <p className="text-xl mb-4">24/7 Emergency Response • 40-Minute Cypress Response</p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-xl hover:bg-red-50 transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Emergency Line: (713) 730-2782
            </a>
          </div>

          {/* Complete Services Summary */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">Complete Cypress Services</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Residential Carpet Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">New Construction Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Tile & Grout Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Pet Stain & Odor Removal</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Upholstery Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Water Damage Restoration</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Natural Stone Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Air Duct Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Area Rug Cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Commercial Cleaning</span>
              </div>
            </div>
          </div>

          {/* All Cypress Neighborhoods */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">All Cypress Neighborhoods Served</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Bridgeland</div>
                <p className="text-sm text-emerald-100">(VERY POPULAR)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Towne Lake</div>
                <p className="text-sm text-emerald-100">(Established Favorite)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Fairfield</div>
                <p className="text-sm text-emerald-100">(Mature Community)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Coles Crossing</div>
                <p className="text-sm text-emerald-100">(Newest)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Copper Lakes</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Blackhorse Ranch</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Cypress Creek Lakes</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Longwood</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Cypress Mill</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Stone Gate</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Cypress Point</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">All Cypress Areas</div>
              </div>
            </div>
          </div>

          {/* Cypress ZIP Codes */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-2xl font-bold text-center mb-6">Cypress ZIP Codes</h3>
            <div className="flex flex-wrap justify-center gap-4 text-lg font-bold">
              <span className="bg-white/20 px-4 py-2 rounded-lg">77433</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77429</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77095</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77065</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77084</span>
            </div>
          </div>

          {/* Final CTA Buttons */}
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-8">Ready to Experience the Difference?</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-3 bg-yellow-400 text-gray-900 px-10 py-5 rounded-xl font-bold text-xl hover:bg-yellow-300 transition-colors shadow-2xl hover:shadow-3xl"
              >
                <Phone className="w-6 h-6" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-white text-emerald-700 px-10 py-5 rounded-xl font-bold text-xl hover:bg-emerald-50 transition-colors shadow-2xl"
              >
                <Send className="w-6 h-6" />
                Request Free Quote
              </Link>
            </div>
            <p className="mt-8 text-xl text-emerald-100">
              <strong>280+ Cypress families</strong> trust us with their homes. <strong>You can too.</strong>
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
