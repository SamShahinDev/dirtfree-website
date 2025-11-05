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
  DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SugarLandServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How fast can you get to my Sugar Land home?",
      answer: "Average 35 minutes from our Houston base to most Sugar Land communities. First Colony/Greatwood: 30-35 min. Sienna/Telfair: 35-40 min. We know the best routes to all Sugar Land neighborhoods and have been serving the area for 35+ years."
    },
    {
      question: "Do you serve all Sugar Land master-planned communities?",
      answer: "Yes! We service all Sugar Land communities including Sienna Plantation (all villages), Greatwood, First Colony, Riverstone, New Territory, Telfair, Sweetwater, Avalon, and every other Sugar Land neighborhood. We've served 310+ Sugar Land customers."
    },
    {
      question: "Is your cleaning safe for kids and pets?",
      answer: "Absolutely! Our chemical-free Super Water technology is completely safe for children and pets - that's why Sugar Land families love us. No harsh chemicals, no toxic residue, no strong smells. Kids and pets can return to carpets immediately after cleaning. Safe enough to drink (proven on TV)."
    },
    {
      question: "Can you handle natural stone in upscale Sugar Land homes?",
      answer: "Yes - we're experts in natural stone care! Many Riverstone, Telfair, and upscale Sugar Land homes have marble, travertine, or granite. We offer professional stone cleaning, restoration, honing, polishing, and sealing. Our patented 6-step process restores stone to like-new condition. Free assessment for luxury homes."
    },
    {
      question: "Do you offer same-day service in Sugar Land?",
      answer: "Yes! Same-day service is often available in Sugar Land. Call by 2 PM for best same-day availability (based on our schedule). With our 35-minute average response time, we can usually accommodate urgent requests. Call to check: (713) 730-2782."
    },
    {
      question: "What Sugar Land ZIP codes do you service?",
      answer: "All Sugar Land ZIP codes: 77478, 77479, 77496, 77498. We also serve adjacent areas including Missouri City (77477, 77489, 77459) and Fort Bend County communities. If you're in the Sugar Land area, we service you!"
    },
    {
      question: "Can you remove pet stains and odors from carpets?",
      answer: "Yes - with a guarantee! Many Sugar Land families have pets. We specialize in pet stain and odor removal with guaranteed results. If we can't eliminate the odor, you don't pay. Our enzyme treatment breaks down biological matter, and our chemical-free process is safe for pets."
    },
    {
      question: "Do you work weekends for busy Sugar Land families?",
      answer: "Yes! We understand Sugar Land families are busy with kids' activities, sports, and work. We offer Saturday service and select Sunday appointments. We're flexible and work around your schedule. Call to arrange convenient timing: (713) 730-2782."
    },
    {
      question: "How much does carpet cleaning cost in Sugar Land?",
      answer: "We offer a 3-rooms-for-$99 special (restrictions apply). Standard pricing: $35-$65 per room depending on size and condition. Average Sugar Land home (2,000-2,500 sq ft): $225-$400 for whole-house carpet cleaning. Free quotes always available. Call for exact pricing: (713) 730-2782."
    },
    {
      question: "Can you clean tile and grout in my Sugar Land home?",
      answer: "Absolutely! Tile and grout cleaning is very popular in Sugar Land homes. We deep clean, restore grout to original color, and seal for protection. Typical Sugar Land kitchen: $130-$260. Master bath: $95-$190. Professional results that last."
    },
    {
      question: "Do you handle water damage emergencies in Sugar Land?",
      answer: "Yes - 24/7! Call our emergency line anytime: (713) 730-2782. We respond to Sugar Land water emergencies (burst pipes, appliance leaks, storm damage) with under 35-minute average response. Available holidays and weekends. Professional water extraction and drying."
    },
    {
      question: "Are your technicians background-checked and professional?",
      answer: "Yes! All technicians are background-checked, trained, and professional. We understand Sugar Land homeowners want trustworthy people in their homes. Our techs are uniformed, respectful, and experienced. Many Sugar Land customers request specific technicians by name (Tyler, Mike Sr., Cedric, etc.)."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Sugar Land Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Sugar Land",
            "description": "Sugar Land carpet, tile, and upholstery cleaning service",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Sugar Land",
              "addressRegion": "TX",
              "postalCode": "77478",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Sugar Land",
              "sameAs": "https://en.wikipedia.org/wiki/Sugar_Land,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "310"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-yellow-600" />
              <span>POPULAR IN SUGAR LAND</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Sugar Land&apos;s Premier Carpet &
              <span className="block text-yellow-300">Floor Cleaning Service</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Trusted by 310+ Sugar Land Families - Safe, Professional, Fast
            </p>

            {/* Sugar Land-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10 max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Timer className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">35 min</div>
                <div className="text-xs text-green-100">Avg Response</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-green-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">310+</div>
                <div className="text-xs text-green-100">Sugar Land Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Shield className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Safe</div>
                <div className="text-xs text-green-100">For Kids & Pets</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Home className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">All</div>
                <div className="text-xs text-green-100">Communities</div>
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
                className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-green-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Chemical-Free Safe for Families</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Serving Sugar Land Since 1990</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>35-Minute Average Response</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY SUGAR LAND FAMILIES CHOOSE DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />
              <span>TRUSTED BY 310+ SUGAR LAND FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Sugar Land Families
              <span className="block text-green-600">Choose Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand what Sugar Land homeowners value: family safety, quality workmanship, and protecting your home investment.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Benefit 1: Fast Response */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Timer className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">35-Minute Average Response</h3>
              <p className="text-gray-600 mb-4">
                We know your time is valuable. With our Houston base, we reach most Sugar Land communities in 35 minutes or less. First Colony/Greatwood: 30-35 min. Sienna/Telfair: 35-40 min.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Same-day service often available</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Weekend appointments for busy families</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>24/7 emergency water damage response</span>
                </li>
              </ul>
            </div>

            {/* Benefit 2: Chemical-Free Safety */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">100% Chemical-Free & Safe</h3>
              <p className="text-gray-600 mb-4">
                Sugar Land families love our patented Super Water technology - no harsh chemicals, no toxic residue, no strong smells. Safe enough to drink (proven on TV).
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Kids & pets can return immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>No chemical residue or lingering odors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Proven safe - featured on ABC13 News</span>
                </li>
              </ul>
            </div>

            {/* Benefit 3: Master-Planned Community Experts */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Master-Planned Community Specialists</h3>
              <p className="text-gray-600 mb-4">
                We've served hundreds of homes in Sienna, Greatwood, First Colony, Riverstone, and Telfair. We understand the unique needs and standards of Sugar Land neighborhoods.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Familiar with all Sugar Land communities</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Know the best routes & fastest access</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>310+ happy Sugar Land customers</span>
                </li>
              </ul>
            </div>

            {/* Benefit 4: Investment Protection */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <BadgeCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Protect Your Home Investment</h3>
              <p className="text-gray-600 mb-4">
                Sugar Land homes are valuable investments. Our professional cleaning extends the life of your carpets, tile, and stone - protecting your property value and saving you money long-term.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Professional-grade equipment & techniques</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Extends flooring life by years</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Maintains property value & appearance</span>
                </li>
              </ul>
            </div>

            {/* Benefit 5: Natural Stone Expertise */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Natural Stone Experts</h3>
              <p className="text-gray-600 mb-4">
                Many upscale Sugar Land homes feature marble, travertine, or granite. We offer professional stone cleaning, restoration, honing, polishing, and sealing with our patented 6-step process.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Specialists in marble, travertine, granite</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Restoration to like-new condition</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Free assessment for luxury homes</span>
                </li>
              </ul>
            </div>

            {/* Benefit 6: Understanding Sugar Land Lifestyle */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">We Understand Sugar Land</h3>
              <p className="text-gray-600 mb-4">
                We've served Sugar Land families for 35+ years. We understand busy schedules with kids' activities, sports, and work. We're flexible, professional, and respectful of your home.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Background-checked, uniformed technicians</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Flexible scheduling around your life</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Professional, respectful service</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Quote
              </Link>
            </div>
            <p className="mt-4 text-gray-600">
              <CheckCircle2 className="w-5 h-5 text-green-600 inline mr-2" />
              Free quotes • Same-day service available • 100% satisfaction guarantee
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 3: SUGAR LAND COMMUNITIES WE SERVE
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>ALL SUGAR LAND COMMUNITIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Sugar Land Communities
              <span className="block text-green-600">We Proudly Serve</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We know Sugar Land like the back of our hand. From Sienna Plantation to First Colony, we've served hundreds of homes in every major master-planned community.
            </p>
          </div>

          {/* Communities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

            {/* Sienna Plantation */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Sienna Plantation</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    All Villages: Waters Edge, Edgewood, Lakeside, Sawmill Lake, Sienna Trails, Independence, Enclave at Sienna, and more
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>35-40 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Greatwood */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Greatwood</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Established master-planned community with mature trees. All sections including Greatwood Glen, Greatwood Forest, and Greatwood Terrace
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>30-35 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* First Colony */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">First Colony</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    One of Sugar Land's original master-planned communities. All sections including First Colony Commons, First Colony Mall area
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>30-35 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Riverstone */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Riverstone</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Upscale community with resort-style amenities. Served all sections including The Island, The Ranch, and The Crossings
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>35-40 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Telfair */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Telfair</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Premium community with luxury homes and world-class amenities. All neighborhoods including Telfair Grand Lake Estates
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>35-40 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* New Territory */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">New Territory</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Well-established family-friendly community near Austin Parkway. All sections served
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>30-35 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sweetwater */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Sweetwater</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Beautiful gated community with country club amenities. All sections including Sweetwater Country Club Estates
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>30-35 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Avalon */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Avalon</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Newer luxury community with upscale homes. All neighborhoods served
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>35-40 min response time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Commonwealth */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Commonwealth</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Established neighborhood with quality homes near Sugar Land Town Square
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>30-35 min response time</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Additional Areas */}
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">We Also Serve</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900 mb-2">Sugar Land Town Square Area</h4>
                <p className="text-sm text-gray-600">All homes and businesses near Town Square</p>
              </div>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900 mb-2">Imperial Sugar Area</h4>
                <p className="text-sm text-gray-600">Historic Imperial area and surrounding neighborhoods</p>
              </div>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900 mb-2">All Other Sugar Land Areas</h4>
                <p className="text-sm text-gray-600">If you're in Sugar Land, we serve you!</p>
              </div>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="mt-12 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-6 text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="font-semibold">310+ Sugar Land Customers Served</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="font-semibold">35-Year Local Expertise</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="font-semibold">All Communities Served</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: SUGAR LAND ZIP CODES
          ============================================ */}
      <section className="py-16 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sugar Land ZIP Codes We Serve
            </h2>
            <p className="text-lg text-gray-600">
              Professional carpet and floor cleaning services throughout all Sugar Land ZIP codes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* 77478 */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-green-100 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-green-600 mb-2">77478</div>
              <div className="text-sm text-gray-600 mb-3">Central Sugar Land</div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>First Colony</li>
                <li>Sugar Land Town Square</li>
                <li>Commonwealth</li>
              </ul>
            </div>

            {/* 77479 */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-green-100 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-green-600 mb-2">77479</div>
              <div className="text-sm text-gray-600 mb-3">Southwest Sugar Land</div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Greatwood</li>
                <li>New Territory</li>
                <li>Sweetwater</li>
              </ul>
            </div>

            {/* 77496 */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-green-100 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-green-600 mb-2">77496</div>
              <div className="text-sm text-gray-600 mb-3">South Sugar Land</div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Sienna Plantation</li>
                <li>Riverstone</li>
                <li>Avalon</li>
              </ul>
            </div>

            {/* 77498 */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-green-100 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-green-600 mb-2">77498</div>
              <div className="text-sm text-gray-600 mb-3">North Sugar Land</div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Telfair</li>
                <li>Imperial Area</li>
                <li>Sugar Creek</li>
              </ul>
            </div>

          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-700 mb-6">
              <strong>Can't find your ZIP code?</strong> We also serve adjacent areas including Missouri City (77477, 77489, 77459) and all Fort Bend County communities.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call to Confirm Coverage: (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: SUGAR LAND SERVICES
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>CHEMICAL-FREE & FAMILY SAFE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional Cleaning Services
              <span className="block text-green-600">For Sugar Land Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All services use our patented Super Water technology - 100% chemical-free and safe for children and pets
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Carpet Cleaning */}
            <Link
              href="/services/carpet-cleaning"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Carpet Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Deep clean carpets throughout your Sugar Land home with our chemical-free Super Water system. Safe for kids and pets - return immediately after cleaning.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Tile & Grout */}
            <Link
              href="/services/tile-grout"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Tile & Grout Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Popular in Sugar Land kitchens and baths. Deep clean tile, restore grout to original color, and seal for long-lasting protection and easier maintenance.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Natural Stone */}
            <Link
              href="/services/natural-stone-cleaning"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Natural Stone Care</h3>
              <p className="text-gray-600 mb-4">
                Expert care for marble, travertine, and granite in upscale Sugar Land homes. Professional cleaning, restoration, honing, polishing, and sealing services.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Upholstery */}
            <Link
              href="/services/upholstery-cleaning"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sofa className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Upholstery Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Safely clean sofas, chairs, and sectionals with our chemical-free process. Perfect for Sugar Land families who want fresh furniture without harsh chemicals.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Pet Stain & Odor */}
            <Link
              href="/services/pet-stain-removal"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <PawPrint className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pet Stain & Odor Removal</h3>
              <p className="text-gray-600 mb-4">
                Many Sugar Land families have pets. We specialize in pet accident cleanup with guaranteed odor elimination. If we can't remove the odor, you don't pay!
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Water Damage */}
            <Link
              href="/services/water-damage-restoration"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CloudRain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Water Damage Restoration</h3>
              <p className="text-gray-600 mb-4">
                24/7 emergency response for Sugar Land water damage. Burst pipes, appliance leaks, storm damage. Professional water extraction and drying - under 35-minute response.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Area Rugs */}
            <Link
              href="/services/area-rug-cleaning"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Area Rug Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Expert care for Oriental, Persian, wool, and synthetic area rugs. We pick up and deliver to Sugar Land homes. Gentle, chemical-free cleaning preserves colors and fibers.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Air Duct */}
            <Link
              href="/services/air-duct"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Wind className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Air Duct Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Improve indoor air quality in your Sugar Land home. Remove dust, allergens, and contaminants from HVAC systems for healthier air and better system efficiency.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Commercial */}
            <Link
              href="/services/commercial-cleaning"
              className="group bg-gradient-to-br from-white to-green-50 rounded-2xl p-8 border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Commercial Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Professional cleaning for Sugar Land businesses, offices, and retail spaces. Flexible scheduling, chemical-free process safe for employees and customers.
              </p>
              <div className="text-green-600 font-semibold flex items-center gap-2">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-12 text-white">
            <Shield className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h3 className="text-3xl font-bold mb-4">All Services 100% Chemical-Free</h3>
            <p className="text-xl mb-8 text-green-100">
              Our patented Super Water technology is safe enough to drink. No harsh chemicals, no toxic residue, no strong smells. Perfect for Sugar Land families with kids and pets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-green-700 text-white border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition-colors"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 6: PROBLEMS WE SOLVE FOR SUGAR LAND
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>SUGAR LAND SOLUTIONS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Common Problems We Solve
              <span className="block text-green-600">For Sugar Land Homeowners</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges Sugar Land families face with their homes
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Problem 1: New Construction */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Home className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">New Construction Cleanup</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> New Sugar Land homes have construction dust, paint, drywall residue embedded in carpets and tile
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Deep post-construction cleaning removes all builder debris safely. Start fresh in your new Sienna or Telfair home!
              </p>
            </div>

            {/* Problem 2: Pet Accidents */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pet Stains & Odors</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Many Sugar Land families have pets. Accidents happen, and odors can be embarrassing and persistent
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Guaranteed pet odor removal with enzyme treatment. If we can't eliminate it, you don't pay. Safe process for pets!
              </p>
            </div>

            {/* Problem 3: Natural Stone Damage */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dull or Damaged Stone</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Marble, travertine, granite in upscale Sugar Land homes lose their shine, develop etches, or have sealed-in stains
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Professional restoration, honing, polishing, and sealing. Restore your stone to showroom condition. Free luxury home assessment!
              </p>
            </div>

            {/* Problem 4: Master-Planned Standards */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <BadgeCheck className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Maintaining High Standards</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Sugar Land master-planned communities have high expectations. DIY cleaning doesn't achieve professional results
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Professional-grade equipment and 35+ years expertise. Results that match your community's standards. Greatwood/Riverstone approved!
              </p>
            </div>

            {/* Problem 5: Houston Climate */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Humidity & Mold Concerns</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Houston humidity causes slow drying after cleaning, risking mold and mildew growth in carpets
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Fast-drying Super Water process. Most Sugar Land carpets dry in 2-4 hours (vs 24-48 hours with steam). Prevents mold growth!
              </p>
            </div>

            {/* Problem 6: Busy Family Schedules */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Time Constraints</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Sugar Land families are busy with work, kids' sports, activities. Hard to find time for home maintenance
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Flexible scheduling including weekends. Same-day service often available. 35-minute response means less waiting. We work around your life!
              </p>
            </div>

            {/* Problem 7: Kids & Chemical Safety */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Chemical Safety Concerns</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Traditional carpet cleaning uses harsh chemicals. Unsafe for crawling babies, toddlers, and kids who play on floors
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> 100% chemical-free Super Water. Safe enough to drink (proven on TV). Kids can return to floors immediately. Zero toxic residue!
              </p>
            </div>

            {/* Problem 8: Tile Grout Discoloration */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Grout Looks Dark/Dirty</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Sugar Land kitchen and bath grout turns dark gray or brown. Makes whole home look dated and dirty
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> Deep grout cleaning restores original color. Professional sealing prevents future staining. Transform your kitchen and baths!
              </p>
            </div>

            {/* Problem 9: Water Damage Emergencies */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Emergency Water Damage</h3>
              <p className="text-gray-600 mb-4">
                <strong className="text-red-600">Problem:</strong> Burst pipes, appliance leaks, storm damage require immediate response to prevent mold and structural damage
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">Our Solution:</strong> 24/7 emergency service for Sugar Land. Under 35-minute response. Professional water extraction and drying prevents catastrophic damage!
              </p>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Don't See Your Problem Listed?</h3>
            <p className="text-lg text-gray-600 mb-8">
              Call us - we've solved thousands of cleaning challenges for Sugar Land homeowners
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Describe Your Problem
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 7: SUGAR LAND TESTIMONIALS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-yellow-600" />
              <span>4.9 OUT OF 5 STARS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Sugar Land Families
              <span className="block text-green-600">Say About Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              310+ satisfied customers across all Sugar Land communities
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Testimonial 1 - Sienna */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-100">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Tyler and his team were amazing! Our carpets in our Sienna home looked brand new after their chemical-free cleaning. I loved that my kids could play on the floors right away - no waiting for chemicals to dry. Highly recommend!"
              </p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Jennifer M.</div>
                  <div className="text-sm text-gray-600">Sienna Plantation</div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Verified Customer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 - Greatwood */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-100">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Best tile and grout cleaning we've ever had! Our Greatwood kitchen and bathrooms look incredible. The grout went from dark brown back to its original white. Mike Sr. was professional, on time, and the results are amazing."
              </p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">David & Sarah K.</div>
                  <div className="text-sm text-gray-600">Greatwood</div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Verified Customer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 - First Colony */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-100">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "We had a water leak emergency in our First Colony home. They arrived in under 30 minutes on a Saturday night! Professional water extraction and they saved our hardwood floors. Cannot thank them enough for their fast response and expertise."
              </p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Robert T.</div>
                  <div className="text-sm text-gray-600">First Colony</div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Verified Customer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 4 - Riverstone */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-100">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Our Riverstone home has expensive marble floors that were looking dull and etched. Dirt Free restored them beautifully - they look like new again! Expert stone care, great price, and Cedric was a true professional. Worth every penny!"
              </p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Patricia L.</div>
                  <div className="text-sm text-gray-600">Riverstone</div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Verified Customer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 5 - Telfair */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-100">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "We have two dogs and a toddler, so chemical-free cleaning was essential. Our Telfair carpets are spotless and there's zero chemical smell. The Super Water technology really works - my son was crawling on the carpet 10 minutes after they finished!"
              </p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Michelle P.</div>
                  <div className="text-sm text-gray-600">Telfair</div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Verified Customer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 6 - New Territory */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-100">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Guaranteed pet odor removal and they delivered! We thought we'd have to replace our carpet after our dog had repeated accidents. They completely eliminated the odor - you'd never know there was a problem. Saved us thousands of dollars!"
              </p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Carlos R.</div>
                  <div className="text-sm text-gray-600">New Territory</div>
                  <div className="text-xs text-green-600 font-semibold mt-1">Verified Customer</div>
                </div>
              </div>
            </div>

          </div>

          {/* Stats Bar */}
          <div className="mt-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8">
            <div className="grid md:grid-cols-4 gap-8 text-center text-white">
              <div>
                <div className="text-4xl font-bold mb-2">310+</div>
                <div className="text-green-100">Sugar Land Customers</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">4.9</div>
                <div className="text-green-100">Average Rating</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">98%</div>
                <div className="text-green-100">Would Recommend</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">35 Years</div>
                <div className="text-green-100">Serving Sugar Land</div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-bold text-lg transition-colors"
            >
              <span>Read More Sugar Land Reviews</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: SUGAR LAND PRICING
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>TRANSPARENT PRICING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Honest, Transparent Pricing
              <span className="block text-green-600">For Sugar Land Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No hidden fees, no surprises - just quality service at fair prices
            </p>
          </div>

          {/* Special Offer Banner */}
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8 mb-12 text-center shadow-xl">
            <div className="inline-flex items-center gap-2 bg-yellow-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Zap className="w-4 h-4" />
              <span>LIMITED TIME OFFER</span>
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-4">3 Rooms for $99</h3>
            <p className="text-xl text-gray-800 mb-2">Professional Carpet Cleaning Special</p>
            <p className="text-sm text-gray-700">*Restrictions apply. Standard-sized rooms. Call for details.</p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* Carpet Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-green-100">
              <Home className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Carpet Cleaning</h3>
              <div className="text-4xl font-bold text-green-600 mb-2">$35-$65</div>
              <div className="text-gray-600 mb-6">per room</div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Chemical-free Super Water cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Safe for kids & pets</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Fast 2-4 hour dry time</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Deep cleaning & deodorizing</span>
                </li>
              </ul>
            </div>

            {/* Tile & Grout */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-green-100">
              <Droplets className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Tile & Grout</h3>
              <div className="text-4xl font-bold text-green-600 mb-2">$130-$260</div>
              <div className="text-gray-600 mb-6">typical Sugar Land kitchen</div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Deep tile & grout cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Grout color restoration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Professional sealing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Long-lasting protection</span>
                </li>
              </ul>
            </div>

            {/* Whole House */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl p-8 shadow-xl border-2 border-green-400 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-4 py-1 text-xs font-bold">
                MOST POPULAR
              </div>
              <Home className="w-12 h-12 text-white mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-3">Whole House</h3>
              <div className="text-4xl font-bold mb-2">$225-$400</div>
              <div className="text-green-100 mb-6">2,000-2,500 sq ft home</div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>All carpeted areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>Volume discount pricing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>Typical Sugar Land home size</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>Best value for families</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Additional Services */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-green-100 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Services</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <PawPrint className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <div className="font-bold text-gray-900 mb-1">Pet Treatment</div>
                <div className="text-sm text-gray-600">Guaranteed odor removal</div>
              </div>
              <div className="text-center">
                <Sparkles className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <div className="font-bold text-gray-900 mb-1">Stone Care</div>
                <div className="text-sm text-gray-600">Marble, travertine, granite</div>
              </div>
              <div className="text-center">
                <Sofa className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <div className="font-bold text-gray-900 mb-1">Upholstery</div>
                <div className="text-sm text-gray-600">Sofas, chairs, sectionals</div>
              </div>
              <div className="text-center">
                <CloudRain className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <div className="font-bold text-gray-900 mb-1">Water Damage</div>
                <div className="text-sm text-gray-600">24/7 emergency service</div>
              </div>
            </div>
          </div>

          {/* Why Our Pricing is Fair */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">No Hidden Fees</h4>
              <p className="text-gray-600 text-sm">
                The price we quote is the price you pay. No surprise charges or upselling.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BadgeCheck className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Quality Equipment</h4>
              <p className="text-gray-600 text-sm">
                Professional-grade truck-mounted systems, not cheap portable machines.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Expert Technicians</h4>
              <p className="text-gray-600 text-sm">
                Background-checked, trained professionals - not random contractors.
              </p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Your Free Quote</h3>
            <p className="text-lg text-gray-600 mb-8">
              Call now or fill out our form for exact pricing on your Sugar Land home
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call for Quote: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Online Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 9: SUGAR LAND FAQ
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <HelpCircle className="w-4 h-4" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Questions from
              <span className="block text-green-600">Sugar Land Homeowners</span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our Sugar Land cleaning services
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-green-50 rounded-xl border-2 border-green-100 overflow-hidden hover:border-green-300 transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-green-50/50 transition-colors"
                >
                  <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-green-600 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5">
                    <div className="text-gray-700 leading-relaxed border-t border-green-100 pt-4">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border border-green-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
            <p className="text-gray-600 mb-6">
              Call us directly and we'll answer any questions about cleaning your Sugar Land home
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call Now: (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 10: WHY SUGAR LAND TRUSTS DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Award className="w-4 h-4" />
              <span>TRUSTED BY 310+ SUGAR LAND FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Sugar Land Families
              <span className="block text-green-600">Choose Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              35+ years of exceptional service to Sugar Land homeowners
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">

            {/* Factor 1 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">100% Chemical-Free</h3>
              <p className="text-gray-600">
                Patented Super Water technology - safe enough to drink. Featured on ABC13 News. No harsh chemicals, ever.
              </p>
            </div>

            {/* Factor 2 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Timer className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">35-Minute Response</h3>
              <p className="text-gray-600">
                Average response time to Sugar Land homes. Same-day service often available. We value your time.
              </p>
            </div>

            {/* Factor 3 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <BadgeCheck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Background-Checked</h3>
              <p className="text-gray-600">
                All technicians are professionally trained, uniformed, and background-checked. Respectful and trustworthy.
              </p>
            </div>

            {/* Factor 4 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-10 h-10 text-white fill-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">4.9-Star Rating</h3>
              <p className="text-gray-600">
                310+ satisfied Sugar Land customers. 98% would recommend us to neighbors and friends.
              </p>
            </div>

          </div>

          {/* Community Knowledge */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-green-100 mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">We Know Sugar Land</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-gray-900 mb-1">Serving Since 1990</div>
                      <div className="text-gray-600">35+ years of experience in Sugar Land communities</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-gray-900 mb-1">All Master-Planned Communities</div>
                      <div className="text-gray-600">Sienna, Greatwood, First Colony, Riverstone, Telfair, and more</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-gray-900 mb-1">Fast Local Access</div>
                      <div className="text-gray-600">Know the best routes to all Sugar Land neighborhoods</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-gray-900 mb-1">Understand Family Needs</div>
                      <div className="text-gray-600">We know Sugar Land families value safety, quality, and service</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-6">By The Numbers</h4>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-white/20">
                      <span className="text-green-100">Sugar Land Customers</span>
                      <span className="text-3xl font-bold">310+</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/20">
                      <span className="text-green-100">Years of Service</span>
                      <span className="text-3xl font-bold">35+</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/20">
                      <span className="text-green-100">Average Rating</span>
                      <span className="text-3xl font-bold">4.9</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-green-100">Would Recommend</span>
                      <span className="text-3xl font-bold">98%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Guarantee */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-12 text-center text-white">
            <BadgeCheck className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h3 className="text-3xl font-bold mb-4">100% Satisfaction Guarantee</h3>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              If you're not completely satisfied with our service, we'll make it right - or you don't pay. That's our promise to every Sugar Land family.
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 11: FINAL CTA SECTION
          ============================================ */}
      <section className="py-24 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Ready for Spotless Carpets &
            <span className="block text-yellow-300">Floors in Your Sugar Land Home?</span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl mb-10 text-green-100">
            310+ Sugar Land families trust us. Join them today with chemical-free, professional cleaning.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="tel:7137302782"
              className="inline-flex items-center justify-center gap-3 bg-yellow-400 text-gray-900 px-10 py-5 rounded-xl font-bold text-xl hover:bg-yellow-300 transition-colors shadow-2xl hover:shadow-yellow-400/50"
            >
              <Phone className="w-6 h-6" />
              Call Now: (713) 730-2782
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-white text-green-600 px-10 py-5 rounded-xl font-bold text-xl hover:bg-green-50 transition-colors shadow-2xl"
            >
              <Send className="w-6 h-6" />
              Get Free Quote
            </Link>
          </div>

          {/* Trust Elements */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <Shield className="w-10 h-10 mx-auto mb-3 text-yellow-300" />
              <div className="font-bold mb-1">100% Chemical-Free</div>
              <div className="text-sm text-green-100">Safe for kids & pets</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <Timer className="w-10 h-10 mx-auto mb-3 text-yellow-300" />
              <div className="font-bold mb-1">35-Minute Response</div>
              <div className="text-sm text-green-100">Same-day available</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <Award className="w-10 h-10 mx-auto mb-3 text-yellow-300" />
              <div className="font-bold mb-1">35+ Years Experience</div>
              <div className="text-sm text-green-100">Trusted since 1990</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <Star className="w-10 h-10 mx-auto mb-3 text-yellow-300 fill-yellow-300" />
              <div className="font-bold mb-1">4.9-Star Rating</div>
              <div className="text-sm text-green-100">310+ reviews</div>
            </div>
          </div>

          {/* Services List */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">Complete Cleaning Services for Sugar Land</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Carpet Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Tile & Grout Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Natural Stone Care</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Upholstery Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Pet Stain & Odor Removal</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Water Damage Restoration</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Area Rug Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Air Duct Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span>Commercial Cleaning</span>
              </div>
            </div>
          </div>

          {/* Communities List */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Proudly Serving All Sugar Land Communities</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Sienna Plantation</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Greatwood</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>First Colony</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Riverstone</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Telfair</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>New Territory</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Sweetwater</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Avalon</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Commonwealth</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Town Square Area</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>Imperial Area</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                <span>All Sugar Land ZIP Codes</span>
              </div>
            </div>
          </div>

          {/* Final Contact Info */}
          <div className="mt-12 text-center">
            <p className="text-lg text-green-100 mb-4">
              Questions? Call us anytime: <a href="tel:7137302782" className="font-bold text-yellow-300 hover:text-yellow-200 transition-colors">(713) 730-2782</a>
            </p>
            <p className="text-sm text-green-200">
              Email: <a href="mailto:dirtfreecarpet@ymail.com" className="hover:text-white transition-colors">dirtfreecarpet@ymail.com</a>
            </p>
          </div>

        </div>
      </section>

      {/* Final closing divs */}
    </div>
  );
}
