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
  Stethoscope
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PearlandServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How fast can you get to Pearland?",
      answer: "Average 35 minutes from our Houston base to most Pearland neighborhoods. Old Pearland/northern areas: 30-35 min. Silverlake/Southwyck: 35 min. Shadow Creek Ranch: 35-40 min. Fast enough for same-day service, professional enough for quality TRUCK POWERED equipment. That's why 310+ Pearland families choose us!"
    },
    {
      question: "Do you serve both Pearland ISD and Alvin ISD areas?",
      answer: "Absolutely! We serve all Pearland neighborhoods regardless of school district. Pearland ISD areas (Shadow Creek Ranch, Silverlake, most of Pearland) and Alvin ISD areas in southern Pearland. We've served 310+ Pearland families across all communities and both school districts."
    },
    {
      question: "Is your cleaning safe for Pearland ISD and Alvin ISD students?",
      answer: "Yes - 100% chemical-free! Our proprietary 'Super Water' technology uses zero harsh chemicals or soaps. Perfect for Pearland families with students and pets. No toxic fumes, no chemical residue, no harsh smells. Kids can play on carpets immediately after cleaning. Safe enough to drink (proven on TV). Pearland school families trust us!"
    },
    {
      question: "Do you offer same-day service in Pearland?",
      answer: "Yes! Same-day service often available. Call by 2 PM for best same-day availability (based on our schedule). Our 35-minute response time makes same-day service very achievable. Weekend appointments also available. Flexible scheduling for busy Pearland families!"
    },
    {
      question: "How much does carpet cleaning cost in Pearland?",
      answer: "We offer a 3-rooms-for-$99 special (restrictions apply). Standard pricing: $35-$65 per room based on size and condition. Average Pearland home (2,000-2,800 sq ft): $225-$400 for whole-house carpet cleaning. Free quotes always available. No travel charges to Pearland! Call: (713) 730-2782."
    },
    {
      question: "Why do so many Shadow Creek Ranch families use you?",
      answer: "Shadow Creek Ranch is one of our most popular areas! We've served hundreds of Shadow Creek families. Fast 35-minute response, chemical-free safe for families, professional results, fair pricing, and reliable service. In master-planned communities, word spreads fast. When neighbors see great results, they recommend us. Same with Silverlake and all Pearland!"
    },
    {
      question: "Can you remove pet stains and odors?",
      answer: "Yes - with a guarantee! Many Pearland families have dogs (Centennial Park, Shadow Creek trails are great!). We specialize in pet stain and odor removal with guaranteed results. If we can't eliminate odor completely, you don't pay. Enzyme treatment breaks down biological matter. Chemical-free process safe for pets."
    },
    {
      question: "Do you work with Medical Center professionals' schedules?",
      answer: "Absolutely! We understand many Pearland residents work at Texas Medical Center with demanding schedules, shifts, and call rotations. We offer flexible scheduling, weekend appointments, same-day service, and respect your limited time. Professional service for professional families!"
    },
    {
      question: "Do you work weekends for busy Pearland families?",
      answer: "Yes! We understand Pearland families are busy - work commutes, school activities, sports, family time. Saturday service and select Sunday appointments available. Flexible scheduling to work around your family's needs!"
    },
    {
      question: "How long do carpets take to dry?",
      answer: "Our TRUCK POWERED equipment extracts so much moisture that even in Houston-area humidity, carpets typically dry in 4-6 hours (vs. 24+ hours with weaker equipment). Walk on carpets immediately with protective covers. Perfect for Pearland families who need quick turnaround!"
    },
    {
      question: "Do you handle water damage emergencies in Pearland?",
      answer: "Yes - 24/7! Emergency line: (713) 730-2782. We respond to Pearland water emergencies (burst pipes, storm flooding, appliance leaks) with 35-minute average response. Available holidays and weekends. Professional water extraction and structural drying. Critical given Pearland's flood history!"
    },
    {
      question: "Do you serve Pearland's diverse community?",
      answer: "Absolutely! Pearland is one of Houston's most diverse suburbs, and we welcome ALL Pearland families. Respectful, professional service for every cultural background. Clear communication, quality results, and inclusive service. 310+ diverse Pearland customers trust us!"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Pearland Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Pearland TX",
            "description": "Pearland carpet, tile, and upholstery cleaning",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Pearland",
              "addressRegion": "TX",
              "postalCode": "77581",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Pearland",
              "sameAs": "https://en.wikipedia.org/wiki/Pearland,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "310"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>POPULAR IN PEARLAND - 310+ CUSTOMERS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Pearland&apos;s Trusted<br />
              <span className="block text-yellow-300">Carpet & Floor Cleaning</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Serving 310+ Pearland Families - Fast 35-Minute Response
            </p>

            {/* Pearland-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Clock className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">35 min</div>
                <div className="text-xs text-blue-100">Response Time</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-blue-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">310+</div>
                <div className="text-xs text-blue-100">Pearland Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <GraduationCap className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Both ISDs</div>
                <div className="text-xs text-blue-100">Pearland & Alvin</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Heart className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Chemical</div>
                <div className="text-xs text-blue-100">Free</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Stethoscope className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Medical</div>
                <div className="text-xs text-blue-100">Professionals</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <PawPrint className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Pet</div>
                <div className="text-xs text-blue-100">Friendly</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <BadgeCheck className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Nextdoor</div>
                <div className="text-xs text-blue-100">Favorite</div>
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
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Pearland Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>35-Minute Response to Pearland</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>310+ Pearland Families Served</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Chemical-Free Safe for Kids</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY PEARLAND CHOOSES DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-blue-700" />
              <span>310+ PEARLAND CUSTOMERS - POPULAR CHOICE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Pearland Homeowners
              <span className="block text-blue-700">Trust Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding Pearland&apos;s thriving, diverse community - from Shadow Creek Ranch to historic Old Pearland
            </p>
          </div>

          {/* Pearland Context */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-blue-200 mb-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                <Home className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Understanding Pearland&apos;s Community</h3>
                <p className="text-gray-700 text-lg mb-4">
                  Pearland is one of Houston&apos;s premier southern suburbs - a thriving, diverse community known for excellent schools (Pearland ISD and Alvin ISD), safe neighborhoods, and family-focused living. From Shadow Creek Ranch to Old Pearland&apos;s historic charm, from medical professionals to young families, Pearland is home to people who take pride in their community and their homes.
                </p>
                <p className="text-blue-700 font-bold text-xl">
                  310+ Pearland families trust us with their homes - your neighbors already know us.
                </p>
              </div>
            </div>
          </div>

          {/* What Makes Us Pearland's Choice */}
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Makes Us Pearland&apos;s Choice</h3>

          {/* Key Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">

            {/* 35-Minute Response */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-blue-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-2">
                    <Zap className="w-3 h-3" />
                    <span>FAST SERVICE</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">35-MINUTE RESPONSE TIME</h4>
                </div>
              </div>

              <p className="text-gray-800 font-bold mb-4 text-lg">Fast Service to Your Pearland Home:</p>
              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">From our Houston base to your Pearland neighborhood:</p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Shadow Creek Ranch:</strong> 35-40 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Silverlake:</strong> 35 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Old Pearland:</strong> 30-35 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Southwyck:</strong> 35 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Lakes of Pearland:</strong> 35-40 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Country Place:</strong> 35 minutes</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-800 font-bold mb-3">Why 35 Minutes Works:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Same-day service easily achievable</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Fast enough for convenience</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Professional TRUCK POWERED equipment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Flexible for busy Pearland families</span>
                </li>
              </ul>

              <p className="text-lg font-bold text-blue-700 bg-white rounded-lg p-4">
                Quick service to all of Pearland.
              </p>
            </div>

            {/* 310+ Customers */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-purple-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-2">
                    <Star className="w-3 h-3 fill-current" />
                    <span>POPULAR CHOICE</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">310+ PEARLAND CUSTOMERS</h4>
                </div>
              </div>

              <p className="text-gray-800 font-bold mb-4 text-lg">Pearland&apos;s Trusted Choice:</p>
              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">Growing number of Pearland families choose us:</p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Shadow Creek Ranch families</strong> trust us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Silverlake</strong> homeowners recommend us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Pearland ISD families</strong> rely on us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Medical professionals</strong> choose us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span>Throughout <strong>all of Pearland</strong> - popular choice</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-800 font-bold mb-3">Why 310+ Pearland families?</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Consistent quality results</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Chemical-free safe for families</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Professional TRUCK POWERED equipment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Understand Pearland&apos;s diversity</span>
                </li>
              </ul>

              <p className="text-lg font-bold text-purple-700 bg-white rounded-lg p-4">
                Your Pearland neighbors already trust us.
              </p>
            </div>

          </div>

          {/* Additional Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

            {/* Pearland & Alvin ISD */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">PEARLAND & ALVIN ISD FOCUSED</h3>
              <p className="text-gray-600 mb-4">
                Both Pearland ISD and Alvin ISD draw families here. Chemical-free safe for students, work around school schedules, fast drying. From elementary to Dawson High!
              </p>
              <p className="text-blue-700 font-semibold">
                Pearland school families trust us.
              </p>
            </div>

            {/* Medical Center Connection */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Stethoscope className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">MEDICAL CENTER CONNECTION</h3>
              <p className="text-gray-600 mb-4">
                Many Pearland residents work at Texas Medical Center. Professional service for professional families. Respect your time and standards.
              </p>
              <p className="text-blue-700 font-semibold">
                Healthcare professionals choose us.
              </p>
            </div>

            {/* Same-Day Service */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SAME-DAY SERVICE</h3>
              <p className="text-gray-600 mb-4">
                35 Minutes = Great Flexibility. Call by 2 PM - often cleaned today. No waiting days for service.
              </p>
              <p className="text-blue-700 font-semibold">
                That&apos;s the Pearland advantage.
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CHEMICAL-FREE FAMILY SAFE</h3>
              <p className="text-gray-600 mb-4">
                Super Water technology. Safe for Pearland ISD & Alvin ISD students and pets. No harsh smells. Play on carpets immediately.
              </p>
              <p className="text-blue-700 font-semibold">
                310+ Pearland families choose chemical-free.
              </p>
            </div>

            {/* Professional Equipment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">TRUCK POWERED PROFESSIONAL</h3>
              <p className="text-gray-600 mb-4">
                10x more powerful than portable units. Faster drying in Houston humidity. Professional results.
              </p>
              <p className="text-blue-700 font-semibold">
                Pearland homes deserve professional equipment.
              </p>
            </div>

            {/* Diverse Community */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">DIVERSE PEARLAND WELCOME</h3>
              <p className="text-gray-600 mb-4">
                Pearland&apos;s diversity is its strength. All cultural backgrounds welcome. Respectful service for all families.
              </p>
              <p className="text-blue-700 font-semibold">
                Every Pearland family deserves excellent service.
              </p>
            </div>

          </div>

          {/* Nextdoor Favorite Badge */}
          <div className="mt-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-10 text-white text-center shadow-2xl">
            <BadgeCheck className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Nextdoor Neighborhood Favorite</h3>
            <p className="text-xl text-green-100 mb-6">
              Verified by your Pearland neighbors. Recommended throughout Shadow Creek Ranch, Silverlake, and all Pearland communities.
            </p>
            <p className="text-lg font-bold">
              Your Pearland neighbors already trust us.
            </p>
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
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 border-2 border-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Pearland Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 3: PEARLAND NEIGHBORHOODS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>COMPLETE PEARLAND COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving Every
              <span className="block text-blue-700">Pearland Neighborhood</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From historic Old Pearland to the newest Shadow Creek sections
            </p>
          </div>

          {/* Major Communities Header */}
          <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-xl p-6 mb-8">
            <h3 className="text-2xl font-bold text-center">Major Pearland Master-Planned Communities</h3>
          </div>

          {/* Shadow Creek Ranch - VERY POPULAR */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-blue-400 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-white fill-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-2xl font-bold text-gray-900">Shadow Creek Ranch</h3>
                  <span className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    VERY POPULAR
                  </span>
                </div>
                <p className="text-gray-800 font-bold mb-3">Award-Winning Pearland Community</p>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <span>6,000+ homes planned</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <span>Multiple villages and neighborhoods</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <span>Award-winning master plan</span>
                    </li>
                  </ul>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <span>Resort-style amenities (lazy river!)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <span>Excellent Pearland ISD schools</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <span>Diverse community</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <p className="text-gray-800 font-bold mb-2">Why So Popular:</p>
                  <p className="text-gray-700">We&apos;ve served hundreds of Shadow Creek families! Know all villages and sections. Experience with Shadow Creek home styles. Trusted by your neighbors.</p>
                </div>
                <p className="text-gray-700 mb-2"><strong>Popular Services:</strong> Carpet cleaning, Tile & grout, Pet stain removal, Natural stone care</p>
                <p className="text-blue-700 font-bold">Response Time: 35-40 minutes</p>
              </div>
            </div>
          </div>

          {/* Other Communities Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">

            {/* Silverlake */}
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 shadow-lg border-2 border-blue-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Silverlake</h3>
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">⭐ ESTABLISHED FAVORITE</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Premier Pearland Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• 1,800+ homes, Beautiful lake and amenities</li>
                    <li>• Mix of home styles, Excellent schools</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet, Upholstery, Tile & grout, Pet stain removal</p>
                  <p className="text-blue-700 font-bold text-sm">Response: 35 minutes</p>
                </div>
              </div>
            </div>

            {/* Southwyck */}
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 shadow-lg border-2 border-blue-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Southwyck</h3>
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">⭐ FAMILY ORIENTED</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Popular Pearland Neighborhood</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Large established community</li>
                    <li>• Family-focused amenities, Great schools</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet, Pet stain & odor, Tile & grout</p>
                  <p className="text-blue-700 font-bold text-sm">Response: 35 minutes</p>
                </div>
              </div>
            </div>

            {/* Lakes of Pearland */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-blue-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Lakes of Pearland</h3>
                  <p className="text-gray-700 font-semibold mb-2">Scenic Pearland Living</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Multiple communities around lakes</li>
                    <li>• Beautiful settings, Family-oriented</li>
                  </ul>
                  <p className="text-blue-700 font-bold text-sm">Response: 35-40 minutes</p>
                </div>
              </div>
            </div>

            {/* Country Place */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-blue-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Country Place</h3>
                  <p className="text-gray-700 font-semibold mb-2">Established Pearland Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Mature neighborhood, Family homes</li>
                  </ul>
                  <p className="text-blue-700 font-bold text-sm">Response: 35 minutes</p>
                </div>
              </div>
            </div>

            {/* Westfield Village */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-blue-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Westfield Village</h3>
                  <p className="text-gray-700 font-semibold mb-2">Growing Pearland Area</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Newer development, Modern homes</li>
                  </ul>
                  <p className="text-blue-700 font-bold text-sm">Response: 35-40 minutes</p>
                </div>
              </div>
            </div>

            {/* Old Pearland */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-blue-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Old Pearland / Historic</h3>
                  <p className="text-gray-700 font-semibold mb-2">Original Pearland Charm</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Historic charm, Mix of homes</li>
                  </ul>
                  <p className="text-blue-700 font-bold text-sm">Response: 30-35 minutes</p>
                </div>
              </div>
            </div>

          </div>

          {/* Other Neighborhoods */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Pearland Neighborhoods</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Pearland Parkway Area</h4>
                <p className="text-sm text-gray-600">Central location (35 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Lower Kirby</h4>
                <p className="text-sm text-gray-600">Established (30-35 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Amber Park</h4>
                <p className="text-sm text-gray-600">Family neighborhood (35 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Knoll Forest</h4>
                <p className="text-sm text-gray-600">Established (35 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Magnolia Creek</h4>
                <p className="text-sm text-gray-600">Newer development (35-40 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">All Pearland Areas</h4>
                <p className="text-sm text-gray-600">Complete coverage</p>
              </div>
            </div>
          </div>

          {/* Don't See Your Neighborhood */}
          <div className="text-center bg-blue-100 rounded-xl p-8 border border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Don&apos;t See Your Pearland Neighborhood?</h3>
            <p className="text-gray-700 mb-4">
              We serve <strong>ALL</strong> of Pearland and surrounding areas! Friendswood, Manvel, Missouri City, Alvin - we service all south Houston.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:7137302782" className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors">
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <a href="sms:7137302782" className="inline-flex items-center gap-2 bg-white text-blue-700 border-2 border-blue-700 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                <MessageSquare className="w-5 h-5" />
                Text Your Community
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: PEARLAND ZIP CODES
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>ALL PEARLAND ZIP CODES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Pearland <span className="text-blue-700">ZIP Codes We Serve</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all Pearland postal codes with fast 35-minute response
            </p>
          </div>

          {/* Primary ZIP Codes */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">

            {/* 77581 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-blue-400">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center">
                  <Star className="w-7 h-7 text-white fill-white" />
                </div>
                <div className="text-4xl font-bold text-blue-700">77581</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Southern Pearland</h3>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span><strong>Shadow Creek Ranch</strong> (Very Popular!)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span><strong>Silverlake</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Southern master-planned communities</span>
                </li>
              </ul>
              <div className="bg-white rounded-lg p-4">
                <p className="text-blue-700 font-bold">Response: 35-40 minutes</p>
              </div>
            </div>

            {/* 77584 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-blue-400">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div className="text-4xl font-bold text-blue-700">77584</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Central Pearland</h3>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span><strong>Southwyck</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Central Pearland neighborhoods</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Established communities</span>
                </li>
              </ul>
              <div className="bg-white rounded-lg p-4">
                <p className="text-blue-700 font-bold">Response: 35 minutes</p>
              </div>
            </div>

            {/* 77089 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-blue-400">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div className="text-4xl font-bold text-blue-700">77089</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Northern Pearland</h3>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span><strong>Old Pearland</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Northern neighborhoods</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span>Historic Pearland charm</span>
                </li>
              </ul>
              <div className="bg-white rounded-lg p-4">
                <p className="text-blue-700 font-bold">Response: 30-35 minutes (Fastest!)</p>
              </div>
            </div>

          </div>

          {/* Additional ZIP Codes */}
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-blue-200 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Additional Pearland Area ZIP Codes</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-700">77047</div>
                <div>
                  <p className="font-bold text-gray-900">Eastern Pearland</p>
                  <p className="text-sm text-gray-600">35 min response</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-700">77578</div>
                <div>
                  <p className="font-bold text-gray-900">Western Pearland / Manvel Border</p>
                  <p className="text-sm text-gray-600">35-40 min response</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="text-center bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-2xl p-10">
            <MapPin className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">All Pearland ZIP Codes Covered</h3>
            <p className="text-xl text-blue-100 mb-6">
              Whether you&apos;re in Shadow Creek Ranch, Old Pearland, or anywhere in between - we serve all of Pearland with fast 35-minute response.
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
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Your ZIP Code
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: SERVICES FOR PEARLAND
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>COMPLETE PEARLAND SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional Cleaning Services
              <span className="block text-blue-700">for Pearland Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chemical-free, TRUCK POWERED professional cleaning for Shadow Creek Ranch, Silverlake, and all Pearland communities
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Residential Carpet Cleaning */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Residential Carpet Cleaning</h3>
              <span className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Star className="w-3 h-3 fill-current" />
                MOST POPULAR
              </span>
              <p className="text-gray-700 mb-4">
                Our #1 service in Pearland! Chemical-free Super Water technology. TRUCK POWERED extraction. Safe for Pearland ISD & Alvin ISD students. Perfect for Shadow Creek Ranch and Silverlake homes.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Chemical-free family safe</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>4-6 hour dry time</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>TRUCK POWERED professional</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">310+ Pearland families choose us!</p>
            </div>

            {/* Tile & Grout Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Tile & Grout Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Popular in Pearland kitchens and bathrooms! High-pressure cleaning brings Houston-area tile back to life. Grout sealing available. Master-planned homes have beautiful tile - keep it clean!
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Restaurant-grade equipment</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Grout sealing available</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Chemical-free safe</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Popular in Shadow Creek Ranch!</p>
            </div>

            {/* Pet Stain & Odor Removal */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pet Stain & Odor Removal</h3>
              <p className="text-gray-700 mb-4">
                Pearland loves pets! (Centennial Park, Shadow Creek trails). We specialize in pet stain and odor removal with guaranteed results. Enzyme treatment. If we can&apos;t eliminate odor, you don&apos;t pay.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Guaranteed odor removal</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Enzyme treatment</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Pet-safe chemical-free</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Dog-friendly Pearland trusts us!</p>
            </div>

            {/* Upholstery Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Sofa className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Upholstery Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Sofas, chairs, sectionals, ottomans. Pearland homes deserve clean furniture! Chemical-free safe for families. TRUCK POWERED extraction. Perfect for Shadow Creek and Silverlake living rooms.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>All fabric types</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Chemical-free safe</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Fast drying</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Family-safe furniture cleaning!</p>
            </div>

            {/* Water Damage Restoration */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 shadow-lg border-2 border-red-300 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Water Damage Restoration</h3>
              <span className="inline-flex items-center gap-1 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-4">
                24/7 EMERGENCY
              </span>
              <p className="text-gray-700 mb-4">
                24/7 emergency response! Burst pipes, flooding, appliance leaks. 35-minute response to Pearland. Critical given flood history. Professional extraction and structural drying.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span>24/7 emergency response</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span>35-minute response</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span>Professional extraction</span>
                </li>
              </ul>
              <p className="text-red-700 font-bold">Call: (713) 730-2782</p>
            </div>

            {/* Natural Stone Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Natural Stone Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Travertine, marble, granite care. Many Pearland homes (Shadow Creek Ranch, Silverlake) have beautiful natural stone. We clean and protect it safely. pH-balanced, professional.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Travertine, marble, granite</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>pH-balanced safe</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Sealing available</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Master-planned homes trust us!</p>
            </div>

            {/* Air Duct Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Wind className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Air Duct Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Houston humidity = mold risk! Improve Pearland indoor air quality. Remove dust, allergens, debris. Important for Pearland ISD & Alvin ISD students with allergies. Medical professionals recommend.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Better air quality</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Remove allergens</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Professional equipment</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Healthy Pearland families!</p>
            </div>

            {/* Area Rug Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Area Rug Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Persian, oriental, synthetic rugs. Many Pearland homes have beautiful area rugs. We clean them safely (in-home or pickup). Color-safe, fiber-appropriate cleaning. Shadow Creek Ranch trusts us!
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>All rug types</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>In-home or pickup</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Color-safe process</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Protect your investment!</p>
            </div>

            {/* Medical Office Cleaning */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Stethoscope className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Medical Office Cleaning</h3>
              <span className="inline-flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-4">
                MEDICAL CENTER CONNECTION
              </span>
              <p className="text-gray-700 mb-4">
                Many Pearland residents work at Texas Medical Center. We clean medical offices to professional standards. Chemical-free safe for patients. Flexible scheduling. Professional service for professionals.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Medical-grade standards</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Chemical-free safe</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Flexible scheduling</span>
                </li>
              </ul>
              <p className="text-blue-700 font-bold">Healthcare professionals trust us!</p>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-2xl p-10">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Your Pearland Home Cleaned?</h3>
            <p className="text-xl text-blue-100 mb-8">
              Chemical-free safe • 35-minute response • TRUCK POWERED professional
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 6: PROBLEMS WE SOLVE FOR PEARLAND
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>PEARLAND-SPECIFIC SOLUTIONS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Pearland Cleaning Challenges
              <span className="block text-blue-700">We Solve Every Day</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding Pearland&apos;s unique needs - from school families to medical professionals
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* High-Traffic School Families */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">High-Traffic School Families</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Pearland ISD and Alvin ISD families = active kids, sports equipment, backpacks, cleats dragged through Shadow Creek Ranch homes. Carpets get dirty FAST.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Chemical-free safe for students</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Fast 4-6 hour drying (not 24+ hours)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Weekend appointments available</span>
                </li>
              </ul>
            </div>

            {/* Medical Professional Standards */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Stethoscope className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Medical Professional Standards</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Many Pearland residents work at Texas Medical Center - high standards, demanding schedules, limited time. Need professional service done RIGHT.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Professional TRUCK POWERED results</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Flexible scheduling for shift work</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Respect your time and standards</span>
                </li>
              </ul>
            </div>

            {/* Dog-Friendly Pearland */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dog-Friendly Pearland Life</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Pearland loves dogs! (Centennial Park, Shadow Creek trails). Pet stains, odors, accidents happen. Need guaranteed removal or it comes back.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Guaranteed pet odor removal</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Enzyme treatment breaks down organics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Chemical-free safe for pets</span>
                </li>
              </ul>
            </div>

            {/* Master-Planned Standards */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Master-Planned Community Standards</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Shadow Creek Ranch, Silverlake - beautiful homes deserve beautiful carpets. Neighbors talk. Standards are high. Can&apos;t accept mediocre results.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>TRUCK POWERED professional equipment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Nextdoor Neighborhood Favorite</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Results that impress neighbors</span>
                </li>
              </ul>
            </div>

            {/* South Houston Flooding Concerns */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">South Houston Flooding Concerns</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Pearland has experienced flooding. Water emergencies need FAST response or mold sets in. Every hour matters with water damage.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>24/7 emergency response</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>35-minute Pearland response</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Professional extraction & drying</span>
                </li>
              </ul>
            </div>

            {/* Houston Climate Challenges */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Wind className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Houston Climate & Humidity</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Houston humidity = slow drying with weak equipment (24+ hours). Mold risk. Allergens. Air quality concerns for school families.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>TRUCK POWERED = 10x more extraction</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>4-6 hour dry time (even in humidity)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Air duct cleaning for better quality</span>
                </li>
              </ul>
            </div>

            {/* Commuter Family Schedules */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Busy Commuter Families</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Many Pearland residents commute to Houston/Medical Center. Long work days, school activities, limited time. Need flexible scheduling that works.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Same-day service often available</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Weekend appointments</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Fast 35-minute response = flexibility</span>
                </li>
              </ul>
            </div>

            {/* Diverse Community Needs */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Community Communication</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Pearland is one of Houston&apos;s most diverse suburbs. Need respectful, professional service for ALL families regardless of background.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Respectful service for all backgrounds</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Clear communication</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Inclusive service for everyone</span>
                </li>
              </ul>
            </div>

            {/* School Year Preparation */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Timer className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">School Year Preparation</h3>
              <p className="text-gray-700 mb-4 font-semibold">
                The Challenge:
              </p>
              <p className="text-gray-600 mb-4">
                Pearland ISD & Alvin ISD families want homes clean before school starts. August rush = busy season. Need reliable service that books fast.
              </p>
              <p className="text-gray-700 mb-4 font-semibold">
                Our Solution:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Plan ahead with us</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Same-day often available</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <span>Fast 4-6 hour drying = quick turnaround</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center bg-blue-700 text-white rounded-2xl p-10">
            <h3 className="text-3xl font-bold mb-4">We Understand Pearland</h3>
            <p className="text-xl text-blue-100 mb-8">
              310+ Pearland families trust us because we get it. Shadow Creek Ranch standards. School schedules. Medical professional time constraints. We understand YOUR challenges.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 7: PEARLAND TESTIMONIALS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-blue-700" />
              <span>REAL PEARLAND REVIEWS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Pearland Families
              <span className="block text-blue-700">Are Saying</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              310+ Pearland families trust us - here&apos;s what they say about our service
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Shadow Creek Ranch Review */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;We&apos;ve used them twice now for our Shadow Creek Ranch home. Chemical-free was important with our toddler and dog. Carpets dried in about 5 hours - incredible! Will use again.&quot;
              </p>
              <div className="border-t border-blue-200 pt-4">
                <p className="font-bold text-gray-900">Jennifer M.</p>
                <p className="text-sm text-gray-600">Shadow Creek Ranch</p>
                <span className="inline-block mt-2 bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-bold">
                  VERIFIED PEARLAND CUSTOMER
                </span>
              </div>
            </div>

            {/* Medical Professional Review */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;I work at Texas Medical Center with a crazy schedule. They were flexible and professional. The results were exactly what I expected - clean, fast drying, no chemical smell. Highly recommend.&quot;
              </p>
              <div className="border-t border-blue-200 pt-4">
                <p className="font-bold text-gray-900">Dr. Patel</p>
                <p className="text-sm text-gray-600">Silverlake, Pearland</p>
                <div className="flex items-center gap-2 mt-2">
                  <Stethoscope className="w-4 h-4 text-blue-700" />
                  <span className="text-xs font-bold text-blue-700">MEDICAL PROFESSIONAL</span>
                </div>
              </div>
            </div>

            {/* Pearland ISD Family Review */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;As a Pearland ISD mom with 3 kids, my carpets take a beating! They got our whole house done on a Saturday morning - kids were playing on it by afternoon. Chemical-free was perfect for us!&quot;
              </p>
              <div className="border-t border-blue-200 pt-4">
                <p className="font-bold text-gray-900">Maria S.</p>
                <p className="text-sm text-gray-600">Southwyck, Pearland</p>
                <div className="flex items-center gap-2 mt-2">
                  <GraduationCap className="w-4 h-4 text-blue-700" />
                  <span className="text-xs font-bold text-blue-700">PEARLAND ISD FAMILY</span>
                </div>
              </div>
            </div>

            {/* Pet Owner Review */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;Our dog had an accident that left a terrible smell. They completely removed the odor - you can&apos;t even tell! Came to Pearland within 40 minutes of my call. Saved our carpet!&quot;
              </p>
              <div className="border-t border-blue-200 pt-4">
                <p className="font-bold text-gray-900">Mike T.</p>
                <p className="text-sm text-gray-600">Country Place, Pearland</p>
                <div className="flex items-center gap-2 mt-2">
                  <PawPrint className="w-4 h-4 text-blue-700" />
                  <span className="text-xs font-bold text-blue-700">PET OWNER</span>
                </div>
              </div>
            </div>

            {/* Silverlake Review */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;Found them on Nextdoor after multiple neighbors recommended them. Now I see why - professional, on-time, amazing results. Our Silverlake home looks brand new. Worth every penny!&quot;
              </p>
              <div className="border-t border-blue-200 pt-4">
                <p className="font-bold text-gray-900">David & Lisa K.</p>
                <p className="text-sm text-gray-600">Silverlake, Pearland</p>
                <span className="inline-block mt-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                  NEXTDOOR FAVORITE
                </span>
              </div>
            </div>

            {/* Diverse Family Review */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;Respectful, professional service. Clear communication throughout. They understood our family&apos;s needs and delivered exactly what they promised. We&apos;ll definitely use them again for our Pearland home.&quot;
              </p>
              <div className="border-t border-blue-200 pt-4">
                <p className="font-bold text-gray-900">The Ahmed Family</p>
                <p className="text-sm text-gray-600">Lakes of Pearland</p>
                <div className="flex items-center gap-2 mt-2">
                  <Users className="w-4 h-4 text-blue-700" />
                  <span className="text-xs font-bold text-blue-700">DIVERSE PEARLAND</span>
                </div>
              </div>
            </div>

            {/* Emergency Service Review */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 shadow-lg border-2 border-red-300">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                &quot;Pipe burst in our Shadow Creek home at 9 PM. They answered immediately and were here in 35 minutes! Professional water extraction saved us from major damage. Forever grateful!&quot;
              </p>
              <div className="border-t border-red-200 pt-4">
                <p className="font-bold text-gray-900">Robert C.</p>
                <p className="text-sm text-gray-600">Shadow Creek Ranch</p>
                <span className="inline-block mt-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                  24/7 EMERGENCY SERVICE
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Stats */}
          <div className="mt-16 bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-2xl p-10 text-center">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-5xl font-bold mb-2">310+</div>
                <p className="text-blue-100">Pearland Customers</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">4.8★</div>
                <p className="text-blue-100">Average Rating</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">35 min</div>
                <p className="text-blue-100">Response Time</p>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4">Ready to Join 310+ Happy Pearland Families?</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: RESPONSE TIME DETAIL
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Clock className="w-4 h-4" />
              <span>FAST 35-MINUTE SERVICE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why 35-Minute Response
              <span className="block text-blue-700">Works for Pearland</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fast enough for same-day service, professional enough for TRUCK POWERED quality
            </p>
          </div>

          {/* Response Time Breakdown */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">

            {/* Why 35 Minutes? */}
            <div className="bg-white rounded-2xl p-10 shadow-xl border-2 border-blue-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Why 35 Minutes?</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Fast Enough:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                      <span>Same-day service achievable (call by 2 PM)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                      <span>Emergency response for water damage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                      <span>Convenient for busy Pearland families</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Professional Enough:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                      <span>TRUCK POWERED equipment (not portable)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                      <span>10x more extraction power than portables</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                      <span>Professional results, not rushed work</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <p className="text-gray-800 font-bold mb-2">The Pearland Advantage:</p>
                  <p className="text-gray-700">
                    We&apos;re close enough to Pearland for fast response, but we bring full TRUCK POWERED professional equipment. You get speed AND quality.
                  </p>
                </div>
              </div>
            </div>

            {/* Breakdown by Neighborhood */}
            <div className="bg-white rounded-2xl p-10 shadow-xl border-2 border-blue-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center">
                  <Navigation className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">By Neighborhood</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Old Pearland / Northern</span>
                    <span className="text-blue-700 font-bold">30-35 min</span>
                  </div>
                  <p className="text-sm text-gray-600">Fastest! Close proximity to our Houston base.</p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Central Pearland</span>
                    <span className="text-blue-700 font-bold">35 min</span>
                  </div>
                  <p className="text-sm text-gray-600">Southwyck, Pearland Parkway area, Country Place</p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Silverlake</span>
                    <span className="text-blue-700 font-bold">35 min</span>
                  </div>
                  <p className="text-sm text-gray-600">Consistent, reliable service to Silverlake community</p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Shadow Creek Ranch</span>
                    <span className="text-blue-700 font-bold">35-40 min</span>
                  </div>
                  <p className="text-sm text-gray-600">Southern Pearland, still fast for same-day service</p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Lakes / Western</span>
                    <span className="text-blue-700 font-bold">35-40 min</span>
                  </div>
                  <p className="text-sm text-gray-600">Lakes of Pearland, Westfield Village areas</p>
                </div>
              </div>

              <div className="mt-6 bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <p className="text-gray-800 font-bold mb-2">Traffic Note:</p>
                <p className="text-gray-700 text-sm">
                  Times assume normal traffic. Rush hour (7-9 AM, 4-6 PM) may add 5-10 minutes. We account for this in scheduling!
                </p>
              </div>
            </div>

          </div>

          {/* Quality vs. Speed */}
          <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-2xl p-10">
            <h3 className="text-3xl font-bold mb-8 text-center">Quality AND Speed - Not Either/Or</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Timer className="w-16 h-16 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-3">Fast Response</h4>
                <p className="text-blue-100">
                  35-minute average to all of Pearland. Same-day often available.
                </p>
              </div>
              <div className="text-center">
                <Zap className="w-16 h-16 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-3">TRUCK POWERED</h4>
                <p className="text-blue-100">
                  Full professional equipment on every job. 10x more powerful than portables.
                </p>
              </div>
              <div className="text-center">
                <Heart className="w-16 h-16 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-3">Chemical-Free</h4>
                <p className="text-blue-100">
                  Safe for Pearland ISD & Alvin ISD families. No harsh chemicals ever.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 9: PEARLAND PRICING
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>TRANSPARENT PEARLAND PRICING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Fair, Transparent Pricing
              <span className="block text-blue-700">for Pearland Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No hidden fees • No travel charges to Pearland • Professional TRUCK POWERED results
            </p>
          </div>

          {/* Special Offer */}
          <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl p-12 text-center shadow-2xl mb-12">
            <div className="inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>SPECIAL OFFER FOR PEARLAND</span>
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-4">3 Rooms for $99</h3>
            <p className="text-xl text-gray-800 mb-8">
              Perfect for Shadow Creek Ranch, Silverlake, and all Pearland homes!
            </p>
            <div className="bg-white/30 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
              <p className="text-sm text-gray-900 mb-2"><strong>Restrictions apply:</strong></p>
              <ul className="text-sm text-gray-800 space-y-1 text-left">
                <li>• Up to 200 sq ft per room</li>
                <li>• Standard cleaning (heavily soiled rooms additional)</li>
                <li>• Cannot combine with other offers</li>
                <li>• Subject to availability</li>
              </ul>
            </div>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-gray-800 transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Call to Claim: (713) 730-2782
            </a>
          </div>

          {/* Standard Pricing */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">

            {/* Residential Pricing */}
            <div className="bg-white rounded-2xl p-10 shadow-xl border-2 border-blue-300">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Residential Carpet Cleaning</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Per-Room Pricing:</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <span className="text-gray-700">Small room (up to 150 sq ft)</span>
                      <span className="text-xl font-bold text-blue-700">$35-45</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <span className="text-gray-700">Medium room (150-250 sq ft)</span>
                      <span className="text-xl font-bold text-blue-700">$45-55</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <span className="text-gray-700">Large room (250+ sq ft)</span>
                      <span className="text-xl font-bold text-blue-700">$55-65</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Typical Pearland Home Costs:</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-gray-900">1,500 sq ft home</span>
                        <span className="text-xl font-bold text-blue-700">$175-$275</span>
                      </div>
                      <p className="text-sm text-gray-600">3-4 bedrooms, living room, halls</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-gray-900">2,000-2,500 sq ft home</span>
                        <span className="text-xl font-bold text-blue-700">$250-$375</span>
                      </div>
                      <p className="text-sm text-gray-600">Typical Shadow Creek/Silverlake home</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-gray-900">3,000+ sq ft home</span>
                        <span className="text-xl font-bold text-blue-700">$400-$550</span>
                      </div>
                      <p className="text-sm text-gray-600">Larger master-planned homes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Services Pricing */}
            <div className="bg-white rounded-2xl p-10 shadow-xl border-2 border-blue-300">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Other Services</h3>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Tile & Grout Cleaning</span>
                    <span className="text-lg font-bold text-blue-700">$150-$400</span>
                  </div>
                  <p className="text-sm text-gray-600">Based on sq footage and condition</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Pet Stain & Odor Treatment</span>
                    <span className="text-lg font-bold text-blue-700">$50-$150</span>
                  </div>
                  <p className="text-sm text-gray-600">Per area, with guarantee</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Upholstery Cleaning</span>
                    <span className="text-lg font-bold text-blue-700">$75-$200</span>
                  </div>
                  <p className="text-sm text-gray-600">Per piece (sofa, loveseat, chair)</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Area Rug Cleaning</span>
                    <span className="text-lg font-bold text-blue-700">$75-$300</span>
                  </div>
                  <p className="text-sm text-gray-600">Based on size and material</p>
                </div>

                <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Water Damage Emergency</span>
                    <span className="text-lg font-bold text-red-700">Call for Quote</span>
                  </div>
                  <p className="text-sm text-gray-600">24/7 emergency response, 35-min to Pearland</p>
                </div>

                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">Medical Office Cleaning</span>
                    <span className="text-lg font-bold text-blue-700">Custom Quote</span>
                  </div>
                  <p className="text-sm text-gray-600">Professional standards for medical professionals</p>
                </div>
              </div>

              <div className="mt-8 bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <p className="text-gray-800 font-bold mb-2">Free Quotes:</p>
                <p className="text-gray-700 text-sm mb-4">
                  All quotes are FREE with no obligation. We can provide estimates over the phone or come to your Pearland home.
                </p>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call for Free Quote
                </a>
              </div>
            </div>

          </div>

          {/* What's Included */}
          <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-2xl p-10 mb-12">
            <h3 className="text-3xl font-bold mb-8 text-center">What&apos;s ALWAYS Included</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                <p className="font-bold">TRUCK POWERED Equipment</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                <p className="font-bold">Chemical-Free Safe</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                <p className="font-bold">No Travel Charges</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                <p className="font-bold">Satisfaction Guaranteed</p>
              </div>
            </div>
          </div>

          {/* Payment & Scheduling */}
          <div className="text-center bg-blue-50 rounded-2xl p-10 border border-blue-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Easy Payment & Scheduling</h3>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div>
                <DollarSign className="w-12 h-12 text-blue-700 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-2">Payment Options</p>
                <p className="text-sm text-gray-600">Cash, Check, Credit/Debit Cards accepted</p>
              </div>
              <div>
                <Calendar className="w-12 h-12 text-blue-700 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-2">Flexible Scheduling</p>
                <p className="text-sm text-gray-600">Same-day often available, Weekend appointments</p>
              </div>
              <div>
                <Phone className="w-12 h-12 text-blue-700 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-2">Call for Quote</p>
                <p className="text-sm text-gray-600">(713) 730-2782 - Free quotes always</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Section 10: FAQ */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-blue-700">Pearland Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-blue-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-blue-50 transition-colors"
                >
                  <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-blue-700 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <div className="pt-4 border-t border-blue-100">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center bg-blue-700 text-white rounded-2xl p-10">
            <h3 className="text-2xl font-bold mb-4">Still Have Pearland Questions?</h3>
            <p className="text-blue-100 mb-8 text-lg">
              We&apos;re here to help! Call, text, or email.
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
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 11: WHY PEARLAND TRUSTS US
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Shield className="w-4 h-4" />
              <span>310+ PEARLAND FAMILIES TRUST US</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Pearland Homeowners
              <span className="block text-blue-700">Choose Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From Shadow Creek Ranch to Old Pearland - trusted by your neighbors
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* 310+ Pearland Customers */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">310+ Pearland Families</h3>
              <p className="text-gray-700 mb-4">
                Popular choice throughout Shadow Creek Ranch, Silverlake, Southwyck, and all Pearland communities. Your neighbors already trust us.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Nextdoor Neighborhood Favorite</p>
              </div>
            </div>

            {/* Fast 35-Minute Response */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Fast 35-Minute Response</h3>
              <p className="text-gray-700 mb-4">
                Close enough to Pearland for fast service (30-40 minutes to all areas), but we bring full TRUCK POWERED professional equipment.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Same-day service often available</p>
              </div>
            </div>

            {/* Both School Districts */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pearland ISD & Alvin ISD</h3>
              <p className="text-gray-700 mb-4">
                Both school districts trust us! Chemical-free safe for students. Work around school schedules. Weekend appointments available.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">School families choose chemical-free</p>
              </div>
            </div>

            {/* Medical Center Connection */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Stethoscope className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Medical Professionals Choose Us</h3>
              <p className="text-gray-700 mb-4">
                Many Pearland residents work at Texas Medical Center. We understand professional standards, demanding schedules, and respect your time.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Professional service for professionals</p>
              </div>
            </div>

            {/* Diverse Community Welcome */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">All Pearland Welcome</h3>
              <p className="text-gray-700 mb-4">
                Pearland&apos;s diversity is its strength. Respectful, professional service for ALL families regardless of background. Clear communication.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Inclusive service for everyone</p>
              </div>
            </div>

            {/* Master-Planned Experts */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-300">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Master-Planned Experts</h3>
              <p className="text-gray-700 mb-4">
                Shadow Creek Ranch, Silverlake standards require professional results. TRUCK POWERED equipment delivers. Neighbors talk - we deliver results they recommend.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">High standards? We meet them.</p>
              </div>
            </div>

            {/* TRUCK POWERED Professional */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">TRUCK POWERED</h3>
              <p className="text-gray-700 mb-4">
                10x more powerful than portable units. Professional extraction = faster drying (4-6 hours even in Houston humidity). No shortcuts.
              </p>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Professional equipment on every job</p>
              </div>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Chemical-Free Safe</h3>
              <p className="text-gray-700 mb-4">
                Super Water technology - zero harsh chemicals. Safe for Pearland ISD & Alvin ISD students, pets, babies. No toxic fumes, no residue.
              </p>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-sm font-bold text-green-700">Safe enough to drink (proven on TV!)</p>
              </div>
            </div>

            {/* Fair Transparent Pricing */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Fair Pricing</h3>
              <p className="text-gray-700 mb-4">
                No hidden fees. No travel charges to Pearland. Free quotes always. 3-rooms-for-$99 special available. Typical Shadow Creek home: $250-$375.
              </p>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Transparent pricing, no surprises</p>
              </div>
            </div>

            {/* 24/7 Emergency */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 shadow-lg border-2 border-red-300">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">24/7 Water Emergency</h3>
              <p className="text-gray-700 mb-4">
                Water damage needs FAST response. 24/7 availability, 35-minute Pearland response. Professional extraction and drying. Critical given flood history.
              </p>
              <div className="bg-white rounded-lg p-4 border border-red-200">
                <p className="text-sm font-bold text-red-700">Emergency: (713) 730-2782</p>
              </div>
            </div>

            {/* Flexible Scheduling */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Flexible Scheduling</h3>
              <p className="text-gray-700 mb-4">
                Same-day often available (call by 2 PM). Weekend appointments. Work around your Pearland family&apos;s schedule - commutes, school, Medical Center shifts.
              </p>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">We work around YOUR schedule</p>
              </div>
            </div>

            {/* Satisfaction Guaranteed */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Satisfaction Guaranteed</h3>
              <p className="text-gray-700 mb-4">
                We stand behind our work. 4.8-star rating from 310+ Pearland customers. Pet odor removal guarantee. If we can&apos;t fix it, you don&apos;t pay.
              </p>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm font-bold text-blue-700">Your satisfaction is guaranteed</p>
              </div>
            </div>

          </div>

          {/* Summary Box */}
          <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-2xl p-12">
            <h3 className="text-4xl font-bold mb-8 text-center">The Pearland Difference</h3>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-2xl font-bold mb-6">We Understand Pearland:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Shadow Creek Ranch standards</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Both Pearland ISD and Alvin ISD families</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Medical Center professional schedules</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Diverse community respect</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Master-planned home expectations</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-6">We Deliver Results:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Fast 35-minute response</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">TRUCK POWERED professional equipment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Chemical-free safe for families</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">4-6 hour drying (even in humidity)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-400 mt-1" />
                    <span className="text-lg">Fair transparent pricing</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold mb-8">
                That&apos;s why 310+ Pearland families trust us. Your neighbors already know.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-10 py-5 rounded-xl font-bold text-xl hover:bg-yellow-300 transition-colors shadow-2xl"
                >
                  <Phone className="w-6 h-6" />
                  Call: (713) 730-2782
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 px-10 py-5 rounded-xl font-bold text-xl hover:bg-blue-50 transition-colors shadow-2xl"
                >
                  <Send className="w-6 h-6" />
                  Get Free Quote
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Section 12: Final CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>READY TO JOIN 310+ HAPPY PEARLAND FAMILIES?</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Get Your Pearland Home
              <span className="block text-yellow-300">Professionally Cleaned Today</span>
            </h2>
            <p className="text-2xl text-blue-100 mb-4">
              35-Minute Response • Chemical-Free Safe • TRUCK POWERED Professional
            </p>
            <p className="text-xl text-blue-200">
              Serving Shadow Creek Ranch, Silverlake, Southwyck, and All Pearland Communities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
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
              <p className="text-blue-100">Fastest way to book</p>
            </div>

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
              <p className="text-blue-100">Quick questions? Text!</p>
            </div>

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
              <p className="text-blue-100">Detailed inquiries welcome</p>
            </div>
          </div>

          <div className="bg-red-600 rounded-2xl p-8 mb-12 text-center">
            <CloudRain className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-3">Pearland Water Emergency?</h3>
            <p className="text-xl mb-4">24/7 Emergency Response • 35-Minute Pearland Response</p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-xl hover:bg-red-50 transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Emergency Line: (713) 730-2782
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">Complete Pearland Services</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                <span className="text-lg">Residential Carpet Cleaning</span>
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
                <span className="text-lg">Medical Office Cleaning</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">All Pearland Neighborhoods Served</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Shadow Creek Ranch</div>
                <p className="text-sm text-blue-100">(VERY POPULAR)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Silverlake</div>
                <p className="text-sm text-blue-100">(Established Favorite)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg mb-1">Southwyck</div>
                <p className="text-sm text-blue-100">(Family Oriented)</p>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Lakes of Pearland</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Country Place</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Westfield Village</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">Old Pearland</div>
              </div>
              <div>
                <div className="font-bold text-yellow-300 text-lg">All Pearland Areas</div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-2xl font-bold text-center mb-6">Pearland ZIP Codes</h3>
            <div className="flex flex-wrap justify-center gap-4 text-lg font-bold">
              <span className="bg-white/20 px-4 py-2 rounded-lg">77581</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77584</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77089</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77047</span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">77578</span>
            </div>
          </div>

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
                className="inline-flex items-center gap-3 bg-white text-blue-700 px-10 py-5 rounded-xl font-bold text-xl hover:bg-blue-50 transition-colors shadow-2xl"
              >
                <Send className="w-6 h-6" />
                Request Free Quote
              </Link>
            </div>
            <p className="mt-8 text-xl text-blue-100">
              <strong>310+ Pearland families</strong> trust us with their homes. <strong>You can too.</strong>
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

